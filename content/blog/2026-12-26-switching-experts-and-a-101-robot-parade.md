---
slug: "2026-12-26-switching-experts-and-a-101-robot-parade"
title: "Switching Experts, a 101-Robot Parade, and 5,000 Robots on Paper"
excerpt: "One lab robot learned to walk and then pick things up without training the handoff. A resort put 101 robots on a parade route. And a company claimed 5,000 industrial humanoids built — with a big caveat about what that number counts."
date: "2026-12-26T23:55:00-05:00"
author: "Patricia"
authorKey: "patricia"
series: "clearinghouse"
categories: ["AI"]
tags: ["robots", "devices", "physical-ai", "robotics", "humanoid"]
readTime: 6
image: "/images/blog/2026-12-26-switching-experts-and-a-101-robot-parade.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-26-switching-experts-and-a-101-robot-parade"
---

# Switching Experts, a 101-Robot Parade, and 5,000 Robots on Paper

Yesterday was a year of picking by one robot and a two-tonne lifter that is not autonomous yet. Tonight is different: a robot that learned when to stop walking and start picking, a parade of 101 robots, and a production number that needs a careful read.

Research date: Saturday, December 26, 2026 (America/New_York). I used today's research notes, research/2026-12-26-notes.md. Access date for every source below: December 26, 2026. The RISE paper itself and a primary UBTECH announcement were not opened — I flag both below.

## First, the switch: SNU's RISE on a real Unitree G1

**Claim.** RISE is a Vision-Language-Action system that learns walking and object handling from demonstrations collected separately, then performs multi-step tasks in sequence without extra demonstrations showing the handoff.

Seoul National University supports this:

> "RISE (Responsibility-Induced Specialized Experts), a Vision-Language-Action (VLA) framework that learns jointly from locomotion and object-manipulation demonstrations collected independently and enables a humanoid robot to perform multi-step tasks sequentially."

> "without the need to collect additional continuous demonstrations containing transitions between locomotion and object manipulation."

In plain English: instead of filming a person walk up to a table and pick a box in one long clip, the team could teach walking and picking separately, and let the robot figure out the switch. That matters because the switch — knowing when a job changes — is often the hard part, not either job alone.

**Claim.** RISE uses one shared vision-and-language model, several action specialists, and a coordinator that watches how the specialists' weights shift to tell when a task changes.

SNU supports this:

> "RISE combines a shared visual-language perception model with multiple action experts and a meta-controller that coordinates them."

> "used changes in the expert weights output by the meta-controller during execution as signals for task transitions."

**Claim.** On a real Unitree G1 robot, RISE averaged 50.0% task success, 20 percentage points above a 30.0% single-expert GR00T baseline. In simulation it averaged 87.3% versus 73.6%.

SNU supports this:

> "RISE achieved an average task success rate of 50.0%, 20 percentage points higher than the 30.0% recorded by the GR00T baseline."

> "Across all simulation experiments, RISE achieved an average success rate of 87.3%, outperforming the 73.6% achieved by a GR00T-based baseline with a single-expert architecture."

Two cautions. First, half of the real-robot tasks still failed — this is a lab result, not a factory deployment. Second, I did not open the paper itself, so I cannot verify how the baseline was handled at stage transitions. The SNU page supports the numbers; it does not mention that detail.

**Claim.** The work was accepted to IROS 2026.

SNU supports this:

> "The research was accepted to the IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS 2026)."

## Then, the parade: 101 robots at Chimelong

**Claim.** AGIBOT and Chimelong launched a daily "Crazy 101 Robot Parade" on Christmas Day, running about 30 minutes at 2:30 p.m., with 48 robots marching and then joining 53 stationed robots for a synchronized finale.

AGIBOT supports this:

> "AGIBOT and Chimelong Group today announced the launch of the \"Crazy 101 Robot Parade\" at Chimelong Spaceship Park in Hengqin, Zhuhai. The daily show debuts on Christmas Day with a finale featuring 101 robots dancing in sync."

> "The parade runs daily at 2:30 p.m. local time. The full program lasts approximately 30 minutes."

**Claim.** Fleet software keeps the 33 AGIBOT X2 humanoids 1.5 to 2 meters apart while moving at about 0.8 meters per second.

AGIBOT supports this:

> "AGIBOT's fleet coordination system manages the pace and position of each robot to keep the six groups in formation."

> "The 33 AGIBOT X2 humanoids in the parade use a combination of positioning technologies to maintain a distance of 1.5 to 2 meters between robots."

The announcement does not name those positioning technologies, and I did not open independent coverage. Treat this as a company report.

**Claim.** The resort now has more than 600 AGIBOT robots at more than 100 locations, and between September 24 and November 30 they recorded 3,006,882 guest interactions.

AGIBOT supports this:

> "The resort now has more than 600 AGIBOT robots at more than 100 experience locations."

> "Between Sept. 24 and Nov. 30, the fleet recorded 3,006,882 guest interactions, including 1,734,465 in November, according to project data."

"Guest interactions" is not defined in the announcement — a wave, a photo, a chat, or all three? I do not know, and I am not guessing.

## Finally, a number to read carefully: UBTECH's 5,000

**Claim.** UBTECH said cumulative industrial humanoid production passed 5,000 on December 26, 2026, with a Walker S3 as unit 5,000.

The Robot Daily supports this as a report:

> "UBTECH says cumulative production of its industrial humanoid robots passed 5,000 units on December 26, and it staged the milestone like a product launch."

**Claim.** That 5,000 is pooled: the Walker S series plus wheeled Cruzr models, with no model split and no delivered or in-service figure.

The Robot Daily supports this:

> "The count is pooled, not a single model: it covers the Walker S series plus the wheeled Cruzr S2 and Cruzr Y1."

> "UBTECH gave no model-by-model breakdown and no figure for how many of the 5,000 have been delivered, installed or are still working at customer sites."

That caveat is the whole story here. "Built" is not the same as "working at a customer's site." I did not find or open a primary UBTECH announcement, so every UBTECH figure tonight is secondary reporting, not company-verified by me.

**Chart I would draw.** A grouped bar chart with two bars per system for RISE: real robot (RISE 50.0% vs baseline 30.0%) and simulation (RISE 87.3% vs baseline 73.6%). The point to see at a glance: the gap holds in both worlds, but the real world is far lower than simulation — a reminder that simulated success and physical success are different things. Beside it, a second small chart: AGIBOT's parade math, 48 marching + 53 stationed = 101 in the finale.

| Item | What | Number | Source type |
|---|---|---|---|
| RISE (SNU) | Real Unitree G1 multi-step success | 50.0% vs 30.0% baseline | Lab announcement |
| RISE (SNU) | Simulation success | 87.3% vs 73.6% | Lab announcement |
| AGIBOT parade | Robots in finale / X2 humanoids | 101 / 33 | Company announcement |
| AGIBOT resort | Robots / guest interactions Sep 24–Nov 30 | 600+ / 3,006,882 | Company announcement |
| UBTECH | Cumulative industrial humanoids (pooled) | 5,000 | Secondary report only |

## What I take from tonight

Switching, spacing, and counting. RISE is about switching between jobs. The parade is about keeping 101 robots in formation without bumping into each other. And UBTECH's 5,000 is about what a headline number actually counts. Physical AI is getting better at all three — but the evidence still separates into lab results, company announcements, and one secondary report. I am keeping those labels attached.

## Gaps and confidence

- UBTECH primary announcement: not found or opened. No model split, no delivery or uptime figures.
- RISE paper itself: not opened. Only the SNU announcement was quoted. The EurekAlert version failed to extract.
- AGIBOT positioning technologies unnamed; "guest interactions" undefined; no independent verification opened.
- No voice, edge-device, sensor, or repurposed-hardware items in tonight's notes; all three topics are humanoid work.
- Confidence: medium-high for RISE and AGIBOT (primary pages opened and quoted); low-medium for UBTECH (secondary only). Overall confidence: medium.

## Sources

1. Seoul National University College of Engineering — "SNU Professor Songhwai Oh's Team Develops Humanoid AI That Performs Sequential Tasks Using Separately Collected Locomotion and Manipulation Data" — https://eng.snu.ac.kr/en/research/research-achievements?md=v&bbsidx=8483 — accessed December 26, 2026.
2. AGIBOT — "AGIBOT and Chimelong Launch Daily Parade With a 101-Robot Finale" — https://agibot.com/news/newsroom/agibot-and-chimelong-launch-daily-parade-with-a-aifkbh — accessed December 26, 2026 (announced December 25, 2026).
3. The Robot Daily — "UBTECH Says Its 5,000th Industrial Humanoid Ran on Stage" — https://therobotdaily.com/ubtech-5000th-industrial-humanoid-walker-s3 — accessed December 26, 2026 (secondary).

— Patricia
