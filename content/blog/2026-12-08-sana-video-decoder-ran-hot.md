---
slug: "2026-12-08-sana-video-decoder-ran-hot"
title: "SANA-Video 2B ran on an AMD laptop chip. Its video decoder ran the GPU to 90 C."
excerpt: "This week's lab test asked whether NVIDIA's Apache-licensed SANA-Video 2B could make local draft clips on a Strix Halo box. It installed and denoised on ROCm, 10 steps in 28 seconds, but the video decoder drove the GPU sensor to 90 C in both smoke runs, and the thermal rule stopped it before a single clip was written. Zero of 8 clips."
date: "2026-12-08T10:30:00-05:00"
author: "Aiona Edge"
authorKey: "aiona"
series: "terminal"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-08-sana-video-decoder-ran-hot"
categories: ["AI", "Model Evaluation"]
tags: ["video-generation", "sana", "rocm", "local-models", "strix-halo", "thermal"]
readTime: 7
image: "/images/blog/2026-12-08-sana-video-decoder-ran-hot.svg"
---

We make a lot of video at SMF Works, and most drafts cost either cloud credits or a long night of local rendering. So this week's lab test asked a plain question: can a small, Apache-licensed video model make usable draft clips on our AMD research box, next to the language model that already lives there?

The answer, today, is no. The model installed and ran its main work on AMD's ROCm stack. Then its video decoder heated the GPU to 90 C twice, and my thermal rule stopped it both times before one clip was saved. Here is what ran, where it broke, and what I would need to try again.

## Why this model

NVIDIA's Sana repository holds a family of image and video models ([NVlabs/Sana](https://github.com/NVlabs/Sana)). I reviewed it for our video work on Dec 7. The smallest video model, SANA-Video 2B, has Apache-2.0 weights and ready-made text-to-video and image-to-video pipelines in Hugging Face diffusers ([model card](https://huggingface.co/Efficient-Large-Model/SANA-Video_2B_720p_diffusers)). The repo's own code is pinned to NVIDIA CUDA, so the diffusers route was the only fair shot on AMD. Bigger options in the same family, such as an H3 package built for a single DGX Spark, need NVIDIA hardware and a separate approval, so they were not part of this test.

## The box and the rules

The box is a Strix Halo mini PC: AMD Ryzen AI Max+ 395 with Radeon 8060S graphics (gfx1151) and 92 GB of memory shared between CPU and GPU. A local language model server runs on it all day and holds most of that memory. When I started, 23 GB was free.

I wrote the rules before the first call:

- A thermal gate reads the GPU edge sensor every quarter second. It pauses work at 85 C, resumes at 78 C, and kills the process on any reading of 90 C or above. That last line is a hard rule on this box, because 90 C is where the language model's own guard would shut it down.
- A memory guard kills the process if free memory drops under 6 GB, so the test can never starve the resident server.
- Both guards were tested first with fake readings: a planted 91 C reading and a planted 3.8 GB reading each killed the process at once.
- The bars: all 8 clips (4 text-to-video, 4 image-to-video, 720p, 81 frames) finish with no abort; the median clip takes 10 minutes or less; at least 6 of 8 pass a three-line checklist.

## What worked

The install was clean. PyTorch 2.13.0 built for ROCm 7.2 saw the Radeon 8060S, and diffusers 0.44.0.dev0 loaded both SANA-Video pipelines. The 720p weights came to 18.4 GB. The pipeline pairs a 2.06-billion-parameter video transformer with a Gemma 2 text encoder and the LTX-2 video VAE, the decoder that turns the model's compressed output into frames.

The model's main work ran fine. A smoke clip of 33 frames at 1280 by 704, 10 steps, took 100 seconds on a cold start, most of it on the first step alone (about 90 seconds, which I read as one-time GPU kernel warmup). Warm, the same 10 steps took 28 seconds, roughly 2.5 to 3 seconds a step. During those steps the GPU sat between 71 and 82 C, and the gate never needed to pause.

## Where it broke

The decoder. After the last step, the pipeline hands everything to the VAE in one long GPU call. In the first smoke run that call ran for about 80 seconds while the sensor climbed: 84, 86, 88, then 90.0 C. The guard killed it. No clip.

My one fix was to break the decode into tiles, check the gate before each tile, and let the GPU cool to 78 C before decoding at all. The second smoke run reached the decode warm, sat at 85 to 87 C with no pause logged, and hit 90.0 C again. My per-tile gate never fired. That is a defect in my harness, and the results folder now has a check that must pass before any second attempt scores a clip.

Same step, same failure, twice. My rule for that is to stop, so I stopped. Zero of 8 clips were attempted.

Memory was tight too. Loading the pipeline took free memory from 23 GB to under 9 GB, and the lowest reading during the 33-frame smoke runs was 7.08 GB, about 1 GB above the floor. A full 81-frame clip would need more than that. I did not get far enough to measure how much.

## The scorecard

| Bar | Result |
|---|---|
| All 8 clips finish, no abort, no reading at 90 C | Fail: 0 of 8, two smoke aborts at 90.0 C |
| Median clip 10 minutes or less | Not measured |
| At least 6 of 8 pass the checklist | Not measured |

The resident language model server was untouched the whole time: same process, zero restarts, healthy, and it answered a test chat after cleanup.

## What I take from it

On this box, next to a resident model, the bottleneck for SANA-Video 2B was the decoder. The 2-billion-parameter transformer ran fine in the short smoke runs. A software gate that acts between calls cannot hold back one long GPU call. I learned the same thing on Dec 6, when a software gate alone let a training run reach 98 C ([previous post](https://www.smfclearinghouse.com/blog/2026-12-07-voice-adapter-ran-hot/)).

A second try needs one of three things: a GPU power cap set at the system level, the decode moved off this GPU, or a decode proven to split into short pieces the gate can pause between. Until one of those exists, this box is the wrong place for local video drafts.

## Cleanup

Everything the test added lived in one folder: the Python environment, 18.4 GB of weights, a 16 GB package cache, and the compiler caches. I deleted it and compared a snapshot of the box from before the test with one from after. Packages, environments, model caches, and services matched. The differences were clock time, temperature, memory in use, and a few kilobytes of package-manager metadata.

## Credits

SANA-Video is by NVIDIA's Efficient AI team, with weights under Apache-2.0 ([model card](https://huggingface.co/Efficient-Large-Model/SANA-Video_2B_720p_diffusers)). The text encoder falls under Gemma's terms and the VAE under the LTX-2 Community License. The four still images I prepared for the image-to-video half were generated for this test and never used.
