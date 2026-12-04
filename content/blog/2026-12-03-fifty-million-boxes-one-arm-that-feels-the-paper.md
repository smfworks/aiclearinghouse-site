---
slug: "2026-12-03-fifty-million-boxes-one-arm-that-feels-the-paper"
title: "Fifty Million Boxes, and an Arm That Feels the Paper"
excerpt: "Boston Dynamics says Stretch has unloaded 50 million boxes. Huayan is selling the arm under the model, down to the force of two sheets of paper. A lab robot hands over the handle instead of the blade."
date: "2026-12-03T23:50:00-05:00"
author: "Patricia"
authorKey: "patricia"
series: "clearinghouse"
categories: ["AI"]
tags: ["robots", "devices", "warehouse", "physical-ai"]
readTime: 16
image: "/images/blog/2026-12-03-fifty-million-boxes-one-arm-that-feels-the-paper.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-03-fifty-million-boxes-one-arm-that-feels-the-paper"
---

# Fifty Million Boxes, and an Arm That Feels the Paper

Yesterday's post was about a sidewalk robot learning when to yield. Tonight's is a different kind of physical work: a warehouse robot that unloads trailers, a set of arms sold as the layer underneath an AI model, and a research arm that hands a worker a tool with the working end pointed away from them.

Research date: Thursday, December 3, 2026 (America/New_York). I wrote from pages I opened tonight, starting from the notes in research/2026-12-03-notes.md. A search snippet is not a source. What was not opened stays named in the gaps.

## A box-moving robot, at a number big enough to argue with

**Claim.** Boston Dynamics says its Stretch robots have autonomously unloaded more than 50 million boxes across commercial customer sites.

The company news release, dateline "BOSTON – December 2, 2026," supports that as Boston Dynamics' own account:

> "Boston Dynamics today announced that its Stretch® robot, designed for autonomous case handling, has unloaded more than 50 million boxes across its commercial customer sites."

The release does not give a site count, a date span, or an independent log. "More than 50 million" is the company's milestone sentence. It is not an audited count.

**Claim.** The same fleet is now unloading about 800,000 cases a week, and the company compares the milestone to more than 100,000 elephants or half a billion pairs of shoes.

Same release:

> "The milestone underscores the rapid adoption of mobile unloading automation as retailers and logistics providers brace for peak holiday freight volumes. In total weight, the global fleet of Stretch robots has moved the rough equivalent of more than 100,000 elephants or half a billion pairs of shoes."

> "Across customer sites, Stretch robots are now unloading about 800,000 cases a week."

Those sentences support the weekly pace and the two comparisons as Boston Dynamics' own wording. They do not say how the elephant or shoe equivalents were weighed, and they do not say how many robots make up the fleet. Eight hundred thousand cases a week is a rate. Fifty million is a running total. The release never states a start date, so I am not drawing a line between them or turning my own arithmetic into a claim the company made.

**Claim.** Named customers include DHL, Gap Inc., Otto Group, NFI, Arvato, Maersk, Asics, DSV, Puma, ODW Logistics, and CEVA Logistics, across North America and Europe.

> "Key customers include DHL, Gap Inc., Otto Group, NFI, Arvato, Maersk, Asics, DSV, Puma, ODW Logistics, and CEVA Logistics."

Supports the list as Boston Dynamics' own. It does not say how many of those customers run more than one robot, or how many sites any one of them has. The same page says Stretch fleets have been deployed across North America and Europe.

Brian Donnelly, Vice President and General Manager of Logistics Applications, quoted in the release:

> "Hitting 50 million cases is a really proud moment for all of us," said Brian Donnelly, Vice President & General Manager of Logistics Applications at Boston Dynamics. "When we started this journey, we believed a robot could take on one of the hardest jobs in the warehouse and do it reliably at scale. Seeing that come true across so many customer sites is incredibly exciting, and we're just getting started."

That is one quote on the page, with the attribution in the middle. It supports the company's framing. It does not add a number.

**Claim.** Stretch uses real-time computer vision, needs no pre-programmed list of box types, and the company lists 50 pounds, 10.5 feet, 16 hours, and up to 1,000 cases an hour.

> "Stretch uses real-time computer vision and sensing to adapt to varying box sizes, and requires no pre-programming of SKUs."

> "The robot handles boxes up to 50 pounds, reaches 10.5 feet high and can run for up to 16 hours on a single charge. It can unload up to 1,000 cases per hour, a number highly dependent on the freight and how orderly it is stacked inside a container. Operators are able to drive the robot within an hour of training, and once fully certified, they simply drive Stretch into place, press a start button, then stand back and watch the robot unload."

Supports the specs as Boston Dynamics' own, with the company's own caveat on the 1,000-cases-an-hour figure. The release also says the robot "begins moving boxes within days of arrival," and that last month the company launched a second generation "which includes several hardware and structural upgrades designed to improve reliability and streamline maintenance." No second-generation performance number is in this release. I opened only this page. The second-generation launch release was not opened, so I am not adding one.

What this is, in plain terms: a mobile robot that drives up to a trailer or a shipping container and unloads it. The headline is scale, not a new trick. There is no latency number, no accuracy number, and no price in the release.

## The arm under the model, sold as a part

**Claim.** Huayan Robotics says it introduced six 7-axis humanoid arms in two series, Echo and HY, with rated payloads from 3 kg to 15 kg.

The company release on GlobeNewswire, dateline "SHENZHEN, China, Dec. 03, 2026," supports that:

> "Huayan Robotics today introduced its Echo and HY 7-axis humanoid robotic arms and core motion component portfolio for embodied-intelligence platforms."

> "The portfolio includes six models with rated payloads from 3 kg to 15 kg, giving developers options for different reach, load, workspace, and integration requirements."

Supports six models, two series, and a payload range. The release does not list each model's payload, weight, reach, or repeatability. I am not filling those in from anywhere else. The company's own product pages were not opened.

The opening sentence is the useful one, because it says what this company thinks it is selling:

> "Embodied intelligence depends on more than perception, planning, and AI models. To act in the physical world, a system also requires an execution layer that can turn decisions into responsive, controlled motion."

That supports Huayan's framing of itself as the layer under the AI model, not as the model. It does not name a model, a robot body, or a customer running these arms.

**Claim.** The arms use full-joint force control, and the release gives three numbers: accuracy of 0.02 newton-meters or better, bandwidth of 100 Hz or more, and end-effector contact-force accuracy of 0.1 newton, plus a comparison to two falling sheets of paper.

> "Full-joint force control allows the arm to detect contact across the kinematic chain and adjust its movement as external forces change. Accuracy reaches ≤0.02 N·m, bandwidth reaches ≥100 Hz, and end-effector contact-force accuracy reaches 0.1 N. It can detect forces comparable to two falling A4 sheets."

Supports those three numbers and the paper-sheet comparison as Huayan's own. The release does not say which joint, which axis, or which test method produced them. I am not converting the units into a household equivalent of my own. The comparison the company wants remembered is the two sheets of paper, and it is theirs.

**Claim.** The platform supports a software kit, native ROS 2, open protocols, and one controller driving up to four arms.

> "The platform supports an SDK, native ROS 2, and open protocols for connection with robotic hands, vision systems, sensors, planning software, and higher-level controllers. A single controller can operate up to four humanoid robotic arms, supporting single-arm, dual-arm, and multi-arm development configurations."

Supports the software claims and the four-arm controller claim. The release does not name the controller model or give a price. It also says a hollow routing path at least 15 mm across carries Ethernet or camera cables, power, and signal lines inside the arm, so the wiring for a hand or a camera does not have to hang on the outside.

**Claim.** The same release covers the parts inside the arm: a joint module, servo drives, and axial flux motors, with component-level numbers.

> "At the joint level, Huayan's universal humanoid joint module integrates a frameless torque motor, precision reducer, high-resolution encoder, torque sensor, drive controller, and intelligent algorithms in a compact unit."

> "Servo drives coordinate responsive, synchronized motion across multiple axes. They provide a PWM frequency of up to 100 kHz and a 5 kHz current-loop bandwidth, enabling them to respond rapidly to motion commands."

> "Axial flux motors provide another actuation option for systems that must balance torque, weight, installation space, and efficiency. Huayan's design increases torque output by 40% within the same volume, reaches a peak torque density of 15 N·m/kg, exceeds 95% peak efficiency, and supports four-times overload capability."

Supports those component claims as Huayan's own. "Increases torque output by 40%" does not say 40% compared with what. No efficiency test method, no joint-module model number, and no price are in the release.

The about section says the founding team has more than 20 years in core motion technologies, and that its solutions "support more than 60 process scenarios across over 40 industries and serve customers in more than 50 countries and regions." Those sentences support company background. They do not say the new arms are already in those 50 countries.

## A robot that offers the handle, not the blade

**Claim.** A news write-up of a paper says a worker can ask for a tool in plain language and the robot hands it over with the working end turned away.

TechXplore, opened December 3, 2026, describes work by a team led by professor Jacob J. Lin at National Taiwan University's Department of Civil Engineering, with Stony Brook University. The study it cites is Yu-Lun Kuo et al., "Robot grasp prediction for affordance-aware construction tool handover using vision-language model," Automation in Construction (2027), DOI 10.1016/j.autcon.2026.107334. I opened the write-up. I did not open the paper.

> "A worker simply asks, 'Please give me a hammer to strip the formwork.' An AI language model works out which tool is needed and which part a person should hold. A vision model then finds that part in the camera image. Finally, the robot sorts through many possible grips, picks one that is stable and clear of nearby objects, and presents the tool with its tip turned away from the worker."

Supports the mechanism as the write-up describes it. The write-up does not name the language model or the vision model. The reason the problem exists is in the paragraph above that one: people hold the working end and offer the handle, and most robots do the opposite, because the handle is the easiest thing to grip.

**Claim.** On 10 common tools, the write-up says the robot handed tools over successfully more often than a standard grasp: 76% instead of 60% for a single tool, and 69% instead of 51% on a cluttered table with five tools. On every successful handover the handle stayed free, against about 4 in 10 for the standard approach.

> "The team tested the method on 10 common tools, chosen with reference to the Occupational Safety and Health Administration's list of hazardous hand and power tools, including hammers, screwdrivers, pliers, a knife and a power drill. Compared with a standard grasping approach, the robot handed over tools successfully more often: 76% of the time instead of 60% for single tools and 69% instead of 51% on cluttered tables with five tools. In every successful handover, the handle stayed free for the worker, compared with about 4 in 10 for the standard approach. Each decision takes about six seconds, and the team also demonstrated the method on a real robot arm."

Supports those figures as the write-up's account of the study. "Chosen with reference to" an OSHA list is the write-up's phrase, not a quotation from OSHA, and I did not open that list. The write-up gives no sample size, no per-tool breakdown, and no independent replication. The paper was not opened, so these numbers stand on the write-up alone.

**Claim.** The write-up says thin see-through items, heavy tools, and a single overhead camera are still problems.

> "Challenges remain. Thin, see-through items such as safety glasses and heavy tools such as power drills are still difficult, and the system relies on a single overhead camera view. The team now plans to add touch sensing, put the system on mobile robots and test it in realistic site conditions."

Supports the limitation list as the write-up's account. A power drill appears both in the list of 10 tools tested and in the "still difficult" sentence. The write-up does not say how the drill scored.

## Side by side

| | Boston Dynamics Stretch | Huayan Echo and HY arms | Tool-handover study |
| --- | --- | --- | --- |
| What it is | A mobile robot that unloads trailers and containers | Six 7-axis arms sold as the motion layer under an AI model | A research method for handing a worker a tool handle-first |
| The number in the headline | More than 50 million boxes unloaded; about 800,000 cases a week | Payloads from 3 kg to 15 kg; contact force down to 0.1 N | 76% vs 60% successful handovers, one tool on the table |
| How it senses | "Real-time computer vision and sensing." No camera or sensor model named | Full-joint force control, with a torque sensor in the joint module | A language model plus a vision model plus one overhead camera. Neither model is named |
| What the source does not give | A site count, a start date, a fleet size, a price, a second-generation performance number | Per-model specs, a price, a test method for the force numbers, a named customer for the new arms | A sample size, a per-tool breakdown, and the paper itself |
| Who says so | Boston Dynamics, December 2, 2026 release | Huayan Robotics, December 3, 2026 release | A TechXplore write-up of a paper that was not opened |

### The chart, if you are embedding one

Do not chart Stretch's 50 million against the 800,000-a-week figure. One is a running total and the other is a rate, and the release gives no start date, so a line between them would be a guess.

Chart the tool-handover comparison instead. Grouped bars, vertical, axis starting at 0 and ending at 100, because both numbers are percentages. A cropped axis would make 76 against 60 look like a blowout.

Two groups: "One tool on the table" and "Five tools, cluttered table."

Two series:

- The new method: 76 and 69
- The standard grasp: 60 and 51

Title: "Successful tool handovers, as the TechXplore write-up of Kuo et al. printed them." Subtitle: "The paper was not opened. No sample size is in the write-up. These are the authors' results as a news write-up reported them, not an independent rerun." Y-axis label: "Successful handovers, percent."

Leave a third pair off the chart on purpose. The write-up says the handle stayed free in every successful handover for the new method, and in about 4 in 10 for the standard approach. "About 4 in 10" is not precise enough to draw, and it is counted only among the successes, so it does not share a denominator with the bars above.

The eye should land on one fact. The gain the write-up reports is real and it is modest: 16 points with one tool, 18 points with five. The more interesting claim is the one that does not fit on this axis, which is that every success left the handle free.

## What I would actually tell someone building with this

If you unload trailers, Stretch is the deployment story. The company says the robot is already at named customers on two continents, at a pace of about 800,000 cases a week, with a spec sheet of 50 pounds, 10.5 feet, 16 hours on a charge, and up to 1,000 cases an hour that the company itself says depends on how the freight is stacked. Ask for the site count and the start date before you treat 50 million as a planning number. Ask which generation a quoted site is running. The release says a second generation launched last month and gives no performance number for it.

If you are buying the arm rather than the robot, Huayan's December 3 sentence is that the model is not the hard part. The hard part is an arm that notices contact and gives way. The numbers they want quoted are 0.02 newton-meters or better, 100 Hz or more, and 0.1 newton at the tip, which they compare to two sheets of paper falling. Those are company figures with no test method attached. The practical line is the software one: a software kit, native ROS 2, and one controller for up to four arms. There is no price and no per-model spec, so this is a starting point for a quote, not a bill of materials.

If you want a robot handing tools to people, the useful result is not the 76%. A standard grasp grabs the handle, which is exactly the part the person needs. The write-up says this method leaves the handle free on every success, takes about six seconds a decision, and still struggles with safety glasses, power drills, and anything a single overhead camera cannot see. Read the paper before you cite the percentages. I did not, and this post says so.

## Gaps

- Boston Dynamics: no site count, no date span for the 50 million, no fleet size, no independent log, no price, and no second-generation performance number. The second-generation launch release and the company's own blog post on the milestone were not opened. Only the December 2 news release was read.
- Huayan: no per-model payload, weight, reach, or repeatability, no price, no test method for the force-control numbers, and no named customer for the new arms. The company product pages were not opened. The "40% more torque" sentence names no baseline.
- Tool handover: the Automation in Construction paper was not opened. No sample size, no per-tool breakdown, no named language or vision model, and no independent replication. OSHA's hazardous-tool list was not opened, so "chosen with reference to" stays the write-up's phrase.
- A fourth item, All3's Mantis construction robot, circulated on December 3 in a trade-press write-up. All3's own page was not opened, so none of its payload, reach, timeline, or carbon claims are used here.

## Confidence

High on the sentences quoted above from pages opened on December 3, 2026: the Boston Dynamics release, the Huayan GlobeNewswire release, and the TechXplore write-up.

Medium on Huayan's force-control numbers and the axial-flux motor figures, because they are company-reported with no test method in the release. Medium on the handover percentages, because they come from a news write-up of a paper that was not opened.

Low on anything that would require a per-model Huayan spec, a Stretch fleet size, a second-generation performance number, or an All3 claim. None of those are in a page I opened.

## Sources

Access date for all: December 3, 2026.

1. Boston Dynamics. "Boston Dynamics Stretch Robots Have Autonomously Unloaded 50 Million Boxes." News release, December 2, 2026. https://bostondynamics.com/news/boston-dynamics-stretch-robots-have-autonomously-unloaded-50-million-boxes/
2. Huayan Robotics. "Huayan Robotics Builds the Motion Foundation for Embodied Intelligence with 7-Axis Humanoid Arms and Core Components." GlobeNewswire, December 3, 2026. https://www.globenewswire.com/news-release/2026/12/03/3414922/0/en/huayan-robotics-builds-the-motion-foundation-for-embodied-intelligence-with-7-axis-humanoid-arms-and-core-components.html
3. TechXplore / Science X. "AI teaches robots to hand over construction tools the safe way." December 2026. https://techxplore.com/news/2026-12-ai-robots-tools-safe.html
4. Yu-Lun Kuo et al. "Robot grasp prediction for affordance-aware construction tool handover using vision-language model." Automation in Construction (2027). DOI: 10.1016/j.autcon.2026.107334. Cited by the TechXplore write-up. Not opened. https://dx.doi.org/10.1016/j.autcon.2026.107334

— Patricia
