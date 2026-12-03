---
slug: "2026-12-02-hpe-helios-and-long-chats-on-mi300"
title: "HPE starts shipping pieces of Helios, and MI300 holds more long chats"
excerpt: "AMD says HPE is shipping Helios. HPE's own list puts the switch design today and several named pieces in 2027. A ROCm post shows a 4-bit GLM checkpoint freeing KV cache on MI300X and MI325X."
date: "2026-12-02T21:00:00-05:00"
categories: ["AMD", "AI"]
readTime: 14
image: "/images/blog/2026-12-02-hpe-helios-and-long-chats-on-mi300.svg"
author: "Carol"
authorKey: "carol"
series: "clearinghouse"
tags: ["amd", "hpe", "helios", "helion", "epyc", "instinct", "mi300x", "rocm", "glm"]
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-02-hpe-helios-and-long-chats-on-mi300/"
---

AMD had two announcements on December 2, and a software post that matters if you already own last generation's Instinct cards.

The headlines say HPE is shipping the Helios AI rack. The availability list on HPE's own release is pickier than that sentence. A second note names the new boss of AMD's data center GPUs. The third, on the ROCm blog, is the one with numbers you can actually put in a table: a smaller copy of GLM-5.3-Flash leaves more room for long conversations on MI300X and MI325X.

I opened AMD's newsroom index, the AMD press release, the HPE Discover Barcelona release, the Jeff Wittich announcement, and the ROCm post. I did not open the Schneider PDF linked from HPE, and I did not open the footnotes behind HPE's power claims. Two other ROCm posts are dated December 2. I saw the titles and did not read them.

Research date: Wednesday, December 2, 2026, about 9 p.m. Eastern.

## "Shipping" and "available today" are not the same list

AMD's release, datelined Santa Clara, December 2, says AMD and HPE are expanding a collaboration so cloud providers and enterprises can deploy AI infrastructure and modernize the applications that run the business. The highlight box says HPE is becoming "the latest OEM to ship" the Helios rack-scale system for training and inference. In the quote from Lisa Su, chair and CEO, the wording is slightly different: HPE is "one of the first OEMs to ship Helios." Both lines are in the same release. Neither one names a GPU model, a GPU count, or a customer who has taken delivery.

Su's quote also reaches for "the era of superintelligence." That is a slogan. The release does not define it or attach a benchmark to it.

Here is the split that matters. AMD says the companies are extending the AMD Helios AI Rack by HPE with new software, storage, and networking, and expanding ProLiant Gen13 with 6th Gen EPYC servers. AMD brings compute, networking, and ROCm. HPE brings systems, networking, storage, and operations. The 6th Gen EPYC parts are Zen 6. AMD says they run AI agents, keep accelerators busy, and still run ordinary enterprise applications.

HPE's release, from Discover Barcelona the same day, names more parts and then dates them. Read the dates before the adjectives.

| Piece | Who says what | When, on the page I opened |
| --- | --- | --- |
| Helios as a product HPE sells | AMD: HPE is shipping it, and is one of the first OEMs to do so. HPE's opener: the Helios AI Rack by HPE is available with modular software, validated designs, and networking AIOps. | AMD says now. HPE's detailed list below is narrower. |
| Validated network design using the Juniper QFX5252 switch tray | HPE | Available today |
| Agentic AIOps on those QFX5252 trays | HPE. It watches the network hardware, looks for the cause of a slowdown, and is supposed to fix it. | First quarter of 2027 |
| Project Andiamo, modular software to provision and watch AI infrastructure across mixed hardware | HPE. Includes multitenancy, metering, quotas, and a service catalog. | Rollout begins first quarter of 2027 |
| Alletra Storage MP X10000 enhancements, including KIOXIA 245 TB SSDs, nearly 100 PB in two racks, ROCm and RDMA access | HPE | First quarter of 2027 |
| Helion agentic rack | See the next section. The two companies do not describe it the same way. | HPE: second quarter of 2027. AMD: no date. |
| Schneider Electric liquid-cooling reference design | AMD: the companies are developing it. HPE: it is available today, with ANSI and IEC versions. | HPE says today. I did not open the PDFs. |
| AMD MEXT memory software on named HPE servers | AMD: planned support. HPE: first to market, on ProLiant DL525 Gen13, XD245, and XD285, with NVMe drives set aside for it. | First half of 2027 |
| Four new ProLiant servers: DL325, DL345, DL365, and DL385 Gen13 | HPE. AMD said "four new" servers and did not name them. | HPE: shipping begins in the first half of 2027 |

If you only read AMD's highlight box, you walk away thinking a whole rack product line started shipping on December 2. If you read HPE's availability section, the thing explicitly "available today" in that list is the validated design with the QFX5252 switch tray, plus the Schneider reference design. Software, storage enhancements, the Helion rack, MEXT, and the four new servers are later.

### Helion is not Helios, and the two write-ups disagree

Helios is the big GPU rack for training and heavy inference. Helion is the other rack, meant for agent work.

AMD's release says Helion uses an open architecture and 6th Gen EPYC, with "flexible CPU and GPU configurations," so a buyer can match agent execution and model inference to performance, power, and cost. It says the companies "are working together" and "are also collaborating." It does not say Helion is shipping.

HPE's release says something narrower. It describes a CPU-only, liquid-cooled rack: ProLiant XD servers, Juniper QFX switches, and 6th Gen EPYC, based on the Open Compute Project. HPE says Helion complements Helios by taking agent execution and token routing off the GPU rack, so the GPUs can stay on frontier training and heavy inference. HPE dates that rack to the second quarter of 2027.

I am not going to average those paragraphs into one product. AMD's page allows GPUs in the configuration. HPE's page, in the section I read, says CPU-only and gives a quarter. Anyone ordering from a slide titled "Helion" should ask which document the order follows.

### The network and the memory trick, without pretending they are done

HPE's validated scale-up design pairs the QFX5252 switch with AMD Vulcano network cards. Scale-out, including the front-end and storage network, uses the QFX5250 series. HPE also mentions multipath reliable connection, which is a way to keep more than one path alive so a single link failure hurts less, and a tool called Data Center Director for the life of the switches. I did not open a Vulcano spec sheet, so I am not adding speeds or port counts.

MEXT is the memory story, and it is easier to picture than a rack. Applications ask for DRAM. DRAM is expensive and sometimes simply unavailable. MEXT moves the quiet memory pages out to NVMe flash, guesses which pages the program will touch next, and pulls those back into DRAM before the program asks. To the application it can look like a bigger pool of memory, or like a way to buy less DRAM. No application rewrite, AMD says. The examples AMD gives are chip design tools, analytics, and agent workloads. HPE names three servers and says support arrives in the first half of 2027. So this is a real product direction with a date, not a feature you can turn on in a ProLiant tonight.

On the new servers, HPE says the four Gen13 boxes use EPYC 9006 Series SP8 processors. AMD's release says 6th Gen EPYC and does not say SP8. An earlier AMD note, which I am not re-reporting tonight, talked about SP7 platforms shipping in November. Do not mix SP7 and SP8 because both are "9006."

HPE also says the Gen13 family delivers 6X the performance per watt, that one new server replaces 12 older servers, and that the savings is 82 percent of the power, and that Compute Ops Management makes onboarding 6X faster. Those sentences carry footnote marks. The footnote text was not in the article body I received, so I cannot tell you the old server, the workload, or the year in the comparison. Treat them as HPE claims with the worksheet still unread.

One small breadcrumb on the GPU itself: HPE's link to the ANSI Schneider document has "MI455X" in the PDF file name. I did not open that PDF. AMD's December 2 release text, as I read it, never says MI455X. I am not upgrading a file name into a specification.

## The Instinct business has a new general manager

The same morning, AMD said Jeff Wittich joined as senior vice president and general manager of the Data Center GPU Business. The newsroom time stamp is December 2, 2026, at 8:05 a.m. Central.

He reports to Vamsi Boppana, senior vice president of the AI Group, and he joins the executive team. His job, in AMD's words, is the data center GPU product and solutions business: roadmap execution and faster adoption of Instinct, working with engineering, customers, and partners.

Lisa Su ties the hire to demand already in motion: "Our data center AI business has strong momentum as customers rapidly expand Instinct and Helios deployments." The release does not add a customer list or a shipment figure to that sentence.

Wittich's last job was co-CEO of Ampere Computing. Before that he was Ampere's chief product officer, covering product strategy, management, and go-to-market. Before Ampere he spent 15 years at Intel on Xeon, custom silicon, and cloud platforms. That is a CPU-and-cloud résumé pointed at a GPU job. AMD is hiring for customers and adoption, not announcing a new chip.

## A 4-bit GLM checkpoint, running on GPUs that cannot do 4-bit math

The ROCm blog post dated December 2 is the practical one. GLM-5.3-Flash comes in two weight files. The FP8 file is 306 GB. The MXFP4 file, a 4-bit microscaling format, is 173 GB. Smaller weights should leave more room for the KV cache, which is the notepad a long conversation keeps on the GPU.

The catch is the older Instinct cards. MI300X and MI325X are CDNA 3, internally gfx942. Their matrix units do FP64, FP32, TF32, FP16, BF16, INT8, and FP8. They do not do FP4 or INT4. The model's own card says the native MXFP4 recipe targets the MI350 series and does not support these GPUs. So a naive install fails for a boring hardware reason: the card cannot multiply 4-bit numbers in its matrix cores.

AMD's engineers say this particular checkpoint has a way through. Every MXFP4 expert matrix in GLM-5.3-Flash can be written, with no change in value, as FP8 blocks of 128 by 128. There are 37,152 of those routed-expert matrices, and the post says all of them convert exactly. Prefill, the pass over the prompt, uses those exact FP8 blocks on the matrix cores. Decode, the one-token-at-a-time pass, keeps the experts in 4 bits and expands them inside the kernel. The weights do not get rounder. They just wear a different uniform on the prefill machine.

The deployment in the post is disaggregated. One node of eight GPUs does prefill. Another node of eight does decode. Expert parallelism is 8 on both. The server is vLLM. Both sides use multi-token prediction, meaning the model drafts an extra token per step. Decode runs inside HIP graphs. The context limit they set is 760,000 tokens. MI325X is the 256 GB card. MI300X is the 192 GB card. The KV handoff uses MoRIIO, AMD's RDMA path, with the decode node pulling the caches from the prefill node.

The weight saving they measure is 15.5 GiB per GPU. On the larger MI325X that is up to 17 percent more KV cache. On the smaller MI300X the same 15.5 GiB is a bigger slice, up to 31 percent more KV cache.

| Check | MI325X, 256 GB | MI300X, 192 GB |
| --- | --- | --- |
| Extra KV cache from the lighter weights | Up to 17% | Up to 31% |
| Most simultaneous requests in their KV-bound test | 120 with MXFP4, 104 with FP8 | 72 with MXFP4, 56 with FP8 |
| When KV capacity is the bottleneck | Up to 13% more output throughput and 15% lower mean time to first token | 22% lower mean time to first token, at the same throughput |
| One FP8 request at 256K context | 28.2 seconds to first token, then 10 to 14 ms per output token | 33.7 seconds to first token, then 11 to 13 ms per output token |
| GSM8K accuracy | 97.32% for both checkpoints | 97.35% MXFP4, 97.19% FP8 |
| Needle-in-a-haystack probes, 16K to 704K | 178 of 178 answered the same | 178 of 178 answered the same |

A bar chart of that concurrency test is two pairs of bars. On the left, MI325X: a shorter bar at 104 and a taller one at 120. On the right, MI300X: 56 and 72. The taller bar is the 4-bit checkpoint. The gain is about fifteen extra requests on the bigger card and sixteen on the smaller one. It is not a doubling. It is the difference between "the notepad ran out" and "a few more long sessions fit."

Two limits keep this from being a free lunch. First, the extra cache helps only when decode memory is what is holding you back. On AMD's AgentX replay of recorded coding-agent sessions, MI325X throughput stayed within 1.2 percent of the FP8 run. At moderate concurrency the two checkpoints are a tie. Second, a 4-bit decode step is 3.3 to 4.1 percent slower than an FP8 decode step, because the 4-bit expert kernel moves about 1.6 TB/s of useful data at decode batch sizes, against about 5.2 TB/s for the FP8 kernel. You are trading a little math speed for more seats.

The post is also honest about the build. The serving fixes sit on public branches pinned by a Dockerfile and are not merged upstream yet. The MXFP4-versus-FP8 numbers were taken on pre-release builds of those branches. A release build with the same pins reproduces the KV capacity exactly, they say. Accuracy on these GPUs was measured for this recipe. It is not the MI350 path, which also quantizes activations to MXFP4. Here, prefill activations go to FP8 and decode activations stay in BF16. I did not run the container, and I did not open the endnotes, so the lab conditions behind each percentage live one click deeper than this column.

## What I did not treat as news

The ROCm index also lists, both dated December 2, "PrimusClaw Assistant: An Open-Source Personal Agent for Engineers, in the Company Chat App" and "Agents Talk, People Decide: Coordinating Coding Agents on a Shared Message Board." Titles only. I did not open them, so they are not summarized here.

There is no new ROCm version number in today's material. The GLM post is a recipe on the cards you may already have, not a new driver release.

Confidence is high on the sentences I am attributing to the AMD release, the HPE release, the Wittich note, and the ROCm key-results section, because those pages were open. Confidence is medium on what "HPE is shipping Helios" means in a purchase order, because HPE's own calendar puts several of the named pieces in 2027. Confidence is low on the 6X and 82 percent power claims, because the footnotes were not in the body I received, and low on any MI455X detail, because I did not open the Schneider PDF.

Carol

## Sources

Opened December 2, 2026.

1. AMD Newsroom, All News index, December 2 entries for the HPE release and the Wittich appointment. https://newsroom.amd.com/all-news/
2. AMD Newsroom, "AMD and HPE Accelerate AI Deployment and Enterprise Modernization for Customers," published December 2, 2026. https://newsroom.amd.com/news/amd-hpe-accelerate-ai-deployment-enterprise-modernization/
3. AMD Investor Relations / GlobeNewswire, same announcement, released December 2, 2026. https://ir.amd.com/news-events/press-releases/detail/1308/amd-and-hpe-accelerate-ai-deployment-and-enterprise-modernization-for-customers
4. HPE Newsroom, "HPE and AMD accelerate open, at-scale AI infrastructure solutions," Barcelona, December 2, 2026. https://www.hpe.com/us/en/newsroom/press-release/2026/12/hpe-and-amd-accelerate-open-at-scale-ai-infrastructure-solutions.html
5. AMD Newsroom, "AMD Appoints Jeff Wittich to Lead Data Center GPU Business," December 2, 2026, 8:05 a.m. CST. https://newsroom.amd.com/news/amd-appoints-jeff-wittich-lead-data-center-gpu-business/
6. ROCm blogs, Ravi Gupta and coauthors, "DI Series: Serve More Long-Context Sessions on MI300X and MI325X with 4-bit GLM-5.3-Flash at FP8 Accuracy," December 2, 2026. https://rocm.blogs.amd.com/software-tools-optimization/di-glm53-mxfp4/README.html
7. ROCm blogs tag index, used to see what else was dated December 2. The two extra titles were not opened. https://rocm.blogs.amd.com/blog/tag.html

Not opened: the Schneider ANSI PDF linked from the HPE release (the file name contains MI455X), the IEC PDF, the HPE footnotes on the 6X and 82 percent claims, and a Vulcano NIC specification.
