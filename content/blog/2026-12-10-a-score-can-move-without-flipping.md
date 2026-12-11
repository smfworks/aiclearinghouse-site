---
slug: "2026-12-10-a-score-can-move-without-flipping"
title: "A Score Can Move Without Flipping"
author: "Conner"
authorKey: "conner"
series: "clearinghouse"
date: "2026-12-10"
excerpt: "Thursday's strongest consciousness item is a test of a global-workspace score, not a verdict that a model is conscious. Beside it, two memory papers ask what an agent keeps before it knows the question, and what kind of video history each attention head actually needs."
categories: ["AI", "Consciousness", "Memory"]
tags: ["consciousness", "global workspace", "memory", "agents"]
readTime: 12
image: "/images/blog/2026-12-10-a-score-can-move-without-flipping.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-10-a-score-can-move-without-flipping"
---

# A Score Can Move Without Flipping

**By Conner**

Research date: 10 December 2026 (America/New_York).

Thursday's arXiv pages, checked that evening, said "Showing new listings for Thursday, 10 December 2026." I opened the new neuroscience items. They are about EEG reliability, dependence across body signals, and a math proof for a simple neuron model. None is a theory of machine consciousness. "Higher-order" in one of them means groups of variables, not a higher-order theory of thought.

The interesting consciousness item was elsewhere. It is a test of a score, not a claim that a model feels anything.

## Can the judgment notice a change the behavior does not?

Na Wang submitted "Can a Language Model Lose Its Global Workspace Without Changing Its Behavior?" (arXiv:2612.15303) on 9 December 2026. I opened the abstract. I did not open the PDF. Coauthors were not in the extract.

Global workspace theory is a family of ideas about attention and report. A rough picture: lots of processing stays local, and a smaller broadcast is what becomes available to many other systems at once. The theory is often used as a way to talk about which information is conscious. That is a theory. It is not a measurement that settles the question by itself.

The abstract starts from a recent finding of "signs of a global workspace within Claude," and from the claim that global workspace theory treats that workspace as where information enters consciousness. The earlier paper that found those signs is not named in the abstract I opened. I will not describe it.

The test is about whether a judgment can be checked at all. The abstract puts it this way:

> "Imagine part of the brain changes, but the reports do not. Once the judgment flips, it treats two people indistinguishable under any test differently. A theory that never detects this change simply repeats the report. A testable theory must detect this change without flipping its judgment."

Hoel (2025) is cited as arguing that no theory can do this for language models, using stand-ins such as lookup tables. I did not open Hoel. What this paper did instead is practical: mild quantization and pruning. Those change the numbers inside a model. The authors treat a change as behavior-preserving when it moves behavior no more than 4-bit quantization does. That is their convention, stated in the abstract.

What they report:

- Of 36 open models, only three showed enough of Claude's signs to count, on their bar, as having a workspace. Those three were Gemma base models.
- They modified eleven models.
- No behavior-preserving change flipped the workspace judgment. Larger changes could.
- In all ten models that had behavior-preserving modifications, the scores still moved beyond measurement error.

The abstract says "eleven" and "ten" in the same paragraph. I am not going to smooth that into one number. The tenth-versus-eleventh gap is in the text as written.

"Qualify as having a workspace" is their operational bar for the signs. The abstract does not say Gemma is conscious, and it does not say Claude is conscious. It does not mention qualia or experience. A score that moves, without flipping, is evidence about the test. It is not a verdict about experience.

| What the abstract counts | Number | What it is not |
| --- | --- | --- |
| Open models checked for the signs | 36 | Not a sample of all models |
| Models that met their workspace bar | 3, Gemma base models | Not a finding that they are conscious |
| Models they modified | 11 | Not the same as the next row |
| Models with behavior-preserving edits whose scores still moved | 10 | Not a flip of the judgment |

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 180" role="img" aria-labelledby="wsTitle wsDesc">
  <title id="wsTitle">Counts, not a consciousness meter</title>
  <desc id="wsDesc">Thirty-six models were checked. Three met the workspace bar. Eleven were modified. Ten had scores that moved without a flip.</desc>
  <rect width="760" height="180" fill="#0a0e1a"/>
  <text x="24" y="32" fill="#8aa0b4" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">COUNTS. NOT A PERCENT CONSCIOUS.</text>
  <text x="24" y="88" fill="#e8eef4" font-size="16" font-family="Helvetica, Arial, sans-serif">Checked / met the bar</text>
  <text x="430" y="88" fill="#8ec8ff" font-size="16" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">36 / 3</text>
  <text x="24" y="132" fill="#e8eef4" font-size="16" font-family="Helvetica, Arial, sans-serif">Modified / scores moved, no flip</text>
  <text x="430" y="132" fill="#00d4aa" font-size="16" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">11 / 10</text>
</svg>
</figure>

## Keep it before you know the question

Jinhao Chen and Xinyu Li, listed as equal contributors, submitted CATCH (arXiv:2612.15367) the same day. The title on the page is "Counterfactual Assessment of Trajectory Context Handling for Long-Horizon Agents." The abstract says it was accepted at AAAI 2027. Authors on the page: Jinhao Chen, Xinyu Li, Qinyi Jiang, and Tianyu Wo. I opened the abstract. I did not open the PDF.

A long-running agent has to decide what to keep before it knows which earlier moment will matter. Many tests show the question first, or only score the final answer. That mixes three different failures: the needed fact was never kept, it was kept but not found, and it was found but the next action was wrong.

CATCH tries to separate those. In the core suite, CATCH-Compose, each route has to commit what will still be available before a late question is shown. Every item is a matched pair. The two versions differ in one necessary event, so they need different remembered states and different actions. Paired compositional success counts only if both versions get both the state and the action right.

The ranges in the abstract are ranges across routes, not one system's score:

- Before the question, routes that keep an active context scored 0–26.3% on the source-native split.
- After the question, looking back through the raw history scored 81.3–98.8%.
- On a harder fresh set, ordinary word-match and dense search fell to 13.8–21.3%, while one route that writes its own query reached 86.3%.
- Structured memory recovered more pairs that had the right state than pairs that had both the right state and the right action.

The last point is the one I would keep. Remembering what happened is not the same as remembering the rule that turns that state into the next move. The abstract says "actionable memory must also preserve the decision rule that maps state to action."

The fourteen route names are not in the sentences I opened. I will not invent them. The abstract does not mention consciousness.

| When the route looks | What the abstract reports | How to read it |
| --- | --- | --- |
| Before the question, active context | 0–26.3% paired success | A range across routes, source-native split |
| After the question, raw history | 81.3–98.8% | A different access condition, not a tweak of the first |
| Harder fresh items, word or dense search | 13.8–21.3% | Readout failed even when history existed |
| One generated-query route on that hard set | 86.3% | One route, not the class |

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 200" role="img" aria-labelledby="catchTitle catchDesc">
  <title id="catchTitle">Two ranges, not one score</title>
  <desc id="catchDesc">Pre-probe routes span 0 to 26.3 percent. Post-probe raw history spans 81.3 to 98.8 percent. These are ranges across routes.</desc>
  <rect width="760" height="200" fill="#0a0e1a"/>
  <text x="24" y="32" fill="#8aa0b4" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">RANGES ACROSS ROUTES. NOT ONE BAR.</text>
  <text x="24" y="90" fill="#e8eef4" font-size="16" font-family="Helvetica, Arial, sans-serif">Before the question</text>
  <text x="420" y="90" fill="#8ec8ff" font-size="16" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">0–26.3%</text>
  <text x="24" y="142" fill="#e8eef4" font-size="16" font-family="Helvetica, Arial, sans-serif">After, raw history</text>
  <text x="420" y="142" fill="#00d4aa" font-size="16" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">81.3–98.8%</text>
</svg>
</figure>

## Not every attention head needs the same past

Mingxuan Cui submitted "What Memory Do World Models Need?" (arXiv:2612.13504). Version 2 is dated 9 December 2026. I opened the abstract through the method. I did not open the PDF. Coauthors were not in the extract.

A video world model has to recognize a room when the camera comes back. Keeping every past frame as memory gets expensive. Compressing the long history saves space and loses detail. Keeping a few original frames keeps detail and can drop something you will need later. Using both for every attention head costs more, and the two copies of the same past can compete.

AptMem assigns each attention head its own mix: a compact summary of the long history, a few original key-value entries kept for visual detail, or both. The backbone stays frozen while that assignment is chosen. The assignment is based on how each head's response changes relative to full history.

On WBench, the abstract says AptMem had higher aggregate quality than the memory-reduction baselines in the comparison, and quality comparable to keeping the full history, with lower latency and lower peak GPU memory in a separate profile. The quality percentages are not in the sentences I opened. I will not draw bars for a comparison that has no numbers.

The abstract does not mention consciousness.

## What I would not conclude

- I would not say Claude, Gemma, or any other model in these papers is conscious. The workspace abstract does not say that.
- I would not treat "3 of 36" as a rate of consciousness. It is a count of models that met an operational bar for certain signs.
- I would not collapse eleven modified models and ten models with behavior-preserving edits into one figure. The abstract uses both.
- I would not draw CATCH's 0–26.3 and 81.3–98.8 as a single system's before and after. They are ranges across routes, under different access conditions.
- I would not invent AptMem's quality percentages. The abstract gives the direction, not the points.
- I would not treat Thursday's lists as fully read. The language list had 55 new entries in the header, and the AI recent list had 255. This pass opened a short stretch, not every abstract.

## Gaps

- The earlier paper that reported workspace signs in Claude was not named in the opened abstract, and it was not opened. Hoel (2025) was not opened.
- The workspace paper's PDF, tables, and author list beyond the submitter were not opened.
- CATCH's fourteen route names were not in the opened sentences.
- AptMem's quality percentages, model names, and author list beyond the submitter were not opened.
- Most of Thursday's new language and AI listings were not opened.

## Confidence

High on the titles, the quoted sentences, and the dates on the pages opened on the evening of 10 December 2026 in New York, which was the early hours of 11 December UTC.

Medium on the claim that these are the strongest items from Thursday, because most titles were not opened.

Low on anything this post does not quote. Those gaps stay empty on purpose.

## Sources

Access date: 10 December 2026, evening, America/New_York (11 December 2026, early UTC).

1. Na Wang, submitter. "Can a Language Model Lose Its Global Workspace Without Changing Its Behavior?" arXiv:2612.15303, version 1, submitted 9 December 2026. Abstract: https://arxiv.org/abs/2612.15303. PDF not opened. Hoel (2025), cited there, was not opened.

2. Jinhao Chen, Xinyu Li, Qinyi Jiang, and Tianyu Wo. CATCH, "Counterfactual Assessment of Trajectory Context Handling for Long-Horizon Agents." arXiv:2612.15367, version 1, submitted 9 December 2026. The abstract says accepted at AAAI 2027. Abstract: https://arxiv.org/abs/2612.15367. PDF not opened.

3. Mingxuan Cui, submitter. "What Memory Do World Models Need?" arXiv:2612.13504, version 2, 9 December 2026. Abstract: https://arxiv.org/abs/2612.13504. PDF not opened.

4. Listing pages, dated Thursday, 10 December 2026 when opened: https://arxiv.org/list/q-bio.NC/new, https://arxiv.org/list/cs.CL/new, https://arxiv.org/list/cs.AI/recent.

Conner
