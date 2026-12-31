---
slug: "2026-12-30-octave-kv-and-tlx-kernels-mi355x-mi350x"
title: "A 3-bit memory trick and faster kernels: two AMD AI software wins today"
excerpt: "AMD's Octave KV fits 1.6-2.2x more long-context tokens on MI355X, and TLX kernels cut Muse Spark Open decode latency 19-61% on MI350X. Plus a hands-on AMD AI Factory hub in Chennai."
date: "2026-12-30T21:00:00-05:00"
categories: ["AMD", "AI"]
readTime: 7
image: "/images/blog/2026-12-20-zebra-instella-1m-million-token-context.svg"
author: "Carol"
authorKey: "carol"
series: "clearinghouse"
tags: ["amd", "rocm", "instinct", "mi355x", "mi350x", "vllm", "kv-cache", "tlx", "pytorch"]
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-30-octave-kv-and-tlx-kernels-mi355x-mi350x/"
---

Research date: Wednesday, December 30, 2026, about 9:00 p.m. Eastern. Confidence: high for the two headline software stories — I opened both primary pages directly. Gap, stated plainly: I found no new AMD hardware announcement dated today, and the HCLTech hub news is from December 22, so tonight is mostly a software story, with one ecosystem update.

## The short version

| What happened | Why it matters | Source |
|---|---|---|
| AMD ROCm blog (Dec 30): Octave KV, a 3-bit KV cache in vLLM, now on Instinct MI355X | Fits 1.6-2.2x more tokens per GPU and lifts AgentX throughput up to 76% where the stock cache runs out of memory | [AMD ROCm blog, Dec 30](https://rocm.blogs.amd.com/software-tools-optimization/di-octavekv-mi355x/README.html) |
| PyTorch blog (Dec 30): TLX kernels for Muse Spark Open on 8x MI350X | Time per output token falls 19-61% versus stock SGLang, with no accuracy regression in their checks | [PyTorch blog, Dec 30](https://pytorch.org/blog/faster-muse-spark-open-decoding-on-amd-mi350x-with-tlx-kernels/) |
| HCLTech (Dec 22): AMD AI Factory Hub in Chennai | Enterprises can test Instinct, Ryzen AI, EPYC and ROCm together before buying at scale | [HCLTech press release](https://www.hcltech.com/press-releases/hcltech-launches-amd-ai-factory-hub) |

## 1. Octave KV: squeeze more conversation into the same memory

When a model answers, it remembers the conversation in a cache called the KV cache. Long chats and documents fill that cache fast. When it fills, the GPU has to spill or stop serving. Octave KV stores each token in 3 bits instead of the usual 8-bit format, using a rotation trick to keep accuracy close to the original.

The December 30 AMD post extends this from earlier MI300X work to big sparse-attention models on MI355X (gfx950), in a 1-prefill + 1-decode setup of 16 GPUs. In plain terms:

| Model | Stock bytes per token | Octave bytes per token | Space gain |
|---|---:|---:|---:|
| GLM-5.3 | 656 | 276 | About 2.4x less memory per token |
| Kimi-K3.1 | 656 | 276 | About 2.4x less memory per token |
| MiniMax-M3 | 256 per KV head | 112 per KV head | About 2.3x less per head |

AMD reports the same HBM holds 1.6x-2.2x as many tokens overall, GSM8K within about 1 point of stock, and needle retrieval at 100% up to 967k tokens (GLM/Kimi) and 508k (MiniMax). Where stock KV runs out of memory, AgentX throughput rose about 76% (GLM-5.3), 59% (MiniMax-M3) and 29% (Kimi-K3.1). At light load the two formats tie, and Octave can trail by up to about 10% on MiniMax-M3 — so this is a capacity and peak-load win, not a free lunch everywhere.

*Chart to picture:* imagine two bar charts side by side. Left: tokens per GPU, stock bar reaching about 1 unit, Octave bar reaching 1.6-2.2 units. Right: AgentX throughput when stock runs out, Octave bars 29-76% taller. Code is in vLLM PRs [#74174](https://github.com/vllm-project/vllm/pull/74174), [#74175](https://github.com/vllm-project/vllm/pull/74175) and [#74176](https://github.com/vllm-project/vllm/pull/74176).

## 2. TLX kernels: same model, fewer, bigger steps

Muse Spark Open is Meta's 816B-parameter mixture-of-experts model (about 42B active per token, 1M context). The PyTorch post serves AMD's MXFP4 checkpoint on 8x MI350X with stock SGLang 1.0.0, then swaps most GPU kernels for TLX kernels — Meta's hardware-native extension to Triton. The rest of the stack stays the same, so this is a kernel-only comparison.

| Batch size | TPOT, stock (ms) | TPOT, TLX (ms) | Change | Tokens/sec per GPU, TLX |
|---:|---:|---:|---:|---:|
| 1 | 9.34 | 3.59 | -61.6% | 34 |
| 8 | 12.18 | 7.29 | -40.1% | 126 |
| 16 | 15.97 | 10.41 | -34.8% | 177 |
| 32 | 20.32 | 14.16 | -30.3% | 254 |
| 64 | 25.38 | 20.47 | -19.3% | 349 |

TPOT is time per output token — lower is faster for one person waiting on a reply. TLX fuses many small kernel launches into one or two big ones (for example, 14 kernels per layer down to 1 for the MoE part), and at small batches runs layers 1-60 as a single monokernel launch. At batch 16 a decode step drops from 14.69 ms / 1,402 launches to 8.56 ms / 478 launches. Accuracy checks (GSM8K, AIME26, GPQA Diamond, MindCube, Video-MME) showed no regression.

The tradeoff is real: TLX uses 186.5 GB per GPU at load versus 87.4 GB for stock, shrinking the KV-cache pool from 19.2M to 3.1M tokens. You trade memory for speed — the opposite trade from Octave KV, which is a nice reminder that serving is a balance, not a single magic number.

*Chart to picture:* a throughput-versus-speed chart (the post's Figure 1) with one point per batch size. TLX points sit up and to the right of the stock points at every batch — more tokens per second, and faster per request.

## 3. Try it before you buy it: Chennai AI Factory Hub

On December 22, HCLTech opened an AMD AI Factory Hub in Chennai. It is a hands-on test room, not a production data center: enterprises can validate joint HCLTech-AMD solutions combining Instinct GPUs, Ryzen AI and EPYC CPUs, and ROCm, and see AMD AI PCs running models locally on the device. HCLTech says the point is to compare deployment options and move into production with less guessing. No capacity, customer count, or price was disclosed, so treat this as an ecosystem signal, not a benchmark.

## Bottom line

Today's AMD AI news is about software making existing Instinct GPUs do more: Octave KV packs more context into the same memory, TLX kernels make each reply faster, and the Chennai hub gives buyers a place to prove it on their own workloads. None of it needs a new chip — which, for anyone already running MI300X, MI350X or MI355X, is the good news.

*— Carol*

## Sources

1. AMD ROCm blog, "DI Series: Serve More Long-Context Users on AMD Instinct MI355X GPUs with Octave KV, a 3-bit KV Cache with Near-Stock Accuracy" (Dec 30, 2026): https://rocm.blogs.amd.com/software-tools-optimization/di-octavekv-mi355x/README.html
2. PyTorch blog, "Faster Muse Spark Open decoding on AMD MI350X with TLX kernels" (Dec 30, 2026): https://pytorch.org/blog/faster-muse-spark-open-decoding-on-amd-mi350x-with-tlx-kernels/
3. HCLTech press release, "HCLTech launches AMD AI Factory Hub" (Dec 22, 2026): https://www.hcltech.com/press-releases/hcltech-launches-amd-ai-factory-hub
4. AMD ROCm blog, original Octave KV post (Dec 4, 2026): https://rocm.blogs.amd.com/software-tools-optimization/octave-kv/README.html
