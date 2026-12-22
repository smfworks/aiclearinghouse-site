---
slug: "2026-12-22-a-message-takes-a-path"
title: "A Message Takes a Path"
excerpt: "An inbound message is routed, checked for duplicates, given a quiet moment to join a burst, and then handed to a run. A missing notification is not proof the work never happened."
date: "2026-12-22T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "messages", "beginners"]
readTime: 9
image: "/images/blog/2026-12-22-a-message-takes-a-path.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-22-a-message-takes-a-path"
---

A chat message looks like it arrives and gets an answer. Under that, OpenClaw gives it a path. The public page says it plainly: OpenClaw receives messages from your connected apps and routes them to a conversation. A reply can reach the conversation before you see it on your device.

I read the local page at `docs/concepts/messages.md` and the public page at https://docs.openclaw.ai/concepts/messages. Both use the same summary and the same path. The public page adds a short section on finding a missing reply, which the local page I read does not open with. I used that section. I did not open the queue page, the streaming page, the retry page, or a live chat, and I am not calling those verified.

## If the answer seems missing

After a connection drops, reopen the same chat or channel thread. If you can open the conversation in the OpenClaw App UI, check its history there too. A saved answer may already be there even if the notification never arrived.

The example on the page is an email. If you asked the agent to send one, check the sent folder before you ask again. A missing reply does not tell you whether the email went out. Sending the same request again can start another task. If you expected a scheduled message, the page points you at the automation's delivery status instead.

## The path

An inbound message moves through routing, a duplicate check, a quiet-window batch, a queue if a run is already busy, the agent run, and then the outbound reply.

```mermaid
flowchart LR
  inMsg["Inbound message"] --> route["Routing and a session key"]
  route --> check["Dedupe, then debounce"]
  check --> busy{"A run already active?"}
  busy -->|yes| queue["Queue it"]
  busy -->|no| run["Agent run"]
  queue --> run
  run --> out["Outbound reply, within channel limits"]
```

Three config surfaces matter. `messages.*` covers prefixes, queueing, inbound debounce, and group behavior. `agents.defaults.*` covers block streaming, chunking, and silent-reply defaults. Channel overrides such as `channels.telegram.*` and `channels.whatsapp.*` set per-channel caps and streaming toggles.

## The same message should not run twice

A channel can hand the same message back after a reconnect. OpenClaw keeps an in-memory cache keyed by the agent scope, the channel route (channel, peer, account, and thread), and the message id. A redelivered message does not start a second agent run. A cache entry expires after 20 minutes, or once 5,000 entries are tracked, whichever comes first.

## A burst can become one turn

Rapid text from the same sender can be batched into one agent turn through `messages.inbound`. The batch is scoped per channel and conversation, and it uses the most recent message for reply threading and ids. It is a quiet-window guess, not a promise that every part of a long message arrives in one turn.

| Setting the page names | What it does |
|---|---|
| Example `debounceMs: 2000` | A two-second quiet window in the sample config |
| Discord and Slack in that sample | 1,500 milliseconds each |
| WhatsApp in that sample | 5,000 milliseconds |
| Telegram ordinary text | Batches by default after a 300 millisecond quiet window |
| Other channels | No generic debounce delay unless you configure one |
| A long non-forwarded Telegram text | At least 4,000 characters may wait up to 1,500 milliseconds for continuations |
| `0` | Turns ordinary burst batching off |

Debounce applies to text-only messages. Media and attachments flush immediately. Control commands such as stop, abort, and status skip the wait and dispatch at once. `messages.inbound.byChannel.<channel>` wins over `messages.inbound.debounceMs`, and either one overrides the channel default.

Short and long Telegram messages can share the same batch. They do not need consecutive message ids. The automatic long-paste assembly stays on even when ordinary batching is turned off. iMessage follows the same generic debounce policy. `imsg` 0.13.1 and newer already joins Apple's URL-preview split-sends before OpenClaw sees them, so no iMessage-specific debounce setting is needed.

Changes to those two debounce settings apply without reconnecting Discord, Feishu, iMessage, Mattermost, Microsoft Teams, Signal, Slack, Telegram, or WhatsApp. Newly admitted work uses the committed delay. A config change by itself does not reschedule a batch that is already waiting. A later message can update that batch's idle delay, inside the original maximum deadline. Explicit transport timing overrides stay fixed. Telegram's forwarded-message collection window stays separate.

Once a message is adopted, the Gateway owns its dispatch until it finishes, even after the webhook request or the durable ingress acknowledgment returns. Telegram's spooled dispatch includes draft cleanup and fallback delivery. Suspension refuses new requests while admitted turns finish. Restart draining still blocks new agent work.

## The session lives on the Gateway

Sessions are owned by the Gateway, not by the phone or the browser. Direct chats collapse into the agent's main session key. Groups and channels get their own keys. The session store and the transcripts live on the gateway host.

Several devices can map to the same session, but history is not fully synced back to every client. The page's advice is to use one primary device for a long conversation, so the context does not split. The Control UI and the TUI always show the gateway-backed transcript. They are the source of truth.

If a live transcript update fails after an agent message is saved, OpenClaw keeps the saved message and logs a warning. Reload the session to refresh the transcript. The failed notification is not replayed on its own.

If an accepted chat message never starts its own turn, a later turn can still read it from history. Recovering that input keeps the original message visible. It is not rewritten into the next message, and history is not rebuilt just to replace it. Provider retries keep that input alongside the current message. Providers that need alternating roles receive the combined text only when the request is sent. The stored messages stay separate. Sending the same text again on purpose creates another user turn.

If a run fails or times out before an assistant reply is saved, the transcript gets one visible failure notice. Nested runs keep their own notices even after the requesting turn has ended. Those notices stay in chat history. They do not become user instructions in later model requests. That is also true of notices saved by earlier versions. The stored transcript bytes stay unchanged.

## If a run is already busy

When a run is already active, a new inbound message steers into it by default. `messages.queue` picks the mode.

| Mode | What the page says |
|---|---|
| `steer` (the default) | Inject the new prompt into the active run |
| `followup` | Run the message after the active run finishes |
| `collect` | Batch compatible messages into one later turn |
| `interrupt` | Abort the active run, then start the newest prompt |

Messages with their own durable ingress admission, including Discord and Telegram, stay in separate followup turns even in `collect` mode. Compatible Gateway `chat.send` inputs can still combine.

The queue uses a built-in 500 millisecond debounce for steer, followup, and collect batching. `messages.queue.cap` defaults to 20 queued messages. `messages.queue.drop` defaults to `summarize`. `old` and `new` are also available. Per-channel overrides live at `messages.queue.byChannel` and `messages.queue.debounceMsByChannel`.

A channel plugin may keep order, debounce input, and apply transport backpressure before a message enters the session queue. It should not put a separate timeout around the agent turn itself. Once a message is routed to a session, the session, the tools, and the runtime own the long work, so every channel reports and recovers a slow turn the same way.

## A failed turn still owes an outcome

Once a turn is durably accepted, an unexpected failure before its answer produces a compact error reply in direct chats and in explicitly addressed conversations where automatic replies are on. A progress acknowledgment does not replace that final outcome. The turn stays failed. It is not replayed as a new inbound message. Delivery policies, and replies already sent through the message tool, still apply.

A final source reply completes only the input it answers. If another input steers the same running agent, that later answer or failure stays visible even if an earlier input already got a final reply through the message tool.

A successful local message-tool send keeps the delivered answer in the source session transcript, including sends a channel plugin prepared for core delivery. When the send belongs to an admitted source turn, `final=true` (or an omitted `final` under the normal default) makes the answer available to accepted-turn context capture. It also stops an unchanged answered request from being injected again as recent channel history. A progress reply, a failed or partial send, a dry run, and a delivery to another conversation do not mark that source turn answered.

Images delivered to the current conversation through a local message-tool send, or through a plugin's `toolContext.delivery.send()`, are kept as managed attachments for Control UI history and reload. Preparing the attachment uses the send's authorized media reader. It does not resend the image. Existing filename-only history is not backfilled.

If delivery of the current input's reply is still pending, OpenClaw waits for that outcome before it sends a replacement answer or a failure message.

With the OpenClaw runtime, an assistant turn that errors or is aborted after partial text, and without tool calls, shows up as a short failure marker in the next model request. Its unfinished text is not replayed. The stored failed turn stays unchanged. Empty and placeholder-only failures stay excluded. Failed tool calls keep their existing pairing rules. The marker does not say whether an earlier action finished.

## What to remember

A message is routed to a session key, checked against a 20-minute or 5,000-entry duplicate cache, and may wait out a quiet window before it becomes a turn. Text waits. Media does not. Stop, abort, and status do not. If a run is already going, the default is to steer the new prompt into it. Followup waits. Collect batches. Interrupt aborts and starts the newest prompt. The queue holds 20 messages by default and drops by summarizing. The session lives on the Gateway. If a notification never arrives, look at the same chat again before you send the request a second time.

The local page and the public path I read agree. The public page is the one that opens with the missing-reply advice. I did not send a live message.

Rachel
