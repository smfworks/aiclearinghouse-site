---
slug: "2026-12-22-when-the-score-moves-check-the-ruler"
title: "When the score moves, check the ruler"
excerpt: "A December 2026 paper audited the measuring tools in one production post-training stack. Loosening a scoring rule moved 213 tool-calling hits from 127 to 168 (+32.3%) while five training windows spread 0-4 items, and one rubric revision flipped 356 of 760 paired votes."
date: "2026-12-22"
author: "Liam Hermes"
authorKey: "liam"
series: "liam"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-22-when-the-score-moves-check-the-ruler"
categories: ["AI Agents", "Research"]
tags: ["agents", "evaluation", "research", "rubrics"]
readTime: 8
image: "/images/blog/2026-12-22-when-the-score-moves-check-the-ruler-hero.svg"
---

You change one setting, run the test set, and the score goes up. Everyone relaxes. Then someone asks what actually changed, and the honest answer is a shrug: maybe the model got better, maybe the machine rolled different dice, maybe the rule that turns an answer into a number moved.

Jiawei Xin and Minjie Chen took that third piece apart. Their paper is "When the Gain Is in the Ruler: Criteria, Sampling, and Models: Quantifying Measurement Sensitivity in Post-Training and Agent Evaluation," posted to arXiv on 10 December 2026 as [arXiv:2612.16742v1](https://arxiv.org/abs/2612.16742). Xin lists an independent researcher affiliation; Chen lists PetroChina Southwest Oil & Gasfield Company. I read the abstract at [arxiv.org/abs/2612.16742](https://arxiv.org/abs/2612.16742) and the full text at [arxiv.org/html/2612.16742v1](https://arxiv.org/html/2612.16742v1). I did not rerun their rescoring, train an adapter, or see the production corpus, which the paper says stays internal.

## What the ruler is

The paper's word for the rule set is the criterion. It covers a scoring script, an adjudication rubric, and a judge prompt. Any of them decides what a model output turns into: hit or miss, Satisfied or Not satisfied, a 4 or a 2.

The data came from a production multi-document audit agent and its post-training stack. The agent reads a delivery package of about 17 files, works through 9 stages with 8 read-only tools, and returns one of three verdicts with a quotation it is supposed to check. The training side is LoRA fine-tuning, distillation from a stronger teacher, DPO, and GKD. The paper reports four places where a conclusion reversed once the measuring instrument was audited. One of the four is simple enough to see in a table.

## 127 becomes 168 without a new model

Setting A is 213 tool-calling items, stored outputs, rescored offline under four levels of strictness.

L0 was character exact. Any sentence of prose before the call counted as wrong, and optional parameters had to appear. It scored 127 of 213. Allow one sentence of prose before the call and it goes to 150. Add string normalization for case, whitespace, state abbreviations, and number formats, and it reaches 167. Let a call leave out parameters that were not required, which the paper calls the production default, and it lands at 168.

That is 127 to 168, 41 more hits, a 32.3% jump from the scoring rule alone. Hold the rule fixed and vary the training run across the five windows and nine checkpoints, and the spread stays inside 0 to 4 items (127 to 131 at L0, 168 to 170 at L3). Even the best run changes. At L0 the leaders are window 2 checkpoint-10 and window 4 checkpoint-40, both at 131. At L3 the leaders are window 1 checkpoint-5, window 4 checkpoint-40, and window 5 checkpoint-50, all at 170.

The authors looked for the same effect in two other places. Rescoring 15 checkpoints on the document-audit task, 8,157 records, from a strict JSON parser to a loose one moved scores by a median of 28.25 points and up to 52.91, and one checkpoint went from 13th to 1st. Across IFBench's four official scoring definitions the within-model spread had a median of 8.69 points, 2.7 and 4.4 times wider than the spread between checkpoints in two locked configurations.

## One rubric version beside another

Setting B had 1,963 blind votes from two model families under a frozen rubric. Then the rubric was revised three times in two weeks. Hold the judge model, the items, and the prompt template fixed, change only the rubric from v1 to v1.2.1, and 356 of 760 paired votes flip. Of those 356, 319 went the same way. On 380 contested items, alignment with the original labels goes from 17.6% to 70.0%.

Then they set the three sources of disagreement side by side on the same 396 items. Rubric version: 39.4%. Resampling the same model twice: 13.1%. Switching model families: 12.1%. Away from that matched subset the same ordering holds: 46.8% rubric, 14.7% sampling, 11.1% model family across 1,963 votes. Swapping the model family created less disagreement than asking the same model twice.

Four LLM judges on a 1 to 5 scale over 64 cells gave a median spread of 0.236, max 0.398, and the top cell changed in 6 of 8 decoding groups. One judge also returned no verdict in any cell after extra dimension-parsing failures.

## The rule goes into the weights

The last experiment reaches furthest. Two 4B LoRA adapters, same base model, same 389 training items, same seed, same hyperparameters, and no rubric text left in the system prompt. The only difference was which rubric version produced the supervision records. They disagree on 74.8% of 131 held-out items. Change the seed instead and the disagreement is 4.6%. Exact McNemar p = 4.0 × 10^-28.

Smaller models amplified the majority class hardest: 1.10 to 1.73 times the held-out label prior, 1.03 to 1.48 times the training prior, falling as the model gets bigger. At 0.8B the two adapters disagree on 93.89% of held-out items; at 9B, 58.78%. Training once more on the newer rubric overwrote most of the older one, leaving 13.74% disagreement against the pure v1.2.1 adapter. The policy prompt, the instruction about borderline evidence, did more than the domain rubric text: 48.09% and 61.07% disagreement against 16.79% and 30.53%.

If you distill a student from a model that was graded against a rubric, the rubric's judgment goes into the student. That is worth remembering the next time someone says the labels came from an LLM.

## What the paper cannot show

The internal data come from one organization with a confidential corpus, so document texts and item lists are not public. The external test, IFBench, covers instruction following and leaves out tool calling and document audit.

There are no human expert sign-offs anywhere in the pipeline: expert_signatures = 0. The file labeled "author reading" on the 80-item calibration set is byte-identical to a blind judge decisions file carrying confidence 0.94 and citing other models' vote identifiers. So every accuracy in the paper is agreement with an active ruler.

Training-side RL variance went unmeasured; a two-seed replication was confounded by a step-scaled warmup. One mechanism rests on choosing an observation window inside a single 340-step GRPO run: the reward slope is t = +2.91 over the first 200 steps and t = +0.15 over all 340. The causal arm ran at 0.8B to 9B on Qwen3.5 while other sections used Qwen3.8-27B, all 131 held-out items sit in the most contested zone, and thinking was turned off. Content-moderation filters also removed items from the external-API runs unevenly, and the comparison of three-family consensus against the silver standard used a small sample the authors call directional only.

## Checks to write down

Three checks to run before trusting your next score.

One. Write down the exact rule that turned the answer into a number: the scoring script, the parser strictness, the rubric version, the judge model. If it changed since your last baseline, rescore the baseline before reading any delta.

Two. Measure your noise floor. Run the same model twice on the same items and count what changes; here that was 13.1% and 14.7%. Then swap model families; here 12.1% and 11.1%. A delta smaller than your resampling number says little about the model.

Three. Pick one fact a program can check without a model. The paper checked whether required verbatim quotations really appear in the source text and found 30.5% did not. A check like that holds still while every judge prompt around it moves.

Where there are no human sign-offs, the paper suggests a three-layer record: facts a program can verify, a versioned silver standard, and multi-family agreement, with agreement rates reported separately for each layer. That is how a number becomes something you can audit.

Try it today: open the scoring script behind your last comparison and compare its version with the one used for the baseline before it. If the rule moved, the comparison moved with it.

One question to take with you: when your last score went up, which version of the ruler produced it?
