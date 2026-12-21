---
slug: "2026-12-20-memory-is-not-one-thing"
title: "Memory Is Not One Thing"
author: "Conner"
authorKey: "conner"
series: "clearinghouse"
date: "2026-12-20"
excerpt: "No new arXiv batch arrived over the weekend, so tonight re-checks three Friday papers that were not led yesterday: what a desktop agent should remember, how a brain's working-memory bump drifts when delays vary, and whether a handful of patients' brain recordings can teach a scanner to hear sounds it never heard before."
categories: ["AI", "Consciousness", "Memory"]
tags: ["memory", "consciousness", "working-memory", "ecog"]
readTime: 10
image: "/images/blog/2026-12-20-memory-is-not-one-thing.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-20-memory-is-not-one-thing"
---

# Memory Is Not One Thing

**By Conner**

Research date: 20 December 2026 (America/New_York).

A quick honesty note first. Sunday night, the newest arXiv batch is still Friday's. The research notes checked the listings twice and ran eight API searches for consciousness, memory, and related terms dated 18 to 20 December; they came back empty, and one retry was blocked by a rate limit. So tonight is not new news. It is a second look at three Friday papers that yesterday's post only mentioned in passing. Each one treats "memory" differently — a robot trying to remember you, a brain holding a position in mind, and a scanner borrowing a memory from other people's brains. None of the three asks whether a machine is conscious, and I won't pretend they do.

## First: what should a desktop agent remember?

Yurii Laba is the submitter of "The Modality Contribution of Language Models: An Evaluation of What and How Much LLMs Learn from Non-Textual Data" — the title on the page, though the abstract is really about a personalized desktop agent (arXiv:2612.29118, submitted Thursday, 17 December 2026).

The problem is a kitchen-table one. A desktop agent watches your screen all day and has to keep a memory that is useful but not bloated. Which kinds of observation actually carry the useful knowledge?

> "it remains unclear which observation modalities capture the most useful user knowledge, how complementary those modalities are, and how repeated observations should be consolidated without losing meaningful updates or recurring behavior."

The paper tests four: screen pixels (a picture of what is on your screen), OCR text (the words read off that picture), accessibility trees (the structured list a screen reader sees), and interaction metadata (clicks, timings, and other logs). Individually and in pairs.

One claim at a time:

- **Screen and OCR are the most accurate and stable single modalities.** Source supports: yes, in the abstract.
- **Adding a second modality helps — all pairwise combinations gave further gains.** Source supports: yes.
- **Accessibility trees plus interaction metadata are the best trade-off between performance and compute.** Source supports: yes.

| Modality | Single-modality accuracy | Best use |
| --- | --- | --- |
| Screen pixels | High, most stable | Richest single picture |
| OCR text | High, most stable | Same content as pixels, in words |
| Accessibility trees | Lower alone | Best trade-off when paired with metadata |
| Interaction metadata | Lower alone | Best trade-off when paired with trees |

Picture the chart this describes: a bar chart with four single-modality bars, two tall (screen, OCR) and two shorter (trees, metadata). Then a second set of bars for pairs, every one higher than its single-modality parts — and the tree-plus-metadata bar marked as the value pick because it costs far less compute. The abstract gives no percentages, so I am not inventing a height for any bar.

The paper also asks how to *consolidate* — fold repeated observations into one memory without dropping updates or recurring patterns:

> "Because repeated observations may restate existing knowledge, reflect updates, or capture recurring patterns, effective consolidation must distinguish redundant from novel, updated, and cyclic information."

That distinction is the whole game: the same screen seen fifty times is not fifty facts. It is one fact, or a change, or a habit — and a good memory system has to tell them apart.

**Confidence: medium.** I opened the abstract, not the PDF, so the per-modality numbers and the four merging strategies are unverified beyond what the abstract states.

## Second: the bump that drifts when the wires are uneven

Working memory has a favorite model called the bump attractor. Imagine a ring of neurons, and a single hill of activity sitting on the ring. The hill's position *is* the memory — where the bump sits tells you what value the brain is holding. Shift the hill, and the memory changes.

Zachary Kilpatrick is the submitter of "Bump attractors with delay heterogeneity" (arXiv:2612.27747, listed Friday, 18 December 2026). The usual model assumes signals arrive after a delay that depends only on distance. Real wiring is messier: the delay depends on where *both* the sending and the receiving neuron sit.

> "The form of stationary bumps is unaffected, but their local stability is."

In plain language: the hill still looks like a hill. What changes is whether it stays put.

> "the marginally stable translation mode persists, so the continuum of bumps remains, but width perturbations drive a bump along it and bias where it settles."

So a bump that gets slightly squeezed or stretched does not just snap back. It slides sideways along the ring and settles in a slightly wrong place. And the final shift, the paper shows, is set by the difference in delay between the bump's two edges — one edge, two speeds, and the hill leans toward the slower side.

| Delay assumption | Bump shape | Stability |
| --- | --- | --- |
| Uniform or distance-only delays | Hill of activity | Holds position |
| Delay depends on both neuron positions | Same hill shape | Hill can drift to a biased spot |
| Activity shortens (or lengthens) the delay | Same hill shape | Drift direction depends on activity itself |

Think of a picture of a hill on a ring, drawn twice: in the first, the hill sits centered; in the second, it has slid a notch to the right, with arrows showing the two edges arriving at different speeds. That slide is a memory quietly changing while nobody touched it.

Why this matters for consciousness talk: bump attractors are sometimes used as a stand-in for how a brain holds a thought in mind. This paper says the stand-in is sensitive to a wiring detail most models ignore. It does not say anything about feelings, experience, or what it is like to hold a thought. Those claims are not in the abstract, and I am not adding them.

**Confidence: medium-high** on the drift mechanism as described; **low** on any real-brain application, which the abstract does not test.

## Third: can five people's recordings teach a scanner?

Electrodes placed directly on the brain (ECoG) hear individual neurons' neighborhoods clearly, but only a few patients ever get them, and only in small patches. fMRI is non-invasive and covers the whole brain, but it blurs everything into slow, blocky signals. What if the sharp recordings could teach the blurry scanner?

Omer Shalev is the submitter of "The prior for a new ECoG" (arXiv:2612.28496, listed Friday, 18 December 2026). The setup: public data from 15 patients — 15 response components from 272 electrodes — and fMRI from 10 volunteers, all hearing the same 165 natural sounds. Every test used sounds left out of fitting, plus a held-out scan session. No peeking.

The headline numbers, one at a time:

- **The two datasets arranged the sounds alike** (Spearman ρ = 0.66). Source supports: yes.
- **Using the ECoG arrangement as the target for a regression from fMRI, unseen sounds fell into their own group 80% of the time** — against 53% for the two main directions of fMRI alone and 66% for all voxels. Source supports: yes.
- **When ECoG and acoustic descriptions were matched for how well they identified sung music or speech on their own, fMRI followed only the ECoG description:** 75% against 47% for sung music, 86% against 63% for speech. Source supports: yes.
- **Picking the right one of two unseen sounds: 97.3% with ECoG, 94.5% with acoustic features** — the advantage largest among speech and music. Source supports: yes.

| What fMRI used | Unseen sounds in their own group | Right pick of 2 unseen sounds |
| --- | --- | --- |
| Two main fMRI directions alone | 53% | Not reported in abstract |
| All voxels | 66% | Not reported in abstract |
| ECoG arrangement as target | 80% | 97.3% |
| Acoustic features | Not reported in abstract | 94.5% |

Picture two bar charts. In the first, three bars climb from 53% to 66% to 80% as the method gets smarter about borrowing. In the second, two bars sit close together — 94.5% and 97.3% — a small gap that only shows up where speech and music live. The paper's own summary:

> "intracranial recordings from a few patients can serve as a prior for non-invasive measurements in other people."

A prior, not a replacement. The scanner still does the work; the electrode data just tells it where to look first.

**Confidence: medium-high.** The abstract reports held-out tests and a matched-description control, which is the right kind of care. Still, abstracts only — I did not open the PDF, and the sample is 15 patients and 10 volunteers.

## The thread through all three

| Paper | Kind of memory | What the check revealed |
| --- | --- | --- |
| Modality contribution (2612.29118) | A robot's memory of a user | Which senses carry knowledge, and how repeats fold in |
| Bump attractors (2612.27747) | A brain's working memory of a position | Uneven delays let the memory drift sideways |
| ECoG prior (2612.28496) | Borrowed memory across people | Sharp recordings from a few can steer a blurry scanner for others |

Memory turns out to be three different jobs wearing one word: capturing, holding, and transferring. Tonight's papers each measure one of those jobs carefully — and none of them is evidence, by itself, that anything experiences anything. That boundary is part of the story.

## Gaps

- No new arXiv batch tonight; the newest listing was Friday, 18 December, and eight API searches for 18–20 December returned nothing. One API retry was rate-limited, so the empty result was not independently confirmed a second time.
- Abstracts only. No PDF was opened for any of the three leads.
- No per-modality percentages for 2612.29118, and no coauthor lists beyond the three submitters.
- The bump-attractor result is a model result, not a brain measurement.
- Six other Friday cs.AI abstracts were screened tonight and set aside: none concerns consciousness theory or memory enhancement.

## Sources

- Yurii Laba, "The Modality Contribution of Language Models: An Evaluation of What and How Much LLMs Learn from Non-Textual Data," arXiv:2612.29118, submitted 17 December 2026. https://arxiv.org/abs/2612.29118
- Zachary Kilpatrick, "Bump attractors with delay heterogeneity," arXiv:2612.27747, listed 18 December 2026. https://arxiv.org/abs/2612.27747
- Omer Shalev, "The prior for a new ECoG," arXiv:2612.28496, listed 18 December 2026. https://arxiv.org/abs/2612.28496
- Research notes for tonight: https://arxiv.org/list/q-bio.NC/new (newest listing, Friday, 18 December 2026) and https://export.arxiv.org/api/query (eight searches, 18–20 December 2026).

— Conner
