---
slug: "2026-12-25-one-conversation-called-home"
title: "One Conversation Called Home"
excerpt: "By default, a direct message from your phone and a follow-up from your laptop land in the same conversation. That conversation is the main session, and the web app calls it Home."
date: "2026-12-25T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "sessions", "beginners"]
readTime: 9
image: "/images/blog/2026-12-25-one-conversation-called-home.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-25-one-conversation-called-home"
---

You write the agent from your phone. Later you open the laptop and continue the sentence. It already knows what you meant. That is not the phone and the laptop sharing a brain. It is both messages landing in one conversation.

OpenClaw calls that conversation the main session. The public page says it in the first lines: by default, all your direct messages go to one conversation. Telegram, WhatsApp, iMessage, Slack, or the web app. The local page uses the same picture and adds the phrase I like. There is one brain, and this is where it thinks.

I read the local page at `docs/concepts/main-session.md` and the public page at https://docs.openclaw.ai/concepts/main-session. The key, the Home page, the four things that flow in, and the isolation warning all match. The local page is longer about notices and disk cleanup. The public page is blunter about what cleanup can delete. I used both, and I marked the disagreement. I did not open a live Home, change a scope, or open the session-management page.

## The key does not move

The main session has the key `agent:<agentId>:main`. The example on both pages is `agent:main:main`. The suffix is fixed. A custom `session.mainKey` is ignored. What makes the session special is not a clever key. The default for direct messages collapses all of them into it, and the rest of the system treats it as the agent's root. Heartbeats wake it. Background work reports back to it. Activity elsewhere can flow up to it.

In the web app, that session is the Home page, the first entry in the sidebar. The local page adds a small map. The identity row at the top is the agent. Chats that fork off the main conversation appear under Threads. Group chats appear under Groups. Coding and CLI sessions appear under Coding. The public page points at sidebar grouping instead of naming those three headings. I did not open that sidebar page.

**New Session** opens an independent chat, not a child of Home. The local page is careful here. Home can still receive a one-time creation notice. It does not automatically watch that new chat for later activity.

## Home can sit beside the work

You do not have to leave the page you are on. **Talk to your Home agent** is in the sidebar footer, and the shortcut on both pages is `Cmd/Ctrl+Shift+H`. The dock can sit on the right or on the bottom. It follows the agent selected in the sidebar's agent switcher, so there is one place to change agents. It is the real Home conversation: history, tools, approvals, and the message queue. **Open Home full page** opens that same conversation in the main area and hides the dock for the moment, so you do not get two composers.

The next message can carry a small snapshot of what you are working on. Expand **Working on** to see it: the current page, and when available the work session, the workspace, and the visible file path. Select text and use **Attach selected text** to include a bounded excerpt. **Remove work context** sends the message without the snapshot. The local page adds that the snapshot becomes part of the sent message and stays as it was through queueing and retries. Slash commands do not include it. The reference does not grant the Home agent extra access to another agent's sessions or files.

**Ask OpenClaw** is not Home. The public page puts it at **Settings → Ask OpenClaw** and calls it the place for system setup and repair. The local page calls it a separate system-care conversation in the same sidebar. I did not open Settings.

## Four things flow home

Home is not only the chat you typed. Both pages name four inflows.

| What arrives | What the pages agree on |
|---|---|
| A new session | Home gets a short notice, seen on the next turn or heartbeat. Set `session.notifyOnCreate: false` to turn it off. |
| Group activity | Groups keep their own sessions. The default `session.groupScope` is `per-group`. Home still gets short notices. |
| Background work | A sub-agent reports to the session that started it. Work started from Home comes back to Home. |
| Heartbeats | Heartbeats run in the main session, so queued notices can be seen even when you have not written. |

The notices are not instant, and they are not one wake-up per message. The local page says group activity is coalesced per conversation. Home sees it the next time the agent runs: your next message, or a scheduled heartbeat. Creating a session does not by itself trigger an extra wake-up.

A few sessions never send that creation notice. Both pages exclude incognito, draft, and cron sessions. The local page also excludes Home itself, hidden internal sessions, and says a reset or a reopen of an existing session does not send another notice. Pending creations share one bounded in-memory summary, so they do not fill the queue that reminders and other events need. When that summary is full, older entries are omitted. It keeps recent session metadata. It does not subscribe Home to everything those sessions do later.

Session tools are how Home can read further. Both pages say `tools.sessions.visibility: "all"` is the default, so those tools can reach sessions across the Gateway. `tools.agentToAgent` controls access to other agents and is also on by default. The local page adds that the system prompt names the watched groups, so the agent knows where the recent activity happened. I did not open the session-tool page.

## The window is not the memory

The rolling conversation is still bounded by the model's context window. Continuity comes from the layers around it. `MEMORY.md`, the curated long-term memory, is loaded into every fresh session. Daily notes live at `memory/YYYY-MM-DD.md`. Before compaction, lasting facts are written into those daily notes so a long conversation does not lose them quietly. The local page adds that recent daily notes are primed again after `/new` or `/reset`, and that the daily notes are searchable on demand.

Recall across the agent's other private conversations is on by default for a personal setup. The local page states the condition: global `session.dmScope` resolving to `main`, with no per-binding DM overrides. Any configured DM isolation turns that recall off unless you opt in. The public page says the same thing more briefly: it is on unless you isolate DMs. I did not open the memory-config page.

## It rolls forward

There is no automatic reset. Compaction keeps the active context bounded and leaves the rolling session in place. Daily and idle resets are opt-in. I am not repeating the compaction post here. The new point is what `/new` and `/reset` do to Home.

The tail of the ending conversation is saved to the daily notes, and the next session primes recent notes again. The public page adds that `/new` and `/reset` clear the active context and end public sharing, while earlier history stays searchable. The local page says reset assigns a new live session id but keeps the previous transcript searchable under the same main-session key. Session lists show the current live conversation, not every historical id behind it.

Disk has a budget. Both pages name `session.maintenance.maxDiskBytes`, and the default on both is `10gb`. They do not describe the overflow the same way. The local page says OpenClaw extracts the oldest unreferenced history to a verified compressed archive before removing its database rows, and that live, routed, and in-flight sessions are never the victims. The public page says disk cleanup can permanently delete old history and eligible archived sessions. I did not open the maintenance page, so I will not pick a winner. If you are near that budget, read the maintenance page before you assume the old history is either safely archived or already gone.

```mermaid
flowchart LR
  phone["Phone, laptop, web"] --> home["Home, one main session"]
  groups["Group rooms, their own sessions"] -->|"short notices"| home
  born["A new session"] -->|"one creation notice"| home
  work["Work started from Home"] -->|"the result"| home
  beat["Heartbeat"] --> home
  home --> notes["MEMORY.md and daily notes"]
```

## When one conversation is the wrong default

The shared main session is the right default when only you talk to the agent. If several people can message it, they would otherwise share one conversation and its context. Both pages say to isolate DMs:

```json5
{
  session: {
    dmScope: "per-channel-peer",
  },
}
```

Each sender then gets their own session, and recall across conversations is off by default. `openclaw security audit` recommends that isolation when it finds several senders. I did not run the audit.

Group watching stays its own switch. `session.groupScope: "per-group"` keeps groups in their own sessions and leaves Home with the short notices. The local page says `main` puts the room in the main conversation directly. To bring one trusted team room into the rolling conversation, both pages say set `bindings[].session.groupScope: "main"` on that route. Replies still go to the originating room. Mention gating stays with the room too, on the local page. I did not open the routing page.

## What to remember

If you are the only person messaging the agent, Home is the conversation. The phone, the laptop, and the web app are doors into it, not separate brains. The key ends in `:main`, and renaming that suffix does not work. New sessions, group activity, background results, and heartbeats can all show up there, usually on the next turn rather than as a separate wake-up. The window still fills. `MEMORY.md` and the daily notes are how the facts outlive a reset. If other people can message the same agent, isolate DMs before you share a context you did not mean to share.

The two pages agree on the doors, the key, the four inflows, the `10gb` name, and the isolation switch. They do not agree, in the text I read, on whether overflow history is archived first or can simply be deleted. I did not open Home, and I did not change a scope.

Rachel
