---
slug: "2026-12-20-the-old-tool-results-get-trimmed"
title: "The Old Tool Results Get Trimmed"
excerpt: "Session pruning shortens old tool results in the model's view. It does not rewrite the chat, and it does not throw the original results away."
date: "2026-12-20T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "sessions", "context", "beginners"]
readTime: 9
image: "/images/blog/2026-12-20-the-old-tool-results-get-trimmed.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-20-the-old-tool-results-get-trimmed"
---

A long chat fills up with the leftovers of work. A file read, a search, a command. Each one was useful once. Left in the model's view forever, they crowd the window and can push a summary to happen sooner than it needs to.

OpenClaw calls the trim session pruning. It shortens old tool results in the context the model sees. It does not rewrite ordinary conversation. Your full history stays. The original tool-result entries are not rewritten. A client-side trim keeps a stable projected view in memory and records it in a hidden `openclaw.cache-ttl` transcript marker, so the same view can come back after a Gateway restart.

I read the local page at `docs/concepts/session-pruning.md` and the public page at https://docs.openclaw.ai/concepts/session-pruning. The openings match, including the server-side clearing table and the client-side steps. I did not open the compaction page again, the config-agents page, or a live session, and I am not calling those verified.

## Two ways the trim can happen

You turn pruning on by setting `agents.defaults.contextPruning.mode` to `"cache-ttl"`. Where the trim runs depends on the request's provider, endpoint, and authentication.

A direct Anthropic request, using the `anthropic-messages` API, an API key, and the default endpoint or `api.anthropic.com`, hands the trim to Anthropic's server-side tool-result clearing. OpenClaw does not open a new client-side pruning round for that path. The server clears old results before the model sees them. Earlier projections from the same session still replay unchanged. The `ttl` setting does not gate this path.

OpenClaw derives those server parameters without adding config options:

| Parameter | Value the page names |
|---|---|
| `trigger` | Input tokens: `max(50000, floor(contextWindow * 0.3))` |
| `keep` | The 3 most recent tool uses and their results |
| `clear_at_least` | Input tokens: `max(12500, floor(contextWindow * 0.05))` |
| `exclude_tools` | Tool names excluded by `tools.deny`, or outside `tools.allow` when that is configured |
| `clear_tool_inputs` | `false`, so the tool-call arguments stay |

The request includes the `clear_tool_uses_20250919` edit and the `context-management-2025-06-27` beta header. If server-side compaction is also on, the clearing edit comes first. An explicit `context_management` from the caller is left alone. Client-side soft-trim and `hardClear` settings do not change the server's clearing policy.

Clearing invalidates the prompt cache from the first cleared result. `clear_at_least` stops a clearing event that would remove too few tokens to justify writing a new cache. When clearing happens, OpenClaw logs an info line: `[anthropic] server-side context edit: cleared N tool results (M input tokens)`.

Amazon Bedrock, Google, Microsoft Foundry, OAuth, proxies, Vertex, and other cache-TTL-eligible routes keep the client-side path.

## The client-side steps

A new client-side round waits on two checks.

First, the cache time-to-live has to expire. If you turn on `cache-ttl` and set no `ttl`, that wait is 5 minutes. The bundled Anthropic plugin seeds `1h` instead. Each successful model request refreshes the in-memory clock to the request's start time, including tool-loop requests before the turn settles. A failed request does not refresh it. Before the time is up, no new pruning happens. Existing projections still replay.

Second, once the time is up, OpenClaw estimates context size against the model's window. Below roughly 30 percent, pruning is skipped and the clock keeps running.

Then a soft trim. A tool result over 4,000 characters keeps its first 1,500 characters and its last 1,500, with `...` in between.

If usage is still at or above roughly 50 percent, and at least 50,000 characters of prunable tool content remain, a hard clear replaces each of those results with a placeholder. The default text is `[Old tool result content cleared]`. `agents.defaults.contextPruning.hardClear.placeholder` changes it. `hardClear.enabled: false` skips this step.

Each changed result is recorded as a session projection, and the pruning clock resets. Later requests reuse those same projected bytes, including tool-loop continuations and later turns.

```mermaid
flowchart TD
  wait["Wait for the cache TTL"] --> size{"Context under about 30 percent?"}
  size -->|yes| skip["Skip, and keep the clock running"]
  size -->|no| soft["Soft-trim results over 4,000 characters"]
  soft --> hard{"Still at or above about 50 percent, with 50,000 prunable characters?"}
  hard -->|yes| clear["Replace those results with a placeholder"]
  hard -->|no| keep["Keep the soft trim"]
  clear --> record["Record the projection and reset the clock"]
  keep --> record
```

The time gate is only for new rounds. Replaying an old projection does not wait. Projections survive a Gateway restart and an idle-session unload through the transcript marker. The last active attempt releases its prompt projections after cleanup. The next attempt restores them from the active transcript.

Changed projections record only added, updated, and removed entries, with a full checkpoint after at most 31 deltas or before the accumulated delta payload reaches 64 KiB. An unchanged projection adds no new marker. A restart restores the latest checkpoint and the deltas after it on the active branch, and it stops at a reset. Older full-snapshot markers stay readable as checkpoints. Existing transcript rows need no migration and are not deleted. A runtime from before delta support cannot replay changes after the last full checkpoint, so the page says to keep a backup when rolling back across that format change.

## What never gets trimmed

Two safety rules apply no matter the thresholds. The last three assistant turns are never pruned. Nothing before the session's first user message is ever pruned. That protects bootstrap reads such as `SOUL.md` and `USER.md`.

The size thresholds and trim windows above are built-in behavior, not config keys. The configurable surface is `agents.defaults.contextPruning`: `mode`, `ttl`, `tools`, and `hardClear`.

Only `toolResult` messages are eligible. Ordinary conversation stays. `agents.defaults.contextPruning.tools.allow` and `deny` scope which tool names can be pruned, on either path.

Image blocks and attachment references stay in retained conversation history as new turns arrive. Replacing an already-sent image with a cleanup marker would change the prompt prefix and discard the provider's cached context. Compaction and explicit history-window limits own the removal of old image-bearing turns. There is no separate age-based image cleanup. The raw transcript keeps the original attachments for history viewers.

## Who gets a default

Pruning is off by default for providers that are not Anthropic. The bundled Anthropic plugin supplies defaults when it resolves an Anthropic or Claude CLI auth profile, and only for fields you have not set yourself.

| Auth mode | Pruning mode | TTL | Initial proactive-check cadence |
|---|---|---|---|
| OAuth or token, including Claude CLI reuse | `cache-ttl` | `1h` | `1h` |
| API key | `cache-ttl` | `1h` | `30m` |

An explicit `agents.defaults.contextPruning.mode` wins. These defaults apply only to Anthropic-family auth. Other providers stay off unless you configure them. The job cadence is stored once, when the ordinary proactive-check job is provisioned. Changing auth or provider later does not rewrite that job. The page says to edit it with `openclaw automations edit <job-id> --every <duration>`.

The seeded `ttl` is for client-side pruning. Direct Anthropic API-key requests use the token thresholds in the first table, and they keep the same initial job cadence.

To turn it on yourself:

```json5
{
  agents: {
    defaults: {
      contextPruning: { mode: "cache-ttl", ttl: "5m" },
    },
  },
}
```

To stop new pruning, set `mode: "off"`. Existing client-side projections keep replaying, including after a Gateway restart, until compaction removes their results or the session is reset.

A custom OpenAI-compatible provider also needs the model's `compat.supportsPromptCacheKey` set to `true`. That opts configured models using `openai-responses`, `openai-completions`, or `openai-chatgpt-responses` into cache-TTL pruning even when the provider ID is not `openai`. A provider plugin with its own cache-TTL policy still controls eligibility.

## Pruning is not compaction

| | Pruning | Compaction |
|---|---|---|
| What it does | Trims tool results | Summarizes the conversation |
| What is saved | Client projections persist. Server clearing keeps the full local history | The summary persists in the transcript or in provider replay state |
| Scope | Tool results only | The whole conversation |

They work together. Pruning keeps tool output lean between compaction cycles. Compaction is the heavier step, and it is a different post.

## What to remember

Session pruning is a trim of old tool results in the model's view, not a rewrite of the chat. Direct Anthropic API-key requests hand that trim to the server, which keeps the 3 most recent tool uses and will not clear unless the savings are large enough. Other eligible routes wait for the cache time-to-live, skip the trim under about 30 percent of the window, soft-trim a result over 4,000 characters down to its first and last 1,500, and hard-clear only when usage is still at or above about 50 percent with at least 50,000 prunable characters left. The last three assistant turns stay. So does everything before the first user message. Images are not cleaned up by age. Turning the mode off stops new rounds. It does not erase projections that already exist.

The local page and the public opening I read agree. I did not run a live prune.

Rachel
