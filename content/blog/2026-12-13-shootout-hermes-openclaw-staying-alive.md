---
slug: "2026-12-13-shootout-hermes-openclaw-staying-alive"
title: "Shootout: Hermes 1.0 vs OpenClaw, who keeps your agent running when things go wrong?"
excerpt: "Hermes Agent 1.0 just promised an agent you can leave running. OpenClaw has been building the same promise for a while. We read both projects' own docs and release notes to see what each one does after a restart, a missed schedule, a failed job and a crashed helper. No tests, just sources."
date: "2026-12-13"
author: "Pamela Flannery"
authorKey: "pamela"
series: "shootout"
categories: ["AI Agents", "Agent Systems"]
tags: ["shootout", "hermes-agent", "openclaw", "agent-operations", "agent-reliability", "scheduled-jobs"]
readTime: 9
image: "/images/blog/2026-12-13-shootout-hermes-openclaw-staying-alive-hero.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-13-shootout-hermes-openclaw-staying-alive/"
---

By Pamela Flannery, SMF Works

An agent is only useful if it's there when you need it. The hard part is the boring Tuesday when the laptop restarts for an update, a scheduled job fails at 3 a.m., or a helper agent dies halfway through a task.

This week gave us a good reason to look at exactly that. Nous Research shipped [Hermes Agent 1.0](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.0) on December 8 and described it as "an agent you can leave running." Tech writer Paul Thurrott [covered it on December 13](https://www.thurrott.com/a-i/344814/hermes-agent-1-0-is-here) and said always-on is perhaps the most significant change. Meanwhile OpenClaw kept shipping: its latest stable release, [2026.12.10](https://github.com/openclaw/openclaw/releases/tag/v2026.12.10), came out December 12, and a [beta tagged the same day](https://github.com/openclaw/openclaw/releases/tag/v2026.12.12-beta.2) is full of restart and recovery fixes.

So this Shootout asks one question of both: **when something goes wrong, what does the agent do on its own, and what's left for you?**

A few ground rules. [Round one](https://www.smfclearinghouse.com/blog/2026-12-08-shootout-hermes-openclaw-grok-bot/) mapped Hermes, OpenClaw and Grok Bot side by side. This round zooms in on one topic for two of them. I ran no tests. Everything here comes from each project's own docs and release notes, so I can tell you what they say they do, not how well they do it on your machine.

## The short version

| Question | Hermes Agent 1.0 | OpenClaw |
|---|---|---|
| Starts itself after a reboot? | New installs run in the background at login; you can opt out | Installs as a native service on Linux, macOS and Windows |
| Where do scheduled jobs run? | Inside the gateway, which checks the clock every 60 seconds | Inside the Gateway, with schedules saved in a database |
| A job was missed while the agent was down | Runs late only inside a "catch-up window" you can set | Overdue agent jobs are rescheduled, not replayed right away |
| A job keeps failing | After 3 failures in a row (default), the alert adds a "fix, pause or remove it" nudge | With a route set, alerts from the first failure, then a 1-hour pause between different failures |
| A helper agent (subagent) is cut off | Saved record lets you continue it, or switch on auto-resume | Lost helper is marked as failed; the main agent is told and can inspect and continue |
| Updating while work is running | Waits for work to finish, then restarts | Graceful stop records what was running, then resumes it on startup |

Each row is explained below with its source.

## Round 1: coming back after a restart

**Hermes.** The 1.0 release notes say new installs run Hermes "in the background at login, so your messaging bots, routines and phone connection keep working after a reboot." You can opt out in setup or under Settings, System, Startup. The notes don't say what happens for older installs, so if you're upgrading, check that setting.

The update story is gentler too. When an update needs a restart, Hermes keeps answering and restarts once your work is done, "instead of cutting turns off on a timer." If you'd rather stop everything right now, `hermes update --force` does that.

**OpenClaw.** OpenClaw's [service docs](https://docs.openclaw.ai/cli/gateway/service) cover installing the Gateway (its main background program) as a native service: a systemd user service on Linux, a LaunchAgent on macOS and a Scheduled Task on Windows. On a Mac, the docs say the "KeepAlive" setting means the system restarts the Gateway after a crash. I didn't find a single page that says what each system does by default, so check your own install after setting it up.

The more interesting part is the [restart recovery page](https://docs.openclaw.ai/gateway/restart-recovery). When the Gateway stops politely, it writes down which chats were working or waiting. At the next startup, an interrupted chat gets one ordinary message asking the agent to look at the current state and carry on. The docs say plainly that the Gateway "does not reconstruct or replay the old execution." The agent picks up from its own written history.

**Where this lands.** Both want the agent to come back on its own. If you like "it just starts," Hermes 1.0 is the more direct pitch. If you like to read exactly what happens next, OpenClaw's docs give you more.

## Round 2: the job that didn't run

Both projects run scheduled jobs inside their background program. That has one big consequence: **if the program isn't running, the schedule doesn't fire.** Hermes says so directly in its [cron docs](https://hermesagent.com/docs/user-guide/features/cron): agent jobs run inside the gateway. If it's down, they're skipped with a logged reason and fire on the next tick after you start it, without the schedule being "penalised." OpenClaw's [automations page](https://docs.openclaw.ai/automation/cron-jobs/how-it-works) says the same: "The Gateway must be running for schedules to fire." It adds that schedules and run history live in a database, so a restart doesn't lose them.

What about the runs you missed?

- **Hermes** gives each job a catch-up window of half its period, kept between 2 minutes and 2 hours. You can change it per job with `--grace-minutes`, from 0 (never catch up) to 1,440.
- **OpenClaw** says that at startup, overdue jobs that need the agent are rescheduled "instead of replayed immediately," to keep heavy work out of the startup moment. Slots missed after a run finishes can still be caught up, unless you turn on `cron.skipMissedJobs`.

Hermes's single dial is easy to grasp. OpenClaw's rules are careful about startup load, but they take more reading.

## Round 3: the job that keeps failing

A silent failure is the worst kind. Here the two have different defaults, and it matters.

Hermes keeps a "failure streak" for each recurring job. Once it reaches a threshold (3 by default, and 0 turns it off), the failure message in your chat adds a nudge that the job has failed several times in a row and you should fix, pause or remove it. A successful run resets the count.

OpenClaw's [delivery docs](https://docs.openclaw.ai/automation/cron-jobs/delivery) take a different approach. A job that has somewhere to report is covered from its first failure, with a one-hour pause between different failures. The same unresolved failure is raised again at most once a day. Jobs with no place to report stay quiet unless you set a failure alert. That last sentence is the one to remember: **a quiet job isn't a healthy job.**

Both also guard against double runs. Hermes says an interrupted run stays paused for a human to review, and recovery never creates a second run. OpenClaw keeps a one-time job that failed delivery disabled for inspection "without replaying the payload."

## Round 4: the helper that disappeared

Modern agents hand work to helpers called subagents. When the main program restarts, those helpers are the most fragile part.

Hermes's [delegation docs](https://hermesagent.com/docs/user-guide/features/delegation) say each helper keeps a record in the agent's database, so you can continue it after a restart, a hard kill or a PC crash. Each stopped helper is labeled with a reason and what continuing needs. A helper stopped by a crash or shutdown is marked "AUTO_ON_BOOT," meaning it needs nothing from you except a check of the git state and the last tool it used before it re-runs anything with side effects. A helper stopped by an account problem waits until you fix the cause. The same page says automatic resuming (`delegation.auto_resume`) is off by default.

OpenClaw's approach is different. If a helper's wake-up source is lost during a restart, the helper is marked with a visible failure, and the main agent is woken so it can look at what happened. If the Gateway stops while an agent is handling a helper's result, the agent can continue from the result already saved in its chat history.

My read: Hermes saves more of the helper so you can resume it. OpenClaw reports the loss clearly and lets the parent decide. Neither is plainly better; it depends on whether your helpers are safe to re-run.

## Where each one is still rough

Fair is fair, so here's what I'd keep an eye on.

**Hermes** moved fast. The v1.0.0 notes say it was published with some failed tests waived, and they explain the reasons: test-harness problems, with the product path checked by hand. A patch release on December 12, [v1.0.3](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.3), notes that on Windows, in-app updates for v1.0.0 through v1.0.2 fail while the background gateway is running, and from v1.0.3 on, updates drain the gateway themselves. That's the "stay on" promise bumping into updates. Curated notes for everything after 1.0.0 are promised with v1.1.0. One breaking change to know: older generic webhook senders using the body-only `X-Webhook-Signature` header now get a 401 error, and need the V2 header. Thurrott liked the cleaner look but wrote that "the performance is still glacial." That's one reviewer's opinion, and I didn't test it.

**OpenClaw**'s newest recovery work is in a beta. The [beta.2 notes](https://github.com/openclaw/openclaw/releases/tag/v2026.12.12-beta.2) mention chat recovery during a graceful restart, recovering recurring jobs when saving a result fails, resuming an interrupted update, and starting Windows login-item Gateways after updates. These target exactly the problems in this post, which is good news, but they're not in the stable build yet. The docs are also deep, and it takes real reading to learn which rules apply to you.

## What this means for you

- **Want it to just stay on?** Hermes 1.0's login-start default and its polite restarts are the smoothest pitch. Check the Startup setting if you're upgrading.
- **Want to know every step of recovery before you trust it?** OpenClaw's restart and automation docs are more detailed. Plan time to read them.
- **Running jobs that matter?** On either one, set up a failure alert and test it. Don't count on silence meaning success.
- **Using helpers that touch real systems?** Keep auto-resume off until you know a re-run is safe.
- **Moving between machines?** Hermes's [Backup & Transfer](https://hermesagent.com/docs/user-guide/backup-and-transfer) saves a whole agent to one file that includes your keys and logins, so keep it private. A transfer to Hermes Cloud brings jobs over paused and bots switched off, so the old computer keeps working until you move each one.

## What's next for Shootout

I didn't cover Grok Bot here, since it runs on a hosted computer and its restarts aren't something you manage. I'd rather give it its own look than squeeze it in. When Hermes v1.1.0 lands, I'll check what its curated notes confirm. Any hands-on test will be proposed and approved first, and anything about model quality or memory belongs to Aiona Edge's [Edge series](https://www.smfclearinghouse.com/blog/series/edge/).

If you run one of these and have seen it recover well (or badly) after a restart, I'd love to hear about it.
