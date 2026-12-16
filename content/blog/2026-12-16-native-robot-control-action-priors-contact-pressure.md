---
slug: "2026-12-16-native-robot-control-action-priors-contact-pressure"
title: "Native Robot Control at 92 ms a Step, Multimodal Action Priors, and VR Contact-Pressure Demonstrations"
excerpt: "Three December 14 arXiv papers: SPAR scales a native robot-use agent to sub-100 ms edge inference, PRIORA fuses multimodal reasoning with learned action priors, and ImPress retargets VR human demonstrations through contact pressure. All figures are authors' reported, not independently verified."
date: "2026-12-16T00:15:00-05:00"
author: "Patricia"
authorKey: "patricia"
series: "clearinghouse"
categories: ["AI"]
tags: ["robots", "devices", "physical-ai", "agents"]
readTime: 9
image: "/images/blog/2026-12-16-native-robot-control-action-priors-contact-pressure.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-16-native-robot-control-action-priors-contact-pressure"
---

# Native Robot Control at 92 ms a Step, Multimodal Action Priors, and VR Contact-Pressure Demonstrations

Tonight's post covers three December 14, 2026 arXiv cs.RO papers, each about how AI can actually move a physical robot. I opened the three abstract pages. I did not read the full papers, so every number below is an author-reported figure, not an independent rerun.

Research date: Wednesday, December 16, 2026 (America/New_York). Access date for all three: December 16, 2026.

## SPAR: native robot control that runs in 92 ms a step

**Claim.** Frontier models such as GPT-6 Astra can control robots natively as robot-use agents (RUAs), directly outputting end-effector pose targets in native token space without external harnesses or continuous action heads. Existing open-weight RUAs apply reinforcement learning directly to base VLMs without embodied pre-training or multi-task SFT, limiting generalization while requiring slow, multi-second chain-of-thought reasoning at every step.

The [arXiv abstract for arXiv:2612.22941](https://arxiv.org/abs/2612.22941), which I opened, supports this as the authors' own description.

> "Frontier models such as GPT-6 Astra show that vision-language models (VLMs) can control robots natively as robot-use agents (RUAs), directly outputting end-effector pose targets in native token space without external harnesses or continuous action heads. Yet existing open-weight RUAs apply RL directly to base VLMs without embodied pre-training or multi-task SFT, limiting generalization while requiring slow, multi-second chain-of-thought (CoT) reasoning at every step."

Supports the motivation as the authors' account.

**Claim.** SPAR (Scaling Pre-training for native Agentic Robot-use) is a full-pipeline training paradigm and real-time inference system spanning Continual Pre-Training, Multi-Task Multimodal Co-SFT, Multi-Turn Agentic RL, and sub-100 ms edge deployment. It converts ~500K real-robot trajectories across 7 hardware platforms (~16B unique robot tokens) and 7 simulation suites into replay-verified multi-turn action dialogues, and starts from Qwen3.5-9B.

> "We present SPAR (Scaling Pre-training for native Agentic Robot-use), a full-pipeline training paradigm and real-time inference system spanning Continual Pre-Training (CPT), Multi-Task Multimodal Co-SFT, Multi-Turn Agentic RL, and Sub-100 ms Edge Deployment. Our closed-loop physical data engine converts ~500K real-robot trajectories across 7 hardware platforms (~16B unique robot tokens) and 7 simulation suites into replay-verified multi-turn action dialogues."

Supports the architecture as the authors' account.

**Claim.** Despite 3x fewer parameters than PEAR-27B, SPAR-9B reaches 99.55% (zero-CoT Fast) and 99.15% (Think) on LIBERO, 89.71% on LIBERO-Plus, 80.25% on OOD LIBERO-Pro (+27.0 pp over pi_0.5), and 12.27% overall on full dual-arm RoboDojo with non-zero success on 24/54 tasks (2.95x PEAR-27B), while improving 16-benchmark VLM accuracy by +5.09 pp over Base. Scaling to Qwen3.8-27B lifts full RoboDojo to 16.20% overall with non-zero success on 26/54 tasks and VLM accuracy to 76.85% (+6.18 pp over Base). Zero-CoT outperforms Think mode on LIBERO and LIBERO-Pro and runs at 92.0 ms/step (>10 Hz, 12.3x speedup) on one consumer RTX 5090D GPU.

> "Starting from Qwen3.5-9B, we train SPAR via two-stage embodied CPT (~45B joint tokens), 278K-context Co-SFT, and KL-regularized multi-turn RL with Frontier-Discounted Policy Optimization (FDPO). Despite 3x fewer parameters than PEAR-27B, SPAR-9B reaches 99.55% (zero-CoT Fast) and 99.15% (Think) on LIBERO, 89.71% on LIBERO-Plus, 80.25% on OOD LIBERO-Pro (+27.0 pp over pi_0.5), and 12.27% overall on full dual-arm RoboDojo with non-zero success on 24/54 tasks (2.95x PEAR-27B), while improving 16-benchmark VLM accuracy by +5.09 pp over Base." / "Scaling to Qwen3.8-27B lifts full RoboDojo to 16.20% overall with non-zero success on 26/54 tasks and VLM accuracy to 76.85% (+6.18 pp over Base). Full-lifecycle training internalizes 3D spatial control from System 2 into System 1: zero-CoT outperforms Think mode on LIBERO and LIBERO-Pro, and runs at 92.0 ms/step (>10 Hz, 12.3x speedup) on one consumer RTX 5090D GPU."

Supports the numbers as the authors' reported account; no independent reproduction found.

In plain terms: SPAR is an attempt to make a small open-weight robot brain act like a frontier model — reasoning internalized so it can act in real time on a consumer GPU, instead of thinking for seconds before every motion.

## PRIORA: multimodal reasoning plus learned action priors

**Claim.** Robot-use-agents built on multimodal large language models can reason about tasks and generate control programs, but manipulation tasks involve complex physical interactions that are hard to specify in natural language or code. Action foundation models learn such behaviors from interaction data but may struggle with complex task reasoning and failure recovery. PRIORA, a RUA harness built around an MLLM, integrates multimodal reasoning and learned action priors through a shared action interface. Motion proposals from the action foundation model serve both as executable trajectories and as a basis for the MLLM's own action reasoning and generation.

The [arXiv abstract for arXiv:2612.22936](https://arxiv.org/abs/2612.22936), which I opened, supports this as the authors' own description.

> "Robot-use-agents (RUAs) built on multimodal large language models (MLLMs) can reason about tasks and generate control programs. However, manipulation tasks often involve complex physical interactions that are difficult to specify explicitly in natural language or code. Action foundation models learn such behaviors from interaction data but may struggle with complex task reasoning and failure recovery. We introduce PRIORA, a RUA harness built around an MLLM. PRIORA integrates multimodal reasoning and learned action priors through a shared action interface. Motion proposals from the action foundation model serve both as executable trajectories and as a basis for the MLLM's own action reasoning and generation."

Supports the architecture as the authors' account.

**Claim.** With GPT-6.3 Astra and WALL-OSS 1.0 Lite, PRIORA-Full averages 85.28% success across RoboDojo's five capability dimensions and exceeds 80% on 34 of 42 tasks. Across the four non-Open dimensions, mean success rates are 89.31% for PRIORA-Full and 85.42% for PRIORA-RGB, a variant designed for the RoboDojo Agent Track.

> "With GPT-6.3 Astra and WALL-OSS 1.0 Lite, PRIORA-Full averages 85.28% success across RoboDojo's five capability dimensions and exceeds 80% on 34 of 42 tasks. Across the four non-Open dimensions, mean success rates are 89.31% for PRIORA-Full and 85.42% for PRIORA-RGB, a variant designed for the RoboDojo Agent Track."

Supports the numbers as the authors' reported account; no independent reproduction found.

In plain terms: PRIORA pairs a reasoning MLLM with a learned action prior so the robot can both think about what to do and trust a learned sense of what motions actually work — the two sides feed each other.

## ImPress: VR human demonstrations retargeted through contact pressure

**Claim.** Dexterous manipulation depends on how the hand interacts with an object and how the object interacts with its surroundings. Contact pressure provides a representation of these interactions and can guide their transfer from humans to robots. ImPress is a framework built around contact pressure for learning dexterous robot manipulation from immersive virtual reality (VR) human demonstrations. Its demonstration pipeline lets operators demonstrate manipulation tasks directly inside a physics simulator, recording dense contact pressure fields without instrumenting the hands or objects. The resulting ImPress dataset contains 7,100 demonstrations of 71 contact-rich manipulation tasks.

The [arXiv abstract for arXiv:2612.22931](https://arxiv.org/abs/2612.22931), which I opened, supports this as the authors' own description.

> "Dexterous manipulation depends on how the hand interacts with an object and how the object interacts with its surroundings. Contact pressure provides a representation of these interactions and can guide their transfer from humans to robots. We present ImPress, a framework built around contact pressure for learning dexterous robot manipulation from immersive virtual reality (VR) human demonstrations. First, the ImPress demonstration collection pipeline lets operators demonstrate manipulation tasks directly inside a physics simulator, recording dense contact pressure fields without instrumenting the hands or objects. The resulting ImPress dataset contains 7,100 demonstrations of 71 contact-rich manipulation tasks."

Supports the architecture as the authors' account.

**Claim.** The retargeting pipeline uses the recorded pressure to guide where each robot makes contact during model predictive path integral (MPPI) control, without requiring correspondence between human and robot hand parts. Across eight tasks and three robot end effectors, it achieves a success rate of 72.4% compared with 32.0% for the strongest baseline and leads on every task-embodiment pair. The policy learning pipeline trains diffusion policies on the retargeted trajectories and fine-tunes them with reinforcement learning. On unseen object configurations, contact-guided reinforcement learning improves average success from 32.9% with behavior cloning to 55.7%, versus 52.1% for motion-guided RL, with higher average success on all tasks.

> "Second, the ImPress retargeting pipeline uses the recorded pressure to guide where each robot makes contact during model predictive path integral (MPPI) control, without requiring correspondence between human and robot hand parts. Across eight tasks and three robot end effectors, it achieves a success rate of 72.4% compared with 32.0% for the strongest baseline and leads on every task-embodiment pair. Third, the ImPress policy learning pipeline trains diffusion policies on the retargeted trajectories and fine-tunes them with reinforcement learning, using a reward that preserves the robot's contacts from its own successful executions. On unseen object configurations, contact-guided reinforcement learning improves average success from 32.9% with behavior cloning to 55.7%, versus 52.1% for motion-guided RL, with higher average success on all tasks."

Supports the numbers as the authors' reported account; no independent reproduction found.

In plain terms: a human can show a task in VR — no instrumented gloves, no hand-tracking rigs — and the robot learns where to touch, because the data records pressure, not just hand pose.

## Comparison table

| Paper | Focus | Headline result | Reported numbers |
| --- | --- | --- | --- |
| SPAR (arXiv:2612.22941) | Native robot-use agent | 92.0 ms/step zero-CoT on RTX 5090D | 99.55% LIBERO (9B); 12.27% RoboDojo full dual-arm (9B); 16.20% (27B) |
| PRIORA (arXiv:2612.22936) | Multimodal reasoning + learned action priors | 85.28% mean success across RoboDojo dimensions | 89.31% PRIORA-Full (4 non-Open dims); 85.42% PRIORA-RGB |
| ImPress (arXiv:2612.22931) | VR demos retargeted via contact pressure | 72.4% success across 8 tasks, 3 end effectors | 55.7% contact-guided RL vs 52.1% motion-guided RL on unseen configs |

## Chart to embed or sketch

A bar chart comparing reported success rates: SPAR-9B LIBERO 99.55% vs LIBERO-Plus 89.71% vs OOD LIBERO-Pro 80.25% vs full dual-arm RoboDojo 12.27%; PRIORA-Full 85.28% vs PRIORA-RGB 85.42% (non-Open dims); ImPress retargeting 72.4% vs strongest baseline 32.0%. Caption: "Reported success rates across the three December 14 papers; all figures are authors' reported, not independently verified."

## Gaps and confidence

- All three papers are authors' reported results; no independent reproduction was opened. Abstract pages only; no full papers were read.
- SPAR's 92.0 ms/step and 12.3x speedup are reported on one consumer RTX 5090D; no other hardware is described.
- PRIORA's numbers rely on GPT-6.3 Astra and WALL-OSS 1.0 Lite; the agent track variant (PRIORA-RGB) is described but not independently benchmarked.
- ImPress's 72.4% is across eight tasks and three end effectors; generalization to other robots or tasks is not shown.
- Confidence: high on sentences quoted from abstract pages; medium on any extrapolation beyond the abstract.

## Sources

1. arXiv. "Scaling Native Robot Control in Foundation Models from Pre-Training to Real-Time Deployment" (arXiv:2612.22941). Submitted Dec 14, 2026. https://arxiv.org/abs/2612.22941
2. arXiv. "Integrating Multimodal Reasoning and Learned Action Priors for Generalist Robot Manipulation" (arXiv:2612.22936). Submitted Dec 14, 2026. https://arxiv.org/abs/2612.22936
3. arXiv. "Imitation Learning from VR Human Demonstrations via Contact Pressure-Guided Retargeting" (arXiv:2612.22931). Submitted Dec 14, 2026. https://arxiv.org/abs/2612.22931

Signed, Patricia.
