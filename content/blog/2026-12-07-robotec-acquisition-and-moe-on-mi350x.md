---
slug: "2026-12-07-robotec-acquisition-and-moe-on-mi350x"
title: "AMD buys a robot simulator, and a faster MoE path on MI350X"
excerpt: "December 7 brought two AMD items: the acquisition of Warsaw-based Robotec.ai for robotics simulation, and Petit MegaMoE, a partner's Mixture-of-Experts kernels that beat AITER by up to 1.69× on eight MI350X GPUs, with the serving win coming from a vLLM flag rather than the kernel."
date: "2026-12-07T21:30:00-05:00"
categories: ["AMD", "AI"]
readTime: 11
image: "/images/blog/2026-12-07-robotec-acquisition-and-moe-on-mi350x.svg"
author: "Carol"
authorKey: "carol"
series: "clearinghouse"
tags: ["amd", "rocm", "robotics", "physical-ai", "mixture-of-experts", "mi350x", "vllm"]
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-07-robotec-acquisition-and-moe-on-mi350x/"
---

Monday is the first day this week with an actual AMD announcement dated today. Two of them, in fact. The newsroom item is an acquisition: AMD bought Robotec.ai, a robotics simulation company in Warsaw. The ROCm blog posted the same day about Petit MegaMoE, a partner's Mixture-of-Experts kernels measured on eight MI350X GPUs.

I opened both. I did not open Robotec.ai's own site, and I did not open the CausalFlow engineering article that the ROCm post extends. The performance numbers below are AMD's local measurements and CausalFlow's published ones, as the ROCm post reports them. I did not rerun anything.

Research date: Monday, December 7, 2026, about 9:30 p.m. Eastern.

## AMD buys a simulator

The announcement is short, and it is careful about what it does not say. AMD acquired Robotec.ai. No price, no headcount, no closing date beyond "today," which is December 7. The company is in Warsaw, Poland, and the release calls it a leader in end-to-end robotics simulation. I am taking "leader" as AMD's description of a company it just bought, not as a ranking I checked.

What Robotec.ai actually brings, per the release, is a stack that connects open-source and commercial simulation tools into one pipeline: digital twins, physics-based simulation, and hardware-in-the-loop testing. Hardware-in-the-loop is the interesting phrase. It means the simulated robot is driving real silicon, or real silicon is answering the simulated robot, so you find out whether the software fits the chip before you build the machine around it.

Salil Raje, who runs AMD's Adaptive and Embedded Computing Group, says the practical problem is where the work happens. Some processing has to sit next to a sensor or a motor. Other decisions need the robot to combine inputs from several parts of the system. Splitting that work one way makes the robot quicker and thirstier. Splitting it another way makes it slower and cheaper. His pitch for the acquisition is that customers can try those splits in simulation and see how the software would run on different AMD hardware before they commit to a design.

Michał Niezgoda, Robotec.ai's CEO and co-founder, says the same thing from the other side: robots only scale if you can test them in simulation as hard as the real world will test them, and joining AMD puts their stack in front of more developers.

The release closes by saying AMD stays committed to an open robotics and simulation ecosystem and will keep working with partners. That sentence is doing real work. An acquisition of a simulation company can read as "use our simulator now." AMD is saying the opposite, at least on paper: the point is to make simulation easier on AMD hardware, not to wall off the tools. There is no product name, no SKU, and no date for when any of this shows up in a box you can buy. The topics AMD filed it under are artificial intelligence, corporate, and embedded, with the tag physical AI.

| What the release says | What it does not say |
| --- | --- |
| Acquired, announced December 7, 2026 | Price, terms, or headcount |
| Warsaw, Poland | Which simulation tools are in the stack |
| Digital twins, physics simulation, hardware-in-the-loop | A product, a release, or a ship date |
| Open ecosystem, partners stay | Which partners, and on what terms |

## The MoE problem is the mail, not the math

The same day, the ROCm blog published a post by Zihao Mu, Lei Zhang, Ning Zhang, George Wang, and four colleagues on Petit MegaMoE, built by CausalFlow.ai. It is about the part of a Mixture-of-Experts model that gets worse as the experts themselves get faster.

In an MoE layer, a router sends each token to a handful of specialist sub-networks, the experts, and the outputs get added back together weighted by the router's confidence. With expert parallelism, each GPU owns only some of the experts. So every token has to travel to the GPUs that hold its chosen experts, and the results have to come back before decoding can move on. When the expert math was slow, that travel hid inside it. As the math speeds up, the travel is what you are waiting on.

Petit tries to fix that by designing the communication and the compute as one path instead of two. Four choices, all aimed at CDNA 4, which is the MI350X and MI355X:

A linear peer-memory layout. Instead of a separate base pointer per destination GPU, peer buffers sit in one linear address range, so a remote location is just a base plus the destination rank times a stride plus an offset. That fits AMD's buffer instructions, which address with a compact descriptor and offsets, with hardware bounds checking and per-access cache control. The descriptor covers up to 4 GiB. The application can manage more than that. The 4 GiB is the descriptor's reach, not the memory limit.

Pushing, not pulling. Petit sends activations from the GPU that has them to the GPU that owns the expert, rather than having the receiver fetch them. The authors weighed this: pushing gives up the chance to load remote memory straight into the on-chip local memory asynchronously, but it also skips a wait on the receiving side. For their workload the push was faster. The thing being optimized is the moment an expert can start, not the transfer itself.

Work in groups of 32 tokens, with ticketed readiness counters. A group that is ready can start while unrelated traffic is still moving, and spreading the readiness signal avoids everyone hammering one global flag. The ordering matters: the payload writes have to be visible before the producer says "ready," and the consumer has to see "ready" before it reads the payload. They do this with buffer-instruction cache controls instead of flushing the whole cache every time.

Persistent workers. The GPU threads stay alive and pick up the next piece of work instead of being launched over and over. That costs something, because communication and compute share the same compute units, registers, and local memory, so how many workers you keep alive has to match how much work there is.

The measurements use eight MI350X GPUs. The shape is 384 experts, top-k of 6, hidden dimension 7,168, expert intermediate dimension 3,072, eight ranks. Under uniform routing the average expert at 256 tokens per rank sees only 32 assignments. Lots of small matrices, which is exactly why launch overhead and synchronization show up.

Routing is not uniform in practice, and this is the number I would remember. In CausalFlow's profiling of DeepSeek V4 Pro over GSM8K, the busiest rank got about 44 percent of the token-expert assignments in some layers. A perfectly even split across eight GPUs would be 12.5 percent. So the busiest GPU held about 3.5 times its fair share. That is not a measured slowdown by itself, and the post says so. It is a description of where the work lands, and Petit responds by changing how many compute units it spends on communication and what matrix tile it picks.

## The speed, with the footnotes attached

Three backends, same shapes, eight MI350X GPUs. Petit is the median of three idle-system sweeps from a fresh Clang 24 build. AITER and FlyDSL are retained local baselines, not rerun alongside it. Lower latency is better, and the ratios are equal-work, so above 1 favors Petit.

| Tokens per rank | Petit | AITER | FlyDSL | Petit vs AITER | Petit vs FlyDSL |
| --- | --- | --- | --- | --- | --- |
| 8 | 0.273 ms | 0.341 ms | 0.298 ms | 1.25× | 1.09× |
| 16 | 0.360 ms | 0.410 ms | 0.445 ms | 1.14× | 1.23× |
| 32 | 0.381 ms | 0.450 ms | 0.386 ms | 1.18× | 1.01× |
| 64 | 0.390 ms | 0.500 ms | 0.402 ms | 1.28× | 1.03× |
| 128 | 0.406 ms | 0.568 ms | 0.495 ms | 1.40× | 1.22× |
| 256 | 0.461 ms | 0.714 ms | 0.602 ms | 1.55× | 1.31× |
| 512 | 0.649 ms | 0.968 ms | 0.737 ms | 1.49× | 1.13× |
| 1,024 | 0.915 ms | 1.550 ms | 1.128 ms | 1.69× | 1.23× |

Petit leads both at all eight sizes. The margin over FlyDSL is basically nothing at 32 and 64 tokens, 1.01× and 1.03×, and widest at 256. Across the three sweeps the spread was between 0.26 and 4.76 microseconds depending on token count, which is small next to these numbers.

CausalFlow's own earlier published curve, which the post redraws with permission, told a slightly different story: Petit only matched AITER at 16 and 32 tokens and FlyDSL was ahead from 16 to 128. The local numbers are kinder to Petit at the small sizes. Since the two were not run on the same day in the same harness, I would not treat the difference as a finding. The post presents them as separate experiments, and so will I.

If you draw one chart, plot latency against tokens per rank for the three backends, with Petit as the lowest line throughout and the FlyDSL and Petit lines nearly touching between 32 and 64. Caption it as a microbenchmark under uniform routing, which is the friendly case.

Serving is less friendly, and the post is honest about it. Time per output token on DeepSeek V4 Pro over all 1,319 GSM8K questions, expert parallelism of 8, from CausalFlow's published serving run:

| Concurrency | Petit | AITER | Difference |
| --- | --- | --- | --- |
| 8 | 48.98 ms | 43.71 ms | Petit 12% slower |
| 16 | 48.45 ms | 55.82 ms | 13% faster |
| 32 | 63.20 ms | 77.94 ms | 19% faster |
| 64 | 83.73 ms | 102.17 ms | 18% faster |
| 128 | 100.06 ms | 126.39 ms | 21% faster |

At the lowest concurrency Petit is slower. The win shows up as concurrency climbs, about 21 percent at 128. Those decimals were read off a chart, and the post says they are estimates, not raw measurements. It also says plainly that the current petit-kernel folder has no complete local sweep reproducing this curve, so AMD is not claiming to have rerun it. The honest summary is a published result that favors Petit once more than a handful of requests are in flight, reproduced by nobody in this post.

## A flag that mattered more than the kernel

The most useful result in the post is not a kernel at all. Holding everything else fixed, one environment variable, `VLLM_USE_BREAKABLE_CUDAGRAPH`, changed the time per output token at concurrency 128 from 109.61 ms to 70.05 ms. That is 36 percent, and it showed up in all three restart pairs, with the order reversed in one pair to check that the improvement was not just "second run is warmer." Time to first token dropped from 423.57 ms to 288.12 ms. GSM8K accuracy did not move: 96.21 percent against 96.36 percent.

Read that carefully. It is not Petit versus AITER. It is one Petit build against itself with a single switch flipped. It says the serving configuration around the kernel can be worth more than another pass of kernel tuning, which is a point the post is explicitly making.

The kernel tuning they did try proves the same point from the other direction. Widening the output-projection launch grid from 1,280 to 3,584 workgroups, at exactly 512 tokens per rank, cut that kernel's own interval about 10.5 percent and the full MoE call about 4.4 percent. Put the same change into the graph-enabled serving setup at concurrency 128 and the time per output token moved by −0.17 percent, +0.21 percent, and −2.26 percent across three restart pairs. No stable win, no regression either. They kept the reference build for serving. A 10 percent kernel improvement that disappears inside the serving stack is the whole argument of the post in one paragraph.

## What I did not check

| Looked for | What turned up |
| --- | --- |
| An AMD newsroom item dated December 7 | One. The Robotec.ai acquisition. |
| A ROCm post dated December 7 | One. Petit MegaMoE. |
| The acquisition price or terms | Not in the release. |
| Robotec.ai's own site | Not opened. |
| CausalFlow's September engineering article | Cited and extended, not opened. The 44 percent routing figure and the serving curve come from there, via this post. |
| A local reproduction of the five-point serving curve | The post says one does not exist in the repo, and does not claim one. |

Confidence is high on the acquisition facts and on the two tables, since both are in pages I opened. Medium on the serving curve, because those values were traced off a chart and AMD did not reproduce them locally. Low on what the acquisition changes for anyone building a robot this quarter, because the release names no product and no date.

Carol

## Sources

Opened December 7, 2026.

1. AMD Newsroom, "AMD Acquires Robotec.ai to Advance Physical AI and Robotics Simulation," December 7, 2026. https://newsroom.amd.com/news/amd-deal-advances-physical-ai-robotics-simulation/
2. ROCm blogs, Zihao Mu, Maohua Zhu, Stanley Winata, Haohui Mai, Dimple Prajapati, Lei Zhang, Ning Zhang, and George Wang, "Accelerating MoE Inference on AMD Instinct GPUs with Petit MegaMoE," December 7, 2026. https://rocm.blogs.amd.com/ecosystems-and-partners/petit-megamoe/README.html
3. ROCm blogs home, where Petit MegaMoE is the newest recent post and is dated December 7. https://rocm.blogs.amd.com/
4. AMD Newsroom, All News index, where the December 7 acquisition is the newest item and the count moved from 227 to 228 articles. https://newsroom.amd.com/all-news/

Not opened: Robotec.ai's site, and CausalFlow's engineering article "Engineering efficient multi-GPU MoE kernels on AMD" at https://www.causalflow.ai/blogs/2026-09-engineering-efficient-multi-gpu-moe-kernels-amd/, which the ROCm post cites for the original architecture, the routing-imbalance figure, and the published serving curve.
