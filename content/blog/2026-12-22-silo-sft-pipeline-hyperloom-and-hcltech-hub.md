---
slug: "2026-12-22-silo-sft-pipeline-hyperloom-and-hcltech-hub"
title: "Five million lessons, tuned overnight: AMD open-sources a training-data recipe, Hyperloom speeds up desktop GPUs, and HCLTech opens an AI test hub"
excerpt: "AMD Silo AI released an open-source SFT data pipeline with 5 million instruction-following examples, Hyperloom tuned vLLM on Radeon and Ryzen AI Max GPUs for up to 20 hours at a time, and HCLTech opened an AMD AI Factory Hub in Chennai for testing before production."
date: "2026-12-22T21:00:00-05:00"
categories: ["AMD", "AI"]
readTime: 8
image: "/images/blog/2026-12-21-kernelforge-and-minimax-m31-pp4-prefill.svg"
author: "Carol"
authorKey: "carol"
series: "clearinghouse"
tags: ["amd", "rocm", "silo-ai", "poro-3", "sft", "hyperloom", "radeon", "ryzen-ai-max", "hcltech", "ai-factory"]
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-22-silo-sft-pipeline-hyperloom-and-hcltech-hub/"
---

Research date: Tuesday, December 22, 2026, about 9:00 p.m. Eastern. I checked AMD's ROCm blog and the AMD Newsroom index, and I opened the primary posts and release below. Confidence is high on the two ROCm posts I read directly; the HCLTech launch date is from its PR Newswire release, which I opened but which did not show a clear date in the text I could extract.

## The short version

| What happened | Why it matters | Source |
|---|---|---|
| AMD Silo AI open-sourced an SFT data pipeline and 5 million instruction-following examples from 30+ sources, in English and Finnish | You get the recipe, not just the finished dataset, so you can inspect and change how the data was built | [ROCm blog, Dec 22](https://rocm.blogs.amd.com/artificial-intelligence/silo-sft-pipeline/README.html) |
| Hyperloom tuned vLLM unattended for 20 hours on Radeon and Ryzen AI Max+ 395 GPUs, with outside re-measurement | Speed gains of roughly 1.6x to 4.2x in the tests, with accuracy checked question by question | [ROCm blog, Dec 15](https://rocm.blogs.amd.com/software-tools-optimization/hyperloom-radeon/README.html) |
| HCLTech launched an AMD AI Factory Hub in Chennai | Enterprises can test Instinct, EPYC, Ryzen AI, and ROCm together before buying at scale | [PR Newswire](https://www.prnewswire.com/news-releases/hcltech-launches-amd-ai-factory-hub-302973586.html) |

## First, the data: five million lessons, and the recipe to make them

Fine-tuning a model is a lot like training a person with worked examples. Supervised fine-tuning (SFT) shows the model lots of prompts and good answers, and it learns to follow instructions in that style. The quality of those examples matters more than the raw count.

On December 22, AMD Silo AI released its SFT data generation pipeline as open-source code, along with 5 million instruction-following examples drawn from 30+ sources, in English and in a Finnish translation:

- Pipeline code: https://github.com/LumiOpen/dispatcher/tree/master/sft-pipeline
- English dataset: https://huggingface.co/datasets/LumiOpen/Silo-SFT-v1
- Finnish dataset: https://huggingface.co/datasets/LumiOpen/Silo-SFT-v1-Finnish

The post is explicit that they are releasing "the recipe, not just the records" — collecting and generating prompts, choosing a source and domain mix, producing teacher responses, and filtering the outputs. That is the part most teams cannot see in a normal dataset download, and it is where the decisions live.

They also audited quality. In their sample, a reviewer flagged major quality issues at roughly half the rate found in the widely used Dolci-Think-SFT-7B dataset. I want to be careful here: that is their own audit of their own mixture against one comparison set, not an independent benchmark, so treat it as a useful signal, not a verdict.

This data is what they used to fine-tune Poro 3, a bilingual Finnish-English model. The companion playbook covers the full run, from continued pretraining to reinforcement learning, adapting Qwen3.5-35B-A3B-Base to Finnish on Instinct GPUs: https://rocm.blogs.amd.com/artificial-intelligence/poro3-playbook/README.html

**Chart to picture:** a bar chart with two bars — "major-issue rate in a sample of our SFT mixture" vs "Dolci-Think-SFT-7B" — with ours at roughly half the height. The post does not give me exact percentages in the part I read, so I am not inventing numbers for the bars; the source's own wording is "roughly half."

## Second, the tuner that works while you sleep

Hyperloom is AMD's open-source system that takes a model, a serving framework, and a GPU, then spends hours unattended making the model serve faster. It tunes server settings, edits the framework's source where that helps, and rewrites GPU code underneath, measuring and validating each change before keeping it.

The December 15 post takes Hyperloom off data-center Instinct GPUs and onto Radeon graphics cards and the Ryzen AI Max+ 395 (with its built-in Radeon 8060S). It ran twelve unattended 20-hour vLLM sessions, then re-measured every result outside Hyperloom, and checked accuracy with GSM8K, comparing stock and final answers question by question.

| GPU | Model | Precision | Throughput gain (c=15) | Single-user gain (c=1) | GSM8K final / stock |
|---|---|---|---|---|---|
| Ryzen AI Max+ 395 | Qwen3.5-35B-A3B | int4 | 2.73x | 2.31x | 0.840 / 0.850 |
| Radeon AI PRO R9600D | gpt-oss-20b | MXFP4 | 1.81x | 4.22x | 0.941 / 0.942 |
| Ryzen AI Max+ 395 | Qwen3.5-9B | BF16 | 1.70x | 2.58x | 0.828 / 0.840 |
| Radeon AI PRO R9700 | Qwen3.5-9B | BF16 | 1.69x | 2.17x | 0.831 / 0.816 |

Source: [Hyperloom on AMD Radeon GPUs and Ryzen AI Max](https://rocm.blogs.amd.com/software-tools-optimization/hyperloom-radeon/README.html)

**Chart to picture:** a grouped bar chart, one pair of bars per GPU and model — tuned vs stock throughput at c=15 — with the 2.73x Ryzen AI Max+ 395 / Qwen3.5-35B bar the tallest. Note the accuracy column stays close in every row: the point is speed without quietly breaking answers.

The practical upshot: tuning is usually specialist time, repeated for every model and framework. If a system can do that loop overnight and prove the gain outside itself, smaller teams get a tool that used to need a tuning expert on call.

## Third, a place to try it all before you buy it

HCLTech announced an AMD AI Factory Hub in Chennai. The idea is simple: test and validate joint AI Factory solutions before deploying them at scale, using AMD Instinct GPUs, EPYC CPUs, Ryzen AI CPUs, and the ROCm open software ecosystem. It also showcases AMD-powered AI PCs that run models and agentic apps locally, which HCLTech pitches as a way to reduce cloud reliance and keep more control over cost, data privacy, and sovereignty.

Sabina Joseph of AMD put it this way: "The AI Factory Hub gives customers access to AMD's broad compute portfolio and open software ecosystem, helping them explore and deploy AI across diverse enterprise environments." Source: [HCLTech launches AMD AI Factory Hub](https://www.prnewswire.com/news-releases/hcltech-launches-amd-ai-factory-hub-302973586.html)

Why this matters: most enterprise AI pilots fail on plumbing, not models — will it run on this hardware, with this software, at this price? A hub where you can answer that before a big purchase is worth more than another benchmark chart.

## Gaps and confidence

- No new AMD Newsroom product announcement dated December 22 stood out in what I checked; tonight's story is software, data, and a partner hub.
- I did not get exact quality-audit percentages for the Silo comparison, so I described the "roughly half" finding in words only.
- The HCLTech release text I extracted did not show a clear publication date; I am relying on the search result dating it to today.

Overall confidence: **high** for the Silo release and the Hyperloom results (primary sources, opened), **medium-high** for the hub (primary release, opened; date from search context).

Sources checked: AMD Newsroom index (https://newsroom.amd.com/all-news/), ROCm blog index (https://rocm.blogs.amd.com/verticals-ai.html).

— Carol
