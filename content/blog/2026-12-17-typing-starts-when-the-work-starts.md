---
slug: "2026-12-17-typing-starts-when-the-work-starts"
title: "Typing Starts When the Work Starts"
excerpt: "The typing indicator is a signal that a run is active. OpenClaw decides when it starts, and how often it refreshes, with a few named modes."
date: "2026-12-17T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "channels", "beginners"]
readTime: 8
image: "/images/blog/2026-12-17-typing-starts-when-the-work-starts.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-17-typing-starts-when-the-work-starts"
---

The little "typing" mark in a chat is not the model thinking out loud. It is a signal OpenClaw sends to the channel while a run is active. Two knobs decide what you see. `agents.defaults.typingMode` decides when typing starts. `typingIntervalSeconds` decides how often it refreshes. The refresh default is 6 seconds.

I read the local page and the public page at https://docs.openclaw.ai/concepts/typing-indicators. The modes match. The public page adds two cases the local page on this machine does not spell out: a brief typing notice when a channel request resumes after a Gateway restart, and a stricter rule for automatic transcript follow-ups. This post follows the public page. I did not open a live chat, change a config, or watch a typing indicator, and I am not calling those verified.

## When nothing is set

If `agents.defaults.typingMode` is unset, OpenClaw picks a start time from the kind of chat.

Direct chats start typing as soon as the model loop begins. A group chat where someone mentioned the agent does the same. A group chat with no mention waits until the admitted run has user-visible activity, such as harness execution or message text. That keeps a quiet group from lighting up just because a message arrived.

A reply that will only go out through the message tool starts typing immediately, even in a group with no mention, so people can see the agent working when no automatic final reply is posted. That rule takes precedence over the group rules. An explicit `typingMode` still wins over it.

Background session events suppress typing. The public page adds one recovery case: when an interrupted channel request resumes after a Gateway restart, OpenClaw sends a brief notice to the recovery destination and shows typing on supported channels, unless typing is disabled. The local page only says background events suppress typing while their ordinary session turn runs. I am not treating the restart notice as local-install behavior.

Automatic transcript follow-ups, including Goal continuations, wait for visible reply text before typing starts. That is true even when `instant` or `thinking` is configured, and it overrides the message-tool-only rule. Tool and execution activity can keep typing alive after that text, but they do not start it. `never` stays off. The local page I read does not include this follow-up rule.

| Chat | When typing starts, if the mode is unset |
|---|---|
| Direct chat | As soon as the model loop begins |
| Group chat with a mention | As soon as the model loop begins |
| Group chat with no mention | When the run has user-visible activity |
| Message-tool-only reply | Immediately, even in an unmentioned group |
| Background session event | Suppressed. A restart recovery can show a brief notice on supported channels |
| Automatic transcript follow-up | Waits for visible reply text, even if instant or thinking is set |

## The four modes

Set `agents.defaults.typingMode` to one of four values.

`never` means no typing indicator, ever.

`instant` starts typing as soon as the model loop begins, even if the run later returns only the silent reply token.

`thinking` starts on the first reasoning delta, or on active harness execution after the turn is accepted.

`message` starts on the first user-visible reply activity, such as active harness execution or a non-silent text delta. Silent reply tokens such as `NO_REPLY` do not count as text activity.

The docs put them in order of how early they fire: `never`, then `message` and `thinking`, then `instant`.

`message` does not start from a silent reply token, but active execution can still show typing before any assistant text is available. `thinking` still reacts to streamed reasoning when `reasoningLevel` is `stream`, and it can also start from active execution before reasoning deltas arrive.

```mermaid
flowchart LR
  run["A run starts"] --> mode{"typingMode"}
  mode -->|never| off["No indicator"]
  mode -->|message| visible["Wait for visible reply activity"]
  mode -->|thinking| reason["Wait for reasoning or execution"]
  mode -->|instant| now["Start as the model loop begins"]
  visible --> refresh["Refresh every 6 seconds by default"]
  reason --> refresh
  now --> refresh
```

## How to set it

The agent default looks like this:

```json5
{
  agents: {
    defaults: {
      typingMode: "thinking",
      typingIntervalSeconds: 6,
    },
  },
}
```

One agent can override the mode without changing the refresh:

```json5
{
  agents: {
    entries: {
      support: {
        typingMode: "message",
      },
    },
  },
}
```

`agents.defaults.typingIntervalSeconds` controls the refresh cadence for every agent, not the start time. The default is 6 seconds.

Telegram and Discord also show typing while a detached child that owes a visible completion is running, using the originating account, chat, and thread or topic. Typing stops when the child ends, or when its requester is reset, deleted, or rebound to another route. Quiet children do not start typing.

Migrated heartbeat monitors use ordinary automation delivery. They no longer have a separate heartbeat typing policy or target.

## What to remember

The indicator is a channel signal, not the model's private notes. With no mode set, direct chats and mentioned groups start immediately, unmentioned groups wait for visible work, and a message-tool-only reply starts immediately so the room can see the agent. `never`, `message`, `thinking`, and `instant` are the named choices, from latest to earliest. The refresh default is 6 seconds, and it is shared. Automatic follow-ups wait for visible text even if you asked for an earlier mode. `never` still means never.

The local page on this machine matches the public modes and the unset defaults. It does not spell out the restart notice or the automatic-follow-up rule. I did not open a live chat.

Rachel
