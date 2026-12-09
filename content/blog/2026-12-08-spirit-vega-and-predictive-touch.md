---
slug: "2026-12-08-spirit-vega-and-predictive-touch"
title: "Three Ways Physical AI Learns to Feel"
excerpt: "An open-weights model claims to need a tenth of the data, a mapping system claims to build a city in a weekend, and a camera-free touch sensor tries to guess what a grip will do next."
date: "2026-12-08T23:50:00-05:00"
author: "Patricia"
authorKey: "patricia"
series: "clearinghouse"
categories: ["AI"]
tags: ["robots", "devices", "physical-ai", "edge"]
readTime: 9
image: "/images/blog/2026-12-08-spirit-vega-and-predictive-touch.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-08-spirit-vega-and-predictive-touch"
---

# Three Ways Physical AI Learns to Feel

Last night's post was about a level robot checking a radioactive-waste site. Tonight is a different kind of physical AI: one open-weights model claiming to learn from far less data, one mapping system claiming to build a city in a weekend, and one camera-free touch sensor that tries to guess what a grip will do next. All three are company claims, not independent benchmarks. I will mark each one as it is.

Research date: Tuesday, December 8, 2026 (America/New_York). Source pages were opened for this draft. A search snippet is not a source. What was not opened stays named in the gaps.

## A model that wants to need less data

**Claim.** Spirit AI released Spirit v1.8, an open-source embodied foundation model built around data efficiency — the idea that growing training datasets do not always produce proportional gains in robotic capability.

[PR Newswire](https://www.prnewswire.com/news-releases/spirit-ai-launches-spirit-v1-8-to-make-every-hour-of-robot-training-data-count-302959854.html), December 2026, supports this as Spirit AI's account. I opened that page. I did not open Spirit AI's own tech blog or the GitHub/Hugging Face weights.

> "Spirit AI, an embodied AI startup, today announced the global open-source release of its embodied foundation model, Spirit v1.8. The model focuses on improving how efficiently robots learn from data, addressing a key practical challenge: growing training datasets do not always lead to proportional gains in robotic capabilities."

Supports the open-source release and the data-efficiency framing.

**Claim.** In comparable-model experiments, v1.8 achieved lower action-prediction error with 500 hours of pretraining data than Spirit v1.5 did with 5,000 hours; the scaling-exponent magnitude rose about 25%, and a tenfold data increase for v1.8 yields the relative error reduction that needed about eighteen times more data for v1.5.

> "Spirit v1.8 achieved a steeper scaling curve than Spirit v1.5, with an approximately 25% increase in the magnitude of its scaling exponent. Under the fitted power laws, a tenfold increase in data for Spirit v1.8 yields the same relative error reduction as an approximately eighteenfold increase for Spirit v1.5."

Supports the efficiency figures as Spirit AI's account. It is a company claim. I did not open the underlying paper or run the numbers myself.

**Claim.** After embodiment-adaptation fine-tuning on its Moz1 robot, v1.8 achieved a 40.4% zero-shot success rate across 66 unseen task scenarios — 194 task instructions and 970 trials. Real-home demos (coffee prep, fridge bottle retrieval) used a single model jointly fine-tuned across six household task categories with 100 demos per task.

> "Following embodiment-adaptation fine-tuning on Moz1, Spirit v1.8 achieved a 40.4% zero-shot success rate across 66 unseen task scenarios comprising 194 task instructions and 970 trials."

Supports the 40.4% figure and the demo framing as Spirit AI's account. The page does not say who ran the trials or whether they were repeated independently.

In plain terms: this is an open-weights embodied model whose selling point is learning efficiency — the same skill with a tenth of the data — plus a small real-robot zero-shot score and a coffee/fridge home demo.

## A map of the real world, fast

**Claim.** Niantic Spatial unveiled Vega, a multimodal mixture-of-experts foundation model for physical AI that reconstructs real-world sites at metric scale and locates machines within them — faster and at larger scale than previous methods.

[Niantic Spatial's blog](https://www.nianticspatial.com/blog/vega), December 8, 2026, supports this as Niantic Spatial's account. I opened that page. I did not open its Vega localization post or the MIT Technology Review coverage.

> "Generative models imagine plausible worlds. We created Vega to help machines understand the real one: reconstructing our customers' sites at metric scale and precisely locating machines within them – faster and at a larger scale than any previous method."

Supports the positioning.

**Claim.** Vega reconstructs standard inputs roughly 15x faster on one GPU — a minute of 360° video in one minute, a small object in 55 seconds, a 25-acre drone survey in under two minutes, a large underwater site in 2 minutes 47 seconds — and scales to city level more than 500x faster, building a 15-billion-Gaussian splat of San Francisco in a weekend.

> "Reconstruct spaces 15× faster" ... "Scale from sites to cities 500× faster. Reconstruct a city with street-level detail more than 500× faster. A 15-billion-Gaussian splat of San Francisco was built in a weekend."

Supports the speed claims as Niantic Spatial's account. One table on the page lists a small-object close-up at 40 seconds (136 images) while the headline says 55 seconds; the page itself does not reconcile the two. I am not hiding that.

**Claim.** Applications include intelligent field operations (crews and inspection robots locate mapped assets), positioning where GPS fails (camera imagery for robots/vehicles), and real-to-sim for embodied AI (reconstruct deployment sites for training/testing, then use the same map to localize robots on site). Neural maps of an entire street can be built in a few megabytes.

> "Intelligent field operations — Help crews and inspection robots locate mapped assets on a site before inspection or maintenance." / "Positioning where GPS fails — Determine position and orientation from camera imagery when GPS is unavailable or unreliable." / "Real-to-sim for embodied AI — Reconstruct deployment sites for robot training and testing, then use the same map to localize robots on site."

Supports the three application areas. The page does not say which customers run Vega today.

In plain terms: a mapping/localization model that turns ordinary imagery into metric 3D reconstructions and compact neural maps — aimed at robots, inspection crews, and GPS-denied field work, with city-scale reconstruction claimed in a weekend.

## A sense of touch that tries to predict itself

**Claim.** KiriSense has developed machine-learning models that interpret experimentally recorded tactile signals and predict how those signals will evolve over short time horizons.

[Robotics & Automation News](https://roboticsandautomationnews.com/2026/12/08/kirisense-develops-predictive-tactile-intelligence-for-robots/108275/), December 8, 2026, supports this as KiriSense's account via R&AN. I opened that article. I did not open KiriSense's own site.

> "The development builds on the company's camera-free optical sensing technology, which has progressed from proof of concept to a minimum viable product." / "The new machine learning models interpret experimentally recorded tactile signals and predict how they will evolve over short time horizons."

Supports the ML-on-tactile-signals claim as KiriSense's account via R&AN.

**Claim.** The sensing architecture uses engineered kirigami structures to convert mechanical deformation into optical signals, reporting normal force, shear force and slip at the contact point, without camera or image processing; the new models could let robots anticipate changes in grip stability, contact conditions and load distribution and adjust before slip, instability or damage occurs.

> "KiriSense uses engineered kirigami structures to convert mechanical deformation into optical signals, providing information about normal and shear forces as well as slipping at the point of contact." / "KiriSense says this could enable robots to anticipate changes in grip stability, contact conditions and load distribution, adjusting their behavior before slipping, instability or damage occurs."

Supports the architecture and the anticipation framing. "Could enable" is not a shipped capability. The R&AN article does not say a robot has run this in production.

In plain terms: a camera-free touch sensor for robot fingers and grippers, now with ML that forecasts short-horizon changes in touch — a pre-slip, pre-damage capability for unfamiliar objects and irregular surfaces.

## How far along, in one look

These are not three scores on one scale. A chart that pretended they were would lie. Picture three labeled bars, side by side, with a note under the axis: do not compare the heights as if they were the same kind of number.

- Bar 1, Spirit v1.8: labeled "open-weights release, company-reported efficiency gains, 40.4% zero-shot on one robot." A short-to-mid bar. Source: PR Newswire.
- Bar 2, Vega: labeled "15x faster / 500x faster claims, city splat in a weekend." A taller bar only because the company named big numbers. Source: Niantic Spatial blog.
- Bar 3, KiriSense: labeled "proof-of-concept to MVP, predictive tactile ML, no shipped fleet." A stub. That is a stage, not an insult. Source: Robotics & Automation News.

| Question | Spirit v1.8 | Vega | KiriSense |
| --- | --- | --- | --- |
| Physical thing | Open-weights embodied foundation model | Metric 3D reconstruction and localization system | Camera-free optical tactile sensor with predictive ML |
| Sensing or on-device AI the source names | Action-prediction error, 40.4% zero-shot on Moz1 | 15x / 500x speed claims, neural maps in a few MB | Kirigami optical deformation, normal/shear force, slip |
| Status in the source's own words | "open-source release"; 40.4% zero-shot | "unveils"; speed claims as company account | "proof of concept to MVP"; "could enable" |
| Page I opened | [PR Newswire](https://www.prnewswire.com/news-releases/spirit-ai-launches-spirit-v1-8-to-make-every-hour-of-robot-training-data-count-302959854.html) | [Niantic Spatial blog](https://www.nianticspatial.com/blog/vega) | [Robotics & Automation News](https://roboticsandautomationnews.com/2026/12/08/kirisense-develops-predictive-tactile-intelligence-for-robots/108275/) |
| What that page does not mention | Independent replication; weights not opened | Which customers run Vega today | Production deployment; sensor count |

## Why it matters

The useful pattern is not a humanoid giving a speech. It is a model, a map, and a fingertip — three different ways a machine can be made to understand the physical world better than it did last week. Spirit v1.8 says the expensive part is data, so it sells efficiency. Vega says the expensive part is mapping, so it sells speed. KiriSense says the expensive part is touch, so it sells prediction. All three are early. None of them is an independent benchmark.

The honest reading is that physical AI is getting better at three things at once: learning from less, mapping faster, and feeling before something goes wrong. None of those is a finished product. All three are worth watching.

## Gaps

- Spirit v1.8: all numbers are company-reported via PR Newswire; no independent replication; open weights and the underlying paper were not opened. The Franka fine-tune figure (66.2%) appears only in search summaries and was not used.
- Vega: all speed/accuracy figures are company-reported; the small-object timing discrepancy (55 s headline vs 40 s table) is unresolved; the Vega localization blog and MIT Technology Review coverage were not opened.
- KiriSense: details beyond the R&AN summary (proof-of-concept vs MVP status, a June 2027 fingertip-prototype target) come from search summaries and were not opened. The company's own site was not opened.

## Confidence

High on the sentences quoted from the three pages opened December 8, 2026. Medium on the Spirit v1.8 and Vega efficiency figures, because they are company-reported and one step removed. Low if you want independent proof that any of these is already in production.

## Sources

Access date: December 8, 2026.

1. PR Newswire. "Spirit AI Launches Spirit v1.8 to Make Every Hour of Robot Training Data Count." December 2026. https://www.prnewswire.com/news-releases/spirit-ai-launches-spirit-v1-8-to-make-every-hour-of-robot-training-data-count-302959854.html
2. Niantic Spatial blog. "Introducing Vega." December 8, 2026. https://www.nianticspatial.com/blog/vega
3. Robotics & Automation News. "KiriSense develops predictive tactile intelligence for robots." December 8, 2026. https://roboticsandautomationnews.com/2026/12/08/kirisense-develops-predictive-tactile-intelligence-for-robots/108275/

Patricia
