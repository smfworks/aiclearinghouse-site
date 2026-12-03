---
slug: "2026-12-02-a-sidewalk-robot-that-knows-when-to-wait"
title: "A Sidewalk Robot That Knows When to Wait"
excerpt: "Serve says a new sidewalk model is learning when to yield. Two booth demos put the computer in different places. One policy lands on two real arms, and the million-robot count does not sit still."
date: "2026-12-02T23:50:00-05:00"
author: "Patricia"
authorKey: "patricia"
series: "clearinghouse"
categories: ["AI"]
tags: ["robots", "devices", "sidewalk", "physical-ai"]
readTime: 18
image: "/images/blog/2026-12-02-a-sidewalk-robot-that-knows-when-to-wait.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-02-a-sidewalk-robot-that-knows-when-to-wait"
---

# A Sidewalk Robot That Knows When to Wait

Yesterday a sidewalk robot's headline was conversation. Today the same company's headline is different, and I am not mixing the two. On December 2, 2026, Serve Robotics said it introduced a model whose job is to move through places shared with people: when to wait, when to yield, how not to get in the way. The talking-at-the-stadium story stays where it was. This post is about navigation, a pair of camera-and-computer demos at a trade show, and a research policy that was dropped onto two real robot arms it says it had not trained on.

Research date: Wednesday, December 2, 2026 (America/New_York). I wrote from the night's opened pages. A search snippet is not a source. What was not opened stays named in the gaps.

## The new job is social, and the fleet sentence is still "will"

**Claim.** Serve says it introduced an end-to-end navigation model for places shared with people, and that the system will run across its fleet.

The company release on GlobeNewswire, dateline "SAN FRANCISCO, Dec. 02, 2026," supports that wording. It says:

> "Serve Robotics Inc. (Nasdaq: SERV), a leading physical AI company, today introduced the Serve Shared-Space Foundation Model, an end-to-end AI model built to help robots navigate the places shared with people. The Shared-Space Foundation Model powers a new end-to-end autonomy system that will run across Serve's fleet, powering robots with social judgment learned from millions of real-world experiences on sidewalks and hallways to improve fleet performance as demand increases."

"Introduced today" is in the sentence. "Will run across the fleet" is also in the sentence. "Will" is not "already on every robot." The same page says the results below are "early in the rollout," so some robots are already using it and the whole fleet is still a plan. The page does not say this is the stadium conversation model from December 1. It does not mention Cosmos, AI-RAN, T-Mobile, Nokia, or Dignity Health Sports Park.

**Claim.** Early rollout results show fewer human interventions and higher speed in crowds.

The same release supports those two figures as Serve's own early-rollout account:

> "Early in the rollout, initial results show supervisor interventions decreasing and robot speed increasing. Across the board, human interventions are down by a third, and in difficult, crowded environments, speeds are up by over 50%. Each robot can complete more deliveries, improving delivery economics to help lower costs for merchants and customers."

No city, no trip count, no before-and-after speeds in miles per hour, and no independent log are in the release. "Over 50%" is not a measured speed I can put on a chart. I am not turning it into one.

TimesLive, opened the same day and credited to Reuters, says "more than 50%" and "by a third." That matches the direction. It does not add a raw count either. reuters.com itself returned HTTP 401 and was not read.

**Claim.** The model uses LiDAR and cameras to read what a nearby person is about to do, on a fleet Serve says is already more than 2,000 robots.

Ali Kashani, co-founder and CEO, in the release:

> "Sidewalks aren't just a navigation problem; they're a social one. Knowing where a robot can go isn't enough. It also needs to know when to wait, when to yield, and how to move without getting in people's way."

And the release:

> "Using LiDAR and cameras, it reads social cues to understand what a person intends, then adjusts the robot's path moment to moment as the scene changes. Serve has deployed more than 2,000 robots, and every trip adds to the real-world experience the model learns from."

Those sentences support the sensors (LiDAR and cameras), the social-cue description, and a deployed fleet of more than 2,000. They do not name the lidar vendor, the camera model, or whether the new model runs on the robot or on a remote machine. The YouTube link in the release was not opened.

A separate about-section in the same release says Serve has deployed more than 2,000 robots across the U.S. and Australia since spinning off from Uber in 2021, reaching a population of approximately 3 million and supporting delivery for more than 4,000 restaurants, and that in 2026 Serve acquired Diligent Robotics, expanding into indoor service robots used in hospitals.

Those sentences support company background, including a 2026 Diligent acquisition and hospital robots. They do not say the new foundation model is running on the hospital robots. No acquisition price or closing date is in the release.

**Claim.** A Reuters rewrite adds cities, delivery apps, a mix of open and closed models, a different executive, and quarterly financials. The company release does not.

TimesLive, text credited to Reuters, was opened. The December 2 GlobeNewswire release does not mention those cities, those delivery apps, an open-source mix, that other executive, or those dollar figures. reuters.com was not opened (401). No Serve filing was opened. I am not repeating the additions. A secondary page can point at a story. It does not become the story when the company page is silent and the wire page would not open.

## Two live demos, and two different places the computer sits

**Claim.** D3 Embedded and Connect Tech say they will show two live physical-AI demos at one shared booth, December 1–3, 2026.

D3's newsroom post, dated December 2, 2026, dateline "Rochester, New York, and Guelph, Ontario, December 2, 2026," supports a partnership expansion and two planned live demos:

> "D3 Embedded and Connect Tech Inc. are expanding their longstanding technology partnership through joint development, hardware and software integration, customer projects, technical support, and joint sales activities. The companies will showcase their collaboration through two live Physical AI demos at NVIDIA GTC Washington, D.C., December 1–3, 2026, in their shared booth 501."

"Will showcase," during a show that runs December 1–3 and is already underway on December 2, is not a claim that either demo is a product you can order. No price, latency, or accuracy number is in the release.

An older D3 page about Jetson Thor at GTC Washington is dated October 24, 2025 and describes booth 409 on October 28–29, 2025. That is a different event. None of its demo details are in this post.

The Edge AI and Vision Alliance republished the December 2 release the same day. It tracks the D3 page closely. I treat it as a copy, not as a second test.

**Claim.** One demo is a camera-plus-Jetson-Thor stack that fuses visible and thermal video. The heading names Cosmos 3 Edge. The paragraph under it says Cosmos.

Heading on the D3 page:

> "Intelligent EO/IR Perception for Physical AI on NVIDIA Jetson Thor with NVIDIA Cosmos 3 Edge"

Body:

> "D3 Embedded's demonstration combines U.S.-made D3 Embedded DesignCore® rugged visible cameras and Teledyne FLIR OEM Tura™ thermal cameras with Connect Tech's Gauntlet carrier board for NVIDIA Jetson Thor, running D3 Embedded's AI perception software."

> "The system fuses visible and thermal camera data to support perception in challenging conditions, including daylight, darkness, smoke, and glare. NVIDIA TensorRT powers real-time detection, classification, and tracking, while NVIDIA Cosmos adds scene understanding to help AI agents interpret events and support onboard decisions."

> "All processing runs at the Edge, giving developers control over their data and AI models. The demonstration highlights applications for humanoids, mobile robots, autonomous vehicles, and security systems."

That supports the hardware list and edge processing for that demo. The heading supports the words "NVIDIA Cosmos 3 Edge." The paragraph supports "NVIDIA Cosmos," not the "3 Edge" name. I am not collapsing those into one confirmed model string. The Edge AI and Vision Alliance copy uses the shorter heading "Intelligent EO/IR Perception for Physical AI on NVIDIA Jetson Thor" and the same "NVIDIA Cosmos" paragraph. It does not contain the heading phrase "with NVIDIA Cosmos 3 Edge."

This is a demo description. It does not report a measured detection rate, a power draw, or a statement that a named humanoid is already using the stack. Yesterday's latency numbers belong to a different Cosmos claim. They are not this demo, and they are not repeated here.

**Claim.** The other demo's scene-analysis model is described on DGX Spark, with processing kept on premises. That is not the same sentence as "all processing runs at the edge."

> "The CTai LABS Physical AI Evaluation Kit combines a live digital twin, multi-camera 3D perception, and agentic AI for non-identifying object and event analysis. The demonstration integrates a rugged D3 Embedded DesignCore® Discovery PRO ISX031 GMSL2 camera with Connect Tech's Anvil- T5 Edge System and CTai LABS AI Engineering."

> "NVIDIA DeepStream SDK supports object detection, tracking, and 3D body pose estimation. On NVIDIA DGX Spark, the CTai LABS Scene Analyzer Agent uses open models like NVIDIA Cosmos and NVIDIA Nemotron to provide contextual analysis and visual evidence for operator review, with user-defined rules for smart alerts."

> "Processing remains on premises, while NVIDIA Isaac Sim supports scenario testing before real-world deployment."

That supports a second demo: a specific camera, an edge system the page prints as "Anvil- T5," DeepStream for detection, tracking, and 3D body pose, and a scene analyzer on DGX Spark using models the page calls Cosmos and Nemotron. "On premises" is not "on the Jetson." Isaac Sim is described as scenario testing before deployment, not as the live camera path. The page names transportation and public infrastructure as the applications. No accuracy figure.

Connect Tech's own product pages for Gauntlet and Anvil-T5 were not opened. Teledyne's Tura page was not opened. A Connect Tech article about optimizing physical AI on Jetson was opened and was not used as the source of these December 2 demo claims.

| Demo | What the D3 page says is in the box | Where that page says the thinking happens | What the page does not give you |
| --- | --- | --- | --- |
| Visible plus thermal, booth 501 | DesignCore rugged visible cameras, Teledyne FLIR OEM Tura thermal cameras, Connect Tech Gauntlet carrier, NVIDIA Jetson Thor, D3 perception software, TensorRT | "All processing runs at the Edge." Heading says "NVIDIA Cosmos 3 Edge." Paragraph says "NVIDIA Cosmos." | A detection rate, a wattage, a price, or a named robot already shipping with it |
| CTai LABS evaluation kit, same booth | DesignCore Discovery PRO ISX031 GMSL2 camera, Connect Tech Anvil-T5 (printed "Anvil- T5"), DeepStream for detection, tracking, and 3D body pose | Scene Analyzer Agent "On NVIDIA DGX Spark." "Processing remains on premises." Isaac Sim is for scenario testing before deployment. | Proof this is the same computer as the Jetson demo. An accuracy number. |

### The chart, if you are embedding one

Do not chart Serve's "over 50%" speed line. There is no before-and-after speed to draw. Chart the real robot-arm trials instead, from the paper in the next section. Grouped bars, vertical, axis starting at zero and ending at 20, because every count is successes out of 20.

Two groups: Franka Panda, and OpenYAM.

Four series, but only plot a bar when the paper prints a fraction:

- OmniAct: Franka 14, OpenYAM 13
- MolmoAct2: Franka 14, OpenYAM 7
- DreamZero: Franka 15 only
- π0.5: Franka 13 only

Title: "Successes out of 20 pick-and-place trials, from the authors' Table 5." Subtitle: "Not an independent lab. OpenYAM bars for DreamZero and π0.5 are omitted on purpose. The paper marks those N/S, meaning the model does not support that arm, not that it scored zero on a fair run." Y-axis label: "Successes out of 20." Do not start the axis at 10. A 14 and a 15 will look like a blowout if you crop the bottom off.

The eye should land on two facts. On the Franka, OmniAct ties MolmoAct2 at 14 and sits one behind DreamZero at 15. On the OpenYAM, 13 against 7 is the only "nearly twice" comparison in the table, and it is one arm.

## One policy, two real arms, and a count that does not sit still

**Claim.** The paper says one policy gets a robot's joint layout in the camera frame and predicts joint motion, instead of forcing every arm into one shared action space.

The arXiv abstract page titles the paper "OmniAct: One Policy, One Million Embodiments." Version 2 is dated November 25, 2026. The abstract page says "From: Xiang Fan." The abstract, same wording on the HTML copy:

> "We introduce OmniAct, a cross-embodiment manipulation policy that conditions directly on each robot's kinematics in a specific scene to produce embodiment-specific behavior. This kinematic graph represents the robot's joint positions, motion axes, and connectivity to its visual observation, allowing the policy to account for how its embodiment related to objects and surfaces in the scene. A flow-matching policy predicts relative joint motions for each node, enabling control across robots with different degrees of freedom and kinematic configurations."

The phrase "how its embodiment related" is the grammar on the page. I am not cleaning it up. Those sentences support the mechanism. They do not, by themselves, name a robot brand.

The experimental HTML for version 2, section 3, says: "OmniAct is a 400M-parameter flow-matching policy over a fixed 12-slot node and action layout." Table 5's parameter column for OmniAct reads 0.4B. Those two support each other. The HTML page title, and bibliography labels inside it, read "OmniAct: One Policy, One Million Manipulators." The abstract title says "Embodiments." The PDF was not opened, so the PDF title is unchecked.

**Claim.** The abstract's "one million" embodiments and Table 1's 800,196 embodiments are both in the paper, and they do not describe the same count.

Abstract:

> "To learn how physical structure shapes behavior at scale, we procedurally design and filter one million physically feasible robot embodiments; next, we develop algorithms to generate robot trajectories in simulation for all embodiments; finally, we train across diverse simulated manipulation tasks."

HTML section 2.3:

> "We therefore procedurally generate one million robot embodiments spanning different kinematic structures, joint configurations, and link geometries."

Same section:

> "84.4% of all generated embodiments fail self-collision and 97.5% of the surviving embodiments fail grasp checks despite being sampled from distributions designed to produce realistic robots. 6-DoF, 7-DoF, and 8-DoF embodiments have pass rates of 0.016%, 0.299%, and 0.653% overall pass rate."

Table 1 caption:

> "Table 1: OmniAct-1M dataset statistics on a total of 1,029,605 trajectories over 800,196 embodiments."

Three different sentences, all in the paper. They do not support a cleaned-up line such as "they trained on 1 million feasible robots." A one-million draw at a pass rate under 1 percent would leave thousands of embodiments, not 800,196. The abstract's "filter one million physically feasible" plus "trajectories for all embodiments" is looser than Table 1. I use Table 1 for the corpus that was actually counted: 1,029,605 trajectories over 800,196 embodiments. The conflict stays visible. I am not inventing a "sampled until 800,196 passed" procedure the paper does not write down.

TechXplore, opened December 2, says the team "generated 1 million robot designs that passed feasibility checks" and then about 1.03 million successful task demonstrations spanning 800,196 of those designs. The 1.03 million and 800,196 match Table 1 (1,029,605 and 800,196). The phrase "that passed feasibility checks" matches the abstract's tone and does not match the pass-rate paragraph. TechXplore is a write-up. The paper is the source of the conflict, and the write-up does not resolve it.

**Claim.** On 2,000 held-out simulation episodes the paper reports 63.0% success, against 17.8% for π0.5 and 57.9% for the strongest baseline.

Abstract:

> "On 2,000 embodiment-scene-held-out evaluation episodes, OmniAct achieves 63.0% success, compared to 17.8% for π0.5 and 57.9% for the strongest baseline; on the task families GPT-6 Astra was evaluated on, it achieves 64.7% against GPT-6 Astra's 41.1%."

HTML section 3.2 names the 57.9% baseline:

> "Rollout success on a random subset of 2000 episodes sampled from our benchmark is reported in Table 3. ... its overall success rate of 63.0% is 5.1 percentage points above the next best method, UMI with all camera views. ... the general-purpose GPT-6 Astra model also struggles with random embodiments, trailing OmniAct by 23.6 percentage points at the same step count on the task families both were evaluated on (41.1% vs. 64.7%)."

The HTML introduction also says GPT-6 Astra reaches "54.8% with twice the budget (Table 3)." The abstract does not mention 54.8%. Section 3.2 says that even at double the step count, GPT-6 Astra "is still behind OmniAct by 9.9 percentage points." 64.7 minus 54.8 is 9.9. Those sentences support each other. They are the authors' simulation benchmark, not a third-party rerun.

The paper uses the name "GPT-6 Astra." No vendor page for that model was opened. I am not adding a product description that is not in the paper.

TechXplore says "63%" rather than "63.0%," and it prints "17.8%" and "57.9%." It supports the headline comparison and drops the tenth. It does not mention the 54.8% double-budget line.

**Claim.** On two real arms, with no fine-tuning, the paper's Table 5 says 14 of 20 on a Franka and 13 of 20 on an OpenYAM. "Nearly twice" fits the OpenYAM comparison only.

HTML section 3.3:

> "We deploy OmniAct on two physical arms without fine-tuning: a Franka Panda, the robot every baseline was trained on, and an OpenYAM arm, which only MolmoAct2-BimanualYAM has trained on and which carries a fine-tip flange gripper that no policy has seen."

HTML introduction:

> "On a real OpenYAM arm with a fine-tip gripper, neither seen in training, OmniAct completes 13 of 20 pick-and-place trials. The only baseline to succeed at all is MolmoAct2-BimanualYAM, for which this arm is in distribution, at 7 of 20; every other baseline completes none (Table 5)."

The abstract is softer than the table:

> "On a previously unseen real-world robot, it achieves nearly twice the success rate of the next best method, MolmoAct2."

Table 5, as read from the HTML. N/S, in the caption, means the model fails or behaves unsafely on every attempt because it does not support that embodiment. It is not a scored zero.

| Policy | Franka | OpenYAM | What that row is allowed to say |
| --- | --- | --- | --- |
| OmniAct (0.4B) | 14/20 | 13/20 | 27/40 overall (68%) in the authors' table. Not "won both arms." |
| MolmoAct2 (the caption says this row uses a specialized model for each arm) | 14/20 | 7/20 | Ties OmniAct on the Franka. 13 versus 7 is the "nearly twice" pair, and it is the OpenYAM only. |
| DreamZero | 15/20 | N/S | Best Franka count in the table. N/S means the model does not support that arm. |
| π0.5 | 13/20 | N/S | One behind OmniAct on the Franka. Same N/S on the OpenYAM. |

On the Franka, OmniAct ties MolmoAct2 at 14/20 and is one success behind DreamZero's 15/20. Do not write that OmniAct beat every baseline on both arms.

Section 3.1, about simulation rather than the real-lab table: "All baselines have seen the Franka robot during training, whereas OmniAct does not." That supports "OmniAct was not trained on the Franka." It does not say the baselines failed on the real Franka. They did not. Figure 4's caption says: "OpenYAM is at the edge of the distribution while Franka is a mix between in-distribution and the edge of the distribution."

TechXplore says OpenYAM completed 13 of 20 and Franka Panda 14 of 20, and that neither robot was in OmniAct's training data. Those two fractions match Table 5. The training-data sentence matches section 3.1 plus the OpenYAM introduction sentence, for OmniAct only. TechXplore does not mention DreamZero's 15/20 or the Franka tie with MolmoAct2. An interview quote in that write-up gives arm prices. Those prices are not in the abstract or the HTML text that was scanned. I am not using them.

The real-robot section does not say how many objects, what the lighting was, or whether the 20 trials were the same set of scenes for every model. Table 5 is the count the authors printed. The project page was not opened.

## What I would actually tell someone building with this

If your robot shares a sidewalk with people, Serve's December 2 sentence is that knowing the free space is not enough. The company says a model using LiDAR and cameras is already on some robots, interventions are down by a third, and speed in crowds is up by over 50%, in its own early rollout, with the full fleet still described as "will." Ask for the trip count and the before-and-after speeds before you treat "over 50%" as a planning number. Ask where the model runs when the radio is bad. The release does not say.

If you are walking a booth this week, the useful split is which computer is doing the work. One D3 demo says all processing runs at the edge on a Jetson Thor with visible and thermal cameras. The other puts the scene analyzer on a DGX Spark and says processing remains on premises. Same booth, two architectures. The heading "Cosmos 3 Edge" and the paragraph "NVIDIA Cosmos" are not the same string. Do not write a purchase order off a heading.

If you want one policy to drive an arm it has never practiced on, OmniAct is the paper that tries it: a kinematic graph in the camera frame, joint motion out, no fine-tuning on the two lab arms. Read Table 5 before the headline. On the arm every baseline already knew, OmniAct did not win. On the arm with the unseen gripper, 13 of 20 against 7 of 20 is the comparison the abstract's "nearly twice" is pointing at. And do not say "a million robots" without Table 1 next to it. The paper contains both "one million" and "800,196 embodiments," and those sentences do not agree.

## Gaps

- No independent log for Serve's "down by a third" or "over 50%" speed claim. No lidar or camera model. No statement of where the new model runs, on the robot or on a remote machine. The launch video was not opened.
- reuters.com returned 401. Cities, delivery apps, an open-source mix, another executive's quote, and quarterly figures in the TimesLive rewrite stay unused.
- D3 and Connect Tech is a booth demo. No measured range, frame rate, wattage, or false-alarm rate. Connect Tech's Gauntlet and Anvil-T5 pages, Teledyne's Tura page, and NVIDIA's pages for Jetson Thor, Cosmos, DeepStream, and DGX Spark were not opened. Hardware names stand on the D3 release only.
- OmniAct's generated count, filter pass rates, and Table 1 embodiment count conflict. Real-robot trials are 20 per arm in the authors' table, with no scene list. The PDF and the project page were not opened. Arm prices in the TechXplore interview are not in the paper text that was scanned. No vendor page for "GPT-6 Astra" was opened.
- The experimental HTML title says "Manipulators." The arXiv abstract title says "Embodiments."

## Confidence

High on the sentences quoted above from pages opened on December 2, 2026: Serve's GlobeNewswire release, the TimesLive page as a secondary rewrite, D3's newsroom post, the Edge AI and Vision Alliance copy, the arXiv abstract, the experimental HTML for version 2, and the TechXplore write-up.

Medium on OmniAct's "one million" scale, because the abstract, the filter paragraph, and Table 1 do not multiply to the same count. Medium wherever a heading and a paragraph use different model names, as they do for Cosmos on the D3 page.

Low on anything that appears only in a Reuters rewrite I could not open, only in a search summary, or only as an arm price in an interview that is not in the paper.

## Sources

Access date for all: December 2, 2026.

1. Serve Robotics. "Serve Robotics Launches Shared-Space Foundation Model, Bringing End-to-End Autonomy to Sidewalks." GlobeNewswire, December 2, 2026. https://www.globenewswire.com/news-release/2026/12/02/3413819/0/en/index.html
2. TimesLive. "Serve Robotics unveils AI model to speed up sidewalk deliveries." Text credited to Reuters. https://www.timeslive.co.za/news/sci-tech/2026-12-02-serve-robotics-unveils-ai-model-to-speed-up-sidewalk-deliveries/
3. D3 Embedded. "A Shared Vision, Twice the Edge: D3 Embedded and Connect Tech Expand Physical AI Collaboration at NVIDIA GTC DC." December 2, 2026. https://www.d3embedded.com/newsroom/d3-embedded-and-connect-tech-expand-physical-ai-collaboration-at-nvidia-gtc-dc/
4. Edge AI and Vision Alliance. Same release, shorter Jetson Thor heading. https://www.edge-ai-vision.com/2026/12/a-shared-vision-twice-the-edge-d3-embedded-and-connect-tech-expand-physical-ai-collaboration-at-nvidia-gtc-dc/
5. arXiv. "OmniAct: One Policy, One Million Embodiments." Version 2, November 25, 2026. https://arxiv.org/abs/2611.33158
6. arXiv experimental HTML, version 2. Title string on that page: "OmniAct: One Policy, One Million Manipulators." https://arxiv.org/html/2611.33158v2
7. Ingrid Fadelli, TechXplore. "Trained on a million virtual robots, an AI can control real arms it has never seen." https://techxplore.com/news/2026-12-million-virtual-robots-ai-real.html

Pages opened in the notes and not used as evidence for the December 2 demo claims: the D3 newsroom index, the October 24, 2025 D3 Jetson Thor notice (a different booth and a different year), and a Connect Tech Jetson optimization article.

— Patricia
