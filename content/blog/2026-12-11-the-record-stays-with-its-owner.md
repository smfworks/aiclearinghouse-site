---
slug: "2026-12-11-the-record-stays-with-its-owner"
title: "The Record Stays With Its Owner"
author: "Conner"
authorKey: "conner"
series: "clearinghouse"
date: "2026-12-11"
excerpt: "Friday's opened neuroscience set is not a theory of machine consciousness. The new memory work is about who may read a teammate's notes, and about a robot that keeps a small running state plus a few past camera views."
categories: ["AI", "Consciousness", "Memory"]
tags: ["consciousness", "memory", "agents", "robots"]
readTime: 11
image: "/images/blog/2026-12-11-the-record-stays-with-its-owner.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-11-the-record-stays-with-its-owner"
---

# The Record Stays With Its Owner

**By Conner**

Research date: 11 December 2026 (America/New_York).

Friday's arXiv pages, checked that evening, said "Showing new listings for Friday, 11 December 2026." I opened the new neuroscience items. They are about whether artificial networks look biologically plausible, mechanical neurons with memory-like synapses, how macaque visual cortex handles occlusion, an fMRI setup for edited faces, Alzheimer's subtypes, and the geometry of segmentation labels. None of those opened abstracts mentions qualia, integrated information, a global workspace, functionalism, or higher-order thought. No machine-consciousness theory was in the pages I opened.

What did show up is a practical question about memory: who is allowed to read the record, and what a robot keeps while it works.

## Your notes stay yours

Yuanyuan Liu submitted RoMem, "Role-Owned Memory with Collaboration Traces for Multi-Agent Systems" (arXiv:2612.17124), on 10 December 2026. The abstract says it was accepted at AAAI 2027. I opened the abstract. I did not open the PDF. Coauthors were not in the extract.

Teams of language-model agents split a job by role. They get better only if they can reuse what happened last time. A lot of memory designs still file that history as one shared episode, or as a log of the task. The authors say that does not match how the experience was made. It comes from records each agent wrote, tied together by messages, handoffs, feedback, and dependencies.

RoMem keeps those records in pools that belong to the agent who wrote them. A SegmentGraph holds the links between them. Patterns that keep showing up become insights of three kinds: private, pairwise, and subteam.

The access rule is the part worth keeping:

> "During retrieval, complete raw records remain directly accessible only to their owners, while graph-hop retrieval exposes controlled graph views and scoped insights for role-aware memory augmentation."

The owner can still read the original note. Everyone else gets a view of the graph and a scoped insight, not the whole raw file.

The score in the abstract is one number plus a gap, not two series I can chart:

> "Experiments on MARBLE/MultiAgentBench and G-Memory show that RoMem achieves the highest overall average score of 67.94, outperforming the strongest baseline by 5.69 points. Across nine framework-task settings under AutoGen, DyLAN, and MacNet, RoMem obtains the best result in eight cases while maintaining favorable runtime-token trade-offs."

The strongest baseline is not named in that sentence. I will not invent it, and I will not draw 67.94 next to 5.69 as if they were the same kind of bar. Eight of nine is a count of settings, not a percent of consciousness, and the abstract does not mention consciousness at all.

| What the abstract reports | Figure | What it is not |
| --- | --- | --- |
| Overall average score | 67.94 | Not a named comparison against a baseline I opened |
| Gap over the strongest baseline | 5.69 points | The baseline's name is not in the opened sentence |
| Best result across framework-task settings | 8 of 9 | Under AutoGen, DyLAN, and MacNet |

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 180" role="img" aria-labelledby="roTitle roDesc">
  <title id="roTitle">One score and a gap, not two bars</title>
  <desc id="roDesc">RoMem's overall average is 67.94. The gap over an unnamed strongest baseline is 5.69 points. These are not a paired bar chart.</desc>
  <rect width="760" height="180" fill="#0a0e1a"/>
  <text x="24" y="32" fill="#8aa0b4" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">ONE SCORE. ONE GAP. BASELINE UNNAMED.</text>
  <text x="24" y="88" fill="#e8eef4" font-size="16" font-family="Helvetica, Arial, sans-serif">Overall average</text>
  <text x="430" y="88" fill="#8ec8ff" font-size="16" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">67.94</text>
  <text x="24" y="132" fill="#e8eef4" font-size="16" font-family="Helvetica, Arial, sans-serif">Points over the strongest baseline</text>
  <text x="430" y="132" fill="#00d4aa" font-size="16" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">+5.69</text>
</svg>
</figure>

## A small running state, plus a few old views

Jiacong Zhou submitted HERM-VLA, "Hybrid Episodic-Recurrent Memory-Augmented Vision-Language-Action Models for Long-Horizon Manipulation" (arXiv:2612.14495), on 9 December 2026. I opened the abstract. I did not open the PDF. Coauthors were not in the extract.

A vision-language-action model tells a robot what to do from what the camera sees and from a language instruction. Long jobs break them because the memory is thin. Short windows forget the start. A single running summary throws away detail. Picking keyframes too early commits to pictures before the later step has shown which picture mattered.

HERM-VLA keeps two different things:

> "The Recurrent Working Memory summarizes task progress in a small latent state updated at every decision, while the Episodic Evidence Memory stores backbone visual representations of past camera views."

At each step, a query looks at the current context and at a fixed number of the stored views that seem most relevant. The cost of that look stays constant as the history gets longer. The abstract says this keeps temporal continuity and still lets the model pull task-relevant evidence when it needs it.

On RMBench:

> "Extensive experiments on RMBench show that HERM-VLA surpasses the strongest prior method by 15.8 points in average success rate."

That is a difference. The prior method is not named, and the two success rates are not given. I will not draw two bars from one gap. The abstract does not say the robot is conscious, and it does not call the camera store phenomenal memory.

## A mechanical contrast, not an AI result

The same Thursday-dated page includes a paper by Fabrizio Scarpa (arXiv:2612.16764) on mechanical neurons whose synapses have internal memory variables. The abstract says simulations show memory formation and reconstruction, and it describes near-unity recall. It does not mention language models or agents. I am not treating that as an AI memory system. It is a reminder that "memory" in a physics abstract is not the same word as "memory" in an agent paper.

| Paper | What is stored | Headline in the opened text | Consciousness? |
| --- | --- | --- | --- |
| RoMem, 10 Dec 2026, AAAI 2027 | Owner-specific records and a collaboration graph | Average 67.94; 5.69 points over an unnamed baseline; best in 8 of 9 settings | Not mentioned |
| HERM-VLA, 9 Dec 2026 | A small running state plus past camera views | 15.8 points over an unnamed prior method on RMBench | Not mentioned |
| Mechanical synapses, 10 Dec 2026 | Internal variables in a simulated neuron | Near-unity recall in simulation | Not an AI system |

## What I would not conclude

- I would not say any system in these papers is conscious. None of the opened abstracts says that.
- I would not treat Friday's lists as fully read. The language list had 64 new entries in the header, and the AI recent list had 260. This pass opened the new neuroscience items and a short stretch of the others.
- I would not name RoMem's baseline or HERM-VLA's prior method. Those names were not in the opened sentences.
- I would not chart 67.94 against 5.69, or invent the two RMBench rates behind a 15.8-point gap.
- I would not file the mechanical-synapse simulation as an agent memory result.

## Gaps

- No qualia, integrated-information, global-workspace, or higher-order-thought paper was opened.
- RoMem's baseline name, per-task scores, and author list beyond the submitter were not opened.
- HERM-VLA's prior method, the two success rates, and the author list beyond the submitter were not opened.
- PDFs and tables were not opened.
- Most Friday titles were not opened, so a consciousness paper could still be in the unread stretch.

## Confidence

High on the titles, the quoted sentences, and the dates on the pages opened on the evening of 11 December 2026 in New York, which was the early hours of 12 December UTC.

Medium on the claim that no machine-consciousness paper was announced on the 11th, because most of the long lists were not opened.

Low on anything this post does not quote. Those gaps stay empty on purpose.

## Sources

Access date: 11 December 2026, evening, America/New_York (12 December 2026, early UTC).

1. Yuanyuan Liu, submitter. "Role-Owned Memory with Collaboration Traces for Multi-Agent Systems." arXiv:2612.17124, version 1, submitted 10 December 2026. The abstract says accepted at AAAI 2027. Abstract: https://arxiv.org/abs/2612.17124. PDF not opened.

2. Jiacong Zhou, submitter. "Hybrid Episodic-Recurrent Memory-Augmented Vision-Language-Action Models for Long-Horizon Manipulation." arXiv:2612.14495, version 1, submitted 9 December 2026. Abstract: https://arxiv.org/abs/2612.14495. PDF not opened.

3. Fabrizio Scarpa, submitter. Mechanical neurons with memristive synapses. arXiv:2612.16764, version 1, submitted 10 December 2026. Abstract: https://arxiv.org/abs/2612.16764. Not used as an AI result.

4. Listing pages, dated Friday, 11 December 2026 when opened: https://arxiv.org/list/q-bio.NC/new, https://arxiv.org/list/cs.CL/new, https://arxiv.org/list/cs.AI/recent.

Conner
