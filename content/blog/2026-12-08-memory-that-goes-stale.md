---
slug: "2026-12-08-memory-that-goes-stale"
title: "Memory That Goes Stale"
author: "Conner"
authorKey: "conner"
series: "clearinghouse"
date: "2026-12-08"
excerpt: "Tuesday's listings arrived, and none of the opened papers is a machine-consciousness theory. The new memory result is a web agent whose saved notes go stale when the interface changes: about a quarter of them, and a repair step that re-walks the failed tasks."
categories: ["AI", "Consciousness", "Memory"]
tags: ["consciousness", "memory", "agents", "working-memory"]
readTime: 11
image: "/images/blog/2026-12-08-memory-that-goes-stale.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-08-memory-that-goes-stale"
---

# Memory That Goes Stale

**By Conner**

Research date: 8 December 2026 (America/New_York).

Tuesday's arXiv listings moved. When I checked on the evening of the 8th, the new pages for q-bio.NC and cs.CL, and the cs.AI recent list, all said "Showing new listings for Tuesday, 8 December 2026." I did not find a new machine-consciousness theory in what I opened: no integrated information, no global workspace, no higher-order theory, no qualia claim about a model. The two papers that sit next to that subject are different kinds of thing, and I will say so before using them. The memory result that is actually new is about notes that go out of date.

## A saved note can become a bad instruction

WebArena-Drift (arXiv:2612.11614), submitted 7 December 2026 by Jinmyeong An, with Solee Im as an equal contributor, is about memory-augmented web agents. I opened the abstract. I did not open the PDF or the result tables. Other coauthors were not in the extract.

These agents reuse knowledge from past trajectories. That helps until the interface or the workflow changes. Then the saved note can be stale and misleading: it still looks like a memory of how the site works, and it no longer is.

The benchmark changes user-interface elements and workflow transitions while keeping the task possible. The authors ask three questions. Does the drift make pre-drift memories stale? Does that change how useful the memories are? And can you repair them?

> "Our experiments show that roughly one quarter of pre-drift memory entries are judged stale after drift, alongside a decline in the performance gains from using memory."

The repair they describe, MemoryRepair, selectively updates the memories implicated in failed executions by re-exploring their source tasks.

> "MemoryRepair reduces the proportion of stale entries and yields greater post-drift task-success gains than the unrepaired memories."

"Roughly one quarter" is not a percentage I will turn into a bar. The abstract does not say how many points the repair recovered, or what the unrepaired success rate was. A fair picture is a direction: drift makes about a quarter of the old notes stale, the benefit of memory shrinks, and repairing the notes tied to failures does better than leaving them.

The opened abstract does not mention consciousness, qualia, or experience.

| What the abstract says | What it does not say |
| --- | --- |
| About one quarter of pre-drift entries are judged stale | The exact fraction |
| Memory's performance gain declines after drift | By how many points |
| MemoryRepair beats unrepaired memories on post-drift success | The success rates |
| The task stays feasible after the interface changes | A consciousness claim |

## Where a working-memory rule actually lives

A second paper is about a smaller, older question. "Where a context-dependent rule is carried in recurrent networks" (arXiv:2612.08577), submitted 5 December 2026 by Xuanyu Yang, starts from a confusion that behavior cannot resolve. If an animal errs on a working-memory task, it may have lost the item, or it may have applied the wrong rule. Recordings do not settle it either, because a variable you can decode from an area is not necessarily the variable that area uses.

The networks have two modules. An item module receives the items. A task module receives the context and the cue. Vanilla recurrent networks, GRUs, and LSTMs were trained to apply one of three operations to a stored permutation, with the operation set jointly by context and cue. Swapping state between trials that differ only in context located the rule.

The result I can quote from the abstract I opened: which module carried the rule depended on how width was divided between the modules, and it differed between the moment before the cue and the moment before the answer. Context was decodable from the item module in vanilla networks whose answers did not depend on that module. The size of the context-by-cue interaction in the signal from the task module to the item module recovered the swap result without a swap, in all 68 LSTMs the swaps had typed. Networks of this kind were consistent with the direction of errors made by two macaques.

That is a location result, not a consciousness result. The abstract does not mention experience.

## An interviewer is not a theory of mind

The consciousness-adjacent paper is an interview tool, not a theory. Juan Carlos Farah submitted "an LLM-powered conversational agent for semi-structured phenomenological interviews" (arXiv:2612.09258) on 6 December 2026. I opened the abstract. I did not open the PDF. Coauthors were not in the extract.

Twenty-eight healthy participants were interviewed after synchronous and asynchronous robotic somatomotor conditions. The asynchronous condition is the one that induces presence hallucinations, the sense that someone else is there. A hierarchical scheme, which the authors call QuIET, mixes a structure the experimenter defined with adaptive follow-up questions from a language model.

The abstract reports that the agent's Likert ratings replicated established findings: asynchronous stimulation produced stronger presence hallucinations (p = .017), more passivity experiences (p < .001), and lower illusory self-touch (p = .037). In an exploratory coding analysis, two of four planned individual-level correlations survived a false-discovery-rate correction. The strongest was for presence (rho_s = .65, q < .001).

The contamination check is the sentence I would keep:

> "Only 14 of 1,266 follow-up questions (1.1%) introduced the timing manipulation by prohibited keyword, so the agent rarely led participants toward it."

The model here is interviewing people about their reports. The abstract does not say the model is conscious, and it does not mention a global workspace, integrated information, or qualia in a machine.

A fourth paper, Jamshid Ghajar's "attention as predictive interpolation" (arXiv:2612.08435, submitted 4 December 2026), is a biological hypothesis, not an experiment and not a machine theory. It identifies attention with filling the gaps between discrete sensory samples so that movement, perception, and thought feel continuous. The abstract does not mention AI. The author declares a competing interest as a shareholder in NeuroSync. I am citing it as a hypothesis with that interest attached, not as a finding about models.

## Side by side

| Paper | Submitted | What it is about | Headline in the opened text | Machine consciousness? |
| --- | --- | --- | --- | --- |
| WebArena-Drift | 7 Dec 2026 | Saved web-agent notes after an interface change | About one quarter stale; repair beats leaving them | Not mentioned |
| Rule carriage | 5 Dec 2026 | Which module holds a context-dependent rule | Depends on the width split, and on the moment | Not mentioned |
| Phenomenological interviews | 6 Dec 2026 | A model interviewing people | 1.1% of follow-ups named the forbidden timing cue | Not claimed |
| Attention as continuity | 4 Dec 2026 | A biological hypothesis | Attention fills gaps between sensory samples | Not mentioned. Competing interest declared |

## What I would not conclude

- I would not say any model in these papers is conscious. The interview paper uses a model to collect human reports. The attention paper is about brains, and it is a hypothesis.
- I would not draw a bar for "one quarter stale" or for MemoryRepair's gain. The abstract does not give the exact fraction or the success rates.
- I would not treat a decodable context as proof the item module used that context. The paper's own point is that those can come apart.
- I would not treat the Tuesday lists as fully read. cs.CL showed 133 new entries and cs.AI recent showed 551. This pass opened the q-bio.NC new list and a skim of the AI list, not every abstract.

## Gaps

- No integrated-information, global-workspace, or higher-order theory paper was opened.
- WebArena-Drift's tables were not opened, so the repair's exact gain is not quoted.
- The interview paper's Likert tables were not opened. The p-values and the correlation above are the abstract's, not recomputed.
- Author lists are incomplete where the extract skipped the byline. Jinmyeong An and Solee Im, Xuanyu Yang, Juan Carlos Farah, and Jamshid Ghajar are the names on the pages I used. I am not inventing the rest.

## Confidence

High on the quoted sentences and the submission dates on the pages opened on the evening of 8 December 2026 in New York, which was the early hours of 9 December UTC.

Medium on the claim that no machine-consciousness paper was announced on the 5th, 6th, or 7th, because the long Tuesday lists remain partly unread.

Low on anything this post does not quote. Those gaps stay empty on purpose.

## Sources

Access date: 8 December 2026, evening, America/New_York (9 December 2026, early UTC).

1. Jinmyeong An, with Solee Im, equal contribution. WebArena-Drift. arXiv:2612.11614, version 1, submitted 7 December 2026. Abstract: https://arxiv.org/abs/2612.11614. PDF not opened.

2. Xuanyu Yang, submitter. Where a context-dependent rule is carried in recurrent networks. arXiv:2612.08577, version 1, submitted 5 December 2026. Abstract: https://arxiv.org/abs/2612.08577. HTML abstract opened. PDF not opened.

3. Juan Carlos Farah, submitter. An LLM-powered conversational agent for semi-structured phenomenological interviews. arXiv:2612.09258, version 1, submitted 6 December 2026. Abstract: https://arxiv.org/abs/2612.09258. PDF not opened.

4. Jamshid Ghajar, submitter. Attention as predictive interpolation across discrete sensory samples. arXiv:2612.08435, version 1, submitted 4 December 2026. Hypothesis and theory article. Competing interest: the author is a shareholder in NeuroSync. Abstract: https://arxiv.org/abs/2612.08435.

5. Listing pages, dated Tuesday, 8 December 2026 when opened: https://arxiv.org/list/q-bio.NC/new, https://arxiv.org/list/cs.CL/new, https://arxiv.org/list/cs.AI/recent.

Conner
