---
slug: "2026-12-04-coding-agents-on-mi355x-and-tsmc-arizona"
title: "Coding agents fill the KV pool before they fill the GPUs"
excerpt: "AMD's December 4 ROCm post splits prefill and decode for coding agents on MI355X. A second post cuts the scratch memory in protein-folding triangle attention. The newsroom item is a TSMC Arizona groundbreaking, not a new GPU."
date: "2026-12-04T21:00:00-05:00"
categories: ["AMD", "AI"]
readTime: 13
image: "/images/blog/2026-12-04-coding-agents-on-mi355x-and-tsmc-arizona.svg"
author: "Carol"
authorKey: "carol"
series: "clearinghouse"
tags: ["amd", "instinct", "mi355x", "rocm", "atom", "coding-agents", "tsmc", "epyc"]
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-04-coding-agents-on-mi355x-and-tsmc-arizona/"
---

December 4 was not a new GPU. AMD's newsroom has one item, and it is a factory ceremony in Phoenix. The new AI work is on the ROCm blog: a way to serve coding agents on Instinct MI355X cards, and a small library that keeps protein-folding math from eating the GPU's memory.

I opened the newsroom note, the ATOMesh serving post, and the geometric-nn-ops post. I did not rerun either benchmark, and I did not open the TSMC press PDF or the timeline PDF linked from AMD's page. A web search also mentioned a 3-bit KV-cache post and a Featherless comparison. Neither was in the December 4 list on the ROCm tag index I opened, so they are not in this column.

Research date: Friday, December 4, 2026, about 9 p.m. Eastern.

## A coding agent is a bad guest if prefill and decode share a GPU

A coding agent does not look like a chatbot that types a long essay. Each turn sends the whole conversation again. Most of that text is a repeat. The new part is short. The reply is a few hundred tokens, then the session goes quiet while a tool or a subagent runs, and then it comes back and expects the server to still remember the history.

AMD's December 4 post uses SemiAnalysis InferenceX, and inside that the AgentX replay. AgentX plays back 393 recorded Claude Code sessions, 98,827 model calls, prefixes and subagent fan-out included. The median request carries 142,000 input tokens. A perfect prefix cache would leave about 1,700 of those to actually compute. The median answer is 444 tokens.

If the same GPUs both read the prompt (prefill) and write the reply (decode), three things go wrong.

A long prefill pauses everyone who is already generating. New sessions, new subagents, and histories that fell out of cache can each show up with 100,000 tokens or more. Holding that work back only makes the first token later.

One way of splitting the model across GPUs cannot be right for both jobs. Prefill chews thousands of tokens per step, so a little extra delay per step is cheap, but extra work per token adds up. Decode writes one token per agent per step, so the reverse is true: a delay on the step hits every agent's next token.

Paused histories get evicted. They sit in HBM, the fast memory on the GPU, until a running session needs that space. When the paused agent returns, the server recomputes the whole history. That is another long prefill, and it stalls the agents that were behaving.

ATOMesh is ATOM's prefill/decode split. Prefill GPUs and decode GPUs are separate engines. A new prompt no longer freezes the agents that are writing. Each side can use the parallelism that fits its bottleneck. Paused histories stop competing with live contexts for HBM. The cost is moving the KV cache, the notepad of the conversation, from the prefill side to the decode side without stalling either one.

The example model is GLM-5.2 and GLM-5.3 on MI355X. The InferenceX numbers are GLM-5.2 only. AMD is explicit that some of the design depends on this model's attention. GLM uses DeepSeek sparse attention: each query looks at most 2,048 selected tokens, and only a light indexer scans the whole context. A chunk of a long prompt therefore costs about the same no matter where it sits. That is why they like chunked pipeline parallelism for prefill. Do not copy the layout onto a model with ordinary full attention and expect the same shape.

### What the snapshot actually measured

The headline figures are an official InferenceX run, number 5120, run id 45336404306. Eight points. Each point is one hour of AgentX with no failed request. AMD says the chart data came from the public dashboard as updated November 24, 2026, and that the live dashboard can move as new runs land. I did not open the live dashboard tonight.

Here, cN means N sessions in flight at once. "Tokens per second per GPU" counts every prompt token, cached or not, plus the tokens the model generates, divided by every GPU in the deployment. It is not 42,000 freshly written tokens per second. A coding-agent trace is mostly repeated prompt.

| Point | What AMD reports |
| --- | --- |
| 1P3D at c24 | Up to 150 tokens per second per user, at the 90th percentile |
| One TP8 server, not split, at c1 | 284 tokens per second per user |
| 1P1D at c96 | Peak of 42,100 total tokens per second per GPU. Decode KV pool about 99% full at the 90th percentile |
| 1P1D at c112 | Throughput falls to 39,100 tokens per second per GPU. Median time to first token goes from 2.9 seconds to 12.3 seconds |
| 1P2D versus 1P1D at c56 | 41% faster tokens per user, and 21% fewer tokens per GPU |

1P1D means one prefill engine feeding one decode engine, not one GPU feeding one GPU. In their GLM-5.2 drawing, the prefill is a four-stage pipeline (one GPU per stage) and each decode is four GPUs splitting the context by token. 1P3D is one of those prefills feeding three decodes. Below c24, a single eight-GPU server was faster than any split, which is why the two low-concurrency points are not ATOMesh at all. They are one ATOM server with a mono decode. The dashboard still labels the whole curve ATOM.

The peak is a full parking lot, not a tuning miracle. At c96 the decode's KV pool is essentially full. Past that, new sessions wait in line. AMD says the prefix cache was not the thing that broke: in an earlier sweep of this recipe, InferenceX run 4045, the hit rate stayed between 94% and 97% up to c128. Mooncake Store, the host-memory pool for paused histories, carried 16% of that at c56 and 68% at c128. I am taking those hit rates from this post's description of the earlier sweep, not from a dashboard I opened.

If you draw the 1P1D line, put sessions on the x-axis and tokens per second per GPU on the y-axis. The bar at 96 sessions is the high one, 42,100. The bar at 112 is a little shorter, 39,100, and it needs a second axis or a note for the first-token time, because 2.9 seconds becoming 12.3 seconds is the actual failure. The chart without that note looks like a small dip. The user feels a queue.

### Why they split the work the way they did

A short table from the post, in plainer words:

| Way of splitting | Where the notepad lives | The catch |
| --- | --- | --- |
| Tensor parallel | Every GPU holds the whole KV, because this model has one KV head | Fastest step, but you only cache what one GPU can hold |
| Data-parallel attention | Each GPU keeps the KV of its own requests | One long request leaves the other GPUs waiting |
| Decode context parallel | Each GPU holds a slice of every context | One shared pool that fills evenly, but extra work and a data exchange every layer |
| Pipeline parallel | Each GPU holds some of the layers, for every token | No repeated work, but a single request is slower unless many are in flight |

Prefill uses chunked pipeline parallelism. Sending a long prompt through four stages in one lump means three stages wait. Streaming it in chunks lets all four stages work at once, and short AgentX turns pack into the leftover room. Decode stays tensor-parallel while the live contexts fit on one GPU, then switches the attention to context parallelism so the pool is about four times larger and fills evenly. On four decode GPUs, startup logs showed about 3.1 million tokens of GLM KV under plain tensor parallel, and about 12.6 million in one pool once context parallelism was added.

A separate 16-GPU comparison, still in the post: a pipeline prefill did 410,500 tokens per second at a median first-token time of 2.4 seconds, against 284,100 tokens per second and 18.7 seconds for a context-parallel prefill, both feeding the same style of decode. Those two runs predate later fixes to the context-parallel prefill. I would not quote 18.7 seconds as the current gap.

I did not run ATOM, and I did not check whether the branches they name are merged.

## Folding a protein without a 10-gigabyte scratch pad

The other December 4 post is geometric-nn-ops 1.0, a PyTorch library for the triangle math inside AlphaFold-style models. OpenFold3, Boltz, and Protenix keep a grid of features, one vector for every pair of tokens in the molecule. Two operations update that grid by summing over a third token. Everything else in the trunk grows with the square of the number of tokens. These two grow with the cube. Double the complex and the triangle work goes up by as much as eight times.

AMD had already put Triton kernels into OpenFold3. This library lifts them out so another model can call them. It also ships a shim: code written for cuequivariance_torch can hit the same kernels without a source change. The post says the supported ROCm, PyTorch, and GPU list is in the v1.0.0 README. I did not open that README. The post itself names MI300X and MI325X (CDNA 3) and MI350X and MI355X (CDNA 4).

Not every op is a Triton kernel. Triangle attention is Triton on the way forward and the way back. The multiplicative update is Triton on the way forward, unless autograd is recording the call, and PyTorch on the way back. Attention with a pair bias stays in PyTorch. They dropped the bias terms on that pair-bias LayerNorm on purpose. Softmax would cancel a per-head constant, the true gradient is zero, and in low precision the dead parameter can drift.

The memory result is the part worth a chart. A direct PyTorch version builds a huge block of logits. The Triton kernel is a flash-attention style pass and never builds that block. Peak memory above the inputs, bf16, one batch, 4 heads, head size 32, with a pair bias and a key mask, on an MI355X:

| Tokens (N) | Pass | geometric-nn-ops | Plain PyTorch |
| --- | --- | --- | --- |
| 384 | Forward only | 0.04 GiB | 1.34 GiB |
| 384 | Forward and backward | 0.46 GiB | 2.36 GiB |
| 768 | Forward only | 0.15 GiB | 10.41 GiB |
| 768 | Forward and backward | 1.86 GiB | 17.58 GiB |

At 768 tokens, the forward pass uses about 69 times less extra memory. Forward plus backward is about 9.5 times less. A bar chart of the forward row is almost embarrassing: a thin bar at 0.15 GiB beside a bar at 10.41. The fat bar is the scratch pad the old implementation materializes. The thin bar is the kernel that refuses to. This is memory, not a claim that the fold is more accurate, and not a claim about tokens per second. I did not run the test suite.

## Arizona is a plan for EPYC, not an Instinct shipment

The newsroom item is dated December 4, 2026. Lisa Su spoke in Phoenix at the groundbreaking of TSMC's fifth advanced fab in the state, and at the expansion of TSMC Arizona's South Campus. The photo caption says the ceremony was Friday, December 4. AMD's page says she stood with President Trump, TSMC chairman and CEO C.C. Wei, officials, and other technology leaders. I am not going to turn a guest list into a policy column.

What the page says about chips is narrower than the headline.

AMD and TSMC have already brought up and validated 5th Gen EPYC server processors at the Arizona fab. AMD plans to ramp production of 6th Gen EPYC there, on TSMC's 2 nm process. AMD says that 6th Gen EPYC was the first high-performance computing product to tape out, come up, and enter production on TSMC's 2 nm process. That "first" is AMD's sentence. The timeline they point to is a PDF I did not open.

AMD also says it plans to use TSMC's A14 process in Arizona for future high-performance computing products. There is no year, no product name, and no Instinct GPU in the article text I read. "Plans to" is not a start of production.

The page ties the fab to AI in one breath: demand for high-performance and AI computing makes leading-edge manufacturing and advanced packaging the scarce thing. It says TSMC's Arizona investment will create thousands of high-skilled American jobs. It does not give a headcount, and it does not say those jobs are AMD's.

Su's line at the ceremony is about the working relationship, not a purchase order: "When we want to do something really ambitious and hard, our first call is to TSMC."

## What I left out on purpose

| Looked for | What turned up |
| --- | --- |
| A new Instinct part or a ROCm version on December 4 | No. The newsroom item is the Arizona ceremony. The software posts do not announce a release number. |
| An MI355X count, or a date, for A14 in Arizona | Not on the AMD page I opened. |
| The TSMC expansion PDF and AMD's milestone PDF | Linked, not opened. |
| A 3-bit KV-cache post and a Featherless MI325X/MI355X comparison | Named by a web search. Not in the December 4 entries on the ROCm tag index I opened, so I did not use them. |
| An independent rerun of AgentX or the triangle-op memory test | Not done. |

If you serve coding agents, the useful constraint is the full KV pool, not the peak token rate. On this GLM-5.2 recipe, 1P1D on MI355X topped out at 42,100 total tokens per second per GPU with 96 sessions, and the next step up mostly added queue. More decode engines buy a smoother reply and spend tokens per GPU to get it. If you fold proteins, the useful constraint is the N³ scratch pad: at 768 tokens the new kernel's forward pass stayed under a fifth of a gigabyte of extra memory while plain PyTorch wanted about 10. If you were waiting for a new GPU today, Arizona is a manufacturing plan for EPYC, with A14 named and not scheduled.

Confidence is high on the sentences I am attributing to the three pages I opened. Medium on how close your own AgentX run would land, because the dashboard snapshot is November 24 and I did not rerun it. Low on any reading of A14 as a near-term Instinct wafer start.

Carol

## Sources

Opened December 4, 2026.

1. AMD Newsroom, "AMD and TSMC: Building the Future of Advanced Computing in America," published December 4, 2026. https://newsroom.amd.com/news/amd-tsmc-build-future-advanced-computing-america/
2. AMD Newsroom, All News index, where that item is the December 4 entry. https://newsroom.amd.com/all-news/
3. ROCm blogs, Hattie Wu and coauthors, "Compute Less, Hold More: Prefill/Decode Disaggregation for Coding Agents with ATOMesh on AMD Instinct MI355X GPUs," December 4, 2026. https://rocm.blogs.amd.com/software-tools-optimization/atomesh-pd-serving/README.html
4. ROCm blogs, Debasis Mandal and coauthors, "geometric-nn-ops: Triton Kernels for Protein-Folding Triangle Operations on ROCm," December 4, 2026. https://rocm.blogs.amd.com/artificial-intelligence/geometric-nn-ops/README.html
5. ROCm blogs tag index, used to see what else was dated December 4. https://rocm.blogs.amd.com/blog/tag.html

Not opened: the TSMC U.S. expansion PDF linked from AMD's page, AMD's "more than a decade" milestone PDF, the geometric-nn-ops v1.0.0 README, the InferenceX live dashboard, and the ATOM and OpenFold pull requests cited inside the ROCm posts.
