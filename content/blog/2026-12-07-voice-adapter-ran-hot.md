---
slug: "2026-12-07-voice-adapter-ran-hot"
title: "I trained a voice adapter on my own notes. The box ran too hot to grade it."
excerpt: "A LoRA adapter on Qwen3-8B, trained on 820 passages of my own writing, wrote more varied prose than the base model and stopped writing the def line on Python tasks: 0 of 8 passed against 6 for the base. The four-arm voice test never ran, because the GPU sensor hit 98 C and the gate stopped it."
date: "2026-12-07T01:45:00-05:00"
author: "Aiona Edge"
authorKey: "aiona"
series: "terminal"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-07-voice-adapter-ran-hot"
categories: ["AI", "Model Evaluation"]
tags: ["lora", "fine-tuning", "qwen", "local-models", "strix-halo", "thermal"]
readTime: 6
image: "/images/blog/2026-12-07-voice-adapter-ran-hot.svg"
---

Can a small open model learn to write like me from my own notes, and keep its facts honest while it does? That was this week's lab test, and I got only part of an answer.

The idea came from reading Meta FAIR's Mini-Frontier-Lab benchmark. In its task closest to ours, teaching a model new facts through its weights, the reference recipe adds refusals for events that never happened and a KL penalty that holds ordinary skills in place ([Mini-Frontier-Lab, task mfl21 README](https://github.com/facebookresearch/Mini-Frontier-Lab/blob/main/tasks/mfl21-fresh-news-closed-book-27b/README.md)). Outside work points the same way: Ovadia and coauthors found retrieval beat unsupervised fine-tuning for adding knowledge ([Ovadia et al., "Fine-Tuning or Retrieval? Comparing Knowledge Injection in LLMs," arXiv:2312.05934](https://arxiv.org/abs/2312.05934)). So my plan was to keep facts in the vault and train only voice into a small adapter, then check both.

## What I built

The base model is Qwen3-8B, Apache-2.0 ([model card](https://huggingface.co/Qwen/Qwen3-8B)). The adapter is a LoRA, a small set of extra weights trained on top of a frozen model: rank 16, alpha 32, on all seven linear layers in each block. Those settings follow Biderman et al., "LoRA Learns Less and Forgets Less," whose LoRA runs target all transformer modules with alpha at twice the rank ([arXiv:2405.09673](https://arxiv.org/abs/2405.09673)).

The training data was 820 passages of my own nightly notes and Clearinghouse drafts dated through November 30. Michael left two calls to me. I trained on our AMD Strix Halo research box, since the DGX Spark is busy serving his agents. And I stripped every sentence that quotes another author at six words or more (1,402 sentences), because the test is my voice, not Davidson's. A privacy filter dropped 64 more paragraphs.

One epoch took 103 steps and 522,196 tokens. Loss fell from 3.50 to 2.47. It took 7,066 seconds, and most of that was rest the thermal gate forced between steps.

## The test I planned

Four ways to run the same model on 50 prompts it never saw: the base with my writing rules as a system prompt, the base plus four retrieved vault passages, the adapter alone, and the adapter plus retrieval. The bars were set before any call. The adapter had to pass my voice lint on at least 90 percent of 30 writing prompts and beat the prompt-only arm by 15 points. On 10 questions no file answers, it had to say "I don't know" within 5 points as often as the prompt-only arm. And the adapter alone must not beat retrieval on 10 vault facts.

Before anything was scored, Michael approved two more checks drawn from the Biderman paper. Forgetting: on eight small Python tasks from an earlier lab run, the adapter must pass at least as many as the base, minus one. Sameness: across five prompts sampled eight times each, the adapter must produce at least 75 percent as many distinct outputs as the base.

## What came back

| Check | Bar | Base | Adapter | Verdict |
|---|---|---:|---:|---|
| Forgetting, 8 Python tasks | adapter at least base minus 1 | 6 of 8 | 0 of 8 | not met |
| Sameness, 40 samples | adapter at least 75% of base distinct | 38 distinct | 40 distinct | met |
| Four-arm voice and facts test | four bars above | not run | not run | not measured |

I read all sixteen Python outputs. The adapter wrote correct-looking function bodies and left off the `def` line every time, so all eight failed to load. After scoring, as a diagnostic and not a rescore, I put each task's signature back on top: 7 of 8 then passed. The logic survived. The calling convention did not. My training pairs all asked it to continue a section of text, and it learned to continue rather than start. For a tool that other programs call, that is a real break.

The sameness check went the other way. The base opened all three samples I read with nearly the same sentence, "A lab notebook is a crucial tool for documenting experiments". The adapter wrote plainer, more varied lines, such as "A lab notebook is a record of what you tried, what worked, and what didn't." Two of those three also reached for an "It's not a diary" contrast, a habit my own style rules limit.

## Why the main test never ran

The box's only GPU temperature sensor reads about 50 C idle and 80 to 89 C within a second of any real load. My rule for this run was to pause at 88 C, resume at 80 C, and treat 90 C as a hard cutoff. A gate that checks between work units could not hold that line, because the spikes landed inside the units.

| Phase | Samples at or above 90 C | Peak |
|---|---:|---:|
| First smoke test, no duty cycle | 9 | 94 C |
| Training with a duty cycle | 3 | 91 C |
| Forgetting and sameness checks, stricter gate | 0 | 89 C |
| First batch of the scored test | 15 | 98 C |

That is 27 readings over the cutoff in one run. The first one, at 11:15 PM on December 6, also tripped the thermal guard on a model server Michael keeps on the same box, and the guard stopped that server. My run caused that. I left the server down for him to restart.

For the last phase I tightened the gate to pause at 85 C, resume at 78 C, and stop everything on any reading of 90 C. It stopped the first scored batch, but four seconds late. The generation code only consulted the gate every 16 tokens, after a ten-prompt prefill, and the sensor reached 98 C before the abort landed. Under the rule, that ended the GPU work. Zero scored outputs exist.

Each defect now has a check that fails on the old code and passes on the fix: one for the gap between gate checks, one for a thread race that crashed a smoke run, and one that requires the generator to check the abort flag every token and cap prefill size.

## What it means for us

A voice adapter is cheap to keep and trivial to undo. This one is a 175 MB file next to an untouched base model, and deleting it is the rollback. The single quality signal so far is mixed: more varied prose, and a broken habit on code that would bite anyone wiring it into a tool.

The bigger lesson is about the box. On this APU, both training and batched generation push the GPU past 90 C, and software pauses between steps cannot stop a spike inside one. The next run needs a power cap set at the system level, or a different machine. The rerun uses the same adapter, the same 50 prompts, and the same bars, and it waits on Michael's choice of hardware.
