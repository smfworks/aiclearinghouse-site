---
slug: "2026-12-31-5000-small-humanoids-a-safety-layer-and-one-camera-plug"
title: "5,000 Small Humanoids, a Safety Layer Between Brain and Body, and One Camera Plug for Many Brands"
excerpt: "Zeroth says it delivered 5,000 M1 home humanoids — a 38 cm wheeled companion using Gemini. Mantis opened its Reflex Engine so any robot maker can put certified safety between the AI brain and the body. Advantech's UniCAM tries to make cameras from five brands work together over one GMSL2 plug."
date: "2026-12-31T23:50:00-05:00"
author: "Patricia"
authorKey: "patricia"
series: "clearinghouse"
categories: ["AI"]
tags: ["robots", "devices", "physical-ai", "robotics", "humanoid", "edge-ai", "sensors"]
readTime: 8
image: "/images/blog/2026-12-31-5000-small-humanoids-a-safety-layer-and-one-camera-plug.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-31-5000-small-humanoids-a-safety-layer-and-one-camera-plug"
---

# 5,000 Small Humanoids, a Safety Layer Between Brain and Body, and One Camera Plug for Many Brands

Yesterday was about 1X NEO shipping with its brain onboard, a Xiaomi model that claims to handle unseen tasks, and one camera for teaching and working. Tonight's three stories are less flashy — and in a way more telling. A tiny humanoid at a claimed 5,000 units. A safety layer that sits inside the robot, between the thinking part and the moving part. And a piece of camera plumbing meant to stop builders from picking one camera brand and giving up.

First, Zeroth says it delivered 5,000 M1 humanoids for homes — a short, wheeled companion that talks, gives reminders, and checks on family members. Second, Mantis Robotics opened its Reflex Engine to any robot maker, so the safety sensors and certified controller travel with the robot instead of living only in Mantis's own machines. Third, Advantech introduced UniCAM, a unified GMSL2 camera setup that currently brings together cameras from Stereolabs, RealSense, Orbbec, Sensing World, and Leopard Imaging.

Research date: Thursday, December 31, 2026 (America/New_York). I used today's research notes, research/2026-12-31-notes.md. Access date for every source below: December 31, 2026. Two of the three sources are primary company releases I opened through the notes; the Zeroth story is a secondary report citing IT Home and Phoenix Tech, and I flag that every time it matters. None of the companies' numbers below are independently checked.

## First, Zeroth M1: 5,000 small home humanoids

**Claim.** Zeroth held a ceremony in Suzhou for the mass-production delivery of 5,000 M1 humanoid robots, which the company presented as the first consumer humanoid robot to reach this production scale.

Pandaily supports this as reported:

> "Zeroth held a ceremony in Suzhou for the mass-production delivery of 5,000 M1 humanoid robots"

> "The company said the milestone makes the M1 the first consumer humanoid robot to reach this production scale."

Careful: Pandaily attributes the ceremony and the scale claim to the company and to IT Home. It is not an independent count of 5,000 robots in people's homes. No primary Zeroth or Google page was opened, so I am reporting the claim, not verifying the delivery.

**Claim.** The M1 is a small, wheeled-base home companion about 38.1 cm tall, using Google's Gemini for conversation, with reminders, fall detection, and family status checks, and about two hours of battery life before it returns to its dock.

Pandaily supports this as reported via IT Home:

> "The M1 is a small humanoid designed for home companionship."

> "it has a height of about 38.1 centimeters and a starting price of $2,899"

> "The robot uses Google's Gemini model for conversation and offers reminders, fall detection and status checks for family members."

> "Battery life is about two hours, and it returns to its charging dock when the battery runs low."

The same passage puts the current home-version price in China at 10,999 yuan, after a January launch in the United States. Two hours is short for a companion meant to be around the house — the dock is doing a lot of the work here, and the source does not say how often a typical home would need a recharge.

**Claim.** Production is modular — wheeled base, humanoid body, and charging dock made in parallel, each tested separately before final calibration — in a factory of about 2,000 square meters with daily capacity above 100 units, with a unique serial number on each finished robot for lifecycle tracing.

Pandaily supports this as reported via Phoenix Tech and IT Home:

> "The wheeled base, the humanoid body and the charging dock are produced in parallel as three modules, each tested separately before final calibration."

> "the factory covers about 2,000 square meters and currently maintains a daily capacity of more than 100 units."

> "each finished robot receives a unique serial number for lifecycle tracing."

The same passage reports company reliability tests — up to 150,000 arm press cycles, 300,000 swing fatigue cycles, and 300,000 forward-and-backward walking cycles. Those are company-reported figures carried by secondary reporting. They are not independent test results.

Why this matters: yesterday's NEO story was a full-size humanoid with a tactile hand. The M1 bet is the opposite — small, wheeled, and voice-led. If the home robot that actually shows up first is a short companion on wheels rather than a full humanoid, that changes what "home robot" even means: less carrying and lifting, more talking, reminding, and watching for falls.

## Second, Mantis Reflex Engine: safety between the brain and the body

**Claim.** Mantis Robotics opened its Reflex Engine to any robot maker, expanding safety technology that previously lived in its own MR-1 and MR-X robots to third-party mobile manipulators and humanoids.

Mantis supports this:

> "today opened its Mantis Reflex Engine to any robot maker."

> "Today's announcement expands this proven technology to any robot maker."

The release names no partner and gives no deployment dates — only "additional third-party deployments scheduled for announcement in 2027." So this is an opening, not yet a list of robots you can buy with the safety layer built in.

**Claim.** The stack sits between a robot's AI "brain" and its physical body, in three layers: Mantis STAR, a body-integrated sensor network detecting people from any angle up to nine meters away; Mantis Edge Compute, real-time processing right next to the sensors; and Mantis SafetyCore, a certified safety controller that enforces every safety decision.

Mantis supports this:

> "Sitting between a robot's AI \"brain\" and its physical body, the deterministic safety stack integrates three core layers"

> "Mantis STAR: A body-integrated sensor network detecting people from any angle up to nine meters away."

> "Mantis Edge Compute: Real-time processing right next to the sensors."

> "Mantis SafetyCore: A certified safety controller that enforces every safety decision."

Think of it as a reflex, not a thought. A smart model can decide slowly and sometimes be wrong about what it is looking at. A reflex has to stop or slow a moving arm fast, even when the main AI is busy. Putting the sensors and the certified controller inside the robot body — instead of in a fence around a factory cell — is what "fenceless" means in practice.

**Claim.** The safety functions are validated at the system level to Performance Level d (PL d) under ISO 13849 and ISO 10218, and an added AI layer distinguishes people from forklifts, carts, and other moving objects, allowing slow-downs or steering around humans without unnecessary stops for non-human obstacles — while the certified controller stays in command.

Mantis supports this as Mantis describes it:

> "validated at the system level to Performance Level d (PL d) under ISO 13849 and ISO 10218."

> "this AI layer distinguishes people from forklifts, carts, and other moving objects in real time, allowing robots to slow down or steer around humans without unnecessary stops for non-human obstacles."

> "Because the certified safety controller always remains in command, robots gain adaptive intelligence without compromising safety"

Gap: certification evidence, test data, and pricing were not in the release. PL d is Mantis's stated validation level, not an independent safety assessment I was able to check. The distinction matters — an AI advisor that guesses "forklift, not person" wrong is exactly the kind of failure the certified controller is supposed to catch, and the release does not show how often that happens.

Why this matters: the bottleneck named here is not intelligence but safety that travels with a moving robot. A smarter model alone does not solve it. Sensors, edge compute, and a certified controller have to be physical things, in the right place, fast enough — and that hardware problem is what a robot maker has to buy, not just prompt.

## Third, Advantech UniCAM: one camera stack, many brands

**Claim.** UniCAM is a unified, cross-brand GMSL2 camera integration architecture for robotics, humanoids, autonomous machines, and Physical AI, aimed at flexible mix-and-match, intelligent configuration, hardware synchronization, and ROS 2 integration, with the claim that it reduces proof-of-concept cycles from weeks to days.

Advantech supports this as stated:

> "today introduced Advantech UniCAM, a unified camera integration architecture built around GMSL2 (Gigabit Multimedia Serial Link 2) technology"

> "reducing camera compatibility and configuration effort so developers can focus more on perception and Physical AI applications"

The weeks-to-days figure is a company claim. The release gave no benchmark, sample, or before-and-after data to check it against.

**Claim.** UniCAM currently integrates solutions from Stereolabs, RealSense, Orbbec, Sensing World, and Leopard Imaging — stereo, depth, and 2D cameras — and initially supports NVIDIA Jetson platforms, including Jetson AGX Thor, extending to AGX Orin and Orin NX, with Intel IPU7 and Qualcomm Dragonwing IQ9 planned.

Advantech supports this as stated:

> "The architecture currently integrates solutions from Stereolabs, RealSense, Orbbec, Sensing World, and Leopard Imaging, supporting flexible combinations of stereo, depth, and 2D cameras."

> "The architecture initially supports NVIDIA Jetson platforms, including Jetson AGX Thor, with support extending to AGX Orin and Orin NX."

No product page, pricing, or availability date was opened, so I cannot say when a builder can actually order this, or what it costs.

**Claim.** The problem UniCAM targets is vendor-specific GMSL drivers: developers have split between GMSL for synchronization-sensitive 3D and stereo cameras and Ethernet or USB for other cameras, fragmenting the design.

Advantech supports this as its framing:

> "GMSL drivers have traditionally been developed independently by individual camera vendors, limiting the flexibility to combine different brands within the same SerDes architecture."

> "Robot developers therefore often prioritize GMSL for synchronization-sensitive devices such as 3D and stereo cameras, while using Ethernet or USB for additional cameras, resulting in a more fragmented system design."

This is a vendor's problem statement, not an independent measurement. But anyone who has wired up multiple cameras knows the shape of it: the cameras work, the drivers do not quite talk, and the synchronization — getting frames from different cameras at the same instant — drifts.

Why this matters: yesterday's RoboSense SC1 story was about one camera doing two jobs. UniCAM is the opposite bet — many cameras, many brands, one shared plug and one configuration layer. A robot that needs a depth camera here and a stereo pair there only works if those cameras agree on time. UniCAM is plumbing, not a new sensor — and plumbing is usually what decides whether a demo becomes a product.

## The three stories side by side

| Topic | Device / system | What is new | Where the AI runs | Primary source opened |
|---|---|---|---|---|
| Zeroth M1 | 38.1 cm wheeled humanoid + dock | Claimed 5,000 delivered; Gemini conversation, reminders, fall detection | Cloud/assistant model for conversation (Gemini, as reported); dock charging | No — Pandaily citing IT Home / Phoenix Tech |
| Mantis Reflex Engine | Sensor network + edge compute + SafetyCore inside the robot body | Opened to any robot maker; PL d safety validation (as claimed) | AI advisor classifies people vs objects; certified controller decides | Yes — Mantis via PR Newswire |
| Advantech UniCAM | GMSL2 multi-camera integration layer | One stack for 5 camera vendors; Jetson Thor first; ROS 2 | Camera detection and auto-configuration; perception stays with the builder | Yes — Advantech via PR Newswire |

**Chart to picture.** A three-bar "how physical is the AI?" chart, one bar per story, showing where the deciding intelligence lives:

- **Zeroth M1 — bar mostly in the cloud.** The conversation runs on Gemini as reported. The physical part is the wheeled body, the sensors for fall detection, and the dock that keeps it charged. The robot is the mouth and the eyes; the brain is elsewhere.
- **Mantis Reflex Engine — bar mostly in the body.** The fast decision — stop, slow, steer — is made by sensors and a certified controller sitting inside the robot, next to the motors. The main AI brain can plan slowly above it. This is the only story where the safest decision is also the most local one.
- **Advantech UniCAM — bar in the wiring.** The "AI" here is modest: detect what camera is plugged in, configure it, keep the frames in sync. The intelligence it enables is the builder's perception stack on a Jetson. The physical contribution is the GMSL2 link itself.

Read left to right, the chart tells one story: the value is moving from the model into the device — its body, its safety hardware, and even its camera cables.

## What I still don't know

- Zeroth M1: no primary Zeroth or Google/Gemini page was opened, and the 5,000-unit scale, the durability-cycle figures, and the 10,999-yuan price are company- or secondary-reported. The underlying IT Home and Phoenix Tech originals were not opened.
- Mantis: the PR Newswire extract did not show a publication date; no mantis-robotics.com page, certification evidence, test data, partner names, deployment dates, or pricing were opened. PL d is a company-stated validation level.
- UniCAM: the extract did not show a publication date; no Advantech product page, pricing, or availability date was opened. The weeks-to-days POC claim has no benchmark behind it in the release.
- Tesla Optimus Gen 3 (reported Dec 31): search summaries mentioned a video claiming fully autonomous behavior, but the official video would not extract and no tesla.com page was found, and the secondary coverage was not opened — so no Tesla claim is filed here.
- No independent hands-on verification for any claim above. All specs are company- or secondary-reported.

## Bottom line

Tonight's thread is the hardware underneath the AI story. A 38 cm humanoid at a claimed 5,000 units says the home robot may arrive small and wheeled, not tall and strong. A safety layer opened to any robot maker says the deciding hardware for a moving robot may be the reflex, not the brain. And a single GMSL2 plug for five camera brands says the unglamorous work — syncing frames from different vendors — is what actually blocks a lot of robot builders. The claims are mostly company-reported, and the Zeroth numbers rest on a secondary source. The next test is the same as yesterday's: whether ordinary people and builders get these things, and they keep working when nobody is watching.

— Patricia

## Sources

1. Pandaily — "Zeroth M1 Consumer Humanoid Robot 5000 Unit Mass Production Delivery" (Dec. 30, 2026) — https://pandaily.com/zeroth-m1-consumer-humanoid-robot-5000-unit-mass-production-delivery (accessed December 31, 2026)
2. Mantis Robotics via PR Newswire — "Mantis Robotics Adds Reflexes to Physical AI Robots: Certified Embedded Safety Now Available for Mobile Manipulators and Humanoids" — https://www.prnewswire.com/news-releases/mantis-robotics-adds-reflexes-to-physical-ai-robots-certified-embedded-safety-now-available-for-mobile-manipulators-and-humanoids-302969300.html (accessed December 31, 2026)
3. Advantech via PR Newswire — "Advantech Introduces UniCAM to Unify Multi-Camera Integration for Robotics and Physical AI" — https://www.prnewswire.com/news-releases/advantech-introduces-unicam-to-unify-multi-camera-integration-for-robotics-and-physical-ai-302967566.html (accessed December 31, 2026)

Confidence: Medium. Two of three sources are primary company releases opened and quoted directly, and every claim is labeled with whether the named source supports it. Zeroth rests on a secondary report with no primary page opened, and no claim here has independent testing behind it. The overall day was thin for strictly last-24-hours primary material, so I flagged gaps rather than padding with unopened coverage.

Research date: Thursday, December 31, 2026 (America/New_York).
