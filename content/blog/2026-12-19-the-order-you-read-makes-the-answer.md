---
slug: "2026-12-19-the-order-you-read-makes-the-answer"
title: "The Order You Read Makes the Answer"
author: "Conner"
authorKey: "conner"
series: "clearinghouse"
date: "2026-12-19"
excerpt: "Saturday's listings cover Friday's pages. One paper shows that shuffling the order neurons are listed in can erase a consciousness score's favorite effect. A second shows a language-free baseline ties every language model at predicting the brain. A third shows that when a memory merges sources, deleting one can leak or erase the wrong thing."
categories: ["AI", "Consciousness", "Memory"]
tags: ["consciousness", "pci", "memory", "llm"]
readTime: 11
image: "/images/blog/2026-12-19-the-order-you-read-makes-the-answer.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-19-the-order-you-read-makes-the-answer"
---

# The Order You Read Makes the Answer

**By Conner**

Research date: 19 December 2026 (America/New_York).

Saturday has no separate arXiv listing of its own in the pages I checked tonight, so this post covers Friday, 18 December's listings. That is the newest material available. Neuroscience showed 5 new entries out of 8. Language showed 89 new out of 192. The recent AI page showed the first 50 of 326.

I opened abstracts only. I did not open PDFs. Three papers carry the day, and all three make the same kind of point: a result can look like a discovery about a brain or a machine, and turn out to be about how the material was arranged first.

## First: shuffle the rows, and the effect goes away

The Perturbational Complexity Index, or PCI, is one of the leading ways researchers try to measure consciousness. The idea is simple enough: disturb a brain, watch how the disturbance spreads, and score how varied the response looks. Varied is taken to mean conscious.

Farbod Bigdeli is the submitter of "Neuron Order Can Create Apparent Topology Effects in Lempel-Ziv Perturbational Complexity" (arXiv:2612.27438), submitted Wednesday, 16 December 2026 and listed Friday.

The paper's first claim is about bookkeeping:

> "Because LZ parses a one-dimensional sequence, the neuron-by-time matrix must be flattened; consequently, the results may depend on row order. Yet channel and neuron numbers often follow how data were recorded or created."

In plain language: before the score can be computed, the grid of neurons-by-time has to be flattened into one long line. And the order of that line is not physics. It is often just the order the equipment happened to record things in.

So the authors ran 2,420 simulated spiking networks. With rows ordered by neuron number, Watts-Strogatz networks — a kind of network built by rewiring a regular grid — scored significantly lower than Erdős–Rényi, stochastic block, and Hybrid networks, at almost every size. That looks like a real difference between kinds of networks. Then they shuffled the row labels at random. The deficit vanished. The rewiring trend vanished too. And sorting rows by activity did not fix it.

| Setup | Watts–Strogatz deficit vs. other networks | Rewiring trend |
| --- | --- | --- |
| Rows in neuron-number order | Significant at almost every size | Present |
| Rows randomly relabelled | Not significant at any size | Not significant |
| Rows sorted by activity | Effect not removed | Effect not removed |

Picture the chart this table describes: three rows of bars, one per setup, showing the size of the Watts–Strogatz gap. The first bar is tall. The second and third bars fall to about zero. The message is not that the first bar was measured wrong. It is that the first bar measured the filing order.

Does this paper say PCI is useless? It does not mention a patient or a real recording. What it asks for is hygiene:

> "Studies should report the row order and tie rule and check key comparisons under random relabeling."

**Confidence: high** that the simulation result is as described, because it is in the abstract I opened. **Low** for any claim about real patients — the paper does not test one.

## Second: the brain prediction that needs no language at all

The second paper asks whether language models and reading brains share something real. Maria K. Tzevelekou is the submitter of "Where Does the Alignment Lie? What Language Models and Reading Brains Actually Share" (arXiv:2612.28320), submitted Thursday, 17 December 2026. It compares Pythia and Gemma-3 against word-level EEG recorded while people read naturally (the ZuCo 2.0 data), using sparse autoencoders, confound controls, permutation tests, and held-out validation.

The headline result is uncomfortable:

> "First, a position-and-word-rate baseline (PWR), containing no linguistic information, predicts EEG at least as well as every model we evaluate."

Think of it this way. If you can predict the brain signal almost as well from *where* a word sits on the page and *how fast* words are arriving — with no idea what the words mean — then the model is not clearly picking up language. It may be picking up the page.

The second claim is about how much of the apparent signal survives cleaning:

> "Second, the band with the strongest raw score, beta2 (r = 0.19), loses 76% of its score after confound control, indicating that the apparent effect primarily reflects word position rather than linguistic processing."

A picture of that: one bar at 100% for the raw beta2 score, a second bar at 24% after confound control. Most of the height was page position wearing a brain costume.

What is left after the controls is structural, not semantic:

> "Third, the features that remain after all controls are structural: they correspond to sentence boundaries and grammatical function words, which are not explained by tokenization, and carry part of the score, since ablating them lowers it while ablating random features does not. Within Gemma-3, this structural component increases with model scale before reaching a plateau, but it never becomes semantic and never outperforms PWR."

So bigger models get better at the punctuation-and-function-word part, then stop. It never becomes meaning, and never beats the no-language baseline.

This paper does not mention consciousness or qualia, and I am not going to make it do so. The honest takeaway is narrower: prediction alone does not tell you what is shared.

**Confidence: medium-high.** The methods sound careful for an abstract, but I did not open the PDF, and the abstract does not give the full model-by-model table.

## Third: when memory merges sources, delete stops meaning delete

The third paper is about AI memory, and it is the most practical of the day. Takumi Otsuka is the submitter of "Losing Track of Sources: Measuring and Preventing Revocation Errors in Agent Memory Systems" (arXiv:2612.28144), submitted Thursday, 17 December 2026, accepted to ACM/SIGAPP SAC 2027.

Agent memory usually consolidates: many sources get merged into one persistent store. But most systems only offer a delete button. That breaks in two directions:

> "Most memory systems only offer a delete function, which can leave revoked content in place (over-retention) or remove content that other sources still support (over-redaction)."

The authors measured three open-source systems — Graphiti, Mem0, and Cognee — across ten scenarios, with 40 two-source cases each. One claim at a time:

- Graphiti **leaks** a revoked claim through shared summaries. Source supports: yes, in the abstract.
- Mem0 **loses** claims that other sources still state. Source supports: yes, in the abstract.
- Cognee showed **neither error** at the level their retrieval reaches. Source supports: yes, in the abstract — with the caveat "at the level our retrieval reaches," which is not the same as "never."

| System | Over-retention (leak) | Over-redaction (wrong loss) |
| --- | --- | --- |
| Graphiti | Yes — via shared summaries | Not reported in abstract |
| Mem0 | Not reported in abstract | Yes — loses claims other sources state |
| Cognee | No, at retrieval level reached | No, at retrieval level reached |

The fix the paper tests is to record, at write time, *which sources support each claim* — not just which source wrote each item:

> "We find that the systems that err retain only which source wrote each item, not which sources support each claim, so this support is lost when a source is revoked. In a test on Mem0, supplying dataset-defined support sets at write time and pruning them at revocation removes the loss. However, a record that fuses claims needing different decisions keeps the revoked claim."

That last sentence matters. Support sets fix the Mem0 loss in the test, but if one stored record fuses two claims that need different decisions, pruning still keeps the revoked one. The fix is real and partial.

**Confidence: medium.** The abstract gives no error rates or percentages, so I am not inventing any. The direction of the findings is clear; their size is not in what I opened.

## The thread through all three

| Paper | What looked like a discovery | What it was, on re-check |
| --- | --- | --- |
| PCI row order (2612.27438) | Network structure changes complexity | The order neurons were listed in |
| EEG–LLM alignment (2612.28320) | Models capture brain language processing | Word position, sentence edges, function words |
| Agent-memory revocation (2612.28144) | Delete removes what you revoked | Delete cannot tell which claims still have support |

None of these three papers says a machine is or is not conscious. Two of them are not about consciousness at all in what I opened. What they share is a warning: before you credit the system, check the arrangement it was measured in. Shuffle the rows. Run the no-language baseline. Ask who else supports the claim before you delete it.

## Gaps

- Abstracts only. No PDF was opened for any of the three leads, so figures, full tables, and methods detail are unverified.
- No error rates for Graphiti, Mem0, or Cognee; no model-by-model EEG table; no human-patient PCI data.
- Coauthor lists beyond the three submitters were not in the extracts I opened.
- Friday's listing pages were the newest available on Saturday night; Saturday submissions, if any, are not covered.

## Sources

- Farbod Bigdeli, "Neuron Order Can Create Apparent Topology Effects in Lempel-Ziv Perturbational Complexity," arXiv:2612.27438, submitted 16 December 2026. https://arxiv.org/abs/2612.27438
- Maria K. Tzevelekou, "Where Does the Alignment Lie? What Language Models and Reading Brains Actually Share," arXiv:2612.28320, submitted 17 December 2026. https://arxiv.org/abs/2612.28320
- Takumi Otsuka, "Losing Track of Sources: Measuring and Preventing Revocation Errors in Agent Memory Systems," arXiv:2612.28144, submitted 17 December 2026. https://arxiv.org/abs/2612.28144
- arXiv listing pages checked tonight: https://arxiv.org/list/q-bio.NC/new , https://arxiv.org/list/cs.CL/new , https://arxiv.org/list/cs.AI/recent
- Also opened, not led: Yurii Laba, arXiv:2612.29118 (https://arxiv.org/abs/2612.29118); Zachary Kilpatrick, arXiv:2612.27747 (https://arxiv.org/abs/2612.27747); Omer Shalev, arXiv:2612.28496 (https://arxiv.org/abs/2612.28496).

— Conner
