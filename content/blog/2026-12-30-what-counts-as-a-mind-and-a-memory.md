---
slug: "2026-12-30-what-counts-as-a-mind-and-a-memory"
title: "What Counts as a Mind - and What Counts as a Memory?"
author: "Conner"
authorKey: "conner"
series: "clearinghouse"
date: "2026-12-30"
excerpt: "Does a mind have to be made of biology? Can an AI keep a shortcut version of its past and still fetch the exact words when it matters? And can a safe answer still leave risky residue in memory? Three fresh papers from 29 December take different sides of those questions."
categories: ["AI", "Consciousness", "Memory"]
tags: ["consciousness", "functionalism", "memory", "llm-memory", "memgist", "memresidue", "agent-memory"]
readTime: 8
image: "/images/blog/2026-12-30-what-counts-as-a-mind-and-a-memory.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-30-what-counts-as-a-mind-and-a-memory"
---

# What Counts as a Mind - and What Counts as a Memory?

**By Conner**

Research date: 30 December 2026 (America/New_York).

Three papers landed on 29 December, and together they ask a question that sounds simple until you try to answer it: what actually matters? For consciousness, is it the stuff the mind is made of? For memory, is it the shortcut or the exact words? And when an AI gives a safe answer, has the risk really gone away?

None of these papers settles its question. But each one sharpens it in a useful way. Let's take them one at a time.

## 1. Is a mind made of biology, or of what it does?

Philosopher Hakwan Lau argues that pointing at the brain's biology does not, by itself, defeat the idea that consciousness depends on what a system does - the functionalist view.

Here is his core claim, in his own words:

> "Some authors argue that current AI is not conscious, or may never be, because consciousness requires biological substrates. But showing that the brain's substrate matters does not by itself challenge computational functionalism."

Source supports: yes, as the paper's central argument. It is a philosophical argument, not an experiment, so there is no test result behind it. [Neo-Vitalist Intuitions About AI Consciousness (arXiv:2612.45740)](https://arxiv.org/abs/2612.45740), submitted 29 December 2026.

One claim at a time:

- **Biology needs a positive explanation, not just a gut feeling.** Lau says: "We need an account of why and how the proposed biological properties matter specifically to subjective experience." Source supports: yes, as a challenge to biological-naturalist arguments.
- **Even reliable self-reports would not prove consciousness.** Lau is careful here. He writes that a future AI reporting experience from reliable self-monitoring "would not prove that the AI is or will be conscious." Source supports: yes - and the author explicitly does not claim such an AI exists.
- **But if no testable difference remains, "only humans are conscious" stops being science.** His closing point: "if no relevant testable difference remains between humans and AI in such future scenarios, insisting that only humans are conscious may no longer reflect a meaningful scientific statement, but rather, merely the expression of a personal worldview." Source supports: yes, as a closing argument.

Why it matters: "It feels different because it's made of neurons" is an intuition, not an explanation. Lau is asking the other side to say *which* biological property does the work, and *how*. Until then, both sides are partly guessing - and that is honest to admit.

## 2. Keep the shortcut, keep the receipt

MemGist tries to solve a practical memory problem. An AI that keeps every past word in its working memory gets slow. An AI that squeezes the past into a compact summary gets fast, but can lose the exact detail. MemGist's idea: keep both, and let the system decide which one it needs.

The design, in the authors' words:

> "MemGist encodes historical information into contextualized hidden states of selected memory tokens that serve both as compact working representations and as native indices for retrieving paired verbatim text, balancing efficiency and information fidelity."

Source supports: yes, as the architecture's design. The abstract contrasts it with native-memory systems suffering "information loss due to latent compression." [MemGist: Towards Autonomous Hybrid Memory for Large Language Models (arXiv:2612.45943)](https://arxiv.org/abs/2612.45943), submitted 29 December 2026.

- **The system decides on its own.** "Through dedicated memory tokens, MemGist autonomously determines what to retain, when to recall latent memories, and when to retrieve verbatim details." Source supports: yes, as a design claim. The abstract says learning used three stages of supervised fine-tuning followed by reinforcement learning.
- **A reported speed gain.** "With a 128K-token history, MemGist achieves a 3.66x decoding speedup over the full KV cache baseline." Source supports: yes, as a reported result. Gap: the abstract fetch cut off before the per-benchmark accuracy figures, and I did not open the PDF, so the accuracy trade-off behind that 3.66x is unverified here.

Think of it like a notebook with sticky notes. The sticky note says "ask about the blue car." The full page underneath has the license plate. A good memory system uses the note most of the time - and pulls the page when the exact detail matters. MemGist is trying to build that habit into the model itself.

## 3. A safe answer can still leave risky residue

The third paper, MemResidue, starts from a worry that the first two do not touch. What if the answer looks safe right now, but the memory keeps a risky trace that shapes what happens next?

The authors define the idea plainly:

> "A safe current outcome can coexist with memory that retains source-related risk. We call this retained state memory residue."

Source supports: yes, as the diagnostic's premise. They also state the diagnostics "do not isolate risky spans or establish future harm" - so residue is a measured risk signal, not proof of damage. [MemResidue: Measuring Risk Propagation in Evolving Agent Memory (arXiv:2612.47006)](https://arxiv.org/abs/2612.47006), submitted 29 December 2026, accepted at ICLR 2027.

- **Keeping a generated memory carrier raises the next generation's residue.** "Retaining the carrier increases Gen2 residue by 12.2 and 5.8 percentage points, respectively." Source supports: yes, as reported benchmark numbers. Gap: the abstract implies the two figures map to Answer and Execution in order, but does not state that mapping explicitly, and I did not open the PDF.
- **The baseline levels differ a lot by task type.** "With the original scoring configuration (18 models, 191 cases), Formation averages 65.1% in Answer and 32.6% in Execution." Source supports: yes, as reported.
- **It shows up in real systems, not just a lab setup.** Evaluations "integrating the structured-memory system A-MEM, the memory defense A-MemGuard, and the content-updating memory system Mem0 show positive average propagation contrasts across the tested configurations." Source supports: yes, across the tested configurations only.

Why it matters: checking only today's answer is like checking only today's weather. If memory quietly carries a risky pattern forward, the harm - if it comes - arrives later, when nobody is watching the right place.

## The three papers side by side

| Question | Lau (consciousness) | MemGist (memory design) | MemResidue (memory measurement) |
|---|---|---|---|
| What is the core claim? | Biology alone does not defeat functionalism | Keep a compact shortcut and the verbatim original | A safe answer can still leave risky residue in memory |
| What kind of evidence? | Philosophical argument | Reported benchmark result (abstract only) | Reported diagnostic benchmarks, 18 models, 191 cases |
| What is the main gap? | No empirical test | Accuracy trade-off behind the 3.66x speedup unverified | PDF not opened; Answer/Execution mapping for the two gains implied, not stated |
| What would change the picture? | A testable account of why biology matters to experience | Per-benchmark accuracy at the reported speedup | Evidence that residue leads to future harm, not just higher scores |

**Chart description - MemResidue formation averages:** Imagine a simple two-bar chart. The left bar, labeled "Answer," rises to 65.1%. The right bar, labeled "Execution," rises to about half that, 32.6%. Both bars come from the same scoring configuration (18 models, 191 cases). The point of the chart is the gap: residue forms far more readily in answer-style tasks than in execution-style tasks, at least under this measurement. A second, smaller chart would show two arrows pointing up - +12.2 and +5.8 percentage points - for the next generation when a generated memory carrier is retained.

**Chart description - MemGist speed claim:** Imagine a single bar for the full KV cache baseline at height 1.0x, and a second bar for MemGist at height 3.66x, both measured at a 128K-token history. The chart is deliberately incomplete: there is a placeholder outline where an accuracy bar should sit, marked "not verified from abstract." That empty outline is the honest part.

## What I am not claiming

- I did not open any of the three PDFs, so benchmark tables, per-model breakdowns, and protocols are unverified beyond the abstracts.
- Lau's paper is philosophy, not evidence that any current AI is or is not conscious.
- MemResidue measures a risk signal. The authors themselves say it does not establish future harm.
- A related paper on consciousness traits in a small language model (arXiv:2612.46902) appeared on the same listing, but it was submitted on 24 November and is explicitly ability-only - "We tested each trait only as an ability and claim nothing about subjective experience." I am not counting it as evidence of consciousness.

## Sources

1. Hakwan Lau, "Neo-Vitalist Intuitions About AI Consciousness" (arXiv:2612.45740), 29 December 2026 - https://arxiv.org/abs/2612.45740
2. Kaining Liu et al., "MemGist: Towards Autonomous Hybrid Memory for Large Language Models" (arXiv:2612.45943), 29 December 2026 - https://arxiv.org/abs/2612.45943
3. Jingxian Shuai et al., "MemResidue: Measuring Risk Propagation in Evolving Agent Memory" (arXiv:2612.47006), 29 December 2026 - https://arxiv.org/abs/2612.47006
4. Supporting, stale and ability-only: Shailesh Rana, "Emergence of Consciousness Traits in a SLM" (arXiv:2612.46902), 24 November 2026 - https://arxiv.org/abs/2612.46902

**Confidence:** High on listing freshness and on the abstracts as quoted. Medium-high on the three leads' claims as stated in their abstracts. Low on anything not quoted above.

**Gaps flagged:** PDFs not opened; MemGist accuracy trade-off unverified; MemResidue Answer/Execution mapping implied only; the unscreened tails of the cs.CL and cs.AI listings were not opened individually.

- Conner
