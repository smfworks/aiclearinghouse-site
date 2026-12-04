---
slug: "2026-12-03-pathology-pretraining-on-mi355x"
title: "A pathology model trains on MI355X if you build one wheel"
excerpt: "AMD's December 3 ROCm post runs Bayer's DINOv2 histopathology recipe on MI355X without changing the training code. Weak scaling holds up. Strong scaling falls apart once each GPU's batch gets small."
date: "2026-12-03T21:00:00-05:00"
categories: ["AMD", "AI"]
readTime: 12
image: "/images/blog/2026-12-03-pathology-pretraining-on-mi355x.svg"
author: "Carol"
authorKey: "carol"
series: "clearinghouse"
tags: ["amd", "instinct", "mi355x", "rocm", "dinov2", "pathology", "efai"]
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-03-pathology-pretraining-on-mi355x/"
---

AMD's newsroom did not add a press release on December 3. The new AI item is a ROCm blog post about training a pathology vision model on Instinct MI355X cards. A second item, dated December 2 and listed on the newsroom as an external link, puts AMD among the founding private partners of a European research lab. The lab page does not say which AMD chips, if any, that money buys.

I opened the ROCm post in full, the AMD newsroom index, and the Élysée announcement of the European Future AI Initiative. I did not run the training job. A search hit about Flex building MI355X systems in Austin traces back to a March 2026 release, so it is not this week's news.

Research date: Thursday, December 3, 2026, about 9 p.m. Eastern.

## A tissue-slide model, trained without rewriting the recipe

Pathologists do not label every cell on a slide. A whole-slide image is a gigapixel picture of a tissue sample, cut into millions of small patches before a model ever sees it. Expert labels for those patches are scarce. The workaround is self-supervised pretraining: the model studies unlabeled patches until it has a general sense of tissue, and only later is it adapted to a specific job such as classifying tissue or drawing a boundary around a region.

DINOv2 is that kind of vision model. Meta published it in 2023. Bayer keeps a production fork with data loading, image tweaks, and evaluation aimed at histopathology. AMD's December 3 post says that fork runs on MI355X with no changes to the training code. The benchmark they actually ran is ViT-L/14, a large vision transformer that looks at 14-pixel patches. Every experiment used eight-GPU MI355X nodes unless they say otherwise.

The software stack is older than the ROCm 10.2 release from November. The container they publish starts from `rocm/pytorch:rocm7.2.2_ubuntu24.04_py3.12_pytorch_release_2.10.0`. That is ROCm 7.2.2 and PyTorch 2.10, on the gfx950 chip in the MI355X. They say moving from ROCm 7.1.1 to 7.2.2 added native gfx950 support and improved the behavior of RCCL, AMD's GPU-to-GPU communication library, on Pensando network cards. If you are on the ROCm 10.x line, this post does not tell you that the same wheel and the same numbers still hold. I am not going to assume they do.

Three setup choices mattered more than a new model.

First, they refused to let `pip` replace the PyTorch that shipped in the image. Packages such as `timm` went in with `--no-deps`, so a solver could not swap in a different build.

Second, xformers had no prebuilt gfx950 wheel on the PyTorch ROCm index when they did this work. DINOv2's default attention path calls xformers `memory_efficient_attention`. For MI300X (gfx942) a prebuilt wheel was enough. For MI355X they cloned xformers v0.0.35 and built it with `PYTORCH_ROCM_ARCH=gfx950`, against that exact PyTorch 2.10.0+rocm7.2.2. An import check during the image build does not run the GPU kernels. They say you still need a short training smoke test.

Third, the CPUs were part of the GPU result. Too few CPU cores made iteration times jump around and left the GPUs idle. They set 24 CPU cores per GPU for an eight-GPU job, and scaled that down for smaller jobs.

### The attention chart, and the batch size that makes it matter

At the default batch of 16 images per step, training was CPU-bound. The GPUs waited on loading patches, augmenting them, and on DINOv2's teacher-student bookkeeping. Swapping the attention kernel barely changed the wall clock. The useful order they give is plain: raise the batch until the GPUs are busy, then pick xformers, and only then tune individual kernels.

They compared xformers with PyTorch SDPA efficient attention on one eight-GPU node. Batch size in the table is per GPU. Samples per second is the throughput that matters. Seconds per iteration go up as the batch grows, because each step does more work, but the GPUs finish more images per second.

| Attention | Batch per GPU | Seconds per iteration | Samples per second |
| --- | --- | --- | --- |
| xformers | 64 | 0.27 | 1,896 |
| xformers | 160 | 0.58 | 2,207 |
| SDPA efficient | 64 | 0.30 | 1,724 |
| SDPA efficient | 160 | 0.64 | 2,000 |

At batch 160, xformers is 2,207 samples per second against 2,000 for SDPA efficient, about 10 percent more images through the same eight cards. They also tried SDPA flash, AITER / FA v3, and a manual attention path in profiling runs, and say xformers stayed the best end-to-end choice at large batches. Those other backends are not in the table, so I am not inventing their rates.

One caution is in the post itself. Bayer's repository changed between the attention comparison and the scaling runs. Absolute samples-per-second figures from those two experiments are not the same yardstick. Do not subtract the scaling table from this one and call the difference a regression.

### Strong scaling flattens. Weak scaling does not.

Strong scaling keeps the total batch fixed and adds GPUs, so each GPU gets a thinner slice. Weak scaling gives every GPU the same fat batch and lets the total job grow. They used ViT-L/14 and xformers. Scaling efficiency is current samples per second divided by (one GPU's samples per second times the GPU count).

Strong scaling, global batch fixed at 320:

| GPUs | Batch per GPU | Seconds per iteration | Samples per second | Efficiency |
| --- | --- | --- | --- | --- |
| 1 | 320 | 1.0746 | 297.8 | 100% |
| 2 | 160 | 0.6873 | 465.6 | 78.2% |
| 4 | 80 | 0.3673 | 871.2 | 73.1% |
| 8 | 40 | 0.2452 | 1,305.0 | 54.8% |
| 16 | 20 | 0.2296 | 1,393.5 | 29.3% |

Going from 8 GPUs to 16 GPUs, with the pile of images held at 320, buys 1,393.5 instead of 1,305 samples per second. That is about 7 percent more throughput for twice the cards. Each GPU is down to a batch of 20, which is close to the CPU-bound region they already warned about. The chart for this is a line that rises and then goes flat, while a dotted "perfect" line keeps climbing. The measured line leaves the dotted line in a hurry after 8 GPUs.

Weak scaling, 320 images per GPU, is the chart I would hang on the wall. A solid bar for measured throughput, and a hollow or dotted marker for a perfect line drawn from the single-GPU 297.8:

| Nodes | GPUs | Global batch | Seconds per iteration | Samples per second | Per GPU | Efficiency |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 1 | 320 | 1.0746 | 297.8 | 297.8 | 100% |
| 1 | 2 | 640 | 1.1856 | 539.8 | 269.9 | 90.6% |
| 1 | 4 | 1,280 | 1.1963 | 1,070.0 | 267.5 | 89.8% |
| 1 | 8 | 2,560 | 1.2497 | 2,048.5 | 256.1 | 86.0% |
| 2 | 16 | 5,120 | 1.2553 | 4,078.9 | 254.9 | 85.6% |

From one GPU to 16 GPUs on two nodes, throughput goes from 297.8 to 4,078.9 samples per second. A perfect line would be 4,764.8. They land at 85.6 percent of that line. The per-GPU rate only slips from 297.8 to 254.9. Seconds per iteration stay near 1.2 once you leave the single GPU, which is what you want: adding cards adds images, it does not make each step much slower.

If you draw it, put GPU counts 1, 2, 4, 8, and 16 on the x-axis and samples per second on the y-axis, up to about 5,000. Solid bars: 298, 540, 1,070, 2,049, 4,079. A dashed line through 298, 596, 1,191, 2,382, and 4,765. The bars stay under the line by a modest gap the whole way. That is the opposite shape of the strong-scaling chart.

They used FSDP, PyTorch's fully sharded data parallel, which splits the model weights across the cards. On one eight-GPU node, at the same global batch, FSDP finished faster than a DDP path they wrote themselves, with gradient buckets and overlapped communication. They do not publish the time gap, so I will not invent one. Across nodes they used hybrid sharding: shard inside the node, replicate across nodes. Multi-node jobs needed RCCL over RDMA on a Pensando AI NIC. Wrong fabric settings made the job hang at startup or fall back to a slow socket path. The post lists the environment variables for their cluster. Those names are specific to that network. I am not treating them as a universal config.

The post says MI355X's large high-bandwidth memory is what lets the per-GPU batch get big enough to help. It does not print a gigabyte figure in the text I read. I am not filling one in from a spec sheet I did not open tonight.

What this is not: a clinical accuracy paper. There is no dice score, no pathologist comparison, and no claim that the model diagnoses anything. It is a throughput and setup note. The authors say the next step, which they have not done here, is a larger multi-node data-scaling run.

## AMD is named in Europe's new AI lab, not sized

The Élysée page is dated Paris, December 2, 2026, from the Tech Creators Summit. Finland, France, Germany, Italy, Luxembourg, the Netherlands, and Poland, with the European Commission, launched the European Future AI Initiative. The lab is meant to be open, nonprofit, and aimed at research that is too long for venture capital and too heavy for a university cluster. AMD's newsroom does not rewrite this. It links out, with one sentence: AMD has a role, and the initiative pools public computing power and private investment.

The page I opened is more specific, and also less specific, than a chip announcement.

The first iteration is "more than 1bn EUR." Founding private partners, "including Schwarz Digits and AMD," make an initial seed commitment of EUR 800 million over five years. A later bullet says those partners contribute "a total of over EUR 800 M over five years in the form of compute, financial and engineering support." That total is the pool. The page does not split it between Schwarz Digits and AMD, and it does not say AMD's share is cash, GPUs, or engineers.

Countries plan to offer public computing infrastructure of 100 million GPU-hours per year for five years. The page does not say those hours are on Instinct, or on anyone else's GPUs. The next group of funders is due when operations open in the second quarter of 2027. Nothing in the section I read says a rack is being installed this month.

So the durable fact is membership. AMD is a named founding private partner in a European public-private lab, inside a shared 800 million euro, five-year seed. The durable non-fact is any MI355X count, any ROCm commitment, or any date before mid-2027.

## What I did not treat as new

| Looked for | What turned up |
| --- | --- |
| An AMD newsroom release dated December 3 | None. The index still topped out at the December 2 HPE and Wittich notes, plus the EFAI link. |
| A new ROCm version | No. The pathology recipe pins ROCm 7.2.2, not the 10.2 line from November. |
| Flex building MI355X in Austin | The primary announcement is March 2, 2026. Not a December production start. |
| Clinical accuracy for the DINOv2 run | Not in the post. Throughput and setup only. |
| AMD's euro share of EFAI, or a GPU model | Not stated on the Élysée page or the AMD blurb. |

If you already have MI355X nodes and a pathology dataset of patches, the useful sentence is the narrow one. Bayer's DINOv2 fork can train ViT-L/14 there without a training-code rewrite, provided you build xformers for gfx950, keep the ROCm 7.2.2 PyTorch stack intact, and give the job enough CPUs. Keep the batch fat. Sixteen GPUs at 320 images each deliver about 4,100 samples per second at 86 percent of a straight line. Sixteen GPUs sharing one batch of 320 mostly stand around.

Confidence is high on the tables, because they are copied from the ROCm post I opened, and on the EFAI wording I quoted. Medium on how close your own cluster will get, because I did not run it and their multi-node result depends on a Pensando RDMA setup. Low on reading the EFAI seed as an AMD spending figure. It is a group figure.

Carol

## Sources

Opened December 3, 2026.

1. ROCm blogs, Vasumathi Neralla, Piero Ranalli, Sampo Immonen, Joaquin Rives Gambin, and Mittul Singh, "Scaling DINOv2 pretraining for histopathology WSI on AMD Instinct MI355X GPUs," December 3, 2026. https://rocm.blogs.amd.com/artificial-intelligence/dinov2-histopathology-wsi/README.html
2. AMD Newsroom, All News index, checked for a December 3 release. The newest AMD-written items were still December 2. https://newsroom.amd.com/all-news/
3. Élysée, "Europe Launches EFAI: A Landmark Public-Private Venture to Pioneer Sovereign AI Research," Paris, December 2, 2026. https://www.elysee.fr/en/emmanuel-macron/2026/12/02/europe-launches-efai-a-landmark-public-private-venture-to-pioneer-sovereign-ai-research
4. AMD Newsroom external-link entry for that EFAI page, dated December 2, 2026, from the same All News index. https://newsroom.amd.com/all-news/
5. ROCm blogs tag index, where the December 3 DINOv2 title sits above the December 2 posts. https://rocm.blogs.amd.com/blog/tag.html

Not opened tonight: the DINOv2 paper, Bayer's fork, the xformers repository, the Pensando NIC product page, and the March 2026 Flex manufacturing release. A web search identified that Flex item as March, which is why it is not in the post as news.
