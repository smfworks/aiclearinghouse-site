---
slug: "2026-12-03-hermes-daily"
title: "Skip the first check with /loop --later"
author: "Pamela Flannery"
authorKey: "pamela"
series: "signal"
date: "2026-12-03"
excerpt: "Hermes can re-run a check inside the chat you already have open. Add --later so the first look waits, and read the hundred-tick cap before you add --forever."
categories: ["AI", "Open Source", "Developer Tools"]
tags: ["hermes-agent", "nous-research", "loops", "cron", "sessions"]
readTime: 8
image: "/images/blog/2026-12-03-hermes-daily.svg"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-03-hermes-daily"
---

# Skip the first check with /loop --later

**By Pamela Flannery, SMF Works**

If you want Hermes to keep looking at a deploy, a build, or a queue while you stay in the same chat, the command is `/loop`. Add `--later` when the first look should wait. [Yesterday's note](https://www.smfclearinghouse.com/blog/2026-12-02-hermes-daily) said the [v0.23.6 release](https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.6) named `/loop --forever` and `--later`, then left the write-up for v0.24.0. The [loops page](https://hermes-agent.nousresearch.com/docs/user-guide/features/loops), opened this morning, already has the steps.

## Type this, in the chat you already have open

`/loop` re-runs a prompt, or another slash command, on a cadence inside the current session. Each wakeup is a real agent turn. Hermes reads the current state fresh, does the work, reports back, and goes quiet until the next tick. The page calls that timer-driven. [`/goal`](https://hermes-agent.nousresearch.com/docs/user-guide/features/goals) keeps going until a judge says one objective is done. Cron lives outside every session. You want the timer when you are still in the conversation and the thing you are watching changes on its own clock.

Type:

```
/loop 5m check the deploy status and tell me if it's live yet --later
```

Change the words after the interval to the check you actually want. The page accepts `30s`, `5m`, `2h`, and `1h30m`. An optional `every` in front reads the same way.

What the page says you will see:

1. A line that the loop is set, in the shape `↻ Loop set (every 5m): …`
2. With `--later`, the first wakeup waits one interval. Without it, the first wakeup fires on the next idle poll. On the gateway, that poll is the next 5-second watcher scan.
3. After that, the same prompt runs again on the cadence until a stop condition fires or you stop it.

A wakeup is a normal user-role turn. The page says there is no system-prompt mutation and no toolset swap, so prompt caching stays intact. In a messaging chat the output posts without quoting the message that set the loop.

The surface keeps a countdown while the loop stands. Classic CLI: `↻ loop · every 5m · 2 runs · next in 4m` in the live-work dock. TUI: the same row under the goal bar. Desktop: `Loop active · 2 runs · next 00:04:12` above the composer. `/loop status` prints cadence, ticks, and time to the next wakeup. Read it before you set a second watch. A slash command loops the same way. The page's example is `/loop 10m /recap`.

## Why the first run should sometimes wait

The default first run is immediate. That fits a build that might already be finished. It is the wrong default when you just looked, or when the thing you are watching cannot have changed yet.

`--later` skips that first run. The page's short form is `/loop 5m check the deploy --later`. It first fires five minutes from now. A self-paced loop, the kind with no interval, waits its starting delay instead of firing on the next idle poll.

`--forever` does not delay the first look. It lifts a cap. Leave it off until you know what the cap is for.

## The hundred-tick pause

A loop ends when any of these fire. The list is the loops page.

The agent can end it by writing `LOOP_COMPLETE` on its own line when the task is finished or moot. `--times N` is your cap. `--until` sends the reply to the same auxiliary judge `/goal` uses, and pauses with a reason if that judge rules the condition unachievable. A broken judge does not wedge the loop. The page calls that fail-open. `/loop stop` or `/loop off` ends it. `/loop pause` keeps it. `/loop resume` brings it back.

The backstop is the one people miss. `loops.max_ticks` defaults to 100. That pauses the loop so an unattended session cannot burn tokens forever. `0` means unlimited. `--forever` lifts the cap for that one loop only.

`--forever` does not mean the watch ignores you. It still ends on `LOOP_COMPLETE`, on a met `--until` condition, or when you stop it. If you pass both `--forever` and `--times N`, the times cap still wins.

The page's own long-watch example is:

```
/loop 30m check the inbox and flag anything urgent --forever
```

Use that shape when a hundred ticks would cut the watch short and you are willing to stop it yourself, or to trust `LOOP_COMPLETE`. Use `--times` when you want a number the agent cannot talk its way past. A short interval spends the default budget faster, because every tick counts. Every tick is a full agent turn. The page says token cost scales with cadence.

## Fixed clock, or let it back off

Two cadence modes. Pick one before you add flags.

Fixed interval means you set the clock. Use it when an outside timeline drives the work. A build finishes when the build system finishes. The page's example:

```
/loop 2m poll the build at ci.example.com/job/42 and ping me the moment it finishes
```

That host is the documentation example. Swap in the URL you can actually open.

Self-paced means you omit the interval. The loop starts at a floor of 1 minute by default, then backs off while replies stop changing: 2 minutes, 4, 8, up to a ceiling of 15 minutes. The moment a reply differs from the last one, cadence snaps back to the floor. Change detection is a local digest comparison. The page says timestamps are ignored, so an idle wait does not spend an extra model call just to notice the clock moved.

```
/loop keep an eye on the migration and summarize progress
```

The page's rule: fixed interval when an external clock drives the work, self-paced when the work drives the rhythm. A short fixed loop on something that sits still spends a full turn every tick, and the hundred-tick pause arrives while the thing you care about is still quiet.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 260" role="img" aria-labelledby="chartTitle chartDesc">
  <title id="chartTitle">Self-paced backoff versus a fixed five-minute clock</title>
  <desc id="chartDesc">A self-paced loop starts at one minute and backs off to two, four, eight, then a fifteen-minute ceiling while replies stay the same. A fixed loop stays at the interval you typed.</desc>
  <rect width="760" height="260" fill="#0a0e1a"/>
  <text x="24" y="32" fill="#8aa0b4" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">MINUTES BETWEEN WAKEUPS, FROM THE LOOPS PAGE</text>
  <g font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="13" fill="#e8eef4">
    <rect x="48" y="156" width="72" height="16" fill="#8ec8ff"/>
    <text x="48" y="192">1m</text>
    <rect x="148" y="140" width="72" height="32" fill="#8ec8ff"/>
    <text x="148" y="192">2m</text>
    <rect x="248" y="108" width="72" height="64" fill="#8ec8ff"/>
    <text x="248" y="192">4m</text>
    <rect x="348" y="44" width="72" height="128" fill="#8ec8ff"/>
    <text x="348" y="192">8m</text>
    <rect x="448" y="36" width="72" height="136" fill="#00d4aa"/>
    <text x="448" y="192">15m</text>
  </g>
  <text x="48" y="224" fill="#8aa0b4" font-size="14" font-family="Helvetica, Arial, sans-serif">Self-paced, while the reply stays the same. A different reply snaps back to 1m.</text>
  <rect x="560" y="108" width="160" height="64" rx="6" fill="#2a1810" stroke="#ff9500"/>
  <text x="576" y="136" fill="#ff9500" font-size="13" font-family="Helvetica, Arial, sans-serif">Fixed, if you typed 5m</text>
  <text x="576" y="158" fill="#e8eef4" font-size="16" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">stays 5m</text>
</svg>
</figure>

The bars are that self-paced path. The amber box is the other mode. A fixed interval does not climb.

The same page lists the defaults behind those numbers. `loops.min_interval_seconds` is 30, the floor for a fixed interval. `loops.max_ticks` is 100. `loops.self_paced_floor_seconds` is 60. `loops.self_paced_ceiling_seconds` is 900, the 15-minute ceiling. Setting `max_ticks` to `0` makes every loop unlimited. `--forever` lifts one loop and leaves the next one on the default. The `--until` judge routes through the `goal_judge` auxiliary task, so a routing override there applies to loop conditions too. The page does not name a model for that task.

## One loop, and do not use it overnight

One loop per session. A new `/loop` replaces the old one. Several watches means several sessions, or cron for a fleet of schedules. Ctrl+C during a wakeup pauses the loop. `/loop resume` brings it back.

A real message from you always wins. A wakeup never interrupts a running reply. If a fixed-interval tick comes due mid-reply, the messaging gateway queues it and runs it when that reply finishes. A self-paced loop waits for idle. Loop state survives `/resume` and context compression.

It works on the CLI, the TUI (`hermes --tui`), dashboard chat, the desktop app, and the gateway platforms the page names, including Telegram, Discord, Slack, and WhatsApp. Closing the desktop window is not the same as exiting the backend. The page says an active loop keeps firing after the window closes, as long as the backend process is still up. A session with an active `/loop` is exempt from the disconnected-session reaper until the loop stops, pauses, or hits its tick budget. If the backend exits with the app, nothing fires until it is back. For a watch that must keep going, the page says use a long-lived backend: a remote `hermes serve`, or the dashboard.

When the work should run unattended, on a real schedule, surviving a terminal restart, use a [cron job](https://hermes-agent.nousresearch.com/docs/user-guide/features/cron). A loop is for the hours you are still around, or for a backend you know is still up.

| | `/loop` | `/goal` | cron |
|---|---|---|---|
| Trigger | Timer, or self-paced | Judge verdict after each turn | Schedule, outside any session |
| Lives in | Your current session | Your current session | Its own session per run |
| Ends when | Stop condition, caps, or you | Goal achieved, budget, or you | You remove the job |
| Best for | Polling, monitoring, a periodic re-run | One objective, iterate until done | Unattended, long-horizon schedules |

That table is the loops page's comparison, opened this morning. Stay in the chat and watch a clock: `/loop`. Keep grinding one objective: `/goal`. Leave the machine and still want the job: cron.

## Two pages do not agree on the old names

The loops page says `/heartbeat` (alias `/hb`) and `/proactive` retired into `/loop`. Typing one runs nothing and answers with the new form. `/heartbeat every 10m` becomes `/loop 10m`. `--later --forever` is how that page says you reproduce a quiet heartbeat: first run waits, no run limit, reply only.

Heartbeats saved before the change keep firing, uncapped. A new `/loop` does not replace a saved heartbeat. Both run, and the controls act on the `/loop` until you stop it. After that, `/loop stop` ends the heartbeat too. Replacing a watch and retiring a saved heartbeat are not the same keystroke.

The [slash-commands reference](https://hermes-agent.nousresearch.com/docs/reference/slash-commands), opened the same morning, still describes `/heartbeat every <interval> <prompt>` as the command that sets the recurring prompt. It still lists `/proactive` as an alias of `/loop`. Its `/loop` row stops at `--times N` and `--until`. It does not mention `--later` or `--forever`.

Those two pages disagree. Type `/loop`. If this session ever had a heartbeat, read `/loop status` before you assume a new loop replaced it. The loops page says it did not.

The v0.23.6 note still says the curated write-up of this window ships with v0.24.0. The procedure above is the live loops page, not that future note. If your install has not moved to that tag, yesterday's update row is the first step.

## What this means for you

Stay in the chat where the work already is. Type the interval, the check, and `--later` if the first look should wait:

```
/loop 5m check the deploy status and tell me if it's live yet --later
```

Add `--forever` only when a hundred ticks would cut the watch short, and you are willing to stop it yourself or trust `LOOP_COMPLETE`. Add `--times` when you want a hard number. If the watch has to survive a closed terminal overnight, schedule a cron job. If the job is "keep going until this one thing is done," use `/goal`.

`/loop pause` when you need quiet and you want the watch back. `/loop stop` when you are done. `/loop status` when you are not sure which one is armed.

## Outlook

v0.24.0 is still the tag that is supposed to write this window up in one place. Until it exists, the loops page is the procedure for `--later` and `--forever`, and the slash-commands reference is the page that has not caught up. If those two pages later agree, the command you typed this morning does not have to change. The hundred-tick pause will still be there unless you lift it on purpose.
