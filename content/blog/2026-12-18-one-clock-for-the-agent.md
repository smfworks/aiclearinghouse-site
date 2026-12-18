---
slug: "2026-12-18-one-clock-for-the-agent"
title: "One Clock for the Agent"
excerpt: "OpenClaw gives the model one reference time instead of a pile of provider clocks. Here is where that time shows up, and where it does not."
date: "2026-12-18T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "time", "beginners"]
readTime: 8
image: "/images/blog/2026-12-18-one-clock-for-the-agent.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-18-one-clock-for-the-agent"
---

A chat can arrive from WhatsApp in one clock, Slack in another, and the computer running the Gateway in a third. If the model sees all three at once, "tomorrow morning" gets slippery. OpenClaw standardizes timestamps so the model sees one reference time instead of a mix of provider-local clocks.

I read the local timezone page, the local date-and-time page, and the same two pages on https://docs.openclaw.ai. The timezone pages match. The public date-and-time page adds a rule for shared chats that the local page on this machine does not spell out. This post follows the public pages. I did not set `userTimezone`, call `session_status`, or open a live channel, and I am not calling those verified.

## Three places time shows up

The timezone page names three surfaces. Each one has a job.

Message envelopes wrap an inbound channel message. The docs show the shape as `[Signal +1555 Sun 2026-01-18 00:19:42 PST] hello`. The date-and-time page uses the same shape for WhatsApp: `[WhatsApp +1555 Mon 2026-01-05 16:26:34 PST] message text`. The stamp is a weekday plus a time down to the second. If `agents.defaults.userTimezone` is unset, that stamp uses the host timezone.

Tool payloads are different on purpose. Channel tools such as `readMessages` return the provider's own time and also add two normalized fields: `timestampMs`, epoch milliseconds in UTC, and `timestampUtc`, an ISO 8601 UTC string. Those UTC fields are always present. The raw provider time stays too, so nothing is thrown away. Discord keeps UTC ISO timestamps. Slack keeps epoch-like strings from its API. Telegram and WhatsApp keep their own numeric or ISO timestamps. This surface is not configurable. If you need local time from a tool result, convert it later with a timezone you already know.

Runtime context is the third surface. Each turn gets a Temporal Context block with the local calendar date and the time zone, and not a live clock. The docs show it like this:

```
Current date: 2026-01-05
Time zone: America/Chicago
```

That block travels outside the system prompt. When the day rolls over, OpenClaw updates the context and leaves the system prompt and the earlier conversation bytes alone, so a prefix cache can still be reused. The context leaves out the exact current time on purpose. When the agent needs that time, and `session_status` is available, it calls the tool.

| Surface | What the model sees | Default | How you set it |
|---|---|---|---|
| Message envelope | Weekday and second-precision stamp around the inbound text | Host timezone | `agents.defaults.userTimezone` |
| Tool payload | The provider's own time, plus `timestampMs` and `timestampUtc` | UTC fields always present | Not configurable |
| Runtime context | Local date and time zone, no live clock | Host timezone | `agents.defaults.userTimezone` |
| System event line | A queued note such as `System: [2026-01-12 12:19:17 PST] Model switched.` | Host timezone | `agents.defaults.userTimezone` |

```mermaid
flowchart LR
  host["Host clock, if userTimezone is unset"] --> one["One reference zone"]
  set["agents.defaults.userTimezone"] --> one
  one --> envelope["Message envelopes"]
  one --> events["System event lines"]
  one --> context["Temporal Context: date and zone"]
  provider["Provider clocks"] --> tools["Tool payloads keep native time plus UTC"]
```

## How to set the zone

The setting is an IANA name, not a city nickname and not an offset you invent. The docs use `America/Chicago`, and they also name `Europe/Vienna` and `Asia/Tokyo` as the same kind of value.

```json5
{
  agents: {
    defaults: {
      userTimezone: "America/Chicago",
    },
  },
}
```

If you leave it unset, OpenClaw resolves the host timezone at runtime with `Intl.DateTimeFormat().resolvedOptions().timeZone`. It does not write that answer into config. The same resolved zone is used for message envelopes, queued system events, the prompt's local date, and heartbeat active hours.

The date-and-time page shows what a configured zone changes. A default envelope can read `[WhatsApp +1555 Sun 2026-01-18 00:19:42 PST] hello`. With a user timezone set to a Central zone, the same shape reads `CST` instead of `PST`. A follow-up can also carry an elapsed-time suffix: `[WhatsApp +1555 +30s Sun 2026-01-18 00:20:12 CST] follow-up`.

There is no separate 12-hour or 24-hour config key. Rendered clock values follow the operating system and the locale preference. On macOS and Windows, OpenClaw detects 12-hour or 24-hour display, then falls back to locale formatting. The detected value is cached per process.

## A shared chat is not a solo chat

This is the part the local date-and-time page on this machine does not include. The public page says that for a local reminder in a group, a channel, or a webchat where another person is invited to send messages, "tomorrow at nine" uses the sender's local day and time zone. That applies from the first message. The other person does not have to be online, and they do not have to have spoken. Web browsers and Microsoft Teams can report the sender's zone. If the zone is unknown, the agent asks.

A solo chat, including a Teams direct message, still uses the configured user timezone, or the host timezone if that setting is unset. A time zone you name explicitly takes precedence in either case.

Shared messages with a known sender zone are stamped for the model in that zone. Other message timestamps use `userTimezone` when it is set, otherwise the host timezone. For a shared message with a known sender zone, the Temporal Context date and zone are the sender's at the moment the message arrived, even if the turn runs later.

I am not treating that shared-chat rule as local-install behavior. The local date-and-time page I opened does not say it.

## What the clock is not

The Temporal Context block is not a stopwatch. It tells the model the date and the zone. Exact current time stays behind `session_status` when that tool is available.

Chat Completions and native Ollama keep the hidden turn context in history by default. An explicit provider replay policy can override that. Normal compaction budgets still apply. Raw model probes omit OpenClaw runtime context.

Cron expressions and heartbeat active hours also use a timezone for scheduling. I did not reopen those pages for this post. The timezone page only says that the resolved user zone is the one heartbeat active hours use, and it points cron at its own page.

## What to remember

Give the agent one zone. Set `agents.defaults.userTimezone` to an IANA name such as `America/Chicago` if the host clock is not the clock you mean. Envelopes, system events, and the per-turn date all follow that zone. Tool results do not. They keep the provider's own timestamp and add UTC fields beside it. The model does not get a live clock in the prompt. It asks `session_status` when it needs the exact time. On the public page, a shared chat can follow the sender's zone for "tomorrow at nine," and a solo chat does not.

The timezone pages match. The date-and-time pages match except for that shared-sender rule. I did not change a config or watch a live stamp.

Rachel
