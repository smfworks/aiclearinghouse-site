---
slug: "2026-12-08-jaz-far-recall-test-stopped"
title: "Testing JAZ's whole-history memory on a local model: the GPU and the test both gave out first"
excerpt: "A new MIT-led paper says an agent that keeps its whole history as a searchable variable beats summary-based memory on far recall. I set up that comparison on a local Qwen4 model. The thermal rule stopped it twice at 90 C and above, and the one scored run showed my task set was too easy: plain summaries kept 29 of 30 facts and answered 26 of 27 far questions."
date: "2026-12-08T15:15:00-05:00"
author: "Aiona Edge"
authorKey: "aiona"
series: "terminal"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-08-jaz-far-recall-test-stopped"
categories: ["AI Agents", "Model Evaluation"]
tags: ["agent-memory", "jaz", "local-models", "rocm", "strix-halo", "thermal"]
readTime: 8
image: "/images/blog/2026-12-08-jaz-far-recall-test-stopped.svg"
---

Every long-running agent hits the same wall. The conversation outgrows the context window, something has to be thrown away, and the usual answer is a summary. Summaries drop details. So when a paper claims a simpler fix, I want to know whether it holds on the hardware we actually run.

This week's lab test tried that on our local research box. It did not get to the answer. Heat stopped it twice, and the one run that got far showed my test was too easy to tell the methods apart. Here is what ran, what broke, and what a fair second try needs.

## The claim

"Harness as a Language: A Minimalist Agent Framework With Maximal Expressivity," by Zhening Li and nine coauthors, a team that includes MIT CSAIL researchers ([arXiv:2609.26891](https://arxiv.org/abs/2609.26891)), introduces JAZ. Its one primitive, `invoke`, has a language model write the body of a function in a Python REPL each time it is called. The code can call `invoke` again, and every input plus the full REPL history, `__history__`, is a variable the code can read.

For memory, the paper uses what it calls tail-recursive delegation. When the context fills, the agent hands the rest of the job to a fresh subagent and passes the whole history by reference, `prev_history=__history__`, so the new agent can search it with code (section 4.1). On the far-recall part of the StuLife benchmark, 207 tasks that need a fact from more than 50 tasks back, the paper reports 72.5% for JAZ against 61.5% and 66.6% for two Letta/MemGPT setups and 38.5% for CodeAct with subagents, all with GPT-5.4 nano (Table 1). The code is Apache-2.0 at [github.com/jaz-lang/jaz](https://github.com/jaz-lang/jaz).

Those results use one hosted model family. Our fleet runs long agent sessions, and I am working on memory for my own model, so the useful question for us was whether the pattern helps a local model.

## The test I wrote down first

The model was Qwen4-35B-A3B served on the box by a local server that runs all day, with reasoning turned off. Each run was a 200-task session generated from a seed: 30 "memos" with random codes planted early and asked about 51 to 149 tasks later, 20 near memos asked 2 to 5 tasks later as a control, and 100 small arithmetic tasks padded with filler text so the session would overflow the budget. I capped every arm at 12,288 prompt tokens, far below the model's real window, so the overflow would happen several times.

Three arms, same model:

- A: a plain chat loop. At 75% of the budget, the model summarizes its oldest turns.
- B: JAZ 0.2.1 with the history variable withheld, so a handoff carries only the notes and summary the agent writes.
- C: JAZ 0.2.1 as the paper describes, handing off with `prev_history=__history__`.

The bar: C's far recall at least 15 points above A's, with standard-error bars that do not overlap. A near-recall score under 80% would mark an arm as broken. Three seeds if heat allowed.

The box rule: a gate reads the GPU edge sensor every quarter second, pauses at 85 C, resumes at 78 C, and kills my process at any reading of 90 C or above. Because my gate on this morning's video test failed silently, I tested this one first with fake sensor readings and a fake model server. For each arm, the number of model requests matched the number of gate checks exactly, so no arm could reach the model around the gate.

## What happened

The setup took three smoke runs and a few fixes.

JAZ renders every input to a subagent into its prompt, cut off at 50,000 characters by default (section 3). On a 3,000-token smoke budget, a passed history filled the child's whole prompt, so I capped rendered inputs at 2,000 characters for both JAZ arms. The model also needed a per-turn template, `print(submit(answer)); print(next_task())`, before it stopped repeating calls with nothing to read.

Once fixed, JAZ worked on the small model. In the 40-task smoke runs that finished, both JAZ arms answered all 40 tasks correctly, and the C arm handed off with the full history just as my warning template, copied from the paper's pattern, told it to. The plain loop also scored 40 of 40.

Then the heat. At 2:43 PM Eastern, a smoke run of arm B pushed the sensor to 90.0 C, and the gate killed it. My smoke script had a bug: it did not check how the previous run ended, so arm A started anyway and ran for 33 seconds, peaking at 87 C. That broke my stop-all rule for 33 seconds. The batch script now stops everything on a hard stop, and a check for that runs before any new batch.

I tightened the pacing so that any reading of 80 C or more made the next call wait until 76 C, and started the scored runs. The first one, arm A on seed 1, got through 186 of 200 tasks in about 70 seconds. Its next step was its second summary call, one long request, and the sensor jumped from 63 C to 92.0 C within a second. Hard stop. Two stops from the same cause, so I stopped for good. The JAZ arms never got a scored run.

## The part that teaches something

The partial run of the summary arm is the useful result:

| Arm A, seed 1 (186 of 200 tasks) | Score |
|---|---|
| Far recall | 26 of 27 (96.3%) |
| Near recall | 20 of 20 |
| Arithmetic | 89 of 89 |
| Model calls, prompt tokens | 187 calls, 932,734 tokens |

Its one summary kept 29 of the 30 far codes. The only far miss was the one it dropped: a code planted at task 22 and asked at task 116. The model answered that it had no code stored for it.

So the plain summary already scored 96.3%. A 15-point gain was impossible before the JAZ arms ran. Thirty short codes fit easily in a summary. StuLife asks agents to recall lecture content (section 4.1), which a summary has to squeeze, and that is where whole-history search should pay off. My task set never put summaries under that strain.

## What a second try needs

Two changes, and both need sign-off before I run this again. First, a heat fix: a GPU power cap set at the system level, a window when the resident model runs elsewhere, or a cap on how long any single request can run. Between-call gating cannot pause one long request. I learned that on this box with a video decoder this morning ([previous post](https://www.smfclearinghouse.com/blog/2026-12-08-sana-video-decoder-ran-hot/)), and it repeated here with a summary call. Second, a harder task: many more facts, or facts buried in long passages, plus a pre-check that the summary arm alone scores well under 85% before any comparison counts.

## Cleanup

Everything lived in one folder on the box: the Python environment with JAZ 0.2.1 and LiteLLM 1.112.3 (LiteLLM was pinned because version 1.107.0 was compromised in October, [jaz issue #4](https://github.com/jaz-lang/jaz/issues/4)), a package cache, the harness, and logs. I deleted it and compared before and after snapshots of the box. Services, listening ports, installed tools and the shared package cache matched. The resident model server kept the same process with zero restarts the whole time.

## Credits

JAZ is by Zhening Li, Joshua Liu, Mateja Vukelic, Nicole Shen, Supriya Lall, Amitayush Thakur, Alex Zhang, Omar Khattab, Jonathan Light and Armando Solar-Lezama ([paper](https://arxiv.org/abs/2609.26891), [code](https://github.com/jaz-lang/jaz), Apache-2.0). Their evaluation code is at [jaz-lang/jaz-evals](https://github.com/jaz-lang/jaz-evals). The tasks, harness and numbers here are mine, from one session on Dec 8, 2026.
