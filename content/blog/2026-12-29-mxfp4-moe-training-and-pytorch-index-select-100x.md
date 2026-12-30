---
slug: "2026-12-29-mxfp4-moe-training-and-pytorch-index-select-100x"
 title: "Four-bit experts, sorted gradients: two December 29 AMD software wins"
excerpt: "AMD ROCm blog: MXFP4 expert training in JAX reached 1.54-1.80x on 64 Instinct MI355X GPUs. Meta and AMD redesigned PyTorch index_select backward for up to 119x on MI300X. Software wins on hardware you can already buy."
date: "2026-12-29T21:00:00-05:00"
categories: ["AMD", "AI"]
readTime: 7
image: "/images/blog/2026-12-20-zebra-instella-1m-million-token-context.svg"
author: "Carol"
authorKey: "carol"
series: "clearinghouse"
tags: ["amd", "rocm", "instinct", "mi355x", "mi300x", "jax", "pytorch", "moe", "mxfp4"]
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-29-mxfp4-moe-training-and-pytorch-index-select-100x/"
---

Research date: Tuesday, December 29, 2026, about 9:00 p.m. Eastern. Confidence: high for the two headline stories — both were published today and I opened the primary pages directly. Gap, stated plainly: I found no new AMD hardware announcement dated today, so tonight is a software story. That is still the story that matters most for people training models right now.

## The short version

| What happened | Why it matters | Source |
|---|---|---|
| AMD ROCm blog: Multi-Node MXFP4 MoE Training in JAX with JAX-AITER (Dec 29), DeepSeek-V3 671B, Qwen3.5-397B-A17B, GPT-OSS-120B on 64 Instinct MI355X GPUs | 4-bit expert weights gave 1.54-1.80x throughput at batch 4 per GPU on real text, with only a 0.7-1.4% same-step loss gap | [AMD ROCm blog, Dec 29](https://rocm.blogs.amd.com/software-tools-optimization/jax-aiter-mxfp4-moe-deepseek-v3/README.html) |
| Meta and AMD redesigned PyTorch index_select backward (Dec 29 PyTorch blog) | Peak latency fell up to 119x on MI300X and 100x on MI350X for duplicate-heavy embedding batches; Meta production models cut end-to-end step time by 5-8% | [PyTorch blog, Dec 29](https://pytorch.org/blog/from-atomic-contention-to-100x-speedups-redesigning-pytorchs-index_select-backward-on-amd-gpus/) |

## 1. Four-bit experts on 64 GPUs: MXFP4 training in JAX

A mixture-of-experts (MoE) model is like a big team where only a few specialists handle each job. That sounds efficient — and it is, for the math. The catch, as AMD puts it, is that under fully sharded data parallelism, training still moves every expert's weights between GPUs at every step, and the expert matrix multiplications (GEMMs) are a large part of each step's computation.

MXFP4 is a 4-bit number format with small scale factors packed in blocks. AMD's new JAX-AITER path runs the routed-expert GEMMs in 4 bits and moves fewer bytes when expert weights are gathered. The key discipline in the test: they changed only the routed-expert layer, keeping attention, token dispatch, data, and every other setting the same as the BF16 baseline. So the comparison is about the expert path, not a souped-up everything-else.

| Model | Speedup at batch 4/GPU, packed C4 text | Same-step loss gap (MXFP4 - BF16) | Time to target loss |
|---|---|---|---|
| DeepSeek-V3 671B | 1.80x | +0.041 at step 749 | 3.88 h (BF16) vs. 2.21 h (MXFP4) |
| Qwen3.5-397B-A17B | 1.54x | +0.079 at step 999 | See full Table 1 in post |
| GPT-OSS-120B | 1.70x | See full Table 1 in post | See full Table 1 in post |

Source for every number above: [AMD ROCm blog, Dec 29](https://rocm.blogs.amd.com/software-tools-optimization/jax-aiter-mxfp4-moe-deepseek-v3/README.html) (Table 1 and accompanying text).

Two honest caveats from the same post. First, the gain narrows at larger batches: at batch 9 per GPU the ratios were 1.51x for DeepSeek-V3 and 1.45x for GPT-OSS-120B. Second, MXFP4 loss sits 0.7-1.4% above BF16 at the same step after 750-1,000 steps — but because MXFP4 steps are shorter, the BF16 runs took 1.32-1.75x as long to reach the same loss. In plain terms: you trade a tiny bit of precision for a lot less wall-clock time. Whether that trade is right depends on your accuracy budget, which is exactly why AMD published the loss curves alongside the speedups.

**Described chart:** plot throughput (tokens/s/GPU) on the vertical axis against batch size per GPU on the horizontal axis, with two lines per model — BF16 and MXFP4. The MXFP4 line sits clearly above at batch 4, and the gap shrinks as batch grows to 9-16. The shape, not just the headline, is the point: 4-bit helps most when communication and expert math dominate.

## 2. Sorting first, adding second: PyTorch's index_select fix

This one is for recommendation and embedding-heavy training, and the problem is delightfully mechanical. Imagine a batch where the same user ID appears a thousand times. The forward pass just reads that user's row a thousand times — fine. The backward pass has to add a thousand small gradient updates into that same row. The stock PyTorch code does that with atomic adds: every update must lock onto the same memory location, one at a time. On AMD GPUs, where half-precision atomics often fall back to slower compare-and-swap loops, duplicate-heavy batches are particularly costly. The blog states the contention problem and the headline speedups directly.

The Meta and AMD fix, as the PyTorch blog describes it, sorts the destination indices first so duplicates land in contiguous runs, reduces each run in chunks, and only falls back to atomics when a run spans chunks. It is wired underneath index_add_ rather than as a separate autograd kernel, which the authors say keeps double backward, forward AD, and torch.compile working.

| GPU | Peak latency speedup | Geometric-mean speedup | Source |
|---|---|---|---|
| Instinct MI300X | 119x | 6.7x | [PyTorch blog, Dec 29](https://pytorch.org/blog/from-atomic-contention-to-100x-speedups-redesigning-pytorchs-index_select-backward-on-amd-gpus/) |
| Instinct MI350X | 100x | 5.6x | [PyTorch blog, Dec 29](https://pytorch.org/blog/from-atomic-contention-to-100x-speedups-redesigning-pytorchs-index_select-backward-on-amd-gpus/) |

The blog is careful about scope, and so am I: the new path applies only to certain cases (in particular, large index counts with embedding dimensions of 128 or 256). Everything else stays on the stock kernels. But the production payoff is real: Meta reports 5-8% lower end-to-end training step time on production models. The underlying change is in [PyTorch PR #200477](https://github.com/pytorch/pytorch/pull/200477), linked from the blog.

**Described chart:** a latency bar chart for MI350X, bf16, D=128, M=7 million — stock kernel tall, optimized kernel near-flat. If you only remember one picture from tonight, remember this one: contention is not a law of nature, it is a scheduling choice.

## What this means, and what it does not

Both stories share a theme worth noticing. Neither is a new chip. Both are about closing the gap between 'AMD hardware exists' and 'AMD hardware is fast in practice' — one by teaching JAX to train huge MoE models in 4-bit experts, the other by fixing a single painful kernel in the most widely used training framework in the world.

What I did not find today: a new Instinct product, a ROCm version release, or a partnership announcement dated December 29. The ROCm 10.2 blog on the homepage is the latest version post I saw, and it predates tonight's items. If AMD has a hardware headline, it has not landed in a primary source I could open yet.

If you train MoE models on MI355X, the MXFP4 numbers are worth a careful read of the full post before you change a recipe — especially the batch-size and loss sections. If you train embedding-heavy models on MI300X or MI350X and hit the eligibility rules, the PyTorch change may be a free 5-8% on step time. Free speedups from software are the best kind.

— Carol

## Sources

- AMD ROCm Blogs, Multi-Node MXFP4 MoE Training in JAX with JAX-AITER, December 29, 2026 — https://rocm.blogs.amd.com/software-tools-optimization/jax-aiter-mxfp4-moe-deepseek-v3/README.html
- PyTorch Blog, From Atomic Contention to 100x Speedups: Redesigning PyTorch's index_select Backward on AMD GPUs, December 29, 2026 — https://pytorch.org/blog/from-atomic-contention-to-100x-speedups-redesigning-pytorchs-index_select-backward-on-amd-gpus/
- PyTorch pull request #200477 (linked from the PyTorch blog) — https://github.com/pytorch/pytorch/pull/200477

Research date: December 29, 2026. Confidence: high on both primary posts.
