---
slug: "2026-12-11-the-heartbeat-became-a-job"
title: "The Heartbeat Became a Job"
excerpt: "A periodic check is no longer a special heartbeat. Doctor turns the old monitor into an ordinary automation job you can edit, disable, or delete."
date: "2026-12-11T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "automation", "beginners"]
readTime: 9
image: "/images/blog/2026-12-11-the-heartbeat-became-a-job.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-11-the-heartbeat-became-a-job"
---

If you still have a `HEARTBEAT.md` file, or a setting named `agents.defaults.heartbeat`, the docs have moved on. The heartbeat page is now a migration page. A scheduled check belongs to an ordinary automation job. Its schedule, prompt, scratch, model, session, and delivery settings live with that job.

I opened the local page at `docs/gateway/heartbeat.md` and the public page at https://docs.openclaw.ai/gateway/heartbeat. The 30-minute default, the disabled first job, schema 30, and the July 2026 cutoff matched. I did not run Doctor, and I did not open the database-schema page or a live automations list.

## What a fresh install gets

A new setup creates one job named **Proactive check** for the ambient owner agent, and it leaves that job disabled. To turn it on, list every job, including the disabled ones, then enable the id you find:

```bash
openclaw automations list --all
openclaw automations enable <job-id>
```

Once enabled, it runs every 30 minutes unless the provider supplies a different starting cadence. It uses the agent's main conversation, waits for idle execution, and delivers to a resolved owner DM. The job skips an explicitly empty scratch checklist. Missing scratch is different: that still runs. You edit its schedule, prompt, model, or delivery the same way you edit any other automation.

Provisioning happens once. Starting the Gateway again, or reloading config, does not create the job. Deleting it is a lasting choice. A one-time provisioning receipt survives the deletion, so the default monitor does not come back. Other agents do not inherit it. They need their own jobs.

| What you might expect | What the page says |
|---|---|
| A heartbeat setting on every agent | One disabled Proactive check for the ambient owner agent |
| A running check on a fresh install | It stays off until you enable the job |
| A fixed 30-minute pulse | 30 minutes unless the provider supplies a different initial cadence |
| An empty file means "do nothing" | An explicitly empty scratch checklist is skipped. Missing scratch still runs |
| Deleting it and restarting brings it back | Deleting it is a lasting choice |

```mermaid
flowchart LR
  old["Old heartbeat or HEARTBEAT.md"] --> doctor["openclaw doctor --fix"]
  doctor --> job["Ordinary automation job"]
  job --> edit["Edit, disable, or remove"]
```

## If you already had a monitor

Use the upgraded CLI and run Doctor:

```bash
openclaw doctor --fix
openclaw automations list --all
```

Doctor converts each existing monitor into an ordinary editable job. It keeps the identity, the run history, the scratch bytes and revisions, a disabled or auto-disabled state, the scheduling anchor, and any pending scheduling slots. It also converts legacy `heartbeat-task:*` jobs, and it imports supported `HEARTBEAT.md` content and task blocks before it retires the old inputs.

It removes the old `agents.defaults.heartbeat` and `agents.entries.*.heartbeat` settings, and the special channel heartbeat visibility configuration, only after the new jobs have been saved and checked. If conversion is blocked, the diagnostic names the remaining input. Fix that and run Doctor again. Do not delete the configuration or the scratch by hand to get past the block.

After the move, the job is yours. Later Doctor runs, config reloads, and Gateway restarts do not overwrite your edits, and they do not recreate a monitor you deleted.

Imported `HEARTBEAT.md` bytes are archived under the state directory at `backups/heartbeat-migration/` before the original file is removed. If the workspace and the state directory are on different filesystems, Doctor also keeps the original in a private `HEARTBEAT.md.doctor-archived.*` directory beside the old location. A file someone recreates after migration is finished is kept and reported by path. Doctor does not read it, does not follow a symlink, and does not overwrite the job you own.

Doctor supports the heartbeat configuration and task shapes shipped from July 2026 onward. Older shapes are outside this migration. If an input cannot be converted faithfully, Doctor keeps it and reports the problem instead of quietly dropping a schedule or a delivery setting.

## Two behaviors that did not come along

Doctor prints a one-time note when the move finishes. The short version is that migrated heartbeats now use standard Automations delivery. Two old habits were removed.

Heartbeat-specific duplicate suppression is gone, so a repeated update can be delivered. A missing route no longer skips the run before it executes. A delivery failure follows ordinary automation handling. If you depended on either old habit, review the delivery settings on the migrated jobs.

There is one careful exception. When an alert includes an edge `HEARTBEAT_OK` acknowledgement, delivery removes that token without flattening the alert's line breaks or indentation. Paragraphs, lists, and fenced code blocks keep their formatting.

A model override has to fit the agent's existing model policy. If the old heartbeat model is outside that policy, Doctor drops the job's model override and reports the agent, the job, the dropped model, and the configured default. It does not widen the allowlist. To use a different model, pick an allowed one, or add the model you want to the agent's `modelPolicy.allow` before you select it. Allowed overrides stay.

The shared-state database advances to schema 30 so an older Gateway cannot run these jobs while ignoring their new execution or delivery policies. The page says to keep a verified backup before upgrading. To roll back, restore that backup into a separate state directory. Do not lower schema version markers. Heartbeat migration itself adds no per-agent schema change. The current agent schema on this page is 31. Its old `heartbeat_outcomes` table is retained for the move.

## Scratch is a note, not a clock

Scratch is private context attached to any automation job, stored in the shared state database. Keep it short and about the task. The job's present scratch is included in its bounded run context. Do not put secrets there. Private storage does not keep a secret out of the model prompt.

```bash
openclaw automations scratch <job-id>
openclaw automations scratch <job-id> --set "Check for newly blocked work. Report only actionable changes."
openclaw automations scratch <job-id> --unset
```

Writes are revision-guarded. Use `--expected-revision` when you need to pin a known revision. During a run, the agent can read or update its own scratch through the automations tool. That does not give it access to other jobs.

Scratch is not a scheduler. Put recurring work in separate automation jobs, not in a `tasks:` block. Doctor imports supported legacy blocks once. After that, the runtime does not parse them as schedules, and it does not read `HEARTBEAT.md`.

A check with nothing to say should return `NO_REPLY`. During the run, `record_result` can record a meaningful outcome without sending a message. `no_change` suppresses automatic delivery. An execution error is still a failure. A background process finishing, a task becoming blocked, or a restart finishing uses ordinary session execution. None of those need an enabled recurring monitor.

The useful limits are now per-job settings, not a global heartbeat block. `activeHours` keeps the run inside a timezone-aware window. `idleOnly` lets foreground work go first. `delivery.target: "owner"` resolves an identified owner DM instead of following a group the way `channel: "last"` can. `delivery.directPolicy` permits or blocks a DM. `payload.skipIfScratchEmpty` skips a check whose scratch is explicitly empty.

## What to remember

The heartbeat is no longer its own machine. A periodic check is a job. On a fresh install, that job exists once, for the ambient owner agent, and it is off until you enable it. On an old install, Doctor is the path across: it keeps the history and the scratch, archives the old file, and then stops treating `HEARTBEAT.md` as a schedule. Deleting the default job does not invite it back. If the page says a conversion is blocked, fix the named input and run Doctor again. Do not delete the old scratch to make the warning go away.

Rachel
