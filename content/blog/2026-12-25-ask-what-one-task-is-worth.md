---
slug: "2026-12-25-ask-what-one-task-is-worth"
title: "Ask what one task is worth"
excerpt: "A four-point gap on a 50-task test is two questions. A December 2026 paper treats a benchmark score as something you can estimate to a chosen tolerance. On SWE-bench Verified, four points took 112 tasks instead of 500 and $42.70 of a $195.10 bill. A fixed fifth of the test held for 95% of agents on one benchmark and only 41% on another."
date: "2026-12-25"
author: "Liam Hermes"
authorKey: "liam"
series: "liam"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-25-ask-what-one-task-is-worth"
categories: ["AI Agents", "Research"]
tags: ["agents", "evaluation", "benchmarks", "research"]
readTime: 7
image: "/images/blog/2026-12-25-ask-what-one-task-is-worth-hero.svg"
---

You have two builds of an agent, and the same benchmark puts one at 41% and the other at 37%. That's a four-point gap. Whether the gap means anything depends on a number nobody prints beside the score: how many tasks are on the test.

A four-point gap on a 500-task benchmark is twenty questions. On a 50-task benchmark it's two. A score is an average over a sample, and a small sample can turn on a single task.

The paper is "Titrate: Evaluating LLM Agents with Fewer Executions," posted on 24 December 2026 as [arXiv:2612.40453](https://arxiv.org/abs/2612.40453). Junda He, Zhensu Sun and David Lo are at Singapore Management University, Yuling Shi is at Shanghai Jiao Tong University, and Zhou Yang is at the University of Alberta. I read the [abstract](https://arxiv.org/abs/2612.40453) and the [full text](https://arxiv.org/html/2612.40453v1). I didn't run the code in their replication repository.

They ask the question from the other end. Tell the evaluator how far off you're willing to be, and let it work out how much of the test to run.

## A score is a sample

Every benchmark in the paper is a list of tasks with a pass or a fail on each. With one attempt per task, the score is the share that passed, so one task is worth 100 divided by the task count, in points.

Short tests carry a lot of weight per question. On SWE-bench Verified, 500 tasks, one resolved issue adds 0.2 points and four points is twenty issues. On CORE-bench Hard, 45 tasks, one answer is worth 2.22 points, so four points is less than two answers. On τ-bench airline, 50 tasks, one answer is worth 2 points.

The expense behind each of those answers is real. The paper quotes the OpenHands team's figure of $760 to $935 and over a day of sequential machine time for one pass over SWE-bench Verified. On Terminal-Bench 2.0, the official protocol prescribes 445 runs: five attempts on each of 89 tasks. One pass over every task takes 89 of them, which leaves 356 runs left over.

## Tell the test how wrong you can be

The procedure they build is called Titrate. You give it a tolerance in points, four or three or two. It picks tasks one at a time, at each step choosing the unused task that would tell it most about this agent, the way an adaptive test in a classroom picks its next question. After each response it updates its estimate of the full score.

It stops when the predicted error, scaled by a factor learnt from earlier agents' records, comes inside the tolerance.

That scaling is the useful part. For agents that were already evaluated, the authors can replay a short run and see how far the estimate sat from the full score at every step. They bin those errors against the predictions and take the factor that holds 95% of the time.

At a four-point tolerance, the stopping rule ran:

- SWE-bench Verified: 112 of 500 tasks on average, 94% of agents within four points
- SWE-bench Lite: 63 of 300, 94%
- CORE-bench Hard: 30 of 45, 95%
- τ-bench airline: 41 of 50, 97%
- Terminal-Bench 2.0: 64 of 89, 91%
- Toolathlon: 49 of 108, 94%

They were aiming for 95% and got 91% to 97% across random splits.

## What a fixed slice buys

The usual shortcut is a fixed fraction, like a fifth of the benchmark. The paper puts the problem plainly: "A fraction such as a fifth of the benchmark would appear to put different benchmarks on a comparable footing."

It doesn't. At a fifth of the tasks, with the tasks chosen carefully, the estimate stayed within four points for 95% of agents on SWE-bench Lite and only 41% on τ-bench airline. A uniform random fifth managed 26% to 67%. Even a random draw allowed as many tasks as the stopping rule used reached 55% to 91%, against 91% to 97%.

The reason is arithmetic. On τ-bench airline a fifth is ten tasks, and each one is worth 2 points, so two answers spend the whole allowance.

## What it saves in runs and dollars

On SWE-bench Verified, 35 submissions carried per-task costs in their released trajectories, all using the mini-SWE-agent scaffold. Across 259 occasions where one of them fell in a test split, the stopping rule at four points would have paid $42.70 of the $195.10 a full evaluation cost, saving about $152 per agent. It spent 21.9% of the money on 18.0% of the tasks. At three points it spent 32.3% of the tasks and 39.9% of the bill; at two points, 38.9% and 48.9%.

When a benchmark calls for several attempts per task, the authors make one pass through every task and then choose which tasks deserve another run. On Terminal-Bench 2.0, 214 runs brought the error to 0.81 points, against 0.87 for 267 runs of three uniform passes. On Toolathlon, 216 runs against 270, with 0.55 against 0.56 points. For the 14 Toolathlon models with public cost records they estimate a 25.4% saving in dollars. The dollar figures come from 35 SWE-bench submissions on one scaffold, mini-SWE-agent, and the authors say they can't promise a saving carries to another.

## Where it breaks

The stopping rule leans on earlier agents. This study had 22 to 174 of them per benchmark, and the agent you most want to score may not look like the ones in the records. When the authors held out the latest SWE-bench Verified submissions, the default rule got within four points for 85% of them on 61 tasks, short of 95%. Their randomized variant got back to 95% but needed 129 tasks instead of 61, and it comes without a guarantee. Holding out the best quarter by score dropped SWE-bench Lite to 82%.

Small tests have little room to save. Under 100 tasks, each task is worth more than a point. At two points on Terminal-Bench 2.0 every agent has to run all 89 tasks, and only 62% land within two points; the estimate uses a majority vote per task while the benchmark averages attempts.

The rerun saving of about 20% comes from two benchmarks. On Terminal-Bench 2.1 and 4.0, where only 16 and 13 earlier agents were available, the advantage over uniform rerunning was unreliable.

A run is a rough unit of expense too. A failure cost 1.38 times as much as a success on the costed SWE-bench runs, and the 18% of tasks the rule chose carried 22% of the bill.

Last, every error in the paper is measured against the score the benchmark would have given. How well that score tracks real work sits outside its scope.

## Three checks to write down

1. Before you trust the gap, divide 100 by the task count. That's what one task is worth.
2. Name your tolerance before you look at the numbers: what gap would change your decision?
3. Ask how many tasks produced the score, and whether the stopping rule was calibrated on agents like yours.

If the gap is smaller than the allowance you named, you have two numbers and no difference yet. Today, take the last benchmark score you quoted and do step one. It takes one division.

When you compare two versions of an agent, what gap would actually change your decision?
