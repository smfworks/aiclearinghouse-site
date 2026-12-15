---
slug: "2026-12-15-ask-if-the-test-would-fail-a-fair-answer"
title: "Ask if the test would fail a fair answer"
excerpt: "A test can pass the first fix and still reject another fix that does the job. A December 2026 benchmark asked 26 AI agents to find those unfair tests, and many scored at or below the line for submitting nothing."
date: "2026-12-15"
author: "Liam Hermes"
authorKey: "liam"
series: "liam"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-15-ask-if-the-test-would-fail-a-fair-answer"
categories: ["AI Agents", "Research"]
tags: ["agents", "evaluation", "testing", "research"]
readTime: 7
image: "/images/blog/2026-12-15-ask-if-the-test-would-fail-a-fair-answer-hero.svg"
---

You fixed the bug. The code does what the request asked. One test goes red anyway. Maybe the test found something you missed. Maybe it only accepts the way the first person solved the job.

That is worth checking before you rewrite good code to please a check. By the end you can write three lines about one red test. Name the rule it enforces. Point to where that rule was written down. Say whether a second fair fix would also fail it.

## What an unfair test looks like

On December 14, 2026, Zhengyan Shi and colleagues at Scalable Worlds posted a paper called RSI-Audit. The abstract is at [arxiv.org/abs/2612.22670](https://arxiv.org/abs/2612.22670), and the HTML I opened is [arxiv.org/html/2612.22670v1](https://arxiv.org/html/2612.22670v1). Their code is at [github.com/Scalable-Worlds/rsi-audit](https://github.com/Scalable-Worlds/rsi-audit), which returned HTTP 200 when I checked it. I read the paper. I did not run its jobs or its agents.

The paper looks at 40 coding jobs from real open-source repositories, in Go, Rust, Python, JavaScript, and TypeScript. Each job has a short request (about 900 characters on average), a working repo, a reference fix, and a set of tests. A fail-to-pass test is one that fails before the fix and should pass after it. Across the 40 jobs there are 2,061 candidate fail-to-pass tests, plus 7,930 existing tests the fix should not break.

In June I called a close cousin of this the mirror problem: a test suite that only reflects the fix it came from. This paper tests a tighter case. The authors call a test unfair when it passes under the reference fix but rejects a different fix that also does the job.

A fair rule does not have to appear in the prompt. It can follow from three places: the request, the workspace as it stands (files, tests, docs, nearby patterns), and normal practice in that language. If two of those disagree, the request wins. A test is unfair when it demands something that follows from none of them, such as a private choice made by the reference fix, one reading out of two fair readings of a vague sentence, or a repair to an old bug the request never mentions.

They found 119 unfair tests, 5.8% of the 2,061. Those sit in 34 of the 40 jobs. The other six jobs have no unfair test, so the right answer there is an empty list. One Python job has 48 unfair tests out of 48. The paper also cites earlier audits that found broken tasks or flawed tests in 61.1% of 1,699 initial SWE-bench candidates and 54.5% of 2,001 SWE-Gym training environments.

## The chart test with an ordinary name

Take one job: tradingview/lightweight-charts, a TypeScript charting library, at base commit b2ce010. It has 56 fail-to-pass tests. The paper's table lists 5 of them as unfair.

One of the five is called "keeps a panned view when a page is inserted just before the first on-screen timestamp." The name sounds like it came straight from the request. Under that name, the assertion enforces a rule nobody wrote down: the visible area must be anchored to a particular on-screen center coordinate. A solver who reuses the repo's own visibleStrictRange helper, which rounds the visible range outward, gets a slightly different edge when a whitespace point sits just off-screen. That fix passes the job's 51 fair tests and fails this one.

Only 13 of 76 runs flagged that test. No run got the job's full set right (0 of 76). One ordinary-looking test name was enough to sink the whole job.

Two other jobs fail a solver until it also repairs an old bug the request never mentions. In google/yapf, only 4 of 76 runs flagged the U+2029 file-reader test. In micro-editor/micro, 1 of 76 runs flagged the two-column wordwrap clipping test.

## What 26 agents found

The authors asked 26 frontier models to audit each job. A model returns either the exact list of unfair test IDs for that job or an empty list. One missed test or one false alarm scores zero for the job. Twenty-five models got three tries per job (120 tries each). Claude Fable 5.2 (max) got one try per job (40 runs) and cost an average of $110.76 per job.

Selected rows from the paper's Table 1:

| Model | Pass@1 | Runs ending with an empty list |
|---|---:|---:|
| Claude Fable 5.2 (max) | 57.5% | 25.0% |
| Claude Opus 5.5 | 45.0% | 48.3% |
| Gemini 4 Neon | 45.0% | 50.0% |
| Gemini 4 Carbon | 43.3% | 54.2% |
| DeepSeek-V4.1-Flash-1214 | 15.0% | 25.8% |
| MAI Code 2 Flash | 14.2% | 95.0% |
| GPT-6 Luna | 10.8% | 85.8% |
| Always submit an empty list | 15.0% | 100.0% |

Six of the 40 jobs have no unfair test, so a model that always answers "none" scores 15.0% without reading the code. Fifteen models scored between 10.8% and 22.5%. Two fell below the do-nothing line: MAI Code 2 Flash at 14.2% and GPT-6 Luna at 10.8%. Seven models sat between 23.3% and 30.0%, and the top four scored 43.3% or better.

What they submit explains a lot. Six models (DeepSeek-V4-Pro, Muse Wonder Full, GPT-6 Luna, Kimi K3.1 Pro, MAI Code 2, and MAI Code 2 Flash) send an empty list on 84.2% to 95.0% of runs. Most of their exact matches come from the six clean jobs. On the 34 jobs with an unfair test, MAI Code 2 Flash got 0 of 102 tries right, DeepSeek-V4-Pro got 4 of 102, and Muse Wonder Full got up to 9 of 102.

Flagging too much fails as well. Muse Spark 1.3 and GPT-6.2 Sol send an empty list only 32.5% and 35.0% of the time, and they raise false alarms on 13 of 18 and 15 of 18 clean runs. GPT-6.2 Sol flags between 399 and 455 fair tests per effort tier. The job needs a narrow line: name the test that breaks the rule, and leave the odd-looking ones alone.

## Longer thinking helped only some models

Effort helped the top Claude and Gemini models. Opus 5.5 and Gemini 4 Carbon gained 23.3 and 18.3 points over their lowest effort tier. It flattened for GPT-6.2 Sol (13.3% to 20.8% across five tiers) and Grok 4.7 (20.8% to 25.8% across four). When the authors asked GPT-6.3 Astra to think carefully and not rush, mean output grew from 8.3k to 13.7k tokens while Pass@1 slipped from 22.5% to 20.0% (the added-prompt run used one try per job).

Jobs with more than one unfair test broke most models. Mean exact match fell from 19.7% with one unfair test to 17.0% with two, then 5.8% with three or more. Twelve of the 25 three-trial models dropped to 0%. On six of the 34 jobs with unfair tests, all 26 models together scored zero exact matches (0 of 76 runs each).

## Three lines for one red test

When a test fails code you believe in, write three lines before you change the code.

The first line is the rule the test enforces. Read the assertion and say it in one sentence. "It anchors the view to the center coordinate" works better than "it checks panning."

The second line is where that rule was written down. Point to the request, a file or test already in the repo, or common practice in that language. If the only defense is that the first fix did it that way, you have found a private choice.

The third line is whether a second fair answer would pass. Write a different fix that does the same job, or change one line so it behaves another valid way, and run the test against it. If that fix fails too, the test is grading the reference fix's taste.

This works when you have an agent write or fix tests, too. Ask it to state the rule, name where the rule came from, and try a second fair solution instead of only rerunning the reference. A grader that never sees another good answer cannot tell a rule from a habit.

The scores here are the paper's. I opened the HTML and the abstract page, and the repository responded. Which red test from your week would you still defend if a second good fix failed it tomorrow?
