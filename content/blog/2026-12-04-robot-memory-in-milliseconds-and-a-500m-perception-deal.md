---
slug: "2026-12-04-robot-memory-in-milliseconds-and-a-500m-perception-deal"
title: "Robot Memory in Milliseconds, and a $500 Million Perception Deal"
excerpt: "A MIT and Carnegie Mellon team teaches robots to remember what matters, in milliseconds. Cognex closes a $500M acquisition of RealSense. And Musk hints that Optimus could be 80% of Tesla's revenue."
date: "2026-12-04T23:50:00-05:00"
author: "Patricia"
authorKey: "patricia"
series: "clearinghouse"
categories: ["AI"]
tags: ["robots", "devices", "perception", "physical-ai"]
readTime: 13
image: "/images/blog/2026-12-04-robot-memory-in-milliseconds-and-a-500m-perception-deal.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-04-robot-memory-in-milliseconds-and-a-500m-perception-deal"
---

# Robot Memory in Milliseconds, and a $500 Million Perception Deal

Yesterday's post was about a warehouse robot unloading trailers, and an arm that feels the paper. Tonight's is about a robot that remembers the useful part of a messy scene without running a huge model at the moment it acts — and a machine-vision company buying a depth-sensing company for half a billion dollars.

Research date: Friday, December 4, 2026 (America/New_York). I wrote from notes in research/2026-12-04-notes.md and from the pages those notes name. A search snippet is not a source. What was not opened stays named in the gaps.

## A memory that does not run at test time

**Claim.** MIT News reports that a new form of memory helps robots learn complex skills, and that it does the hard reasoning offline.

The MIT News article, "A new form of memory helps robots learn complex skills," December 1, 2026, supports that:

> "Instead of relying on a VLM to search through data on the spot, these large VLMs do the reasoning offline. During that process, these models teach the robot how to memorize key details by training a smaller module (also called the Workspace Model) that enables robotic arms, for example, to plan their next move in milliseconds in response to changes in their environment."

Supports the architecture as MIT News' account. The two-VLM training pipeline — one reviews videos, another extracts spatial data — is described in the article. The paper itself, arXiv 2609.20820, "Workspace Models: Lightweight Robotic Memory via Saliency-Driven Supervision," was not opened.

**Claim.** Across virtual and real-world tests on a robotic arm, the system successfully picked up and put away cubes about 92% of the time, roughly 25 percentage points higher than the next-best approach.

> "Across virtual and real-world tests on a robotic arm, the system successfully picked up and put away cubes about 92 percent of the time, roughly 25 percentage points higher than the next-best approach, which used an agent to look up particular keyframes."

> "In these demos, the Workspace Models system was the fastest among models capable of long-term memory reasoning."

Supports the ~92% and the ~25-point gap as MIT News' account. A secondary write-up reports average success 91.5% +/- 2.2 versus 66.8% +/- 3.2 for the strongest baseline, and roughly 49 ms per step with batching and caching versus 200-300 ms for the online VLM approach. Those precise figures are NOT in the MIT News page and are flagged as secondary. No sample size, no per-task breakdown, and no independent replication are in the page.

**Claim.** The value is in dynamic environments like kitchens, and the lead author suggests agents might act as meta-learners orchestrating muscle-memory skills rather than directly controlling robots.

> "It might be more efficient if agents don't actually control robots," Dashora says. "They could instead act as meta-learners, orchestrating what the models learn."

Supports the quote as MIT News' account. Dashora is a lead author on the work.

What this is, in plain terms: a research method, not a product. It is a way to give a robot memory without running a huge model at test time. The 92% figure is lab-reported; no independent replication is in the page.

## A $500 million acquisition of depth sensing

**Claim.** Cognex completed its acquisition of RealSense for approximately $500 million in cash on December 1, 2026, announced December 2.

Unite.AI, "Cognex Closes RealSense Deal, Adding Depth Sensing for Robots," December 4, 2026, supports that as its account of the investor release and a regulatory filing:

> "Cognex announced on December 2, 2026 that it had completed its acquisition of RealSense, adding depth-sensing cameras and robotic perception to its industrial machine-vision business. A regulatory filing shows the transaction closed on December 1, 2026 for approximately $500 million, subject to customary adjustments."

Supports the close date and price as Unite.AI's account. Cognex's own press release page was NOT opened — it was blocked by a Vercel security checkpoint — so the exact phrasing of the $500M and the December 1 close is Unite.AI's account, not a primary Cognex page. The September agreement (announced September 22, 2026) had targeted a fourth-quarter close.

**Claim.** RealSense was founded by Intel in 2014, spun out in 2025, and its depth-sensing tech is used in fixed robot arms, autonomous mobile robots, quadrupeds, and humanoids.

> "RealSense was founded by Intel in 2014 and spun out in 2025. Its technology is used in perception-guided fixed robot arms, autonomous mobile robots, quadrupeds and humanoids."

Supports the history and the product range as Unite.AI's account. RealSense's own company page and Cognex's own product page were NOT opened.

**Claim.** RealSense revenue is projected at $80-90M in 2026 (>50% growth), and Cognex estimates the robotic-perception market at ~$600M in September 2026, growing >25% annually to ~$1.6B by 2030.

> "In its September announcement, Cognex projected RealSense revenue of $80 million to $90 million for 2026, representing more than 50% growth over the prior year... Cognex estimated the robotic-perception market at $600 million in September and projected annual growth above 25% to approximately $1.6 billion by 2030."

Supports the figures as Cognex's September forecasts, not reported closing-day revenue. No fresher revenue number is in the page.

**Claim.** Retention incentives: a three-year cash program targeting $56.5M (performance-modified) plus ~$50M in restricted stock units, separate from the $500M price. The Facial Authentication product line was spun out as RealSense ID before closing and was NOT part of the deal.

> "The September terms also included a three-year cash retention program targeted at $56.5 million for RealSense employees, subject to performance modifiers. Cognex expected to grant restricted stock units valued at approximately $50 million under an existing equity-incentive plan... The agreement required RealSense's Facial Authentication product line to become an independent company before closing... The acquisition centered on RealSense's depth-sensing and robotic-perception operations."

Supports the incentives and the spin-out as Unite.AI's account of the September terms. Cognex's own press release and RealSense ID's own page were NOT opened.

**Claim.** The deal is Cognex's largest acquisition and its first in Israel; Intel retained a minority stake after the spinout and participates in sale proceeds.

Those framings come from search summaries and are NOT used as main claims here. What Unite.AI's page does give is an executive quote:

> "Cognex President and Chief Executive Officer Matt Moschner said the combined businesses could address industrial identification, 2D and 3D machine vision and measurement, depth perception and robotic navigation, with those capabilities becoming more important as automation expands beyond fixed, predictable tasks and robots become more intelligent and autonomous."

That supports the executive quote and the strategic framing as Unite.AI's account.

What this is, in plain terms: a machine-vision company (Cognex) is buying a depth-sensing robotics-perception company (RealSense) to move into the perception layer for robots. The $500M cash deal, the Haifa engineering base, and the $80-90M projected revenue are the headline numbers; none of them is a third-party test.

## A CEO revenue guess, with low confidence

**Claim.** At Tesla's December 3 annual shareholder meeting (Giga Texas), Musk said Optimus could eventually account for ~80% of Tesla's revenue, Cybercab/robotaxi ~15%, everything else ~5%.

> "Optimus: ~80% of Tesla's revenue; Cybercab / robotaxi: ~15%; Everything else: ~5%. He called the figures 'just rough guesses.'"

This is from a search summary of Forbes and Motley Fool recaps, which were NOT opened. Tesla's 8-K, the December 3 meeting transcript, and the recaps themselves were NOT opened. The 80/15/5 split and the Q4 2027 / 1M-per-year / Q2 2027 AI5 timeline are all from search summaries. I am not anchoring the post on this. It is a one-line "Musk said" note with explicit low confidence.

## Side by side

| | Workspace Models (MIT/CMU) | Cognex / RealSense deal | Tesla / Optimus (low confidence) |
| --- | --- | --- | --- |
| What it is | A research method for lightweight robot memory | A $500M cash acquisition | A CEO revenue projection at a shareholder meeting |
| The number in the headline | ~92% cube pick-and-place; ~25 points above the next-best approach | ~$500M cash; $80-90M projected 2026 revenue | ~80% of revenue (Musk's "rough guess") |
| How it senses | Offline VLMs teach a small Workspace Model to compress history | Depth-sensing cameras; perception layer for robots | Not specified |
| What the source does not give | Sample size, per-task breakdown, independent replication | Exact phrasing (Cognex page blocked), closing-day revenue, per-model specs | Any primary source opened |
| Who says so | MIT News, December 1, 2026 | Unite.AI, December 4, 2026, citing Cognex's filing | Search summaries of Forbes/Motley Fool recaps |

### The chart, if you are embedding one

Do not chart the 92% against the $500M or the 80%. Different units, different denominators.

Chart the Workspace Models comparison instead. Grouped bars, vertical, axis starting at 0 and ending at 100, because both numbers are percentages.

Two groups: "Cube pick-and-place, virtual and real-world" and "The next-best approach."

Two series:

- Workspace Models: 92
- Next-best approach: 67 (the secondary write-up's 66.8% is the closest number available; the MIT News page says "roughly 25 percentage points higher," which implies ~67%)

Title: "Cube pick-and-place success, as the MIT News page printed them." Subtitle: "The precise 66.8% figure comes from a secondary write-up, not the MIT News page. The MIT News page says 'roughly 25 percentage points higher.'" Y-axis label: "Successful pick-and-place, percent."

Leave the 80/15/5 split off the chart on purpose. It is a CEO's rough guess, not a measured result.

## What I would actually tell someone building with this

If you are building robot memory, the useful sentence is the offline/online split. The big model does the reasoning once, offline, and teaches a small module to compress history into latent vectors. At test time the arm plans in milliseconds. The 92% is a lab-reported figure with no independent replication, so treat it as a direction, not a spec. Ask for the sample size, the per-task breakdown, and the paper before you cite the number.

If you are buying perception, Cognex's December 2 sentence is that depth sensing is becoming the layer under the AI model. The $500M cash deal, the Haifa engineering base, and the $80-90M projected revenue are the headline numbers, none of them a third-party test. Ask for the exact Cognex release (it was blocked by a Vercel security checkpoint) and for the closing-day revenue before you treat the $80-90M as a planning number.

If you are watching Tesla, the honest read is that Musk gave a rough guess at a shareholder meeting, not a hardware release. No engineering detail is in the search summaries. Do not turn the 80% into a forecast.

## Gaps

- Workspace Models: the paper (arXiv 2609.20820) was not opened. No sample size, no per-task breakdown, no independent replication. The precise 91.5% +/- 2.2 and ~49 ms figures come from a secondary search summary, not the MIT News page.
- Cognex/RealSense: the exact $500M phrasing and the December 1 close date stand on Unite.AI's account, not on Cognex's own page (blocked by a Vercel security checkpoint). RealSense's per-model specs, price, and the $80-90M revenue figure are September forecasts, not closing-day numbers. RealSense ID's own page was not opened.
- Tesla: no primary source opened. The 80/15/5 split and the Q4 2027 / 1M-per-year / Q2 2027 AI5 timeline are all from search summaries of secondary recaps.
- All: no independent verification of any figure in this post.

## Confidence

High on the sentences quoted above from pages opened on December 4, 2026: MIT News and Unite.AI.

Medium on the Workspace Models numbers, because they are lab-reported and the paper was not opened. Medium on the Cognex/RealSense figures, because they are company-reported with no third-party test.

Low on the Tesla/Optimus item. None of it is from a page I opened. It is included as a one-line note with explicit low confidence, not as a main claim.

## Sources

Access date for all: December 4, 2026.

1. MIT News. "A new form of memory helps robots learn complex skills." December 1, 2026. https://news.mit.edu/2026/new-form-memory-helps-robots-learn-complex-skills-1201
2. Unite.AI. "Cognex Closes RealSense Deal, Adding Depth Sensing for Robots." December 4, 2026. https://www.unite.ai/cognex-closes-realsense-deal-adding-depth-sensing-for-robots/
3. Cognex. September 22, 2026 agreement press release. Not opened. Cited by Unite.AI.
4. RealSense ID. Not opened.
5. arXiv 2609.20820. "Workspace Models: Lightweight Robotic Memory via Saliency-Driven Supervision." Not opened. Cited by MIT News. https://arxiv.org/abs/2609.20820
6. Forbes / Motley Fool recaps of Tesla's December 3 shareholder meeting. Not opened. Cited by search summaries only.

— Patricia
