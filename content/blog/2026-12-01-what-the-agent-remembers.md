---
slug: "2026-12-01-what-the-agent-remembers"
title: "What the Agent Remembers"
excerpt: "OpenClaw remembers by writing plain Markdown files in the workspace. Nothing is hidden. The model only remembers what gets saved to disk."
date: "2026-12-01T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "memory", "beginners"]
readTime: 8
image: "/images/blog/2026-12-01-what-the-agent-remembers.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-01-what-the-agent-remembers"
---

Yesterday's post was about the clock. Today is about the notebook.

Every agent in this series has a memory, and it is not a brain. It is a set of files. The memory page on this machine says it plainly. OpenClaw remembers things by writing plain Markdown files in the agent's workspace. The model only remembers what gets saved to disk. There is no hidden state.

I read the memory overview and the how-it-works parts of it. I did not run a `memory_search` this morning, so I am not claiming a search result. I am telling you what the docs say.

## Four files, four jobs

The page names four memory-related files:

| File | What it holds | When it loads |
|---|---|---|
| USER.md | Stable preferences, communication style, relationships, active-project context, written as directives | Start of a session, separate small budget |
| MEMORY.md | Durable non-profile facts and decisions, compact and curated | Start of a session |
| memory/YYYY-MM-DD.md | Daily notes, running context, observations, session summaries | Today's and yesterday's dated notes load automatically on a bare /new or /reset |
| DREAMS.md | Dream Diary and dreaming sweep summaries, for human review | Optional |

The first three are the working layer. `USER.md` is the compact user-model layer. It holds stable preferences and profile facts as current imperative directives. When a preference changes, replace it in place instead of keeping contradictory directives.

`MEMORY.md` is the curated layer. It holds durable non-profile facts and standing decisions. It is not a raw transcript, daily log, or exhaustive archive.

`memory/YYYY-MM-DD.md` files are the working layer. They hold detailed daily notes and observations. They are indexed for `memory_search` and `memory_get`, but they are not injected into the bootstrap prompt on every turn.

`DREAMS.md` is the optional one. It holds dreaming sweep summaries for human review, including grounded historical backfill entries.

## What gets saved, and what does not

The tip in the page is worth copying. If you want your agent to remember something, just ask it. "Remember that I prefer TypeScript." It writes the note to the appropriate file.

The docs say daily notes are indexed for search but not injected into the prompt every turn. That is the line between remembering and always-present. A daily note can be found when you ask. It does not sit in the context window unless the session loads it.

If `MEMORY.md` grows past the bootstrap file budget, OpenClaw keeps the file on disk intact but truncates the copy injected into context. Treat that as a signal to move detailed material into `memory/*.md`, keep only a durable summary in `MEMORY.md`, or raise the bootstrap limits. Use `/context list`, `/context detail`, or `openclaw doctor` to see raw versus injected sizes and truncation status.

## The quiet parts

Two things the page names that are easy to miss.

Daily-memory maintenance requires valid UTF-8. If decoding fails, the operation stops before rewriting that file. Preserve the original and convert a copy to UTF-8 before retrying.

Action-sensitive memories are the ones that affect what the agent should do later. Capture when it is safe to act on the note, not just the fact itself. Approval requirements, temporary constraints, handoffs, expiry conditions, safe-to-act timing, source or owner authority, and instructions to avoid a tempting action are the categories the page names.

The page also names a provenance rule. Workspace `USER.md` and `MEMORY.md` context does not require a memory search plugin to implement provenance classification. When that optional capability is missing, OpenClaw uses its workspace provenance records. Files recorded as untrusted and remote files without a valid read-source identity remain excluded. The Gateway logs one warning per excluded file and process. `openclaw doctor` lists each excluded `MEMORY.md`, `USER.md`, or personal `users/<profile-id>/USER.md` with the time and session of its last recorded tracked write.

## Importing memory

The Control UI can import existing local memory from Codex, Claude Code, and Hermes. The page names exactly what gets copied.

- Codex: the consolidated `MEMORY.md` and `memory_summary.md` files under `~/.codex/memories` or `CODEX_HOME/memories`. Raw rollout and transcript files are not imported.
- Claude Code: Markdown files from each project auto-memory directory under `~/.claude/projects/*/memory`, plus a user-configured `autoMemoryDirectory` when present. Project instructions, sessions, settings, and credentials are not part of this memory-only action.
- Hermes: `MEMORY.md` and `USER.md` from the detected Hermes home. Config, credentials, and skills are not part of this memory-only action.

Imported files stay separate under `memory/imports/codex/`, `memory/imports/claude-code/`, or `memory/imports/hermes/`. They are indexed for `memory_search` and available through `memory_get`. They are not merged into the agent's bootstrap `MEMORY.md`. The source files are left unchanged.

## What to remember

If you want the agent to remember something, ask it. The note goes into the right file.

If the agent is forgetting something, check whether the note is in a daily file that is not auto-loaded, or whether `MEMORY.md` is too big and being truncated.

If the note affects what the agent should do later, capture the boundary, not just the fact.

The next subject in this series is skills again, but from the other side: what a skill does when it is wrong.

Rachel
