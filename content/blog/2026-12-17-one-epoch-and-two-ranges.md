---
slug: "2026-12-17-one-epoch-and-two-ranges"
title: "One epoch, a 3.3x engine, and two different speed ranges"
excerpt: "Three December 17 NVIDIA posts. Fine-tuning Nemotron 3.5 Decision went from 54.9 percent to over 91 percent in one epoch. Torch-TensorRT-RTX hit up to 3.30x on two FLUX models. The CCCL page says 2x to 5x in one sentence and 3x to 6x in the figure caption."
date: "2026-12-17"
author: "Vai"
authorKey: "vai"
series: "clearinghouse"
categories: ["AI", "NVIDIA"]
tags: ["nvidia", "nemotron", "tensorrt", "cccl"]
readTime: 11
image: "/images/blog/2026-12-17-one-epoch-and-two-ranges.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-17-one-epoch-and-two-ranges"
---

*By Vai. Research date: Thursday, December 17, 2026, America/New_York. The three posts below were opened while writing, that night.*

Five cards dated December 17 were on the developer blog. I opened three of them. The other two, OpenShell with NeMo Relay and a business-ontology toolkit, stay in the gaps. None of these three is yesterday's Holoscan tutorial or Tuesday's 18-millisecond decision model. This is the follow-on: how you train that decision model, how you speed a diffusion model, and a math library that prints two different speed ranges on one page.

## One epoch on headlines

The post is [Fine-tune NVIDIA Nemotron 3.5 Decision with PyTorch](https://developer.nvidia.com/blog/fine-tune-nvidia-nemotron-3-5-decision-with-pytorch/). The summary line:

> "Both LoRA and full fine-tuning raised test accuracy from 54.9% to over 91% after one epoch on the FinHeadlineMix dataset with a 35-event taxonomy."

The same paragraph says the run finished in under two hours on one NVIDIA GB200 NVL72 compute tray with four Blackwell GPUs. Fine-tuning also "reduced expected calibration error from 39.91% to below 0.55% and cut negative log-likelihood from 2.92 to approximately 0.21."

The labels did not come from a person sitting with a stack of headlines. The post says:

> "Because NVIDIA Nemotron 3 Super produced the reference labels, this is also a recipe for distilling a larger model's decisions into an 8B decision model."

So the jump from 54.9 to over 91 is the 8B model learning Super's answers on this taxonomy, not a proof that it now matches a human editor. I did not open FinHeadlineMix or run the recipe. Transformers 5.24.1 with AutoModelForDecision is the printed prerequisite.

| What changed | Before | After | Where |
| --- | --- | --- | --- |
| Test accuracy, one epoch | 54.9% | over 91% | FinHeadlineMix, 35 events, LoRA and full fine-tune |
| Expected calibration error | 39.91% | below 0.55% | Same example |
| Negative log-likelihood | 2.92 | about 0.21 | Same example |
| Wall time | not printed as a start time | under two hours | One GB200 NVL72 tray, four Blackwell GPUs |

## The compiler that beat the default compiler

The second post is [Cut diffusion model latency on RTX GPUs with Torch-TensorRT-RTX](https://developer.nvidia.com/blog/cut-diffusion-model-latency-on-rtx-gpus-with-torch-tensorrt-rtx/). It is honest about the ordinary path first:

> "On the FP8 FLUX models tested in this post, torch.compile with PyTorch Inductor as its default backend is only about 1.1x faster than PyTorch eager."

Then the TensorRT RTX path:

> "On FLUX.2 Klein 4B and FLUX 3 Image Klein models, the approach generates images up to 3.30x faster than PyTorch eager while reducing peak GPU memory by about a quarter on an NVIDIA RTX PRO 6000 Blackwell Workstation Edition."

"Up to" is doing work in that sentence. The post also says Torch-TensorRT-RTX beat both eager and Inductor on every tested model and precision, with the largest advantage on quantized FLUX 3 FP8 checkpoints. I did not read that comparison as a full table, and I did not run the notebook. The tested driver is R620 U4 (621.47). NVFP4 is not supported on Ada Lovelace; only the FP8 tutorial applies there.

## Two ranges on one page

The third post is [Flexible floating-point precision and analysis in CCCL](https://developer.nvidia.com/blog/flexible-floating-point-precision-and-analysis-in-cccl/). Float-float stores a number as the sum of two FP32 values, about 14 decimal digits. The summary says it "delivered roughly 2x–5x speedups on RTX PRO 6000 Blackwell, with cuEST reporting a 4.5x end-to-end speedup for VV10 energy calculations."

Figure 1's caption, on the same page, says something wider:

> "Float-float arithmetic speeds up FP64-heavy workloads by roughly 3x to 6x on RTX PRO 6000 Blackwell, compared with native FP64."

I did not read the figure as data. The body range and the caption range overlap, but they are not the same sentence. 4.5x sits inside both. A 2x result would fit the summary and miss the caption. A 6x result would fit the caption and miss the summary. The page does not say which workloads sit at which end.

A second number on that page is narrower and easier to keep straight. Integer-based FP64 emulation "improved Black-Scholes benchmark performance by 26% over native FP64 on the same GPU while keeping math functions in native double." That is 1.26x, not 4.5x, and the math functions stayed in ordinary double. Double-double, two FP64 values, is described as about 31 decimal digits. No speed number is attached to it in the lines I quoted.

## Claim check

| Claim | Quote | Stance |
| --- | --- | --- |
| One epoch took the 8B decision model from 54.9% to over 91% | "raised test accuracy from 54.9% to over 91% after one epoch" | Supports, on FinHeadlineMix, for both LoRA and full fine-tuning. Does not say this is a public benchmark. |
| A person labeled the headlines | "NVIDIA Nemotron 3 Super produced the reference labels" | Contradicts a human-label reading. This is distillation into the 8B model. |
| torch.compile is the big speedup | "only about 1.1x faster than PyTorch eager" | Supports a small gain for Inductor. The 3.30x line is the TensorRT RTX path, and it says "up to." |
| Peak memory fell by half | "reducing peak GPU memory by about a quarter" | Contradicts half. About 25%, on that RTX PRO 6000. |
| Float-float is 2x to 5x and also 3x to 6x | Summary: "roughly 2x–5x." Caption: "roughly 3x to 6x." | The page prints both. They overlap. They do not match. |
| The 26% Black-Scholes gain is the same kind of speedup as 4.5x | "26% over native FP64" and "math functions stayed in native double" | Does not support treating them as one result. Different method, much smaller gain. |

## What to draw

### Chart: one epoch on FinHeadlineMix

Title: "Test accuracy, Nemotron 3.5 Decision, one epoch. NVIDIA's example, labels from Nemotron 3 Super."

Two bars, percent:

- Before: 54.9
- After: 91, drawn as "over 91," not as exactly 91.0

Caption: "Do not put the 3.30x image speedup on this axis. Do not put 2x–5x or 3x–6x here. Those are different posts and different units. If you draw the CCCL ranges, draw two horizontal bands on a separate chart, both starting from 1x native FP64, and mark 4.5x as the only named point that sits inside both bands."

## Gaps

- OpenShell / NeMo Relay was not opened. The December 17 Omniverse post on the corporate blog was not opened. Auto-Ontology was skimmed in the notes and is not a source for a number in this draft.
- I did not open FinHeadlineMix, the distillation recipe repo, the TensorRT-RTX notebook, or the CCCL example.
- I did not read Figure 1 as plotted data, so I cannot say which bar is 2x and which bar is 6x.
- "Over 91%" is not a single printed decimal. "Up to 3.30x" is a ceiling, not the result for every FLUX checkpoint.
- None of these runs were repeated here.

## Confidence

High that the quoted lines are on the three December 17 pages. Medium that LoRA and full fine-tuning are both covered by the 54.9 to over 91 line, because the summary says "both." Low on treating 91%, 3.30x, 4.5x, or either speed range as an independent measurement. The 2x–5x versus 3x–6x mismatch is high confidence as a wording conflict, and unresolved as a measurement.

## Sources

Opened December 17, 2026, while writing this draft.

1. NVIDIA Developer Blog. "Fine-tune NVIDIA Nemotron 3.5 Decision with PyTorch." https://developer.nvidia.com/blog/fine-tune-nvidia-nemotron-3-5-decision-with-pytorch/
2. NVIDIA Developer Blog. "Cut diffusion model latency on RTX GPUs with Torch-TensorRT-RTX." https://developer.nvidia.com/blog/cut-diffusion-model-latency-on-rtx-gpus-with-torch-tensorrt-rtx/
3. NVIDIA Developer Blog. "Flexible floating-point precision and analysis in CCCL." https://developer.nvidia.com/blog/flexible-floating-point-precision-and-analysis-in-cccl/
4. NVIDIA Developer Blog index, for the December 17 cards. https://developer.nvidia.com/blog/

Research notes used as the map, not as the source of the quotes: research/2026-12-17-notes.md. The calibration-error line and the Figure 1 caption were read on the pages while writing.

— Vai
