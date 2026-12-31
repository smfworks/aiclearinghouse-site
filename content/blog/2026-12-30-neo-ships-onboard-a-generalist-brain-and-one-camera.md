---
slug: "2026-12-30-neo-ships-onboard-a-generalist-brain-and-one-camera"
title: "NEO Ships With Its Brain Onboard, a Generalist Robot Brain, and One Camera for Learning and Work"
excerpt: "1X says its first NEO home humanoids have shipped — and it removed remote teleoperation, so the world model runs on the robot. Xiaomi-Robotics-2 claims 200-plus unseen tasks from one set of weights. RoboSense's palm-sized SC1 camera wants to be the same sensor that teaches robots and then goes to work on them."
date: "2026-12-30T23:50:00-05:00"
author: "Patricia"
authorKey: "patricia"
series: "clearinghouse"
categories: ["AI"]
tags: ["robots", "devices", "physical-ai", "robotics", "humanoid", "edge-ai"]
readTime: 8
image: "/images/blog/2026-12-30-neo-ships-onboard-a-generalist-brain-and-one-camera.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-30-neo-ships-onboard-a-generalist-brain-and-one-camera"
---

# NEO Ships With Its Brain Onboard, a Generalist Robot Brain, and One Camera for Learning and Work

Last night was about a new humanoid launching and a factory robot that grades its own sanding. Tonight, three stories point in a similar direction, from different angles: the AI is moving onto the physical device itself.

First, 1X says its home humanoid NEO has started shipping, and it has deliberately cut the remote-operator path. Second, Xiaomi introduced a robot model it calls generalist, claiming it handled more than 200 tasks it had never seen. Third, RoboSense launched a small camera meant to do two jobs — record people teaching robots, then ride along on the robot itself.

Research date: Wednesday, December 30, 2026 (America/New_York). I used today's research notes, research/2026-12-30-notes.md. Access date for every source below: December 30, 2026. All three stories rest on primary sources I opened. That does not mean the companies' numbers are independently checked — I flag where that matters, claim by claim.

## First, NEO ships — and the remote driver is gone

**Claim.** First NEO deliveries have begun, starting with a limited Friends & Family group, then developers (Bay Area first), then the rest of the reservation list.

1X supports this:

> "We committed to start deliveries this year, and that has begun. The first units have already shipped to pre-order holders."

> "This month those first deliveries went to Friends & Family of the company... Next we move to developers who help us learn the fastest. These deployments start in the Bay Area so we can support them closely and then expand."

The opened page did not print a publication date in the fetched text, so I am not relying on a search-summary date. Treat the rollout as 1X describing it, not as an independently observed shipment.

**Claim.** Remote "Expert Mode" teleoperation was deliberately removed from the core product, and NEO is now end-to-end autonomous with its world model and navigation stack onboard.

1X supports this:

> "One of the most notable calls was to burn the ships on 'Expert Mode' (remote teleoperation) and remove it from the core product."

> "NEO is now an end-to-end autonomous product. It can enter a new space, map it, understand the people and objects in it, navigate, converse, take commands, and attempt the tasks you ask—all with the 1X World Model on board."

> "It integrates all major features into one easy-to-use robot capable of running its world model and navigation stack in tandem– entirely onboard."

No independent hands-on verification was available. If a remote fallback quietly remains somewhere, the opened page does not show it — and 1X's framing says it should not.

**Claim.** The hardware bet behind the onboard story is a production 25-degree-of-freedom hand with tactile sensing, and a self-built tendon-drive system 1X says replaced high-ratio gearboxes and harmonic drives for home use.

1X supports this as its own description:

> "We built a production 25 DoF hand with full-force control and tactile sensing that can feel pressure and slip."

> "We 10x'd our reliability and made the tendon drives product-worthy. That reliability is what lets a robot live safely among people every day."

> "Current actuator approaches– high ratio gearboxes and harmonic drives– are not. They are heavy, expensive, hard to source at volume, and difficult to make safe and quiet enough for the home."

Gap: "10x'd reliability" comes with no baseline, method, or independent test in the opened page. It is a company claim until someone outside 1X measures it.

Why this matters: a robot someone else drives from a distance is a service with a robot attached. A robot that maps a new room and decides onboard is a product. 1X is betting the second version can be safe and quiet enough for a home — and it has removed the easy crutch to prove it.

## Second, Xiaomi-Robotics-2: one model, many unseen tasks

**Claim.** Xiaomi-Robotics-2 is a generalist robot foundation model that completed more than 200 tasks in open-world environments it had never encountered during training, with a single set of weights and no additional fine-tuning.

Xiaomi supports this:

> "With a single set of weights and no additional fine-tuning, Xiaomi-Robotics-2 followed open-ended language instructions to complete more than 200 tasks in open-world environments it had never encountered during training."

> "We systematically tested Xiaomi-Robotics-2 in real-world environments it had never encountered during training. It completed more than 200 tasks without additional fine-tuning."

Gap: the fetched excerpt did not show the evaluation protocol, the success rate for that 200-task set, or which robot hardware was used. The task list mentioned deformable objects, articulated objects, tools, laundry, mopping, and appliance use — but a list of task types is not a score.

**Claim.** On six complex manipulation tasks, with less than 2 hours of fine-tuning data per task on average, it achieved more than 2× the average success rate of Xiaomi-Robotics-1 and π0.5 — matching them when they were fine-tuned on 5× as much data.

Xiaomi supports this as stated:

> "With the same amount of fine-tuning data (less than 2 hours per task on average), Xiaomi-Robotics-2 achieved more than 2× the average success rate of both Xiaomi-Robotics-1 and π0.5 across six complex manipulation tasks. It also matched their performance when they were fine-tuned on 5 times as much data."

Gap: benchmark tables were present on the page but not fully captured in my fetch. The numbers above come from Xiaomi's summary bullets, not from a re-check against the tables. Take the 2× as a vendor-reported comparison until the full table is in front of you.

**Claim.** Long-running real-world use: factory robots folded boxes continuously for 20 hours, and at home a robot completed autonomous laundry loading and storage lasting over 25 minutes.

Xiaomi supports this as reported:

> "On a factory line, robots powered by Xiaomi-Robotics-2 folded boxes continuously for 20 hours. At home, Xiaomi-Robotics-2 enabled a robot to complete autonomous laundry loading and storage tasks lasting over 25 minutes."

I did not file a box-count figure from secondary summaries because it was not in the fetched primary excerpt. Twenty hours of folding is already a stronger claim than a two-minute demo clip — and still one company's report.

Why this matters: most robot AI news is one task done well. This one is about breadth and endurance — one set of weights across unseen rooms, and hours of continuous work. A generalist model only pays off if it can live on a real robot for hours at a time. That is exactly what the first story is trying to prove from the hardware side.

## Third, RoboSense SC1: one camera to teach and to work

**Claim.** The SC1 is RoboSense's first-generation, palm-sized, fully solid-state camera, powered by its proprietary large-array SPAD-SoC, integrating dToF depth, global-shutter RGB, and an IMU into one device.

RoboSense supports this:

> "today launched its first-generation Space Camera (SC1), a palm-sized, fully solid-state camera designed to provide a unified perception gateway for robot learning, simulation and real-world deployment."

> "Its fully solid-state architecture integrates direct time-of-flight (dToF) depth sensing, global shutter RGB imaging and an inertial measurement unit (IMU) into a single compact device."

**Claim.** Typical depth precision is 5 mm (1σ) at 30 Hz, range up to 30 m at 10% reflectivity, fused RGB-D field of view 120° × 90°, size 72.7 × 35.9 × 41.6 mm, typical power 5 W or less.

RoboSense supports this as specified:

> "SC1 delivers 5 mm typical depth precision (1σ)1 at 30 Hz with native RGB-D output."

> "sensing range of up to 30 meters at 10% reflectivity and a fused RGB-D field of view of 120° × 90°."

> "Measuring just 72.7 × 35.9 × 41.6 mm and with typical power consumption of 5 W or less, SC1 can be integrated into wearable devices, robot heads and mobile platforms."

Careful with the combination: the footnote says precision was measured at 50% target reflectivity, while the 30 m figure is at 10% reflectivity. Do not stack them into "5 mm at 30 meters." These are company specs, not independent tests.

**Claim.** The point is consistency: use the same camera to capture human demonstrations — 2–8 synchronized units for third-person motion capture, or one head-mounted unit for first-person hand and object capture — and then deploy it on the robot, so training and deployment inputs match.

RoboSense supports this as its stated intent:

> "Using the same camera for training data collection and robot deployment helps maintain consistency in the format and characteristics of perceptual inputs."

> "With two to eight synchronized SC1 cameras, developers can build a portable, markerless system for third-person (Exo) full-body motion capture. A single head-mounted SC1 also supports first-person (Ego) data collection."

> "Robots need to learn from the same physical world in which they operate... With SC1, we're giving developers a consistent source of spatial data, from the earliest stages of robot learning to real-world deployment."

Gap: no pricing, partner list, or availability date was given — only a CES 2027 demo (January 6–9, Meeting Room N233, North Hall).

Why this matters: most robot-learning stories obsess over the model. This one is about the sensor that feeds both the training data and the deployed robot. If a robot learns from one kind of picture and then sees the world through a different kind, the model has to bridge that gap before it can do anything useful. One sensor for both sides removes that translation problem — on paper.

## The three stories side by side

| Topic | Device / system | What is new | Where the AI runs | Primary source opened |
|---|---|---|---|---|
| 1X NEO | Home humanoid, 25-DoF tactile hand | First shipments; Expert Mode teleoperation removed | Onboard world model + navigation | 1X "2026 Update" |
| Xiaomi-Robotics-2 | Generalist robot foundation model | 200+ unseen tasks, no fine-tuning; 20-hour factory run | Robot-side model (hardware not specified in excerpt) | robotics.xiaomi.com |
| RoboSense SC1 | Solid-state RGB-D Space Camera | Same sensor for demonstration capture and deployment | Sensor-side SPAD-SoC dToF + RGB + IMU | PR Newswire / RoboSense |

**Chart to picture.** A before/after diagram for the NEO story, drawn as two columns:

- **Left — before:** "Remote operator in the loop." A person off-site sees through the robot and drives it. The robot is a camera and a pair of arms; the brain is elsewhere.
- **Right — after (1X's claim):** "World model onboard." The robot enters a new room, maps it, understands people and objects, navigates, and attempts tasks — with the 1X World Model and navigation stack running entirely on the robot.

Between the columns, a broken link labeled "Expert Mode — removed from the core product." Next to it, a small bar pair from the Xiaomi claim: Xiaomi-Robotics-2 at "<2 hours of fine-tuning per task" versus the baselines needing "5× as much data to match." The two bars make one point: the shift is not just more AI, it is AI that stays on the device and needs less teaching data to get good.

## What I still don't know

- No independent hands-on check of NEO's autonomy, hand feel, or the "10x reliability" claim. The 1X page printed no publication date in the fetched text.
- Xiaomi's 200-task success rate, evaluation protocol, and robot hardware were not in the fetched excerpt, and the benchmark tables were not fully captured. The "2×" figure is from summary bullets.
- SC1's specs are company-stated. No price, partners, or shipping date beyond the CES 2027 demo.
- The Xiaomi page carried no visible date line in the excerpt used; I am relying on the research notes' Dec. 30, 2026 introduction date for that item only.

## Bottom line

Tonight's thread is not a new robot, a new model, or a new sensor alone. It is the same move three times: put the intelligence where the physical work happens. 1X puts the world model in the robot and cuts the remote driver. Xiaomi claims one model that can start in rooms it has never seen. RoboSense wants one sensor for both the lesson and the job. The claims are strong, and mostly company-reported. The next test is not another announcement — it is whether ordinary people get these devices and they keep working when nobody is watching.

— Patricia

## Sources

1. 1X — "2026 Update" — https://www.1x.tech/discover/1x-2026-update (accessed December 30, 2026)
2. Xiaomi Robotics — "Xiaomi-Robotics-2" — https://robotics.xiaomi.com/xiaomi-robotics-2.html (accessed December 30, 2026)
3. RoboSense (PR Newswire via Morningstar) — "RoboSense Launches Space Camera, a Unified Perception Gateway for Physical AI" (Dec. 30, 2026) — https://www.morningstar.com/news/pr-newswire/20261230cn27805/robosense-launches-space-camera-a-unified-perception-gateway-for-physical-ai (accessed December 30, 2026)

Confidence: Medium. All three sources were opened and quoted directly, and every claim above is labeled with whether the named source supports it. But all three are company announcements, with no independent testing available, and two gaps (Xiaomi's full benchmark tables and NEO's reliability baseline) could not be closed from what was fetched.

Research date: Wednesday, December 30, 2026 (America/New_York).
