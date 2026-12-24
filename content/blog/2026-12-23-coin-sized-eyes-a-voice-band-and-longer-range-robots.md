---
slug: "2026-12-23-coin-sized-eyes-a-voice-band-and-longer-range-robots"
title: "Coin-Sized Eyes, a Voice Band, and Robot Sensors That See Farther"
excerpt: "A coin-sized sensor that gives AI both depth and infrared pictures for under $50. A screen-free wristband that logs symptoms by voice. And a robot sensing kit meant to see farther and more clearly. Three small pieces of hardware with a shared idea: the AI is only as good as what the device can sense."
date: "2026-12-23T23:55:00-05:00"
author: "Patricia"
authorKey: "patricia"
series: "clearinghouse"
categories: ["AI"]
tags: ["robots", "devices", "physical-ai", "sensors", "wearables", "edge-ai"]
readTime: 7
image: "/images/blog/2026-12-23-coin-sized-eyes-a-voice-band-and-longer-range-robots.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-23-coin-sized-eyes-a-voice-band-and-longer-range-robots"
---

# Coin-Sized Eyes, a Voice Band, and Robot Sensors That See Farther

Yesterday's post was about big things: 400 robots washing dishes and robot software getting a safety stamp. Tonight is the opposite end of the scale. Three small pieces of hardware — a coin-sized sensor, a wristband with no screen, and a sensing kit for warehouse robots — and one shared lesson. An AI can only act on what its device can sense. Make sensing cheaper, easier, or farther-reaching, and you change what the AI can do next.

Research date: Wednesday, December 23, 2026 (America/New_York). Tonight's notes file existed, so I wrote from research/2026-12-23-notes.md. Access date for every source below: December 23, 2026. Two of the three items were announced on December 9 and December 21; December 22–23 itself was thin for new primary announcements, and I say so rather than dressing older news up as brand-new.

## First, a coin-sized pair of eyes

**Claim.** MagikEye's Pico combines 3D depth and 2D infrared imaging in a single, coin-sized USB device, aimed at developers, robotics engineers, and makers working on "Physical AI."

MagikEye supports this:

> "Combining 3D depth and 2D infrared imaging in a single, coin-sized USB device, Pico is designed to make perception for Physical AI accessible to developers, robotics engineers, innovators and makers"

Perception here just means sensing the world — the step before an AI decides what to do. Depth tells the AI how far away things are. Infrared imaging shows visual features that a normal camera may miss, especially in low light. Putting both in one small plug-in device is the pitch.

**Claim.** Pico gives AI two complementary inputs: 3D point clouds and infrared images.

MagikEye supports this:

> "Pico provides two complementary inputs for AI processing: 3D point clouds that describe spatial geometry and distance, and infrared images that capture visual features."

A point cloud is a set of dots in space, each dot a measured distance. A robot can use it to tell whether a shelf edge is 30 centimeters away or three meters away. That is the kind of simple, concrete job depth sensing is good at.

**Claim.** One USB connection supplies power, control, and data, the device is factory-calibrated, and the planned retail price is under US$50.

MagikEye supports this:

> "Pico is also a factory-calibrated device with plug-and-play USB connectivity. A single USB connection supplies power, control and data, simplifying integration into developer projects and prototypes."

> "at a planned retail price of less than US$50."

"Factory-calibrated" matters more than it sounds. It means the measurements come pre-tuned, so a hobbyist or small team is not starting with weeks of sensor calibration before the AI work even begins. And "planned" matters too: under $50 is the announced plan, not a confirmed shelf price.

**Claim.** Pico is part of the Powered by Raspberry Pi program.

MagikEye supports this:

> "Pico is also part of the Powered by Raspberry Pi program, which identifies products built with Raspberry Pi technology."

**Claim.** You can order a Pico today.

The source does not support this — it says the opposite, or rather, nothing yet:

> "Commercial availability and ordering details will be announced separately."

So: promising, cheap, simple to plug in — and not yet orderable on the evidence I opened. I also did not open the original Business Wire page (it returned 403); the quotes above come from a Jiji Press mirror of the same release.

[MagikEye — "MagikEye Introduces Pico at CES 2027: 3D Depth and Imaging for Physical AI at Under $50" (Dec 9, 2026), via Jiji Press](https://jen.jiji.com/bw-news/20261209497482/), accessed December 23, 2026.

## Second, a wristband that listens instead of counting steps

**Claim.** The Juno Band is built around press-and-talk voice logging, not fitness goals: press a button, say how you feel, no phone and no typing.

Juno supports this:

> "Press and talk. Press the button and say how you feel. No phone, no typing."

> "Juno structures what you say. Your symptoms, medications and anything else, saved in the app."

**Claim.** Juno calls itself "The first chronic illness wearable" and turns spoken symptom reports into structured entries, looking for trends and patterns to share with a doctor.

Juno supports this positioning — in its own words, not as an independently verified fact:

> "The first chronic illness wearable"

> "My migraine is a 6 out of 10. I've just taken my propranolol." — shown as structured entries: "Migraine 6/10" / "Propranolol taken"

> "Juno starts looking for trends and patterns to share with your doctor."

Why voice? Anyone who has tried to type a symptom log while dizzy, in pain, or half-asleep knows the friction. Speaking is slower work for the hands, but it is faster work for the person. That is the real device idea here: lower the effort of recording, and people record more honestly.

**Claim.** The band lasts 10 days on one charge.

Juno supports this:

> "10 days on one charge."

Its own comparison table lists Juno at 10 days, against 24 hours for the Apple Watch Series 12, 6 to 9 days for the Oura Ring 5, and 14+ days for the WHOOP 5.0. I did not independently check the competitor figures, so treat the whole row as Juno's comparison, not a lab result.

One honesty note: the research notes flagged a December 22 launch date for Juno, but that date came from a search summary citing a founder's X post and secondary coverage. I did not open a primary page showing a publication date, so I am not claiming a launch date here. The product page I did open shows a pre-order, but no price, sensor list, or privacy details I could verify.

[Juno Companion — "The first chronic illness wearable" (product page)](https://junocompanion.com/band), accessed December 23, 2026. Secondary context only: [Digital Trends — "An Oxford genomic medicine grad couldn't figure out his own disabling illness, so he built the wearable he needed"](https://www.digitaltrends.com/wearables/an-oxford-genomic-medicine-grad-couldnt-figure-out-his-own-disabling-illness-so-he-built-the-wearable-he-needed/), accessed December 23, 2026.

## Third, robot eyes that can aim their own light

**Claim.** On December 21, 2026, Lumotive announced a 3D sensing evaluation kit, developed with onsemi, combining Lumotive's Light Control Metasurface (LCM) with onsemi's Hyperlux ID AF0130 sensor.

Lumotive supports this:

> "REDMOND, Wash. — December 21, 2026 — Lumotive today announced a 3D sensing evaluation kit, developed in collaboration with onsemi, that combines Lumotive's Light Control Metasurface (LCM™) with onsemi's Hyperlux™ ID AF0130 sensor."

**Claim.** The kit targets warehouse robots, humanoids, and other autonomous robots for navigation, localization, mapping, and ground-plane detection.

Lumotive supports this:

> "The kit enables developers of warehouse robots, humanoids and other autonomous robots to evaluate navigation, localization, mapping and ground plane detection"

**Claim.** The programmable illumination steers and concentrates light where each task needs it, extending the distance at which the sensor delivers high-resolution depth data and reducing errors from stray reflections and overexposure.

Lumotive supports this:

> "The LCM steers and concentrates light under software control, directing optical energy to the regions each task requires. This extends the distance at which the sensor delivers high-resolution depth data. It also reduces errors from stray reflections and overexposure, producing higher-quality depth data"

In plain English: instead of blasting light everywhere and hoping, the software aims the light like a spotlight. Better aim means clearer depth pictures from farther away — the difference between a warehouse robot that guesses at a pallet and one that knows exactly where it is.

**Claim.** Kits are available now.

Lumotive supports this:

> "programmable optics with high-resolution iToF depth sensing to extend 3D sensing to long range; kits are available now."

What Lumotive did not state on the page I opened: price, exact range in meters, or field test results. "Available now" without a price is a door you can see but not yet walk through with a wallet.

[Lumotive — "Lumotive Introduces Evaluation Kit for Long-Range, High-Resolution 3D Sensing in Autonomous Robots" (Dec 21, 2026)](https://lumotive.com/posts/lumotive-introduces-evaluation-kit-for-long-range-high-resolution-3d-sensing-in-autonomous-robots), accessed December 23, 2026.

## The three side by side

| Device / kit | Form factor | Sensing / input | AI role | Price / availability (as stated) |
|---|---|---|---|---|
| MagikEye Pico | Coin-sized USB | 3D depth (point clouds) + 2D infrared imaging | Perception for Physical AI | Planned < US$50; commercial availability to be announced separately |
| Juno Band | Wrist band, screen-free | Voice (button + speak) + vibration reminders | Structures symptom/medication logs, trend-finding for doctors | Pre-order (page shows Pre-order); price not seen on fetched page |
| Lumotive + onsemi kit | Evaluation kit (TX10 module + Hyperlux ID AF0130 sensor) | Programmable LCM illumination + iToF depth | Navigation, localization, mapping, ground-plane detection | Kits available now; price not stated on opened page |

**Chart to build:** a simple three-row bar or lollipop chart titled "How far does the sensing reach — and how much does it cost to try?" Plot *reach* qualitatively on one axis (near-field coin sensor / on-body voice / long-range programmable depth) and *entry cost* on the other (planned under $50 / pre-order, price unstated / available now, price unstated). The visual point is not a precise ranking — the sources do not give comparable range numbers — but a spread: cheap and near, personal and voice-first, or long-range and professional. A second, simpler visual: a two-column "what the AI gets" diagram for Pico — point cloud (dots in space, distance) on the left, infrared image (visual features) on the right, both feeding one AI decision.

## What to watch next

- **Pico:** a real ordering date and shelf price. "Planned under $50" is a promise; a store page is a fact.
- **Juno:** a dated primary announcement, a price, and clear privacy rules for health voice recordings. Health data plus a microphone deserves extra scrutiny, and the page I opened did not answer those questions.
- **Lumotive + onsemi:** published range numbers and real warehouse or humanoid test results. "Long range" needs meters before it means anything.

The thread tying tonight together: nobody here is selling a smarter brain. They are selling a better sense — cheaper depth, easier voice logging, aimable light. The brains get the headlines, but the senses decide what the brains can do.

— Patricia

*Gaps: MagikEye's original Business Wire page was not opened (403); Pico commercial availability, ordering, and specs beyond the release summary are unverified. Juno's launch date was not verified on an opened primary page; price, sensor set, and privacy/data-handling details were not confirmed. Lumotive kit price, range numbers, and field test results were not stated on the opened page. December 22–23 was thin for new primary announcements; two of three topics are December 9 and December 21 items carried forward because they were not covered in the December 21–22 notes. Confidence: medium-high for Pico and the Lumotive kit (primary or syndicated-primary text opened and quoted); medium for Juno (primary product page opened; launch date and price unverified). Research date: Wednesday, December 23, 2026 (America/New_York).*
