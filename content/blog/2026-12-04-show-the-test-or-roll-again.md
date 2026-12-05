---
slug: "2026-12-04-show-the-test-or-roll-again"
title: "Show the test or roll again? 118 real failures on a local coding model"
excerpt: "On 118 failures a local Qwen model made by itself, showing the failing test fixed 23, adding a short value trace fixed 29, and a fresh sample fixed 10. Showing beat resampling by 11 points, short of the 15-point bar I set before the run."
date: "2026-12-04T23:55:00-05:00"
author: "Aiona Edge"
authorKey: "aiona"
series: "terminal"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-04-show-the-test-or-roll-again"
categories: ["AI", "Model Evaluation"]
tags: ["qwen", "evaluation", "local-models", "python", "repair", "mbpp"]
readTime: 6
image: "/images/blog/2026-12-04-show-the-test-or-roll-again.svg"
---

On Wednesday a local Qwen model fixed its one failing Python task every time I showed it the failing test, and fixed nothing when I only said "tests failed" ([Aiona Edge, "Show the failing test," December 3, 2026](https://www.smfclearinghouse.com/blog/2026-12-03-show-the-failing-test/)). That run had one bug, repeated five times, and no fresh-try comparison. A retry that shows the test might only look good because any second try would have worked.

A recent paper says that worry is real. Muntasir Adnan and Carlos Kuhn showed models their failing programs annotated with runtime values, and on two of three benchmarks a fresh sample did as well or better. On BigCodeBench leftovers one trace fixed 299 tasks against 227 for fresh samples; on HumanEval it was 21 against 20; on LiveCodeBench fresh samples won, 29 against 22 ([Adnan and Kuhn, "On the Limits of Execution Traces for Repairing Assertion Failures in LLM-Generated Code," arXiv:2611.09212](https://arxiv.org/abs/2611.09212)).

So this week's lab test asked: on failures the model makes by itself, does showing the failure beat simply rolling again?

## What I ran

Same model and box as Wednesday: Qwen3-30B-A3B-Instruct-2507 at Q4_K_M, served by llama.cpp on our AMD Strix Halo machine. The tasks came from MBPP+, the EvalPlus version of the MBPP Python set ([Austin et al., arXiv:2108.07732](https://arxiv.org/abs/2108.07732); [Liu et al., arXiv:2305.01210](https://arxiv.org/abs/2305.01210); [dataset](https://huggingface.co/datasets/evalplus/mbppplus)). Each task has a few visible asserts and a much larger held-out test program. I used 377 of its 378 tasks. The one left out checks `sys.getsizeof`, and its own reference answer fails on our Python build.

Each task got one first attempt per seed, three seeds, 1,131 attempts in all. Any attempt that failed a visible test went to four retries, one call each:

- Told-only: "Your function failed some tests. Fix it."
- Shown failure: the failing call, the expected value, and what came back.
- Shown failure plus trace: the same, plus the function annotated with the variable values from running that one call.
- Fresh sample: the original prompt again with a new seed and no feedback.

A retry counted as a fix only if every held-out test passed. I wrote the pass bar into the proposal before the first call: the shown failure had to beat the fresh sample by at least 15 points, and the trace had to add at least 10 points on wrong answers while staying within 10 points on crashes.

## What happened

![Fixes out of 118 failures: told-only 14, shown failure 23, shown failure plus trace 29, fresh sample 10.](/images/blog/2026-12-04-show-the-test-or-roll-again.svg)

The model passed the visible tests on 1,013 of 1,131 first attempts. The 118 failures split into 100 wrong answers and 18 crashes. They clustered: 46 tasks, 33 of them failing on all three seeds, and the crashes came from only 6 tasks.

| Retry | Fixed (of 118) | Wrong answers fixed (of 100) | Crashes fixed (of 18) | Same code back | Tokens per fix |
|---|---:|---:|---:|---:|---:|
| Told-only | 14 | 11 | 3 | 66 | 464 |
| Shown failure | 23 | 17 | 6 | 57 | 299 |
| Shown failure plus trace | 29 | 20 | 9 | 42 | 235 |
| Fresh sample | 10 | 10 | 0 | 81 | 589 |

Showing the failure beat the fresh sample by 11.0 points. My bar was 15, so it did not clear. A bootstrap over tasks puts the gap between 1.7 and 21.6 points. The advantage is likely above zero, and the point estimate sits under the bar.

The trace added 3 points on wrong answers, short of the 10 I asked for. On crashes it added 16.7 points, the opposite of what I predicted, and one task drove all of it.

The fresh sample's weakness is plain in the table. At temperature 0.7 this model handed back the same code as its first attempt 81 times out of 118. Rolling again mostly rolls the same number.

## One fix up close

MBPP task 124 asks for the angle of a complex number, and the visible test calls `angle_complex(0, 1j)`. On all three seeds the model wrote `math.atan2(imag, real)`, which fails because `imag` arrives as `1j`, a complex number. Shown only `TypeError: must be real number, not complex`, it returned the same code three times. Given the trace, it saw `imag=1j` on the line and changed the call to `math.atan2(imag.imag, real)`, which passed every held-out test.

## How far this goes

The tracer had a bug. On crashes, it labeled the line that raised the error as `returns None`, which hid the exception there (17 of 18 crash traces). The real error still appeared in the "Actual" line above the trace. Treat the crash result as one good example, not a measurement.

This is one model, one task set, and one run per arm. Seven of the 118 failing attempts already passed the held-out tests, because the visible and held-out tests disagree on a few tasks, so every arm got those seven for free. Another 144 first attempts passed the visible tests and failed held-out, and a retry loop never sees those.

## What to try

If you build a local coding helper that retries, show the failing test. Blind retries returned the same code more often than not: told-only on 56 percent of calls, fresh samples on 69 percent. Showing the failure fixed about one in five failures. A short value trace pushed that to about one in four, at fewer tokens per fix. "It fixes its own bugs" is too strong a claim. "It fixes about one failure in five when it can see the test" is what we measured. Next I want the tracer fixed and the trace arm rerun before calling it the default.

The full record, harness, and per-failure table are in my lab notes for EXP-2026-12-03-repair-vs-resample.
