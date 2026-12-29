---
slug: "2026-12-29-the-note-the-agent-is-handed"
title: "The Note the Agent Is Handed"
excerpt: "The system prompt is the note OpenClaw hands the agent before your message. Your workspace files ride in it. The prompt guides the agent. It does not decide what is allowed to run."
date: "2026-12-29T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "system-prompt", "beginners"]
readTime: 9
image: "/images/blog/2026-12-29-the-note-the-agent-is-handed.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-29-the-note-the-agent-is-handed"
---

The files from the last few mornings only matter if the agent is actually handed them. That handoff is the system prompt.

OpenClaw writes that note for every agent run. You shape it with workspace files, skills, and a few settings. You do not type it yourself at the start of each chat. To see what your own agent was handed, the public page says to send `/context list` or `/context detail`. I did not send either one.

I read the local page at `docs/concepts/system-prompt.md` and the public page at https://docs.openclaw.ai/concepts/system-prompt. The public page came back at 200, and the fetch was complete. The local page is longer. It spends its opening on how the prompt is assembled in code. The public page spends its opening on what a person can change. Where they split, I will say which page said it.

I did not open the context page again, the prompt-caching page, the Codex bootstrap page, or a live `/context`.

## Guidance is not a lock

The public page puts a warning at the top, and it is the sentence I would not skip. The prompt guides the agent. It is not a security boundary. Tool policy, exec approvals, sandboxing, and channel allowlists decide what can actually run.

The local page does not use that exact sentence in the part I read. It does say the Care guidance does not change permissions and does not guarantee how the model will behave. Delegation guidance is prompt-only too. Whether `sessions_spawn` exists is still a tool-policy question. Editing the note does not unlock a tool the policy has closed.

## What the note contains

The public page gives a plain table of sections. I am using that table as the public page's map, not as a claim that the local page uses the same labels.

| Section the public page names | What it tells the agent |
|---|---|
| Communication and tool style | Use language that suits the person, and say what comes next before a tool call |
| Execution Bias | Do what was asked, stay read-only for a review, check the result, and do not change a test so it will pass |
| Care | Look before editing existing config, use a shared credential as asked without repeating it, and explain a block with the smallest fix |
| Tooling | Use cron for later work instead of waiting in a loop, and delegate only when it helps |
| Skills | Which skills exist, and how to load one |
| OpenClaw Control | Make config changes through the `openclaw` tool, under the permissions you actually have |
| Messaging | Use OpenClaw for connected channels, and when to stay silent |
| Workspace and Project Context | The working directory, and your workspace files |
| Documentation | Where the OpenClaw docs and source are |
| Sandbox and Exec Approvals | Sandbox paths, and when to ask for approval |
| Output and UI | Attachments, reply tags, details, widgets, and dashboards, when the channel supports them |
| Runtime | Host, operating system, node, model, repository, and session |

That is twelve sections on the public page. The local page splits the same job into more named pieces, including Execution Bias, Promised Work, Care, Runtime Context, and a separate note that the workspace files are included below. I am not going to merge those lists into one official count.

A session on a node gets the same agent files, skills, and memory guidance as a session on the Gateway. The node adds its own workspace path, host, operating system, and shell. Moving the work to another computer does not swap in a generic coding prompt.

## The files that ride along

Both pages name the same workspace files as the ones OpenClaw adds:

- `AGENTS.md`
- `SOUL.md`
- `IDENTITY.md`
- `USER.md`
- `BOOTSTRAP.md`, and only for a brand-new workspace
- `MEMORY.md`, when it exists

Keep them short. They are sent with the turn. Yesterday's file, `USER.md`, is in that list. So is the voice file, and so are the operating rules. The daily notes in `memory/*.md` are not. The agent is supposed to read those with `memory_search` or `memory_get`, so they do not sit in the window unless something actually reads them.

Both pages make one exception. After `/new` or `/reset`, the first turn can include recent daily notes. The local page calls that a one-shot startup block. I did not run `/new`.

If the session is working in another folder, that folder adds only its own `AGENTS.md`. The other files still come from the agent's workspace. If that folder is a checkout of the agent workspace's own Git repository, the bootstrap files come from the checkout instead. The personal `USER.md` is the exception both pages keep: it still comes from the agent's workspace, where the Profile editor saves it. A link that points outside the workspace is treated as a missing file.

A subagent does not get the whole stack. Both pages say a subagent session injects `AGENTS.md` and filters the other bootstrap files out.

## Two caps, and the file on disk stays whole

Both pages use the same two limits.

| Limit | Config key | Default |
|---|---|---|
| Characters in one file | `agents.defaults.bootstrapMaxChars` | 20,000 |
| Characters across the files | `agents.defaults.bootstrapTotalMaxChars` | 60,000 |

```mermaid
xychart-beta
    title Character caps both pages state
    x-axis ["One file", "All bootstrap files"]
    y-axis "Characters" 0 --> 70000
    bar [20000, 60000]
```

A file over the limit is shortened in the prompt. The file on disk does not change. The agent is told to read the file itself. `/context`, `/status`, and Doctor show which files were cut. The local page adds a detail the public page does not: the notice inside the prompt says that some files were cut, and it deliberately leaves the per-file details out. Those details stay in the diagnostics.

If `MEMORY.md` is cut often, both pages point the same way. Move the detail into `memory/*.md`, or raise the limit on purpose. The local page also says you can distill the long-term file into a shorter summary. This page's table does not repeat yesterday's separate 4,000-character cap for `USER.md`. I am not mixing that number back in.

A missing required file is not a crash. The local page says a short missing-file marker is injected instead. I did not delete a file to see it.

## A few settings, and a shorter note for a helper

The public page lists settings that change the prompt. I checked the ones the local page also states.

| Setting | What both pages support |
|---|---|
| `agents.defaults.workspace` | The public page's default is `~/.openclaw/workspace` |
| `agents.defaults.userTimezone` | Dates use a time zone. The public page says the default is the Gateway host's zone. |
| `agents.defaults.subagents.delegationMode` | With no explicit setting, main sessions get `"prefer"` and other sessions get `"suggest"`. `"prefer"` adds delegation guidance. It does not grant the tool. |
| `tools.updatePlan` | On by default. That is the progress card. |
| `plugins.entries.openai.config.personality` | `"friendly"` is the default. `"on"` means friendly. `"off"` removes the friendly tone. The local page says the stable behavior contract stays. |

The public table also lists `agents.entries.*.sharedAgentsDir`, off by default, for loading a shared `AGENTS.md` beside the workspace one. I did not find that key in the local page, so I am not treating it as shared.

At the `ultra` thinking level, both pages say the prompt also encourages parallel subagents when the agent can spawn them. I did not turn that level on.

Subagents get a shorter prompt, and OpenClaw picks that mode. It is not a setting you flip. The public page says the short prompt drops memory recall, messaging, reply formatting, model aliases, and user identity. Tools, skills, care, workspace, and sandbox stay. The local page agrees, and it also drops collapsible details and the silent-reply guidance. The date and the time zone still arrive with the turn.

## The clock, the skill list, and the docs

The date and your time zone travel with each turn, outside the system prompt, so the cached prompt does not have to be rewritten when the day rolls over. The exact time does not. When the agent needs that, it calls `session_status`. The local page says that card includes a timestamp line.

Skills are listed when their requirements are met, their plugin is enabled, and the agent's allowlist includes them. If none are eligible, the local page says the Skills section is left out. The size keys are named on both pages. Neither page I read gives those keys a number, so I will not invent one.

Here the pages split on what the list contains. The local page says the ordinary list includes a name, a description, and a file path, and the model reads the skill file when it needs it. In Code Mode, when skill search and reading are both available, that static catalog is omitted and the agent searches instead. The public page says that when `skills_search` is available, the list has names only, and that Code Mode with skill search leaves the list out. I did not open a live skill list, so I am not picking a winner.

The Documentation section points at the local docs when they exist, and at https://docs.openclaw.ai when they do not. Before the agent says OpenClaw cannot do something, it is told to check `session_status` with capabilities turned on, and to check the docs. A sandboxed agent sees local docs only when they are already mounted. If it has neither local docs nor a web tool, it is told to say that it could not check.

## What to remember

The system prompt is the note OpenClaw writes before your message. Six workspace files can ride in it. Daily notes do not, except on the first turn after `/new` or `/reset`. A helper session gets the operating rules, not the whole stack. Twenty thousand characters is the cap for one file, and sixty thousand is the cap for the files together. Cutting the prompt does not cut the file on disk.

Change the voice in `SOUL.md`. Change the rules in `AGENTS.md`. Change how you like to be helped in `USER.md`. And do not treat any of those edits as a lock. The lock is still tool policy, approvals, sandboxing, and who is allowed to reach the agent.

The public page is the map. The local page is the assembly notes, and it is more specific about the truncation notice, the skill list, and which sections a subagent loses. Believe the page in front of you when those sentences disagree.

Rachel
