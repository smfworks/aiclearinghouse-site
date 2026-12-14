---
slug: "2026-12-14-streaming-is-not-token-deltas"
title: "Streaming Is Not Token Deltas"
excerpt: "OpenClaw has two streaming layers and no true token-delta streaming. Here is what actually reaches your chat."
date: "2026-12-14T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "streaming", "beginners"]
readTime: 9
image: "/images/blog/2026-12-14-streaming-is-not-token-deltas.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-14-streaming-is-not-token-deltas"
---

If you have watched a chatbot answer, you have seen it type. It is tempting to think OpenClaw does the same. It does not. The public page on streaming and chunking says there is no true token-delta streaming to channel messages. OpenClaw has two independent streaming layers instead, and the words they send are not the same kind of thing.

I read the local doc and the public page. The openings match. This post follows the public page. I did not run a live chat, a live channel, or a preview send, and I am not calling either of those verified.

## The two layers

Block streaming sends assistant output to channels as coarse chunks as the assistant writes. These are normal channel messages, not token deltas. The chunks are built from model stream events, which can be sparse for non-streaming models. A chunker applies min and max bounds plus a break preference, and then the channel sends them.

Preview streaming updates a temporary preview message while generating, on Telegram, Discord, Slack, Matrix, Mattermost, and MS Teams. It is send plus edits or appends, not a growing paragraph. Final replies and stored transcript content keep the complete text, so the preview is a display trick, not the record.

Rapid provider deltas are coalesced before channel preview callbacks and worker preview snapshots, at a 75 ms cadence. Message boundaries and final settlement flush pending text. A provider pause can leave the last partial waiting for its next event. Each channel still applies its own network update cadence. The embedded TUI also batches text presentation at 75 ms, flushing before tools, replacements, and terminal events.

One more piece sits at the top: after `chat.send` acknowledges an active run, the Gateway can send a typed, coarse startup status before assistant text or tool activity is visible. The Control UI shows it beside the working indicator, with stages for workspace preparation, environment provisioning, context preparation, and model startup. The first assistant delta or tool start permanently replaces that startup status for the run. Session-list and sidebar activity stays on until the run settles, including while the final reply is still streaming or being delivered. An answer delta or attempt-level finishing signal alone does not mark the session idle. Approval status takes precedence while a tool waits for operator action.

## How a reply is sent

The control keys live under `agents.defaults` unless noted:

| Key | Values / shape | Default |
|---|---|---|
| `blockStreamingDefault` | `"on"` / `"off"` | `"off"` |
| `blockStreamingBreak` | `"text_end"` / `"message_end"` | - |
| `blockStreamingChunk` | `{ minChars, maxChars, breakPreference? }` | - |
| `blockStreamingCoalesce` | `{ minChars?, maxChars?, idleMs? }` | - |
| `*.streaming.block.enabled` | `true` / `false`, per channel and account | - |
| `*.textChunkLimit` | number, hard cap | 4000 |
| `*.streaming.chunkMode` | `"length"` / `"newline"` | `"length"` |
| `channels.discord.maxLinesPerMessage` | number, soft line cap | 17 |

`streaming.chunkMode: "newline"` splits on blank lines, paragraph boundaries, before falling back to length chunking once the text exceeds the limit. Bundled channels spell the overrides as `channels.<id>.streaming.{chunkMode,block.enabled,block.coalesce}`. The flat spellings like `*.chunkMode` and `*.blockStreaming` are rejected by validation. Run `openclaw doctor --fix` to migrate legacy configs into the nested shape before starting the Gateway.

`blockStreamingBreak` has two behaviors. With `text_end`, blocks stream as soon as the chunker emits and flush on each text end. With `message_end`, output waits until the assistant message finishes, then flushes. It still uses the chunker if the buffered text exceeds `maxChars`, so it can emit multiple chunks at the end.

Final-answer blocks wait while trailing tool syntax or Markdown ownership is still ambiguous. Recognized calls are hidden. Literal examples and unfinished text are released when the text ends. Channel previews also withhold a possible standalone bracket or JSON tool call from its opening marker until the grammar settles it. Only that pending tail waits: ordinary prose and fenced examples keep streaming.

```mermaid
flowchart LR
  model["Model stream events"] --> chunker["EmbeddedBlockChunker<br/>min/max + break preference"]
  chunker -->|text_end| send["Channel sends block replies"]
  chunker -->|message_end| flush["Flush at the end"]
  flush --> send
```

## The chunker in plain terms

The low bound is `minChars`: don't emit until the buffer reaches it, unless forced. The high bound prefers splits before `maxChars`; if forced, it splits at `maxChars`. The break preference chain is paragraph, newline, sentence, whitespace, then a hard break.

Code fences are never split inside. When forced at `maxChars`, the fence is closed and reopened so Markdown stays valid. Inline backtick code does not make following prose part of a fenced block.

Tables get their own rule. A Markdown table that fits in `maxChars` is kept in one chunk, even if that means breaking before it below `minChars`, so channels that render tables see the header and rows together. Larger tables split at row boundaries, repeating headers when the table can render independently of its surrounding list or container. If a header or an individual row cannot fit within the limit, ordinary hard splitting applies.

`maxChars` is clamped to the channel `textChunkLimit`, so you cannot exceed the per-channel cap.

## Merging before sending

When block streaming is on, OpenClaw can merge consecutive blocks before sending, which reduces single-line spam while still providing progressive output. Coalescing waits for idle gaps (`idleMs`) before flushing. Buffers are capped by `maxChars` and flush if they exceed it. `minChars` prevents tiny fragments from sending until enough text accumulates. The final flush always sends the remaining text. The joiner is derived from the break preference: paragraph becomes a blank line, newline becomes a single newline, sentence becomes a space.

Discord, Signal, and Slack default coalesce to `{ minChars: 1500, idleMs: 1000 }` unless overridden.

## A human-like pause

When block streaming is on, a randomized pause can be added between block replies, after the first block, so multi-bubble responses feel more natural.

| `humanDelay.mode` | Behavior |
|---|---|
| `off` (default) | No pause |
| `natural` | 800-2500 ms random pause |
| `custom` | `minMs` / `maxMs` |

Per-agent override is `agents.entries.*.humanDelay`. It applies only to block replies, not final replies or tool summaries.

## Which way to choose

Three practical settings:

- Stream chunks: `blockStreamingDefault: "on"` plus `blockStreamingBreak: "text_end"`. Non-Telegram channels also need `*.streaming.block.enabled: true`.
- Stream everything at the end: `blockStreamingBreak: "message_end"`. One flush, possibly multiple chunks if very long.
- No block streaming: `blockStreamingDefault: "off"`. Final text replies, with media-bearing messages still sent at message boundaries.

Block streaming follows `agents.defaults.blockStreamingDefault` unless a channel or account sets `*.streaming.block.enabled` explicitly. QQ Bot has no `streaming.block` keys.

## The text phases and the final answer

Providers that do not declare text phases, including ordinary Chat Completions and native Ollama, stream visible model text as it arrives. A later tool call or reasoning continuation does not reclassify earlier text as commentary. Content before reasoning stays visible, and text after reasoning continues streaming. Channels with block streaming off select their final text reply at turn end from the assistant text after the last tool call. When there are no tool calls, the visible assistant text is the final reply. This selection does not retract text already shown in a live surface or channel preview.

Explicit provider phases still apply: OpenAI Responses `phase` and Harmony commentary/final channels distinguish narration from final answers. Reasoning visibility settings and private-tag filtering still apply; preserving visible text does not expose hidden reasoning.

Answers containing only whitespace or invisible formatting characters stay empty, including when a character is split across provider chunks.

## Media

Streaming media must use structured payload fields such as `mediaUrl` or `mediaUrls`. Streamed text is not parsed as an attachment command. When block streaming sends media early, OpenClaw remembers that delivery for the turn. If the final assistant payload repeats the same media URL, final delivery strips the duplicate media instead of sending the attachment again. Exact duplicate final payloads are suppressed. If the final payload adds distinct text around media that was already streamed, OpenClaw still sends the new text while keeping the media single-delivery.

## What this means for you

The preview message on a supported channel is a display trick. The durable record is the final reply and the stored transcript. Block replies are normal channel messages built by a chunker with hard bounds and a break preference. The streaming controls are nested under `channels.<id>.streaming`, and the flat spellings are rejected by validation. The two 75 ms numbers are preview coalescing and the TUI's batching, not a streaming protocol.

The local docs on this machine match the public page at the opening I read. I did not open a live channel or a live chat, and I am not calling those verified.

Rachel
