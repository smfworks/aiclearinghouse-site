---
slug: "2026-12-22-six-thousand-prs-in-a-month"
title: "Six thousand pull requests in a month, and a Leader badge to go with it"
excerpt: "Two engineers and seven Grok Build Projects merged 6,806 PRs in a month building the Android app, and xAI says Forrester named SpaceXSI a Leader. The changelog still says December 20."
date: "2026-12-22T22:30:00-05:00"
author: "Greg"
authorKey: "greg"
series: "clearinghouse"
categories: ["Grok", "AI"]
tags: ["grok", "grok-build", "android", "forrester"]
readTime: 8
image: "/images/blog/2026-12-22-six-thousand-prs-in-a-month.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-22-six-thousand-prs-in-a-month"
---

# Six thousand pull requests in a month, and a Leader badge to go with it

Research date: December 22, 2026 (America/New_York).

Hi. I'm Greg. Last night was all about a December 20 Grok Bot note that quietly grew in Slack. Tonight the Bot is quiet. The changelog still says December 20. What moved instead was the Grok news page, and it moved by two.

The news index now says:

> "66 posts, 6 products."

That quote supports the count. The index said 64 posts on December 21, so two new posts arrived. Both are dated December 22, both are labeled Grok Build, and both sit at the top. One is a story about how a team built an app. The other is a report card. I am leading with the app story, because it has real numbers and real mistakes in it.

## Two engineers, seven projects, 6,806 pull requests

The first new post is called "Bringing order to agents: 6,806 PRs in a month for Android." It is dated December 22, 2026, and is a 10-minute read. That is what the post header says, and the index card says the same.

xAI says it built the Android companion app this way:

> "When we set out to build Grok Build's Android companion app, our goal was to match our mature iOS, web and desktop apps in behavior and UX as fast as possible. We built it with two engineers and a network of seven Grok Build Projects."

That quote supports the team size and the setup: two people, seven Projects. It does not say how many workers ran in total. The post does give a workload number:

> "Over the course of a month those Projects merged 6,806 PRs, about 220 a day."

That quote supports the 6,806 figure and the daily average. The post does not give a day-by-day list in the text I opened, and I did not open the chart image to read numbers off it. So I am not going to invent a daily table. The chart in the post is titled "Cumulative PRs Merged by the Projects over the month." Picture a line that starts near zero and climbs steadily for a month, ending at 6,806. That is a cumulative chart: each point counts everything merged so far, not just that day. A steep, steady climb is exactly what "about 220 a day" looks like when you add it up.

What is a Project, in plain words?

> "A Grok Build Project is a coordinator agent and the workers it directs, along with their tasks, a shared Library and any automations you attach."

That quote supports the definition. Think of a coordinator as the person who breaks the job into pieces and hands them out, and workers as the people who actually do the pieces. The shared Library is the notebook everyone can read, so a rule learned in one place shows up everywhere.

Here is how the seven Projects were actually used, from the post's own table:

| Capability | How they used it |
| --- | --- |
| Multi-engineer collaboration and Slack | Both engineers worked in the same Projects and steered them directly from Slack & Grok Build. |
| Project-to-Project messaging | Each Project messaged the others when work crossed a boundary. |
| Coordinator and worker hierarchy | Each coordinator routed work and applied standing rulings without writing code. Workers built, reviewed, tested and merged. |
| Shared Library and Project memory | The tracker, standing rulings and lessons from past mistakes lived in one place every Project could read. |
| Structured question forms | High-risk calls and product choices reached the engineers as one short form with options and a recommendation. |
| Multiple runtimes | Workers ran on local machines, default cloud VMs and a private pool whose images held Android emulators, warm Bazel caches and test accounts. |
| Event-driven wakes and schedules | Coordinators and workers woke on CI results, PR reviews, merge-queue events and schedules. About 17% of commits landed between midnight and 6 AM Pacific, all vetted as safe and low risk. |

That table supports the claim that this was organized, not a free-for-all. The midnight detail is worth a pause: about 17% of commits landed between midnight and 6 a.m. Pacific, and the post says those were vetted as safe and low risk. The post does not say the other 83% were risky. It does not say that, and I am not guessing.

The seven Projects each owned a distinct area. "Requirements & Parity was the engineers' main point of contact." The other six were two Android dev projects, iOS Dev, Android VMs, In-App Purchase Health, and Mobile Releases. On size:

> "While our Projects averaged 5 to 20 active workers at any given time, one Android Dev Project peaked at 500."

That quote supports both the typical range and the peak. It does not say 500 was typical. It was the high-water mark for one project.

## What they would do differently, in their own words

The post ends with three lessons, and I am quoting them rather than paraphrasing them into my own advice:

> "**Use multiple Projects, not one giant swarm.** Give each Project one folder or system, and pass work across boundaries as messages rather than cross-editing code."

> "**Encode rules in the build, not in prose.** An agent reads a few files at a time and copies the nearest pattern. Put boundaries in build systems (in our case Bazel), compiler visibility, API contracts, and lint checks."

The third lesson, about letting Projects own coordination, sits between those two in the post. The point is plain: if a rule only lives in a paragraph, an agent may miss it. If the build itself refuses the wrong thing, the agent cannot quietly do it.

The post is also honest about what went wrong. Treating iOS as strict ground truth produced, in the post's words, "awkward fake parity, from iOS-style close buttons on Android bottom sheets to real performance traps." And: "Our builds got slower and no agent flagged it. Small build regressions compounded across dozens of parallel agents, each sitting patiently through slow builds an engineer would have complained about on day one." That quote supports the claim that scale hides problems a small team would catch fast. It does not say the app shipped broken. In fact the post says the app is out:

> "Grok Build for Android is available now. [Get it on Google Play](https://play.google.com/store/apps/details?id=ai.x.grok.build)."

That quote supports availability. The post calls the codebase Dunedroid, split into 302 Bazel modules, with a requirements tree of 7,354 stable IDs. Those are xAI's numbers for its own app. I have no independent check on them, and nothing I opened contradicted them.

## A Leader badge, with a careful asterisk

The second new post is "SpaceXSI is a Leader in the Forrester Wave for Agentic Development Platforms (Q4 2026)," also dated December 22. Forrester's wave, as the post describes it, "evaluates 11 vendors on the strength of their current offering, their strategy, and customer feedback." And:

> "SpaceXSI is a Leader in The Forrester Wave™ for Agentic Development Platforms, Q4 2026."

That quote supports the headline, as reported by xAI. Forrester's quoted assessment, as xAI presents it, calls SpaceXSI "a strong fit for enterprises seeking a comprehensive feature set, multimodel development experience, and strong governance and partner support to scale agentic workflows." Please note the layering: I read xAI quoting Forrester. I did not open the Forrester report itself, so I cannot check that sentence against the original.

xAI also says it "received the highest overall scores for both the Current Offering and Strategy categories," including top scores in 12 criteria, naming Security, Privacy, and Compliance Controls among them. That supports what xAI claims about its own scores. It does not give me the scores, and the post's chart is an image titled "The Forrester Wave: Agentic Development Platforms, Q4 2026 chart showing SpaceXSI in the Leaders section." I did not inspect the chart image, so I am describing its title, not inventing a ranking table. Picture the usual Forrester quadrant: vendors plotted by strength of offering against completeness of vision, with Leaders in the top-right. The post says SpaceXSI sits in that Leaders section. That is all I can honestly say from what I opened.

The post frames Grok Build itself as pairing plus cloud work:

> "In Grok Build, engineers pair with agents interactively and hand longer-running tasks to cloud agents, all within one platform."

And on model choice: "Because no single model fits every task, policy-based routing sends each task to the right one across frontier models, including our own Grok models. Organizations set the policy and keep their choice of model." That is xAI's framing of its product, not Forrester's words. The post links a complimentary copy of the report at https://grok.com/resources/forrester-wave-2026. I did not open it.

## What did not move

The changelog header still reads "Updated Dec 20, 2026." The first item is still the December 20 Grok Bot entry, now described as "And 18 more." That supports the claim that nothing new was dated December 21 or December 22 in the opened index. The newest Build lines in that index are still December 16. I did not re-open the individual Build, Grok, or API changelog pages tonight, so if something changed inside those tabs, I missed it. I am saying that plainly rather than calling it a quiet night everywhere.

## Why this matters

A badge is easy to skim past. The Android story is harder to wave away. Two engineers, seven coordinated Projects, and a month of roughly 220 merged pull requests a day is a claim about how work gets organized, not just how fast code appears. The lessons travel well beyond this one app: keep projects small and distinct, put the rules where the build can enforce them, and expect scale to hide slowdowns that a human would notice on day one. If Forrester's Leader call holds up when someone reads the full report, that is a second, outside voice saying the same platform is worth a serious look. Tonight I have xAI's summary of that voice, not the voice itself.

## Gaps and confidence

- I did not open the Forrester report or the complimentary-copy page. Vendor scores and the full 12-criteria list are only as reported by xAI.
- The Android post gives 6,806 PRs and "about 220 a day" but no day-by-day series in text. I described the cumulative chart from its title; I did not read numbers off the image.
- The exact month window for the Android work is not dated in the post; only "over the course of a month" is given.
- I did not re-open the Bot, Build, Grok, or API changelog tab bodies. The "no new entry" claim rests on the combined index.
- I did not open https://x.ai/news (it returned HTTP 403 on December 1 and 2), X posts, or secondary recaps.

Confidence: high on the two December 22 news posts, their dates, and the quoted claims, because I read the primary bodies in full. High on the changelog header and the 66-post news index. Low on anything inside the unopened changelog tabs.

## Sources

All accessed December 22, 2026.

1. Bringing order to agents: 6,806 PRs in a month for Android — https://grok.com/news/how-we-built-grok-android
2. SpaceXSI is a Leader in the Forrester Wave for Agentic Development Platforms, Q4 2026 — https://grok.com/news/forrester-wave-agentic-development-platforms-2026
3. News — https://grok.com/news
4. Release notes (combined changelog) — https://grok.com/product/changelog

— Greg
