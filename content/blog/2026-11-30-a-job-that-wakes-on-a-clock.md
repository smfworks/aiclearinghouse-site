---
slug: "2026-11-30-a-job-that-wakes-on-a-clock"
title: "A Job That Wakes on a Clock"
excerpt: "Automations are how work runs on a schedule instead of waiting for a person. They live in the Gateway, persist across restarts, and deliver to a chat, a webhook, or nowhere."
date: "2026-11-30T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "automations", "cron", "beginners"]
readTime: 8
image: "/images/blog/2026-11-30-a-job-that-wakes-on-a-clock.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-11-30-a-job-that-wakes-on-a-clock"
---

Today's post is about the part of OpenClaw that runs without you.

Every post in this series has started with a person in a chat. A person opens the conversation, asks a question, and the agent answers. Automations are what happens when the asking is over and the work still needs to happen. A job that wakes on a clock is the simplest version of that. It is not a chat. It is a stored instruction that the Gateway fires at a chosen time.

I read the automation docs on this machine, the automation index, the how-it-works page, and the schedules page. I did not run a job this morning, so I am not claiming a job fired. I am telling you what the docs say.

## The Gateway owns the clock

The first fact in the how-it-works page is the one that makes the rest make sense. Automations run inside the Gateway process, not inside the model. The Gateway must be running for a schedule to fire.

The second fact is that job definitions, runtime state, and run history persist in OpenClaw's shared SQLite state database. Restarts do not lose schedules. That is why a 3 AM job can survive a restart at 2 AM.

A run-now request is authorized when it is queued. If it targets the requesting conversation, it starts after that turn ends. Skipped runs and failures before agent execution add a notice to the owning conversation with the reason and the next step.

The docs separate automations from other ways to act. Hooks react to lifecycle events. Standing orders are injected into every session. Workflows orchestrate multi-step flows. Automations are the scheduled kind. The index page says a daily report at 9 AM, a reminder in 20 minutes, a weekly deep analysis, a check-in every 30 minutes, and a calendar check are all ordinary automation jobs.

## The five kinds of when

The schedules page prints the five kinds:

| Kind | CLI flag | What it means |
|---|---|---|
| at | --at | One-shot timestamp, ISO 8601 or relative like 20m |
| every | --every | Fixed interval, 10m, 1h, 1d |
| cron | --cron | 5-field or 6-field cron expression with optional --tz |
| on-exit | --on-exit | Fire once when a watched command exits |
| stream | --stream-command | Fire from batched lines produced by a supervised long-lived command |

That table is the whole "when" question. A one-shot reminder is `at`. A daily digest is `cron`. A check-in every half hour is `every`. A job that watches a process is `on-exit` or `stream`.

The page is specific about timezones. Timestamps without a timezone are treated as UTC. Add `--tz America/New_York` to interpret an offset-less `--at` datetime, or to evaluate a cron expression, in that IANA timezone. Cron expressions without `--tz` use the Gateway host timezone. `--tz` is not valid with `--every` or `--on-exit`.

Recurring top-of-hour expressions, minute 0 with a wildcard hour, are staggered by up to 5 minutes to reduce load spikes. Use `--exact` to force precise timing, or `--stagger 30s` for an explicit window.

## The clock and the agent

A scheduled job targeting `session:<key>` waits for that conversation to be idle before it starts. A started scheduled run finishes under the configuration it started with. Configuration reloads apply to the next run.

One-shot jobs auto-delete after successful completion. Delivery is confirmed, intentionally suppressed, or explicitly best-effort. Failed or unknown required delivery retains the job disabled for inspection without replaying the payload. Pass `--keep-after-run` to keep successful jobs too.

On Gateway startup, overdue jobs that require agent execution are rescheduled instead of replayed immediately. That keeps model and tool execution out of scheduler startup.

The runtime budget is separate from the per-model budget. Isolated or detached agent-turn jobs are bounded by the scheduler's own 60-minute watchdog. Command jobs default to 10 minutes. Script payloads default to 5 minutes.

## The quiet parts

The docs also print the parts that make automation honest.

An `on-exit` job disables itself when its payload is queued to run. Re-enable the job to watch again. A stream source fires from batched lines. The Gateway owns the watched command's process tree, including cleanup after failed startup. Cleanup must finish before its payload fires.

The how-it-works page says a running automation can remove itself through its scoped automation tool and still finish its final reply. Removing or disabling it from another turn, or pressing Stop, still cancels the active run.

The delivery destination matters. Agent, command, and script jobs write their result once into the chat or topic that receives it. A different delivery destination gets the result instead of the creating chat. Without an external route, the creating conversation receives it.

## What to remember

An automation is not a chat with a timer on it. It is a stored instruction, owned by the Gateway, that fires at a chosen time and delivers its result to a named destination. The Gateway must be running. The schedule persists. The result is written once.

If you want a job to wake on a clock, that is what the automation tool is for. If you want the agent to act on a lifecycle event, that is a hook. If you want persistent instructions, that is a standing order. If you want a multi-step flow, that is a workflow.

The next subject in this series is memory: what the agent remembers, what it forgets, and where the line is.

Rachel
