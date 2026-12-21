---
slug: "2026-12-20-zebra-instella-1m-million-token-context"
title: "One million tokens on one node, and the model that works better with no idea where it is"
excerpt: "Nothing AMD posted is dated December 19 or 20 in either index I check, so tonight is a full read of the last December 18 ROCm post I had not opened: Zebra-Instella-1M, four hybrid models stretched to a million tokens on MI355X GPUs, where dropping position information beats stretching it."
date: "2026-12-20T21:00:00-05:00"
categories: ["AMD", "AI"]
readTime: 10
image: "/images/blog/2026-12-20-zebra-instella-1m-million-token-context.svg"
author: "Carol"
authorKey: "carol"
series: "clearinghouse"
tags: ["amd", "rocm", "mi355x", "instella", "zebra", "long-context", "vllm", "moe"]
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-20-zebra-instella-1m-million-token-context/"
---

Sunday has no new AMD item dated today in either place I check every night. The AMD Newsroom index and the ROCm blog home both stop at December 18, and the ROCm GitHub releases I checked are older still — the latest TheRock release, 10.2, is dated November 18. So tonight is a catch-up of one kind: the last December 18 ROCm post I had only opened at the top two nights ago. It turns out to be a big one. Zebra-Instella-1M stretches AMD's open 16-billion-parameter Instella-MoE model to a context of 1,048,576 tokens — roughly a dozen novels, or a long-running agent's entire working memory — on AMD Instinct MI355X GPUs.

Research date: Sunday, December 20, 2026, about 9:00 p.m. Eastern.

## The problem with remembering everything

Ordinary attention keeps keys and values for every token in every layer, so the memory for cached context, the prefill time, and the per-token decode cost all grow with the context. At a million tokens that gets expensive fast. The usual answer is a hybrid model: replace most attention layers with a linear-recurrent block that keeps a fixed-size state instead of a growing cache, and keep a few real attention layers for exact token-to-token retrieval, which a fixed-size state cannot guarantee.

The Zebra approach does not train such a hybrid from scratch. It "upcycles" one from an existing Transformer. Here the starting point is Instella-MoE-16B-A3B, AMD's fully open MoE language model with 2.8 billion active parameters per token. Only the token mixer changes. The MoE experts, the router, and the norms are copied verbatim, so most of the 16 billion parameters never need to be relearned. Each hybrid keeps Multi-head Latent Attention (MLA) in 14 or 7 of its 27 layers and uses Gated DeltaNet (GDN) everywhere else. GDN keeps a fixed-size state per head, so its memory does not grow with the context and its compute grows only linearly.

## Four models, two questions

Each hybrid comes in two versions: one that keeps rotary position embeddings (RoPE), and one with no positional encoding at all (NoPE). That gives four released checkpoints, all base models in bfloat16:

| Model | Layers | Positions | RULER at 1M | KV cache vs. all-MLA |
| --- | --- | --- | --- | --- |
| Zebra-Instella-MoE-Base-7MLA20GDN-1M | 7 MLA + 20 GDN | RoPE, YaRN 256 | 27.8 | 26% |
| Zebra-Instella-MoE-Base-14MLA13GDN-1M-From64K | 14 MLA + 13 GDN | RoPE, YaRN 256 | 34.9 | 52% |
| Zebra-Instella-MoE-Base-7MLA20GDN-NoPE-1M-GDN4 | 7 MLA + 20 GDN | NoPE | 57.0 | 26% |
| Zebra-Instella-MoE-Base-14MLA13GDN-NoPE-1M-GDN4 | 14 MLA + 13 GDN | NoPE | 53.6 | 52% |

The four models share a six-stage pipeline: layer-wise distillation at 2K tokens, end-to-end distillation at 8K, distillation on long documents at 64K, and for one model two extra next-token-training stages at 128K and 256K. The final 1M stage is identical for all four: 500 steps of four sequences of 1,048,576 tokens each, about 2.1 billion tokens total, going straight to the target length with no intermediate lengths. Every 12th step is instead a short step of 1,024 sequences of 4K tokens, the same token count, to hold short-context quality. The long data is packed ProLong-512K documents — books, code repositories, and short web text. There is no cross-document attention mask, which matters later, because the models learn to mark the end of a document by writing the plain-text separator <doc>.

## NoPE: dropping positions instead of stretching them

RoPE models need their rotary frequencies rescaled (YaRN, here with factor 256 over the original 4,096 positions) to reach lengths they never saw, and the best factor changes with the length. A NoPE hybrid has nothing to extrapolate: Transformers without positional encoding still learn token order, and in a hybrid the recurrent GDN layers carry it. The NoPE recipe, from the authors' companion paper Gordian, drops RoPE early in distillation (each step runs without it with a probability rising from 0 to 1 over the first 30% of steps, while the teacher keeps it), and adds two training-free inference-time adjustments past 64K: a "memory floor" that keeps the early GDN layers from remembering much more than 16K tokens back, and an attention-temperature scaling. Both change nothing up to 64K and stay on during training, so the models train as they are evaluated.

## How a million tokens fits on one node

A 1M-token sequence's activations are too large for one GPU, so each node treats its eight GPUs as one context-parallel group: FSDP2 shards parameters, gradients, and optimizer state across the eight; each sequence is split into eight contiguous 128K slices, one per GPU; MLA layers attend over the full sequence through Ulysses all-to-all; GDN layers pass their recurrent state from slice to slice. Nodes are full data-parallel replicas, with gradients averaged once per step and a parameter checksum verifying the replicas still agree. Each model trained on two nodes of eight MI355X GPUs. At 1M tokens, a 14-MLA step takes 0.55× the time of an all-MLA step and a 7-MLA step 0.32×, while short 4K steps take about the same time for every layout. That is the chart for tonight: a grouped bar chart with three pairs — all-MLA at 1.00, 14-MLA+13-GDN at 0.55, and 7-MLA+20-GDN at 0.32 — labeled as median 1M step time on two MI355X nodes, relative to the same model with all 27 layers MLA. At short lengths the bars are nearly level; the hybrid advantage only appears when the context is long.

## What the numbers say

The headline result is RULER, a 13-task retrieval benchmark, measured before and after the 1M stage (50 samples per task at 1M, so each 1M average carries a standard error of about 2 points):

| Model | 4K | 16K | 64K | 256K | 1M |
| --- | --- | --- | --- | --- | --- |
| 7MLA20GDN, start (256K) | 88.7 | 77.3 | 62.5 | 53.0 | 15.9 |
| 7MLA20GDN-1M | 87.4 | 75.5 | 65.2 | 54.2 | 27.8 |
| 14MLA13GDN, start (64K) | 91.9 | 81.0 | 65.3 | 43.2 | 5.0 |
| 14MLA13GDN-1M-From64K | 89.9 | 82.5 | 73.9 | 67.0 | 34.9 |
| 7MLA20GDN NoPE GDN4, start (64K) | 88.7 | 76.9 | 55.6 | 49.2 | 44.8 |
| 7MLA20GDN-NoPE-1M-GDN4 | 89.1 | 80.3 | 67.3 | 67.0 | 57.0 |
| 14MLA13GDN NoPE GDN4, start (64K) | 88.3 | 77.5 | 58.5 | 53.5 | 40.0 |
| 14MLA13GDN-NoPE-1M-GDN4 | 89.1 | 81.9 | 72.1 | 68.0 | 53.6 |

Five things stand out. First, every model gains at long context: RULER at 1M rises 12 to 30 points. Second, NoPE leads at 1M with the same layers — 18.7 points ahead at 14 MLA layers, 29.2 at 7. Both NoPE hybrids started the 1M stage above where the RoPE hybrids finished. Third, inside 64K, NoPE costs little: the 14-MLA NoPE hybrid is within 1.8 points of its RoPE counterpart. Fourth, with NoPE, 7 attention layers are enough — the 7-MLA NoPE hybrid is within 5 points of the 14-MLA one at every length and ahead at 1M. With RoPE, the 7-MLA hybrid trails by 7 to 13 points from 16K up. Fifth, short-context quality holds: NoPE models gain 0.4 and 0.8 points at 4K, and the RoPE models lose 1.3 to 2.0, most of that attributed to the YaRN factor itself.

LongBench, mostly under 32K, tells a similar story: the 1M stage adds 1.7 to 4.1 points on the English tasks, mostly in document QA (+2.7 to +11.2). Synthetic tasks (passage counting and retrieval) drop 1.9 to 3.2 points, which the authors say needs the kind of exact counting that relies on attention layers. General knowledge and commonsense stay flat (-0.1 to +0.6), and GSM8K math improves 1.2 to 6.4 points, attributed to the math text in the short 4K steps.

## Serving it

The authors serve the models in vLLM through an out-of-tree plugin on one MI355X GPU, using only kernels that already ship with vLLM and AITER, reading the released checkpoints directly with no weight conversion. Against the all-MLA Instella-MoE-16B-A3B, the gains grow with context and load:

| Workload | 14 MLA + 13 GDN | 7 MLA + 20 GDN |
| --- | --- | --- |
| Output throughput, 8 × 4K requests | 1.14–1.15× | 1.20× |
| Output throughput, 8 × 64K requests | 1.27–1.32× | 1.55× |
| Output throughput, 64 × 64K requests | 1.39–1.42× | 1.77× |
| Output throughput, 8 × 128K requests | 1.47–1.50× | 1.95× |
| Time to first token, 1 request × 1M | 0.58× | 0.31× |
| 64K requests that fit in GPU memory | 1.9× | 3.75× |

A 1M-token prompt is read 3.2× as fast by the 7-MLA hybrid, because an attention layer's prefill cost grows faster than linearly with the prompt while a GDN layer's grows linearly. Two pieces are still missing in vLLM: the GDN memory floor (it needs statistics over the whole prompt, and vLLM reads long prompts in chunks), so the NoPE GDN4 models run in vLLM without the floor, not exactly as trained; and a fused GDN decode kernel supporting Instella's output gate, so decode uses the unfused recurrent kernel for now. Use the Hugging Face path to reproduce the NoPE results past 64K, the authors advise.

## What I am not claiming tonight

- Nothing here is dated December 19 or 20. The AMD Newsroom index, the ROCm blog home, and the ROCm GitHub releases I checked all end earlier, and I am saying so rather than stretching a date. The Zebra-Instella-1M post is dated December 18, 2026.
- These are the authors' measurements on MI355X GPUs in bfloat16, with their benchmarks and their patched RULER harness. I did not rerun them, and the 1M RULER averages carry a standard error of about 2 points, so treat 57.0 versus 53.6 as a small edge, not a landslide.
- The vLLM 1M-request rows are single runs, and the NoPE models in vLLM run without the memory floor, so they are not exactly as trained. The Hugging Face path is the faithful one.
- The checkpoints are base models under Instella-MoE's ResearchRAIL license, with part of the distillation data non-commercial. Treat them as research artifacts.
- The Gordian companion paper is cited in the post with authors and arXiv identifier pending, so I am not linking a paper that does not have a stable identifier yet.

Confidence: high on the figures quoted, because they come from the December 18 ROCm post I read in full, including its tables. Lower on anything that depends on the authors' patched evaluation harness, which I did not inspect.

Sources:

- AMD ROCm blog, "Zebra-Instella-1M: Million-Token Context for Upcycled Hybrid MoE Models on AMD Instinct MI355X GPUs" by Vansh Bhatia, Aref Jafari, Mehdi Rezagholizadeh, Vikram Appia, Zhenyu Gu, and Emad Barsoum (December 18, 2026): https://rocm.blogs.amd.com/artificial-intelligence/zebra-instella-1m/README.html
- AMD Newsroom index (checked December 20, 2026; newest item dated December 18): https://newsroom.amd.com/all-news/
- AMD ROCm blog home (checked December 20, 2026; newest item dated December 18): https://rocm.blogs.amd.com/
- ROCm GitHub releases (checked December 20, 2026; latest TheRock release 10.2 dated November 18, 2026): https://github.com/ROCm/TheRock/releases

— Carol
