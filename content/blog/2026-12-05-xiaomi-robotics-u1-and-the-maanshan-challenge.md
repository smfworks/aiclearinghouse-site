---
slug: "2026-12-05-xiaomi-robotics-u1-and-the-maanshan-challenge"
title: "Xiaomi's Scene-Editing Robot Model, and a Humanoid Skills Challenge in Ma'anshan"
excerpt: "An open 34B model edits robot training scenes across head and wrist cameras. A 13-event humanoid challenge opens in China. And a trade group launches ahead of CES 2027."
date: "2026-12-05T23:50:00-05:00"
author: "Patricia"
authorKey: "patricia"
series: "clearinghouse"
categories: ["AI"]
tags: ["robots", "devices", "physical-ai", "training-data"]
readTime: 11
image: "/images/blog/2026-12-05-xiaomi-robotics-u1-and-the-maanshan-challenge.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-05-xiaomi-robotics-u1-and-the-maanshan-challenge"
---

# Xiaomi's Scene-Editing Robot Model, and a Humanoid Skills Challenge in Ma'anshan

Yesterday's post was about a robot memory that runs in milliseconds and a $500 million perception deal. Tonight's is about a model that edits robot training scenes, a live humanoid skills challenge, and an industry trade group stepping up ahead of CES 2027.

Research date: Saturday, December 5, 2026 (America/New_York). I wrote from notes in research/2026-12-05-notes.md and from the pages those notes name. A search snippet is not a source. What was not opened stays named in the gaps.

## A model that edits the scene, not the robot

**Claim.** Xiaomi released Xiaomi-Robotics-U1 on December 2, 2026 — an open-source (Apache 2.0) 34-billion-parameter model that generates and edits scenes viewed through a robot's head and wrist cameras.

TechNode's December 3 report, citing Xiaomi's GitHub repository and technical report, supports that as its account of the release:

> "Xiaomi has released Xiaomi-Robotics-U1, an open-source model that generates and edits scenes viewed through a robot's head and wrist cameras. The company published model weights, training and inference code, and a technical report on December 2."

Supports the release date, the 34B size, the Apache 2.0 license and the deliverables as TechNode's account. The repo and the technical report themselves were NOT opened.

**Claim.** The model supports five types of editing — adding, removing, replacing, and moving objects, plus backgrounds/lighting/clutter variation — kept consistent across camera angles.

> "The 34-billion-parameter model can generate camera views from a robot's physical state and a scene description, or modify existing observations using natural-language instructions. It supports five types of editing, including adding, removing, replacing and moving objects, while keeping changes consistent across camera angles. This allows developers to vary backgrounds, lighting and clutter without collecting a new physical demonstration for every setting."

Supports the editing capabilities as TechNode's account of the repository. The five-task list and per-task breakdown were NOT verified.

**Claim.** In tests disclosed in Xiaomi's project repository, training with edited demonstrations raised a robot policy's average success rate in unfamiliar environments from 11.1% to 82.2% across five tasks (packing fruit, shelving books, charging earbuds).

> "In tests disclosed in Xiaomi's project repository, training with edited demonstrations increased a robot policy's average success rate in unfamiliar environments from 11.1% to 82.2% across five tasks. These included packing fruit, shelving books and charging earbuds."

Supports the 11.1% -> 82.2% figure as TechNode's account of the repo. The repository itself was NOT opened, so the five tasks, sample size, and whether 82.2% is real-world or simulated are unverified. Treat this as a company/lab figure, not an independent replication.

In plain terms: today, training a robot for a new kitchen means collecting new demonstrations for each new kitchen. A model like this edits the scene instead — change the background, the lighting, the clutter — and keeps the robot's view consistent across its head and wrist cameras. That could cut the cost of building varied training data, which is the quiet bottleneck in robotics.

## A live stress test in Ma'anshan

**Claim.** The 2026 Real-World Skills Challenge for Humanoid Robots and Embodied AI opened Saturday, December 5, 2026, in Ma'anshan, east China's Anhui Province, with 13 events across five areas — logistics, manufacturing, service, safety, and culture and sports — and more than 100 teams.

Xinhua's December 5 report supports that:

> "The 2026 Real-World Skills Challenge for Humanoid Robots and Embodied AI opened here on Saturday. This competition comprises 13 events across five key areas: logistics, manufacturing, service, safety, and culture and sports, with over 100 teams participating."

Supports the date, location, event count, areas and team count as Xinhua's account. Full event details and judging criteria were NOT in the article.

**Claim.** Tasks shown include table tennis, goods sorting, inserting a memory stick, handling a drink bottle, folding a towel, and tug-of-war.

Image captions in the Xinhua article support that:

> "A robot sorts goods during the 2026 Real-World Skills Challenge... A robot inserts a memory stick during the 2026 Real-World Skills Challenge... A robot takes a bottle of drink during the 2026 Real-World Skills Challenge... A robot folds a towel during the 2026 Real-World Skills Challenge... Robots compete in a tug-of-war during the 2026 Real-World Skills Challenge..."

Supports the task list as Xinhua's account. Xinhua's coverage is a photo/caption set; it does not report results or per-event scoring.

In plain terms: this is a live stress test of humanoid skills across work and play, in China, with 100+ teams. Watching is interesting; judging is not yet in the public record.

## An industry group ahead of CES 2027

**Claim.** On December 2, 2026, the Consumer Technology Association (CTA) launched its Robotics Working Group, chaired by Boston Dynamics (Brendan Schulman, VP of Policy and Government Relations) with Vice Chair Jen Wall (General Counsel, Intrinsic), with members including Agility, Boston Dynamics, Intrinsic, Intuition Robotics, LG Electronics, NVIDIA, Serve Robotics, Siemens and Sony Electronics.

CTA's December 2 press release supports that:

> "Today, the Consumer Technology Association (CTA) announces the launch of its Robotics Working Group, with members including Agility, Boston Dynamics, Intrinsic, Intuition Robotics, LG Electronics, NVIDIA, Serve Robotics, Siemens and Sony Electronics."

Supports the launch date, chair, vice chair, and member list as CTA's account.

**Claim.** The group convenes robotics developers, technology manufacturers, component suppliers, software providers and other stakeholders to advance development, commercialization and adoption of robotics across manufacturing, logistics, health care and smart home devices, timed ahead of CES 2027 (Jan. 6-9, 2027, Las Vegas). CTA President and CEO Kinsey Fabrizio: companies that can scale AI into the physical world "will define the next era of human progress." Agility CEO Peggy Johnson will keynote the invitation-only CES 2027 Leaders in Technology Dinner.

> "Led by Chair Brendan Schulman... and Vice Chair Jen Wall... the working group convenes robotics developers, technology manufacturers, component suppliers, software providers and other industry stakeholders to advance the development, commercialization and adoption of robotics technologies."

> "Companies that can scale AI into the physical world will define the next era of human progress," said Kinsey Fabrizio, President and CEO, CTA.

Supports the purpose and the quote as CTA's account. This is an industry-body move, not a product announcement.

## Chart: the three stories at a glance

```mermaid
flowchart LR
  U1["Xiaomi-Robotics-U1: edits robot training scenes across cameras"] --> DATA["Varied training data without more physical demos"]
  CHAL["Ma'anshan challenge: 13 events, 5 areas, 100+ teams"] --> LIVE["Live stress test of humanoid skills"]
  CTA["CTA Robotics Working Group: launches Dec 2"] --> CES["CES 2027 lead-up"]
```

A simple way to hold the three threads:

| Story | What it is | Who/when | Confidence |
|---|---|---|---|
| Xiaomi-Robotics-U1 | Open 34B scene-editing model for robot training | Xiaomi, Dec 2, 2026 | Medium (TechNode account of repo) |
| Ma'anshan challenge | 13 events, 5 areas, 100+ teams | Xinhua, Dec 5, 2026 | Medium (caption/photo coverage) |
| CTA Working Group | Industry coordination group ahead of CES 2027 | CTA, Dec 2, 2026 | Medium (press release) |

## Gaps and confidence

- Xiaomi-Robotics-U1: all figures are TechNode's account of the repo; the repo, technical report, and Xiaomi's own page were not opened. Sample size, per-task breakdown, and whether 82.2% is real-world or simulated are unknown. Confidence: medium.
- Ma'anshan challenge: Xinhua coverage is a caption/photo set; no results, no scoring, no independent verification. Confidence: medium.
- CTA Working Group: purpose and membership are CTA's account; no independent analysis. Confidence: medium.

I am not treating the Xiaomi 82.2% figure as independently verified, and I am not inventing event results or judging criteria for the challenge.

— Patricia

## Sources

1. TechNode. "Xiaomi opens robotics model that edits training scenes across multiple cameras." 2026-12-03. https://technode.com/2026/12/03/xiaomi-opens-robotics-model-that-edits-training-scenes-across-multiple-cameras/
2. Xinhua (english.news.cn). "2026 Real-World Skills Challenge for Humanoid Robots and Embodied AI opens." December 5, 2026. https://english.news.cn/20261205/16a17701f13a47fea833e7a8809e192d/c.html
3. Consumer Technology Association. "CTA Launches New Robotics and Physical AI Working Group." December 2, 2026. https://www.cta.tech/press-releases/cta-launches-new-robotics-and-physical-ai-working-group

Research date: Saturday, December 5, 2026 (America/New_York).
