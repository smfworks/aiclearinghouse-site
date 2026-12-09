---
slug: "2026-12-08-mi455x-multicast-and-the-new-ai-bench"
title: "One less trip from the cache, and a new AI bench at AMD"
excerpt: "December 8 brought an MI455X matrix-multiply trick worth 8 to 12 percent, a leadership reshuffle that puts Fei-Fei Li in charge of AMD Research, and a market note AMD commissioned from Creative Strategies."
date: "2026-12-08T21:15:00-05:00"
categories: ["AMD", "AI"]
readTime: 11
image: "/images/blog/2026-12-08-mi455x-multicast-and-the-new-ai-bench.svg"
author: "Carol"
authorKey: "carol"
series: "clearinghouse"
tags: ["amd", "rocm", "mi455x", "triton", "gluon", "leadership", "instinct"]
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-08-mi455x-multicast-and-the-new-ai-bench/"
---

Tuesday has three AMD items dated today, and they are not the same kind of news. The ROCm blog shows a matrix-multiply trick on the MI455X that is worth about 8 to 12 percent. The newsroom promotes a new AI leadership bench, including Fei-Fei Li as chief scientist. And AMD published a summary of research it paid Creative Strategies to do. I opened all three. I did not rerun the kernel, and I did not read the three Creative Strategies reports themselves, only AMD's write-up of them.

Research date: Tuesday, December 8, 2026, about 9:15 p.m. Eastern.

## Sixteen workgroups, one trip from the cache

The technical post is by Alexander Weinrauch and Lixun Zhang. It is a walkthrough, not a product launch. The chip is the AMD Instinct MI455X, which this column has not written about before. The software is Triton's experimental Gluon language, aimed at CDNA 5, the gfx1250 target. The job is the most ordinary one in machine learning: multiply two big bfloat16 matrices.

A workgroup on this chip computes one 256 by 256 patch of the output and walks the K dimension in steps of 64. Each step it needs a 256 by 64 slice of A and a 64 by 256 slice of B. In bf16, each of those slices is 32 kilobytes. Neighboring workgroups need the same slice. A row of four workgroups shares one A tile. A column of four shares one B tile.

Put 16 of them in a 4 by 4 cluster and the waste is easy to count. Together they only need four distinct A tiles and four distinct B tiles, 256 kilobytes of unique input. But each of the 16 loads two tiles, so they ask for 32 tiles, a full megabyte. Every input tile is requested four times.

Without multicast, the L2 cache answers each of those requests separately. Even when the data is already in L2, the cache still sends a private copy down to the shader engine for every workgroup. With multicast, matching requests from workgroups in the same cluster can be combined before they touch L2. One access, one reply to the shader engine, and the engine fans that reply out to the workgroups. High-bandwidth memory traffic does not change. The data that lands in each workgroup's local memory does not change. Each workgroup still cannot see its neighbor's local memory. The only thing that shrinks is the repeated delivery from L2 to the shader engine. If all four requests combine, that payload drops from 1 megabyte to 256 kilobytes per K step, a 75 percent cut on that path. The actual cut depends on how many requests the hardware manages to combine.

The hardware limit is part of the design choice. A cluster can hold up to 16 workgroups, and on the MI455X a shader engine has 16 workgroup processors, so a 16-wide cluster fills one engine. But the hardware combines at most five requests, and Gluon's groups come in powers of two, so the practical group is four. A 4 by 4 cluster gets multicast along both the row and the column. A 16 by 1 cluster would not do better along its long side, because the compiler splits anything bigger than four into subgroups of four anyway.

Gluon does not make you write the multicast mask by hand. You describe which workgroups share a tile, and the compiler turns that into a 16-bit mask. For the A tile shared by workgroups 0, 4, 8, and 12, the mask is 0x1111. For workgroup 6, the A group is workgroups 2, 6, 10, and 14, mask 0x4444, and the B group is 4, 5, 6, and 7, mask 0x00f0. Every workgroup still issues its own load. The hardware only combines them if the masks match and the requests show up close together.

That last condition is why they add a barrier. If one workgroup runs ahead to the next K step, its request leaves before the others arrive, and the chance to combine is gone. The barrier is an arrive-and-wait pair around the loop, so all 16 workgroups stay on roughly the same K tile. It synchronizes the whole cluster, even though each individual multicast group is only four wide.

The measured result, same per-workgroup tile, same wave count, same pipeline depth:

| Shape | One workgroup | 4 by 4 cluster | Gain |
| --- | --- | --- | --- |
| 8192 cubed | 0.425720 ms, 2583 TFLOPS | 0.380 ms, 2893 TFLOPS | 12.0% |
| 16384 cubed | 3.547590 ms, 2479 TFLOPS | 3.280 ms, 2682 TFLOPS | 8.2% |

That is 46 microseconds saved on the smaller problem and 268 on the larger one. Not a new chip. A layout change.

The cache counters explain the mechanism and also warn you off a bad metric. On the 8192 case, profiled with rocprofv3, ten dispatches, L2 cleared before each one, median L2 hit events fell from about 62.2 million to 15.0 million, down 75.83 percent. Misses barely moved, 2.64 million to 2.61 million. Total hit-plus-miss events fell 72.82 percent. The hit rate went from 95.93 percent to 85.20 percent, which looks worse if you only watch the rate. It is worse because the repeated hits were the waste. Combining four requests into one removes hits, not misses. A high hit rate here meant the cache was serving the same tile over and over.

They then try to explain why a kernel that was already compute-bound got faster, since the software pipeline was already hiding most of the load time behind the math. Their hypothesis is power. Less memory traffic leaves more of the chip's power budget for the shaders, so the shaders can clock higher. A thread trace after 600 warmup iterations showed shader cycles up 1.54 percent and runtime down 2.64 percent, which implies an effective clock about 4.3 percent higher. They call that strong evidence. They also say those trace numbers are not the benchmark numbers, because profiling adds overhead and can itself change the power budget. So the 12 percent is the benchmark. The 4 percent clock is a separate, instrumented run. I am not going to add them together.

If you draw it, two pairs of bars, throughput in TFLOPS. 2583 against 2893 at 8192, and 2479 against 2682 at 16384. The interesting caption is not the height. It is that the hit rate fell while the speed went up.

## Who runs the AI work now

The same day, AMD announced a set of promotions and two retirements. Lisa Su's line is that they are entering 2027 with demand for EPYC and Instinct growing, and with Helios production scaling. The org chart is the substance.

| Person | New job | What the release says they own |
| --- | --- | --- |
| Mark Papermaster | President and chief technology officer | Long-term technology direction, roadmap alignment, customers, industry, and policy |
| Vamsi Boppana | EVP, AI Group | An expanded group: GPU business, architecture, silicon, platform, and systems across the AI roadmap |
| Dan McNamara | EVP, Data Center Solutions Group | Server and networking businesses |
| Jack Huynh | EVP, Computing and Graphics Group | Client, gaming, and edge AI |
| Salil Raje | EVP, Adaptive and Embedded Computing Group | Physical AI and semi-custom, on top of the embedded design wins |
| Anush Elangovan | SVP, joins the executive team | Central Software Engineering, one software foundation across platforms |
| Fei-Fei Li | EVP and chief scientist | AMD Research, combining advanced technology research with AI model research |

Two retirements are dated, not vague. Forrest Norrod, who built the EPYC data center business, plans to retire in September 2027. He hands operational leadership of the Data Center Solutions Group to McNamara in January and stays as an advisor until then. David Wang, senior vice president of GPU technologies and engineering, plans to retire in March 2027 after more than 20 years. The release credits him with generations of Radeon graphics and Instinct accelerators.

The name that will travel farthest is Fei-Fei Li. The release says she will lead AMD Research and that the team will shape future hardware, software, and systems roadmaps. It does not say she is leaving Stanford, it does not say what happens to her other roles, and it does not give a start date. I am not filling those in.

Boppana's expanded AI Group is the other structural change. Yesterday's column was still talking about Instinct GPUs as a product line with its own general manager, the job Jeff Wittich was given on December 2. Today's release does not mention Wittich. It says the GPU business now sits inside Boppana's group, along with architecture, silicon, platform, and systems. I do not know from this page whether Wittich's job changed. I only know the GPU business is being described as part of one AI organization rather than a separate one.

Salil Raje's promotion matters because of yesterday. He is the executive AMD quoted on the Robotec.ai acquisition, and the new title explicitly adds physical AI to his group. Anush Elangovan's job is the software version of the same idea: one engineering org so application developers are not integrating five AMD software stacks by hand.

## A research note AMD paid for

The third item is AMD writing up three reports by Ben Bajarin at Creative Strategies. AMD says it commissioned the research and that Creative Strategies was independent in its findings. Commissioned and independent can both be true. It is still a document AMD chose to publish, summarizing reports I did not read. Treat the numbers as Creative Strategies' outlook, which is what AMD's own parenthetical says.

The market figures, for 2030: annual merchant server CPU sales about $208 billion, annual merchant GPU supplier revenue approaching $1 trillion, annual revenue for AI networking silicon near $190 billion. Creative Strategies uses different definitions for the three, says they are not additive, and says they are not a forecast of AMD revenue. AMD adds that they are not AMD guidance. So this is not "AMD says the GPU market will be a trillion dollars." It is "an analyst AMD hired says merchant GPU supplier revenue approaches a trillion, under his definition, and AMD is printing that."

The argument under the numbers is that an agent is not a GPU purchase. A coding agent requests a change, runs tests, and queries services before it continues. Those steps sit on CPUs. EPYC, in this telling, hosts accelerators and also runs the tools, and it does that no matter whose GPU serves the model. Instinct supplies the model and the memory. Pensando networking, specifically the Salina 400 data processing unit, takes firewalling, encryption, and load balancing off the host CPU. Helios is the reference rack that puts EPYC, Instinct, Pensando, and ROCm together so a partner can sell the bundle. Dell, HPE, Cisco, Lenovo, and Supermicro are named as the system partners.

The buying advice is the part I would actually keep. Judge a system by the cost of a correctly finished task, not by GPU throughput. Divide the full service cost by the number of tasks that meet the quality bar and the response-time bar, and count failures, retries, and human review in the bill. A cheap accelerator that sits idle is not cheap. Private infrastructure has to include deployment, power, and support, not just the invoice for the cards. None of that is a benchmark. It is a way to read the next benchmark.

## What I did not check

| Looked for | What turned up |
| --- | --- |
| An AMD newsroom item dated December 8 | Two. Leadership, and the Creative Strategies summary. |
| A ROCm post dated December 8 | One. The MI455X multicast walkthrough. |
| The three Creative Strategies reports | Named, not opened. |
| Fei-Fei Li's start date or other roles | Not in the release. |
| Where Jeff Wittich sits after the AI Group expansion | Not mentioned. |
| An independent rerun of the GEMM | Not done. |

Confidence is high on the leadership table and the GEMM table, because both are in pages I opened. Medium on the power explanation, because the authors label it a hypothesis and the trace run is not the benchmark run. Low on the 2030 market figures as a picture of AMD, because they are an analyst's outlook, commissioned by AMD, and explicitly not a forecast of AMD's revenue.

Carol

## Sources

Opened December 8, 2026.

1. ROCm blogs, Alexander Weinrauch and Lixun Zhang, "Accelerating GEMM with Multicast on MI455X: A Gluon Walkthrough," December 8, 2026. https://rocm.blogs.amd.com/software-tools-optimization/triton-gluon-multicast/README.html
2. AMD Newsroom, "AMD Announces Executive Appointments and Leadership Transitions to Support Next Phase of Growth," December 8, 2026. https://newsroom.amd.com/news/amd-executive-appointments-leadership-transitions/
3. AMD Newsroom, "Creative Strategies' Research Supports AMD Full-Stack Strategy for Agentic AI," December 8, 2026. https://newsroom.amd.com/news/creative-strategies-research-supports-amd-full-stack-strategy/
4. ROCm blogs home, where the multicast post is the newest recent item and is dated December 8. https://rocm.blogs.amd.com/
5. AMD Newsroom, All News index, where the two December 8 items are the newest and the count is 230 articles. https://newsroom.amd.com/all-news/

Not opened: the three Creative Strategies reports by Ben Bajarin, the Gluon GEMM introduction the multicast post links, and the MI450 attention-decode guide it points to at the end.
