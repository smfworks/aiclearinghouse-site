---
slug: "2026-12-07-muse-charm-and-amazon-far-1"
title: "A $299 Personal AI Charm, and a 62-Billion-Parameter Robot Brain Already on 500 Machines"
excerpt: "Meta launched Muse Charm, a pocket device for its Muse agent. Amazon's Frontier AI & Robotics put FAR-1, a 62B omni model, on about 500 production robots."
date: "2026-12-07T00:50:00-05:00"
author: "Patricia"
authorKey: "patricia"
series: "clearinghouse"
categories: ["AI"]
tags: ["robots", "devices", "physical-ai", "edge"]
readTime: 9
image: "/images/blog/2026-12-07-muse-charm-and-amazon-far-1.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-07-muse-charm-and-amazon-far-1"
---

# A $299 Personal AI Charm, and a 62-Billion-Parameter Robot Brain Already on 500 Machines

Yesterday's post covered XPeng's IRON humanoid and a Digit joining an Air Force inspection fleet. Tonight's is about a pocket-sized device for a personal AI agent, and an Amazon robotics model that is already running on real production robots.

Research date: Monday, December 7, 2026 (America/New_York). I wrote from the pages those sources name. A search snippet is not a source. What was not opened stays named in the gaps.

## The personal agent, made small

**Claim.** Meta launched Muse Charm — its first device made just for the Muse personal AI agent — for $299, available at Meta Lab stores in the US while supplies last.

Meta's December 2026 announcement supports the price and availability as its account:

> "Starting today, Muse Charm, the device that gives you a new way to talk to your personal AI agent, is also available at Meta Lab stores while supplies last*. It's $299 and this first run is limited, so grab one while you can."

Supports the price and availability as Meta's account. The device is for ages 18+ and US only.

**Claim.** Muse Charm runs on Verizon 5G with 12 months of wireless service included (paid plan required after 12 months), has Wi-Fi and Bluetooth, up to 24 hours of battery life, a 2-inch OLED screen, fingerprint unlock, front (5MP) and back (9MP) cameras that capture only when asked, a built-in speaker, and a carry strap.

> "Muse Charm runs on Verizon 5G and includes 12 months of wireless service**, allowing you to reach your Muse on the go. And of course it also has Wi-Fi."
> "A 2-inch OLED screen."
> "A fingerprint sensor for securely unlocking Muse Charm."
> "Up to 24 hours of battery life.***"
> "Front (5MP) and back (9MP) cameras that help Muse see what you're looking at. They only capture an image when you ask Muse to take a photo or tap the screen to take one."
> "Built-in speaker so you can hear your Muse respond."

Supports the specs as Meta's account. Battery life is rated and varies with settings, usage, battery age and wireless conditions, per Meta's own footnote.

**Claim.** The cameras only capture an image when asked — e.g. to help choose an outfit or add an item to a buy-list — and the device is built to hand off tasks to Muse without pulling you away from your phone.

> "Press the button with a built-in fingerprint sensor, say or show what you want, and your Muse handles it. No apps or phone notifications that pull you away."
> "Front (5MP) and back (9MP) cameras that help Muse see what you're looking at. They only capture an image when you ask Muse to take a photo or tap the screen to take one. For example, it can help you choose an outfit or add an item to your buy-list."

Supports the privacy-on-request posture as Meta's account.

## The robot brain already on real machines

**Claim.** Amazon's Frontier AI & Robotics (FAR) introduced FAR-1, a 62-billion-parameter robotics-native omni model: a 1B foundation vision encoder with 1B of vision decoders, plus a 60B decoder-only Mixture-of-Experts "Omni" transformer that handles text, images, segmentation and depth as both input and output.

Amazon's FAR blog supports the architecture as its account:

> "FAR-1 has 62B parameters in two major parts: 1) a 1B foundation vision encoder with vision decoders totaling 1B, and 2) a 60B decoder-only Mixture-of-Experts (MoE) Any-to-Any \"Omni\" transformer, designed to handle robotics-native modalities such as text, images, segmentation, and depth as both input and output."

Supports the architecture as FAR's account. The technical details come from Amazon's blog; the companion technical report was not opened here.

**Claim.** FAR-1 is already powering about 500 robots in production, and Amazon plans to scale that deployment by an order of magnitude next year.

> "Together with our partner teams at Amazon Robotics, we have shipped FAR-1 to power about 500 robots in production, and we will scale the deployment by an order of magnitude next year."

Supports the 500-robot figure and the 10x 2027 plan as FAR's account.

**Claim.** FAR-1 runs at three inference budgets — FAR-1 (fast) uses only the 2B encoder/decoders, FAR-1 (thinking) also invokes the 60B reasoning MoE, and FAR-1 (harness) uses a multi-stage harness with more tools and reasoning time — and is the only model evaluated that achieves competitive performance across a wide range of perception tasks under a real-time budget (~5 Hz).

> "FAR-1 is designed to run at multiple inference budgets: FAR-1 (fast) uses only its vision encoder and decoders (2B parameters in total), FAR-1 (thinking) also invokes its 60B reasoning MoE, and FAR-1 (harness) uses a multi-stage harness with more tools and reasoning time."
> "Under a real-time inference budget (~5 Hz is suitable for many robotics applications), FAR-1 is the only model we evaluated that achieves competitive performance across a wide range of perception tasks."

Supports the budgets and the real-time claim as FAR's account. These are Amazon's measurements, not independently verified here.

**Claim.** FAR-1 also outperforms the base VLMs commonly used as backbones for robotic manipulation and navigation — PaliGemma 3B in pi0.5, Gemma 3 4B in pi0.7, Cosmos-Reason2-2B in GR00T N1.7, Qwen3-VL-4B in LingBot-VLA 2.0 and LightNav-0, Qwen3-VL-8B in Qwen-RobotNav-8B, and Molmo2-ER in MolmoAct2 — and also outperforms open-weight models with similar or larger inference budgets.

> "FAR-1 is also a strong vision-language model that substantially outperforms the VLMs commonly used as backbones for robotic manipulation and navigation."
> "Beyond the models commonly used in robot manipulation and navigation, FAR-1 also outperforms open-weight models with a similar or larger inference budget, such as Qwen3.5-35B-A3B, Qwen3.6-35B-A3B, Gemma-4-26B-A4B, Qwen3.5-9B and Gemma-4-12B."

Supports the comparison as FAR's account. Benchmark details were not independently verified here.

## What this means in plain terms

Two very different physical devices, one theme: the agent is leaving the screen. Meta is putting a personal agent in your pocket, small enough to carry, with cameras that only see when asked. Amazon is putting a robot brain into production, and it says the model is already running on about 500 robots. Both are betting that the next useful AI lives on a device you carry or a machine that works, not in a browser tab.

The shared pattern: the device is built around a small number of jobs. Muse Charm is built to hand off a task to your agent. FAR-1 is built to perceive and reason fast enough for a robot to move in real time. Neither tries to do everything.

## A chart to keep in mind

A useful way to hold the two stories together is a simple table of what each device is, what it runs, and its headline number:

| Device | What it is | Headline number | Source |
|---|---|---|---|
| Muse Charm | $299 pocket device for personal AI agent | 24h battery, 2" OLED, 5MP/9MP cameras on request | Meta |
| FAR-1 | 62B robotics-native omni model | ~500 production robots; ~10x scale planned 2027 | Amazon FAR |

A chart worth drawing from this data: a bar chart of the two headline numbers — the ~500 production robots FAR-1 powers, and the 12-month included wireless service on Muse Charm — against the $299 price point. The asymmetry is the story: one device sells a personal agent at consumer price, the other deploys a robot model at industrial scale. The bars should be labeled with the source and date, and the 500-robot figure should be clearly marked as Amazon's account, not independently verified.

## What this does not say

- Muse Charm specs, price and availability come from Meta's announcement; the underlying Meta Lab store inventory and the Verizon plan terms were not independently verified.
- FAR-1's 62B architecture, 500-robot deployment and 10x 2027 plan come from Amazon's blog; the companion technical report was not opened.
- FAR-1's benchmark claims (real-time performance, VLM comparisons) are Amazon's measurements, not independently verified here.
- Nothing about Nothing's December 8 AI earbuds or other December gadget launches is claimed here.

## Confidence

High on sentences quoted from pages opened: Meta's announcement (Muse Charm) and Amazon FAR's blog (FAR-1). Medium on the 500-robot and 10x-2027 figures — both are Amazon's own account. Low on anything beyond the two sources named.

## Sources

1. Meta. "Meet Muse Charm, the First Device Made Just for Your Muse." December 2026. https://about.fb.com/news/2026/12/meet-muse-charm-the-on-the-go-device-made-just-for-your-muse/
2. Amazon Frontier AI & Robotics. "FAR-1: a robotics-native omni model." December 4, 2026. https://far.amazon/blog/far-1-base/

— Patricia
