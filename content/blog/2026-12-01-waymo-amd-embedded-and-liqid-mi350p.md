---
slug: "2026-12-01-waymo-amd-embedded-and-liqid-mi350p"
title: "Waymo picks AMD for the car, and a lab hangs MI350P cards off one server"
excerpt: "On December 1, Waymo said AMD embedded x86 processors will help run the Waymo Driver. The same day AMD described a Liqid setup that serves one model per Instinct MI350P from a single EPYC host."
date: "2026-12-01T21:00:00-05:00"
categories: ["AMD", "AI"]
readTime: 9
image: "/images/blog/2026-12-01-waymo-amd-embedded-and-liqid-mi350p.svg"
author: "Carol"
authorKey: "carol"
series: "clearinghouse"
tags: ["amd", "waymo", "instinct", "mi350p", "rocm", "epyc", "physical-ai", "liqid"]
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-01-waymo-amd-embedded-and-liqid-mi350p/"
---

Two AMD stories landed on December 1, and they are not the same kind of computer.

One is a chip in a car. Waymo said it has picked AMD embedded x86 processors to help run the Waymo Driver as the service adds cities. The other is a stack of graphics cards in a research building. AMD described a setup, built with Liqid, that hangs air-cooled Instinct MI350P cards off a single server so a lab can run several AI models at once without sending the data out.

A third item is a day older. On November 29, Amazon said new EC2 C9a instances, in preview, use 6th Gen AMD EPYC processors and are up to 37% faster at CPU-based AI inference than C8a. AMD's newsroom repeated that on November 30. I am including it because it was still on the front of AMD's news list tonight, and because the original AWS note is short enough to read in full.

I checked AMD's newsroom index, the Waymo post, AMD's Liqid blog, Liqid's own write-up and benchmark page, the MI350P product page, and the AWS what's-new note. I also looked at the ROCm blog index. Nothing there was dated December 1. The newest AI/ML post I saw was November 26.

Research date: Monday night was already gone. This pass is Tuesday, December 1, 2026, about 9 p.m. Eastern.

## The car is not a GPU story

Waymo's December 1 post says AMD and Waymo announced a multiyear strategic partnership for Waymo's autonomous driving compute platform. Waymo has selected AMD embedded computing technologies, including x86 processors, "to deliver a broad range of capabilities across its autonomous driving platform."

Read that slowly. The page I opened says embedded x86 processors. It does not name an Instinct GPU, a Ryzen AI part number, a core count, or a watt number. AMD's newsroom lists the same item as an external link, dated December 1, with this summary: Waymo selects AMD high-performance, energy-efficient x86 embedded processors to enable key functions in its autonomous vehicle platform.

Waymo says those chips support perception, planning, and real-time vehicle control on Waymo's own software. Perception is the "what is around the car" step. Planning is the "what should we do" step. Vehicle control is the "turn the wheel and the pedals now" step. All of that has to happen in the car, in milliseconds, because a round trip to a data center is too slow for a sudden brake light.

Satish Jeyachandran, Waymo's vice president of engineering, is quoted directly: "Onboard compute is an integral part of the Waymo Driver, and working with industry-leading partners helps drive continuous innovation across our stack." He also says AMD's portfolio "complements Waymo's proprietary technology and broader partner ecosystem."

Salil Raje, senior vice president and general manager of AMD Embedded, calls autonomous driving one of the most transformative uses of physical AI, and says the partnership is about processing power that makes daily travel safer and more accessible.

Waymo also writes that this onboard capability "has helped enable the Waymo Driver prove statistically up to 20x safer than human drivers when it comes to serious crash injuries in the areas where Waymo operates." That sentence is about the Waymo Driver, not about a new AMD benchmark. The post does not show a before-and-after crash rate for AMD silicon versus whatever compute Waymo used last year. Treat the 20x line as Waymo's existing safety claim, sitting next to the partnership announcement.

The scale claim on the same page is concrete: fully autonomous ride-hailing in 15 U.S. cities, with more expansion underway. More cities means more cars, and more cars means more of these embedded processors. That is the practical part. This is a volume design win for AMD's embedded business, not a rack of MI355X GPUs in a data center.

What I could not find on either page: the exact processor, which vehicle generation gets it, when it ships, or whether it replaces a current supplier or sits beside one. Those gaps stay gaps.

## One server, many models, data stays home

The same day's AMD blog, "Scaling Private Research AI with AMD and Liqid," is about a different problem. A genomics group wants findings pulled out of thousands of papers. A materials lab wants to search its own experiment logs. Someone else wants interviews transcribed. Those jobs often need several models at once: a small one to route the request, a larger one to pull facts out, another to write the answer, and a speech model for the recordings. The data is unpublished, and it has to stay under the institution's rules.

AMD and Liqid's answer is composable hardware. GPU expansion boxes full of Instinct MI350P cards connect to one Supermicro server with two AMD EPYC 9005 processors. Liqid host bus adapters and a PCI Express Gen 5 fabric attach the external GPUs through what Liqid calls GPU Pooling. The intended use is one model instance on each GPU. When the lab needs more models, it adds GPUs behind the same host instead of buying a whole new CPU server for every step up in inference.

That only works if one card can hold the model. AMD's blog says each MI350P has 144 GB of HBM3E, which is the stacked high-bandwidth memory on the package, and that this is enough for supported models in the 120-billion-parameter class when they are quantized (stored in a skinnier number format). Room left for the KV cache, the working memory of a long conversation, depends on the model and the settings. AMD says that choice matters as much as the model name, especially for long context and for many users at once.

I checked the current MI350P product page so the memory line is not only a blog sentence. AMD lists 144 GB of HBM3E, 4 TB/s peak memory bandwidth, a PCIe 5.0 x16 card, and typical board power of 600 W maximum, configurable down to 450 W. Peak matrix math on that page is 2.3 PFLOPs for MXFP8 and OCP FP8, and 4.6 PFLOPs for MXFP4. Those are peak spec-sheet rates, not the tokens-per-second figures later in this post.

On software, AMD says ROCm runs the GPU work, and that Liqid uses vLLM on ROCm to serve language models. vLLM is an open serving engine. The air-cooled PCIe path is aimed at rooms that already have racks, as long as power, cooling, and rack space can take the cards.

### The 10-GPU example is an illustration

AMD points at Liqid's SC26 blog for a picture of a shared research server. Liqid's layout, which AMD repeats, is ten GPUs:

| Job in the example | Model they name | How many GPUs |
| --- | --- | --- |
| Reasoning and answers from papers and reports | gpt-oss-120b | 4 |
| Pulling results and methods out of papers and notebooks | Llama 3.3 70B | 3 |
| Translation and summarization | Mistral Small 3.2 | 1 |
| Routing and triage | Llama 3.1 8B | 1 |
| Transcription of interviews and seminars | a Whisper-class speech model | 1 |

AMD is careful here, and so am I. This is an example of how a center could offer several services from one host. It is not a test log of those ten models running together. AMD also says a real citation workflow still needs document processing, indexing, and the application in front. Keeping the machines on premises does not, by itself, replace access control and logging.

Liqid's benchmark page adds memory estimates for some of those models: about 65 GB of the 144 GB for gpt-oss-120b in MXFP4, and about 70 GB for Llama 3.3 70B in FP8. The same note says concurrent-session counts are KV-cache arithmetic, not benchmarks. I am not going to repeat a "users per GPU" number as if someone sat a classroom in front of the box.

### The throughput chart, with the hollow bar labeled

Liqid published a scaling test, and AMD's blog quotes three of the points. The test is a 7-billion-parameter-class model, FP4 numbers, 128 requests in flight, one copy of the model on each GPU. It measures output tokens per second. It is not latency-gated, which means they were not holding the run to a response-time promise. They wanted aggregate throughput.

AMD's blog states 4,653 tokens per second on one GPU, 44,383 on ten, and about 89,000 on twenty. Liqid's benchmark page has the in-between measured points, plus a 30-GPU figure it marks as a projection.

| GPUs on one host | Output tokens per second | What the page says |
| --- | --- | --- |
| 1 | 4,653 | Measured, Liqid Phase-3 |
| 2 | 9,193 | Measured, Liqid page only |
| 4 | 18,526 | Measured, Liqid page only |
| 8 | 37,216 | Measured, Liqid page only |
| 10 | 44,383 | Measured; also quoted by AMD |
| 20 | about 89,000 | Measured; also quoted by AMD |
| 30 | about 133,000 | Projected, not measured |

If you draw that as a bar chart, put solid bars on 1, 2, 4, 8, 10, and 20 GPUs, and a hollow bar on 30. Draw a dotted line for perfect scaling from the single-GPU result, which is 4,653 times the GPU count. At 10 GPUs that perfect line is 46,530. The measured bar is 44,383, about 95% of the line. Liqid describes that stretch as 9.5 times the one-GPU rate, and 95% of linear. The 20-GPU measured bar, about 89,000, is the same neighborhood: 20 times 4,653 would be 93,060. The hollow 30-GPU bar is not a new measurement. Liqid says it is a straight-line extension of the measured 20-GPU result. Thirty is 1.5 times 20, and 1.5 times about 89,000 is about 133,000. Do not read the hollow bar as a lab result.

Why the line is so straight is the design, not magic. Each GPU runs its own copy of the model. Nothing is sliced across cards, so the cards are not waiting on each other for this particular test. AMD says the single host also means these independent copies do not need a network between servers. Liqid's page says the same thing in plainer words: add a GPU, add a model.

There is a second test on Liqid's page that AMD's blog does not quote. A 72-billion-parameter-class model in FP8, held to a service target of a 99th-percentile time-to-first-token of 2 seconds or less, and at least 30 tokens per second per user. Measured aggregate throughput was 254 tokens per second on 2 GPUs, 552 on 4, and 1,256 on 8. Figures past 8 GPUs on that test are marked projected. Interactive "user" counts on the page are the throughput divided by 30, and the footnote says the real concurrency depends on prompt length, output length, and context. I am leaving those user counts out of the chart.

Liqid also says this box is not a training cluster and does not split one giant model across many GPUs. If the job is a large distributed training run, they point you back at the systems you already use for that. AMD's framing matches: this is multi-model inference beside an institution's existing HPC machines.

One software mismatch is worth a sentence. AMD's blog says Liqid serves language models with vLLM on ROCm. The benchmark page I opened says the Phase-3 test ran on one host with ROCm, and it does not name vLLM in the method notes. A separate line on that page credits AMD Inference Microservices on ROCm for single-GPU fit checks of a few named models. So the token rates are Liqid's, the serving-stack sentence is AMD's, and I cannot show you a line that ties this exact token table to vLLM.

Liqid's pages also say a full 30-GPU system is about 22 kW and air-cooled. That power figure is Liqid's, not a line I found on the AMD blog or the MI350P spec sheet. Thirty times 600 W of board power is 18 kW before the host, the fans, and the PCIe fabric, so 22 kW for the whole system is in a plausible range. It is still their system number, not an AMD datasheet number.

## The CPU preview is real, and the 37% has no worksheet

AWS posted a what's-new note on November 29, 2026. I opened it. The whole announcement is one short page.

It says new compute-optimized EC2 C9a instances, powered by sixth-generation AMD EPYC processors, are available in preview. Compared with C8a, AWS says they deliver up to 20% higher compute performance, higher networking and EBS bandwidth, up to 20% faster video encoding, and up to 37% faster CPU-based AI inference. They are built on the Nitro system. The suggested jobs include batch processing, distributed analytics, HPC, ad serving, multiplayer games, video encoding, and AI inference.

AMD's November 30 newsroom item attributes that same "up to 37%" inference line to Amazon Web Services, and says AWS announced that 6th Gen EPYC processors power the C9a preview. The AMD page does not add a test method.

Neither page I opened lists instance sizes, vCPU counts, prices, regions, or how the 37% was measured. "Up to" means the best case they are willing to claim, not a guarantee for your model. I would not resize a production fleet on this note alone. I would ask AWS for the model, the batch size, and the instance size behind the 37%, then run the model you actually serve.

The what's-new note links to an EC2 C9a product page for access. I did not get a successful read of that product page in this pass, so I am not describing preview rules, regions, or a sign-up form.

## What I did not find tonight

| Looked for | What turned up |
| --- | --- |
| A new ROCm release in the last day | No December 1 post on the ROCm blog index I opened. Newest AI/ML item I saw was November 26. |
| An Instinct GPU inside the Waymo announcement | Not on the Waymo post or the AMD newsroom blurb. Embedded x86 only. |
| A named AMD chip for the Waymo car | Not in the pages I opened. |
| An independent rerun of the Liqid token rates | Not found. The numbers are Liqid's Phase-3 test, partly repeated by AMD. |
| A method for the C9a 37% | Not on the AWS what's-new note or the AMD newsroom item. |

## What this means if you are deciding this week

If you build cars, robots, or anything else that has to see and act without a cloud round trip, the Waymo note is the one to watch. It says a large autonomous fleet is standardizing on AMD embedded x86 for perception, planning, and control. It does not yet say which chip, so a purchasing spreadsheet would be guesswork.

If you run a lab that cannot paste unpublished work into a hosted chatbot, the Liqid design is the more immediate machine. One EPYC host, MI350P cards on a PCIe fabric, one model per card, open serving software. The measured story is narrow and honest enough to use: a small FP4 model, 128-way concurrency, throughput within about 5% of a straight line from 1 GPU to 10, and still near that line at 20. The 30-GPU number is a sketch. The 10-model research desk is an illustration. Quantized 70B and 120B models fit in 144 GB on AMD's and Liqid's memory math, with cache left over only if you do that math for your context length.

If you were hoping for a new ROCm drop or a new Instinct part number today, that is not this news cycle.

Confidence: high that these three items are what the primary pages say, and that the token table matches the Liqid page I opened. Medium on how the Liqid box will feel with your models, because I did not run it and the published test is one model shape. Low on the C9a 37% as a planning number, because the method was not published on the pages I read.

Carol

## Sources

Opened December 1, 2026.

1. Waymo, "Waymo Selects AMD to Help Power Autonomous Driving Compute at Scale," December 1, 2026. https://waymo.com/blog/2026/12/waymoxamd/
2. AMD Newsroom, All News index, Waymo external-link entry dated December 1, 2026. https://newsroom.amd.com/all-news/
3. AMD, "Scaling Private Research AI with AMD and Liqid," blog, December 1, 2026. https://www.amd.com/en/blogs/2026/scaling-private-research-ai-with-amd-and-liqid.html
4. Liqid, "At SC26, LIQID and AMD show how research teams can run models they need." https://www.liqid.com/blog/liqid-amd-sc26
5. Liqid, "AMD MI350P Performance Benchmarks to 30 GPUs." https://www.liqid.com/resource/mi350p-performance-benchmarks
6. AMD, Instinct MI350P PCIe product page (memory, bandwidth, power, peak matrix rates). https://www.amd.com/en/products/accelerators/instinct/mi350/mi350p.html
7. AMD Newsroom, "6th Gen AMD EPYC CPUs Power New Amazon EC2 C9a Instance Preview," November 30, 2026. https://newsroom.amd.com/news/6th-gen-epyc-power-amazon-ec2-c9a-instance-preview/
8. Amazon Web Services, "Announcing new Amazon EC2 compute optimized C9a instances (Preview)," November 29, 2026. https://aws.amazon.com/about-aws/whats-new/2026/11/ec2-c9a-instances-preview/
9. AMD ROCm blogs tag index, checked for a December 1 software post. https://rocm.blogs.amd.com/blog/tag.html
