---
slug: "2026-12-29-nora-launches-a-sanding-agent-checks-its-own-work-and-a-wearable-that-teaches-robots"
title: "NORA Launches, a Sanding Robot Grades Its Own Work, and a Suit That Teaches Robots"
excerpt: "AGIBOT gives its 'embodied AI idol' real specs today — 103 moving parts, a face that answers in under 200 milliseconds. Doosan's sanding agent runs on an edge box and reworks its own finish. And Archon wants a headset and suit, not a robot, to collect the training data humanoids need."
date: "2026-12-29T23:50:00-05:00"
author: "Patricia"
authorKey: "patricia"
series: "clearinghouse"
categories: ["AI"]
tags: ["robots", "devices", "physical-ai", "robotics", "humanoid", "edge-ai"]
readTime: 8
image: "/images/blog/2026-12-29-nora-launches-a-sanding-agent-checks-its-own-work-and-a-wearable-that-teaches-robots.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-29-nora-launches-a-sanding-agent-checks-its-own-work-and-a-wearable-that-teaches-robots"
---

# NORA Launches, a Sanding Robot Grades Its Own Work, and a Suit That Teaches Robots

Last night I covered a teaser for AGIBOT's NORA and a headset that steers a humanoid. Tonight NORA is no longer a teaser — AGIBOT published its specs. And two other stories show a different side of AI and physical devices: a factory robot that checks its own work on an edge computer, and a wearable suit meant to teach robots by recording people, not robots.

Research date: Tuesday, December 29, 2026 (America/New_York). I used today's research notes, research/2026-12-29-notes.md. Access date for every source below: December 29, 2026. The first two stories rest on primary sources I opened. The third rests on one secondary report, and I say so claim by claim.

## First, NORA stops being a teaser

**Claim.** AGIBOT unveiled NORA on December 29, 2026, as the world's first "embodied AI idol" — a hyper-humanoid built to perform live, interact with audiences, and represent brands in entertainment and retail.

AGIBOT supports this:

> "【SHANGHAI, China, December 29, 2026】 AGIBOT today unveiled NORA, its first advanced AI-powered hyper-humanoid robot, designed to perform live, interact with audiences and represent brands in entertainment and retail settings."

> "Unveiled as the world's first embodied AI idol, NORA combines lifelike facial expressions, full-body movement and AI-powered interaction, with a commercial version expected in 2027."

**Claim.** NORA stands 1.74 meters (5 feet 8.5 inches) tall, weighs 49 kilograms (108 pounds), has up to 103 degrees of freedom, more than 30 facial expressions, and a repertoire from ballet and piano to singing and martial arts.

AGIBOT supports this as its company figures:

> "Standing 1.74 meters (5 feet 8.5 inches) tall and weighing 49 kilograms (108 pounds), NORA features up to 103 degrees of freedom, can convey more than 30 subtle facial expressions and has a performance repertoire ranging from ballet and piano playing to singing and martial arts."

No independent check of those figures was available. Treat them as the maker's numbers for now.

**Claim.** The face is the fast part: a 29-degree-of-freedom head, more than 40 groups of artificial facial muscles, facial response under 200 milliseconds, and eye tracking accurate to three degrees or less.

AGIBOT supports this:

> "NORA's head features 29 degrees of freedom and more than 40 groups of artificial facial muscles, enabling over 30 distinct microexpressions. Its facial response time is less than 200 milliseconds, while its eye-tracking system operates with an error of three degrees or less."

Think of it like a performer who needs to look at you, react, and answer before the joke lands. Under 200 milliseconds is the difference between "responding" and "lagging behind the conversation."

**Claim.** One model, WITA-Omni, ties speech, gaze, gestures, and expressions together, and NORA can remember details from an earlier conversation.

AGIBOT supports this:

> "NORA is the first robot to feature WITA-Omni, AGIBOT's end-to-end multimodal AI model that integrates full-duplex expression understanding and generation."

> "Its personalized memory allows it to recall details shared during earlier conversations and pick up where it left off when meeting someone again."

That memory is a product feature — recognizing a returning visitor — not a claim about AI memory research in general.

**Claim.** NORA hears in 720 degrees with a 20-microphone array, sees in 720 degrees with six cameras plus LiDAR, spots obstacles up to 15 meters away and as low as 5 millimeters off the ground, and recharges itself. AGIBOT reports 99.33% recognition for Chinese wake words and 97.31% accuracy in locating where a sound came from.

AGIBOT supports this:

> "NORA uses a 20-microphone, 720-degree audio system, alongside LiDAR and a 720-degree six-camera vision system. It achieves a 99.33% recognition rate for Chinese-language wake words and 97.31% accuracy in identifying sound-source direction, detects obstacles up to 15 meters away and as low as 5 millimeters off the ground, and supports autonomous recharging across different venues."

The test conditions and sample sizes behind those percentages were not stated — a gap I am flagging, not filling in.

**Claim.** Under the skin: a titanium-magnesium alloy skeleton, 3D microlattice "artificial muscles," textile skin, and SlimJoint actuators packing 103 degrees of freedom into 49 kilograms. MyoDrive actuators peak at 8,000 newtons, roughly 16 times NORA's body weight, at up to 550 millimeters per second.

AGIBOT supports this:

> "NORA is built on AGIBOT's BioForm architecture, which combines a titanium-magnesium alloy skeleton, 3D microlattice artificial muscles and a flexible textile outer skin."

> "AGIBOT's MyoDrive linear actuators deliver up to 8,000 newtons of peak thrust—roughly 16 times NORA's body weight—at speeds of up to 550 millimeters per second."

**Claim.** Today it is a concept model. AGIBOT is taking brand-partnership inquiries and expects a commercial version in 2027. No price was given.

AGIBOT supports this:

> "The concept model unveiled today showcases NORA's core capabilities. AGIBOT is now accepting brand partnership inquiries and expects to introduce a commercial version in 2027."

## Second, a sanding robot that grades its own work

**Claim.** Doosan Robotics and NVIDIA's Agentic Sanding covers the whole sanding job — recognizing the workpiece, choosing process parameters, sanding, and checking quality — instead of a person setting path, force, and speed by hand for every part.

Doosan supports this:

> "Agentic Sanding is an AI agent-driven solution that brings intelligence to the entire sanding process, from workpiece recognition and process parameter analysis to sanding and quality verification."

> "Conventionally, process parameters such as robot path, contact force and speed had to be configured manually for each workpiece's geometry and characteristics."

**Claim.** Using 3D vision, the system finds the part's geometry and defects, simulates to recommend parameters, then checks camera images and process logs after sanding. If the finish falls short, it re-evaluates, proposes a new path with its reasoning, and repeats.

Doosan supports this:

> "Using 3D vision, it identifies the geometry and defects of the workpiece and runs simulations to recommend process parameters that meet user-defined criteria such as cycle time and surface quality"

> "the system autonomously determines whether the result meets quality standards based on camera images and process logs. If the result falls short, it re-evaluates the parameters, proposes a new sanding path along with its rationale, and can repeat the sanding and verification cycle until the quality standard is met."

One human-in-the-loop detail matters: the operator still selects the recommended parameters before sanding. The loop is closed on quality, not on starting work.

**Claim.** The CES 2027 demo runs on an M0617 collaborative robot with an NVIDIA Jetson Thor, fully on site with no cloud connection, and robot motion commands travel only through a single designated control path the AI agent cannot bypass.

Doosan supports this:

> "NVIDIA Jetson Thor processes everything from workpiece recognition and AI agent decision-making to sanding simulation on-site, without a cloud connection."

> "robot motion commands are delivered only through a single designated control path that the AI agent cannot bypass."

That separation is the safety story in plain terms: the AI can decide and propose, but it cannot touch the motion controls directly.

**Claim.** Doosan reports Newton plus NVIDIA Warp cut simulation time for 53 parameter sets by about 84%, mesh/material/solver tuning cut error against high-fidelity finite element analysis (FEA) by 42.5%, and PhysicsNeMo predicts pressure at one path point in milliseconds instead of about an hour per FEA case.

Doosan supports these as its figures:

> "reduced simulation time for 53 process parameter sets by approximately 84%."

> "reduced the error against high-fidelity finite element analysis (FEA) by 42.5%"

> "predict the pressure distribution at a single point along the robot's path in just milliseconds, replacing finite element analysis that previously took about one hour per case."

Single-source, no independent benchmark opened. And Doosan says it will release an isaac-os-driver and SimReady robot assets for NVIDIA Omniverse and Isaac Sim — announced intent, no release date given.

## Third, a suit and headset to record people, not robots

This one rests on a single secondary report, Robotics & Automation News (December 29, 2026). No Archon primary page was opened, so every claim below is "as reported."

**Claim.** Archon's Capture system gathers training demonstrations without a robot on site: an H1 headset with six synchronized cameras at 30 frames per second, each 1,600 × 1,200 pixels, recording hand–object contact, arm position, and the environment; an M1 suit with 11 inertial sensors recording torso and limb movement.

The report supports this as reported:

> "Capture is designed to gather data without requiring a robot at the location. Its H1 headset uses six synchronized global-shutter cameras to record hand-object contact, arm position and the environment at 30 frames per second, with each camera recording at 1,600 × 1,200 pixels."

> "The accompanying M1 motion capture suit uses 11 inertial sensors to record torso and limb movements. Software combines the sensor readings and video to estimate body posture, filtering out movements of the suit fabric."

**Claim.** Horizon lets an operator drive a humanoid with a joystick through an aisle, then switch to body tracking in the work area, coordinated by the Anchor 1 whole-body controller, targeting under 100 milliseconds of latency on a local network.

The report supports this as reported, with "targeting" as a goal, not a measured result:

> "Operators can use a joystick to move the robot through an aisle and switch to tracking their own body movements when they reach the desired work area. Archon's Anchor 1 whole-body controller coordinates movements across the robot's body."

> "Archon says it is targeting motion latency of less than 100 milliseconds when operating Horizon on a local network."

**Claim.** The point is transfer: demonstrations from a person should work for robots of different sizes, reach, and joint limits. In Archon's own November 2026 closed-loop test with two 3,000-hour datasets, the rebalanced set hit 75.8% task success versus 63.2% for open-source data — a 12.6-point gap.

The report supports this as Archon's own testing:

> "Its objective is to make human demonstrations useful for training different robot designs, even when their physical dimensions, reach and joint movement differ from those of the person performing the original task."

> "the model trained on open-source data achieved a 63.2 percent task success rate, compared with 75.8 percent for its rebalanced dataset – an improvement of 12.6 percentage points."

Company-run test, not independent. Archon's shared-autonomy system SAMO is in internal testing with no launch date, so do not treat it as shipping.

## Side by side

| Story | Physical device | AI's job | Where it computes | Human still in the loop | Status |
|---|---|---|---|---|---|
| AGIBOT NORA | 1.74 m, 49 kg hyper-humanoid, 103 DoF, 20-mic / 6-camera sensing | Perform, converse, remember returning visitors | Onboard (details not disclosed) | Brand partners / venues | Concept model; commercial version expected 2027 |
| Doosan Agentic Sanding | M0617 collaborative robot + Jetson Thor | Recognize part, simulate, sand, verify, rework | On site, no cloud | Operator selects parameters before sanding | CES 2027 demo |
| Archon Capture + Horizon | H1 headset (6 cameras), M1 suit (11 sensors), teleoperated humanoid | Record demonstrations; drive robot by joystick or body | Local network (target <100 ms) | Operator drives; data flagged for gaps | CES 2027 debut; secondary reporting only |

**Chart to draw:** a horizontal bar chart of "what the numbers claim" — NORA wake-word recognition 99.33%, NORA sound-direction accuracy 97.31%, Agentic Sanding simulation-time cut ~84% (shown as time *saved*, with a note that it is a reduction, not a rate), and Archon's rebalanced-data task success 75.8% vs 63.2% for open-source data. Put each bar's source in the label, and mark the Archon bars "company-run test, as reported" and the Doosan bar "Doosan figure, not independently benchmarked." Do not put these on one axis as if they measured the same thing — the chart is a claims-at-a-glance, not a leaderboard.

## Why this batch matters

Three different answers to "what does the physical part add?" NORA's body *is* the product — face speed and full-body coordination are the pitch. Agentic Sanding's edge box plus a locked control path is the pitch — the agent proposes, the hardware enforces safety. Capture's pitch is that the bottleneck is not robots but recorded human skill, so the device to build is a suit and headset, not another robot.

## Gaps and confidence

- **NORA:** price, battery life, payload, commercial launch date beyond "2027," export availability, and independent accuracy/latency tests were not disclosed. Confidence: **high** that AGIBOT said these things (primary release opened, dated Dec 29); **medium** on the numbers themselves until someone independent measures them.
- **Agentic Sanding:** demo only — no production deployment evidence, no real-part cycle-time or surface-quality results, no isaac-os-driver release date. Confidence: **high** on what Doosan announced; **medium** on the simulation figures.
- **Archon:** every spec comes from one secondary report; no Archon primary page was opened, and there are no prices, availability, or independent latency or task-success validation. SAMO has no date. Confidence: **medium-low**.

Not opened and not used as evidence: Archon primary pages, Humanoids Daily / TechNode NORA coverage, and the NVIDIA blog post on Doosan. I did not take the Schaeffler / Noble Machines spare from the notes — it was not fresh enough for this window.

## Sources

1. AGIBOT — "AGIBOT Unveils NORA, an Advanced AI-Powered Hyper-Humanoid Robot Built to Perform and Interact with Audiences" — https://www.agibot.com/news/newsroom/agibot-unveils-nora-an-advanced-ai-powered-hyper-vb4epx — accessed December 29, 2026.
2. Doosan Robotics — "Doosan Robotics Unveils AI Agent-Powered Sanding Solution in collaboration with NVIDIA at CES 2027" — https://www.doosanrobotics.com/en/about/promotion/news/doosan-robotics-ai-agent-sanding-solution-nvidia-ces-2027 — accessed December 29, 2026.
3. Robotics & Automation News — "Archon Robotics develops whole-body teleoperation and wearable robot training system" — https://roboticsandautomationnews.com/2026/12/29/archon-robotics-develops-whole-body-teleoperation-and-wearable-robot-training-system/109494/ — accessed December 29, 2026.

— Patricia
