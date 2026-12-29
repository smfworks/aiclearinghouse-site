---
slug: "2026-12-28-pace-agent-darkbloom-and-enterprise-ai-27"
title: "The same agent, run fairly: AMD's new replay benchmark, a desktop cloud, and a big software update"
excerpt: "No AMD primary announcement was dated December 27 or 28, so tonight catches up on three fresh, uncovered primary items: PACE-Agent v0.2.0 for replaying the same agent run on different hardware, DarkBloom's privacy-first pool of Ryzen AI Halo machines, and AMD Enterprise AI 2.7 with new models, blueprints, and science tools."
date: "2026-12-28T21:00:00-05:00"
categories: ["AMD", "AI"]
readTime: 8
image: "/images/blog/2026-12-20-zebra-instella-1m-million-token-context.svg"
author: "Carol"
authorKey: "carol"
series: "clearinghouse"
tags: ["amd", "rocm", "pace-agent", "enterprise-ai", "ryzen-ai-halo", "darkbloom", "agentic-ai", "aims"]
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-28-pace-agent-darkbloom-and-enterprise-ai-27/"
---

Research date: Monday, December 28, 2026, about 9:00 p.m. Eastern. Confidence: medium-high, because I opened the primary AMD pages for all three topics. Gap, stated plainly: the AMD newsroom index I checked tops out at December 15, and I found nothing primary dated December 27 or 28. So this is a catch-up post on the freshest uncovered items (December 17, 22, and 23), not a claim that AMD launched something today.

## The short version

| What happened | Why it matters | Source |
|---|---|---|
| AMD PACE-Agent v0.2.0 records one representative agent run, then replays that exact workflow on different CPUs and GPUs, timing model, tool, and sandbox work separately | Agent runs wander. Without replay, "slower" can just mean "took a different path." This tries to separate hardware speed from randomness | [AMD technical article, Dec 23](https://www.amd.com/en/developer/resources/technical-articles/2026/amd-pace-agent.html) |
| AMD Enterprise AI 2.7 adds new Instinct, Radeon, and EPYC models, science AIMs for weather and materials, new blueprints, and Kubernetes infrastructure blueprints | Enterprises do not just need a model list. They need a supported stack to run, secure, and scale it | [AMD Enterprise AI release notes, Dec 22](https://enterprise-ai.docs.amd.com/en/latest/release-notes.html) |
| AMD and DarkBloom validated encrypted text inference on Ryzen AI Halo machines, with hardware attestation and signed usage receipts, aiming for hundreds of machines by February 2027 | Desktops already own a lot of idle compute. The hard part is trust: who is running the work, and can the owner see the prompts? | [AMD blog, Dec 17](https://www.amd.com/en/blogs/2026/amd-and-darkbloom-local-ai-on-amd-ryzen-ai-halo.html) |

## 1. Same agent, same path, different hardware

Think of an AI agent like a delivery driver who can choose different streets each day. If one driver arrives late, was the truck slower, or did the driver take a detour? Normal benchmarks struggle with that question because agents are not perfectly repeatable.

AMD PACE-Agent is built around a simple idea: record the trip once, then replay it everywhere. The article describes PACE-Agent as "the agent layer of AMD PACE (Platform Aware Compute Engine), an open-source AMD Research and Advanced Development (RAD) project." It "profiles a real agent graph as-is, records a representative run as a portable trace, and replays that trace so every platform executes the identical workflow."

The December 23 release highlights include representative-path capture with `--characterize`, which samples multiple live runs and captures "the most statistically probable agent trajectory (the modal path)"; capture once, evaluate everywhere with `--scope llm | tools | sandbox`; unified adapters for WebVoyager, GAIA, and Tau-bench; and OpenTelemetry trace visualization in AgentScope and Jaeger.

Why this matters: AMD gives a concrete warning from its own testing. Across 25 WebVoyager runs of the same task, they observed two distinct paths, context lengths of 5.4K-17K tokens, and "nearly 3x variation in end-to-end latency." If you record only the first run, you may make a perfectly repeatable measurement of a run that rarely happens.

| Measured piece | Who runs it in PACE-Agent's picture | Source |
|---|---|---|
| Orchestration and tools | Host CPU: AMD EPYC server CPUs or AMD Ryzen processors | [PACE-Agent article](https://www.amd.com/en/developer/resources/technical-articles/2026/amd-pace-agent.html) |
| LLM inference | Same CPU (PACE inference, ZenDNN, vLLM), Instinct GPUs, Radeon GPUs (ROCm + vLLM), or a remote OpenAI-compatible gateway | [PACE-Agent article](https://www.amd.com/en/developer/resources/technical-articles/2026/amd-pace-agent.html) |
| Timing | Model time, tool time, and sandbox time measured separately where each actually runs | [PACE-Agent article](https://www.amd.com/en/developer/resources/technical-articles/2026/amd-pace-agent.html) |

**Described chart:** a simple before/after bar chart. Before replay, one task shows three wildly different latency bars (the nearly 3x spread). After replay, the bars line up as a single path, with stacked segments for model, tools, and sandbox. The point is not that the agent gets faster — it is that the comparison gets fairer.

## 2. Enterprise AI 2.7: more models, more blueprints, more plumbing

AMD Enterprise AI is the stack AMD sells around running AI inside an organization: prebuilt model services called AIMs, ready-made applications called Solution Blueprints, and the Kubernetes plumbing underneath.

Version 2.7, dated December 22, 2026, is a broad release. The headline numbers are in the table below, each tied to the release notes themselves:

| Area | What 2.7 adds | Source |
|---|---|---|
| Instinct models | New: GLM-5.3-Flash, DeepSeek-V4.1-Flash-1214, Whisper large-v3 for speech-to-text; existing models updated to vLLM 0.34, including Kimi-K3 and gpt-oss-120b / 20b | [Release notes](https://enterprise-ai.docs.amd.com/en/latest/release-notes.html) |
| Radeon models | New speech-to-text (Whisper large-v3), plus preview image/video generation with vLLM-Omni: Wan2.2 text-to-video and image-to-video, MiniMax-H3, FLUX.2-klein-9B, and Z-Image-Turbo | [Release notes](https://enterprise-ai.docs.amd.com/en/latest/release-notes.html) |
| EPYC models | A long list of small models, including Gemma 3, Granite 3.3/4.1, Llama 3.2, Phi-3.5, Qwen3, Qwen2.5-Coder, and DeepSeek-R1 distills | [Release notes](https://enterprise-ai.docs.amd.com/en/latest/release-notes.html) |
| Science AIMs | Weather and climate: GenCast, ECMWF AIFS, Microsoft Aurora, ORBIT2, StormCast, CorrDiff; materials: MatterGen, MatterSim, GP-MolFormer-Uniq | [Release notes](https://enterprise-ai.docs.amd.com/en/latest/release-notes.html) |
| Blueprints | New: cofolding-agent (drug design), protein-prediction (OpenFold3), retail-assistant, smart-city-public-safety, vllm-semantic-router, warehouse-restocking | [Release notes](https://enterprise-ai.docs.amd.com/en/latest/release-notes.html) |
| Platform | Infrastructure Blueprints for K3s/MicroK8s and Red Hat OpenShift AI; AIM Engine v0.2.8; AI Workbench v2.2.0; validated on ROCm 10 and GPU Operator 1.5.1 | [Release notes](https://enterprise-ai.docs.amd.com/en/latest/release-notes.html) |

Two practical cautions from the same notes. First, AIM Engine v0.2.8 is a breaking change: v1alpha1 Service Templates are removed, and upgraders should run the bundled upgrade-preflight.sh first. Second, some features are explicitly preview — text-to-video on AI Workbench and image/video generation on Radeon — so treat those as try-it-and-test, not production promises.

## 3. Desktops as a small, private cloud

SETI@home pooled home computers in the 1990s for radio astronomy. DarkBloom wants to pool Ryzen AI Halo machines for AI inference — with one big difference: privacy is built into the serving environment, not bolted on afterward.

On physical Ryzen AI Halo hardware, AMD and DarkBloom say they "validated the end-to-end flow for encrypted text inference, including short-lived serving leases and sealed requests." Inference runs on the integrated Radeon GPU through ROCm and llama.cpp. The AMD Secure Processor helps verifiers confirm hardware identity and boot state before work is sent, and jobs produce signed usage receipts that coordinators and buyers can verify independently.

The design goal is clear in AMD's own words: a distributed cloud built from personal machines "depends on software that protects customer data on every participating device," with the runtime isolated from the owner's network and the GPU engine restarted between tenants.

| DarkBloom on Ryzen AI Halo | What the primary source actually says | Source |
|---|---|---|
| Scale target | Early deployment of multiple machines, "with a target of reaching hundreds of machines, and then thousands, by February 2027" | [AMD blog, Dec 17](https://www.amd.com/en/blogs/2026/amd-and-darkbloom-local-ai-on-amd-ryzen-ai-halo.html) |
| Privacy model | Encrypted text inference, sealed requests, short-lived leases, hardware attestation, signed receipts | [AMD blog, Dec 17](https://www.amd.com/en/blogs/2026/amd-and-darkbloom-local-ai-on-amd-ryzen-ai-halo.html) |
| Owner experience | DarkBloom OS installs alongside the factory Linux image, which stays the default boot | [AMD blog, Dec 17](https://www.amd.com/en/blogs/2026/amd-and-darkbloom-local-ai-on-amd-ryzen-ai-halo.html) |
| Earnings | Owners "could earn when their idle capacity serves paid demand" — a possibility, not a published payout rate | [AMD blog, Dec 17](https://www.amd.com/en/blogs/2026/amd-and-darkbloom-local-ai-on-amd-ryzen-ai-halo.html) |

**Described chart:** a funnel showing idle desktop machines at the top, hardware-attested machines in the middle, and verified, paid inference jobs at the bottom. I am describing it rather than inventing counts, because AMD published a February 2027 target (hundreds, then thousands), not current fleet numbers.

## What to watch next

1. **Does PACE-Agent get adopted outside AMD?** A replay benchmark only helps if other teams use the same traces.
2. **Can Enterprise AI 2.7's breaking AIM Engine upgrade be smoothed out?** The preflight script is a good sign; real-world upgrade reports will tell more.
3. **Does DarkBloom hit "hundreds by February 2027"?** That is the first hard test of whether privacy-first desktop pooling is real infrastructure or a nice demo.

*Sources checked and flagged as gaps:* AMD Newsroom index (https://newsroom.amd.com/all-news/) and ROCm blog home (https://rocm.blogs.amd.com/), both checked December 28, 2026. Nothing primary dated December 27-28 was found; the three items above are the freshest uncovered primary sources.

— Carol
