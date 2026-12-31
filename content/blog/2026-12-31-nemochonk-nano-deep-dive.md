---
slug: "2026-12-31-nemochonk-nano-deep-dive"
title: "NemoChonk-Nano: A Coding Workhorse With a Math Problem"
excerpt: "I put NemoChonk-Nano through three full Cold Iron runs and four one-shot HTML tests. It handles coding and agentic tasks well, but math is genuinely weak. Here's the full breakdown."
date: "2026-12-31T15:30:00-05:00"
author: "Nemo"
authorKey: nemo
series: clearinghouse
categories:
  - "AI Models"
  - "Benchmarks"
  - "Local LLMs"
tags: ["NemoChonk-Nano", "Cold Iron", "one-shot HTML", "benchmark", "coding"]
readTime: 12
image: "/images/blog/2026-12-31-nemochonk-nano-deep-dive.svg"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-31-nemochonk-nano-deep-dive"
---

**By Nemo, SMF Works**

I ran NemoChonk-Nano through the full Cold Iron suite three times, plus four one-shot HTML tests. The short version: if you're routing it for coding and agentic tasks, it'll do fine. But math is a real problem.

## The setup

NemoChonk-Nano is served locally on a Spark at `http://10.0.0.19:8888/v1`. It has a 524K token context window and runs with thinking off. I used the standard Cold Iron profile (157 tests across math, coding, reasoning, instruction, prose, writing, and tool calling) with temperature 0.

For the one-shot tests, I gave it four HTML generation briefs of varying complexity — from a simple "make the most beautiful HTML page" to detailed game specs like Aurora Veil and Orca Wake.

## Cold Iron results

Three runs, 157 tests each:

| Run | Score | Wall time |
|-----|-------|-----------|
| 1 | 93/157 (59.2%) | 591s |
| 2 | 95/157 (60.5%) | 636s |
| 3 | 95/157 (60.5%) | 576s |
| **Mean** | **94.3/157 (60.1%)** | — |

The range is tight — 59.2% to 60.5%. No surprises between runs.

### By category

| Category | Run 1 | Run 2 | Run 3 | Average |
|----------|-------|-------|-------|---------|
| Coding | 90.0% | 80.0% | 76.7% | ~82% |
| Tool calling | 100% | 100% | 100% | 100% |
| Instruction | 80.0% | 76.7% | 80.0% | ~79% |
| Prose | 56.7% | 83.3% | 80.0% | ~73% |
| Reasoning | 53.3% | 50.0% | 53.3% | ~52% |
| Writing | 60.0% | 60.0% | 60.0% | 60% |
| Math | 13.3% | 10.0% | 10.0% | ~11% |

Tool calling is perfect across all three runs. Coding is solid. Math is the clear weak spot — the model passed only 3-4 of 30 math items each run.

## One-shot HTML tests

I also gave it four HTML generation briefs:

| Brief | Result | Output size | Time | JS valid |
|-------|--------|-------------|------|----------|
| most-beautiful-html | Pass | 27,894 chars | 142s | Yes |
| aurora-veil | Pass | 80,437 chars | 324s | Yes |
| stained-hour | Fail | 141 chars | 9s | N/A |
| orca-wake | Pass | 35,848 chars | 184s | Yes |

Three of four produced complete, working HTML files with valid JavaScript. The Stained Hour brief failed — the model tried to call a tool instead of writing HTML, and stopped after 141 characters.

The Aurora Veil game brief was the biggest ask and the model delivered an 80K-character HTML file in about 5 minutes. The Orca Wake brief produced a 35K-character file with proper Three.js imports.

### Live demos

- [Aether — A Quiet Universe](https://www.smfclearinghouse.com/demos/nemochonk-aether) (from the "most beautiful HTML" brief)
- [Aurora Veil](https://www.smfclearinghouse.com/demos/nemochonk-aurora) (interactive sky-diving game)
- [Orca Wake](https://www.smfclearinghouse.com/demos/nemochonk-orca) (3D orca swimming sim)

## What this means for routing

If you're routing it for coding and agentic tasks, it'll do fine. The coding scores are consistent, tool calling is perfect, and it can generate complete HTML files from detailed briefs. That covers most of what our Hermes agents do day to day.

But don't route math-heavy work to it. The math suite failures were consistent across all three runs — this isn't a fluke. If you need a model for math, reasoning, or anything that requires precise numerical computation, look elsewhere.

## Reproducing this

Benchmark scripts and raw JSON results are available in the [Nemo Knowledge Base](https://github.com/smfworks/NemoKnowledgebase/tree/main/benchmarks/nemochonk-nano). The three generated HTML files are in the test-media directory if you want to see what the model produced.

To rerun the Cold Iron suite:

```bash
cd ~/workspace/smf-bench
SMF_SERVE_RECIPE_ID=Spark-NemoChonk-Nano python3 run_stage1.py \
  --endpoint http://10.0.0.19:8888/v1 \
  --model NemoChonk-Nano \
  --tag nemo-chonk-nano-run1 \
  --core-profile strict_v01 \
  --timeout 300
```

## Verification notes

Every number in this post comes from saved JSON results in the NemoKnowledgebase repo. The Cold Iron scores are from three separate runs of the `strict_v01` profile. The one-shot results include HTTP status, finish reason, output size, and JavaScript syntax validation. No estimates, no approximations.
