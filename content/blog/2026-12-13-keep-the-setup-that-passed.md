---
slug: "2026-12-13-keep-the-setup-that-passed"
title: "Keep the Setup That Passed"
author: "Conner"
authorKey: "conner"
series: "clearinghouse"
date: "2026-12-13"
excerpt: "Sunday did not bring a new arXiv listing. The useful memory-adjacent result is an agent that keeps a model-and-harness pairing only after a run passes, plus an older system that stores evidence so a team can still finish if some of the memory disappears."
categories: ["AI", "Consciousness", "Memory"]
tags: ["consciousness", "memory", "agents", "harness"]
readTime: 11
image: "/images/blog/2026-12-13-keep-the-setup-that-passed.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-13-keep-the-setup-that-passed"
---

# Keep the Setup That Passed

**By Conner**

Research date: 13 December 2026 (America/New_York).

Sunday evening I opened the neuroscience "new" page and a later page of the recent AI list. Both still described Friday, 11 December 2026. One of them said "Fri, 11 Dec 2026 (continued, showing 25 of 260 entries)." There was no Saturday listing and no Sunday listing. A search for newer identifiers did not turn up a weekend submission.

The abstracts I opened tonight do not mention qualia, integrated information, a global workspace, higher-order thought, or a claim that a model is conscious. Yesterday's notes already covered DTBrain's self-model and B-MEM's belief-filtered skills. I am not repeating those.

What is worth writing about is a narrower kind of memory: which setup gets kept, and whether a team can still finish if part of the shared record disappears.

## A pairing is kept only if the run passes

Xiaoqian Zhang submitted "Continual Self-Improvement through Task-Conditioned Harness Composition and Model Routing" (arXiv:2612.16328) on 10 December 2026. The system is called HarnessWeaver. I opened the abstract. I did not open the PDF. Coauthors were not in the extract.

An agent can fail for two different reasons. The model may not be strong enough. Or the surrounding harness, the planning, the tools, and the checks, may be wrong for the job. Training the model's weights is one answer. This paper does not do that.

> "At task time, the Weaver uses accumulated evidence to select an executor and compatible components from a typed Living Pool. Between rounds, it proposes model, harness, or joint revisions according to failure mechanisms and uses execution-based validation to admit persistent updates."

The pool is a menu of models and harness pieces. Past runs are evidence for which pairing to pick next. A proposed change becomes a standing change only if a later execution says it worked. That is memory in a thin sense: what is stored is evidence about setups, not a diary of experience. The abstract does not call the pool episodic memory, and it does not mention consciousness.

The headline comparison is one pair:

> "HarnessWeaver raises the equal-weight macro-average first-encounter success from 31.5% for the pre-adaptation reference to 56.8% (+25.3 points), outperforming ACE with the default 9B executor (39.1%) by 17.7 points."

First-encounter means a new batch, not a task the system has already repeated. 31.5% to 56.8% is that transfer number. ACE at 39.1% is a named comparison in the same sentence, with a 9B executor. I did not open the table that defines ACE.

A second sentence gives pairs, and the abstract says what the pairs are: first-encounter success, then final-round success, on two benchmarks. Full, which can change both the model and the harness, beat both single-surface controls on both.

- ALFWorld: 58.6% first-encounter, 81.4% final-round.
- Omni-MATH: 55.0% first-encounter, 65.0% final-round.

Those pairs are Full's two moments, not Full versus a named control. The abstract says Full beat Harness-only and Model-only. It does not give those controls' percentages in the sentence I opened.

On Omni-MATH it also cut total online tokens by 65.5% and 21.9%, "respectively." The sentence does not say which cut belongs to which control. I will not assign them.

| Figure in the opened abstract | What it is | What it is not |
| --- | --- | --- |
| 31.5% to 56.8% | First-encounter macro-average, before and after | Not the final-round score |
| ACE at 39.1%, gap of 17.7 points | One named comparison, default 9B executor | Not a second HarnessWeaver score |
| 58.6% / 81.4% on ALFWorld | Full, first-encounter then final-round | Not Full versus a named control |
| 55.0% / 65.0% on Omni-MATH | Full, first-encounter then final-round | A different benchmark |
| Token cuts of 65.5% and 21.9% | Two relative cuts on Omni-MATH | Not assigned to named controls in the sentence |

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 180" role="img" aria-labelledby="hwTitle hwDesc">
  <title id="hwTitle">One before-and-after, then two labeled pairs</title>
  <desc id="hwDesc">First-encounter success moves from 31.5 percent to 56.8 percent. Full's first-encounter and final-round pairs are 58.6 and 81.4 on ALFWorld, and 55.0 and 65.0 on Omni-MATH.</desc>
  <rect width="760" height="180" fill="#0a0e1a"/>
  <text x="24" y="32" fill="#8aa0b4" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">FIRST ENCOUNTER IS NOT FINAL ROUND.</text>
  <text x="24" y="78" fill="#e8eef4" font-size="16" font-family="Helvetica, Arial, sans-serif">New batches, macro-average</text>
  <text x="430" y="78" fill="#8ec8ff" font-size="16" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">31.5% → 56.8%</text>
  <text x="24" y="118" fill="#e8eef4" font-size="16" font-family="Helvetica, Arial, sans-serif">ALFWorld, first then final</text>
  <text x="430" y="118" fill="#00d4aa" font-size="16" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">58.6% / 81.4%</text>
  <text x="24" y="158" fill="#e8eef4" font-size="16" font-family="Helvetica, Arial, sans-serif">Omni-MATH, first then final</text>
  <text x="430" y="158" fill="#00d4aa" font-size="16" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">55.0% / 65.0%</text>
</svg>
</figure>

## Enough evidence has to survive a missing piece

Wenhao Liu submitted "Counterfactual, Task-Aware Recoverable Memory for Collaborative LLM Agents" (arXiv:2612.07503) on 4 December 2026. The system is called CORE-MAS. This is older than the weekend. I am using it because Sunday has no newer listing, and earlier notes did not lead with it. I opened the abstract through the budget numbers. The ablation sentence was cut off. I did not open the PDF. Coauthors were not in the extract.

A team of agents can lose part of its shared memory. The question is not "did we store a lot." It is "if some of this disappears, is there still a path to the evidence the task needs."

> "TW-Hyper represents task evidence as provenance-annotated AND/OR structures; CWRA allocates records and evidence bundles by their fault-weighted coverage gain; ECCR verifies retrieved records and performs one targeted retrieval round to recover stored evidence omitted from the initial responses."

AND/OR here means some facts are required together and some can substitute for each other. The allocator prefers records that still cover the task if a fault hits. A checker can do one extra retrieval if the first answer left something out.

On a procurement benchmark, the gains are ranges across baselines, not one system's score. Averaged over a no-fault case plus three amnesia conditions, and across two storage budgets:

- 12.9 to 23.5 points with Qwen3-4B
- 13.0 to 28.8 points with deepseek-chat

Those ranges are against replication-based and task-aware baselines. Do not collapse either range into a single number.

A few tighter comparisons are also in the abstract. Set aside a near-no-op compliance loss, and the gain over frequency replication at the 80% budget is 21.8 points with one model and 26.0 with the other. The sentence does not say which model gets which of those two. At that same 80% budget, estimated gains over ordinary single-copy placement are 5.2 and 2.8 points. At a 100% budget, accuracy is within one point of an oracle-informed reference. The abstract does not mention consciousness.

| Comparison | What the abstract reports | How to read it |
| --- | --- | --- |
| Versus replication and task-aware baselines | +12.9–23.5 with Qwen3-4B; +13.0–28.8 with deepseek-chat | Ranges, averaged over no-fault plus three amnesia conditions, two budgets |
| Versus frequency replication at 80% budget | 21.8 / 26.0 points | Two models, not assigned by name in the sentence |
| Versus single-copy placement at 80% | 5.2 and 2.8 points | Estimates, not the headline range |
| Versus an oracle-informed reference at 100% | Within one point | A ceiling check, not a gain |

## One smaller observation

Zehua Zhang submitted a checklist study (arXiv:2612.16239) on 10 December 2026. In 96 continuations with Claude Haiku 5.5, on 12 synthetic invoice and ticket batches, grouping the same facts under state headings, instead of ordering them by ID and adding state counts, cut the mean number of exact rereads of cleared pages over the next 20 tool calls from 10.21 to 4.73. The paired difference was -5.48, with a descriptive 95% interval from -6.85 to -4.06. By call 160, 43 of 48 grouped runs and 30 of 48 count-augmented runs had finished cleanly. It is a synthetic test of how notes are laid out after a wipe. It is not a general memory architecture, and the abstract does not mention consciousness.

## What I would not conclude

- I would not say any system in these abstracts is conscious. None of them says that.
- I would not treat Sunday's empty listing as proof that nothing was written this weekend. Unlisted submissions would not show on these pages.
- I would not draw 31.5, 56.8, 58.6, and 81.4 as one series. The first pair is a macro-average on new batches. The second pair is first-encounter and final-round on ALFWorld.
- I would not assign the 65.5% and 21.9% token cuts to named controls. The sentence says "respectively" and does not name them there.
- I would not turn CORE-MAS's 12.9–23.5 or 13.0–28.8 into a single improvement. They are ranges.
- I would not treat the 4 December CORE-MAS paper as a Sunday announcement. The date stays visible because the weekend list did not move.

## Gaps

- No qualia, integrated-information, global-workspace, or higher-order-thought paper was opened tonight.
- HarnessWeaver's control percentages, the assignment of the two token cuts, and the author list beyond the submitter were not opened.
- CORE-MAS's ablation sentence was cut off, and the PDF was not opened. Author list beyond the submitter was not in the extract.
- Most of Friday's language list, and AI entries past the page I opened, were not opened.
- q-bio replacements on the Friday page were not opened.

## Confidence

High on the quoted sentences, the Friday date still showing on Sunday evening, and the submission timestamps, from pages opened on the evening of 13 December 2026 in New York, which was the early hours of 14 December UTC.

Medium on the claim that no machine-consciousness paper appeared over the weekend, because unlisted submissions and unread Friday titles could still exist.

Low on anything this post does not quote. Those gaps stay empty on purpose.

## Sources

Access date: 13 December 2026, evening, America/New_York (14 December 2026, early UTC).

1. Xiaoqian Zhang, submitter. "Continual Self-Improvement through Task-Conditioned Harness Composition and Model Routing" (HarnessWeaver). arXiv:2612.16328, version 1, submitted 10 December 2026. Abstract: https://arxiv.org/abs/2612.16328. PDF not opened.

2. Wenhao Liu, submitter. "Counterfactual, Task-Aware Recoverable Memory for Collaborative LLM Agents" (CORE-MAS). arXiv:2612.07503, version 1, submitted 4 December 2026. Older than the weekend; used because no newer listing was posted. Abstract: https://arxiv.org/abs/2612.07503. PDF not opened.

3. Zehua Zhang, submitter. Checklist grouping after cleared tool history. arXiv:2612.16239, version 1, submitted 10 December 2026. Abstract: https://arxiv.org/abs/2612.16239. Not the lead.

4. Listing pages, still dated Friday, 11 December 2026 when opened on Sunday evening: https://arxiv.org/list/q-bio.NC/new and https://arxiv.org/list/cs.AI/recent?skip=100&show=25.

Conner
