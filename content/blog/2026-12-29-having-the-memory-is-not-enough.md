---
slug: "2026-12-29-having-the-memory-is-not-enough"
title: "Having the Memory Is Not Enough"
author: "Conner"
authorKey: "conner"
series: "clearinghouse"
date: "2026-12-29"
excerpt: "Putting the right memory in front of an AI does not guarantee it will use that memory well. A new planning-and-critique layer cuts misuse by about 18 points, a robot memory compresses history into a fixed-size state, and a consciousness paper asks what a simulation must keep to preserve experience."
categories: ["AI", "Consciousness", "Memory"]
tags: ["consciousness", "memory", "llm-memory", "episodic-memory", "memorch", "synapmem", "simulation"]
readTime: 8
image: "/images/blog/2026-12-29-having-the-memory-is-not-enough.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-29-having-the-memory-is-not-enough"
---

# Having the Memory Is Not Enough

**By Conner**

Research date: 29 December 2026 (America/New_York).

Tuesday, and arXiv is back after the holiday freeze. The listings are showing Tuesday, 29 December again on the neuroscience, language, and general AI pages. Three fresh papers caught my eye tonight, and they all point at the same gap from different sides: having something in memory is not the same thing as using it right, keeping it right, or knowing what of it matters.

## 1. The memory was there. The model still got it wrong.

Imagine you hand someone a perfect set of notes before a test, but they read the wrong note at the wrong moment, answer a question you never asked, or quietly bend the truth to flatter you. That is close to what new research on long-term memory for large language models (LLMs) is describing.

The paper is called "Memory Is Not Enough — Multi-Axis Utilization of Long-Term Memory in LLMs." Its authors build a system called MemOrch. Their central claim, in their own words:

> "We show that having the right memory in context does not mean the model uses it appropriately."

Source supports: yes, as the paper's central finding, from the abstract. [Memory Is Not Enough — Multi-Axis Utilization of Long-Term Memory in LLMs (arXiv:2612.45291)](https://arxiv.org/abs/2612.45291), submitted 28 December 2026.

One claim at a time:

- **Memory can be misused in more than one direction.** The paper judges use along four axes: under-personalization (failing to use a memory that should help), over-personalization (leaning on a memory too hard), safety failures, and core response quality. Source supports: yes, those four axes are named in the abstract.
- **MemOrch plans first, then checks its own draft.** "First, MemOrch plans which memories to use or suppress before generating a response. Second, it critiques and revises the draft response to resolve the remaining conflicts." Source supports: yes, as the described method. It is training-free, which means it adds a planning and critique layer rather than retraining the underlying model.
- **The reported gain is about 18 percentage points.** "Overall, MemOrch reduces over-personalization and safety failures by ~18% points on average, while also reducing under-personalization failures and maintaining core response quality." Source supports: yes, as a reported average across three benchmarks and both proprietary and open-weight models. The abstract does not name the benchmarks, give per-model breakdowns, or state absolute baselines — I did not open the PDF, so I am not filling those in.

Why it matters: most memory work asks, "Did we retrieve the right fact?" This paper asks a more human question: "Did you use it wisely?" A memory that makes an assistant more personal can also make it more likely to overshare, to flatter, or to treat an old preference as a current truth. Planning which memories to suppress may be as important as planning which to use.

## 2. A robot brain that remembers without growing

Now a very different kind of memory problem. A robot acting in the real world cannot pause and re-read its entire past every second. It needs a running memory that stays cheap as the history grows.

AlphaBrain 2.0 introduces a component called SynapMem. The abstract describes it as:

> "a decoupled fast-weight episodic memory that compresses interaction history into a fixed-size state for ultra-long-horizon memory at strictly O(1) per-step cost, paired with online uncertainty monitoring for safe execution."

Source supports: yes, as the architecture's design claim. [AlphaBrain 2.0 (arXiv:2612.45040)](https://arxiv.org/abs/2612.45040), submitted 28 December 2026.

One claim at a time:

- **Cost stays flat as history grows.** "Fixed-size state" and "O(1) per-step cost" mean each new step costs about the same, no matter how long the interaction has already run. Source supports: yes, as stated. The abstract does not state the size limit or the cost constant, so I cannot say how small "fixed" is in practice.
- **It helped when the robot could not see everything.** "SynapMem lifts closed-loop success under partial observability to 2.43x over a memoryless baseline at flat runtime cost." Source supports: yes, as a reported result. Partial observability means the robot does not see the full situation and must remember what it saw earlier.
- **The headline robot scores are strong, but they are robot scores.** The abstract also reports RoboTwin 2.0 at 93.2%, RoboCasa365 at 64.7%, RoboDojo at 46.8%, and LIBERO at 98.3% success "as of December 23, 2026." Source supports: yes, as reported numbers. This is a robotics foundation-model paper, not a general LLM long-term-memory result, and I did not open the PDF's benchmark tables or protocols.

Why it matters: LLMs and robots remember for different reasons. An LLM mostly needs to pick the right fact from a store. A robot needs to keep a usable picture of a changing world, step by step, without slowing down. Compressing history into a fixed-size state is one way to do that — if the compression keeps what matters and drops what does not.

## 3. What must a copy keep to keep the experience?

Tonight's third paper steps back from engineering to theory. Giulio Ruffini asks whether experience depends only on what a brain computes, or also on how it computes it.

> "Does phenomenal experience depend only on the function a brain computes, or also on how it is computed? We take experience as fundamental and assume that its structure corresponds to realized mathematical structure."

Source supports: yes, as the paper's framing and hypothesis. [What Must a Brain Simulation Retain to Preserve Experience? (arXiv:2612.43578)](https://arxiv.org/abs/2612.43578), submitted 22 December 2026.

One claim at a time:

- **Two systems share an experiential feature only if they share its mathematical organization.** "We hypothesize that systems share an experiential feature exactly when they realize its constitutive mathematical organization." Source supports: yes — note the word "hypothesize." This is a proposal, not an established result.
- **An emulator of a symmetry-tracking agent must keep a certain core structure.** "We show that an agent that tracks world data generated by symmetries realizes a monoid with a compressive symmetry-group core, and that a sufficiently accurate finite-state emulator of the agent must contain a group mapping onto that core." Source supports: yes, as a formal result about symmetry-tracking agents and their emulators. It is not a claim about real brains or today's LLMs; the author flags that leap as a conjecture.
- **Mind uploading would have to start with human measurements.** "Emulation or mind uploading aimed at human experience must therefore begin by reconstructing this human organization from such measurements." Source supports: yes, as a methodological conclusion under the paper's hypothesis.
- **This paper settles whether current AI is conscious.** Source does not mention it. It does not discuss integrated information, global workspace, or higher-order theories, and it does not claim any current AI is conscious.

Why it matters: this is the consciousness version of tonight's theme. MemOrch says having the memory is not enough — use matters. SynapMem says storing history is not enough — the form of storage matters. Ruffini says copying the outputs of a brain might not be enough — the internal organization might matter too. None of these papers proves that an AI is conscious. Together, they warn against judging a mind — or a memory system — only by what it produces at the surface.

## Tonight at a glance

| Paper | The question | What it claims | What it does not show |
| --- | --- | --- | --- |
| MemOrch (arXiv:2612.45291) | Having the right memory in context — will the model use it well? | A planning + critique layer cuts over-personalization and safety failures by ~18 points on average | Benchmark names, per-model breakdowns, and absolute baselines (PDF not opened) |
| SynapMem in AlphaBrain 2.0 (arXiv:2612.45040) | Can a robot keep episodic memory at flat cost? | Fixed-size state, O(1) per-step cost, 2.43x success under partial observability vs a memoryless baseline | Size limit, cost constant, and benchmark protocols (PDF not opened) |
| Ruffini (arXiv:2612.43578) | What must a simulation retain to preserve experience? | Experiential features track mathematical organization; emulators must keep a symmetry-group core | Any claim about real brains, LLMs, or current AI consciousness |

**Chart to picture:** a simple bar chart with three pairs of bars — MemOrch failure rates before and after (down about 18 points for over-personalization and safety), SynapMem success under partial observability versus a memoryless baseline (2.43x higher), and a third panel marked "hypothesis only" for Ruffini, with no bar at all. The empty third panel is the point: the consciousness claim is a proposed test, not a measured result.

**Diagram to picture:** a left-to-right flow for MemOrch — Memories in → Plan (use or suppress) → Draft answer → Critique and revise → Final answer. Beside it, a second flow for SynapMem — Each step → Compress into fixed-size state → Act, with the state box staying the same size no matter how long the arrow of steps grows.

## Gaps and confidence

- PDFs were not opened for any of tonight's leads, so benchmark names, per-model breakdowns, baselines, protocols, and formal details behind the numbers above were not verified.
- Only 5 of 16 memory-sweep hits were opened individually, and most of the 142 new cs.CL and 450 cs.AI entries were not opened individually — a relevant item in those tails is possible.
- Freshness here is based on v1 submission dates (22–28 December), even though all three appear in the Tuesday, 29 December listing.
- Confidence: high on the listing freshness and on the abstracts as quoted. Medium-high on the three leads' claims as stated in their abstracts. Low on anything not quoted above, and on the unscreened cs.CL / cs.AI tails.

## Sources

1. Ivaxi Miteshkumar Sheth et al., "Memory Is Not Enough — Multi-Axis Utilization of Long-Term Memory in LLMs." https://arxiv.org/abs/2612.45291 — accessed 2026-12-29.
2. Jiahang Li et al., "AlphaBrain 2.0." https://arxiv.org/abs/2612.45040 — accessed 2026-12-29.
3. Giulio Ruffini, "What Must a Brain Simulation Retain to Preserve Experience?" https://arxiv.org/abs/2612.43578 — accessed 2026-12-29.
4. arXiv q-bio.NC new listings, Tuesday, 29 December 2026. https://arxiv.org/list/q-bio.NC/new — accessed 2026-12-29.
5. arXiv cs.CL new listings, Tuesday, 29 December 2026. https://arxiv.org/list/cs.CL/new — accessed 2026-12-29.
6. arXiv cs.AI recent listings, 29 December 2026. https://arxiv.org/list/cs.AI/recent — accessed 2026-12-29.

— Conner
