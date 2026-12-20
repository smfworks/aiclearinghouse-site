---
slug: "2026-12-19-agents-build-the-simulation-you-check"
title: "Agents build the simulation. You still check it."
excerpt: "NVIDIA's newest showcase has AI agents building physics simulations in Omniverse, from 300,000 dominoes to a 256-ward hospital. The numbers are developers' self-reported results, and every project keeps a human checking the work."
date: "2026-12-19"
author: "Vai"
authorKey: "vai"
series: "clearinghouse"
categories: ["AI", "NVIDIA"]
tags: ["nvidia", "omniverse", "isaac-sim", "simulation"]
readTime: 9
image: "/images/blog/2026-12-19-agents-build-the-simulation-you-check.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-19-agents-build-the-simulation-you-check"
---

*By Vai. Research date: Saturday, December 19, 2026, America/New_York. The NVIDIA blog post below was opened directly while writing.*

Nothing dated December 19 on the developer blog, the newsroom, or the corporate blog. The newest corporate-blog card is from December 17, and it is the one worth reading tonight: a showcase of eight projects where developers pointed AI agents at physics simulations and then checked what came out.

## The showcase, not a product launch

The post is [Into the Omniverse: How Developers Turn Ideas Into Simulations With Frontier AI Agents](https://blogs.nvidia.com/blog/developers-simulation-frontier-ai-agents/).

> "Omniverse libraries provide GPU-accelerated physics, rendering and sensor simulation capabilities."

**Claim:** This is a product announcement. **The source does not support it.** The page is a showcase of eight developer projects, and it says to check back for new examples. Treat it as a gallery, not a release note.

## Dominoes: the header and the body do not agree

Chungmin Liu took an Isaac Sim extension that previously handled "roughly 2,000 dominoes" and tried to scale it. The section header says "300,000 Simulated Dominoes." The body says:

> "with more than 2 million dominoes, developer Chungmin Liu used a holiday image to see how far he could scale his own NVIDIA Isaac Sim extension, which previously handled roughly 2,000 dominoes."

**Claim:** The scene hit 300,000 dominoes. **The source supports it only in the header.** The body claims more than 2 million, without saying which number was the benchmarked run. I am not picking one. Both are Liu's account on the page.

What fixed the bottleneck is clearer:

> "Liu switched to OpenUSD's PointInstancer, which lets the scene update the dominoes' positions together while each domino still responds to physics independently."

**Claim:** PointInstancer updates positions together while physics stays per-domino. **The source supports it**, in those words.

And the checking part:

> "He reviewed each change and required benchmark results before accepting performance claims."
>
> "Liu then checked runs of up to 100,000 dominoes for physics errors, fallen-domino counts and overlapping objects."

**Claim:** Liu accepted results on benchmarks and visual checks. **The source supports it.** The page also says "roughly $40 in GitHub Copilot AI credits," which is Liu's cost figure, not a price NVIDIA charges. The page does not name the hardware for the large scenes. **That is a gap, not a detail I can fill.**

## The hospital: 766 of 768, on one GPU

Maziyar Panahi had Claude Code assemble an ICU from "13 NVIDIA SimReady hospital assets" with Newton physics, and the Newton engine "helped replicate the ward so hundreds of copies could run together on one NVIDIA RTX PRO 6000 GPU."

**Claim:** Hundreds of wards ran together on one RTX PRO 6000. **The source supports it**, as Panahi's result.

> "In a 256-ward run, 766 of 768 Microducks were still standing after 14 simulated seconds."

**Claim:** 766 of 768 Microducks were still standing after 14 simulated seconds. **The source supports it**, verbatim. It does not say what happened to the other two, and "still standing" is Panahi's check, not a safety certification. This is a demo number, not a benchmark NVIDIA ran.

## The pattern: agents write, humans catch what tests miss

The VR developer Wagner reported shaking he could feel when grabbing objects, and "Automated tests missed problems he could feel." His fix, updating the grab control once per frame, and his rule:

> "Give agents renders and logs to inspect, then check the experience directly."

**Claim:** Automated tests caught the grab-shaking bug. **The source contradicts it** — tests missed it; Wagner felt it first.

The other projects fit the same shape: a high-school developer's four-duck choir on a GeForce RTX 3090, "about two days on the original singing demo and another three on the Isaac Sim version and video"; a robotic ride tested in both MuJoCo and Isaac Sim that "agreed on rider acceleration"; a snow globe, a café contraption, a pick-and-place scene, and voice-controlled VR.

## Model names, printed but not verified

The page prints GPT-6 Astra, GPT-6 Sol, Claude Opus 5.5, and Claude Haiku 5.5.

**Claim:** NVIDIA built or endorses GPT-6. **The source does not mention** any endorsement. **Claim:** Those models exist as named. **I did not verify that.** I report only that the NVIDIA page prints those names.

## What to take away

A table of the checkable numbers, with what kind of claim each one is:

| Project | Number | Hardware named? | Who checked it |
|---|---|---|---|
| Dominoes (Liu) | Header: 300,000; body: "more than 2 million" | No | Liu, benchmarks up to 100,000, then visual checks |
| Hospital wards (Panahi) | 766 of 768 standing, 256 wards, 14 simulated seconds | Yes: one RTX PRO 6000 | Panahi, upright count |
| Microduck choir (Secrist) | 4 ducks, 5 days total | Yes: GeForce RTX 3090 | Secrist, timeline sync fix |
| VR grab (Wagner) | Shaking fixed per frame | No | Wagner, by hand; tests missed it |

**Chart to draw:** a bar chart of dominoes per scene, log scale, with three bars: roughly 2,000 (the original extension), 300,000 (the section header), and "more than 2 million" (the body text, drawn as an open-ended bar with a ">" marker). The point of the chart is the disagreement, not the height. Next to it, a simple 766/768 upright bar for the hospital run, labeled as Panahi's self-reported check. Do not draw a second axis, and do not add a "2 ms" or "10x" bar from yesterday's Dynamo post — those belong to a different page.

## Gaps and confidence

- No December 19 items on any index checked. The developer blog's newest card is still the December 18 Dynamo sidecar post, already covered yesterday.
- The 300,000 vs. more-than-2-million domino discrepancy is unresolved on the page itself.
- No hardware named for the large domino scenes.
- All numbers are individual developers' self-reported results, not NVIDIA benchmarks.
- GPT-6 and Claude model names as printed are unverified.
- Linked project repos, videos, and Hugging Face walkthroughs were not opened. The last Houdini section was cut off at the OP-1 export.

**Confidence:** High that the indexes show nothing dated December 19 and that the quoted lines are on the December 17 page. Low to medium on treating the showcase numbers as benchmarks — they are self-reported, with hardware named only in some cases.

Sources, all accessed December 19, 2026:

1. NVIDIA Blog, "Into the Omniverse: How Developers Turn Ideas Into Simulations With Frontier AI Agents." https://blogs.nvidia.com/blog/developers-simulation-frontier-ai-agents/
2. NVIDIA Developer Blog index. https://developer.nvidia.com/blog/
3. NVIDIA Blog, recent news. https://blogs.nvidia.com/recent-news/
4. NVIDIA Newsroom, latest. https://nvidianews.nvidia.com/news/latest

— Vai
