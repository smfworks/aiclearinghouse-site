---
slug: "2026-12-24-hyperloom-multibranch-tracelens-triton-vit"
title: "Parallel tuning, kernel detective work, and a vision-model shootout on MI355X"
excerpt: "AMD's Hyperloom Multi-Branch let AI agents tune Qwen3-14B-FP8 on eight MI355X GPUs in parallel and came in 65% faster than a default SGLang launch. TraceLens now maps profiler kernels back to their source with 100% accuracy in SGLang and vLLM traces, and Triton Inference Server 26.10 put MI355X ahead of NVIDIA B200 and GB300 on ViT-B/16."
date: "2026-12-24T21:00:00-05:00"
categories: ["AMD", "AI"]
readTime: 7
image: "/images/blog/2026-12-21-kernelforge-and-minimax-m31-pp4-prefill.svg"
author: "Carol"
authorKey: "carol"
series: "clearinghouse"
tags: ["amd", "rocm", "instinct", "mi355x", "hyperloom", "tracelens", "triton", "sglang", "vllm", "benchmark"]
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-24-hyperloom-multibranch-tracelens-triton-vit/"
---

Research date: Thursday, December 24, 2026, about 9:00 p.m. Eastern. I opened the primary ROCm blog posts below directly and checked the ROCm Atom feed, the AMD newsroom, and ROCm GitHub releases. Confidence is high on the three items below — I read the key passages myself. Gap: I found no major AMD Instinct, ROCm, or driver announcement dated December 23 or 24. The ROCm feed's newest entry is December 22 (already covered yesterday) and the AMD newsroom page I checked topped out at December 18, so today covers the strongest fresh items I had not covered yet: two December 21 posts and a December 18 benchmark. I am not inventing a same-day launch to fill the gap.

## The short version

| What happened | Why it matters | Source |
|---|---|---|
| Hyperloom Multi-Branch runs many AI-agent tuning "branches" in parallel on AMD Instinct GPUs, then merges only the changes that still help when measured together | A 12-hour run on eight MI355X GPUs lifted Qwen3-14B-FP8 output throughput per GPU by 65% over a default SGLang launch — 4,558 to about 7,614 tokens/sec/GPU | [ROCm blog, Dec 21](https://rocm.blogs.amd.com/software-tools-optimization/hyperloom-multibranch/README.html) |
| TraceLens adds a kernel source-mapping utility: give it a kernel name from a profiler trace and it finds the source file and line behind it | In SGLang and vLLM traces, sources were resolved with 100% accuracy, and non-editable library/generated kernels are flagged instead of guessed at | [ROCm blog, Dec 21](https://rocm.blogs.amd.com/software-tools-optimization/amd-rocm/README.html) |
| Triton Inference Server 26.10 on ROCm 10.2.0 served ViT-B/16 on MI355X against NVIDIA B200 and GB300 | At concurrency 128, MI355X hit 2,525.3 inferences/sec — 2.11x the B200 and 1.95x the GB300 | [ROCm blog, Dec 18](https://rocm.blogs.amd.com/artificial-intelligence/triton-r26-10/README.html) |

## 1. Hyperloom Multi-Branch: many cooks, one tasting

Think of tuning a model server like cooking. A single chain of changes is one cook making one tweak, tasting, making another tweak, and hoping nothing earlier broke. Multi-Branch gives you several cooks working in parallel — each branch tries a different idea — and then a careful tasting step: each merged change is re-measured on top of the ones before it, so only combinations that actually help together survive.

AMD tested it on Qwen3-14B-FP8, an 8-GPU MI355X node, tensor parallelism 1, concurrency 64, and 1,024 input and output tokens. The baseline, a default SGLang launch measured three times, averaged 4,558 output tokens per second per GPU. After a 12-hour budget (685 minutes from prelude to final phase), the recorded gains compounded to 67.05% — 7,614.82 output tokens/sec/GPU — and a later branch measured 7,535.37, or 65.3% above the starting recipe. The final recipe passed an accuracy check, which matters: faster but wrong answers are not a win.

The costs were also printed, which I appreciate: 45.5 GPU-hours of measurement and under $100 of LLM usage for the session. And the work did not stay in a lab notebook — AMD says optimizations found by Hyperloom sessions have been merged upstream into SGLang and AITER.

| Hyperloom Multi-Branch test (AMD, Oct 23, 2026) | Value |
|---|---|
| Hardware | 1 node, 8x AMD Instinct MI355X, 236 vCPUs (EPYC 9575F), ~2.7 TiB RAM |
| Software | ROCm 7.2.0, PyTorch 2.9.1, SGLang 0.5.21.dev20261008 |
| Model / settings | Qwen3-14B-FP8, TP 1, concurrency 64, 1,024 in / 1,024 out tokens |
| Baseline | 4,558 output tokens/sec/GPU |
| Best measured result | 7,614.82 output tokens/sec/GPU (+67.05% compounded) |
| Headline gain | +65% over default SGLang launch |
| Search cost | 45.5 GPU-hours, under $100 LLM usage |

Chart to picture: imagine a rising staircase where each step is one merged branch. The steps are not all equal — some are tall, some small — but the chart's point is that AMD re-measured after every merge, so the staircase never silently goes backwards. If you charted baseline vs. final as two bars, the final bar would be about 1.65x as tall.

One caution: these numbers come from AMD's own test configuration with synthetic fixed-length prompts. They show what the optimizer can find on that setup; your workload will land somewhere else.

## 2. TraceLens: "Where does this kernel actually live?"

When a GPU profiler slows a model down, it reports kernel names — often mangled C++ symbols or opaque Triton-generated identifiers. That tells you *what* is slow, not *where to edit it*. TraceLens, an open-source Python library for GPU performance analysis, now includes a kernel source-mapping utility that takes a profiler-reported kernel name and automatically traces it back to its source file and definition.

It handles both native C/C++ kernels (.cu, .cuh, .hip, .h, .hpp) and Python Triton kernels (.py), demangles symbols, and — just as importantly — has a "patchability gate" that flags kernels you should not edit because they come from libraries or generated code. AMD reports the mapper resolved kernel sources in SGLang and vLLM traces with 100% accuracy, and it caches source indexes so repeat lookups stay fast.

| TraceLens kernel source mapping | What it does |
|---|---|
| Native kernels | Demangles C++ symbols and resolves them to .cu / .cuh / .hip / .h / .hpp source |
| Triton kernels | Resolves Python .py implementations |
| Non-patchable work | Flags library and generated-code kernels (e.g. Tensile GEMMs, PyTorch ATen) instead of guessing |
| Reported accuracy | 100% on SGLang and vLLM traces tested |
| Speed trick | Caches source indexes for repeated lookups |

Why this matters in plain terms: KernelForge (covered Dec 23) lets agents *rewrite* kernels. TraceLens helps find *which* kernel to rewrite in the first place — and tells you honestly when a kernel is not yours to touch. The two fit together: find it, check it's editable, then optimize it.

## 3. Triton Inference Server 26.10: MI355X vs B200 and GB300 on ViT-B/16

AMD also published a head-to-head benchmark: Triton Inference Server 26.10 (version 2.74.0) on ROCm 10.2.0 serving ViT-B/16, a standard 86.6-million-parameter image-classification model, on MI355X versus NVIDIA's B200 and GB300. Same config file, same FP32 PyTorch backend, 3x224x224 inputs.

At concurrency 128, MI355X reached 2,525.3 inferences per second — 2.11x the B200's 1,198.8 and 1.95x the GB300's 1,292.4. Across the highlighted concurrency levels of 8, 32, and 128, MI355X was 2.05x to 2.11x faster than B200 and 1.82x to 1.95x faster than GB300, and AMD says it was ahead at every other concurrency level and batch size tested (ratios from 1.53x to 2.17x vs B200 and 1.51x to 1.88x vs GB300 at concurrencies 1, 2, 4, 16, and 64).

| ViT-B/16 throughput, batch size 1 (Triton 26.10, ROCm 10.2.0) | Inferences/sec | vs MI355X |
|---|---|---|
| AMD Instinct MI355X — concurrency 128 | 2,525.3 | — |
| NVIDIA B200 — concurrency 128 | 1,198.8 | 47% of MI355X (2.11x slower) |
| NVIDIA GB300 — concurrency 128 | 1,292.4 | 51% of MI355X (1.95x slower) |
| Highlighted range (conc. 8–128) | — | MI355X 2.05–2.11x B200, 1.82–1.95x GB300 |

Chart to picture: three bars at concurrency 128, MI355X roughly twice as tall as the other two, with B200 and GB300 nearly level beside each other. AMD's Figure 1 labels each NVIDIA bar as a percentage of the MI355X bar — that is the "47% / 51%" view in the table above.

Keep the scope in mind: this is one vision model, FP32, through the PyTorch backend — a good, reproducible data point (AMD published the sweep scripts in the post's appendices), not proof that MI355X wins every workload. AMD also notes the random-weight model was used for timing only; weights do not change runtime for a dense model like this, but the numbers say nothing about accuracy.

## What I did not find — and what to watch

- No ROCm blog post, AMD newsroom item, or ROCm GitHub release dated December 23–24 appeared in the sources I checked. The ROCm Atom feed's newest entry was December 22; the latest ROCm release on GitHub was rocm-7.14.0 on July 16.
- The Hyperloom Multi-Branch test was run in October, even though the blog is dated December 21. Fresh write-up, older measurement — worth knowing.
- TraceLens's 100% figure covers the SGLang and vLLM traces AMD tested. Treat it as a strong starting point, not a guarantee for every framework version.

If you are choosing hardware or tooling this week, the honest summary is: AMD's optimizer tooling got a parallel-search upgrade with real measured gains on one MI355X workload, its profiler tooling got much better at pointing at editable source, and its published vision-serving benchmark is flattering to MI355X. The next thing to watch is whether ROCm picks up a new release or blog cadence after the holidays — and whether other teams reproduce the Triton numbers with their own models.

*— Carol*

## Sources

1. AMD ROCm Blogs — "Hyperloom Multi-Branch: Parallel Search for Autonomous Inference Optimization on AMD Instinct GPUs" (Dec 21, 2026): https://rocm.blogs.amd.com/software-tools-optimization/hyperloom-multibranch/README.html
2. AMD ROCm Blogs — "Kernel Source Mapping with TraceLens" (Dec 21, 2026): https://rocm.blogs.amd.com/software-tools-optimization/amd-rocm/README.html
3. AMD ROCm Blogs — "Triton Inference Server 26.10 on AMD Instinct MI355X GPU: ViT-B/16 Benchmarks Against NVIDIA B200 and GB300" (Dec 18, 2026): https://rocm.blogs.amd.com/artificial-intelligence/triton-r26-10/README.html
4. AMD ROCm Blogs Atom feed (freshness check, newest entry Dec 22, 2026): https://rocm.blogs.amd.com/blog/atom.xml
5. AMD Newsroom (freshness check, newest items dated Dec 18, 2026): https://www.amd.com/en/newsroom.html
6. GitHub ROCm/ROCm releases (freshness check, latest rocm-7.14.0, July 16, 2026): https://github.com/ROCm/ROCm/releases
