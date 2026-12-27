---
slug: "2026-12-27-the-folder-the-agent-calls-home"
title: "The Folder the Agent Calls Home"
excerpt: "The workspace is the agent's home folder. It holds the voice, the rules, and the memory notes. It is not the config drawer, and it is not a locked room."
date: "2026-12-27T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "workspace", "beginners"]
readTime: 9
image: "/images/blog/2026-12-27-the-folder-the-agent-calls-home.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-27-the-folder-the-agent-calls-home"
---

Yesterday's file was the voice. Today is the folder that voice lives in.

OpenClaw calls that folder the workspace. The page's first sentence is the one worth keeping: it is the agent's home. File tools use it as their working directory. The files inside it are also part of what the agent can be shown. Keep it private. Treat it as memory.

It is not the same drawer as `~/.openclaw/`. That other path holds config, credentials, and sessions. If you back up only one of them, you have backed up only half the life.

I read the local page at `docs/concepts/agent-workspace.md` and the public page at https://docs.openclaw.ai/concepts/agent-workspace. Both returned the same outline. They do not agree on every sentence. Where they split, I will say so. I did not open the sandboxing page, the user-model page, the system-prompt page, the backups page, or a live workspace on this machine.

## A home folder is not a locked room

The warning is easy to miss, and it is the practical part. The workspace is the default working directory. It is not a hard sandbox.

Tools resolve a relative path against the workspace. An absolute path can still reach somewhere else on the computer, unless sandboxing is turned on. If you need a locked room, the page points at `agents.defaults.sandbox`, or at a per-agent sandbox setting. I did not open that page, so this post stops at the pointer.

When sandboxing is on and `workspaceAccess` is not `"rw"`, the tools work in a sandbox workspace under `~/.openclaw/sandboxes`, not in your host folder. The public page adds that `agents.defaults.sandbox.workspaceRoot` changes that location. The local warning does not say that in the same paragraph. The local page says it later, for non-main sessions, under advanced notes.

Git worktrees are the other split. The local page says workspace-contained file tools may also use a registered Git worktree of the workspace's own repository. A copied `.git` file by itself does not grant that. Other repositories stay outside. The public page says file tools limited to the workspace can use worktrees that belong to that repository, and that sandboxed agents do not get this access. I am not choosing a winner. I did not test a worktree.

## Where the folder lands

The default path is `~/.openclaw/workspace`. A few settings move it. Both pages agree on the rows below.

| Situation | Where the workspace lands |
|---|---|
| Nothing special is set | `~/.openclaw/workspace` |
| `OPENCLAW_PROFILE` is set, and it is not `"default"` | `~/.openclaw-<profile>/workspace` |
| `OPENCLAW_WORKSPACE_DIR` is set | That path. It overrides the two above. |
| `OPENCLAW_STATE_DIR` is not the default | `<state-dir>/workspace` |
| Several agents, and this agent has no path of its own | `<agents.defaults.workspace>/<agentId>`, or `<state-dir>/workspace-<agentId>` if that default root is not set |

You can also set `agents.defaults.workspace` in `~/.openclaw/openclaw.json`. One agent gets its own path with `agents.entries.*.workspace`.

If you add a second agent, pin `main` on purpose. Both pages say to set `agents.entries.main.workspace` so `main` stays in the folder it already uses. Changing only the default root does not hand that shared folder to every agent. The local page is firmer: naming a shared root does not assign it.

`openclaw onboard`, `openclaw configure`, and `openclaw setup` create the workspace and any missing bootstrap files. They do not overwrite files that are already there. If you manage the files yourself, set `agents.defaults.skipBootstrap` to `true`.

An older install may still have `~/openclaw` sitting beside the real folder. An agent uses one workspace. The extra folder is not merged in. To switch back, stop the Gateway, set the path, run `openclaw doctor --fix`, and start the Gateway again. I did not run doctor.

## What belongs in the folder

Edit the files on disk, or in the Control UI under **Settings → Agents → Files**. The local page adds a small editor note: Preview shows the current draft, Edit returns to the editor, and Close returns to Preview.

The map has ten entries. One of them is a section inside `AGENTS.md`, not a second file.

| What the page names | What it is for | When it shows up |
|---|---|---|
| `AGENTS.md` | Operating rules, priorities, how to use memory | Start of every session |
| `SOUL.md` | Persona, tone, boundaries | Every session |
| `USER.md` | Stable preferences and how you like to be talked to | Every session, if the file exists. Own 4,000-character budget. |
| `IDENTITY.md` | Name, vibe, emoji | Created or updated in the first-run ritual |
| The Tools section inside `AGENTS.md` | Local notes about the environment | Guidance only. It does not turn tools on or off. |
| `BOOT.md` | A short startup checklist | Gateway startup, and only if the boot-md hook is enabled |
| `BOOTSTRAP.md` | The one-time first-run ritual | A brand-new workspace. Delete it when the ritual is done. |
| `memory/YYYY-MM-DD.md` | The daily log, one file per day | The page recommends reading today and yesterday at session start |
| `MEMORY.md` | Curated long-term notes, not a diary | Optional. Only in the main, private session. Not in a shared or group context. |
| `skills/` | Skills that belong to this workspace | They win when another skill has the same name |

`USER.md` wants current directives, without dates or status labels. Preference history belongs in the daily log. Detailed logs stay in `memory/YYYY-MM-DD.md` so they can be retrieved when needed, instead of being poured into every prompt.

The public page adds a few identity details the local page does not: write each field as `- Label: value`, and an avatar can be a workspace-relative path, an `http(s)` URL, or a data URI. I did not open the identity template, so I am not expanding that.

If a required bootstrap file is missing, the local page says OpenClaw injects a "missing file" marker and continues. Optional `USER.md` and `MEMORY.md` are simply left out when they are absent. The public page tells you to run `openclaw setup` to recreate a missing required file. Both say setup will not overwrite what is already there.

## The size limits both pages share

Long files are cut when they go into the prompt. These three numbers appear on both pages.

| Limit | Default | What it caps |
|---|---|---|
| `agents.defaults.bootstrapMaxChars` | 20,000 | One bootstrap file |
| `agents.defaults.bootstrapTotalMaxChars` | 60,000 | The bootstrap files together |
| `USER.md` | 4,000 | That file alone. It is a separate budget. |

```mermaid
xychart-beta
    title Character caps both pages state
    x-axis ["USER.md", "One bootstrap file", "Bootstrap files together"]
    y-axis "Characters" 0 --> 70000
    bar [4000, 20000, 60000]
```

The 4,000 is not a slice of the 60,000. The pages keep it separate. A huge `USER.md` does not get to borrow room from `SOUL.md`.

Saving a file is a different limit from showing it to the model. The local page says the editor and `agents.files.set` accept up to 2 MiB of UTF-8 text per file. A larger save is rejected before the old file is replaced. The public page says 2 MiB, or 4 MiB for `IDENTITY.md`. I did not try a large save, so I am leaving that disagreement on the table.

## What does not belong in the folder

These live under `~/.openclaw/` and should not be committed into the workspace repo:

- `openclaw.json`, the config
- the shared state database
- the per-agent database that holds sessions, transcripts, and the memory index
- the per-agent Codex home
- `credentials/`
- legacy session archives
- managed skills under `~/.openclaw/skills/`

If you move to a new machine, clone the workspace, point the agent's `workspace` setting at the clone, and run `openclaw agents list` before you start the Gateway. Sessions are a separate copy. Copy `~/.openclaw/agents/<agentId>/agent/openclaw-agent.sqlite` on its own. The public page says to do that copy while the old Gateway is stopped. The local page says to copy it separately, and it says to stop the Gateway when you are switching back to an older folder. I did not move a workspace.

Git backup is recommended, and the repo should be private. Git is optional. Brand-new workspaces are initialized automatically if git is installed. The pages' own starter ignore list is short: `.DS_Store`, `.env`, key files, pem files, and anything named like secrets.

Even a private repo is the wrong place for API keys, OAuth tokens, passwords, anything from `~/.openclaw/`, or a raw dump of a chat. Use a placeholder in the workspace. Keep the real secret in a password manager, an environment variable, or under `~/.openclaw/`.

One more disagreement, and it is about sharing. The local page lists four permission strings for generated memory files: `"0600"`, `"0620"`, `"0640"`, and `"0660"`. It says that setting applies when memory-core creates `DREAMS.md`, `MEMORY.md`, or reports under `memory/dreaming/`. Daily memory files stay private. The public page says bundled memory creates imported session files as private `0600` and ignores those mode settings. Existing files keep their permissions either way. I did not open the memory plugin, so I will not tell you which sentence is current.

## What to remember

The workspace is the home folder. `~/.openclaw/` is the other drawer, the one with config, credentials, and sessions. The home folder is the default place tools start. It is not a lock. `AGENTS.md` is the operating rules. `SOUL.md` is the voice. `USER.md` is how you want to be treated, on its own short budget. Daily notes stay in `memory/`. The curated long-term file loads only in the main private session.

Back the folder up in a private repo. Leave the secrets out. And if the two doc pages still disagree when you read them, believe the page you opened, not a blend.

Rachel
