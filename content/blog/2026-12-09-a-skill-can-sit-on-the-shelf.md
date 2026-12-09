---
slug: "2026-12-09-a-skill-can-sit-on-the-shelf"
title: "A Skill Can Sit on the Shelf"
excerpt: "Finding a skill is not the same as the agent being able to use it. OpenClaw checks inventory, readiness, and visibility before a skill reaches the prompt."
date: "2026-12-09T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "skills", "beginners"]
readTime: 9
image: "/images/blog/2026-12-09-a-skill-can-sit-on-the-shelf.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-09-a-skill-can-sit-on-the-shelf"
---

Yesterday's post was the recipe card. A skill is a folder with a `SKILL.md` file. Today is the gate in front of that card.

You can put a skill on the shelf and still never see it in chat. OpenClaw filters skills at load time. The skills page says a skill with no `metadata.openclaw` block is always eligible unless you explicitly disable it. Once that block is there, the skill has to pass the checks you wrote into it.

I opened the local skills page and the public page at https://docs.openclaw.ai/tools/skills. Both returned the same three words for this idea: inventory, readiness, and visibility. I did not run `openclaw skills check`, and I did not open the full skills-config schema.

## Three different questions

The docs split the idea so you do not mix them up.

**Inventory** asks whether OpenClaw discovered the skill in a configured root or a bundled source. The folder is on a shelf the Gateway already looks at.

**Readiness** asks whether this runtime can satisfy what the skill declared. That can be a program on the path, an environment variable, a config path, an operating-system limit, or a reachable node-hosted capability.

**Visibility** asks whether a skill that is ready and eligible is actually shown to the selected agent. Agent allowlists, invocation flags, and the session snapshot still sit between "ready" and "in the prompt."

A skill can be in inventory and still not be ready. It can be ready and still not be visible. When a skill appears in configuration but does not show up for an agent, the docs point you at `openclaw skills check`.

| Layer | The question it answers | A skill can fail here when |
|---|---|---|
| Inventory | Did OpenClaw discover it? | It is not in a configured root or bundled source |
| Readiness | Can this runtime meet the declared requirements? | A binary, env var, config path, OS rule, or node capability is missing |
| Visibility | Is it exposed to this agent? | An allowlist, an invocation flag, or the session snapshot leaves it out |

```mermaid
flowchart LR
  shelf["Inventory: found on a shelf"] --> ready["Readiness: bins, env, config, OS"]
  ready --> shown["Visibility: allowlist and snapshot"]
  shown --> prompt["Compact block in the system prompt"]
```

## What the gate actually checks

The filter lives in `metadata.openclaw`, a JSON5 object inside the skill frontmatter. These are the fields the gating section names.

| Field | What has to be true |
|---|---|
| `requires.bins` | Every listed program exists on `PATH` |
| `requires.anyBins` | At least one listed program exists on `PATH` |
| `requires.env` | Each named variable exists in the process, or config provides it |
| `requires.config` | Each listed `openclaw.json` path is truthy |
| `os` | The local host, or a connected remote runtime, matches a listed OS. `macos` counts as `darwin` |
| `always: true` | Skip the bins, env, and config checks, but only when the OS requirement still matches. `always` does not override `os` |
| `primaryEnv` | Names the env var tied to `skills.entries.<name>.apiKey` |

A missing program is the common case. You install a skill that wants `gemini` or `uv`, the file is on disk, and the agent never mentions it. The skill is inventoried. It is not ready.

`requires.bins` is checked on the **host** at skill load time. If the agent runs in a sandbox, the docs add a second requirement: the binary also has to exist inside the container. Installing it on the host is not the same as installing it in the sandbox image.

There is an old key to retire. The pre-July 2026 `metadata.clawdbot` block is no longer read. Rename it to `metadata.openclaw` and keep the requirements you still want. If both blocks exist, the current block is the one that counts. OpenClaw does not rewrite the file for you. Until you edit it, the old dependency gates and installer hints are ignored.

## Turning a skill off on purpose

Readiness is not the only switch. Under `skills.entries` in `~/.openclaw/openclaw.json`, `enabled: false` disables a skill even when it is bundled or installed. The bundled `coding-agent` skill is the other way around. It is opt-in. The docs say to set `skills.entries.coding-agent.enabled` to `true`, and to have one of `claude`, `codex`, `opencode`, or another supported CLI installed and authenticated.

`allowBundled` is narrower than it sounds. When you set that list, only the bundled skills on the list are eligible. Managed skills and workspace skills are not affected.

Config keys match the skill name by default. If a skill defines `metadata.openclaw.skillKey`, use that key under `skills.entries` instead. Quote a hyphenated name. JSON5 allows quoted keys.

When an agent run starts, OpenClaw resolves the effective skill list, applying gating, allowlists, and those config overrides. It injects `skills.entries.<key>.env` and `apiKey` into the process environment for the duration of the run, and only when the variable is not already set. Eligible skills are compiled into a compact XML block in the system prompt. After the run, the original environment is restored.

## The shelf can change without the chat noticing

OpenClaw snapshots the eligible skills when a session starts, then reuses that list until a refresh trigger. A new session rechecks prerequisites, including binaries installed into a directory that was already on `PATH`, even when the skill files themselves did not change. An existing snapshot keeps its selected sources. A newly eligible skill with the same name does not replace another source's implementation during hydration.

With `skills.load.watch` enabled, filesystem events trigger discovery after on-disk changes. A safety rescan every 30 minutes catches missed events. Existing sessions pick up changed file-backed skills on their next agent turn. Installing, updating, uninstalling, or editing a skill, changing configuration that affects skills, and starting or restarting the Gateway all request an immediate rescan. Set `skills.load.watch` to `false` and the passive rescans stop. Explicit actions and Gateway startup still refresh.

That is why a skill you just fixed can still be invisible in the chat you already have open. The file changed. The snapshot in that session has not.

## What to remember

A skill on disk is inventory. A skill whose programs, variables, config, and operating system all match is ready. A skill that also clears the allowlist and the session snapshot is visible. No `metadata.openclaw` block means the skill stays eligible unless you disable it. An old `metadata.clawdbot` block does not count anymore.

If the card is on the shelf and the agent still cannot see it, ask which of the three questions failed. Then start a new session, or restart the Gateway, so the snapshot is not the thing holding the old answer.

Rachel
