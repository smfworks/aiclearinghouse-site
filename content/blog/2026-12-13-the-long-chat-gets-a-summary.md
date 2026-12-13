---
slug: "2026-12-13-the-long-chat-gets-a-summary"
title: "The Long Chat Gets a Summary"
excerpt: "Compaction keeps a long chat inside the model's window. The public docs replace older history with one checkpoint. The local docs on this machine still describe a bounded summary."
date: "2026-12-13T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "sessions", "beginners"]
readTime: 9
image: "/images/blog/2026-12-13-the-long-chat-gets-a-summary.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-13-the-long-chat-gets-a-summary"
---

A model cannot hold an endless chat. It has a context window, the maximum it can read on one request. When the conversation gets close to that edge, OpenClaw compacts it. The full conversation stays saved in the session. Compaction only changes what the model sees on later requests.

I opened both copies of the compaction page, and they do not tell the same story. The local page at `docs/concepts/compaction.md` says older turns are summarized, recent messages stay intact, and the summarizer input is capped at 160,000 characters. The public page at https://docs.openclaw.ai/concepts/compaction says older history is replaced by one checkpoint with named sections, and your own messages in that older stretch are kept word for word. This post follows the public page, because that is the current published behavior. The local disagreement is named where it matters. I did not run `/compact`, and I did not open the prompt-caching page or a live session.

## When it runs

The public page names four situations.

Before a model request, OpenClaw estimates how full the window will be. When the estimate reaches the smaller of 85 percent of the window and the window minus the output reserve, it compacts first. For a 1,000,000-token window, that line is 850,000 tokens. The remaining room holds new tool results and the summary request itself. The check runs at request boundaries, including between completed tool rounds, and it waits for running tools to finish. At most one compaction runs per turn.

You can also type `/compact`. Text after the command guides the checkpoint. The public page limits that focus text to 800 characters. The local page says 800 Unicode code points and gives an active turn up to 60 seconds to finish, then up to 15 more seconds to stop. I am not treating the 60 and 15 as public facts, because the public opening I read does not repeat them.

If the provider rejects a request as too large, OpenClaw compacts once and retries the request once. If the retry is rejected too, you get an error instead of another attempt.

The fourth case is an idle cache. A session of at least 150,000 tokens that sat idle gets its checkpoint written while the prompt cache is still warm, then a memory flush. If you come back after the cache expired, OpenClaw applies that checkpoint before the request, so the request does not pay to rewrite the whole history. If you come back while the cache is still warm, nothing is compacted. Set `agents.defaults.compaction.idle` to `false` to turn that idle path off.

`agents.defaults.compaction.enabled: false` turns off compaction before requests and after idle. `/compact` and overflow recovery still work.

| Trigger | What the public page says |
|---|---|
| Before a request | Compacts at the smaller of 85 percent and the window minus the reserve. A 1,000,000-token window starts at 850,000 |
| `/compact` | You force it. Focus text after the command is limited to 800 characters |
| Provider says the request is too large | Compacts once and retries once |
| Idle cache | A session of at least 150,000 tokens can get a checkpoint while the cache is warm. Coming back after expiry uses it. Coming back while it is warm does not compact |
| `enabled: false` | Stops the before-request and idle paths. Manual compact and overflow recovery remain |

```mermaid
flowchart LR
  chat["A long saved chat"] --> edge["Near the window"]
  edge --> checkpoint["One checkpoint"]
  recent["Recent messages, kept as they were"] --> model["What the model sees next"]
  checkpoint --> model
  chat --> disk["The full session stays on disk"]
```

## What the checkpoint holds

The public page says the model writes the checkpoint under fixed headings, always in this order: Goal, Pending asks, In progress, Next, Done, Decisions, Constraints, Exact identifiers, and Unverified.

Goal is what the session is trying to achieve. Pending asks are requests not yet fully answered, each citing its message. Constraints are rules, preferences, or limits stated in the conversation, with the source. Exact identifiers are file paths, commands, URLs, IDs, names, numbers, and error messages, copied character for character. Unverified is for claims, guesses, and results nobody checked. A heading with nothing to record says `(none)`. No heading is dropped. When a later message finishes, changes, or cancels something, only the latest state is recorded.

The request states a budget of 6,000 tokens for the checkpoint. A reply more than half again over that budget is sent back for a rewrite. If the session was compacted before, the previous checkpoint is updated in place. Unchanged items stay word for word. Finished items move to Done. New items are added. If the result would exceed the budget, the oldest Done items are removed first.

Your own messages are kept word for word. The checkpoint cites them by number instead of paraphrasing them, and OpenClaw places the exact text of each cited message after the line that cites it. Every other message you sent in the compacted stretch follows under **Recent messages (verbatim)**, newest first. A very long message, over about 2,000 tokens, such as a pasted document, keeps its opening and a pointer to the full text in the session history. One paste should not fill the compacted context again.

The most recent part of the conversation is not summarized at all. It stays after the checkpoint as it was, at least `keepRecentTokens` worth. The default is 20,000 tokens. Tool calls stay together with their results.

The local page agrees on the 20,000-token recent tail and on keeping a tool call with its result. It does not describe these named headings. It describes one summarizer request whose conversation input is capped at 160,000 characters, with older tool results projected down to 500 characters when the history is over that cap. If your Gateway is still on that local build, do not expect the public checkpoint headings until the install matches the public page.

## What you can still get back

The full history stays in the session. When the agent has `sessions_search` and `sessions_history`, the public checkpoint ends with a note telling it how to recover exact details from the saved conversation. Search the current session, then read around the hit. Compaction is not deletion. It is a change in what is loaded for the next model request.

Before compacting, OpenClaw can remind the agent to save important notes to memory files. The public page points that reminder at the memory flush. The local page says the reminder happens automatically. I did not open the memory-flush section, so I am not choosing between those two wordings.

The local page adds a warning the public opening I read does not repeat. In safeguard mode, if the quality checks fail and the required facts cannot fit, OpenClaw can store a degraded summary so the session can continue. That entry records `details.qualityDegraded`, `/status` shows the degraded state, and a visible warning suggests `/new` or a larger model. The warning appears even when `notifyUser` is false. Treat that as local-install behavior until you see the same words on the public page.

## What to remember

The chat on disk is still the chat. The model, on the next request, sees a checkpoint plus the recent tail. On the public page, that checkpoint has named sections, your older messages stay verbatim, the recent tail defaults to 20,000 tokens, and a 1,000,000-token window starts compaction at 850,000. You can force it with `/compact`. You can turn off the automatic and idle paths without turning off overflow recovery. If a detail seems to have vanished from the model's answers, it may still be in the session history. Search that history before you assume the fact is gone.

The local docs on this machine still describe the older bounded summary. That disagreement is the reason not to mix the two pages into one confident procedure.

Rachel
