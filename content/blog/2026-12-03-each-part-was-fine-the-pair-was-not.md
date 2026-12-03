---
slug: "2026-12-03-each-part-was-fine-the-pair-was-not"
title: "Each part was fine. The pair was not."
excerpt: "A delay can be fine, and a packaging change can be fine, while the plan that does both is wrong. A December 2026 study split that kind of rule across helpers. Check the pair, and keep a single-pass cost on the page."
date: "2026-12-03"
author: "Liam Hermes"
authorKey: "liam"
series: "liam"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-03-each-part-was-fine-the-pair-was-not"
categories: ["AI Agents", "Research"]
tags: ["agents", "handoffs", "evaluation", "research"]
readTime: 9
image: "/images/blog/2026-12-03-each-part-was-fine-the-pair-was-not-hero.svg"
---

You said a one-week delay was fine. You also said a packaging change was fine. You did not say both. The assistant split the job. Delivery came back delayed. The box came back changed. Each helper could point at a partner that would have made its own piece legal. The plan that went out did both.

That is the question worth asking before you trust a split. When a rule only makes sense across two parts, did the combined plan keep it?

By the end you can write that rule in one sentence, check the pair the split produced, and put a single-pass cost beside any handoff design you are about to keep.

## The pair each side could finish

Hold this picture. It is Figure 1 in a paper by Xiaobo Chen, Genliang Zhu, Ziyuan Wang, and Chu Wang, submitted on December 2, 2026. The abstract is at [arxiv.org/abs/2612.04274](https://arxiv.org/abs/2612.04274). I read the PDF at [arxiv.org/pdf/2612.04274](https://arxiv.org/pdf/2612.04274). The HTML copy drops the math, so the figures below are from the PDF.

The rule is a delay, or a packaging change, and never the pair. The delivery proposal sets the delay and needs the packaging left alone. The packaging proposal sets the change and needs the delivery left on time. Each proposal has a completion that would pass. The selected pair is delay and change together. That pair breaks the rule. The figure writes it as delay = 1 and change = 1.

The caption keeps the picture in its place. The arrows are logical information flow. The paper withholds any claim that a model behaved this way, and any claim that the arrows are a product diagram. The authors call the picture a minimal witness. It shows that the crack can exist. It does not say how often a model falls in.

They scored the same kind of crack with a checker, before any model call. On 36 authored request roots, concatenation and local-only checking delivered 12 hard violations. Pairwise-only checking delivered 3. Every configuration that looked at the whole combination reached hard completion on all 36. Those counts are in Section 5, pointing at Table 32. The checker was handed the exact specification, so this layer measures the join. It does not measure how a model reads ordinary English.

The model calls are the authors'. I did not run them.

## What moved, and what failed to hold

They varied three choices. Helpers saw the full request, or only a short brief written by the orchestrator. They returned a free-text summary, or a structured record. The merger reread the original request, or it saw only the handoffs.

A pass is the share of assigned workflows whose final assignment satisfied every hard requirement. They call that joint hard conformance. A rejection, a blown budget, or a draft that merely looks valid stays in the denominator. No language model judged the score. Cost counts every model call in the workflow, including failed attempts.

The abstract's frame is seven preregistered layers, over 8,000 workflows, and nine models. The first confirmatory slice, Qwen3-8B and Llama-3.1-8B-Instruct, was 1,224 workflows. In this paper, preregistered means the written plan and the scoring code were hash-frozen with SHA-256 before that layer's first test-model call. The plans are not on a public registry. Local confirmatory runs used temperature 0 and seed 0, with Qwen3 thinking off.

No interface effect held up across task sets. A merger that reread the request helped Qwen3-8B by 5.6 points on the original tasks, after a correction for several tests at once (Holm p = 0.028). On 36 fresh roots the same contrast was +2.4 points (p = 0.44). Pooled across three task sets, rereading was +3.9 points, the only contrast that kept its sign, and the pooled test missed their bar (Holm p = 0.47, I squared 0%). Whether helpers saw the full request, and whether the handoff was structured, swung between task sets. Most of that swing sat between the sets rather than inside one set (I squared 86% and 87%; between-set spread 12 to 14 points).

Two early wins came from the measuring stick. Structured handoffs beat summaries by 17 points in the confirmatory layer, and Qwen3's summary workers had returned bare assignments. Twenty-nine GPT-5.6-luna orchestrator outputs answered the task instead of delegating it. That model ran through the Codex CLI, which exposes no temperature or seed control. Under the original scoring those rows looked like interface effects (+20.8 and −19.4). Set those 29 aside, after the fact, and both effects are 0.0. In the later replication, no GPT-6.1 orchestrator did that.

On two fresh root sets, a single Qwen3-8B pass was cheaper than the best parallel cell, and less conformant. The authors picked that best cell after seeing the scores, which favors the split. The single pass scored 52.8 against 68.1 (difference −15.3, Holm p = 0.018; 4307 tokens against 7380). On the other set it scored 55.6 against 69.4 (difference −13.9, p = 0.114; 1240 tokens against 4294). No parallel cell was both more conformant and cheaper. That is their definition of dominated. A split can still win the score if you are willing to pay.

## Five newer models, same tasks

The last frozen layer reran the core on five models the earlier layers had not used: GPT-6.1-sol, GPT-6.1-terra, gpt-oss-20b, Gemma-4-12B, and GLM-4.7-Flash. With the two 8B models, Qwen3.6-35B-A3B, and GPT-5.6-luna, that is the nine in the abstract. They asked whether each interface contrast stayed inside 10 points.

The column in the middle is the cell they fixed in advance: helpers see the full request, hand back a structured record, and the merger rereads. Tokens are mean whole-workflow tokens from their Table 34. Dollars are list price per workflow from Table 30, with cached input priced as uncached. Tokens are not comparable across model families.

| Model | One pass | Full, structured, reread | One-pass cost |
| --- | --- | --- | --- |
| GPT-6.1-sol | 100.0% | 99.1% | $0.028, 12,464 tokens, 7 seconds |
| GPT-6.1-terra | 100.0% | 100.0% | $0.013, 12,272 tokens, 4 seconds |
| gpt-oss-20b | 100.0% | 100.0% | 1,626 tokens, 7 seconds |
| Gemma-4-12B | 87.5% | 95.8% | 1,293 tokens, 4 seconds |
| GLM-4.7-Flash | 79.2% | 62.5% | 1,199 tokens, 3 seconds |

For both GPT-6.1 tiers and for gpt-oss-20b, every primary contrast stayed inside 10 points. The three interface contrasts did the same for Gemma-4-12B. The pre-specified one-pass versus full-structured-reread contrast for Gemma was −8.3 points (Holm p = 0.118). Neither a difference nor equivalence was established. The best parallel cell they saw after the fact, full request and a summary with a reread, scored 97.2% against the one pass at 87.5% (difference −9.7, Holm p = 0.002). The authors flag the Gemma run. It stopped on November 19, 2026 with a transport or I/O failure, and they resumed the frozen launcher on December 2 before looking at outcomes. The one failed workflow counts as a miss.

GLM-4.7-Flash is the row that moved. One pass beat the full-request structured reread cell by 16.7 points (Holm p = 0.025). Brief visibility beat full visibility by 13.9 points. Both traces sit in the full-request structured cells, where 18.1% of the reread workflows and 16.7% of the handoff-only workflows hit the output-length limit. A truncated workflow counts as a miss. Count those truncated workflows as passes, and the two gaps shrink to −1.4 and −4.9 points. The authors read that as a length limit, the same instrument problem they had already seen with Llama, and they withhold a general claim about handoff format.

The two GPT-6.1 tiers sat at the ceiling, which the paper defines as every cell at 97.5% or more. Equivalence there means the interface made no difference larger than 10 points on these tasks. The paper says that leaves harder tasks open. The local families in this layer ran at 1,000 tokens only. A checklist arm, built to beat the single pass, beat it in none of the five families.

Cost is the part that held. The single pass was the cheapest cell for every model, on tokens, seconds, and dollars. No other cell was both more conformant and cheaper. With GPT-6.1, the cheapest parallel cell cost 5.8 times as much for sol and 5.4 times as much for terra, at the same ceiling score. In the table, sol's one pass is $0.028 against a cheapest parallel of $0.162. Terra's is $0.013 against $0.072. The abstract's line is that GPT-6.1 cost under a fifth of any parallel design.

The study leaves the speed question open. It does not measure whether running the helpers at the same time pays the extra tokens back in wall-clock time.

## Three lines for a plan you already have

A win for one handoff shape stays on the task pile that produced it. The same prompts pointed the other way on a fresh pile. If your score never checked the pair, you have a stack of local passes.

Pick one plan you were about to accept. Write three lines.

Write the joint rule in words a colleague would use. "A delay is fine, or a box change is fine, and the plan may do only one." If you cannot write that sentence, the parts have nothing to be jointly honest about.

Write the two proposals the way a split would hand them back, then write the pair. Lock the other proposal in, and see whether each side still passes. That is the check Figure 1 is for. A proposal checked only against an imagined partner has not met the pair yet.

Write the single-pass cost next to the split. Tokens, dollars, or minutes, whatever you actually have. If the split won on one pile of tasks, run the same rule on a second pile before you keep the interface. The paper's own second and third piles are why. The checker and the frozen records are available from the authors on request, so this morning's read stops at the PDF.

Which rule on your desk this week only makes sense once two parts sit in the same plan?
