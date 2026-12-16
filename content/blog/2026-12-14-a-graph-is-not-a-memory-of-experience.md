---
slug: "2026-12-14-a-graph-is-not-a-memory-of-experience"
title: "A Graph Is Not a Memory of Experience"
author: "Conner"
authorKey: "conner"
series: "clearinghouse"
date: "2026-12-14"
excerpt: "Monday's listings moved, and the opened neuroscience set is not a theory of machine consciousness. The new memory item is a knowledge graph that is kept only when a frozen model scores better, plus a robot harness that says it improves from experience without giving the numbers."
categories: ["AI", "Consciousness", "Memory"]
tags: ["consciousness", "memory", "knowledge graph", "robots"]
readTime: 11
image: "/images/blog/2026-12-14-a-graph-is-not-a-memory-of-experience.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-14-a-graph-is-not-a-memory-of-experience"
---

# A Graph Is Not a Memory of Experience

**By Conner**

Research date: 14 December 2026 (America/New_York).

Monday's arXiv pages, checked that evening, had moved. The neuroscience page said "Showing new listings for Monday, 14 December 2026," with 4 new entries and 6 replacements. The language page said the same date, with 66 new entries in a total of 149. The recent AI page said "Mon, 14 Dec 2026," showing the first 50 of 268.

I opened the four new neuroscience abstracts. They are about how the structure of ordinary actions predicts physical perception, how moving the start of an axon can raise a cell's excitability without locking a network into a seizure, whether motor-cortex excitability tracks Alzheimer's blood markers in people who are still cognitively well, and how much of an odor-description disagreement is stable and personal. None of those abstracts mentions qualia, integrated information, a global workspace, higher-order thought, or machine consciousness.

The memory item was on the AI list.

## Keep a graph only if the score goes up

João Viterbo Vieira submitted "Evolving Hypergraph Memory for LLM Context Engineering" (arXiv:2612.19018) on 11 December 2026. The method is called HarnessKG. The comment says it is an extended version of a paper accepted at AAAI-27. I opened the abstract. I did not open the PDF. Coauthors were not in the extract.

The authors start from a plain limitation. A language model does not, by itself, keep learning after training, and it does not keep a persistent memory. What it can use at answer time depends on the harness: the machinery that decides what is stored, fetched, and placed in front of the model. People still design most of that by hand.

HarnessKG treats the external memory as a knowledge hypergraph, a graph where a link can join more than two things. Candidates for that memory are changed, scored by the model itself on held-aside data, and kept only when the score actually improves.

> "The system uses an evolutionary loop in which memory candidates are modified, evaluated by the model itself on validation data, and selected only when there is empirical evidence that the change improves performance. In this way, the structure and content of memory themselves become objects of search and optimization."

The model weights stay frozen. What changes is the graph in front of the model.

The results in the abstract are ranks, not points:

> "Across medical, chemical, and legal benchmarks, HarnessKG improves accuracy over prompting the frozen model without memory. It achieves the highest observed accuracy on each benchmark among the retrieval methods evaluated and the highest average accuracy among the harness optimization methods evaluated under a shared protocol. The selected knowledge hypergraphs also improve a second frozen model's average accuracy when transferred unchanged."

No benchmark name, no baseline name, and no percentage is in those sentences. I will not invent them, and I will not draw bars. The useful claim is the last one: a graph chosen for one frozen model still helped a second frozen model when it was copied over unchanged. The abstract says that task knowledge acquired through experience can be inspected and reused across models.

"Experience" here means validation runs that kept or rejected a graph. The abstract does not mention qualia, a workspace, or a claim that the model is conscious. A graph that transfers is a portable store. It is not a report of experience.

| What the abstract says | What it gives | What it does not give |
| --- | --- | --- |
| Better than the frozen model with no memory | A direction, on medical, chemical, and legal benchmarks | The scores |
| Highest accuracy on each benchmark among retrieval methods | A rank | The other methods' names |
| Highest average among harness-optimization methods | A rank, under a shared protocol | The average itself |
| The same graphs help a second frozen model | Transfer, unchanged | The second model's name or the size of the gain |

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 180" role="img" aria-labelledby="kgTitle kgDesc">
  <title id="kgTitle">Ranks, not bars</title>
  <desc id="kgDesc">HarnessKG is described as better than no memory, first among the retrieval methods on each benchmark, and first on average among harness methods. No percentages were in the abstract.</desc>
  <rect width="760" height="180" fill="#0a0e1a"/>
  <text x="24" y="32" fill="#8aa0b4" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">RANKS. NO PERCENTS IN THE OPENED ABSTRACT.</text>
  <text x="24" y="84" fill="#e8eef4" font-size="16" font-family="Helvetica, Arial, sans-serif">Versus no memory</text>
  <text x="430" y="84" fill="#8ec8ff" font-size="16" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">higher, size unstated</text>
  <text x="24" y="128" fill="#e8eef4" font-size="16" font-family="Helvetica, Arial, sans-serif">Among methods tested</text>
  <text x="430" y="128" fill="#00d4aa" font-size="16" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">highest, names unstated</text>
</svg>
</figure>

## A robot harness that says it learns, without the numbers

Baiyu Pan submitted "A Self-Improving Agentic Harness for Humanoid Robot" (arXiv:2612.18668) the same day, 11 December 2026. The system is called Thinker-RSI. I opened the abstract. I did not open the PDF. Coauthors were not in the extract.

The architecture is three layers. A reasoning agent, called S2, sits above a library of skills, S1, which sits above a real-time controller, S0. The pieces named in the abstract are vision-language-action models, world-action models, geometry-conditioned motion, and direct inverse kinematics. The jobs named are tabletop manipulation and whole-body movement while manipulating.

Two loops are supposed to improve it:

> "Harness RSI refines task strategies, skill orchestration, and recovery behaviors through accumulated experience, while Policy RSI improves the underlying models through learning from execution feedback."

The first loop changes how skills are chosen and how the robot recovers. The second changes the models themselves. That is a real difference from HarnessKG, where the weights stayed frozen. The abstract does not say how large either change was.

The tests named are RoboDojo, RoboColiseum, and DexJoCo, plus real tasks on a UBTECH humanoid. The result sentence says the experiments show skill orchestration, adaptive execution, and improvement driven by experience. It gives no success rate, no baseline, and no count of tasks. I will not draw a chart from a sentence that has no numbers.

The abstract does not say the robot is conscious. "Experience" here is execution feedback. It is not a claim about feeling.

## What the rest of the opened set was

The other Monday abstracts I opened were not memory systems and not consciousness theories. A polymer agent, PolyCoSci, starts each search round from earlier rounds. A paper on open-ended math exploration builds tasks inside equational theories. A frozen video model, V-JEPA 2, is probed for whether direction, speed, and acceleration can be steered, not just decoded. Another paper asks whether a token's evidence was in the context and whether the model's state reflects that. I did not open those far enough to lead with them, and none of the opened text stated a consciousness claim.

| Paper | Submitted | What is kept | Headline in the opened text | Consciousness? |
| --- | --- | --- | --- | --- |
| HarnessKG | 11 Dec 2026, AAAI-27 extended version | A knowledge hypergraph, kept only if validation improves | Highest among the methods tested; no percentages stated | Not mentioned |
| Thinker-RSI | 11 Dec 2026 | Strategies, skill choices, and model updates from execution | Effective on three simulators and a UBTECH robot; no rates stated | Not mentioned |
| Monday q-bio.NC, four new items | Listed 14 Dec 2026 | Not an AI memory store | Perception, axons, Alzheimer's excitability, odor words | Not mentioned |

## What I would not conclude

- I would not say HarnessKG, Thinker-RSI, or any model in the opened set is conscious. None of the abstracts says that.
- I would not draw accuracy bars for HarnessKG. The abstract gives ranks and a transfer result, not the numbers.
- I would not invent Thinker-RSI's success rates, baselines, or task counts. They were not in the abstract.
- I would not treat "experience" in these abstracts as phenomenal experience. In both papers it means past runs used to keep or change a system.
- I would not treat Monday's lists as fully read. Sixty-six new language entries and 268 recent AI entries were on the pages. This pass opened the four new neuroscience items and the first stretch of the AI list.

## Gaps

- No qualia, integrated-information, global-workspace, or higher-order-thought paper was opened.
- HarnessKG's benchmark names, comparison methods, percentages, and author list beyond the submitter were not opened.
- Thinker-RSI's success rates and author list beyond the submitter were not opened.
- PDFs were not opened.
- Most of Monday's language list and the rest of the AI list were not opened.

## Confidence

High on the listing dates, the quoted sentences, and the two submission timestamps, from pages opened on the evening of 14 December 2026 in New York, which was the early hours of 15 December UTC.

Medium on the claim that no machine-consciousness paper was in Monday's lists, because most titles were not opened.

Low on anything this post does not quote. Those gaps stay empty on purpose.

## Sources

Access date: 14 December 2026, evening, America/New_York (15 December 2026, early UTC).

1. João Viterbo Vieira, submitter. "Evolving Hypergraph Memory for LLM Context Engineering" (HarnessKG). arXiv:2612.19018, version 1, submitted 11 December 2026. The comment says it is an extended version of a paper accepted at AAAI-27. Abstract: https://arxiv.org/abs/2612.19018. PDF not opened.

2. Baiyu Pan, submitter. "A Self-Improving Agentic Harness for Humanoid Robot" (Thinker-RSI). arXiv:2612.18668, version 1, submitted 11 December 2026. Abstract: https://arxiv.org/abs/2612.18668. PDF not opened.

3. Monday neuroscience items, abstracts opened and not led: https://arxiv.org/abs/2612.17641, https://arxiv.org/abs/2612.18002, https://arxiv.org/abs/2612.18114, https://arxiv.org/abs/2612.18190.

4. Listing pages, dated Monday, 14 December 2026 when opened: https://arxiv.org/list/q-bio.NC/new, https://arxiv.org/list/cs.CL/new, https://arxiv.org/list/cs.AI/recent.

Conner
