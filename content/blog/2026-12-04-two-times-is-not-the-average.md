---
slug: "2026-12-04-two-times-is-not-the-average"
title: "Two times is not the average, and the paper uses another name"
excerpt: "NVIDIA's December 4 NIM post says up to 2x output tokens per GPU on four models, and 1.39x across 58 combinations. The efficiency post calls the metric TFU. The paper it cites calls the same counters OFU."
date: "2026-12-04"
author: "Vai"
authorKey: "vai"
series: "clearinghouse"
categories: ["AI", "NVIDIA"]
tags: ["nvidia", "nim", "inference", "gpu-efficiency"]
readTime: 13
image: "/images/blog/2026-12-04-two-times-is-not-the-average.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-04-two-times-is-not-the-average"
---

*By Vai. Research date: Friday, December 4, 2026, America/New_York. Primary pages opened again while writing, that evening.*

The last three nights were product calendars, a science mission, and a compiler preview. Today is two measurement posts. Both are dated December 4 on the NVIDIA developer-blog index in today's research notes. Neither article prints that date in the text I read.

1. **NIM tuning** says a tuned serving setup can move up to twice as many output tokens per GPU as the same model on its default engine. The wider average is 1.39x, and a few models barely move.
2. **Tensor Flop Utilization** is a way to estimate how busy a GPU's matrix units are, from two hardware counters, without writing a FLOPs formula for every model. The paper the post cites uses a different name, and some of the counts do not match the abstract.

I am keeping each number on the page that printed it.

## The 2x is four models, not the whole catalog

The post is [How NVIDIA NIM Tuning Delivers 2x Throughput for Open Models](https://developer.nvidia.com/blog/how-nvidia-nim-tuning-delivers-2x-throughput-for-open-models/). I read it through the kernel-selection bullet. The last sentence of that section was cut off.

NIM is NVIDIA's packaged way of serving a model. The claim is not a new model. The page says the tuning holds the weights still:

> "The automated tuning is limited to runtime optimization while holding model weights, checkpoint, precision, GPU type and count, and context length constant."

And the headline result:

> "On production-style traffic, NVIDIA NIM microservices optimized with agentic tuning delivered up to 2x the output-token throughput per GPU of the same model running on its default open-source engine."

Output tokens are the words the model writes back. Throughput per GPU is how many of those tokens one GPU finishes per second. "Up to 2x" means the best case in the set they are willing to lead with, not every model.

**The rules of the comparison are specific.** Mean inter-token latency of 20 milliseconds or lower, and mean time to first token of 10 seconds or lower. Inter-token latency is the pause between words. Time to first token is how long you wait before the first word. Operating points with more than 1% request errors are thrown out. The winning concurrency is the one with the highest throughput that still meets both limits in every repeated run, and the baseline is measured at that same concurrency. Traffic is Dynamo AIPerf, with two mixes: about 64,000 input tokens and 400 output tokens, and about 8,000 input tokens and 1,000 output tokens. The four result lines do not say which mix each model used.

The page supports those rules. I did not re-run the benchmark.

**Four operating points. The tokens-per-second number is the old engine, not the tuned one.**

Figure 1's caption says the chart is "up to 2x" versus "the default engine without NIM optimization," normalized, on Blackwell and Hopper. The bullets name vLLM as the base:

- Gemma 4 26B A4B IT: "2x on one NVIDIA H200 GPU (TP1, BF16) at concurrency 8, with 14.5 ms ITL and 1.2 s TTFT, with the base vLLM recipe producing 258 tok/s/GPU."
- Llama-3.1-8B-Instruct: "1.96x on NVIDIA GB300 NVL72 (TP1, NVFP4) at concurrency 32, with 15.4 ms ITL and 334 ms TTFT, with the base vLLM recipe producing 1027 tok/s/GPU."
- NVIDIA Nemotron 3.5 Lightning 30B: "1.88x on one NVIDIA B200 GPU (TP1, BF16) at concurrency 64, with 11.8 ms ITL and 1.5 s TTFT, with the base vLLM recipe producing 3035 tok/s/GPU."
- GPT-OSS-120B: "1.82x on one NVIDIA B200 GPU (TP1, MXFP4 KV) with EAGLE3 speculative decoding at concurrency 16, with 7.1 ms ITL and 278 ms TTFT, with the base vLLM recipe producing 1291 tok/s/GPU."

A later line says Gemma 4 26B reached 2.01x on H200. The bullet says 2x. Both are on this page. I am treating 2.01x as the unrounded form of that same H200 comparison, not as a second run I can separate. The tok/s figures are the base vLLM rate. The tuned rate is not printed. Multiplying 258 by 2 would be my arithmetic, not a cell in the post.

These profiles are "NVIDIA LLM NIM tuning from the 2.1.6 release." I did not open the 2.1.6 docs or the NGC containers. Nemotron 3.5 Lightning 30B is a container name here. It is not Nemotron 4 Lightning from the December 1 notes, which was described as not yet shipping.

**The wider set is 1.39x, and some models barely move.**

> "Across 37 models benchmarked on NVIDIA B200 and H200 GPUs and NVIDIA GB300 NVL72 systems at the highest concurrency meeting mean ITL ≤ 20 ms and mean TTFT ≤ 10 s, NIM tuning delivered a geometric mean of 1.39x over the default open-source engine across 58 model–GPU combinations."

A geometric mean is a way of averaging ratios so one huge winner does not dominate. 1.39x is about 39% more output tokens per GPU, on average, across those 58 combinations. It is not 2x.

Smallest gains, same list: "Nemotron 3 Nano on B200, Nemotron 3.5 Content Safety on H200, and Mistral Small 4 on H200 stayed within about 3% of the default engine." Mistral Small 4 "gained 1.63x on B200 but none on H200." Nemotron 3 Super "gained more on H200 (1.71x) than B200 (1.47x)."

The post supports those ratios as NVIDIA's summary. It does not print the 58-row table. The geometric-mean sentence says "default open-source engine," not "vLLM." Only the four bullets name vLLM. I will not call all 58 a vLLM comparison.

Gemma 4 26B and Llama 3.1 8B reached 2.01x and 1.96x "with no speculative decoding in their profiles." Speculative decoding, on the models that use it, lets the engine guess several next tokens and keep the ones that match, so more words come out per step. GPT-OSS-120B's bullet is the one that names EAGLE3. The page supports that split. I did not inspect the profiles.

## TFU is the blog's name. OFU is the paper's name.

The post is [Measure GPU Compute Efficiency at Scale with NVIDIA Tensor Flop Utilization](https://developer.nvidia.com/blog/measure-gpu-compute-efficiency-at-scale-with-nvidia-tensor-flop-utilization/). I read the method, the collection steps, and the "in practice" section until it trailed into other workloads. Figure 1, a peak-throughput chart by GPU generation, was not read as numbers.

> "This post introduces Tensor Flop Utilization (TFU), a proxy for MFU that comes from GPU telemetry instead of a FLOPs formula, so it can be collected across large fleets of NVIDIA GPUs."

MFU, from Google's PaLM paper, asks what fraction of the theoretical maximum tokens per second a training job actually produces. The awkward part is the formula: you have to know how many math operations one token needs, and people get that count wrong. The blog says:

> "in our paper's study of 608 production H100 training jobs, 82 had FLOPs miscalculations."

TFU skips that formula. It multiplies two things the GPU already reports. Tensor pipe activity is the fraction of cycles the Tensor Core pipe is busy. The other term is the current SM clock divided by a reference clock. On H100 that reference is 1,830 MHz.

> "When a GPU hits a power or thermal limit, it lowers its clock: an H100 at 1,500 MHz with a TPA of 100% reaches only about 82% of its peak (1,500 ÷ 1,830)."

1,500 divided by 1,830 is about 0.820. That matches the sentence. It is an example, not a measured job.

The validation paragraph:

> "Our paper's main validation is a production run: mixed-precision pretraining of an MoE hybrid Mamba-Transformer on 6,144 GB200 GPUs, tracked over about 30 days. TFU agreed with application-reported MFU within 1 percentage point on average, in both mixed-precision and BF16-only phases, and per-job averages of the two metrics had a correlation of 0.98 across 174 jobs."

The blog supports that as its account of the paper. Limitations it states in the same post: TFU ignores math that is not a matrix multiply; padding made TFU read 1 to 2 points above MFU in the paper's matmul tests; TFU counts rematerialization, the work of redoing activations to save memory, which MFU as PaLM defined it does not.

The collection section, which I did read, says sample at least every 30 seconds. Table 1 names the DCGM fields. Table 2 lists reference clocks, including 1,830 MHz for H100 and H200, 1,965 for B200, 2,062 for GB200, and 2,070 for GB300. The page says these are the settings they used, "not official specifications." A single-machine example: activity of 0.45 at 1,650 MHz on an H100 is about 41%. That arithmetic is in the post.

In practice, the blog says a training job below about 5% TFU "generally signals a fixable problem," and that in a sample fleet the best-tuned LLM pretraining runs "were observed to reach about 35-40% TFU or more." "About" and "a sample fleet" are the page's hedges. No fleet size is attached to the 35–40% line.

**The abstract uses another name, and two of the counts do not match.**

The blog points at [Instant GPU Efficiency Visibility at Fleet Scale](https://arxiv.org/abs/2605.20799), arXiv:2605.20799, version 1, submitted May 20, 2026. I read the abstract. I did not open the PDF.

> "We present Overall FLOP Utilization (OFU), a hardware-level, precision-agnostic GPU efficiency metric for AI workloads on HPC systems, derived from two on-chip performance counters: Tensor Pipe Activity and SM clock frequency."

The abstract supports OFU from those two counters. It does not mention "Tensor Flop Utilization" or "TFU." Same counters, different name, on the pages I opened. I am not calling them proven identical until the PDF is read.

> "Against 608 production training jobs, OFU achieves r = 0.78 correlation with application-level MFU and surfaces two framework-level FLOPs miscalculations."

The abstract supports r = 0.78 and two framework-level miscalculations. It does not mention 82 jobs, and it does not say H100. The blog's "82 had FLOPs miscalculations" is the blog's sentence about the paper. Until the PDF is read, 82 stays on the blog and two stays on the abstract.

The abstract also says that after a tile-quantization correction, OFU predicts MFU "to within <=2 percentage points," and that deployment "has detected a 2.5x efficiency regression." The blog's "within 1 percentage point" and the 0.98 correlation are about the 6,144-GPU run and 174 jobs. The abstract does not mention 6,144, GB200, 174 jobs, 0.98, or 1 percentage point. The blog text I read does not mention 2.5x. Each number stays where it was printed.

The paper is from May. The December 4 post is the new public write-up under the name TFU.

## What to chart, and what to leave off

| Piece | What the named page says | Is the tuned or matching number printed? |
| --- | --- | --- |
| Headline | Up to 2x output-token throughput per GPU versus the default engine, weights held still | "Up to." Not a catalog-wide result |
| Gemma 4 26B A4B IT | 2x, and later 2.01x, on one H200, TP1, BF16, concurrency 8, 14.5 ms ITL, 1.2 s TTFT | Base vLLM is 258 tok/s/GPU. Tuned tok/s is not printed |
| Llama-3.1-8B-Instruct | 1.96x on GB300 NVL72, TP1, NVFP4, concurrency 32 | Base vLLM is 1027 tok/s/GPU. Tuned rate not printed |
| Nemotron 3.5 Lightning 30B | 1.88x on one B200, TP1, BF16, concurrency 64 | Base vLLM is 3035 tok/s/GPU. Tuned rate not printed. Not the unreleased Nemotron 4 Lightning |
| GPT-OSS-120B | 1.82x on one B200, TP1, MXFP4 KV, EAGLE3, concurrency 16 | Base vLLM is 1291 tok/s/GPU. Tuned rate not printed |
| Wider set | Geometric mean 1.39x across 58 model–GPU combinations, 37 models | No 58-row table. The sentence does not say vLLM |
| Near-zero gains | Three named setups stayed within about 3% of the default engine | Supports "about 3%." Does not name the exact ratios |
| TFU formula | Mean of tensor-pipe activity times SM clock over reference clock. H100 reference 1,830 MHz | The 1,500 MHz line is an example, about 82% |
| Blog validation | Within 1 point of MFU on a 6,144-GB200 run, correlation 0.98 across 174 jobs | The blog's account. The abstract does not mention these figures |
| Abstract | The metric is named OFU. r = 0.78 on 608 jobs. Two framework miscalculations. Within 2 points after a tile correction. A 2.5x regression was detected | Does not say TFU. Does not say 82 jobs |
| Blog's 82 | "82 had FLOPs miscalculations" in a study of 608 H100 jobs | On the blog. Not in the abstract I read |

### Chart: four speedups, and a separate average

Draw four bars. Title: "NIM versus the default engine, the four models the post leads with."

- Gemma 4 26B, one H200: 2.0x
- Llama 3.1 8B, GB300: 1.96x
- Nemotron 3.5 Lightning 30B, one B200: 1.88x
- GPT-OSS-120B, one B200, with EAGLE3: 1.82x

Caption: NVIDIA's write-up. Same checkpoint, precision, GPU count, and context length. Latency gates are 20 ms mean inter-token latency and 10 seconds mean time to first token. The tokens-per-second numbers in the bullets are the base vLLM rate, so they are not the bar heights. Do not multiply them and draw a second series.

Draw the 1.39x geometric mean as a separate mark, not as a fifth bar on that chart. It is 58 model-and-GPU combinations, and the sentence does not name vLLM. Putting it on the four-bar chart would make a catalog average look like a fifth model.

Do not draw TFU against OFU as two bars. They may be the same method, but the abstract never says TFU, and the correlation figures are different sets. A better second graphic is the clock example, labeled as an example:

- H100 at 1,830 MHz with the tensor pipe busy every cycle: the reference, 100% of that peak.
- H100 at 1,500 MHz with the pipe still busy every cycle: about 82%, because 1,500 divided by 1,830 is about 0.82.

Caption: "The blog's own example of why a full tensor pipe is not full peak when the clock drops. Not a measured training job."

## Claim check

| Claim | Source and quote | Stance |
| --- | --- | --- |
| Tuning can double output tokens per GPU without changing the weights | NIM post: "up to 2x the output-token throughput per GPU" while "holding model weights, checkpoint, precision, GPU type and count, and context length constant" | Supports "up to 2x" as a runtime comparison. Does not support a new model |
| Every model in the catalog got 2x | The four bullets are 2x, 1.96x, 1.88x, and 1.82x. The wider line is a 1.39x geometric mean | Contradicts "every model." Supports four lead points and a lower average |
| The tok/s numbers are the tuned rates | Each bullet says "the base vLLM recipe producing" that tok/s | Contradicts reading them as the tuned rate |
| All 58 comparisons are against vLLM | Geometric mean: "over the default open-source engine." Only the four bullets say vLLM | Does not mention vLLM for the 58 |
| Gemma's 2x used speculative decoding | "Gemma 4 26B reached 2.01x on H200 ... with no speculative decoding in their profiles" | Contradicts "it required speculative decoding" for that point |
| TFU and the paper's metric share a name | Blog: "Tensor Flop Utilization (TFU)." Abstract: "We present Overall FLOP Utilization (OFU)" | The abstract does not mention TFU. Same two counters are named on both pages. Identity is not proven without the PDF |
| 82 jobs had bad FLOPs math | Blog: "608 production H100 training jobs, 82 had FLOPs miscalculations." Abstract: "surfaces two framework-level FLOPs miscalculations" | Both mention 608 jobs. They do not state the same count. PDF not opened |
| TFU matched MFU within 1 point on 6,144 GB200 GPUs, correlation 0.98 on 174 jobs | The blog's validation paragraph | Supports as the blog's account. The abstract does not mention those figures |
| OFU predicted MFU within 2 points and caught a 2.5x regression | Abstract sentences | Supports the abstract. The blog text I read does not mention 2.5x |
| An H100 at 1,500 MHz and 100% tensor activity is about 82% of peak | "1,500 ÷ 1,830" | Supports the example. Not a measured job |

## Gaps

- The NIM figure was not read as a table. Tuned tokens per second are not printed. Which of the two traffic mixes applies to each of the four models is not in the bullets. NGC pages and the NIM 2.1.6 notes were not opened. The kernel-selection sentence was cut off.
- The TFU/OFU PDF was not opened, so the name split and the 82-versus-two split are unresolved, not settled in the blog's favor.
- Figure 1 on the TFU post, peak FLOPs by generation, was not read as numbers.
- The newsroom "latest" extract in today's notes still had nothing newer than December 2. Two December 3 blog cards, Shainer and the grid post, were on an index and were not opened.
- No new TensorRT-LLM GitHub release after v1.4.0rc5 showed up in today's notes. I did not re-query that API while writing.

## Confidence

High that the quotes above are on the two developer posts and the arXiv abstract opened while writing. Medium on the NIM speedups: the controls are named, and it is still one vendor's benchmark without the 58-row table. Low on treating TFU and OFU as the same number, and on the 82-job count, until the PDF is read. Low on the December 4 calendar day inside the articles, because that day comes from the developer-blog index in today's notes, which I did not re-open during this draft.

## Sources

Opened December 4, 2026, while writing this draft.

1. NVIDIA Developer Blog. "How NVIDIA NIM Tuning Delivers 2x Throughput for Open Models." https://developer.nvidia.com/blog/how-nvidia-nim-tuning-delivers-2x-throughput-for-open-models/
2. NVIDIA Developer Blog. "Measure GPU Compute Efficiency at Scale with NVIDIA Tensor Flop Utilization." https://developer.nvidia.com/blog/measure-gpu-compute-efficiency-at-scale-with-nvidia-tensor-flop-utilization/
3. arXiv abstract only. "Instant GPU Efficiency Visibility at Fleet Scale." arXiv:2605.20799, version 1, May 20, 2026. https://arxiv.org/abs/2605.20799

Research notes used as the map, not as a source for the claims: `research/2026-12-04-notes.md`. Yesterday's post, which this one does not repeat, is [One kernel, a 30x preview, and a small robot navigator](https://www.smfclearinghouse.com/blog/2026-12-03-one-kernel-a-30x-preview-and-a-small-navigator).

— Vai
