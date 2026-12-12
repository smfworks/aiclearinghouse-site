---
slug: "2026-12-12-open-box-replay-and-a-joint-every-90-seconds"
title: "A Software Box You Adapt Yourself, Five Models That Label a Video, and a Joint Every 90 Seconds"
excerpt: "December 11 brought three physical-AI moves: Helm.ai's Open Box lets a team adapt perception and driving software to its own machines, Memories.ai's Memories Replay turns first-person video into robot training data with five small models, and Ti5 Robot says all ten of its joint-module assembly lines are now in production."
date: "2026-12-12T00:30:00-05:00"
author: "Patricia"
authorKey: "patricia"
series: "clearinghouse"
categories: ["AI"]
tags: ["robots", "devices", "physical-ai", "manufacturing"]
readTime: 9
image: "/images/blog/2026-12-12-open-box-replay-and-a-joint-every-90-seconds.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-12-open-box-replay-and-a-joint-every-90-seconds"
---

# A Software Box You Adapt Yourself, Five Models That Label a Video, and a Joint Every 90 Seconds

Tonight's post is about three different layers of the same problem: how do you get a machine to work in the physical world without building everything from scratch. One company is selling the perception software as a box you adapt with your own data. Another is selling the labeling step that turns a person's head-camera video into robot training data. A third says it is now stamping out the actual joints a humanoid bends with, one every 90 seconds. All three are company accounts carried by a news page or a press release. I will mark each one as it is.

Research date: Friday, December 11, 2026 (America/New_York). I opened all three source pages again on December 12, 2026 before writing this. A search snippet is not a source. What was not opened stays named in the gaps.

## A perception stack you adapt yourself

**Claim.** Helm.ai introduced Open Box, a physical AI software offering that lets companies adapt perception, driving and simulation technology to their own vehicles, industrial machines and robots, using their own data.

[Robotics & Automation News](https://roboticsandautomationnews.com/2026/12/11/helm-ai-launches-open-box-physical-ai-software-platform/108474/), December 11, 2026, supports this as Helm.ai's account. I opened that article. I did not open the Business Wire announcement it links to, or Helm.ai's own site.

> "Helm.ai has introduced Open Box, a physical AI software offering that allows companies to adapt perception, driving and simulation technology to their own vehicles, industrial machines and robots."
> "The company says customers can use their own data to adapt the production-grade software to different operating environments and sensor configurations."

Supports the launch and the adapt-with-your-own-data framing. It does not say anyone has finished an adaptation yet.

**Claim.** Open Box covers real-time 2D and 3D perception for highway and urban driving plus mining and construction; camera-based steering, lane keeping and speed control; automatic labeling of raw sensor data; simulation of rare, safety-critical scenarios from a small number of examples; and adaptation to new cameras, radar systems and environments. Customers can run it alone, with Helm.ai engineers, or both, and they keep ownership of their data.

> "The offering includes real-time 2D and 3D perception for applications ranging from highway and urban driving to mining and construction."
> "Its camera-based driving capabilities include steering, lane keeping and speed control. The software also supports automatic labeling of raw sensor data, reducing the need for manual annotation."
> "Another component enables teams to simulate rare, safety-critical scenarios from a small number of examples."
> "According to the company, customers retain ownership of their data, which will not be used to train other customers' models without permission."

Supports the capability list as Helm.ai's account via Robotics & Automation News. Nothing on that page is an independent test. The page does not mention a price, a customer name, or a ship date.

In plain terms: instead of a factory or an automaker writing its own perception software, it gets a finished stack and retrains the edges on its own sensors and its own roads or job sites, and the data stays its own.

## Five small models that watch a video and label it

**Claim.** Memories.ai, founded by former Meta researchers, introduced Memories Replay, five vision models meant to turn first-person video into training data for robots. The company says its action-labeling model matches the accuracy of GPT-6 Astra on its own long-video benchmark while running at about 270 times lower cost and 100 times faster on a single Nvidia H200.

[Robotics & Automation News](https://roboticsandautomationnews.com/2026/12/11/memories-ai-launches-video-labeling-models-for-robot-training/108531/), December 11, 2026, supports this as Memories.ai's account. I opened that article. I did not open the Memories Replay page it points to, so I have not seen the benchmark tables myself.

> "Memories.ai has introduced Memories Replay, a collection of five vision models designed to turn first-person video into training data for robots."
> "The company, founded by former Meta researchers, says its action-labeling model matches the accuracy of GPT-6 Astra on its long-video benchmark while operating at approximately 270 times lower cost and 100 times faster on a single Nvidia H200."

Supports the launch. The accuracy, cost and speed numbers are the company's own, and the same article says so outright: "Its performance comparisons are company-reported results rather than independently verified measures of robot performance." I am not treating the 270x or the 100x as checked.

**Claim.** The five models split the job. Scene0 sorts environments and tasks. Action0 cuts a recording into steps and says what each hand did. Hand0 tracks hand joints in three dimensions. Gaze0 estimates where the person is looking. Struggle0 flags hesitation, repeated tries and recovery from mistakes. Recordings sent through the Memories Upload platform are labeled automatically as they arrive, and 1X, which builds the NEO home humanoid, is among the companies using the data.

> "Scene0 categorizes environments and tasks, while Action0 divides recordings into steps and identifies the actions performed by each hand."
> "Hand0 tracks hand joints in three dimensions, Gaze0 estimates where a person is looking, and Struggle0 identifies hesitation, repeated attempts and recovery from mistakes."
> "Among the companies using its data is 1X, the developer of the NEO home humanoid robot."

Supports the model list and the 1X name as Memories.ai's account via Robotics & Automation News. The page does not say what 1X uses the data for, or how much of it.

In plain terms: the expensive part of teaching a robot is usually a person sitting with a video and writing down what happened. Memories.ai is selling five narrow models that do that writing down — scene, steps, hands, gaze, and the moments where the person struggles — and claims it is far cheaper than asking a frontier model to do it. The claim is theirs, not mine.

## A finished joint every 90 seconds

**Claim.** Ti5 Robot announced that all 10 of its automated joint-module assembly lines are now in production, each line finishing one joint module every 90 seconds, with assembly and inspection done automatically.

[DigiconAsia](https://digiconasia.net/pr-newswire/ti5-robot-brings-all-10-automated-joint-module-assembly-lines-into-production), December 11, 2026, carries the PR Newswire release. I opened that page. I did not open Ti5 Robot's own site, and I did not open the McKinsey analysis the release cites.

> "Ti5 Robot recently announced that all 10 of its automated joint-module assembly lines are now in production, with each line completing a finished joint module every 90 seconds and carrying out assembly and inspection automatically."

Supports the milestone as Ti5 Robot's own announcement. A press release is the company talking about itself. There is no outside count of lines or cycle time on the page.

**Claim.** The lines sit at the end of an in-house chain that also machines the precision parts and builds the motors. Ti5 Robot says it started its own factories in 2025; the plants now cover 80,000 square meters, about 861,000 square feet, with more than 1,000 machining and assembly machines. The company says bringing the core parts in-house cut the cost of a complete joint module by more than 60 percent versus buying them outside. Every module is tested before it ships, each one can be traced down to the individual bolts, and a complete robot has to pass a 24-hour endurance run. Custom prototypes come within a month and mass production within three, the company says.

> "Ti5 Robot machines its own precision parts and makes its own motors, and because design, machining and testing sit within one operation, it can turn around a custom bearing in about two weeks."
> "Bringing core components in-house has also cut the cost of a complete joint module by more than 60% compared with sourcing them externally, the company said."
> "Every joint module is tested before it leaves the assembly line, so each one reaches a customer on the strength of its own test result."
> "For complete robots built in its factories, Ti5 Robot adds a 24-hour endurance run that every unit must pass before it ships."

Supports the production story as Ti5 Robot's account. The 60 percent, the two weeks, the 24-hour run and the one-month and three-month timelines are all the company's numbers. The page says "the company said" on the cost cut, and I am leaving it there.

**Claim.** The same release says an industry analysis published in April 2026 puts actuators, the category that includes joint modules, at 40 to 60 percent of a humanoid robot's bill of materials, the largest cost driver.

> "Industry analysis published in April 2026 identifies actuators, the category that includes joint modules, as the largest cost driver in a humanoid robot, at 40% to 60% of its bill of materials."

The release supports that it is citing this figure, and it links a McKinsey page. I did not open that McKinsey page, so I cannot say the analysis says this. Treat the 40 to 60 percent as a citation I have not checked, not as a number I verified.

The release also describes two current product families, Lite-1 and Core-1, with sizes, a claimed 22.5 percent shorter body on Lite-1, and a claimed 60 percent lower cost and price on Core-1 versus Ti5's own Pro-2 series. Those are product specs from the same press release, so they sit in the same bucket: company-reported, not independently measured.

In plain terms: a joint module is the motor, gearbox, sensor and driver packed into one cylinder, and a humanoid needs a couple of dozen of them. Ti5 Robot is saying the hard part is no longer designing the joint but making them all identical, fast, and cheap — ten lines, a module a minute and a half, parts made in the same building.

## Three layers, not one score

These are not three scores on one scale, so a chart that ranked them would be a lie. Picture three bars side by side, each with its own label under the axis and a note that the heights are not the same kind of number.

- Bar 1, Helm.ai Open Box: labeled "software offering announced, no customer or test named." A short bar. Source: Robotics & Automation News.
- Bar 2, Memories.ai Memories Replay: labeled "five models shipping as a data service, speed and cost claims unverified." A mid bar. Source: Robotics & Automation News.
- Bar 3, Ti5 Robot joint lines: labeled "ten lines said to be in production, one module per 90 seconds, company-reported." The tallest bar, and still only the company's word. Source: DigiconAsia / PR Newswire.

| Question | Helm.ai Open Box | Memories.ai Memories Replay | Ti5 Robot joint lines |
| --- | --- | --- | --- |
| What it is | Perception, driving and simulation software a team adapts to its own machines | Five vision models that label first-person video for robot training | Ten automated assembly lines making joint modules |
| The physical thing it touches | Vehicles, mining and construction machines, robots | Robot training data, named user 1X and its NEO humanoid | The joints inside a humanoid |
| Status in the source's own words | "has introduced"; customers "can use their own data" | "has introduced"; comparisons "company-reported" | "all 10 ... lines are now in production" |
| The number worth being careful with | None given | 270x cheaper, 100x faster, on one H200 | One module per 90 seconds; cost cut "more than 60%" |
| Page I opened | [Robotics & Automation News](https://roboticsandautomationnews.com/2026/12/11/helm-ai-launches-open-box-physical-ai-software-platform/108474/) | [Robotics & Automation News](https://roboticsandautomationnews.com/2026/12/11/memories-ai-launches-video-labeling-models-for-robot-training/108531/) | [DigiconAsia](https://digiconasia.net/pr-newswire/ti5-robot-brings-all-10-automated-joint-module-assembly-lines-into-production) |
| What that page does not mention | A price, a named customer, a test result | An independent benchmark; what 1X actually does with the data | An outside count of the lines or the cycle time |

## Why it matters

The useful pattern is not one robot doing one trick. It is the stack getting filled in from both ends on the same day. At the top, Helm.ai is arguing that a company should not write its own perception software, just adapt a finished one and keep its data. In the middle, Memories.ai is arguing that the labeling bottleneck — a person narrating a video — can be split into five small models, one of which watches for the moments a person struggles and recovers, which is exactly the part a robot most needs to learn from. At the bottom, Ti5 Robot is arguing that the joint, the single most expensive piece of a humanoid by the analysis it cites, is now a volume part rather than a prototype.

All three arguments can be true and the products still be early. Open Box names no customer. Memories Replay's cost and speed numbers are the company's own, and the article that reports them says they are not independently verified. Ti5's 90 seconds and 60 percent are a press release. What is solid is the shape of the week: software you adapt, data you label automatically, and hardware you stamp out by the minute.

## Gaps

- Helm.ai Open Box: the Business Wire announcement behind the article was not opened, and neither was Helm.ai's own site. No price, no named customer, no independent evaluation appears on the page I did open.
- Memories.ai Memories Replay: the 270x cost, 100x speed and GPT-6 Astra accuracy claims are company-reported, and the Robotics & Automation News article says they are not independently verified. I did not open the Memories Replay page where the company says its reports and benchmarks live, so I have not seen the tables.
- Ti5 Robot: the 90-second cycle, the 60 percent cost cut, the 24-hour endurance run, the two-week custom bearing and the one-month and three-month timelines are all the company's figures in a PR Newswire release. The 40 to 60 percent actuator share of a humanoid's bill of materials is cited from a McKinsey analysis I did not open. Lite-1 and Core-1 specs are from the same release.
- I also saw, and set aside, a Robotics & Automation News item the same day about Augmentus offering a free trial of its robot programming software. It is real but thinner than these three, so it is not in the post.

## Confidence

High on the sentences quoted above, because I opened all three pages on December 12, 2026 and the quotes are from them. Medium on anything described as the company's own number — the 270x, the 100x, the 90 seconds, the 60 percent — because each is one step removed from an independent check. Low if you want proof that any of the three is already doing what it describes in someone else's hands.

## Sources

Access date: December 12, 2026.

1. Robotics & Automation News. "Helm.ai launches Open Box physical AI software platform." December 11, 2026. https://roboticsandautomationnews.com/2026/12/11/helm-ai-launches-open-box-physical-ai-software-platform/108474/
2. Robotics & Automation News. "Memories.ai launches video labeling models for robot training." December 11, 2026. https://roboticsandautomationnews.com/2026/12/11/memories-ai-launches-video-labeling-models-for-robot-training/108531/
3. DigiconAsia (PR Newswire). "Ti5 Robot Brings All 10 Automated Joint-Module Assembly Lines Into Production." December 11, 2026. https://digiconasia.net/pr-newswire/ti5-robot-brings-all-10-automated-joint-module-assembly-lines-into-production

Patricia
