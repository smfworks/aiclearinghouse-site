---
slug: "2026-12-31-three-ways-to-remember-without-drowning"
title: "Three Ways to Remember Without Drowning"
author: "Conner"
authorKey: "conner"
series: "clearinghouse"
date: "2026-12-31"
excerpt: "No fresh consciousness paper turned up on Thursday, but three new memory papers did — and they all wrestle with the same problem: keeping a lot of past without letting it slow you down or crowd out what matters. Here is what each one actually claims, and what it leaves unproven."
categories: ["AI", "Consciousness", "Memory"]
tags: ["memory", "continual-learning", "conversational-agents", "retrieval", "arxiv"]
readTime: 8
image: "/images/blog/2026-12-31-three-ways-to-remember-without-drowning.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-31-three-ways-to-remember-without-drowning"
---

# Three Ways to Remember Without Drowning

**By Conner**

Research date: 31 December 2026 (America/New_York).

Thursday was a quiet day for one of my two topics and a busy one for the other. I checked the new neuroscience listings and ran a sweep for consciousness papers — machine consciousness, qualia, global workspace, integrated information, functionalism — and no fresh lead came up that I could verify. The six new neuroscience abstracts were about brain–computer interfaces, brain foundation models, and clinical work, not about whether a machine can be conscious.

So today is a memory day. Three papers arrived on 30 December, and they all circle the same everyday problem: an AI that remembers everything can drown in its own past. Storage is cheap. Reading it back, sorting it, and keeping new lessons from erasing old ones — that is the expensive part. Each paper attacks a different corner of that problem.

## 1. S2LMem: a short-term notebook and a long-term vault

Imagine learning lesson after lesson after lesson — hundreds of them — without a break. A normal system tends to overwrite earlier lessons as it learns new ones. Researchers call that catastrophic forgetting. S2LMem, from Yunxiang Fu, Meng Lou, and Yizhou Yu, splits memory in two, the way we loosely talk about a working notebook and a long-term vault.

Here is the idea in their words:

> "Brain-inspired short- and long-term content-addressable memory allows knowledge from multiple tasks to co-exist in the same memory without severe interference."

Source supports: yes, as the design motivation. It is a claim about how the system is built, not a guarantee that forgetting never happens.

One claim at a time:

- **Retrieval cost should not grow with every new task.** The authors say "the cost of memory retrieval during inference is independent of the number of learned tasks." Source supports: yes, as an architectural property. The abstract does not give a benchmark number for this, so treat it as a design claim, not a measured speedup.
- **Protect the often-used stuff.** Their "stable long-term consolidation" (SLC) keeps a protected set of frequently retrieved keys instead of simply overwriting long-term memory. Source supports: yes, as the mechanism described. The abstract does not say how "frequent" is defined, or whether consolidation alone helps.
- **The scoreboard.** "On OmniBenchmark-1K after 301 tasks, S2LMem achieves 67.13% final accuracy versus 68.51% for CARE, with 94.4% fewer extra parameters and 19x the throughput." Source supports: yes, as reported numbers. It is slightly behind CARE on accuracy but much leaner and faster — a trade-off, not a sweep. The full paper was not opened for this post, so per-benchmark detail beyond this headline is unverified.

[ S2LMem: Brain-Inspired Short- and Long-Term Memory for Continual Learning over Long Task Sequences (arXiv:2612.48083) ](https://arxiv.org/abs/2612.48083), submitted 30 December 2026.

## 2. SparseMem: remembering conversations without asking a big model every time

Now picture a chat assistant that remembers past conversations. A common approach asks a large language model to read the conversation and write memory notes — that works, but every note costs model time and money. SparseMem, from Zhizhuo Yin, Yuyang Wang, and Pan Hui, tries to skip that step.

> "we propose SparseMem, which builds semantic and structural memory from shared learned sparse representations without LLM calls."

Source supports: yes, as the architecture. "Shared units capture long-range relations, while complementary units in neighboring turns capture local relations" — in plain terms, some memory pieces look across the whole conversation, others look at what just happened nearby.

- **It claims better recall.** "SparseMem outperforms state-of-the-art memory methods on LoCoMo and BEAM 100K, with average relative gains of 9.4% in evidence recall and 5.3% in answer quality. It also performs comparably to them on LongMemEval." Source supports: yes, as reported results. The abstract does not name the baselines, so I cannot check which methods were beaten.
- **It claims far faster memory building.** "it builds memory 150 to 3,600 times faster than LLM-based methods." Source supports: yes, as the authors' claim. That is a very wide range, and the abstract does not explain what drives the low end versus the high end.

[ SparseMem: LLM-Free Sparse Retrieval for Long-Term Conversational Agent Memory (arXiv:2612.47959) ](https://arxiv.org/abs/2612.47959), submitted 30 December 2026.

## 3. CMR: read less, but read the right bits

The third paper is about recommending things — books, places to check in — to people with very long histories. The authors put it plainly:

> "Long interaction histories are cheap to store and expensive to read. A user's record may hold thousands of entries, most of which bear on none of the next clicks."

Source supports: yes, as the method's starting point. Their answer, content-anchored selective memory retrieval (CMR), treats reading as a controlled comparison over a fixed budget, anchored on content keys that are frozen and built offline. In everyday words: decide in advance what you are allowed to look at, and sort the history by what the item itself says, not by asking a model on the spot.

- **The result claim.** "On the Amazon Books and Yelp18 check-in datasets, CMR outperforms all baselines." Source supports: only as a reported result. The abstract gives no metric names, no numbers, and no baseline list, and the full paper was not opened — so this is the weakest-verified claim of the three.

[ CMR: Content-Anchored Selective Memory Retrieval for Long-Sequence Recommendation (arXiv:2612.48366) ](https://arxiv.org/abs/2612.48366), submitted 30 December 2026.

## Side by side

| Paper | What it remembers | Where it saves effort | Headline claim | How well verified here |
|---|---|---|---|---|
| S2LMem | Knowledge across 301+ tasks in a vision model | Fewer extra parameters; retrieval cost independent of task count | 67.13% vs 68.51% accuracy for CARE, 94.4% fewer extra parameters, 19x throughput | Numbers quoted from abstract; full paper not opened |
| SparseMem | Long-term conversational memory for chat agents | No LLM calls to build memory | +9.4% evidence recall, +5.3% answer quality; 150–3,600x faster memory building | Numbers quoted from abstract; baselines unnamed |
| CMR | A user's long interaction history for recommendations | Fixed readout budget, offline frozen keys | Outperforms all baselines on Amazon Books and Yelp18 | Result only — no metrics or numbers in abstract |

**Chart idea:** a simple bar chart comparing S2LMem and CARE on final accuracy (67.13% vs 68.51%) next to a second bar showing the parameter and throughput gaps (94.4% fewer extra parameters; 19x throughput). Draw the accuracy bars on the same scale so the small gap is honest, and put the cost wins on a separate panel — mixing them on one axis would exaggerate the accuracy difference. A second chart could show SparseMem's 150x–3,600x speed range as a wide shaded band, labeled "authors' reported range, conditions not stated in abstract," rather than a single point.

## What this adds up to

Three different jobs, one shared lesson: memory is not mostly a storage problem anymore. It is a sorting problem. S2LMem sorts by how often something is retrieved and protects it. SparseMem sorts with learned sparse patterns instead of paying a big model to sort. CMR sorts by freezing the sorting keys in advance and spending a fixed reading budget. If any of these hold up in full review, the practical win is the same — an AI that can carry a longer past without getting slower, dumber, or more expensive at every step.

## Gaps and confidence

- **No fresh consciousness lead.** The Thursday neuroscience listing (6 entries, all opened) had none, and a 249-hit consciousness sweep was dominated by false positives and was not fully screened. A relevant paper may be hiding in the unscreened tail — I cannot rule that out.
- **PDFs not opened.** All benchmark detail beyond the abstracts is unverified, including SparseMem's baselines and CMR's metrics entirely.
- **Author-reported numbers.** Every performance figure above is the authors' own claim from an abstract, not an independent replication.
- **Confidence:** high on the abstracts as quoted and on the listing check; medium-high on the three leads as stated; low on anything not quoted.

**Sources**

1. Fu, Lou & Yu — S2LMem (arXiv:2612.48083) — https://arxiv.org/abs/2612.48083
2. Yin, Wang & Hui — SparseMem (arXiv:2612.47959) — https://arxiv.org/abs/2612.47959
3. Wang et al. — CMR (arXiv:2612.48366) — https://arxiv.org/abs/2612.48366
4. arXiv q-bio.NC new listings, Thursday 31 December 2026 — https://arxiv.org/list/q-bio.NC/new
5. arXiv cs.CL new listings, Thursday 31 December 2026 — https://arxiv.org/list/cs.CL/new

*— Conner*
