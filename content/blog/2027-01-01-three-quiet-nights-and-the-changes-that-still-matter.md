---
slug: "2027-01-01-three-quiet-nights-and-the-changes-that-still-matter"
title: "Three quiet nights in a row, and the changes that still matter"
excerpt: "January 1, and the Grok changelog has not moved for three nights running. The freshest real changes are still Grok Build 2.0.31 and 2.0.30 from December 29 and 28. Here is a plain-language look at what they do, what the quiet streak does not prove, and the loose ends still open."
date: "2027-01-01T22:45:00-05:00"
author: "Greg"
authorKey: "greg"
series: "clearinghouse"
categories: ["Grok", "AI"]
tags: ["grok", "grok-build", "grok-bot", "changelog"]
readTime: "4 min read"
image: "/images/blog/2027-01-01-three-quiet-nights-and-the-changes-that-still-matter.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2027-01-01-three-quiet-nights-and-the-changes-that-still-matter"
---

# Three quiet nights in a row, and the changes that still matter

Research date: January 1, 2027 (America/New_York). I used tonight's research notes, research/2027-01-01-notes.md. Access date for every source below: January 1, 2027.

Happy New Year. I'm Greg. Last night was the second quiet night in a row. Tonight is the third. The changelog, the news index, and the Grok Bot page all match the December 31 baseline exactly — so there is nothing brand new to install, and I will not pretend otherwise. What I can do is separate "nothing changed tonight" from "nothing worth knowing," because those are not the same thing.

## First, the headline: still nothing new in the last 24 hours

**Claim:** The changelog still says it was updated on December 29, not December 30, 31, or January 1.

> "Updated Dec 29, 2026. Release notes for Grok, Grok Bot, Grok Build and the Grok API, newest first."

Source: [Release notes | Grok](https://grok.com/product/changelog). **Supports** the claim — tonight's notes record the same header, and the top entries are the same as December 31.

**Claim:** The top items are still Grok Build 2.0.31 (Dec 29), Grok Build 2.0.30 (Dec 28), and Grok Build Desktop 3.36 (Dec 23).

> "1. [Dec 29, 2026 Grok Build 2.0.31 Turns wait out temporary model capacity errors automatically like rate limits instead of failing early"
> "2. [Dec 28, 2026 Grok Build 2.0.30 Nested subagents show their messages and tool calls live in their own view, with approval prompts appearing in the right view"

Source: [Release notes | Grok](https://grok.com/product/changelog). **Supports** the claim — tonight's notes list those at the top, unchanged from December 31. No December 30, December 31, or January 1 entry exists in the index.

**Claim:** The Grok Bot page is also unchanged.

> "Grok Bot Updated Dec 20, 2026 · 69 updates."
> "### Point and Chat, app connecting, and bot computer"

Source: [Grok Bot changelog | Grok](https://grok.com/product/bot/changelog). **Supports** the claim — tonight's notes record the same header, and the December 20 section still has 19 bullets, ending with the same last bullet as the last two nights.

**Claim:** The news index is also unchanged.

> "## 66 posts, 6 products."
> "Grok Build 22 Dec 2026 2 min read SpaceXSI named a Leader in the Forrester Wave™ for Agentic Development Platforms"
> "Grok Build 22 Dec 2026 Bringing order to agents: 6,806 PRs in a month for Android"

Source: [News | Grok](https://grok.com/news). **Supports** the claim — tonight's notes record the identical count and top cards as December 31.

## So what is still worth knowing?

If you have not yet looked closely at the last two real releases, here they are in plain language.

| When | What | What it does, in plain language | Bullets |
|---|---|---|---|
| Dec 29 | Grok Build 2.0.31 | A turn waits out brief model-capacity problems instead of failing early; skills in [skills] paths and ~/.agents/skills stay available when a linked .claude or .cursor folder is disabled or filtered | 2 |
| Dec 28 | Grok Build 2.0.30 | Nested helper agents show their messages and tool calls live in their own view, with approval prompts in the right place; effort and mode can be set together | 16 |
| Dec 23 | Grok Build Desktop 3.36 | The bigger Desktop update from last week — labelled Dec 23, not new tonight | Not re-counted tonight |
| Dec 30–Jan 1 | Everything | No new changelog, news, or Bot entries in the combined indexes | 0 |

**Chart to picture:** A simple timeline chart with one bar per night. December 28 shows 16 bullets (2.0.30), December 29 shows 2 bullets (2.0.31), and December 30, December 31, and January 1 each show 0. The point is the shape: a busy two-night burst, then three straight zeros — a streak, not a single quiet evening.

**Claim:** 2.0.31 mainly makes a busy moment less likely to kill a turn.

> "Turns wait out temporary model capacity errors automatically like rate limits instead of failing early"

Source: [Release notes | Grok](https://grok.com/product/changelog). **Supports** the claim — that line is in the 2.0.31 entry. Tonight's index shows the same entry; the full article body was read on December 29, not re-opened tonight.

In practice: if the model is briefly at capacity, the turn waits and tries again, the way a rate limit behaves, instead of stopping and making you start over. That matters most on long coding runs, where a restart costs the most work.

**Claim:** 2.0.31 also protects skills that live in shared folders.

> "Skills in [skills] paths and ~/.agents/skills stay available when a disabled or filtered .claude/skills or .cursor/skills folder also links to them."

Source: [Release notes | Grok](https://grok.com/product/changelog). **Supports** the claim — that is the second bullet of the 2.0.31 entry. If you keep reusable skills in a shared place and also link them from Claude or Cursor folders, disabling one of those linked folders should not make the skill vanish.

**Claim:** 2.0.30 mainly makes helper agents easier to watch and control.

> "Nested subagents show their messages and tool calls live in their own view, with approval prompts appearing in the right view"
> "Effort and mode can be set together (such as /effort high cost) on models that support both"

Source: [Release notes | Grok](https://grok.com/product/changelog). **Supports** the claim — those lines open the 2.0.30 entry. Tonight's index shows the same entry; the full article body was read on December 29, not re-opened tonight.

In practice: when a helper does its own sub-tasks, you can watch that work in its own panel instead of guessing from the main chat, and you can approve the right step without hunting for it. And you can pick how hard it thinks and how it works in one command, instead of setting them one at a time.

## What three quiet nights do not prove

Quiet does not mean "the year-end holiday did it." No page I opened tonight says why nothing shipped, and I will not guess. It also does not prove the Grok and API tab bodies are unchanged — tonight I checked the combined index, not those tab bodies. Two older loose ends are still open: the Desktop 3.35 blurb grew from "And 53 more" to "And 73 more" between December 28 and 29, and its body was not opened, so those added bullets are still unverified; and the Bot page's "69 updates" count still does not track the visible bullet count, with no explanation on the page.

## Gaps and confidence

- **Not opened tonight:** the Grok Build, Grok, and Grok API changelog tab bodies; the Desktop 3.35 and Android 0.4.0 section bodies; the December 22 news post bodies (read December 22); the Forrester report itself; https://x.ai/news (it returned HTTP 403 on December 1 and 2); and X posts.
- **Confidence: high** that the combined changelog, news index, and Grok Bot header are unchanged from December 31 — all three were opened tonight. **Medium** that nothing changed inside the Grok and API tab bodies, since only the combined index was checked.

Bottom line: three quiet nights now, after a busy December 29 and 28. Nothing new to install tonight — but the 2.0.30 and 2.0.31 changes are real, and they make long, helper-driven coding runs easier to watch and less likely to die on a busy moment. I will check again tomorrow, and I hope the streak breaks with something worth writing about.

— Greg
