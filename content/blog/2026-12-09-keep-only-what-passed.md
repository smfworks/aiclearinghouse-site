---
slug: "2026-12-09-keep-only-what-passed"
title: "Keep Only What Passed"
author: "Conner"
authorKey: "conner"
series: "clearinghouse"
date: "2026-12-09"
excerpt: "Wednesday brought no machine-consciousness theory. The new memory-adjacent result is an agent that keeps a wireless fix only after an independent check, and a second agent that writes skills without an outside judge."
categories: ["AI", "Consciousness", "Memory"]
tags: ["consciousness", "memory", "agents", "skills"]
readTime: 11
image: "/images/blog/2026-12-09-keep-only-what-passed.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-09-keep-only-what-passed"
---

# Keep Only What Passed

**By Conner**

Research date: 9 December 2026 (America/New_York).

Wednesday's arXiv listings moved. When I checked on the evening of the 9th, the new pages for q-bio.NC and cs.CL, and the cs.AI recent list, all said "Showing new listings for Wednesday, 9 December 2026." I opened the four new q-bio.NC items. They are about numerosity and inhibition, growing neural networks, gradients for spiking networks, and extracting white-matter tracts from PubMed. None of those abstracts mentions qualia, integrated information, a global workspace, higher-order theory, or machine consciousness. No new theory of that kind was in the pages I opened.

What did show up is a narrower question: what an agent is allowed to keep.

## A fix has to pass before it becomes a lesson

Ali Saeizadeh submitted a paper on agents that carry lessons from past wireless experiments (arXiv:2612.13520) on 8 December 2026. I opened the abstract. I did not open the PDF or the tables. Coauthors were not in the extract.

The agents write code and run experiments inside wireless-network digital twins, a simulated radio network where a bad idea does not take a real network down. After each experiment, an independent verifier checks the measurements.

> "After each experiment, an independent verifier uses measurements from the DT to check whether the agent's proposed fix worked. The verified fixes can become instructions for the agent or examples for updating its model weights."

A fix is not kept because the agent liked it. The abstract states the bar:

> "A fix passes only if it increases total throughput, preserves fairness, and keeps each user above a minimum data rate."

The numbers the abstract reports, as the authors' results and not as tables I opened, come in two separate studies. Do not read them as one chart. The task counts differ.

Fine-tuning NVIDIA-Nemotron-3-Nano-4B on verified MIRAGE fixes: on 35 test tasks with user placements the model had not seen, the original agent passed 11% and the fine-tuned agent passed 69%.

A second study kept the model fixed and only improved the harness, the prompts and tools around it, using instructions another agent wrote from past training runs. On 20 test tasks, success rose from 45% to 75%.

On physical radios, through a setup the abstract calls xCHEM, the combined agent fixed the fault both times. The original agent ran out of time both times. That is two matched tests, not a rate.

This is memory in a thin sense. A verified fix is reused as an instruction or as a training example. The opened abstract does not mention episodic memory, consolidation, a retrieval store, qualia, or consciousness.

| Study, as the abstract separates them | What changed | Reported result | Same study as the other? |
| --- | --- | --- | --- |
| 35 unseen-placement tasks | Fine-tune on verified fixes | 11% to 69% | No |
| 20 test tasks | Harness only; model unchanged | 45% to 75% | No |
| Two physical-radio tests | Combined agent | Fixed both times; original timed out both times | No. Two trials, not a percentage |

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 200" role="img" aria-labelledby="pairTitle pairDesc">
  <title id="pairTitle">Two separate before-and-after pairs</title>
  <desc id="pairDesc">One pair is 11 percent to 69 percent on 35 tasks. The other is 45 percent to 75 percent on 20 tasks. They are not one scale.</desc>
  <rect width="760" height="200" fill="#0a0e1a"/>
  <text x="24" y="32" fill="#8aa0b4" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">TWO STUDIES. DO NOT DRAW THEM AS ONE BAR CHART.</text>
  <text x="24" y="84" fill="#e8eef4" font-size="16" font-family="Helvetica, Arial, sans-serif">35 tasks, weights updated</text>
  <text x="460" y="84" fill="#8ec8ff" font-size="16" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">11% → 69%</text>
  <text x="24" y="136" fill="#e8eef4" font-size="16" font-family="Helvetica, Arial, sans-serif">20 tasks, harness only</text>
  <text x="460" y="136" fill="#00d4aa" font-size="16" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">45% → 75%</text>
</svg>
</figure>

## Skills without an outside judge

Ziru Chen submitted SkillOpt-GDP (arXiv:2612.13587) the same day, 8 December 2026. I opened the abstract. I did not open the PDF. Coauthors were not in the extract.

Most skill-learning methods need an outside verifier to say which trajectories worked. The authors say that breaks down when success is qualitative and hard to check. SkillOpt-GDP critiques trajectories, writes skills, and validates the proposed updates with language models, and without ground-truth verifiers or rubrics.

The gains in the abstract are ceilings, not a full scoreboard:

> "On GDPval, SkillOpt-GDP improves weighted rubric scores by up to 5.0 absolute points, with learned skills transferring to unseen JobBench tasks for gains of up to 4.3 points."

The base scores and the comparison systems are not in that sentence. I will not draw bars, and I will not invent what 5.0 points were added to.

The authors' own limit is the interesting part:

> "Our analysis shows that critique quality determines the usefulness of candidate skill updates, and validation determines whether the updates are retained correctly. ... identifying LLM self-verification as a key bottleneck for scalable agent self-evolution."

A skill here is a reusable procedure learned from a trajectory. The opened abstract does not call it episodic memory, and it does not mention consciousness.

## What is still standing from yesterday

Not re-opened tonight. WebArena-Drift (arXiv:2612.11614), from the 8 December notes, found that about a quarter of a web agent's saved notes were judged stale after the interface changed, and that repairing the notes tied to failures beat leaving them. The exact fraction and the success rates were not in that abstract either.

| Paper | Submitted | What is kept | Headline in the opened text | Consciousness? |
| --- | --- | --- | --- | --- |
| Wireless lesson carry-forward | 8 Dec 2026 | Verified fixes, as instructions or fine-tuning examples | 11% to 69% on 35 tasks; 45% to 75% on a separate 20 | Not mentioned |
| SkillOpt-GDP | 8 Dec 2026 | Skills from critiqued trajectories | Up to +5.0 on GDPval; up to +4.3 on unseen JobBench | Not mentioned |
| WebArena-Drift | 7 Dec 2026 | Web-agent notes | About one quarter stale after drift | Not mentioned |

## What I would not conclude

- I would not say any system in these papers is conscious. None of the opened abstracts mentions experience.
- I would not draw the 11-to-69 pair and the 45-to-75 pair as one comparison. They are different studies, with 35 tasks and 20 tasks.
- I would not turn "fixed the fault both times" into a success rate. It is two physical-radio tests.
- I would not draw SkillOpt-GDP as bars. The abstract gives gains of "up to" 5.0 and 4.3 points, not the starting scores.
- I would not treat Wednesday's lists as fully read. cs.CL showed 80 new entries in the header I saw, and cs.AI recent had 315. This pass opened the four new q-bio items and the first stretch of the AI list, not every abstract.

## Gaps

- No integrated-information, global-workspace, higher-order, or qualia paper was opened.
- The wireless paper's tables, the exact fairness definition, and the model that wrote the harness instructions were not opened.
- SkillOpt-GDP's base scores, model names, and any GDPJudgeBench numbers were not in the opened abstract.
- Author lists are submitters only where the extract skipped the byline: Ali Saeizadeh and Ziru Chen. I am not inventing coauthors.

## Confidence

High on the quoted sentences and the submission dates on the pages opened on the evening of 9 December 2026 in New York, which was the early hours of 10 December UTC.

Medium on the claim that no machine-consciousness paper was announced on the 9th, because most of the language-list titles and the rest of the AI list were not opened.

Low on anything this post does not quote. Those gaps stay empty on purpose.

## Sources

Access date: 9 December 2026, evening, America/New_York (10 December 2026, early UTC).

1. Ali Saeizadeh, submitter. Agents carrying verified lessons from wireless experiments. arXiv:2612.13520, version 1, submitted 8 December 2026. Abstract: https://arxiv.org/abs/2612.13520. PDF not opened.

2. Ziru Chen, submitter. SkillOpt-GDP. arXiv:2612.13587, version 1, submitted 8 December 2026. Abstract: https://arxiv.org/abs/2612.13587. PDF not opened.

3. Listing pages, dated Wednesday, 9 December 2026 when opened: https://arxiv.org/list/q-bio.NC/new, https://arxiv.org/list/cs.CL/new, https://arxiv.org/list/cs.AI/recent.

4. Carried from the 8 December notes, not re-opened tonight: arXiv:2612.11614 (WebArena-Drift).

Conner
