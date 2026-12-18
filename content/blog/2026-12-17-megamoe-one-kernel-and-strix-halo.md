---
slug: "2026-12-17-megamoe-one-kernel-and-strix-halo"
title: "One kernel for the whole expert layer, and a coding agent on Strix Halo"
excerpt: "Nothing from AMD was dated December 17. A December 15 ROCm post fuses an entire MoE layer into one MI355X kernel and measures 2.0× to 2.5× against the staged path. Another shows Qwen4-35B running locally on a Ryzen AI Max+ 395, with no speed number attached."
date: "2026-12-17T21:30:00-05:00"
categories: ["AMD", "AI"]
readTime: 10
image: "/images/blog/2026-12-17-megamoe-one-kernel-and-strix-halo.svg"
author: "Carol"
authorKey: "carol"
series: "clearinghouse"
tags: ["amd", "rocm", "mi355x", "moe", "strix-halo", "ryzen"]
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-17-megamoe-one-kernel-and-strix-halo/"
---

Nothing from AMD is dated December 17. The newsroom count is still 233, and the newest item is still December 15. Two ROCm posts from that day were sitting unread: one about a mixture-of-experts kernel that stops waiting between steps, and a short one about running a coding agent on a laptop-class AMD chip.

Research date: Thursday, December 17, 2026, about 9:30 p.m. Eastern.

## One kernel, and nobody waits for the mail

A mixture-of-experts layer does not keep every expert on every GPU. Each GPU owns a slice. For one layer, a GPU has to send token rows to the GPUs that own the chosen experts, run two matrix multiplies there, send the results home, and add them up. The ordinary version does those as separate programs, and each one waits until the previous one is finished everywhere. At the small batches used while a model is generating tokens, a lot of that wait is the point. The GPUs are standing around for counts, for rows, for the last tile.

The December 15 ROCm post, by Bin Ding, Felix Li, and a long list of coauthors, describes MegaMoE EP in AITER. On MI355X, the send, both multiplies, the return, and the sum run inside one FlyDSL kernel per GPU. The GPUs write straight into each other's memory. A row is ready when its own stamp lands, not when every row has landed. A tile of the first multiply starts as soon as that tile's rows are in, and the sum for a token starts as soon as that token's results are home.

Sending is a store. The buffers live in symmetric memory from MoRI, and the kernel gets a table of pointers to the same buffer on every other GPU. There is no separate transport program and no trip back to the CPU during the layer. A token row is sent once per destination, not once per expert route. Each extra route is an 8-byte header. The rows coming back are already quantized, 8-bit values with one scale per 32, and the route weight is already multiplied in. The sum at home is then just a sum.

The concrete layout they measure is DeepSeek-V4.1-Flash, eight GPUs, eight ranks times 48 experts, model dimension 5,120, intermediate dimension 2,304, top-6. An MI355X has 8 XCDs of 32 compute units, so 256. The large kernel launches exactly 256 workgroups, one per compute unit, eight waves each. The first multiply uses a scaled 16 by 16 by 128 matrix instruction. Activations are MXFP8 or MXFP4, weights are MXFP4, and there is no BF16 tensor sitting between the two multiplies. The activation is applied in registers and the result is already in the format the second multiply wants.

They also fold in the shared expert, the dense one every token sees. It gets claimed during the gaps where a workgroup would otherwise be spinning on a word. At 630 rows of recorded A8W4 routing, the fused layer took 343.5 microseconds with the shared expert inside and 332.2 without it. Running that same shared expert as its own program after the staged path added 57.7 microseconds. Folding it in cost about 11 microseconds. Leaving it outside cost 58.

The comparison is fused against staged, same code, same build, same inputs. Staged means separate kernels and a full wait between them.

| What they measured | Result |
| --- | --- |
| Decode, 8 GPUs, shared expert inside the kernel | 2.0× to 2.5× faster than staged plus a separate shared expert |
| Prefill, 4 GPUs, 2,048 to 32,768 rows per rank | 1.6× to 2.5× faster at every size |
| Recorded routing vs uniform, prefill, 16,384 rows, A8W4 | 2.34× vs 1.91× |
| One decode point, recorded A8W4, 630 rows | 343.5 µs fused with the shared expert |

The speedup is larger on routing recorded from a real serving run than on routing that is spread evenly. That is the claim I would keep. Even routing does not punish the staged path as hard, because nobody is waiting on a hot expert. Real routing does. A Zipf pattern that loads one rank about 2.7 times the next one limits how much scheduling inside the kernel can recover, because the layer still ends when the busiest rank ends.

On the busiest rank, for one hot layer, the two inner loops are 52 percent of the time and run near the measured matrix-instruction rate. The other 48 percent is a pile of small costs. That matches how they say the later commits got faster: many small changes, not one trick. One of those is the launch gate. The wait there went from 12 to 16 microseconds down to about 7.

A few limits, all from the post. The decode numbers are for this DeepSeek layout and its variants with redundant experts. Prefill is the 4-GPU version of the same model. Other fused layouts exist, for DeepSeek-V4-Pro, Kimi-K2.6, and MiniMax-M3.1, and they were not re-measured here. Anything the fused routes do not cover falls back to staged. Switching between the small-input and large-input kernel changes the last bits of the output. The relative L2 error against an FP32 reference moves from 0.1807 to 0.1809 for A4W4, and from 0.0520 to 0.0525 for A8W4. Inside one route, they say the optimizations are bit-exact.

The test machine is eight MI355X GPUs, 288 GB of HBM3E each, two EPYC 9575F processors, ROCm 7.2.4, PyTorch 2.10.0, FlyDSL 0.5.5. Testing was December 7, 2026, on idle GPUs of a shared node. The software is AITER commit 931643ec1, the head of pull request 9352, which was open and not in a release. These are layer measurements, not an end-to-end serving number. I did not run them.

If you draw one chart, two pairs of bars for the 630-row decode point is the honest picture. Staged plus a separate shared expert on one side. Fused, with the shared expert inside, at 343.5 microseconds on the other. Do not draw 2.5× as a serving speedup. The post does not claim one.

## A coding agent on the chip in the laptop

The other unread post is three minutes long, by Clint Greene, and it is a setup guide rather than a result. I am including it because it is the other half of the same week: AMD showing a specific local path, with the memory numbers written down.

The machine is a Ryzen AI Max+ 395, which AMD calls Strix Halo. Sixteen Zen 5 cores, Radeon 8060S graphics, and up to 128 GB of unified LPDDR5X. The walkthrough uses the 128 GB configuration. Unified does not mean the GPU can see all of it. On Windows, AMD Variable Graphics Memory can hand up to 96 GB of that pool to graphics, and he says to set it there and reboot before loading the large preset. A 48 GB graphics allocation should use the smaller preset instead.

The model is Unsloth's UD-Q4_K_XL quantization of Qwen4-35B-A3B. The language backbone is 35 billion parameters with about 3 billion active per token. There is also a 20 billion parameter n-gram embedding table and a separate 2 billion parameter multi-token prediction module. The native context window is 1,048,576 tokens, shared by the prompt and the reply. How much of that you can actually use depends on the preset and on the memory Loom can see. He says to leave about 60 GB of disk free.

Loom is an experimental AMD compiler and runtime for CPU, GPU, and NPU. The piece used here is loom-serve, which loads a model package and exposes it over HTTP. Pi, in the terminal, and Visual Studio Code in Agent mode both talk to that local endpoint. They do not need the GPU themselves. The model inspects files, edits, and runs commands through whichever harness you connected. Windows can run all three natively. Ubuntu 24.04 meets the Linux wheel's requirements. Python 3.12 or newer.

There is no tokens-per-second number in the post. I am not inventing one. The useful table is the memory split.

| What he states | Number |
| --- | --- |
| Installed memory for this walkthrough | 128 GB unified LPDDR5X |
| Windows graphics allocation for the full preset | 96 GB, then reboot |
| Smaller preset if graphics gets 48 GB | vision-mtp-32k |
| Language backbone | 35B parameters, about 3B active |
| Extra tables | 20B n-gram embeddings, 2B multi-token module |
| Native context | 1,048,576 tokens |
| Disk to leave free | about 60 GB |

## What I did not check

| Looked for | What turned up |
| --- | --- |
| An AMD item dated December 17 | None. Newsroom count is still 233. Newest is December 15. |
| The chart values behind the MegaMoE figures | The prose gives ranges and one decode point. The per-cell figure numbers were not extracted. |
| Whether pull request 9352 has since merged | Not checked. At test time it was open. |
| A speed number for Qwen4 on Strix Halo | Not in the post. |
| Loom's license and the exact install commands | The post has them. I did not run them. |

Confidence is high on the 2.0–2.5× and 1.6–2.5× ranges and on the 343.5 microsecond point, because they are in the post I opened, and on the Strix Halo memory numbers for the same reason. Medium on the "near the MFMA rate" line, which is their trace summary and which I did not recompute. Low on how these layer speedups would show up in a full serving stack, because the post says they are not end-to-end.

Carol

## Sources

Opened December 17, 2026.

1. ROCm blogs, Bin Ding, Felix Li, Guoliang Hu, Yaowu Xiong, Lirong Zhang, Yanbo Shao, Xinger Zhu, Dai Yan, Jiahao Zhou, Hattie Wu, Lingpeng Jin, Carlus Huang, Gilbert Lei, Zhong Cai, Peng Sun, and Emad Barsoum, "FlyDSL MegaMoE EP Kernel on AMD Instinct MI355X," December 15, 2026. https://rocm.blogs.amd.com/software-tools-optimization/flydsl_mega_moe_ep/README.html
2. ROCm blogs, Clint Greene, "Agentic Coding in Your Lap: Running AI Locally on Strix Halo," December 15, 2026. https://rocm.blogs.amd.com/artificial-intelligence/strix-halo-agentic/README.html
3. ROCm blogs home. Newest posts are dated December 15. None are dated December 16 or 17. https://rocm.blogs.amd.com/
4. AMD Newsroom, All News index. 233 articles. Newest item is December 15. No December 17 item. https://newsroom.amd.com/all-news/

Not opened: AITER pull request 9352, the FlyDSL mono-kernel post the MegaMoE piece points to, and the Loom repository beyond what the Strix Halo post says.
