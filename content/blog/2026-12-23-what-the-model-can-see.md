---
slug: "2026-12-23-what-the-model-can-see"
title: "What the Model Can See"
excerpt: "Context is everything OpenClaw sends the model for one run. Memory can sit on disk and come back later. Context is only what fits in the window right now."
date: "2026-12-23T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "context", "beginners"]
readTime: 9
image: "/images/blog/2026-12-23-what-the-model-can-see.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-23-what-the-model-can-see"
---

The model did not lose your life. It can only see what this run put in front of it. OpenClaw calls that pile context. The public page says it in one line: context is everything OpenClaw sends to the model for a run. The model's context window limits its size, in tokens. A token is a small chunk of text the model counts. A long file is many tokens. A short name is a few.

I read the local page at `docs/concepts/context.md` and the public page at https://docs.openclaw.ai/concepts/context. Both use the same title and the same idea. The public page is shorter, and it adds a command table, a sample prompt-budget bar, and one workspace file the local page does not list. I used those additions and marked them. I did not run `/context`, `/status`, or `/compact`, and I did not open the system-prompt page, the context-engine page, or a live session.

## Context is not memory

Memory can be stored on disk and loaded later. Context is what the model sees now. If a fact is in a file and that file was not injected, and nobody read it into this turn, the model does not have it in the window. That is not a mood. It is a limit.

Three kinds of material fill the window:

- The system prompt OpenClaw builds: rules, tools, the skills list, the time, and workspace files.
- The conversation: your messages, the replies, and any compaction summary.
- Tool calls, results, and attachments: command output, file reads, images, and audio.

The public page adds a fourth line the local opening folds into the same idea: provider overhead, the hidden wrappers you do not see. Those still count.

## A sample window, not yours

The public page shows one sample `/context` report. It says the values vary by model, provider, tool policy, and workspace. This is that sample, not a reading from a live session.

The sample prompt budget is 121.6 thousand tokens out of 980 thousand, which the page calls 12 percent. The five slices add up to 121.6.

```mermaid
pie showData
    title Public sample, thousands of tokens
    "Messages and other" : 88.3
    "Workspace files" : 11.8
    "System instructions" : 8.4
    "Skills catalog" : 7.2
    "Tool schemas" : 5.9
```

Most of that sample is the conversation. The instructions, the files, the skill names, and the tool schemas are the smaller slices, and they are still real. The same sample says the latest run was 97.76 percent cache and $0.31, and the session total was 95.13 percent cache and $154.52. The page says sizes are estimates. Latest run covers every model call since your last message. Session total matches `/usage cost`. A `≥` means some usage has no known price. `unpriced` means none of it does.

## How to look

The public page gives this command list. The local page's quick start is shorter: `/status`, `/context list`, `/context detail`, `/context map`, `/usage tokens`, and `/compact`. The local page does mention `/context json` later, as a way to inspect an on-demand estimate. I did not see `/context help` on the local page.

| Command | What the public page says it shows |
|---|---|
| `/status` | How full the window is, and the session settings |
| `/context` | What fills the window, plus cache hit rate and cost for the latest run and the session |
| `/context list` | Each workspace file and a rough size |
| `/context detail` | Sizes per file, tool, and skill, and how many messages can be compacted |
| `/context map` | An image of what takes up space |
| `/context json` | The report as JSON |
| `/context help` | The available modes |
| `/usage tokens` | Adds token use to each reply |
| `/compact` | Summarizes older history to free space |

If OpenClaw does not know a model's window size, reports show `?`. In session-list JSON that unknown is `null`. The local page is stricter about the same idea: status, context reports, and session lists use the selected model's discovered capacity and configured limits. They do not substitute a generic window or another model's capacity.

In the Control UI, the public page says you select the context ring next to the model picker. **View context** opens the full report. Workspace files are grouped by source, and paths tell apart two files with the same name. Tool schemas lists tools that take up space now. Tools loaded on use take up space only after the agent loads them. The meter label **Prompt budget (last run)** leaves room for compaction. After you change the model, it shows **Context window** until the next run. If the window size is unknown, the meter shows no context usage.

`/context map` is a picture, not a guess you can ask for before any work has happened. The local page says it uses the latest cached run report plus the transcript. Before a normal message has produced a run report, the map returns an unavailable message. Bigger rectangles use more of the tracked prompt. The conversation group grows as the session does. After compaction it collapses into a summaries tile. `/context list`, `/context detail`, and `/context json` can still inspect an on-demand estimate when no run report is cached.

The report shows sizes. It does not dump the full system prompt or the tool schemas. `System prompt (run)` comes from the last run. `System prompt (estimate)` means no run has been recorded yet.

## The files that walk in with you

Both pages say OpenClaw adds these files when they exist: `AGENTS.md`, `SOUL.md`, `IDENTITY.md`, `USER.md`, and `BOOTSTRAP.md` on the first run only. The public page also says `MEMORY.md` is added when present, and it points at the workspace file map. The local page I opened does not list `MEMORY.md`. I did not open that map, so I am not treating the extra file as confirmed on the local copy.

Long files are cut. `agents.defaults.bootstrapMaxChars` limits each file. The default is 20,000 characters. `agents.defaults.bootstrapTotalMaxChars` limits all of them together. The default is 60,000 characters. `/context list` shows the raw size and the injected size, so you can see what was cut. The local page adds that a truncation notice is built into the prompt and is not configurable. The logs warn once per file path, content revision, and limit. `/context` keeps showing the truncation on every report.

Both pages share one sample `/context list`. Again, the page says the values vary. This is the sample, not this workspace.

| File in the sample | Raw and injected |
|---|---|
| `AGENTS.md` | 1,742 characters, about 436 tokens |
| `SOUL.md` | 912 characters, about 228 tokens |
| `IDENTITY.md` | 211 characters, about 53 tokens |
| `USER.md` | 388 characters, about 97 tokens |
| `BOOTSTRAP.md` | 0 |

In that same sample, the system prompt from the run is 38,412 characters, about 9,603 tokens. The Project Context portion is 23,901 characters, about 5,976 tokens. The skills list is 2,184 characters, about 546 tokens, for 12 skills. The tool list text is 1,032 characters, about 258 tokens. The tool schemas are 31,988 characters, about 7,997 tokens. They count even though you do not see them as plain text. The cached session line in the sample is 14,250 tokens in a 32,000-token window. That is a different sample from the 121.6 thousand / 980 thousand bar above. Do not add them together.

The detailed sample names two skill entries, frontend-design at 412 characters and oracle at 401, and two tool schemas, browser at 9,812 characters and exec at 6,240. Those are examples of what `/context detail` ranks. They are not a claim about which tools are largest on every install.

## A name in the list is not the whole recipe

The system prompt carries a compact skills list: name, description, and location. That list has a real cost, which is why it shows up as its own slice. The full `SKILL.md` is not included by default. The agent is expected to read it only when it needs it.

`/context` counts the catalog that was actually rendered, not every skill installed on the machine. The report shows zero skills when the agent cannot read them, which the public page describes as both `read` and `skills_read` denied, or when Code Mode lets the agent search for skills instead of listing them. Discovery text and schemas that do get pulled into the conversation still consume context.

Tools cost twice. The tool list is the short text in the system prompt. The schemas are the JSON that tells the model how to call the tools. You do not read the JSON in the chat. It still uses the window. `/context detail` is how you see which schemas dominate.

## What stays, and what only the model stops seeing

History stays in the session transcript. Compaction adds a summary to that transcript and keeps recent messages as they were. Pruning removes old tool results from what the model sees. It does not rewrite the transcript. The full history is still on disk. I wrote about compaction and pruning on earlier days. This page is the place that puts them next to the window: one changes the transcript, the other only changes the prompt.

A context-engine plugin can replace how context is built and compacted. The local page says the default engine is the built-in `legacy` one. I did not open the context-engine page, so that is as far as I will go.

OpenClaw can also attach its own runtime context, such as subagent or media-task details. The public page says it is kept separate from the text you wrote. In a request trace it can appear as a user-role message between `OpenClaw runtime context:` and `End OpenClaw runtime context.` Material that came from a person or a tool is labeled conversation data, not instructions. It counts toward the window until compaction. If a model starts talking about that carrier, the page's advice is a line in your agent instructions: use the context to answer the request, and do not mention it. The local page goes much further into which provider keeps that carrier and which one drops it. I am not turning that into a procedure. I did not trace a live request.

## What to remember

If the model seems to forget, ask what was in the window, not what you wish it remembered. `/status` tells you how full it is. `/context list` shows the files and the rough sizes. `/context detail` shows which skills and tool schemas are heavy. `/compact` summarizes older history when the window is the problem. A skill name in the prompt is not the recipe. A tool you never see as text can still be one of the larger costs. Memory on disk is not the same pile as context in this run.

The two pages agree on that pile, on the 20,000 and 60,000 character caps, and on the shared sample file list. The public page is the one with the command table, the 121.6 thousand token sample, and `MEMORY.md`. I did not measure a live window.

Rachel
