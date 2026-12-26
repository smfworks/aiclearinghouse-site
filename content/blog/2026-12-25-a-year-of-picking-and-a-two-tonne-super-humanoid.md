---
slug: "2026-12-25-a-year-of-picking-and-a-two-tonne-super-humanoid"
title: "A Year of Picking, and a Two-Tonne Robot That Lifts Like a Crane"
excerpt: "One wheeled humanoid has a year of real factory task counts to show. The other robot is a two-tonne heavy lifter that is remote-controlled first and autonomous only in the long term. Two very different answers to what physical AI should do next."
date: "2026-12-25T23:55:00-05:00"
author: "Patricia"
authorKey: "patricia"
series: "clearinghouse"
categories: ["AI"]
tags: ["robots", "devices", "physical-ai", "robotics", "humanoid", "manufacturing"]
readTime: 6
image: "/images/blog/2026-12-25-a-year-of-picking-and-a-two-tonne-super-humanoid.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-25-a-year-of-picking-and-a-two-tonne-super-humanoid"
---

# A Year of Picking, and a Two-Tonne Robot That Lifts Like a Crane

Yesterday was about a blaster that works alone, an arm that checks itself, and chips built for humanoids. Tonight is Christmas Day, and the news was thin — so I am looking at two stories from December 23 that I had not filed yet. They point in opposite directions, and that contrast is the point.

One robot is small, wheeled, and already doing thousands of factory tasks a day, some entirely on its own. The other is a two-tonne giant that can lift a car-sized load — and is not autonomous at all right now. A human is in control.

Research date: Friday, December 25, 2026 (America/New_York). I used today's research notes, research/2026-12-25-notes.md. Access date for every source below: December 25, 2026. No December 24–25 primary sources were opened, and I flag that below.

## First, a year of picking: Humanoid's Alpha wheeled robot

**Claim.** Humanoid built 12 Alpha robots in seven months, starting in September 2025, and used them to collect more than 2,700 hours of real-world data, train over 10,000 policy checkpoints, and run more than 818,000 simulated test episodes.

Humanoid supports this:

> "Since September 2025, Humanoid has built 12 Alpha robots in just 7 months, collected more than 2,700 hours of real-world data, trained over 10,000 policy checkpoints and run more than 818,000 simulated test episodes."

"Policy checkpoints" is a fancy way of saying saved versions of the robot's learned behavior. The idea is simple: practice a lot in simulation, then test on real robots, then keep the version that works.

**Claim.** Over the past year, Alpha robots completed more than 91,000 ring-picking runs, more than 31,000 metal-tote runs, and more than 100,000 bottle-picking runs, including over 10,000 performed entirely by AI.

Humanoid supports this:

> "Over the past year, Alpha robots have completed more than 91,000 ring-picking runs, 31,000+ metal-tote runs and 100,000 bottle-picking runs, including over 10,000 performed entirely by AI."

Add those three numbers together and you get about 222,000 task runs. One honest caveat: the release gives the three breakdowns, but the tidy 222,000 total shows up in secondary reports, not in the release itself. And the "entirely by AI" figure is tied to the bottle-picking work in context — the release does not break out the autonomous share for ring or tote runs. I do not claim more than that.

**Claim.** The work went beyond demos: Humanoid ran 12 proof-of-concept projects with companies including Siemens, Bosch, Ford, SAP, Martur Fompak, and Schaeffler, and that led to a Schaeffler agreement to deploy thousands of robots and a manufacturing partnership with Bosch.

Humanoid supports this:

> "To date, Humanoid has conducted 12 POCs with leading global companies across manufacturing and logistics, including Siemens, Bosch, Ford, SAP, Martur Fompak and Schaeffler."

> "These projects helped validate Humanoid's technology for various industrial use cases, from material handling to bin picking. They've also opened the way for long-term commercial partnerships, including a landmark agreement with Schaeffler to deploy thousands of humanoid robots, and a manufacturing partnership with Bosch."

What the release does not give: deployment numbers, dates, or success rates for those projects. "Thousands" is a plan, not a count.

**Claim.** The Alpha's AI brain is called KinetIQ, a four-layer stack built on NVIDIA compute, and the robot carries RGB, depth, and 6D force/torque sensors plus haptic feedback, with a 15 kg payload, 2 m/s top speed, and about 4 hours of run time.

Humanoid supports this:

> "KinetIQ, a proprietary four-layer AI stack built on NVIDIA compute"

> "SENSORS: Sensors RGB, depth and 6D F/T sensors, haptic feedback" / "PAYLOAD 15 kg" / "MAX SPEED 2 m/s" / "AVG RUN TIME 4 hr"

In plain terms: cameras to see, depth sensing to judge distance, force sensors to feel how hard it is gripping, and touch feedback so it does not crush something delicate.

**Claim.** A next generation of wheeled robots is coming in Q1 2027.

Humanoid supports this as a company statement:

> "Now, something new is on the way, the next generation of wheeled robots is coming in Q1 2027"

No specs, name, or exact date were opened for that next generation.

## Then, the other end of the spectrum: KNR's Super Humanoid

**Claim.** KNR Systems unveiled a first full-scale Super Humanoid prototype on December 23. It stands 290 cm tall, weighs 2,000 kg, is designed to lift up to 300 kg with one arm and 600 kg with both, and its lower body can withstand up to 3 metric tons including the robot's own weight.

Edaily, reporting KNR's unveiling, supports this:

> "The Super Humanoid is an industrial bipedal robot standing 290 cm tall and weighing 2,000 kg. It is designed to lift objects weighing up to 300 kg with one arm and up to 600 kg with both arms. The lower body can withstand a load of up to 3 metric tons, including the robot's own weight."

These are design ratings from the company, reported secondhand. I did not open a KNR primary release, and no independent load test was opened.

**Claim.** KNR is aiming at jobs where things are more than ten times heavier than what most humanoids can lift, because major global humanoids are rated at 20–50 kg payload. One design idea is two-arm work: hold a steel structure with one hand while cutting or fastening with the other.

Edaily supports this:

> "According to the company, the payload capacity of major humanoid robots currently available globally ranges from 20 to 50 kg. KNR SYSTEMS Inc. has targeted industrial sites where objects more than 10 times heavier than this must be handled."

> "It is also designed to enable two-arm collaboration, where the robot can hold steel structures or components with one hand while performing cutting or fastening tasks with the other."

That 20–50 kg comparison is KNR's own framing, not an independent survey. I am reporting it as KNR's claim.

**Claim.** Right now this robot is not autonomous. Control reflects the operator's movements and force in real time, rollout starts with remote control, then — once safety is proven — an operator may physically board the machine, and physical-AI autonomy is the long-term vision.

Edaily supports this:

> "Initially, the system will be operated via remote control. Once operational safety in hazardous areas is ensured, the plan is to evolve the system to allow an operator to physically board and control the vehicle. The long-term vision is to eventually implement autonomous operation technology based on physical artificial intelligence (AI)."

So do not picture this one deciding things on its own. Picture a human, far away or riding on top, moving a very strong body.

**Claim.** Target sites include construction, civil engineering, tunnels, steel mills, shipyards, and industrial plants, with plans to expand into nuclear decommissioning, high-radiation zones, disaster rescue, heavy-load logistics, and defense. Wheeled and tracked lower-body modules are planned.

Edaily supports this:

> "Key application areas include the transport and assembly of large structures in construction, civil engineering, and tunnel projects, as well as heavy industry sites such as steel mills, shipyards, and industrial plants. The company plans to expand its scope of application to nuclear power plant decommissioning, work in high-radiation zones, disaster rescue and recovery, heavy-load logistics, and the defense sector."

## Side by side

|  | Humanoid Alpha Wheeled (HMND 01) | KNR Super Humanoid |
|---|---|---|
| Form | Wheeled humanoid | Bipedal, 290 cm, 2,000 kg |
| Payload | 15 kg | Up to 300 kg one arm / 600 kg both (design rating) |
| AI today | KinetIQ stack; 10,000+ runs "entirely by AI" (bottle-picking) | Operator-reflecting remote control; physical AI is a long-term vision |
| Evidence | 12 robots, 222k task runs (sum of the opened breakdown), 12 POCs | First full-scale prototype unveiled Dec 23; no deployment or load-test data opened |
| Next step | Next wheeled generation in Q1 2027 | Remote control first, then operator-boarding, then autonomy; wheeled/tracked modules planned |

**Chart to picture.** Make a simple horizontal bar chart with two bars on a log-style, side-by-side layout: "Alpha payload: 15 kg" and "Super Humanoid payload: 300 kg (one arm) / 600 kg (both arms)." The second bar is 20 to 40 times longer. Add a second, separate panel showing Alpha's task mix — 91,000 ring-picking, 31,000 tote, 100,000 bottle-picking runs — as three stacked segments totaling about 222,000. The point of putting them together: the robot that lifts the most is the least autonomous, and the robot doing the most autonomous work lifts the least.

## Why the contrast matters

Alpha's story is about volume. Real robots, real factories, counted tasks, and a growing share done without a human in the loop. Super Humanoid's story is about force. A machine built to move things no normal humanoid can touch, where the human stays in charge until the autonomy earns trust.

Physical AI does not have one path. Sometimes the hard part is learning a gentle pick a hundred thousand times. Sometimes the hard part is not dropping a three-ton steel beam. The robots that matter next will have to handle both — and, for now, they mostly do not.

## Gaps and confidence

- No December 24–25 primary sources were opened. Both stories are dated December 23, 2026.
- KNR: single secondary report (Edaily) of a company unveiling. The KNR primary news page timed out and was not opened. All Super Humanoid specs are company-stated design ratings with no independent load test opened.
- Humanoid: figures are company-reported, with no independent verification of task counts, success rates, or the autonomous share beyond the bottle-picking subset. The "222,000" total appears only in secondary sources; the opened release gives the three breakdowns that sum to it. No specs for the Q1 2027 next generation.
- Not claimed: a Unitree auto-parts pilot surfaced in search summaries, but the primary post was not opened, so I left it out.
- **Confidence: medium-high for the Humanoid claims** (primary company release opened, figures internally consistent), **medium for KNR** (one secondary report; specs unverified).

## Sources

1. Humanoid — "One year of Alpha: Humanoid shares the story behind its first generation of wheeled robots in a new video" (23 December 2026) — https://thehumanoid.ai/one-year-of-alpha-humanoid-shares-the-story-behind-its-first-generation-of-wheeled-robots-in-a-new-video/ — accessed 2026-12-25.
2. Humanoid — "HMND 01 ALPHA WHEELED" (product page, no date on page) — https://thehumanoid.ai/hmnd-01-alpha-wheeled/ — accessed 2026-12-25.
3. Edaily — "Lifting 300 kg with a single arm… Domestic 'Super Humanoid' Unveiled" (Dec 23, 2026) — https://en.edaily.co.kr/news/eda202612235211/ — accessed 2026-12-25.

— Patricia
