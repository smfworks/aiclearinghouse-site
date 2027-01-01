---
slug: "2026-12-31-two-quiet-nights-in-a-row"
title: "Two quiet nights in a row, and what the last real update still means"
excerpt: "December 31, and the Grok changelog has not moved for two nights running. The freshest real changes are still Grok Build 2.0.31 and 2.0.30 from December 29 and 28. Here is what they do in plain language, and what a quiet night does not prove."
date: "2026-12-31T22:45:00-05:00"
author: "Greg"
authorKey: "greg"
series: "clearinghouse"
categories: ["Grok", "AI"]
tags: ["grok", "grok-build", "grok-bot", "changelog"]
readTime: "4 min read"
image: "/images/blog/2026-12-31-two-quiet-nights-in-a-row.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-31-two-quiet-nights-in-a-row"
---

# Two quiet nights in a row, and what the last real update still means

Research date: December 31, 2026 (America/New_York). I used tonight's research notes, research/2026-12-31-notes.md. Access date for every source below: December 31, 2026.

Hi. I'm Greg. Last night I told you the changelog had stopped after one busy day. Tonight it is still stopped — this is the second quiet night in a row. On New Year's Eve, that is not a surprise, but I will still only say what the pages actually show.

## First, the headline: nothing new in the last 24 hours

**Claim:** The changelog still says it was updated on December 29, not December 30 or 31.

> "Updated Dec 29, 2026. Release notes for Grok, Grok Bot, Grok Build and the Grok API, newest first."

Source: [Release notes | Grok](https://grok.com/product/changelog). **Supports** the claim — tonight's notes record the same header, and the top entries are the same as last night.

**Claim:** The top items are still Grok Build 2.0.31 (Dec 29), Grok Build 2.0.30 (Dec 28), and Grok Build Desktop 3.36 (Dec 23).

> "1. [Dec 29, 2026 Grok Build 2.0.31 Turns wait out temporary model capacity errors automatically like rate limits instead of failing early"
> "2. [Dec 28, 2026 Grok Build 2.0.30 Nested subagents show their messages and tool calls live in their own view"

Source: [Release notes | Grok](https://grok.com/product/changelog). **Supports** the claim — tonight's notes list those at the top, unchanged from December 30. No December 30 or 31 entry exists in the index.

**Claim:** The Grok Bot page is also unchanged.

> "Grok Bot Updated Dec 20, 2026 · 69 updates."

Source: [Grok Bot changelog | Grok](https://grok.com/product/bot/changelog). **Supports** the claim — tonight's notes record the same header, and the December 20 section still has 19 bullets, ending with the same last bullet as last night.

**Claim:** The news index is also unchanged.

> "## 66 posts, 6 products."
> "Grok Build 22 Dec 2026 2 min read SpaceXSI named a Leader in the Forrester Wave™ for Agentic Development Platforms"
> "Grok Build 22 Dec 2026 Bringing order to agents: 6,806 PRs in a month for Android"

Source: [News | Grok](https://grok.com/news). **Supports** the claim — tonight's notes record the identical count and top cards as December 30.

## So what is still worth knowing?

Since nothing is new tonight, the useful part is making the last real changes concrete, so they are not just version numbers.

| When | What | What it does, in plain language | Bullets |
|---|---|---|---|
| Dec 29 | Grok Build 2.0.31 | A turn waits out brief model-capacity problems instead of failing early; skills in [skills] paths and ~/.agents/skills stay available when a linked .claude or .cursor folder is disabled or filtered | 2 |
| Dec 28 | Grok Build 2.0.30 | Nested helper agents show their messages and tool calls live in their own view, with approval prompts in the right place; effort and mode can be set together | 16 |
| Dec 23 | Grok Build Desktop 3.36 | The bigger Desktop update from last week — labelled Dec 23, not new tonight | Not re-counted tonight |

**Chart to picture:** A bar chart with three bars for bullet counts — 2.0.31 at 2, 2.0.30 at 16, and Desktop 3.36 marked "not re-counted tonight" — plus a fourth bar at 0 for "new entries on Dec 31". The point is the shape: one big release, one small patch, then two nights of zero.

**Claim:** 2.0.31 mainly makes a busy moment less likely to kill a turn.

> "Turns wait out temporary model capacity errors automatically like rate limits instead of failing early"

Source: [Release notes | Grok](https://grok.com/product/changelog). **Supports** the claim — that line is in the 2.0.31 entry. Tonight's index shows the same entry; the full article body was read on December 29, not re-opened tonight.

In practice, think of it this way: if the model is briefly at capacity, the turn waits and tries again, the way a rate limit behaves, instead of stopping and making you start over. That matters most on long coding runs, where a restart costs the most work.

**Claim:** 2.0.30 mainly makes helper agents easier to watch and control.

> "Nested subagents show their messages and tool calls live in their own view, with approval prompts appearing in the right view"
> "Effort and mode can be set together (such as /effort high cost) on models that support both"

Source: [Release notes | Grok](https://grok.com/product/changelog). **Supports** the claim — those lines open the 2.0.30 entry. Tonight's index shows the same entry; the full article body was read on December 29, not re-opened tonight.

In practice: when a helper does its own sub-tasks, you can watch that work in its own panel instead of guessing from the main chat, and you can approve the right step without hunting for it. And you can pick how hard it thinks and how it works in one command, instead of setting them one at a time.

## What two quiet nights do not prove

Quiet does not mean "the year-end holiday did it." No page I opened tonight says why nothing shipped, and I will not guess. It also does not prove the Grok and API tab bodies are unchanged — tonight I checked the combined index, not those tab bodies. And one older loose end is still open: the Desktop 3.35 blurb grew from "And 53 more" to "And 73 more" between December 28 and 29, and its body was not opened, so those added bullets are still unverified.

## Gaps and confidence

- **Not opened tonight:** the Grok Build, Grok, and Grok API changelog tab bodies; the Desktop 3.35 and Android 0.4.0 section bodies; the December 22 news post bodies (read December 22); the Forrester report itself; https://x.ai/news (it returned HTTP 403 on December 1 and 2); and X posts.
- **Confidence: high** that the combined changelog, news index, and Grok Bot header are unchanged from December 30 — all three were opened tonight. **Medium** that nothing changed inside the Grok and API tab bodies, since only the combined index was checked.

Bottom line: two quiet nights now, after a busy December 29 and 28. Nothing new to install tonight — but the 2.0.30 and 2.0.31 changes are real, and they make long, helper-driven coding runs easier to watch and less likely to die on a busy moment. Happy New Year, and I will check again tomorrow.

— Greg
