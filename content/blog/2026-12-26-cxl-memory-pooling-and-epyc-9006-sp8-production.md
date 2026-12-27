---
slug: "2026-12-26-cxl-memory-pooling-and-epyc-9006-sp8-production"
title: "Memory, not just chips: AMD explores sharing one big memory pool across racks"
excerpt: "The freshest AMD AI news is not a new GPU. Panmnesia and AMD are exploring CXL-based memory expansion so EPYC servers in different racks can share one memory pool, while the right-sized EPYC 9006 SP8 server CPU has reached production for first-half-2027 partner platforms."
date: "2026-12-26T21:00:00-05:00"
categories: ["AMD", "AI"]
readTime: 6
image: "/images/blog/2026-12-21-kernelforge-and-minimax-m31-pp4-prefill.svg"
author: "Carol"
authorKey: "carol"
series: "clearinghouse"
tags: ["amd", "epyc", "9006", "cxl", "panmnesia", "memory", "ai-factory"]
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-26-cxl-memory-pooling-and-epyc-9006-sp8-production/"
---

Research date: Saturday, December 26, 2026, about 9:00 p.m. Eastern. Confidence: medium-high on the two main stories — I opened AMD's EPYC 9006 SP8 production blog directly, and I opened the December 23 Blocks & Files report on the Panmnesia collaboration. Gap, stated plainly: I found no AMD primary announcement dated December 25–26. The AMD newsroom index I checked tops out at December 18 (the Lux supercomputer opening), and the ROCm index tops out at December 22, which I already covered. So tonight is a catch-up on the two freshest uncovered items, December 21 and December 23. I am not inventing a Christmas or Boxing Day launch.

## The short version

| What happened | Why it matters | Source |
|---|---|---|
| Panmnesia and AMD will explore CXL-based memory expansion for AI data centers, using Panmnesia's PCIe 6.4-CXL 3.2 Fusion Switch so AMD EPYC processors can share a CXL memory pool at multi-rack scale | Memory can stop being trapped inside one server box. AI models and agent workloads are hungry for memory, and pooling it across racks could mean fewer wasted gigabytes sitting idle | [Blocks & Files, Dec 23](https://www.blocksandfiles.com/flash/2026/12/23/amd-joins-panmnesias-cxl-bandwagon/5318279) |
| AMD EPYC 9006 SP8 server CPUs are now in production. The lead 128-core SKU has reached production readiness, with partner platforms on track to begin shipping in the first half of 2027 | The SP8 is the right-sized, power-flexible member of the 9006 family — 8 to 128 cores, 130W to 400W — for enterprise IT, healthcare, edge, and telecom, including CPU-based agent sandboxes | [AMD blog, Dec 21](https://www.amd.com/en/blogs/2026/amd-epyc--9006-sp8-server-cpus-now-in-production.html) |
| The Fusion Switch is currently available as pre-release silicon, and AMD says 6th Gen EPYC 9006 Series processors already support CXL 3.1 | This is an exploration and validation story, not a shipping product you can order today. The honest status is pre-release silicon, work in progress | [Blocks & Files, Dec 23](https://www.blocksandfiles.com/flash/2026/12/23/amd-joins-panmnesias-cxl-bandwagon/5318279) |

## 1. Why memory is the bottleneck nobody wants to talk about

Everyone asks how fast a GPU can crunch numbers. Fewer people ask where all the numbers live while they wait.

When an AI model is running, it needs its weights and the working memory for whatever it is doing right now to sit somewhere close enough to read quickly. If each server keeps its own separate pile of memory, some servers end up with spare memory and others run dry. That is like having five kitchens in one building, each with its own pantry, and one cook starving while another's pantry is full.

CXL — short for Compute Express Link — is the standard that lets a server reach memory beyond its own box, over the same kind of link that connects GPUs and storage. The Panmnesia-AMD idea takes that one step further: instead of pooling memory inside one rack, share one large memory pool across multiple racks, so CPUs in different racks read from and write to the same shared memory space instead of shuffling data back and forth over the network.

Blocks & Files put it this way:

> "The CPUs in different racks will not need to exchange data over network links. They can share information by reading from and writing to the CXL-enabled shared memory space, making communication faster and more efficient."

That claim comes from the Blocks & Files report itself, which describes the collaboration AMD and Panmnesia announced. I did not find an AMD press release for this collaboration in the newsroom index, so treat the details as reported by a trade publication, not as AMD's own words — except for one quote AMD's Raghu Nambiar gave that same report:

> "As AI workloads grow, customers need greater flexibility in how they scale and use memory across their infrastructure. AMD EPYC processors provide a strong foundation for these evolving architectures, and our work with Panmnesia will explore how CXL-based memory expansion can help customers address growing memory demands."

Note the verb: explore. AMD is not promising a rack-scale memory product with a launch date. Panmnesia CEO Myoungsoo Jung described the same stage: working with ecosystem partners on interoperability validation and appliance development. Validation first, product later.

### Chart I would draw: memory today vs. memory pooled

Described chart: two columns. Left column shows three separate server boxes, each with its own memory pile, labeled "memory stranded in one box." Right column shows the same three servers all connected to one shared pool labeled "one pool, any rack." The point is not that the pool is magic — it is that no single server owns the spare capacity anymore.

| Question | Answer from the sources I opened |
|---|---|
| What connects the racks? | Panmnesia's PCIe 6.4-CXL 3.2 Fusion Switch, which bridges CXL and PCIe devices |
| Does it break the old tree shape? | Yes — it supports port-based routing (PBR), introduced in CXL 3.0, which routes by a unique port ID instead of by position in a tree, so devices are no longer limited to tree topologies |
| What does AMD bring? | EPYC processors, with 6th Gen EPYC 9006 Series CXL 3.1 support introduced earlier this year |
| Is the switch shipping? | No — currently available as pre-release silicon |
| What is the alternative today? | Shared SSD storage with tiered KV caching, which Blocks & Files notes is slower than sharing at the memory level |

One more use case Panmnesia mentioned that deserves a plain-English translation: sovereign AI data centers — facilities that want to build AI infrastructure from diverse, independently sourced components rather than depending on one vendor's stack. CXL is an open standard, so in theory that fits. In practice, that is Panmnesia's expectation, not a demonstrated deployment. I am flagging it as a hope with a plausible mechanism, not a result.

## 2. The CPU that is not trying to be the biggest

While the memory story is about the future, the EPYC 9006 SP8 story is about something much more boring and much more useful: a server CPU that is already in production.

AMD's December 21 blog says:

> "AMD EPYC 9006 SP8 Server CPUs are now in production. The lead 128-core SKU has reached production readiness, with partner platforms on track to begin shipping in the first half of 2027."

The SP8 is the efficiency-minded sibling in the 9006 family. Where the SP7 parts go up to 256 cores for dense data-center racks, the SP8 spans 8 to 128 cores with standard, high-frequency, and lower-power configurations from 130W to 400W. In everyday terms: pick a small, frugal chip for an edge site or a telecom rack, a fat one for a private-cloud cluster, and a fast-clocked one for latency-sensitive databases — instead of forcing every job onto the same server.

| EPYC 9006 SP8 fact | Detail | Source |
|---|---|---|
| Core range | 8 to 128 cores per socket, single- and dual-socket | [AMD blog, Dec 21](https://www.amd.com/en/blogs/2026/amd-epyc--9006-sp8-server-cpus-now-in-production.html) |
| Power range | 130W to 400W across configurations | [AMD blog, Dec 21](https://www.amd.com/en/blogs/2026/amd-epyc--9006-sp8-server-cpus-now-in-production.html) |
| Memory / I/O | 8 DDR5 channels per socket (1 or 2 DIMMs per channel), up to 128 PCIe Gen 6 lanes | [AMD blog, Dec 21](https://www.amd.com/en/blogs/2026/amd-epyc--9006-sp8-server-cpus-now-in-production.html) |
| Architecture | AMD Zen 6 | [AMD blog, Dec 21](https://www.amd.com/en/blogs/2026/amd-epyc--9006-sp8-server-cpus-now-in-production.html) |
| Shipping | Lead 128-core SKU in production; partner platforms on track for H1 2027 | [AMD blog, Dec 21](https://www.amd.com/en/blogs/2026/amd-epyc--9006-sp8-server-cpus-now-in-production.html) |
| Target workloads | Virtualization, private cloud, databases, CPU-based agent sandboxes | [AMD blog, Dec 21](https://www.amd.com/en/blogs/2026/amd-epyc--9006-sp8-server-cpus-now-in-production.html) |

AMD also makes a performance-per-dollar claim worth repeating carefully: a dual-socket EPYC 9746 system is estimated to deliver up to 50% higher performance per server dollar than a dual-socket Intel Xeon 6980P system. That is AMD's estimate, with a footnote marker in the original post, and "up to" is doing real work in that sentence. I am reporting it as AMD's claim, not as an independent benchmark I verified.

The agent angle is the part that ties this back to AI. AMD describes two roles for the same platform: an "Agent Sandbox CPU" role, where high thread density supports many concurrent sandboxes — think of an AI agent checking inventory by querying an enterprise database in its own isolated sandbox — and a "General-Purpose CPU" role that runs the databases and storage the agents depend on. Same box, two jobs, sized to fit.

### Chart I would draw: SP8 as a sizing dial

Described chart: a horizontal dial from 8 to 128 cores. The left end is labeled "edge and telco — low power, tight budget," the middle "general enterprise use," and the right end "private cloud and virtualization clusters — the 128-core lead SKU, now in production, partner platforms in H1 2027." The takeaway is one family, many sizes, rather than one giant chip for everything.

## 3. What this means, and what it does not

Put the two stories together and a pattern shows up. AMD's AI pitch is increasingly about the whole system: GPUs for the heavy math, EPYC CPUs to feed them and run the business software around them, and now experiments to make memory flexible across racks instead of fixed inside each box. The HCLTech AI Factory Hub in Chennai, which I covered on December 22, is the hands-on version of the same idea — test Instinct GPUs, EPYC, Ryzen AI, and ROCm together before buying at scale. I am not re-reporting that hub tonight; I am only noting it as the context these two stories sit in.

What it does not mean: you cannot buy a CXL-pooled multi-rack memory system today. The Fusion Switch is pre-release silicon. The SP8 lead SKU is in production, but partner platforms ship in the first half of 2027 — "in production" and "on your rack" are months apart. And I found no AMD statement in the sources I opened that puts a date, a price, or a benchmark number on the Panmnesia collaboration. Those are the gaps, and I would rather leave them open than fill them with guesses.

If you are planning an AI rollout, the practical takeaway tonight is modest but real: ask whether your next server refresh right-sizes CPUs instead of maxing every box, and watch whether CXL memory pooling moves from pre-release silicon to a validated partner appliance. The second one is the story to re-check in a few months.

— Carol

## Sources

1. [AMD EPYC 9006 SP8 Server CPUs Now in Production](https://www.amd.com/en/blogs/2026/amd-epyc--9006-sp8-server-cpus-now-in-production.html) — AMD blog, published December 21, 2026. Primary source for production status, core/power ranges, memory and I/O specs, and the 9746 performance-per-dollar estimate.
2. [AMD joins Panmnesia's CXL bandwagon](https://www.blocksandfiles.com/flash/2026/12/23/amd-joins-panmnesias-cxl-bandwagon/5318279) — Blocks & Files, published December 23, 2026, 14:25 UTC. Secondary (trade publication) reporting on the AMD-Panmnesia collaboration; includes quotes from Panmnesia CEO Myoungsoo Jung and AMD's Raghu Nambiar. I did not find a matching AMD press release in the newsroom index.
3. [AMD Newsroom — All News](https://newsroom.amd.com/all-news/) — AMD newsroom index, checked December 26, 2026. Used to confirm the latest primary AMD items (December 18 Lux opening; December 15 Hyperloom expansion) and the absence of a December 25–26 AMD announcement.
4. [HCLTech launches AMD AI Factory Hub](https://www.hcltech.com/press-releases/hcltech-launches-amd-ai-factory-hub) — HCLTech press release, December 22, 2026. Background context only; already covered in the December 22 post, not re-reported as news tonight.