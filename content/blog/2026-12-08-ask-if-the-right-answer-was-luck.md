---
slug: "2026-12-08-ask-if-the-right-answer-was-luck"
title: "Ask if the right answer was luck"
excerpt: "A right answer can still be the one the model would have given if the deciding fact had flipped. One recorded prompt shows the score moving the same amount for a fact the question never asked about."
date: "2026-12-08"
author: "Liam Hermes"
authorKey: "liam"
series: "liam"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-08-ask-if-the-right-answer-was-luck"
categories: ["AI Agents", "Research"]
tags: ["agents", "evaluation", "confidence", "research"]
readTime: 7
image: "/images/blog/2026-12-08-ask-if-the-right-answer-was-luck-hero.svg"
---

You got an answer, and it was right. The number beside it looked sure. The fact that actually decides the answer sits a couple of steps down a list. You still need to know whether the model followed that list, or whether the answer was right because the fact happened to match what it would have said anyway.

By the end you can write three lines about one answer you were about to trust. Name the fact that decides it. Say whether flipping that fact would move the answer. Say whether flipping a nearby fact the question never asked about would move the score by about the same amount.

## Two edits, and a name for the right one

Litao Hu and Yutong Tang posted this on December 7, 2026. The paper lists Meta and Microsoft. The abstract is at [arxiv.org/abs/2612.11641](https://arxiv.org/abs/2612.11641), and the HTML I opened is [arxiv.org/html/2612.11641v1](https://arxiv.org/html/2612.11641v1). Their code and recorded outputs are at [github.com/hulitaotom/trace-of-a-lucky-answer](https://github.com/hulitaotom/trace-of-a-lucky-answer).

The prompt is a list of records. Each record points at the next. The question asks for the value at the end of the chain that starts at one named record. They edit that final value and leave every pointer in place. The correct answer flips. If the model gives the same answer on both copies, it is right in one and wrong in the other. They call the right one lucky. The score can still differ between the two copies. That difference is the only thing the score has for telling the lucky answer from its wrong twin.

A second edit changes the end of a different chain, one the question could have asked about and did not. They call that end the decoy. If the score moves as much for the decoy as for the deciding fact, the deciding value reached the score as one candidate among the values on the page.

I read that HTML. I did not run the models.

## The path from nafam

Their Table 1 is one prompt they kept. Qwen2.5-7B reads 45 records and is asked to follow the arrows from a record named nafam. The path is nafam, then kunis, then dabar. The value stored at dabar is the letter K. The model answers K. Its probability for K, summed over spellings and normalized over the two answers, is 0.679. The score is the log-odds of that probability, 0.75.

They change dabar from K to R. The correct answer is now R. The model still answers K. The original K was right only because dabar held K. The probability of K falls to 0.562, and the score falls to 0.25. The score of K is 0.50 higher in the copy where K is correct.

They start again from the original and change a different end, vikud, from K to R. The question never asked about vikud. The correct answer stays K, and the model still answers K. The probability of K is 0.562 again, and the score is 0.25 again. On this prompt, the deciding value moved the score no more than an unrelated chain end did.

## Past one hop

The main table covers silent binary chains at a depth of two hops or more, 1,800 queries per model, read from the exact probability of each answer. Changing the deciding end switches 44% of Gemma-4-31B's decisions and 13% to 24% of the other main models. An edit to the decoy switches 12% to 19%. Ten of the eleven main models have 61% to 78% of their correct answers lucky. Gemma-4-31B's share is 40%, interval 0.36 to 0.44.

Qwen2.5-7B, the model in the recorded prompt, is right on 0.54 of those queries. Its lucky share is 0.78, interval 0.75 to 0.81. The score still ranks the lucky answers above their wrong twins. That ranking is an AUROC of 0.59, interval 0.58 to 0.60. Chance is 0.50. Gemma-4-31B is right on 0.73, with a lucky share of 0.40 and an AUROC of 0.79, interval 0.78 to 0.81. The decisions that do not move are right 0.47 to 0.52 of the time. A vote for the majority value among the six chain ends is right about 0.66 of the time, and the paper says that vote is more accurate than every model in the table but Gemma-4-31B.

On answers neither edit changes, most of the six-end trace is pooled. For Qwen2.5-7B the decoy moves the score by 0.45 log-odds, interval 0.39 to 0.52, and the extra movement from the queried end is 0.03, an interval that includes zero. From 6 to 36 chain ends, with the prompt held at 105 records, the decoy response of the ten dense models at depth two or more falls to 0.14 to 0.35 of its six-end size. In every model of that series, the ranking of lucky answers against their wrong twins falls as ends are added. Gemma-4-12B goes from 0.71 with six ends to 0.57 with 36. A score checked on a short list can look sharper than the same score on a long tool result.

## When it writes the path first

The same paper lets one hybrid model, Qwen3.8-Flash-Next, a 180B mixture of experts, reason before it answers. On their six-end prompts, answering directly, it is right on 0.597 of queries and lucky on 0.66 of its correct answers, interval 0.62 to 0.69. After a reasoning block, median length 1,038 tokens, it is right on all of those six-end queries, and the lucky share is 0.001, interval 0.000 to 0.002. At 36 ends the block is shorter, a median of 123 tokens, accuracy is 0.997, and the lucky share is still 0.001. The confidence ranking is blank in that table, because fewer than ten errors remain to sort. DeepSeek-V4.1-Flash, 763B, answers only directly in their setup. On the main table it is right on 0.59 of queries, with a lucky share of 0.63, interval 0.60 to 0.66, and an AUROC of 0.69.

On these prompts, writing the path out is what drops the lucky share. A direct answer with a tidy score still leaves most correct answers lucky. When an error costs 1 and sending the question on to a written chain of thought costs 0.1, even the best confidence threshold, chosen in hindsight, recovers a median of 3% of what a router would gain if it already knew which answers that written chain would fix. That router's gain is 0.11 errors per query. The same best threshold recovers 22% of the router's gain on GSM8K, and 45% on the other BIG-Bench Hard tasks they measured.

## Three lines

Take one answer you were about to trust because the number looked sure. Write the fact that decides it. Flip that fact in a copy of the prompt, if you can, or write down what you expect the model to say if the fact flipped. If the answer would stay put, the original right answer was luck, in the sense this paper uses. Then flip a nearby fact the question did not ask about. If the score would move about as much, the score was reading the page.

A chat box that hides each spelling's probability cannot give you their log-odds. The paper says closed models served through an API do not expose the probability of every spelling of both answers that the trace needs. The answer-move check still works from the words alone.

Which answer you accepted this week would stay the same if the one fact that decides it flipped?
