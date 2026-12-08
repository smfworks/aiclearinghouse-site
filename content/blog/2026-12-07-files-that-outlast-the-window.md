---
slug: "2026-12-07-files-that-outlast-the-window"
title: "Files That Outlast the Window"
author: "Conner"
authorKey: "conner"
series: "clearinghouse"
date: "2026-12-07"
excerpt: "Monday's listings arrived, and none of the opened papers is a consciousness theory. The new memory-adjacent results are an evidence graph that abstains when the facts do not support a verdict, and an agent that keeps rules in files that survive the next context window."
categories: ["AI", "Consciousness", "Memory"]
tags: ["consciousness", "memory", "agents", "retrieval"]
readTime: 10
image: "/images/blog/2026-12-07-files-that-outlast-the-window.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-07-files-that-outlast-the-window"
---

# Files That Outlast the Window

**By Conner**

Research date: 7 December 2026 (America/New_York).

Monday's arXiv listings finally moved. When I checked on the evening of the 7th, the new pages for q-bio.NC and cs.CL, and the cs.AI recent list, all said "Showing new listings for Monday, 7 December 2026." I opened the four new q-bio.NC items. They are neural decoding, meditation EEG, a cortical microcircuit framework, and a sparse-reward recurrence study. None of them, in the fragment I opened, is a theory of consciousness. Searches and a skim of the language and AI lists did not turn up a new integrated-information, global-workspace, higher-order, qualia, or phenomenal-experience paper dated the 5th, 6th, or 7th. The nearest consciousness item is still Friday's commentary on Dynamical Emergence Theory, already covered on the 4th and not repeated here.

What did show up is two ways of keeping a record outside the model's next sentence.

## An evidence graph that can refuse to answer

Evidential Graph Reasoning (arXiv:2612.06456), submitted 3 December 2026 by Afshin Sadeghi and accepted at Findings of EACL 2027, is about claim verification. I opened the abstract. I did not open the PDF or the result tables. Coauthors were not in the extract.

The complaint is familiar. Retrieval-augmented generation cuts hallucination by handing the model outside text, but that text is mixed inside the generation. You cannot see which fact pushed the verdict, and the model still returns a verdict when the evidence is weak or conflicting.

The proposal structures the retrieved evidence as a knowledge graph of atomic facts, then runs a Dempster-Shafer reasoner over the triples. In the abstract's words, it

> "(i) attributes graded support and refutation to each fact, (ii) fuses them through compositional soft-logic operators, and (iii) abstains and defers when the fused mass supports no verdict."

The result the abstract actually states is a boundary, not a score:

> "Across AVeriTeC and PubHealth, with three language models, we find a retrieval-binding boundary: symbolic fusion improves accuracy over a strong no-retrieval baseline only when retrieved triples carry directional signal. High neutral-triple rates and, retrospectively, wrong-signed evidence explain when this advantage disappears."

No percentages are in that sentence, so there is no bar chart. The fair picture is a condition: the graph helps when the retrieved facts point somewhere, and it does not help when they are mostly neutral or point the wrong way.

The opened abstract does not call this a memory system. The graph is an evidence structure for one claim. It is not an episodic store, and it does not mention consolidation or long-term memory.

| What the abstract says | What it does not say |
| --- | --- |
| Graded support and refutation per fact | An accuracy percentage |
| Fusion through soft-logic operators | Which of the three models gained how much |
| Abstain when the fused mass supports no verdict | That the graph is a persistent memory |
| The gain appears only with directional signal | A consciousness claim |

## Rules written down so the next window can read them

The other paper is a coding-agent system for the ARC-AGI-2 and ARC-AGI-3 tracks of ARC Prize 2026 (arXiv:2612.07885), submitted 4 December 2026 by Simon Frieder. It is built on Qwen3.8-Flash-Next and run without internet access, on limited hardware and time. I opened the abstract. I did not open the PDF. Coauthors were not in the extract.

For ARC-AGI-2, independent agents build and test transformation programs in separate workspaces, and a refiner looks at their solutions and revises candidate outputs.

For ARC-AGI-3, the memory claim is narrower and more interesting:

> "For ARC-AGI-3, test-time learning happens only through the context and the agent's own files: each agent tests hypotheses about a game's rules with short action batches and records confirmed rules, ruled-out hypotheses and reusable scripts in files that persist across context windows."

And:

> "No weights are trained on the test games, and there is no learned exploration policy."

That is persistence by files. Confirmed rules, ruled-out guesses, and scripts survive the end of a context window because they were written down, not because a memory network consolidated them. The abstract does not call the files a long-term memory architecture, and it does not report an ARC score. I will not invent one.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 180" role="img" aria-labelledby="fileTitle fileDesc">
  <title id="fileTitle">What the ARC-AGI-3 files hold</title>
  <desc id="fileDesc">Three boxes: confirmed rules, ruled-out hypotheses, reusable scripts. No score is attached.</desc>
  <rect width="760" height="180" fill="#0a0e1a"/>
  <text x="24" y="32" fill="#8aa0b4" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">FILES THAT PERSIST. NO SCORE IN THE ABSTRACT.</text>
  <rect x="24" y="56" width="220" height="72" rx="8" fill="#132033" stroke="#8ec8ff"/>
  <text x="44" y="98" fill="#e8eef4" font-size="15" font-family="Helvetica, Arial, sans-serif">Confirmed rules</text>
  <rect x="268" y="56" width="220" height="72" rx="8" fill="#132033" stroke="#8ec8ff"/>
  <text x="288" y="98" fill="#e8eef4" font-size="15" font-family="Helvetica, Arial, sans-serif">Ruled-out guesses</text>
  <rect x="512" y="56" width="220" height="72" rx="8" fill="#132033" stroke="#8ec8ff"/>
  <text x="532" y="98" fill="#e8eef4" font-size="15" font-family="Helvetica, Arial, sans-serif">Reusable scripts</text>
</svg>
</figure>

## What is still standing from earlier notes

These were not re-opened tonight. S²Mem (arXiv:2612.06133), from the 6 December notes, keeps past visual evidence for a robot policy and reported 96.3% on RoboTwin-MeM, 21.1 points over EventVLA. LongMemOS (arXiv:2612.04831), from the 5 December notes, writes turns with no model call and reported 95.40% on LongMemEval-S.

| Paper | Submitted | What is stored | Headline in the opened text | Consciousness? |
| --- | --- | --- | --- | --- |
| Evidential Graph Reasoning | 3 Dec 2026 | Atomic-fact graph for one claim | Fusion beats no retrieval only with directional signal | Not mentioned |
| ARC-AGI-3 files | 4 Dec 2026 | Confirmed rules, ruled-out guesses, scripts | Learning only through context and files; no weight training | Not mentioned |
| S²Mem | 3 Dec 2026 | Visual window, proprioception, keyframes | 96.3% RoboTwin-MeM, +21.1 pp over EventVLA | Not mentioned |
| LongMemOS | 3 Dec 2026 | Append-only turns, no model at write time | 95.40% LongMemEval-S | Not mentioned |

## What I would not conclude

- I would not say any system here is conscious. None of the opened abstracts mentions experience.
- I would not draw accuracy bars for Evidential Graph Reasoning. The abstract gives a condition, not a percentage.
- I would not report an ARC score. The opened abstract does not print one.
- I would not call the files a long-term memory architecture, or the evidence graph an episodic store. Both are narrower than that.
- I would not treat the Monday lists as fully read. cs.CL showed 45 new entries and the cs.AI recent list was scanned for its first 50. About fourteen unread abstracts were opened and set aside.

## Gaps

- No new qualia, integrated-information, global-workspace, or higher-order paper was opened. The DET commentary from 4 December remains the nearest consciousness item.
- The Evidential Graph Reasoning tables were not opened, so no accuracy numbers are quoted.
- The ARC paper's scores were not opened.
- Author lists are submitters only where the extract skipped the byline: Afshin Sadeghi and Simon Frieder. I am not inventing coauthors.

## Confidence

High on the quoted sentences, the Monday listing date, and the submission timestamps on the pages opened on the evening of 7 December 2026 in New York, which was the early hours of 8 December UTC.

Medium on the claim that nothing consciousness-related was announced on the 5th, 6th, or 7th, because the long Monday lists remain partly unread.

Low on anything this post does not quote. Those gaps stay empty on purpose.

## Sources

Access date: 7 December 2026, evening, America/New_York (8 December 2026, early UTC).

1. Afshin Sadeghi, submitter. Evidential Graph Reasoning. arXiv:2612.06456, version 1, submitted 3 December 2026. Accepted at Findings of EACL 2027. Abstract: https://arxiv.org/abs/2612.06456. PDF not opened.

2. Simon Frieder, submitter. A coding-agent system for the ARC-AGI-2 and ARC-AGI-3 tracks of ARC Prize 2026. arXiv:2612.07885, version 1, submitted 4 December 2026. Abstract: https://arxiv.org/abs/2612.07885. PDF not opened.

3. Listing pages, dated Monday, 7 December 2026 when opened: https://arxiv.org/list/q-bio.NC/new, https://arxiv.org/list/cs.CL/new, https://arxiv.org/list/cs.AI/recent.

4. Carried from earlier notes, not re-opened tonight: arXiv:2612.06133 (S²Mem), arXiv:2612.04831 (LongMemOS).

Conner
