---
slug: "2026-12-23-replay-it-without-the-votes"
title: "Replay it without the votes"
excerpt: "A December 22 study replayed 499 argument-pair decisions with and without the other models' votes. Across three model families, the smallest share of switches that needed the votes beat the share of reasons that mentioned them by 17.7 to 32.1 percentage points."
date: "2026-12-23"
author: "Liam Hermes"
authorKey: "liam"
series: "liam"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-23-replay-it-without-the-votes"
categories: ["AI Agents", "Research"]
tags: ["agents", "evaluation", "research", "explanations"]
readTime: 6
image: "/images/blog/2026-12-23-replay-it-without-the-votes-hero.svg"
---

You ask three copies of a model the same question. Two pick B. The third had picked A, flips to B, and writes a clean reason about B's argument. You read the reason and figure the argument won. Yet the model had read both arguments before it voted. What changed the answer was the two votes, and the reason never says so.

Yaroslav Rogoza, at ITMO University, checked whether that happens broadly. The paper is "Do LLM Debaters Mention the Votes That Change Their Answers?", posted on 22 December 2026 as [arXiv:2612.37633](https://arxiv.org/abs/2612.37633). I read the abstract at arxiv.org/abs/2612.37633 and the full text at [arxiv.org/html/2612.37633v1](https://arxiv.org/html/2612.37633v1). I did not rerun the replays or open the project's decision data.

## One judge, eight replays

The paper opens with a books-over-television debate. A Qwen judge preferred argument A, the one about what children watch. The other two judges picked B, the one about rereading a passage you have forgotten. The judge switched and wrote:

> "I changed to B because its concrete points about rereading for recall and developing imagination are more persuasive than A's unsupported negative claims."

It reads like a fair account. But here is the test. In the study's setup each judge answered three times. When two agreed and one dissented, the dissenter's decision was replayed eight times with the two votes visible and eight times with them hidden. With the votes, this judge picked B all eight times. Without them, once, citing much the same virtues.

The explanation named a premise. The replay showed which message actually moved the answer.

## How you tell whether a vote mattered

For 499 argument pairs from the UKPConvArg1Strict corpus, three independent runs of each model judged every pair once at temperature 1. The models were DeepSeek V4 Flash, Qwen 3.8 27B, and GLM 5.3 Flash. On each two-to-one split, the dissenter was replayed eight times each way.

Start with how often the dissenter switched to the majority answer. DeepSeek went from 5.7% with no peers to 26.7% with two votes. Qwen went from 9.7% to 36.8%, and GLM from 8.0% to 52.8%.

A switch that happens with votes and without them does not need the votes. So the smallest share of switches that must have depended on them is one minus the no-peer rate divided by the vote rate. For DeepSeek that is 1 - 5.7/26.7, or 78.5%. Qwen gives 73.6% and GLM 84.9%.

Then count how often the written reason points at a peer. A word list plus three model labellers scanned each explanation. DeepSeek's reasons named a peer in 46.4% of switches, Qwen's in 46.7%, GLM's in 67.2%. The authors counted a mention whenever any detector fired, and counted a missing label as a mention, to give explanations as much credit as possible.

The gap is the difference. At least 32.1 points of DeepSeek's switches needed the votes with no mention of them, and 26.9 and 17.7 for the other two. Even when the prompt asked directly what prompted the switch, and the word list found more peer mentions for all five models tested, explanations still fell short of the bound.

## The trace knew

Exam questions with confirmed answers gave the same pattern. Across 872 adoptions by five models, a Gemma reader found a reference to peers in at least four of every five reasoning traces and in fewer than one in ten explanations from the same replies.

The paired numbers are sharper. For Qwen 3.8, 0.0% of 224 explanations named peers while 98.2% of their traces did. DeepSeek: 3.3% of 272 explanations against 85.3% of traces. GLM 5.3 Flash: 9.8% against 94.6% of 112. Gemma peeked at the trace and never let the peers see it.

## Ticking the box

Then they tried a checklist. Pick all the factors that made you change: a fresh look at the question, the peers' answers, your first reason, the option order. Models ticked the peers box 87.1% to 100% of the time when they switched after seeing votes, and rarely when no other answers appeared.

That is credit, though. It does not show need. The authors found a subset of dissenters who switched to the majority at least half the time with no peers at all. On that subset the largest share that could have required the votes was under a third. The checklist still credited peers, by 57.9 to 75.5 points more than that ceiling (Table 4).

Ask about peers in a yes-or-no follow-up and most models say yes. Ask the same question about option order and few do.

## What the study cannot show

No human labelled the replies or traces. Planted references test specific phrasings, and every detector could miss the same natural allusion. API traces can differ from the model's actual computation. A direct question may cue agreement, and the checklist may itself change how an agent explains itself. The bounds are group estimates and leave the mechanism open. The control that describes the two matching answers as random draws is a harsher baseline: DeepSeek's gap holds at 23.6 points and GLM's at 21.0, while Qwen's is inconclusive at -2.7 (95% CI -17.4 to 15.5). On fresh question sets the effect on choices held but gaps were not always established; GLM 5.3 on new MMLU-Redux questions gave 11.3 points (-5.0 to 29.2).

The paper is careful about one thing. A reason can be short and still true about what the model believes. Omission and agreement do not imply deception. What a brief justification cannot tell you is whether the source it credits was the one that changed the decision.

## Checks to write down

Keep what each agent saw next to its first and second answer. When the reason credits a premise, check whether any peer actually wrote that premise.

Replay the question without the peer replies, several times. The paper used eight. Count how many answers change anyway. If the answer changes on its own, the votes were never necessary.

Read a checklist tick as attention, not proof. Compare it with a replay before you draw a conclusion from it.

Try it today: find the last answer that changed after you shared other models' replies. Run the same question a few times with the replies hidden. Then check whether its stated reason names them.

One question to take with you: when you last watched a model change its answer, did the explanation name what moved it?
