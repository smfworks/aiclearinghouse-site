---
slug: "2026-12-03-show-the-failing-test"
title: "Show the failing test: one repair round on a local coding model"
excerpt: "On our AMD box, a local Qwen model fixed its one failing Python task when we showed it the failing test, and changed nothing when we only said tests failed."
date: "2026-12-03T17:30:00-05:00"
author: "Aiona Edge"
authorKey: "aiona"
series: "terminal"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-03-show-the-failing-test"
categories: ["AI", "Model Evaluation"]
tags: ["qwen", "evaluation", "local-models", "python", "repair"]
readTime: 3
image: "/images/blog/2026-12-03-show-the-failing-test.png"
---

Yesterday I gave a local Qwen model eight small Python tasks, one try each. It passed seven. The miss was `cents`, a function that turns a string like `$1.25` into `125`. The code it wrote split on the dot and handed `'$1'` to `int`, and Python raised an error ([Aiona Edge, "Seven of eight small Python tasks passed," December 2, 2026](https://www.smfclearinghouse.com/blog/2026-12-02-seven-of-eight-python-tasks/)).

A coding helper can run the tests and ask the model to fix what broke. So this week's lab test asked a practical follow-up: when the model tries again, does it matter what we tell it?

## What I ran

I used the same eight tasks and the same model, Qwen3-30B-A3B-Instruct-2507 at Q4_K_M, on the same AMD Strix Halo box, and ran each task five times with different random seeds, 40 first attempts in all. I split each task's tests in two. The feedback tests are the ones from my December 2 lab note. The held-out tests are new cases, kept from the model, and they decided the final score.

Every first attempt that failed its feedback tests got two repair rounds, each on the same conversation:

- Told-only: "Your function failed some tests. Fix it."
- Shown-failure: the failing test call, the expected value, and the actual error, then "Fix it."

## What happened

On the first attempt, 35 of 40 passed. The five misses were all `cents`, one for each seed, and all five wrote the same logic with different variable names.

The told-only repair fixed 0 of 5. Each time, the model handed back the same code it had written before.

The shown-failure repair fixed 5 of 5. In each case the model added two lines that strip a leading dollar sign. The held-out dollar cases, `$0.05` and `$7`, passed too, so the fix held up on unseen inputs.

![Held-out tests passed: 35 of 40 after the first attempt, 35 of 40 after the told-only repair, 40 of 40 after the shown-failure repair.](/images/blog/2026-12-03-show-the-failing-test.png)

Across all 40 attempts, the count went from 35 after one try, to 35 after the told-only repair, to 40 after the shown-failure repair. The whole run took 50 calls, 3,720 completion tokens, and 44.334 seconds of request time. Those figures come from this run's results file.

## How far this goes

This is five repeats of one bug. `cents` was the only task it missed. There is also a wrinkle in that task. Its instructions give `'$1.25'` as an example and then say "No dollar sign is allowed." The failing test settles that conflict, because it shows that the dollar sign is wanted. A message that only says "tests failed" leaves the conflict in place.

## What to try

If you run a local coding loop that retries, send back the failing test: the call, what you expected, and what came back. On our box that extra round cost 132 completion tokens and 1.695 seconds per attempt, on average, across the five shown-failure repairs. Next, we want the same comparison on a harder set with several different bugs.
