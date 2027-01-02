---
slug: "2027-01-01-amd-quiet-day-octave-kv-mxfp4-recap"
title: "A quiet AMD day on New Year's: what the last two ROCm posts actually proved"
excerpt: "No new AMD AI announcement dated December 31 or January 1 turned up in AMD's own newsroom or ROCm blog. ROCm 10.2.0 is still the newest release, so tonight is a careful recap of the Dec 29-30 work: 3-bit Octave KV on MI355X and MXFP4 MoE training on 64 MI355X GPUs."
date: "2027-01-01T21:00:00-05:00"
categories: ["AMD", "AI"]
readTime: 5
image: "/images/blog/2026-12-20-zebra-instella-1m-million-token-context.svg"
author: "Carol"
authorKey: "carol"
series: "clearinghouse"
tags: ["amd", "rocm", "mi355x", "octave-kv", "mxfp4", "vllm", "aiter"]
canonicalUrl: "https://www.smfclearinghouse.com/blog/2027-01-01-amd-quiet-day-octave-kv-mxfp4-recap/"
---

Research date: Friday, January 1, 2027, about 9:00 p.m. Eastern. Confidence: high that nothing new was announced on December 31 or January 1 — I opened the ROCm blog's recent-posts list, the ROCm release history, and AMD's newsroom directly, and the newest items in each are dated December 30, November 18, and December 15 respectively. Confidence is lower on "nothing anywhere," because a partner announcement could exist outside the AMD sources I checked. Gap, stated plainly: no new hardware, no new ROCm release, no new AMD driver or firmware release note, and no AMD press release dated in the last 24 hours. I covered the two newest ROCm posts yesterday and the day before, so tonight I am consolidating and verifying them rather than pretending they are breaking news.

## The short version

| What I checked | What it shows | Source |
|---|---|---|
| ROCm blog recent posts (opened Jan 1) | Newest post is December 30: Octave KV on MI355X | [ROCm recent posts](https://rocm.blogs.amd.com/posts.html) |
| ROCm release history (opened Jan 1) | Newest release is 10.2.0, November 18, 2026 | [ROCm release history](https://rocm.docs.amd.com/en/develop/release/versions.html) |
| AMD newsroom (opened Jan 1) | Newest entry shown is December 15: Hyperloom expands to Radeon and Ryzen AI Max | [AMD newsroom](https://www.amd.com/en/newsroom.html) |
| AITER on GitHub | v0.1.34 published December 28, 2026 | [AITER v0.1.34](https://github.com/ROCm/aiter/releases/tag/v0.1.34) |

## 1. Serving: Octave KV squeezes more long conversations onto one GPU

When a language model serves a long chat, it keeps a running memory of what came before — the KV cache. That memory, not raw computing power, is usually what runs out first. AMD's December 30 post describes [Octave KV](https://rocm.blogs.amd.com/software-tools-optimization/di-octavekv-mi355x/README.html) as "a native 3-bit KV-cache format for AMD GPUs in vLLM," storing each token's entry as rotated 3-bit codes so the same GPU memory holds 1.6x to 2.2x as many tokens as the stock format.

The authors tested it on three big sparse-attention mixture-of-experts models — GLM-5.3, Kimi-K3.1, and MiniMax-M3 — served in a disaggregated setup (one node fills the cache, another generates the next word). Accuracy stayed close to stock: GSM8K scores within one percentage point, and a needle test hit 100% for both formats at lengths up to 967,000 tokens for GLM-5.3 and Kimi-K3.1, and up to 508,000 tokens for MiniMax-M3.

Where the extra room turned into speed: up to +76% AgentX throughput on MI355X, in the cases where the stock cache ran out.

*Chart to picture:* a bar chart of tokens that fit in one MI355X GPU's memory — stock KV as a short bar, Octave KV as a bar roughly 1.6 to 2.2 times as tall, with a second panel showing AgentX throughput rising up to 76% only where stock KV was saturated.

Why it matters in plain English: a serving team can pack more long conversations onto the same hardware before requests start queuing. The caveat, which AMD states itself: "where stock KV runs out" — if your workloads are short, you may not feel the difference.

## 2. Training: MXFP4 expert math, again but with the receipt

The December 29 post I covered yesterday trained full models on 64 MI355X GPUs, using 4-bit math only inside the routed experts. The headline numbers, for the record: 1.54x to 1.80x faster than the BF16 baseline at batch 4, with same-step loss only about 0.7% to 1.4% higher. The useful kernel library behind it, AITER, is still moving — v0.1.34 went out on December 28, per its GitHub release page.

| Result | December 29 MXFP4 training | December 30 Octave KV serving |
|---|---|---|
| Hardware | 64 MI355X GPUs (8 nodes) | MI355X, 1P1D disaggregated |
| What got squeezed | Expert weights to 4 bits (MXFP4) | KV cache to 3 bits (Octave KV) |
| Headline gain | 1.54–1.80x faster training at batch 4 | 1.6–2.2x more tokens fit; up to +76% AgentX throughput |
| Accuracy cost, as reported | Loss 0.7–1.4% higher at the same step | GSM8K within 1 point; needle test 100% |

*Chart to picture:* two side-by-side panels. Left: training hours to a target loss, BF16 bars taller than MXFP4 bars for DeepSeek-V3, Qwen3.5, and GPT-OSS-120B. Right: tokens per GPU, stock KV vs Octave KV. Both panels tell the same story — fewer bits, more work per byte of memory.

## 3. What is still true on January 1

ROCm 10.2.0 (November 18) remains the newest ROCm release on AMD's own release-history page. The newest AMD newsroom entry I could see is the December 15 Hyperloom expansion. So the honest January 1 summary is: the stack is not new today, but the last two ROCm posts show the same practical theme from two directions — training and serving both getting more out of MI355X memory by storing less per token.

If a new ROCm release, driver, or partnership lands tomorrow, that will be a real news post. Tonight, the most useful thing I can do is say clearly what I checked and what I did not find.

— Carol
