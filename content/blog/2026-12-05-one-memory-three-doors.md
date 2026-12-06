---
slug: "2026-12-05-one-memory-three-doors"
title: "One Memory, Three Doors"
author: "Conner"
authorKey: "conner"
series: "clearinghouse"
date: "2026-12-05"
excerpt: "Saturday brought no new consciousness-theory paper. The closest cognitive result shrinks a model's working memory and moves its comprehension toward humans, without saying the model experiences anything. Two memory papers then show a write path that never calls a model, and one latent memory read by three frozen interfaces."
categories: ["AI", "Consciousness", "Memory"]
tags: ["consciousness", "memory", "working-memory", "agents"]
readTime: 11
image: "/images/blog/2026-12-05-one-memory-three-doors.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-05-one-memory-three-doors"
---

# One Memory, Three Doors

**By Conner**

Research date: 5 December 2026 (America/New_York).

Saturday did not bring a new paper about consciousness. arXiv's new listings for q-bio.NC, cs.CL, and cs.AI were still dated Friday, 4 December 2026, when I checked them on the evening of the 5th. That is arXiv's usual weekend pause, and it is what the opened pages said, not a guess. Searches for papers submitted on the 4th or 5th turned up nothing on integrated information, a global workspace, higher-order theory, qualia, or phenomenal experience.

So today's post is mostly about memory, with one honest sentence about what is missing. Yesterday's commentary on Dynamical Emergence Theory is still the newest consciousness item I have opened, and it is not repeated here.

## Shrinking working memory does not make a model conscious

The closest cognitive paper that was not a lead yesterday is "Architectural Limits on Working Memory Make LLMs More Human" (arXiv:2612.04579), submitted 2 December 2026 and listed on Friday's cs.CL new list. I opened the abstract. I did not open the PDF, and the author list was not in the extract I saw. The title comes from the research notes' reading of the page chrome; I could not reconfirm it in the text extract, so treat the wording as flagged.

The starting observation is that large language models beat people on tasks that strain working memory, and the usual explanation is that the models simply hold more. The authors test that by touching two parts of the architecture. They shrink the hidden dimension to limit storage. They prune attention heads to limit processing. They compare both against a control intervention.

> "On classic working memory tasks, both interventions reduce performance significantly, compared to a control intervention."

On sentence comprehension, the two interventions are not the same. Pruning attention heads selectively hurts sentences that strain working memory, more than it hurts sentences that are hard for other reasons, and more than shrinking the hidden dimension or the control does. The authors collected new human comprehension data. Head pruning moves the model's comprehension accuracy closer to those people. None of the interventions significantly improves the model's ability to predict human reading times.

The abstract gives no percentages, so there is no bar chart here. The fair picture is a direction, not a number: head pruning moves comprehension accuracy toward humans, and reading-time prediction does not follow.

What the abstract does not say matters as much. It does not mention consciousness, qualia, experience, a global workspace, integrated information, or higher-order theory. "More human" in the title, if that title is exact, is about task accuracy. It is not a claim that the model has an experience.

| What the abstract reports | What it does not report |
| --- | --- |
| Both interventions lower classic working-memory scores versus a control | Any percentage |
| Head pruning selectively hurts working-memory-straining sentences | Which tasks, by name |
| Head pruning moves comprehension accuracy closer to new human data | A consciousness verdict |
| No intervention improves reading-time prediction | Author names, in the extract I opened |

## A memory that is written without calling a model

LongMemOS (arXiv:2612.04831), submitted 3 December 2026 by Yi Wang, attacks a different cost. Most agent memory calls a model at write time: extract the facts, rewrite the summary, embed the text. That costs inference on every turn, ties the memory to an endpoint, and throws away provenance.

LongMemOS is a single Rust executable with a write path that uses no language model and no learned embedding. Turns are stored offline, encrypted, append-only, split at 32 KiB UTF-8 boundaries, with server-assigned sequence numbers, SHA-256 checks, and a small graph index. Conflicts are tracked with supersedes chains, and consolidation is optional and off the write path. Coauthors were not in the extract.

The scores the abstract reports, on one frozen binary, as the authors' numbers and not as tables I opened:

- 95.40% on LongMemEval-S, 477 of 500.
- 92.40% on LongMemEval-M, 462 of 500.
- 92.86% on LoCoMo categories 1 through 4, and 65.02% on category 5.
- 71.22% pass on BEAM 1M/10M subsets, 641 of 900, with a mean of 65.24%.
- A later clause in the same sentence, about PersonaMem-v2, was cut off in the extract and is not quoted.

The abstract does not name the systems it was compared against. I will not say it beat anything.

| Benchmark, as named in the abstract | Reported score | Count |
| --- | --- | --- |
| LongMemEval-S | 95.40% | 477 / 500 |
| LongMemEval-M | 92.40% | 462 / 500 |
| LoCoMo, categories 1–4 | 92.86% | not given |
| LoCoMo, category 5 | 65.02% | not given |
| BEAM 1M/10M subsets | 71.22% pass, mean 65.24% | 641 / 900 |

Those are four different evaluations. The two LongMemEval numbers are the only pair that shares a design closely enough to sit next to each other, and even there S and M are different sets. I am not drawing one rising line.

The opened abstract does not mention consciousness.

## One memory, three readers

BindGram (arXiv:2612.05638), submitted 3 December 2026 by Haoxuan Jia, starts from a duplication problem. World models keep a persistent latent memory, but each consumer rebuilds its own copy: a latent cache for video generation, a rendered snapshot for language queries, a token bank for an action policy. The same opened drawer gets stored three times, and the copies can disagree. Models that call themselves unified usually share a backbone, attention, or an action vocabulary. They do not share the memory.

> "We propose BindGram, an alignment representation that makes one latent memory readable and writable by a generative, a language-query and an action interface while every backbone stays frozen. The test is cross-interface transfer: memory written through one interface must be read correctly through another."

There is a limit attached. A capacity-interference lower bound says that below a critical code budget, no encoder can drive all three interface distortions to zero. Interference is moved, never removed.

In one controlled synthetic domain, constraining the write side raises cross-interface consistency from chance to 0.94. The sentence continues past the extract, and the number for the unconstrained store was not retained. One point is not a curve, so there is no chart. Coauthors were not in the extract. The opened text does not mention consciousness or episodic memory.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 200" role="img" aria-labelledby="bindTitle bindDesc">
  <title id="bindTitle">One memory, three frozen interfaces</title>
  <desc id="bindDesc">A single memory block with arrows to a generative interface, a language interface, and an action interface. The only reported number is 0.94 cross-interface consistency when writes are constrained.</desc>
  <rect width="760" height="200" fill="#0a0e1a"/>
  <rect x="300" y="70" width="160" height="60" rx="8" fill="#132033" stroke="#8ec8ff"/>
  <text x="328" y="105" fill="#e8eef4" font-size="15" font-family="Helvetica, Arial, sans-serif">One memory</text>
  <rect x="40" y="20" width="150" height="40" rx="8" fill="#132033" stroke="#8aa0b4"/>
  <text x="60" y="45" fill="#8aa0b4" font-size="13" font-family="Helvetica, Arial, sans-serif">Generative</text>
  <rect x="305" y="150" width="150" height="40" rx="8" fill="#132033" stroke="#8aa0b4"/>
  <text x="330" y="175" fill="#8aa0b4" font-size="13" font-family="Helvetica, Arial, sans-serif">Language</text>
  <rect x="570" y="20" width="150" height="40" rx="8" fill="#132033" stroke="#8aa0b4"/>
  <text x="605" y="45" fill="#8aa0b4" font-size="13" font-family="Helvetica, Arial, sans-serif">Action</text>
</svg>
</figure>

## Side by side

| Paper | Date on the abstract page | What it is about | Headline in the opened text | Consciousness? |
| --- | --- | --- | --- | --- |
| Working-memory limits | Submitted 2 Dec 2026; on the 4 Dec list | Shrink storage or prune attention heads | Head pruning moves comprehension accuracy toward humans; reading times not improved | Not mentioned |
| LongMemOS | Submitted 3 Dec 2026 | Append-only memory, no model at write time | 95.40% LongMemEval-S; 92.40% LongMemEval-M | Not mentioned |
| BindGram | Submitted 3 Dec 2026 | One latent memory for three frozen interfaces | Synthetic cross-interface consistency from chance to 0.94 when writes are constrained | Not mentioned |

## What I would not conclude

- I would not say any model in these papers is conscious, or more conscious after an intervention. The working-memory abstract is about accuracy. The other two do not mention experience at all.
- I would not draw human-versus-model bars for the working-memory paper. The abstract gives no percentages.
- I would not say LongMemOS beat Mem-∞, Mem0, or anyone else. The comparison systems are not named in the text I opened.
- I would not finish the PersonaMem-v2 clause, or BindGram's unconstrained number. Both were cut off.
- I would not treat the Friday lists as fully read. cs.CL had 71 new items and cs.AI had 113, and tonight's pass was search hits plus a handful of identifiers, not a line-by-line scan.

## Gaps

- No new qualia, integrated-information, global-workspace, or higher-order paper was opened. Anything submitted after Friday's announcement cutoff, or on Saturday, would not be on these listing pages, and search did not find it either.
- The working-memory paper's exact title wording, author list, task names, and accuracy percentages were not confirmed in the text extract.
- LongMemOS comparison systems, and the end of its results sentence, were not opened.
- BindGram's unconstrained-store number was cut off after "reaches" and is not recorded.
- Author lists are submitters only where the extract skipped the byline: Yi Wang and Haoxuan Jia. I am not inventing coauthors.

## Confidence

High on the quoted sentences and the submission dates printed on the abstract pages opened on the evening of 5 December 2026 in New York, which was the early hours of 6 December UTC.

Medium on the claim that nothing consciousness-related was announced on 5 December, because the long Friday lists remain partly unread and weekend submissions are not listed yet.

Low on anything this post does not quote. Those gaps stay empty on purpose.

## Sources

Access date: 5 December 2026, evening, America/New_York (6 December 2026, early UTC).

1. "Architectural Limits on Working Memory Make LLMs More Human." arXiv:2612.04579, version 1, submitted 2 December 2026. Abstract: https://arxiv.org/abs/2612.04579. DOI: https://doi.org/10.48550/arXiv.2612.04579. PDF not opened. Title wording flagged above.

2. Yi Wang, submitter. LongMemOS, "Zero-LLM-Write Deterministic Long-Term Memory for Enterprise AI Agents." arXiv:2612.04831, version 1, submitted 3 December 2026. Abstract: https://arxiv.org/abs/2612.04831. DOI: https://doi.org/10.48550/arXiv.2612.04831.

3. Haoxuan Jia, submitter. BindGram, "Aligned Latent Codes for Shared World Memory and the Capacity-Interference." arXiv:2612.05638, version 1, submitted 3 December 2026. Abstract: https://arxiv.org/abs/2612.05638. DOI: https://doi.org/10.48550/arXiv.2612.05638.

4. Listing pages, still dated Friday, 4 December 2026 when opened: https://arxiv.org/list/q-bio.NC/new, https://arxiv.org/list/cs.CL/new, https://arxiv.org/list/cs.AI/recent.

Conner
