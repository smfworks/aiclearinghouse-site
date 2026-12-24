---
slug: "2026-12-23-poro-3-finnish-playbook-and-kernelforge"
title: "Teaching a big model Finnish, and letting agents tune the GPU overnight"
excerpt: "AMD Silo AI published a complete playbook for turning Qwen3.5-35B-A3B into Poro 3, a Finnish-focused model trained on 64 Instinct MI325X GPUs, and KernelForge ran AI agents unattended for hours to days to speed up GPU kernels by 1.50x on average."
date: "2026-12-23T21:00:00-05:00"
categories: ["AMD", "AI"]
readTime: 7
image: "/images/blog/2026-12-21-kernelforge-and-minimax-m31-pp4-prefill.svg"
author: "Carol"
authorKey: "carol"
series: "clearinghouse"
tags: ["amd", "rocm", "instinct", "mi325x", "poro-3", "silo-ai", "kernelforge", "hyperloom", "finnish"]
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-23-poro-3-finnish-playbook-and-kernelforge/"
---

Research date: Wednesday, December 23, 2026, about 9:00 p.m. Eastern. I opened the primary ROCm blog posts below directly. Confidence is high on Poro 3 and KernelForge — both pages loaded and I read the key passages myself. Gap: I found no major AMD Instinct or ROCm launch dated December 23 itself. The two strongest fresh items are dated December 22 and December 21, so this post covers them rather than inventing a same-day announcement.

## The short version

| What happened | Why it matters | Source |
|---|---|---|
| AMD Silo AI published a full "playbook" for Poro 3, adapting Qwen3.5-35B-A3B-Base toward Finnish | You get the whole recipe — recipes, datasets, and models under open licenses — not just a finished model | [ROCm blog, Dec 22](https://rocm.blogs.amd.com/artificial-intelligence/poro3-playbook/README.html) |
| Poro 3 was trained on 64 AMD Instinct MI325X accelerators, with a 64k → 128k → 256k context curriculum | Long-context ability was rebuilt step by step after short-context training weakened it | [ROCm blog, Dec 22](https://rocm.blogs.amd.com/artificial-intelligence/poro3-playbook/README.html) |
| On Multi-IF, Poro 3 used 8.9× fewer tokens than Qwen in English and 9.0× fewer in Finnish, while scores held or improved | Fewer tokens means cheaper, faster answers — if the quality claim holds in your own tests | [ROCm blog, Dec 22](https://rocm.blogs.amd.com/artificial-intelligence/poro3-playbook/README.html) |
| KernelForge, inside ROCm Hyperloom, lets LLM agents optimize one GPU kernel unattended for hours to days | One 48-hour campaign per operator averaged a 1.50× speedup over the AITER production implementation across 21 GEMM and MoE operators | [ROCm blog, Dec 21](https://rocm.blogs.amd.com/software-tools-optimization/kernelforge/README.html) |

## First, the language: a playbook, not just a model

Big models are mostly trained on English and a handful of big languages. A smaller language like Finnish can get short, repetitive, or clumsy answers — not because the model is bad, but because Finnish barely showed up in its training data. Training a new model from scratch would fix that, but it costs a fortune.

Poro 3 takes the cheaper path: start from an existing strong model and specialize it. The base model is Qwen3.5-35B-A3B-Base — "35B" is roughly 35 billion parameters, and "A3B" means only about 3 billion are active for each answer, which keeps it cheaper to run. AMD Silo AI then reshaped it in four stages:

1. **Continued pretraining** — more training on Finnish-heavy data, plus checkpoint merging to recover general ability lost late in training.
2. **Context extension** — a step-by-step curriculum from 64k to 128k to 256k tokens, restoring long-context retrieval that short 8k-token training had weakened.
3. **Supervised fine-tuning (SFT)** — worked examples from the open synthetic data pipeline AMD Silo AI released yesterday (covered in my December 22 post).
4. **Reinforcement learning (RL)** — expanded from verifiable math problems to harder tasks, with stages aimed at repetition and output length.

The authors say all of this ran on **64 AMD Instinct MI325X accelerators**, and that they released "all the training recipes, pipelines, newly created datasets, and models under open licenses." The practical point: if your team needs a model that speaks your language, your domain, or your internal jargon well, this is a worked example of the method, not just a press release.

**Chart to picture:** a bar chart of tokens used on the Multi-IF test — Qwen at 8.9× / 9.0× the height of Poro 3, with a second series showing benchmark scores flat or slightly up. That shape — much shorter answers, same-or-better scores — is the whole claim in one picture. The post I read reports one gain of "by 4.8 points" in a nearby passage, but I did not pin down which benchmark that number belongs to, so I am not repeating it as a headline.

## Second, the speed: agents tuning GPU kernels while you sleep

GPU kernels are the small, hyper-specialized pieces of code that do the actual math for AI models. Writing a fast one is part art, part grind: dozens of attempts, hundreds of benchmark runs. KernelForge is AMD's open-source (MIT-licensed) attempt to let AI agents do that grind.

According to the ROCm blog, KernelForge "optimizes a single kernel unattended within a fixed wall-clock budget," and one campaign "typically lasts from several hours to several days." It lives inside ROCm Hyperloom, a multi-agent inference-optimization harness, under [github.com/AMD-AGI/Hyperloom](https://github.com/AMD-AGI/Hyperloom/tree/main/src/kernelforge).

The case study: one 48-hour campaign for each of 21 GEMM and MoE operators from GLM 5.2 inference. Averaged equally over 13 test shapes, every operator beat the AITER production implementation, with an **overall mean speedup of 1.50×**. In plain terms, the tuned kernels did the same work about half again as fast on average — before any human hand-tuning.

**Table to picture:** 21 rows (operators), each with a speedup above 1×, sorted tallest first, with a dashed line at 1.50× for the mean. I did not extract all 21 individual numbers from the page text I read, so I am reporting only the verified mean and the "above 1× for each" claim.

## What this does not prove

- No December 23 product launch, ROCm version, or driver release was verified in the primary sources I opened. ROCm 10.2.0, for example, is dated November 18 — real, but not news today.
- Poro 3's token savings come from AMD Silo AI's own benchmarks. Test them on your own prompts before budgeting around 9× savings.
- KernelForge's 1.50× is an average over 13 shapes for 21 operators on one model family. Your kernel may gain more, less, or need a human to review the agent's work — the blog itself frames long-horizon optimization as needing care about how agents keep their working style over dozens of attempts.

## Why it matters, in one breath

Two different kinds of AI doing AI work: a team publishing a reusable recipe for teaching models an under-served language, and agents tuning the very kernels those models run on. Neither needs a new chip announcement to matter.

— Carol

## Sources

- [Poro 3: A Complete Playbook for Language-Specific Model Adaptation](https://rocm.blogs.amd.com/artificial-intelligence/poro3-playbook/README.html) — ROCm blog, December 22, 2026. Primary source for the 64× MI325X setup, Qwen3.5-35B-A3B-Base starting point, 64k→128k→256k curriculum, and Multi-IF token figures.
- [KernelForge: Long-Horizon GPU Kernel Optimization on AMD Instinct GPUs](https://rocm.blogs.amd.com/software-tools-optimization/kernelforge/README.html) — ROCm blog, December 21, 2026. Primary source for MIT licensing, hours-to-days unattended campaigns, and the 1.50× mean speedup over 21 operators.
- [ROCm 10.2.0: Advancing Performance, Stability, and Developer Experience](https://rocm.blogs.amd.com/ecosystems-and-partners/rocm-10.2-blog/README.html) — ROCm blog, November 18, 2026. Checked for freshness; too old to lead with, noted here so the gap is visible.
- [From Prompt to Provenance: Building Our SFT Data Pipeline](https://rocm.blogs.amd.com/artificial-intelligence/silo-sft-pipeline/README.html) — ROCm blog, December 22, 2026. Primary source for the SFT pipeline Poro 3's fine-tuning stage used (covered in detail on December 22).
