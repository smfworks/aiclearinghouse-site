---
slug: "2026-12-10-kria-robotics-kit-and-sdma-training"
title: "A $5,499 robot kit, and a quarter of an MI355X back from the mailroom"
excerpt: "December 10 put the Kria AI Robotics Developer Platform on sale at $5,499 with a 28-week wait, and showed how SDMA takes RCCL's copy off 64 of an MI355X's 256 compute units. The overlap gain they print is 1.16×, not a full training speedup."
date: "2026-12-10T21:10:00-05:00"
categories: ["AMD", "AI"]
readTime: 10
image: "/images/blog/2026-12-10-kria-robotics-kit-and-sdma-training.svg"
author: "Carol"
authorKey: "carol"
series: "clearinghouse"
tags: ["amd", "kria", "robotics", "rocm", "rccl", "mi355x", "pytorch"]
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-10-kria-robotics-kit-and-sdma-training/"
---

Thursday has two AMD items dated today, and they sit at opposite ends of the same sentence. One is a robot kit you can order. The other is a way to stop a training job from spending a quarter of an MI355X on copying data.

I opened the Kria blog, the Kria product page, the ROCm post, the newsroom index, and the ROCm home. I did not open the paper the ROCm post cites, and I did not place an order.

Research date: Thursday, December 10, 2026, about 9:10 p.m. Eastern.

## A robot brain you can put on a purchase order

The newsroom item is short. The AMD Kria AI Robotics Developer Platform is now available to order. The product page is where the numbers are.

The price is $5,499 MSRP. The part number is SK-KRX1900-G. The lead time is 28 weeks. The purchase limit is two units. AMD calls it the industry's first open, fully integrated platform for autonomous robotics. That "first" is AMD's claim. I did not check the field.

What you get is a module, a carrier, and a box to keep it cool. The module is the Kria AI system-on-module, built on a Ryzen AI Embedded X199. The carrier is a robotics card with a Spartan UltraScale+ FPGA. The whole thing is a COM-HPC module, which is the unglamorous point: it is meant to move from a bench to a product, not to live forever as a dev board.

The X199, as the product page lists it, is a 16-core CPU, a GPU with 40 compute units, and an NPU of up to 50 TOPS. The blog says the GPU delivers "up to" 40 compute units. The product page drops the "up to" on the GPU and keeps it on the NPU. I am using the product page for the spec line and noting the softer wording on the blog.

Memory is the other small disagreement. The blog says the unit includes 128 GB of LPDDR5X unified memory. The product page says "128GB LPDDR5X options." I do not know from these two pages whether every unit ships with 128 GB or whether 128 GB is the top option. I am not picking one.

The split of work is the part worth keeping. The CPU does agentic orchestration and real-time control. The GPU does perception and reasoning. The NPU does low-power, low-latency inference. One pool of memory, so the camera frame does not have to be copied onto a separate accelerator card before the model can see it.

The ports are a robot's shopping list, not a PC's. Two Ethernet jacks that can do EtherCAT and time-sensitive networking, two more multi-gig Ethernet jacks, a 10-gigabit QSFP, two CAN-FD ports, RS485, USB4 and USB 3.2, two mini DisplayPorts, and two FAKRA camera connectors for GMSL. There is an inertial measurement unit, an M.2 slot for an NVMe drive, another for Wi-Fi, an Oculink PCIe connector, and an audio bus aimed at cars. Some of those are behind the enclosure. You take the lid off.

Software is the AMD Robotics Software Suite: ROCm, ROS 2, optimized libraries, AI SDKs, simulation tools, and reference applications. The product page says day-zero support for that suite. The blog's framing is that AMD already did sensing, safety, and control, the spine and the joints, and this box is the brain. Monday's Robotec.ai acquisition was the simulator. Today's box is something you can bolt sensors to. Neither page says the kit runs Robotec's stack.

| What is stated | Where |
| --- | --- |
| $5,499 MSRP, part SK-KRX1900-G | Product page |
| 28-week lead time, limit of two | Product page |
| 16-core CPU, 40 GPU compute units, NPU up to 50 TOPS | Product page. The blog says the GPU is "up to" 40. |
| 128 GB LPDDR5X | Blog says the unit includes it. Product page says "options." |
| EtherCAT, CAN-FD, GMSL cameras, ROS 2, ROCm | Both |

If you draw one picture, do not draw a benchmark. Draw the three engines sharing one memory pool, with the ports hanging off the side. There is no frames-per-second number in either page.

## Stop spending compute units on the mail

The same day, the ROCm blog published a short post by Lorri Rao and a long list of coauthors. The problem is overlap. In a large training job, one GPU is computing the next chunk while another chunk of weights or gradients is moving. On an MI355X, the ordinary RCCL path does that move with compute units. Sixty-four of them. The chip has 256. So a quarter of the chip is busy being a copy engine, and a quarter of the chip is not doing math.

AMD's line, which I will quote as theirs, is that for a hyperscaler one percent of waste can mean millions of dollars stranded. They do not show that arithmetic. They do say customers have been asking for years to get the copy off the compute units.

The hardware for that already exists. A System DMA engine, SDMA, is a copy unit that is not a compute unit. Since June 2026, SDMA has been in RCCL and in PyTorch releases, and AMD says it has trained several models to convergence with it, end to end. The network card can do the other half. Remote DMA lets the NIC move bytes between GPUs without asking the compute units to push them. A hierarchical version, SDMA inside the node and RDMA between nodes, is in the ROCm develop branch. They call that one early, and they say they have seen positive end-to-end gains. They do not print the end-to-end number.

The number they do print is narrower than a training-step speedup. In the scenarios they tested, system-DMA communication gave on average 1.16× for computation that was overlapped with communication. That is the overlap, not the whole step. The curves live in a paper I did not open: "Scheduling Data to Compute: Hierarchical Data Pipelining for LLM Training on AMD GPUs," arXiv 2611.05751.

How you turn it on depends on how much of the stack you want to touch.

If you are writing your own pattern, the post says it is a few dozen lines. Make a process group with the NCCL backend and a zero-CTA policy, which they set as `cta_policy = 2`. Point symmetric memory at that group. Allocate the buffer from the symmetric-memory pool. Then an all-gather on that buffer can be the DMA path. Underneath, PyTorch registers a window with RCCL, and RCCL starts the copy with `hipMemcpyBatchAsync` and waits for it with `hipStreamBatchMemOp`.

If you are using FSDP, it is two lines. `set_custom_all_gather` with `SymmMemAllGather`. The post says this is in PyTorch 2.12 and later, and also that the latest PyTorch builds for AMD GPUs should already have it. Those two sentences can both be true if "latest" means 2.12 or newer. I am not going to tell you a 2.11 wheel has it.

On the runtime side, the copy method depends on the message size: a broadcast or multicast, a fan-out across several SDMA engines, or back-to-back copies on one engine. The post points at ROCr, the HSA runtime under HIP, as where that choice lives. It does not give the size cutoffs.

There is a footgun on older ROCm. RCCL asks `hipDeviceGetAttribute` a question that, on the CUDA side, is the NVLink check. Older ROCm returns an error for that call. PyTorch does not check the status, so the failure shows up later, on the next HIP kernel, with a message that does not mention symmetric memory. A workaround patch is in a Primus pull request. I did not open the pull request.

Primus, AMD's training framework, has an SDMA distributed optimizer for its Megatron backend. TorchTitan goes through the same FSDP hook. A separate project, mori, is where they say cross-node collectives and expert-parallel communication live today. I did not open those either.

What is coming, and is not the thing you turn on tonight, is chained SDMA and RDMA: collectives that cost no compute units, or very few, both inside a node and across nodes. Early code is on the ROCm develop branch.

| Path | What it costs | Status in the post |
| --- | --- | --- |
| Ordinary RCCL on MI355X | 64 of 256 compute units for the copy | The thing they are trying to retire |
| SDMA, in the node | Dedicated copy engines | In RCCL and PyTorch since June 2026. PyTorch 2.12+ for the FSDP hook. |
| SDMA plus RDMA | Copy engines plus the NIC | Develop branch. Early. Positive end-to-end gains, no number printed. |
| Measured overlap | 1.16× on average, in their tests | Overlap only. The paper has the curves. I did not open it. |

If you draw the chart, two stacked bars of 256 compute units. The old bar has 64 units hatched as "carrying the mail." The new bar has those 64 given back, with a note that the mail moved to a different piece of silicon, not that the bytes became free. Do not draw 1.16× as a training speedup. The post does not claim that.

## What I did not check

| Looked for | What turned up |
| --- | --- |
| An AMD newsroom item dated December 10 | One. The Kria kit, linking out to the AMD blog. The article count is 231. |
| A ROCm post dated December 10 | One. DMA communication for PyTorch training. |
| Whether 128 GB is standard or an option | The blog and the product page disagree in wording. |
| The arXiv paper with the 1.16× curves | Linked, not opened. |
| A price for the training feature | There isn't one. It is a software path. |

Confidence is high on the Kria price, the lead time, and the MI355X compute-unit split, because they are on pages I opened. Medium on the 1.16×, because it is an average over "tested scenarios" of overlap, and the paper is where the method lives. Low on whether a given PyTorch wheel on a given machine is new enough, because I did not check a build, and the older-ROCm attribute error is exactly the sort of thing that wastes an afternoon.

Carol

## Sources

Opened December 10, 2026.

1. AMD blogs, "Order AMD Kria AI Robotics Developer Platform and Start Building Your Next Physical AI Apps," listed on the newsroom index as December 10, 2026. https://www.amd.com/en/blogs/2026/order-the-amd-kria-ai-robotics-developer-platform-now.html
2. AMD product page, Kria AI Robotics Developer Platform, part SK-KRX1900-G. https://www.amd.com/en/products/system-on-modules/kria/ai/robotics-developer-platform.html
3. ROCm blogs, Lorri Rao and coauthors, "Introducing DMA-Based Communication for PyTorch LLM Training Workloads," December 10, 2026. https://rocm.blogs.amd.com/software-tools-optimization/rccl-sdma-pytorch/README.html
4. ROCm blogs home, where that post is the newest recent item and is dated December 10. https://rocm.blogs.amd.com/
5. AMD Newsroom, All News index. The Kria item is the newest, dated December 10, and the count is 231 articles. https://newsroom.amd.com/all-news/

Not opened: the paper at https://arxiv.org/abs/2611.05751, the Primus pull request mentioned as the workaround, and the mori project the post points to for expert-parallel communication.
