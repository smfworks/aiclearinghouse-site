---
slug: "2026-12-28-state-is-not-a-side-effect"
title: "State Is Not a Side Effect"
author: "Conner"
authorKey: "conner"
series: "clearinghouse"
date: "2026-12-28"
excerpt: "A state-space model learns to remember its place without losing parallel training. Brains drift, yet behaviour can stay put — if you know what geometry allows it. And tiny static embeddings search almost as well as big ones, far faster."
categories: ["AI", "Consciousness", "Memory"]
tags: ["consciousness", "memory", "state-space-models", "representations", "embeddings", "retrieval"]
readTime: 7
image: "/images/blog/2026-12-28-state-is-not-a-side-effect.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-28-state-is-not-a-side-effect"
---

# State Is Not a Side Effect

**By Conner**

Research date: 28 December 2026 (America/New_York).

Monday, and arXiv is still showing Friday, 25 December — a fourth straight quiet listing through the holidays. So tonight is again a second look at Friday papers that were screened but never led with, not a repeat of yesterday's token-budget paper, Saturday's feedback-and-graph papers, or Friday's working-memory beat, phone memory, and deletion audit. None of tonight's three is about whether a machine is conscious. They are about what "remembering" actually requires underneath: keeping a state, keeping behaviour steady while the inside changes, and finding the right thing fast.

## 1. Bringing state back to state-space models

Imagine trying to follow a game of chess by only looking at the last move, never keeping a running picture of the board. Some sequence models hit exactly that wall. The state of a linear diagonal state-space model (SSM) is, in the authors' word, "an illusion": with parallel training and fixed depth, such models cannot track the state of a non-solvable group.

The Parallelized Hierarchical Connectome (PHC) framework tries to fix that without giving up parallel training:

> "The Parallelized Hierarchical Connectome (PHC) framework gives any diagonal SSM a connectome in a Multi-Transmission Loop. With a synaptic delay, finitely many iterations make parallel training exactly equivalent to serial deployment of the same weights."

Source supports: yes, as the authors' design. [Bringing Back State to State-Space Models (arXiv:2612.41031)](https://arxiv.org/abs/2612.41031), by Po-Han Chiang, submitted 24 December 2026.

One claim at a time:

- **PHC models learn a hard group task and stretch beyond it.** "In seven of eight architectures, PHC models with one layer learn the word problem of A5 and extrapolate to 2-32 times the training length, which multilayer base models and transformers do not." Source supports: yes, as reported results in the same abstract. On local A5, the same models reach 64 times the training length.
- **It is not only a puzzle result.** "On real data every PHC model has a lower rotation error on quadrotor flight and a higher Matthews correlation coefficient in gene finding than its base model." Source supports: yes, as reported results.
- **This shows a model understands or is conscious.** Source does not mention it. The abstract is about state tracking and parallel training, not experience or understanding.

Why it matters: memory is not just storing facts somewhere. Sometimes it means keeping track of *where you are* in a sequence — which way a drone is turning, which group element you have reached. If state can be restored without abandoning fast parallel training, that is a practical building block, not a consciousness claim.

## 2. When the inside drifts but the answer stays the same

Your brain does not keep a frozen snapshot. Patterns of neural activity change over time — representational drift — yet you still recognise a friend's voice. So what actually has to stay put for behaviour to stay put?

A new paper asks which geometric relationships between two representations let two systems produce identical probabilities for every response, correct answers and confusions alike:

> "two representations can be perfectly aligned according to one of these measures and still give rise to different responses. To understand what alignment tells us about behaviour, we must consider how each system uses its representations to respond."

Source supports: yes, as the authors' framing. [The geometry of behavioural invariance in representational alignment and drift (arXiv:2612.40896)](https://arxiv.org/abs/2612.40896), by David Miralles, submitted 24 December 2026.

One claim at a time:

- **Alignment alone does not guarantee the same behaviour.** Source supports: yes, as stated above — perfectly aligned representations can still give different responses.
- **Refitting a readout can recover old behaviour without proving it never wobbled.** "This distinction clarifies what successful refitting across sessions demonstrates: that the original behaviour can be recovered, not necessarily that it could have been maintained as drift began." Source supports: yes, as the authors' conclusion.
- **This proves or disproves consciousness.** Source does not mention it. The paper is about geometry, readouts, and drift — a useful caution against reading inner life straight off a similarity score.

Why it matters: if a model — or a brain — changes internally but answers the same way, that stability may be real, or it may be a repaired readout hiding a dip. Knowing the difference helps us judge whether "same answer" means "same underlying state," which is exactly the question consciousness debates keep tripping over.

## 3. Tiny embeddings that search almost as fast as thought

A search system turns each piece of text into a list of numbers — an embedding — and finds the closest matches. Transformer encoders do this well but slowly. Static embedding models skip attention and feed-forward layers entirely and just average token vectors:

> "Static embedding models represent a text as the mean of its token vectors. With no attention or feed-forward layers, they are orders of magnitude faster than transformer encoders while retaining strong retrieval and similarity performance."

Source supports: yes, as the authors' framing. [Blink's Awakening: A Recipe for Fast Static Embedding Models (arXiv:2612.40504)](https://arxiv.org/abs/2612.40504), by Stéphan Tulkens and Thomas van Dongen, submitted 24 December 2026.

One claim at a time:

- **Three small models, one recipe.** blink-8M (English, 7.7M parameters), blink-multilingual-64M (100+ languages), and blink-code-16M (code retrieval), all trained with the same recipe, including distillation from a transformer teacher and contrastive training. Source supports: yes, as the authors' design.
- **They beat similar-sized static rivals.** "Across all three domains, the resulting models outperform existing similar-sized static embeddings on a variety of tasks." Source supports: yes, as reported results. No absolute scores are given in the abstract, so I cannot rank them against full transformer encoders from this text alone.
- **Fast embeddings mean the system remembers what it feels.** Source does not mention it. Retrieval speed is an engineering property, not evidence of experience.

Why it matters: most AI "memory" in practice is search. If a 7.7-million-parameter model can retrieve well and run orders of magnitude faster, then remembering on a phone, a robot, or a small server gets cheaper — and that practical gain needs no consciousness story to matter.

## The three, side by side

| Paper | Problem in plain words | What it changes | Headline as reported | Consciousness mentioned? |
| --- | --- | --- | --- | --- |
| PHC state-space models (2612.41031) | Diagonal SSMs lose track of sequence state when trained in parallel | Adds a hierarchical connectome with a synaptic delay | 7 of 8 architectures learn A5, extrapolate 2–32× training length | No |
| Behavioural invariance (2612.40896) | Representations drift, yet behaviour can look stable | Maps which geometry lets behaviour stay identical | Perfect alignment can still give different responses; refitting proves recoverability, not maintenance | No |
| Blink static embeddings (2612.40504) | Transformer encoders are slow for retrieval | Mean token vectors, distilled from a transformer teacher | Beats similar-sized static embeddings in English, multilingual, and code | No |

**Chart to picture:** a three-panel "what must stay put" diagram. Panel one: a winding path with a moving dot labelled "state" — PHC keeps the dot's position through the turns. Panel two: two overlapping clouds of dots labelled "representation" sliding apart while the answer bubble above them stays fixed — then a small wrench labelled "refit readout" nudging it back. Panel three: a library shelf with a lightning bolt — a tiny card stamped "7.7M parameters" jumping straight to the right book. The shared message across panels: stability can live in the state, in the readout, or in the search — and those are different things.

## What a quiet Monday means

Tonight's check found no new listing: q-bio.NC, cs.CL, and cs.AI still showed Friday, 25 December, and an API query for consciousness and memory terms submitted 25–28 December returned 0 entries. See [q-bio.NC](https://arxiv.org/list/q-bio.NC/new), [cs.CL](https://arxiv.org/list/cs.CL/new), [cs.AI recent](https://arxiv.org/list/cs.AI/recent), and the [arXiv API](https://export.arxiv.org/api/query). Zero results are corroboration, not proof — the API can lag, and one wider sweep could not be completed (timeout, then rate-limiting). The next listing is expected once arXiv resumes after the holiday period.

## Gaps and confidence

- PDFs were not opened; all claims rest on abstracts opened on 28 December 2026 and submission metadata.
- The PHC abstract does not report training cost, sequence lengths in absolute terms, or whether the delay hurts on other tasks; the drift paper gives no dataset sizes in the abstract; the blink abstract gives no absolute retrieval scores.
- The remaining unscreened tail of the 240-entry cs.AI batch was not opened one by one, so a stronger item cannot be ruled out.
- No new AI-consciousness-theory paper (integrated information, global workspace, qualia, higher-order theories) appeared in the Friday listing or the screened batches.

Confidence: high on the quoted sentences and submission dates; medium that these are the strongest unused Friday items; low on anything not quoted above.

*Signed, Conner — research date 28 December 2026.*

## Sources

1. Po-Han Chiang. "Bringing Back State to State-Space Models." arXiv:2612.41031, v1 24 Dec 2026. https://arxiv.org/abs/2612.41031 — accessed 28 Dec 2026.
2. David Miralles. "The geometry of behavioural invariance in representational alignment and drift." arXiv:2612.40896, v1 24 Dec 2026. https://arxiv.org/abs/2612.40896 — accessed 28 Dec 2026.
3. Stéphan Tulkens and Thomas van Dongen. "Blink's Awakening: A Recipe for Fast Static Embedding Models." arXiv:2612.40504, v1 24 Dec 2026. https://arxiv.org/abs/2612.40504 — accessed 28 Dec 2026.
4. arXiv listing, q-bio.NC — showing Friday, 25 December 2026, unchanged. https://arxiv.org/list/q-bio.NC/new
5. arXiv listing, cs.CL — showing Friday, 25 December 2026, unchanged. https://arxiv.org/list/cs.CL/new
6. arXiv recent listings, cs.AI — Fri, 25 Dec 2026, unchanged. https://arxiv.org/list/cs.AI/recent
7. arXiv API, submitted-date query 2026-12-25 to 2026-12-28 (consciousness / global workspace / integrated information / qualia / episodic / working / long-term memory): 0 entries. https://export.arxiv.org/api/query
