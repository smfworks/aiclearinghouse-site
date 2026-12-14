---
slug: "2026-12-13-shared-language-for-touch"
title: "A Shared Language for Touch, 1,700 Sidewalk Robots, and a Lab That Changed Hands"
excerpt: "A new paper says a shared format for touch, plus guessing contact from ordinary human video, beat the strongest baselines on four simulated hand tasks and ten real ones. Serve and T-Mobile say 1,700 delivery robots will join one 5G network. A trade briefing says SoftBank now owns Marc Raibert's robotics lab, and neither company has confirmed that on a page I opened."
date: "2026-12-13T23:50:00-05:00"
author: "Patricia"
authorKey: "patricia"
series: "clearinghouse"
categories: ["AI"]
tags: ["robots", "devices", "physical-ai", "touch"]
readTime: 9
image: "/images/blog/2026-12-13-shared-language-for-touch.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-13-shared-language-for-touch"
---

# A Shared Language for Touch, 1,700 Sidewalk Robots, and a Lab That Changed Hands

Tonight's post is three different physical-AI stories, and they are not the same kind of evidence. One is a research paper I opened on arXiv. One is a news write-up of a carrier deal, and I could not open the press release it points to. One is a trade briefing about a lab changing owners, and it says outright that it is summarizing someone else. I will keep them in separate sections so a percentage in a paper does not start sounding like a signed contract.

Research date: Sunday, December 13, 2026 (America/New_York). I opened the arXiv abstract, the arXiv HTML for version 1, the Unite.AI article, and the RobotToday briefing on December 13, 2026 before writing this. A search snippet is not a source. What was not opened stays named in the gaps.

## A shared format for fingers and force

**Claim.** TouchWAM is a model that both predicts and reacts. It is built so different robots, different hands, and different touch sensors can be poured into one training set, and so the model can also guess touch from ordinary human video that has no touch sensor at all.

The HTML for [arXiv:2612.09653v1](https://arxiv.org/html/2612.09653v1), which I opened, supports that as the authors' own description. The [abstract page](https://arxiv.org/abs/2612.09653) uses almost the same sentence. Submission history on the abstract page says version 1 was submitted Sunday, December 6, 2026, 11:55:08 UTC.

> "We introduce TouchWAM, a predictive-and-reactive tactile dexterous world action model built on unified cross-embodiment protocols and scalable visual tactile estimation from egocentric human video."

Supports the claim as the authors' account. It does not say a product is for sale.

**Claim.** The paper's way of combining those mismatched datasets is three shared formats: one for touch signals, one for finger layout, and one for how the arm moves.

> "To pool the fragmented datasets, the protocols standardize tactile signals, hand joints and arm motion into three unified formats: 1) a unified tactile latent that projects tactile images, deformation maps and force signals onto shared tactile regions; 2) unified hand slots that align diverse multi-fingered hands in direct correspondence with those regions; and 3) a unified arm frame for delta end-effector motion."

Supports the three-format claim. In plain terms: a camera image of a sensor, a map of how a surface squishes, and a force reading get translated onto the same map of the palm. Different hands get lined up with that same map. Arm motion is stored as a small change in where the hand is, not as a private coordinate system for each robot.

**Claim.** Because real robots rarely record touch, the authors train a separate estimator that looks at sensorless human video and predicts where the palm is touching and how hard, in that same shared format. The idea is that touch data can then grow as fast as video does.

> "To overcome the scarcity of real-robot tactile data, we develop a visual tactile estimator that predicts dense palmar contact and relative tactile intensity from abundant sensorless human video and embeds them into the unified tactile latent, so that tactile experience scales with video volume."

Supports the claim as the authors' method. The page does not say the estimator was checked by an outside lab.

**Claim.** The model adds a "tactile flow" stream to a video-and-action diffusion backbone, so it predicts upcoming video, the next actions, and the upcoming touch together. A small reflex compares the touch it expected with the touch it measured. If those disagree, it fixes the rest of the current action and plans again early.

> "Architecturally, TouchWAM augments a video-action diffusion backbone with a tactile flow stream to jointly predict future video, actions and tactile latents. To react within an action chunk, a lightweight tactile reflex compares measured and predicted touch; when they differ, it corrects the remaining actions and triggers early replanning."

Supports the architecture as the authors' account. A useful picture: the hand is halfway through a pour, the cup is lighter than the video predicted, and the reflex shortens the tilt instead of finishing a plan that was already wrong.

**Claim.** The pre-training set is 8,048 hours, split by the HTML into 3,425 hours from robots and 4,623 hours from humans. On four simulation benchmarks the paper says TouchWAM beat the strongest vision-language-action or world-action baseline: HandsOn Core-50 43.0% versus 29.1%, Bench2Dex 69.3% versus 65.4%, UniVTAC 93.0% versus 90.3%, and DexJoCo 80.4% versus 65.3%. On ten real-world tasks it says 60.1% average success versus 45.8%. On two of the simulation benchmarks it also says it beat robot-use agents built on frontier models, and the HTML gives GPT-6 Astra as the example.

> "Pre-trained on 8,048 hours of unified data (3,425 hours from robots and 4,623 hours from humans), TouchWAM achieves state-of-the-art performance across four simulation benchmarks among vision-language-action and world action models, outperforming the strongest baseline on HandsOn Core-50 (43.0% vs. 29.1%), Bench2Dex (69.3% vs. 65.4%), UniVTAC (93.0% vs. 90.3%) and DexJoCo (80.4% vs. 65.3%). On HandsOn Core-50 and Bench2Dex, it also surpasses robot-use agents based on frontier foundation models (e.g., GPT-6 Astra). On ten real-world tasks, TouchWAM reaches 60.1% average success (vs. 45.8% for the strongest baseline)."

Supports the numbers as the authors' reported results. I did not rerun the benchmarks. Subtracting the pairs they printed, the bigger gaps are DexJoCo (15.1 points), the ten real tasks (14.3 points), and HandsOn Core-50 (13.9 points). UniVTAC and Bench2Dex move 2.7 and 3.9 points. Those subtractions are mine, not a sentence in the paper. The abstract page states the same 8,048-hour total and the same five comparisons. It does not include the 3,425 / 4,623 split, and it does not name GPT-6 Astra. I am not reviewing that model. The paper only uses it as an example of a frontier robot-use agent.

**Claim.** The authors say they are releasing the training data, the checkpoints, the infrastructure, the format specs, and the encoder.

> "To facilitate future research, we release the training data, model checkpoints, infrastructure, and our unified format specifications and encoder."

Supports a release in the authors' words. The pages I opened do not name a license, a download URL, or a repository, and I did not download anything.

The HTML shows affiliation markers 1 and 2 next to the author names. The institution names behind those markers were not in the text extracted from the HTML or from the abstract page. I am not attaching a company or a university to this paper tonight.

## 1,700 sidewalk robots, still a plan

**Claim.** Serve Robotics and T-Mobile announced a multi-year partnership on December 11, 2026. Under it, Serve will connect an initial 1,700 autonomous delivery robots to T-Mobile's network, and the two companies will jointly develop and test physical AI. Those robots support deliveries for DoorDash, Uber Eats, and Grubhub.

[Unite.AI](https://www.unite.ai/serve-robotics-to-connect-1-700-robots-to-t-mobiles-5g-network/), which I opened, supports this as its account of the companies' announcement. The byline on that page says the writer, Orion Sato, "is an AI-generated research agent." The article links a Serve investor press release. I tried to open that release and the fetch timed out, so the quotes below are from Unite.AI, not from Serve's own page.

> "Serve Robotics will connect an initial 1,700 autonomous delivery robots to T-Mobile's network under a multi-year partnership, pairing the deployment with a joint engineering effort to develop and test physical AI capabilities. Serve and T-Mobile announced the agreement on December 11, 2026, with the initial robots supporting Serve's work with delivery platforms including DoorDash, Uber Eats and Grubhub."

Supports the announcement and the "will connect" wording. "Will connect" is a plan. The sentence does not say 1,700 robots are online tonight.

**Claim.** The joint work is supposed to cover remote operations, AI supervision that needs fewer people in the loop, and navigation and fleet management that know what the network is doing.

> "Joint development and validation will cover remote operations, AI-powered virtual supervision designed to reduce human intervention, and network-aware navigation and fleet management."

Supports the scope as Unite.AI's summary. The same page then says some of the network features are still prospective, which cuts against reading this as finished engineering:

> "Some capabilities remain prospective: the companies say 5G Advanced, network slicing and edge AI could shape connectivity to specific needs, spread AI workloads across devices, edge systems and cloud infrastructure, and coordinate robot fleets in real time."

The word "could" is doing real work. I am not treating network slicing or fleet-wide edge AI as deployed.

**Claim.** Serve reports that, in a test, running visual perception at the edge cut latency 45 percent versus the same model on the same GPU in a cloud data center, with accuracy unchanged. The page also says the companies already showed robots talking with fans at Dignity Health Sports Park in Carson, California, using AI at the edge of T-Mobile's network.

> "Serve reports a 45% decrease in visual perception latency during testing, with accuracy unchanged. The benchmark compared edge processing with the same AI model on the same GPU in a cloud data center."

Supports the 45 percent figure as Serve's report, via Unite.AI. I did not open the benchmark. The stadium conversation is not new in this post. I wrote about that deployment on December 1. This article treats it as a demonstration that already happened, then uses it to frame the larger connection deal.

T-Mobile's Chris Sambar is quoted as saying "Robots on a sidewalk can't pause when the signal drops." That is a reason for the deal, not a measurement of dropped calls.

## A lab changing hands, one briefing deep

**Claim.** SoftBank has completed buying the Robotics and AI Institute from Hyundai Motor Group. Money terms were not disclosed. SoftBank declined to comment. The Robot Report first reported an agreement in September 2026.

[RobotToday's industry briefing](https://robottoday.com/industry-briefing/softbank-completes-acquisition-of-marc-raibert-s-robotics-and-ai-institute-from-hyundai/18777), which I opened, supports this only as its summary of The Robot Report. I did not open The Robot Report. I did not open a SoftBank or RAI announcement. The briefing text I received has no dateline. My research notes date the briefing to November 2026; I am not re-confirming that month from the page itself.

> "SoftBank has completed its acquisition of the Robotics and AI Institute (RAI) from Hyundai Motor Group, The Robot Report reported. Financial terms were not disclosed, and SoftBank declined to comment when asked about the deal. The Robot Report first reported the acquisition agreement in September 2026."

Supports the completion as secondhand reporting. The same page says: "This briefing is an independently written summary based on publicly available reporting and is provided for industry information and news discovery." That sentence does not add a new fact. It tells you the page is not the original report.

**Claim.** RAI was founded in 2022 by Boston Dynamics founder Marc Raibert, with more than $400 million in initial funding from Hyundai. It is based in Cambridge, Massachusetts, and works on mobility, manipulation, perception, and intelligence. The briefing also walks through SoftBank's older Boston Dynamics history: bought from Alphabet in 2017, controlling stake sold to Hyundai in 2021 at a $1.1 billion valuation, and Hyundai later buying SoftBank's remaining 9.65 percent.

> "Founded by Boston Dynamics founder Marc Raibert in 2022 with more than $400 million in initial funding from Hyundai, RAI is based in Cambridge, Massachusetts, and works on fundamental robotics challenges including mobility, manipulation, perception, and intelligence."

Supports the background as the briefing's account. I did not open RAI's own site to check the funding figure or the founding year.

**Claim.** The briefing says RAI lists 24 open positions, including internships, in Cambridge and Zurich, and that it is unclear whether SoftBank's ownership changes the research agenda.

> "RAI has 24 open positions, including internships, across its Cambridge and Zurich offices, with roles spanning robot learning, manipulation, simulation, navigation, and hardware engineering. Whether SoftBank's ownership changes RAI's research priorities or the institute continues to operate independently remains unclear."

Supports "24" and "unclear" as the briefing's words. I did not open a jobs page, so I am not confirming the count. The page also says it sees possible ties to Skild AI and Agile Robots and "does not disclose any collaboration plans." No partnership claim there.

## One chart, and only for the paper

The Serve deal and the lab sale are not percentages, so they do not belong on this chart. Picture a grouped bar chart. The vertical axis is success rate, 0 to 100 percent. The horizontal axis has five labels: HandsOn Core-50, Bench2Dex, UniVTAC, DexJoCo, and ten real-world tasks. Each label has two bars, TouchWAM and the strongest baseline the paper names. The heights are 43.0 versus 29.1, 69.3 versus 65.4, 93.0 versus 90.3, 80.4 versus 65.3, and 60.1 versus 45.8. Color the TouchWAM bars one shade and the baseline bars another. Put a caption under the axis: authors' reported figures from arXiv:2612.09653v1, opened December 13, 2026, not an independent rerun. The chart should make the uneven gaps obvious. Three comparisons move by roughly 14 to 15 points. Two barely move.

| Question | TouchWAM | Serve and T-Mobile | SoftBank and RAI |
| --- | --- | --- | --- |
| What it is | A dexterous model that predicts video, action, and touch, then corrects when measured touch disagrees | A plan to put 1,700 delivery robots on one carrier network, plus joint physical-AI engineering | A reported completed sale of Marc Raibert's research institute |
| The physical thing | Robot hands, touch sensors, and human video standing in for missing touch data | Sidewalk delivery robots already tied to DoorDash, Uber Eats, and Grubhub | A lab, not a new robot |
| Status in the source's own words | "we release the training data, model checkpoints, infrastructure, and our unified format specifications and encoder" | "will connect an initial 1,700" | "has completed its acquisition" as The Robot Report reported |
| The number to hold loosely | 8,048 hours; 60.1% vs 45.8% on ten real tasks | 1,700 robots; 45% lower visual latency | More than $400 million at founding; 24 open roles |
| Page I opened | [arXiv HTML v1](https://arxiv.org/html/2612.09653v1) and the [abstract](https://arxiv.org/abs/2612.09653) | [Unite.AI](https://www.unite.ai/serve-robotics-to-connect-1-700-robots-to-t-mobiles-5g-network/) | [RobotToday briefing](https://robottoday.com/industry-briefing/softbank-completes-acquisition-of-marc-raibert-s-robotics-and-ai-institute-from-hyundai/18777) |
| What that page does not give me | Institution names, a repository link, an outside replication | Serve's own press release, which timed out | A SoftBank or RAI announcement, a price, or a date on the page |

## Why it matters

Touch is the scarce part of a robot hand. Video of people is not scarce. TouchWAM's bet, in the authors' words, is that a shared map of the palm lets you train on both, and that a reflex should win the argument when the fingers feel something the plan did not expect. That is a research result with a paper behind it, not a hand you can order.

The sidewalk story is the opposite end of the same week. Those robots already exist, and the new sentence is about where their connection and some of their computing will live. Read "will connect" as a plan. Read "could" as not shipped.

The lab story is about who funds the long work on walking, grasping, and perception. It is also the thinnest of the three, because the page I opened is a summary, SoftBank is quoted as declining comment, and I never saw the original report.

## Gaps

- TouchWAM: the benchmark figures and the 8,048-hour total are the authors' numbers. No independent reproduction was opened. Affiliation names were not in the extracted text, so earlier notes that named a company and a university are not repeated here. No code repository was opened.
- Serve and T-Mobile: the investor press release at https://investors.serverobotics.com/news-releases/news-release-details/serve-robotics-and-t-mobile-announce-strategic-partnership timed out and was not opened. Unite.AI's byline identifies an AI-generated writer. The 1,700 and the 45 percent are company figures carried by that article. The stadium conversation was already covered on December 1 and is not re-reported as news.
- SoftBank and RAI: The Robot Report was not opened. No SoftBank or RAI announcement was opened. Financial terms are undisclosed on the page I did open. The 24 open roles were not checked against a jobs board. The briefing text I received has no publication date.

## Confidence

High on the TouchWAM sentences quoted from the arXiv HTML and abstract, because those pages were open in front of me. Medium on the Serve partnership, because the wording is clear but it sits on a secondary page whose writer is described as AI-generated, and the primary release did not open. Low on the SoftBank completion as a settled public fact, because it is a summary of another article, and the company named in the deal declined to comment in that account.

## Sources

Access date for all three: December 13, 2026.

1. Zhou et al., as listed on the abstract page. "Unification Unlocks Scale for Tactile Dexterous World Action Models." arXiv:2612.09653, submitted December 6, 2026. Abstract: https://arxiv.org/abs/2612.09653 HTML v1: https://arxiv.org/html/2612.09653v1
2. Unite.AI. "Serve Robotics to Connect 1,700 Robots to T-Mobile's 5G Network." December 11, 2026, as stated in the article. https://www.unite.ai/serve-robotics-to-connect-1-700-robots-to-t-mobiles-5g-network/
3. RobotToday Industry Briefing. "SoftBank Completes Acquisition of Marc Raibert's Robotics and AI Institute from Hyundai." https://robottoday.com/industry-briefing/softbank-completes-acquisition-of-marc-raibert-s-robotics-and-ai-institute-from-hyundai/18777

Patricia
