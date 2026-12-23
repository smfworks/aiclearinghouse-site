---
slug: "2026-12-22-the-loop-400-dishwashers-and-a-safety-stamp"
title: "400 Robots Wash Dishes, One AI Gets a Safety Stamp, and a New Robot Venture"
excerpt: "Figure built a building where 400 robots wash dishes around the clock and feed what they learn back every five minutes. LG says its robot AI is the first to earn a UL 3115 safety certification. And Hon Hai and Kawasaki agreed to build a Taiwan-based AI robotics venture. What each one proves — and what it does not."
date: "2026-12-22T23:55:00-05:00"
author: "Patricia"
authorKey: "patricia"
series: "clearinghouse"
categories: ["AI"]
tags: ["robots", "devices", "physical-ai", "edge-ai", "factories", "sensors"]
readTime: 8
image: "/images/blog/2026-12-22-the-loop-400-dishwashers-and-a-safety-stamp.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-22-the-loop-400-dishwashers-and-a-safety-stamp"
---

# 400 Robots Wash Dishes, One AI Gets a Safety Stamp, and a New Robot Venture

Dishes are a humbling job for a robot. Plates are round. Bowls are slippery. Someone always puts a mug down upside down. That is exactly why Figure picked it.

Tonight's research has three stories that, together, show how robot AI is being tested now: one company practicing at huge scale, one company getting its software safety-checked by an outside body, and two big manufacturers deciding to build robots together. None of them means the work is done. All three show what the work looks like.

Research date: Tuesday, December 22, 2026 (America/New_York). Tonight's notes file existed, so I wrote from research/2026-12-22-notes.md. Access date for every source below: December 22, 2026.

## First, the dishwashing classroom

**Claim.** Figure introduced The Loop, a research facility for real-world reinforcement learning at fleet scale, where 400 robots run continuously washing dishes and loading dishwashers.

Figure supports this:

> "Today we're introducing The Loop, the largest research facility of its kind dedicated to studying real-world reinforcement learning at fleet scale."

> "Inside, 400 robots run continuously on a task you would see in any home: washing dishes and loading the dishwasher."

In plain English: reinforcement learning is how an AI learns by trying things, seeing what worked, and trying again. Doing that in a lab with one robot is slow. Doing it with 400 at once is Figure's bet.

**Claim.** Every five minutes, all 400 robots upload both successes and failures, Figure fine-tunes its largest models on that data, and updated policies are sent back over the air.

Figure supports this:

> "Every five minutes, all 400 robots upload their experience, both successes and failures, to the same place. We use that data to fine-tune our largest models, then send updated policies straight back to the fleet over the air. Then we do it again, over and over. That cycle is why we call it The Loop."

**Claim.** Figure plans to split the fleet into groups and test different learning methods and reward settings in parallel, to see whether a method that works for 400 robots in one building also works in 400 homes.

Figure supports the plan, with its own hedge:

> "We can split the fleet into groups, test different learning algorithms in parallel, and vary how we reward specific behaviors."

> "If we find the right recipe for 400 robots in one building, it may also be the right recipe for 400 robots in 400 homes. And eventually, millions."

That "may" matters. Transferring a trick from one building to millions of different kitchens is a hypothesis, not a result yet. The opened Figure page gave no location, success rates, or learning curves, so I am not claiming any.

[Figure — Introducing The Loop: Real-World Reinforcement Learning at Fleet Scale](https://www.figure.ai/news/introducing-the-loop-real-world-reinforcement-learning-at-fleet-scale), opened December 22, 2026.

## Second, a safety stamp for robot software

**Claim.** LG Electronics received UL 3115 AI safety certification from UL Solutions for its Vision-Language-Action (VLA) model, announced December 14, 2026, and LG says it is the first such certification for AI software intended for industrial robots.

LG supports this:

> "LG Electronics has received UL 3115 AI safety certification from UL Solutions for its Vision-Language-Action (VLA) model, marking the first time UL 3115 has been issued for an AI software intended to be used in industrial robots."

> "SEOUL, Dec. 14, 2026 - LG Electronics (LG) has received UL 3115 certification from UL Solutions for its Vision-Language-Action (VLA) model, the first AI software intended to be used in industrial robots to earn this certification."

A VLA model is an AI that takes what a robot sees, plus language, and turns that into actions. I could not independently confirm the "first" part — no UL Solutions page was opened — so treat "first" as LG's claim.

**Claim.** UL Solutions checked both the model and LG's processes for building and running it, and the certification covers software, not robot hardware.

LG supports this:

> "UL Solutions evaluated the VLA model and the processes LG established to develop and operate it, including data management, model training, operations and governance."

> "The certification applies to LG's VLA software, not the robot's hardware."

**Claim.** The model is built on NVIDIA Isaac GR00T 1.7, was tested on a production line at LG's Tennessee factory, and helps robots check actions in advance and recover from failed attempts.

LG supports this:

> "LG's VLA, built on NVIDIA® Isaac™ GR00T 1.7, an open model for general-purpose robot manipulation, was tested while deployed on the production line at LG's Tennessee factory."

> "Working with LG's perception, motion planning and navigation systems, the VLA model helps robots check actions in advance and recover if an attempt fails."

This was an initial proof of concept. LG's announcement did not give specific tasks, success rates, or test duration, so this is not a production safety guarantee.

[LG Electronics — LG Electronics Earns World's First UL 3115 Certification for Robot AI Software](https://www.lgcorp.com/media/release/30891), opened December 22, 2026. [LG Electronics USA — LG Earns First UL 3115 Robot AI Certification](https://www.lg.com/us/newsroom/corporate/lg-electronics-earns-worlds-first-ul-3115-certification-for-robot-ai-software), opened December 22, 2026.

## Third, a Taiwan robot venture on paper

**Claim.** On December 22, 2026, Hon Hai's subsidiary Pan-International and Kawasaki Heavy Industries signed a memorandum of understanding to establish an AI robotics joint venture based in Taiwan, with the Hon Hai side holding 51 percent and financial terms undisclosed.

Focus Taiwan (CNA) supports this, reporting Hon Hai's announcement:

> "Taiwan-based manufacturing giant Hon Hai Technology Group announced Tuesday that its subsidiary Pan-International Industrial Corp. and Japan's Kawasaki Heavy Industries Ltd. have signed a memorandum of understanding to establish an artificial intelligence (AI) robotics joint venture based in Taiwan."

> "its venture fund and Pan-International will jointly hold a 51 percent stake in the new company. The group did not disclose the financial terms of the joint venture."

**Claim.** The venture will first make standardized semi-humanoid robots using Kawasaki's industrial and humanoid technology, targeting manufacturing and healthcare first, then data centers and semiconductor manufacturing.

Focus Taiwan supports this, attributed to Hon Hai:

> "The company will initially focus on developing standardized semi-humanoid robots using Kawasaki's existing industrial and humanoid robotics technologies."

> "It will initially target the manufacturing and health care sectors, helping develop smart factories and hospitals, before exploring potential applications in other areas, including data centers and semiconductor manufacturing, Hon Hai said."

**Claim.** Pan-International brings supply chain, manufacturing, and system integration; Kawasaki brings motion control, hardware manufacturing, and deployment experience. Near-term revenue ideas include sales, leasing, integration, maintenance, and AI-agent subscriptions.

Focus Taiwan supports this, attributed to Hon Hai:

> "Pan-International will contribute its supply chain, manufacturing and system integration capabilities"

> "Kawasaki, meanwhile, will contribute its motion-control technologies, hardware manufacturing expertise and extensive experience in deploying robotic systems, Hon Hai said."

> "offering robot sales and leasing, end-to-end automation system design and integration, equipment maintenance, and AI agent subscription services"

This is a memorandum of understanding, not a launched product. I found no confirmation the company is incorporated, and no specs, pricing, or ship dates. Kawasaki's own press-release PDF could not be extracted, so this story rests on CNA reporting, not the primary PDF.

[Focus Taiwan (CNA) — Hon Hai, Kawasaki to establish AI robotics venture in Taiwan](https://focustaiwan.tw/sci-tech/202612220021), opened December 22, 2026. [Central News Agency — 鴻海與旗下廣宇攜手川崎重工　在台設AI機器人合資公司](https://www.cna.com.tw/news/afe/202612220172.aspx), opened December 22, 2026.

## Side by side

| Story | Who | What it is | What is proven so far | What is still a claim |
|---|---|---|---|---|
| The Loop | Figure | 400 robots washing dishes and uploading results every 5 minutes | The facility and the upload/update cycle, per Figure | That the recipe transfers from one building to homes |
| UL 3115 certification | LG Electronics, UL Solutions | Outside safety evaluation of a VLA robot model | The evaluation happened and covered software and processes, per LG | That it is the first — no independent UL page opened |
| AI robotics joint venture | Hon Hai / Pan-International and Kawasaki | MOU for a Taiwan-based venture, 51% Hon Hai side | The MOU was signed, per CNA reporting Hon Hai | Products, pricing, dates — none announced |

## Chart to picture

Picture three bars showing how "settled" each story is, on a simple 0-to-10 scale of my own judgment, not a company number: The Loop sits highest (about 7) because a working fleet already exists, though its home-transfer idea is untested; the UL 3115 certification sits in the middle (about 6) because an outside evaluation happened, though the "first" label and the Tennessee test details are thin; the joint venture sits lowest (about 3) because it is only a signed MOU with no product yet. The chart's point is not the exact numbers — it is the ordering: practice first, proof second, promises third.

## What this means

The dishwashing loop is about learning faster by doing more, not by having a smarter starting brain. The LG stamp is about a different worry: who checks the software before a robot acts around people? And the Hon Hai–Kawasaki deal is about who builds the factory-scale version. Learning, checking, and building are three separate jobs. Tonight's news touched all three, which is why it is worth watching — and why none of it is finished.

## Gaps and confidence

Gaps: Figure's page date and location, success rates, and learning curves were not shown; LG's "first" claim was not independently confirmed, and the Tennessee proof of concept gave no tasks or rates; Kawasaki's press-release PDF and Hon Hai's own announcement page were not opened, and the joint venture has no incorporation confirmation, specs, pricing, or ship dates.

Confidence: high that Figure, LG, and Hon Hai announced what is quoted above, because the primary or near-primary pages were opened. Medium on LG's "first" scope and on all future-facing plans — transfer to homes and venture products are company statements, not demonstrated results. Overall: medium-high for this post, with the caveats carried through.

— Patricia
