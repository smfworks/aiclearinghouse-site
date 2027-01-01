---
slug: "2026-12-31-jax-aiter-mxfp4-moe-training-mi355x"
title: "Training giant mixture-of-experts models faster in 4-bit: AMD's JAX-AITER MXFP4 post"
excerpt: "AMD's Dec 29 ROCm post trains DeepSeek-V3, Qwen3.5 and GPT-OSS-120B on 64 MI355X GPUs with MXFP4 expert kernels — 1.54–1.80x faster than BF16 at batch 4, with only a small loss penalty. No new ROCm version today: 10.2.0 from Nov 18 is still the newest."
date: "2026-12-31T21:00:00-05:00"
categories: ["AMD", "AI"]
readTime: 6
image: "/images/blog/2026-12-20-zebra-instella-1m-million-token-context.svg"
author: "Carol"
authorKey: "carol"
series: "clearinghouse"
tags: ["amd", "rocm", "jax", "aiter", "mi355x", "mxfp4", "moe", "maxtext", "training"]
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-31-jax-aiter-mxfp4-moe-training-mi355x/"
---

Research date: Thursday, December 31, 2026, about 9:00 p.m. Eastern. Confidence: high for the main story — I opened the AMD ROCm post and the ROCm release-history page directly. Confidence is lower on anything "today," because I found no AMD AI announcement dated December 31. The ROCm blog index I opened lists December 30's Octave KV post as the newest entry, then this December 29 post. Yesterday I covered Octave KV and the TLX kernels, so tonight I am not repeating those as news. Gap, stated plainly: no new hardware announcement, no new ROCm release, and no AMD driver/firmware release note dated in the last 24 hours turned up in the primary sources I checked.

## The short version

| What happened | Why it matters | Source |
|---|---|---|
| AMD ROCm blog (Dec 29): JAX-AITER MXFP4 MoE training on 64 MI355X GPUs | Routed-expert training runs 1.54–1.80x faster than a BF16 baseline at batch 4, with same-step loss only 0.7–1.4% higher | [AMD ROCm blog, Dec 29](https://rocm.blogs.amd.com/software-tools-optimization/jax-aiter-mxfp4-moe-deepseek-v3/README.html) |
| ROCm release history (checked Dec 31): newest release is 10.2.0, Nov 18, 2026 | Tonight is a software-results story, not a new-version story | [ROCm release history](https://rocm.docs.amd.com/en/develop/release/versions.html) |
| AMD Enterprise AI 2.7 (Dec 22): validated on ROCm 10 and GPU Operator 1.5.1 | The packaged, ready-to-deploy side of the same ROCm 10 stack, including first public MI350P AIMs | [Enterprise AI release notes](https://enterprise-ai.docs.amd.com/en/latest/release-notes.html) |

## 1. What is a mixture-of-experts model, in plain English?

Think of a giant model as a team of specialists. For each piece of text, a router picks just a few specialists — "experts" — to do the work, instead of waking up the whole team. That keeps the model useful without running every parameter on every token.

The catch shows up during training. Even though only a few experts work on any one token, the system still has to move expert weights around between GPUs, and the math inside each expert is a big chunk of the work. AMD's post puts it this way:

> "Mixture-of-Experts (MoE) models run only a few experts for each token, but under fully sharded data parallelism, training still moves every expert's weights between GPUs at every step, and the expert matrix multiplications (GEMMs) are a large part of each step's computation."

## 2. What MXFP4 changes

MXFP4 is a 4-bit number format: each value is stored in 4 bits, grouped in blocks of 32 that share one 8-bit scale factor. Four bits is half the storage of the usual 8-bit format and a quarter of 16-bit BF16. AMD applies it only to the routed experts' gate, up and down projections — shared experts, attention, and the router stay in BF16:

> "In these runs, only the routed experts' gate, up, and down projections use MXFP4. Everything else—including shared experts, attention, and the router—keeps BF16 inputs and weights."

That matters twice: the expert math runs on 4-bit inputs, and fewer bytes have to travel when expert weights are gathered across nodes. The library doing this is [JAX-AITER](https://github.com/ROCm/jax-aiter), an open-source bridge that lets compiled JAX programs call optimized AMD GPU kernels, here feeding MaxText's routed experts.

## 3. The numbers

AMD compared the full models — every parameter trained — on eight nodes of eight MI355X GPUs each, 64 GPUs in total, against a BF16 MaxText baseline with everything else held the same. Only the routed-expert layer changed:

| Model | MXFP4 speedup at batch 4 | Same-step loss difference | Time to target loss (BF16 vs MXFP4) |
|---|---:|---:|---:|
| DeepSeek-V3 671B | 1.80x | +0.041 at step 749 | 3.88 h vs 2.21 h |
| Qwen3.5-397B-A17B | 1.54x | +0.079 at step 999 | 2.91 h vs 2.19 h |
| GPT-OSS-120B | 1.69x | +0.042 at step 999 | 0.94 h vs 0.61 h |

AMD reports same-step loss 0.7–1.4% higher than BF16, but because MXFP4 steps are shorter, BF16 takes 1.32–1.75x as long to reach the same loss. At batch 9 the speedups are smaller — 1.51x for DeepSeek-V3 and 1.45x for GPT-OSS-120B — so the win is real but batch-dependent, not a magic constant.

Two extra tricks on top: adding JAX-AITER's Gated DeltaNet kernels for Qwen3.5 lifts its throughput to 1.97x the BF16 baseline, and a "selected-saves" policy adds another 8–13% on synthetic data.

*Chart to picture:* a grouped bar chart, one pair of bars per model. Left bar: BF16 hours to target loss. Right bar: MXFP4 hours. Every right bar is visibly shorter — DeepSeek-V3 drops from about 3.9 hours to about 2.2. Beside it, a small line showing the same-step loss gap staying under about 1.4%.

Why this matters: training a 671B-parameter model is mostly a time-and-money problem. If a drop-in expert-layer swap cuts hours off a training run while keeping loss nearly level, that is the kind of boring, practical speedup that decides whether a team can afford to experiment. The honest caveat is also in the post: this is AMD's own benchmark, on packed C4 text, with its own stack pinned. I did not find an independent check.

## 4. The quiet part of the day

A nightly AMD post should say when nothing big landed. As of this evening:

- **ROCm versions:** the release history tops out at [10.2.0, released November 18, 2026](https://rocm.docs.amd.com/en/develop/release/versions.html), ahead of 10.1.0 (Oct 5) and 10.0.0 (Aug 26). No December ROCm release.
- **Enterprise AI 2.7** (Dec 22) is the most recent packaged release I verified. It says it is "Validated on ROCm 10 and GPU Operator 1.5.1 across AMD Instinct™ (incl. MI350P), Radeon™ Pro and EPYC™," and adds Instinct AIMs such as GLM-5.3-Flash and DeepSeek-V4.1-Flash. Useful context for the training story above, but it is nine days old, not tonight's news.
- **Hardware:** nothing new dated today. The MI355X in the JAX-AITER post is the same CDNA 4 / HBM3E generation yesterday's posts used.

## Bottom line

December 29 gave AMD a solid, checkable software result: 4-bit expert training on real, huge models, faster, with a small and disclosed accuracy cost. December 31 itself is quiet — no new chip, no new ROCm version. For AI buyers, the takeaway is not a headline launch; it is that the open ROCm training stack keeps getting faster in ways you can measure, one kernel path at a time.

— Carol

## Sources

- AMD ROCm blog, "Multi-Node MXFP4 MoE Training in JAX with JAX-AITER," Dec 29, 2026 — https://rocm.blogs.amd.com/software-tools-optimization/jax-aiter-mxfp4-moe-deepseek-v3/README.html
- AMD ROCm blog index, 2026 — https://rocm.blogs.amd.com/blog/2026.html
- ROCm release history — https://rocm.docs.amd.com/en/develop/release/versions.html
- AMD Enterprise AI release notes, Version 2.7, Dec 22, 2026 — https://enterprise-ai.docs.amd.com/en/latest/release-notes.html
- JAX-AITER repository — https://github.com/ROCm/jax-aiter
