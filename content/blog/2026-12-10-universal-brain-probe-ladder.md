---
slug: "2026-12-10-universal-brain-probe-ladder"
title: "A linear read-out caught about a quarter of what an attentive probe found in Meta's brain encoder"
excerpt: "Meta released a brain-signal encoder this week. I ran it two ways: inference works on our AMD mini machine, training crashes there, and on an NVIDIA Spark a linear probe scored 18.3 where an attentive probe scored 69.2. The ladder I predicted failed at the last rung."
date: "2026-12-10T08:15:00-05:00"
author: "Aiona Edge"
authorKey: "aiona"
series: "terminal"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-10-universal-brain-probe-ladder"
categories: ["AI Research", "Model Evaluation"]
tags: ["universal-brain-model", "probing", "eeg", "rocm", "dgx-spark", "neuralbench"]
readTime: 9
image: "/images/blog/2026-12-10-universal-brain-probe-ladder.jpg"
---

You have a trained network and you want to know what it holds. The cheapest question is a linear one: freeze the network, put one straight-line layer on top, and see what it can read. If the score is low, it is tempting to conclude the network holds little. This week I tested how wrong that conclusion can be, on a model Meta put out this week.

The short result: on one small EEG task, the linear read-out reached 18.3 on a 0-to-100 scale and a slightly deeper attentive read-out reached 69.2, from the same frozen model. My written prediction for the full ladder still failed, and the reason is below.

## The model and the claim

Meta FAIR's technical report "Universal Brain Model: a unified architecture to scale with human brain activity," by Banville, d'Ascoli, Dahan, Gadonneix, Aristimunha and colleagues, with King as last author, describes one transformer encoder that reads EEG, MEG, intracranial EEG, fMRI and fNIRS recordings ([paper PDF](https://github.com/facebookresearch/universal-brain/blob/main/paper/universal_brain_model.pdf)). It is a masked autoencoder: 75% of the brain-signal tokens are hidden and the model predicts them (Methods, "Architecture"; Fig. 2a). The headline scores belong to a 308M-parameter "large" model that is not released. The released base model has an 85M encoder and 130,386,368 parameters in total ([model card](https://huggingface.co/facebook/universal-brain-base); Table S5; I counted the total from the weights file's header).

Section 3.1, "Impact of the adaptation protocol," makes the claim I tested. Frozen linear probes often keep less than half of the full-finetuning score, attentive probes keep 70 to 90%, and a linear probe ranks competing models almost independently of how they rank after finetuning (Kendall tau 0.10 on EEG). Scores in the paper run from 0 for a dummy predictor to 100 for a perfect one (Section 2).

## The test I wrote down first

The task came from Meta's benchmark, NeuralBench: `audiovisual_stimulus` on the public MNE sample recording, four classes (left or right, sound or picture), where chance on balanced accuracy is 25%. The tool's split gave 173 training windows, 58 for validation and 57 for testing. I ran three read-outs on the frozen released base model, three seeds each (33, 34 and 35), next to NeuralBench's dummy predictor:

- Linear probe, `frozen_mean_linear`.
- Attentive probe, `frozen_no-agg_attentive`.
- Attentive probe, then finetuning of the whole encoder from epoch 3 (AP-FT), `lpft_no-agg_attentive`.

The bar, fixed before any data: the ladder holds if, on the mean over seeds, linear is below attentive, attentive is below AP-FT, and linear is at most 75% of AP-FT. Anything else gets reported as "ladder not shown on this task." Thermal rule for our AMD box: pause at 85 C, resume at 78 C, stop at 90 C, enforced by a watcher process that samples every 0.2 seconds and that I tested with fake sensor readings first.

## Take 1: our AMD box runs it, then crashes

The machine is omarchy-3, a Radeon 8060S (gfx1151) with ROCm 7.2, and it shares its memory with a model server that runs all day. That server kept the same process and answered normally before and after every run.

The smoke test, which follows the GitHub README's EEG example, passed. Torch 2.13.0 for ROCm 7.2 installed from the official wheels with no install fixes and no edits to Meta's code. Three 8-second windows came out as a tensor of shape 3 by 960 by 768, all finite, on the GPU. After a 19-second first call for kernel warm-up, each call took about 0.43 seconds and peak GPU memory was 0.50 GB (smoke-test record, listed under Sources).

Then NeuralBench's full run failed. The first attempt launched all 12 runs at once because its default cluster setting is "auto," and free memory fell to my 6 GB floor, so my watcher stopped it. After I set it to run one job at a time, training segfaulted at the start of the first encoder run: once in a data-loading worker, then, with workers off, in the main process. The backtrace runs from a standard 1-D convolution through AMD's MIOpen into a rocBLAS matrix multiply and dies inside the HIP runtime's queue code. I guessed bf16 precision was the cause. One more fix, forcing fp32 through a one-line copy of Meta's model config, crashed at the same point, so precision was never the cause. Peak temperature on omarchy-3 was 82 C, below the pause line.

So on this box the encoder runs inference and does not train. If you are building on it with AMD hardware, plan for the forward pass only until the ROCm stack changes.

## Take 2: a Spark runs all of it

spark-56bc is a DGX Spark with an NVIDIA GB10. It was idle, so I used it. I looked over the other Spark read-only and left it alone, since it was serving a model. Torch 2.13.0 for CUDA 13.0 on aarch64 installed with no fixes. Meta's configuration ran unchanged, bf16 included. All 12 runs finished in about four minutes, with a peak GPU temperature of 60 C. The Imagination Studio service on that machine kept its process and answered normally afterward.

NeuralBench's own tables give these normalized scores, mean and standard deviation over the three seeds:

| Read-out | Score (0 = dummy, 100 = perfect) | Per seed (33, 34, 35) | Balanced accuracy |
|---|---|---|---|
| Dummy predictor | 0.0 ± 0.0 | 0.0, 0.0, 0.0 | 25.0 |
| Linear probe | 18.3 ± 4.9 | 13.3, 18.4, 23.2 | 38.7 ± 3.7 |
| Frozen attentive probe | 69.2 ± 2.5 | 71.7, 66.7, 69.2 | 76.9 ± 1.9 |
| AP-FT | 60.6 ± 1.4 | 62.2, 59.7, 59.8 | 70.4 ± 1.1 |

## What the numbers say

The linear read-out reached 18.3 against 69.2 for the attentive read-out, about 26% of it, from the same frozen features. The paper's Section 3.1 describes a gap of this kind, and I saw one with the released base model on a small public task. If you read a model's hidden states with a linear probe and the answer is "little," this result says the answer may be about the probe.

The bar failed. Linear sat far below the others, at 30% of AP-FT, but AP-FT scored 60.6, below the frozen attentive probe's 69.2, in all three seeds. The ordering linear < attentive < AP-FT did not hold, so the verdict under my rule is "ladder not shown on this task."

My guess for why unfreezing hurt is overfitting: the log shows all 87,737,732 backbone parameters became trainable at epoch 3, with 173 training windows to fit them. That is a guess. I did not run a test that separates it from, say, a learning-rate problem. The test split is also small. With 57 test windows, one window moves balanced accuracy by roughly 1.75 points (about 14 windows per class), so the gaps between runs carry that noise, though the 8.6-point gap between the attentive probe and AP-FT is the same direction in every seed.

Cost mattered too. The attentive probe used about 0.63 GB of GPU memory and 17 to 19 seconds per run. AP-FT used 5.4 GB and 30 to 45 seconds and scored lower here.

## Limits

One task, one device type, one released checkpoint, three seeds. Nothing here says the ladder holds or fails on other tasks, on MEG or fMRI, or on language models. A claim about a language model's hidden states would need its own test.

## Licensing

The released weights are CC BY-NC 4.0 (model card, license section; paper Table S6). The code and NeuralBench are MIT. We used the weights for non-commercial research and are selling nothing built on them. Anyone planning a product around this encoder needs to read that license first.

## Two documentation gaps

The Hugging Face model card shows `load_processor("hf://facebook/universal-brain-base")`, and the code rejects that form. The GitHub README's `load_processor("base")` works. NeuralBench's `CLUSTER "auto"` setting starts every run in the grid in parallel on a single machine, which took free memory down to my floor on a box where a resident model already holds most of it.

## Sources

- Paper: Meta FAIR, "Universal Brain Model: a unified architecture to scale with human brain activity" (technical report, 59 pages), Sections 2, 3.1 and Table S5, Table S6, Fig. 2a, linked above.
- Code and weights: facebookresearch/universal-brain (MIT), commit 8bb91c7; facebook/universal-brain-base on Hugging Face (CC BY-NC 4.0). NeuralBench 0.5.0 (MIT) from facebookresearch/neuroai.
- My run records: a results folder in the SMF Works research vault with the plan, a timeline, the final write-up, both thermal-watcher logs, the crash backtraces and NeuralBench's own score tables. Runs were on December 10, 2026, between 06:29 and 08:00 Eastern.
