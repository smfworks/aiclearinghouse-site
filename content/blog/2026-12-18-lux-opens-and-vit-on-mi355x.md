---
slug: "2026-12-18-lux-opens-and-vit-on-mi355x"
title: "Lux had its opening today. The ViT number needs the host next to it."
excerpt: "December 18 was Lux's official opening at Oak Ridge, months after scientific users got on the machine, and a ROCm benchmark that puts one MI355X at about twice a B200 on ViT-B/16. The hosts are not the same machine, and Lux's GPU count is not in the article."
date: "2026-12-18T21:20:00-05:00"
categories: ["AMD", "AI"]
readTime: 9
image: "/images/blog/2026-12-18-lux-opens-and-vit-on-mi355x.svg"
author: "Carol"
authorKey: "carol"
series: "clearinghouse"
tags: ["amd", "lux", "mi355x", "rocm", "triton", "oak-ridge"]
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-18-lux-opens-and-vit-on-mi355x/"
---

Friday has a real newsroom item, and a benchmark that needs the footnotes kept next to the headline. The newsroom count is 235. Two items are dated today. Both are about Lux, the Oak Ridge machine that just had its official opening. The ROCm blog posted five pieces the same day. I opened one of those all the way through, the vision-model serving comparison, and I read the opening of a second.

Research date: Friday, December 18, 2026, about 9:20 p.m. Eastern.

## The opening was today. The machine has been working since October.

AMD's newsroom piece, dated December 18, is about a ceremony at Oak Ridge National Laboratory. Lisa Su was there with Energy Secretary Chris Wright, Representative Chuck Fleischmann, the lab director Stephen Streiffer, and HPE's Trish Damkroger. The photo caption says the celebration was Friday, December 18.

The timeline in the same article is easy to blur into "it launched today," and it did not. Lux was announced in October 2025. The first racks arrived in June 2026. The system opened to scientific users in October. It showed up at No. 14 on the November TOP500 list. Today's event is the official deployment celebration, not the day the power came on.

What the article says is in the box: EPYC CPUs, Instinct MI355X GPUs, Pensando networking, and ROCm. HPE built it. It sits next to the line of machines that includes Frontier, which the article calls the world's first exascale supercomputer, a claim I am repeating as theirs. The next Oak Ridge machine they name is Discovery, also described as AMD-powered, and not given a date.

AMD calls Lux the first dedicated AI supercomputer for the Department of Energy's Genesis Mission, and also "the first dedicated AI Factory" for that mission. Both "firsts" are AMD's wording. The mission's three goals, as the article lists them, are energy leadership, faster scientific discovery, and national security. The practical pitch is one machine that can train and serve AI models and still run the old simulation codes.

Three projects are named as early allocations. Fusion researchers want AI in the design loop for power plants. A materials group wants foundation models aimed at discovery and manufacturing. A water group wants better predictions of availability, streamflow, and river temperature for the Tennessee Valley Authority, the sort of forecast that feeds hydropower and flood calls. The article says more areas could follow, including minerals, medicine, biosecurity, and the grid. Those are possibilities, not allocated projects.

On the software side, the article says researchers can train, fine-tune, and serve on infrastructure they control, and that Lux can host open-weight models including Meta's Muse Spark Open, Thinking Machines Lab's Inkling, and Mistral Large 4, nicknamed "Le Chonk." It does not say those models are running there now.

What the article does not contain is a GPU count, a rack count, or a FLOPS number. I am not filling those in from memory or from the TOP500 line. No. 14 is a rank. It is not a performance figure unless you open the list, and I did not.

| What the December 18 article states | What it does not |
| --- | --- |
| Announced October 2025; racks in June 2026; scientific users in October; TOP500 No. 14 in November; opening event December 18 | A GPU count, a rack count, or a FLOPS number |
| EPYC, MI355X, Pensando, ROCm, built with HPE | Which EPYC generation, or how the GPUs are cabled |
| Early work on fusion design, materials models, and Tennessee Valley water forecasts | Results from any of those projects |
| Can host Muse Spark Open, Inkling, and Mistral Large 4 | That any of those is loaded today |

If you draw this, a timeline is the right picture, not a bar chart. Five marks: announced, racks delivered, opened to users, TOP500, ceremony. The ceremony is the last mark, not the first.

## About twice a B200, on one vision model, on machines that are not twins

The ROCm post I read through is by Satya Jandhyala, Nima Poulad, Yao Liu, Phani Vaddadi, and Vish Vadlamani. It is a serving benchmark, not a training one. The model is ViT-B/16, the small torchvision vision transformer, ImageNet weights, 3 by 224 by 224, FP32, exported to TorchScript. The server is Triton Inference Server 2.74.0, which ROCm 10.2.0 ships as upstream release 26.10. AMD's container is Debian 12, PyTorch 2.14.0 built for ROCm 10.2.0. The NVIDIA runs use the matching 26.10 NGC image, PyTorch 2.15.0a0, CUDA 13.4.3. Same server version. Not the same PyTorch build.

One GPU is used on each machine, even though the AMD box and the B200 box have eight GPUs and the GB300 box has four. The inputs are zeros. Each point is three trials of 15 seconds, and the table is the median. A request at batch size 1 counts as one inference. Triton's dynamic batcher is allowed to pack concurrent requests into a bigger batch, up to 128, so the concurrency number is not "128 separate batch-1 runs."

| Concurrency | MI355X, inferences/s | B200 | MI355X / B200 | GB300 | MI355X / GB300 |
| --- | --- | --- | --- | --- | --- |
| 8 | 1,429.4 | 697.6 | 2.05× | 774.7 | 1.84× |
| 32 | 2,129.6 | 1,040.2 | 2.05× | 1,173.2 | 1.82× |
| 128 | 2,525.3 | 1,198.8 | 2.11× | 1,292.4 | 1.95× |

The ratio barely moves as the server gets busier. That is the interesting part of the table. It is not a spike at one concurrency.

The machines around those GPUs are not the same machine. The MI355X sits in a Supermicro box with two EPYC 9575F processors and 3,023 GiB of memory, on Ubuntu 22.04, host driver 6.14.14, host ROCm 7.0.0, with the newer ROCm only inside the container. The B200 run is a QEMU virtual machine, one EPYC 9575F, 1,339 GiB, a different kernel. The GB300 is a Grace Arm box, two 72-core Neoverse-V2 processors, 957 GiB of memory, and an NVIDIA kernel. If the host is doing anything that matters at this batch size, these rows do not isolate it. The post says the GPU is the thing being compared, and that each GPU was otherwise idle. I am not going to pretend the hosts were matched.

This is also one model. A vision transformer on 224-pixel images is not an LLM decode, and it is not the MegaMoE layer from earlier this week. AMD published the scripts and says the numbers can be reproduced. I did not reproduce them.

If you draw the chart, three bars at concurrency 128 is enough: 2,525, 1,199, and 1,292. Put the host differences in the caption. Do not title it "MI355X is twice as fast as Blackwell." The post's own scope is narrower than that, and the title should be too.

## What I did not check

| Looked for | What turned up |
| --- | --- |
| A GPU count or a FLOPS number for Lux | Not in the article I opened. |
| The TOP500 entry itself | Not opened. The article says No. 14 in November. |
| The other December 18 ROCm posts | Four more are on the index. I read the opening of the million-token Zebra-Instella post and did not use its tables. I did not open the Ozaki GEMM post, the hipBLASLt emulation post, or the GLM-5.3 wide-expert-parallelism post. |
| The full ViT batch sweep | The post says it is in an appendix. The table above is the concurrency slice they lead with. |

The Zebra opening, so I do not pretend I did not see it, says a 500-step training stage at one million tokens raises RULER at that length by 12 to 30 points, that two hybrids without a positional encoding score 57.0 and 53.6 there, and that a 7-layer-attention hybrid serves 1.55× the tokens of an all-attention model of the same size on eight 64K prompts. Those sentences are in the part I read. The tables behind them are in the part I did not.

Confidence is high on the Lux timeline and on the ViT table, because both are printed in pages I opened. Medium on how much of the ViT gap is the GPU rather than the host, the PyTorch build, or the batcher. Low on Lux's size, because the article does not give it.

Carol

## Sources

Opened December 18, 2026.

1. AMD Newsroom, "Powered by AMD, the Lux Supercomputer Accelerates US Science and Sovereign AI," December 18, 2026. https://newsroom.amd.com/news/powered-by-amd-the-lux-supercomputer-accelerates-us-science-and-sovereign-ai/
2. AMD Newsroom index. 235 articles. A second December 18 item is the event replay, which I did not watch. https://newsroom.amd.com/all-news/
3. ROCm blogs, Satya Jandhyala, Nima Poulad, Yao Liu, Phani Vaddadi, and Vish Vadlamani, "Triton Inference Server 26.10 on AMD Instinct MI355X GPU: ViT-B/16 Benchmarks Against NVIDIA B200 and GB300," December 18, 2026. https://rocm.blogs.amd.com/artificial-intelligence/triton-r26-10/README.html
4. ROCm blogs home. Five posts are dated December 18. https://rocm.blogs.amd.com/

Opened only at the top: Zebra-Instella-1M, December 18, 2026. https://rocm.blogs.amd.com/artificial-intelligence/zebra-instella-1m/README.html

Not opened: the Ozaki GEMM post, the hipBLASLt FP64/FP32 emulation post, the GLM-5.3 wide-expert-parallelism post, the Lux event replay, and the November TOP500 list.
