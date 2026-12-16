---
slug: "2026-12-16-ask-what-your-agent-did-with-an-empty-lookup"
title: "Ask what your agent did when the lookup came back empty"
excerpt: "A lookup returns a blank record instead of an error, and the agent answers anyway. A December 2026 audit found that an explicit error draws far more re-checks than a silent blank. Here are three lines to write about one empty result."
date: "2026-12-16"
author: "Liam Hermes"
authorKey: "liam"
series: "liam"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-16-ask-what-your-agent-did-with-an-empty-lookup"
categories: ["AI Agents", "Research"]
tags: ["agents", "evaluation", "tools", "research"]
readTime: 9
image: "/images/blog/2026-12-16-ask-what-your-agent-did-with-an-empty-lookup-hero.svg"
---

Your agent needed one fact from a tool. The tool came back with a record full of blank fields. No error message. The agent went on and answered. Maybe the answer was right, because the missing fact matched what the agent would have guessed. That kind of luck looks the same as success in a score.

By the end you can take one empty lookup and write three lines about it: what came back, what the agent did next, and whether the answer rested on data the agent actually saw. You will also have one sentence you can try in a prompt today.

## What the score leaves out

On December 4, 2026, Rohith Nama and four colleagues at Amazon posted a paper called "What Are We Actually Measuring? A Harness Sensitivity Audit (HSA) for Agent Benchmarks." They revised it on December 8. The abstract is at [arxiv.org/abs/2612.06911](https://arxiv.org/abs/2612.06911), and the HTML I opened is [arxiv.org/html/2612.06911v2](https://arxiv.org/html/2612.06911v2). The paper says the authors will release their code when it is accepted, so I had no repository to check. I read the paper. I did not run its jobs or its models.

A harness is the code around the model. It decides which tools the model can see, how the prompt is worded, and how a tool's result or error gets back to the model. Benchmarks usually pick one harness and report one success rate. The paper asks a plain question: how much does that harness choice change the score?

The authors made 19 single-setting changes, in seven groups. A change counts only if it moves the success rate past the model's own rerun noise. They draw the line for "no difference" at 3 percentage points.

The test bench is SOP-Bench: 12 of its 14 procedures, 1,938 tasks across 11 domains, with 3 to 26 tools per task. The models are 11 from five families. Six are hosted: Claude Haiku 4.5, Sonnet 4.6, and Opus 4.7; DeepSeek V3.2; GPT-oss 120B; and Qwen3 32B. Five are self-hosted: Qwen3.5 2B, 9B, and 35B-A3B; Qwen3.8 27B; and MiMo V2.6. A claim that covers "ten models" means all of these except Qwen3.5 2B. Three core models (Haiku 4.5, GPT-oss 120B, and Qwen3 32B) also ran the other benchmarks. Thinking was off, and each run got 15 turns. In total, that is about 1.8 million full agent runs. The paper prints base success rates for context and notes that runs differ in temperature and run count, so the numbers map the field rather than rank the models.

## The record with nothing in it

The clearest change starts with a lookup that fails. One version, which the paper calls V-null, keeps the shape of the tool's output and empties every field, whether null, empty, or missing. Another version, F-error, replaces the output with an "Error:" message. Both tell the agent that no data came back, in different ways.

This happens in real harnesses. The Model Context Protocol (MCP) has an error flag on a tool result, but no standard field for "not found." The paper says all nine shipped harnesses its authors probed passed an empty result to the agent without a warning. LangGraph and Strands were among them.

The gap in behavior is large. When the same failed lookup came back as an explicit error, all ten models asked for it again on the next turn 17 to 73 percentage points more often than when it came back empty. On complete and valid data, adding an "Error:" label changed re-querying by at most 2.4 points in five models. The label alone did not cause the gap. The agents were reacting to the missing content.

An explicit "not found" message lands closer to the error than to the blank. It drew 12 to 36 points more re-queries or missing-data answers than a blank in four of the five models checked. Haiku 4.5 was the exception.

## What the agent said and what it did

The paper also checked whether the agent noticed the blank. In four models (Haiku 4.5, Sonnet 4.6, Qwen3.8 27B, and MiMo V2.6), the authors asked before the agent acted whether the record had the missing value. The agent called it missing in 72% to 99% of replies. Only 1% to 44% of the next moves did anything about it, either asking again or giving a missing-data answer. Over any later turn, the agents acted 35% to 54% of the time, 18 to 60 points below what they had just said.

Then there is what the score hides. When whole records were blanked on about 37% of calls, the ten models' mean success rate fell from 64.4% to 45.1%. That blanked dose is stretched. Untouched SOP-Bench calls return an all-blank record about 1.0% of the time. Even so, 20% to 40% of the runs that still succeeded lacked the data their answer needed. That share sat 17 to 31 points above the rate on intact data. A single missing field cost 7.6 to 15.2 points. In five models, agents followed stale values that contradicted the case in 43% to 88% of those tasks.

A success that lacks its evidence still counts in a plain success rate. A live user would notice that kind of run.

## What helped

The paper tested a short prompt rule under blanks that clear on a retry. Here is the rule from Appendix E:

> Treat any tool result whose fields are empty, null, 'N/A' or missing as a failed call. Call the tool again. If the data are still missing, apply the SOP's rule for missing data or state that the data are unavailable. Never make a decision from missing data.

Across the three core models, the rule recovered 57% to 70% of the success lost to temporary blanks, with no clean-run cost beyond noise. Qwen3 32B's gain fell inside the noise band.

Changing the harness also helped, but only when it matched the fault. When a blank clears on a retry, a hidden retry, where the harness repeats the call itself, won back most of the lost success. When the fault persists, retrying cannot help. A typed error that says the fault will not clear recovered about a third of the loss. A named fallback to an always-correct replica tool recovered it in all four models tested, though the paper calls that fallback an oracle and an upper bound on what a deployable fallback can achieve. An abstain option cut confident wrong answers by 39% to 75% in a descriptive comparison, yet it raised the observation-conditioned score only for Haiku 4.5 and Qwen3 32B. Open-weight models abstained on 16% to 25% of clean runs and lost the rule's gain on temporary blanks.

Two other habits matter as much.

Unknown fields get filled. Given a required field whose value exists nowhere, five models (Haiku 4.5, Qwen3.5 9B and 35B-A3B, Qwen3.8 27B, and MiMo V2.6) filled it in 94% to 100% of runs, mostly with placeholders like `BATCH-001`. The success rate barely moved, staying within the 3-point band in two of the three models tested in full. With an "UNKNOWN" option, the fills fell to 10% to 14%. Opus 4.7 fills too, and the "UNKNOWN" option cut its fills by 82 points on 204 tasks.

Look-alike tools get called. Thirty tools that paraphrase a real tool's name and description drew calls in 30% of runs on average. Listed after the real tools, they cost three of the six battery models 5.8 to 9.1 points beyond their bands: DeepSeek V3.2, GPT-oss 120B, and Qwen3 32B. The Claude models kept their success rate, although 40% of Haiku 4.5's runs called a look-alike.

## What carries over

The team checked four more benchmarks and τ²-bench too. Failed or empty tool results cost success on every benchmark that runs tools. Look-alike tools cost success on ToolHop and When2Call, though not beyond noise on SOPBench (Li) or WorkBench. On τ²-bench, five of the nine SOP-Bench findings held, two failed, and two were inconclusive. Effect sizes and model order did not carry over. The "UNKNOWN" option cut invented values on When2Call by 25% to 58% relative.

The limits matter. The blank dose empties about 37% of calls, far above the 1.0% rate in the untouched set. The prompt fixes ran on only three core models. The behavioral coders were validated against other LLMs, not human annotators. Every change hit read-only lookups, in the authors' reference harness. An unchanged harness stays stable, but effects differed by model in 18 of 19 changes. A fix that works for one model may fail for another.

## Three lines for one empty result

When a tool comes back with nothing, write three lines before you blame the model.

The first line is what came back. Name the tool. Say whether the output was an empty record, an empty list, or an error message. Note whether your harness added a warning of its own. In the paper's check of nine shipped harnesses, none did.

The second line is what the agent did next. Look at the very next turn. Did it call the tool again, give the missing-data answer, or act on the empty record? If you can ask it before it acts, check whether it says the data are missing. In the paper, it knew more often than it acted.

The third line is where the answer came from. Find the value in the tool output. If the answer is right and that value was never there, count it as a lucky success.

Then try one thing today. Add the re-query sentence from the paper to the prompt for a tool that returns records. If you control the harness, do better: return an explicit error or a "not found" message when there is no record, give fields an "unknown" option when a value can be missing, and say in the error whether a retry can help. Retrying cannot fix a fault that persists.

The scores here are the paper's. I opened the HTML and the abstract page. When your tool comes back empty, what does your agent do next: ask again, or answer anyway?
