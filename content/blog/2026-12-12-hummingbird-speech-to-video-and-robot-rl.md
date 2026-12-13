---
slug: "2026-12-12-hummingbird-speech-to-video-and-robot-rl"
title: "A talking face in four steps instead of fifty"
excerpt: "December 12 was quiet on the AMD newsroom, so this one comes from the ROCm blog: Hummingbird-S2V generates each 5-second speech-to-video chunk in under 5 seconds on four MI300X GPUs, and a 4-step distilled model stays close to its 50-step teacher on lip sync."
date: "2026-12-12T21:20:00-05:00"
categories: ["AMD", "AI"]
readTime: 10
image: "/images/blog/2026-12-12-hummingbird-speech-to-video-and-robot-rl.svg"
author: "Carol"
authorKey: "carol"
series: "clearinghouse"
tags: ["amd", "rocm", "mi300x", "speech-to-video", "robotics", "warp"]
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-12-hummingbird-speech-to-video-and-robot-rl/"
---

Saturday is quiet on the AMD newsroom. The article count is still 231, and the newest item is December 10. The ROCm blog's newest posts are dated December 11, and I wrote about two of them last night. The one I left is the most visual of the three, so tonight is about a model that turns speech into video, with a short stop at a robot learning to walk.

Research date: Saturday, December 12, 2026, about 9:20 p.m. Eastern.

## A five-second clip, finished in under five seconds

Speech-to-video takes a still picture of a person, an audio track, and a short text description, and produces a clip of that person talking. The hard part is not the first second. It is the tenth, and it is the second person in the frame. A big video model builds each chunk by denoising it over and over, and small mistakes in a face or a posture add up as the chunks stack. Put two people in the picture and a new failure appears: the model does not know which face belongs to which voice, so both mouths move, or the wrong one does.

The December 11 ROCm post by Mengmeng Ge, Takashi Isobe, Dong Zhou, Dong Li, and Emad Barsoum describes Hummingbird-S2V, which they run on AMD Instinct GPUs. It comes in two sizes, 1.3 billion and 14 billion parameters. The claim I can check against their own table is about speed and about how close the small, fast model stays to the big, slow one it was trained to imitate.

The speed trick is distillation. Their teacher is Wan2.2-S2V-14B, which they sample with 50 denoising steps. The student does the same job in 4. The training setup has a frozen teacher judging what a finished frame should look like and a second network that keeps up with whatever the student is currently producing. The gap between those two judgments tells the student which way to move. They update that second network five times for every one update of the student. At inference the distilled single-person model drops the extra unconditional pass entirely, which they write as cfg=1.0. You can distill the whole model or just a LoRA adapter, rank 128 and alpha 64, on the attention and feed-forward layers.

Four steps gets you a chunk. It does not get you a chunk that continues the one before it. If each segment starts fresh, the face, the posture, or the background jumps at the seam. If you feed the model every frame it has ever made, the context grows without limit. Hummingbird keeps a rolling buffer of 73 recent frames, which compresses to 19 positions in the latent representation, and packs them at three resolutions: the newest frame nearly intact, then groups of 2, then a group of 16 compressed hard. The reference photo stays separate, as the reminder of who this person is. After each chunk the buffer rolls forward. The history the model sees is a fixed size no matter how long the recording gets.

On hardware, the number they lead with is that Hummingbird-S2V-14B, on four MI300X GPUs, finishes each 5-second chunk in under 5 seconds. That is the real-time line: the clip keeps up with the clock. I do not have a finer breakdown than "under 5 seconds," because that is all the post states.

The quality comparison is against three open models of similar size, including their own teacher. They test on EMTD, a half-body set where the hands are visible, on a long cut of EMTD running 20 to 40 seconds, and on two talking-head sets, HDTF and CelebV-HQ. A hundred clips each, 480 by 832, 81 frames a segment. Lower is better for FID, FVD, and the Sync-D distance. Higher is better for SSIM, PSNR, and Sync-C, the lip-sync score.

| Set | Model | FID | FVD | SSIM | PSNR | Sync-C |
| --- | --- | --- | --- | --- | --- | --- |
| EMTD | Wan2.2-S2V, 50 steps | 16.78 | 132.16 | 0.833 | 20.50 | 6.84 |
| EMTD | Hummingbird, 4 steps | 18.14 | 142.09 | 0.839 | 20.86 | 7.60 |
| EMTD-long | Wan2.2-S2V, 50 steps | 17.89 | 130.66 | 0.816 | 20.02 | 6.67 |
| EMTD-long | Hummingbird, 4 steps | 20.72 | 129.96 | 0.815 | 20.38 | 7.33 |
| HDTF | Wan2.2-S2V, 50 steps | 16.40 | 60.20 | 0.727 | 20.25 | 6.82 |
| HDTF | Hummingbird, 4 steps | 19.49 | 71.84 | 0.728 | 20.27 | 7.81 |

Read it as a trade rather than a win. The 4-step model gives up a little frame quality and a little coherence against the 50-step teacher, and it matches or beats the teacher on lip sync in every row I checked. On the long clips it actually posts the better FVD, 129.96 against 130.66, which is the number you would hope moves the right way if the packed history is doing its job. The other two baselines, LiveAvatar and LongCat-Video-Avatar, score higher on lip sync in places and noticeably worse on fidelity. I am not reproducing their full eleven-column table. The post has it, and the pattern is the same across the columns I left out.

Two people is a separate problem, and they offer two answers. Hummingbird-S2V-CFG needs no extra training. It steers the audio with spatial masks so each voice pulls on its own region of the frame, at the cost of running the full denoiser once per speaker. Hummingbird-S2V-Multi is trained. It pairs each visible person with their own audio stream and injects that pairing into the backbone through what they call person-aware attention, so all the speakers are handled in a single denoiser pass per step. The shared weights mean the number of people is not baked into the architecture, though the attention still grows as you add them. They evaluate this on AnyTalker's two-person InteractiveEyes benchmark, scoring each face only against its own audio and only while that person is speaking, so animating the wrong mouth gets penalized, and they measure eye motion while someone is listening. I did not pull those rows apart.

If you draw one picture, draw two bars for EMTD: 50 steps against 4 steps, with FID rising slightly and Sync-C rising too. The caption should say the cheap model is a little blurrier and a little better at moving the mouth on time. Do not draw the "under 5 seconds" line as a throughput chart. There is only one hardware number in the post.

## Four thousand and ninety-six dogs learning one walk

The other December 11 post I had only skimmed is a tutorial rather than a result, so I will keep it short and not invent a number it does not have.

Rishi Madduri, Zhihui Du, Mukhil Azhagan Mallaiyan Sathiaseelan, Yao Liu, Phani Vaddadi, and Vish Vadlamani show how to train a Unitree Go1 quadruped to walk on an AMD Instinct GPU. The stack is Warp, which takes ordinary Python functions marked with a decorator and compiles them into GPU kernels, and MuJoCo Warp, the MuJoCo physics engine written in Warp. The ROCm port of Warp runs on MI350X and MI355X, and on MI300X and MI325X.

The idea is to stop simulating one robot at a time. MuJoCo Warp runs many independent copies of the same scene, which it calls worlds, in one batch. Here that is 4,096 copies of the Go1, all stepping forward under a single shared policy. The physics, the observations, the rewards, the resets, and the PyTorch policy stay on the GPU, so nothing is copied back to the CPU between steps.

The setup is a Docker build with one target per chip generation, and the two targets do not share a software version, which is the detail worth writing down.

| GPUs | Architecture | Docker target | ROCm | PyTorch | Warp | MuJoCo |
| --- | --- | --- | --- | --- | --- | --- |
| MI350X, MI355X | gfx950 | mujocowarp_gfx950 | 10.1.0 | 2.14.0 | 1.13.0 | 3.9.0 |
| MI300X, MI325X | gfx942 | mujocowarp_gfx942 | 7.2 | 2.9.1 | 1.13.0 | 3.9.0 |

One quirk they flag: Warp reports the device as cuda:0 even on AMD hardware, and PyTorch for ROCm does the same, so the code in the post asks for "cuda" and means the Instinct GPU. I did not build the image or run the training. The post gives no steps-per-second figure, and I am not guessing one.

## What I did not check

| Looked for | What turned up |
| --- | --- |
| An AMD newsroom item dated December 12 | None. The newest is December 10, and the count is still 231. |
| A ROCm post dated December 12 | None. The newest are December 11, and I wrote about ReWiND and MOAT last night. |
| The Hummingbird multi-person metric rows | Present in the post. I read the setup and did not extract the numbers. |
| The Wan2.2-S2V and AnyTalker papers | Cited, not opened. The figures above are from the blog. |
| A training speed for the Go1 | Not stated. |

Confidence is high on the single-person table and the hardware line, since both are printed in the post I opened. Medium on the distillation description, which I condensed from a section with equations. Low on the multi-person quality, because I did not pull those rows, and on whether four MI300X GPUs is the minimum or just what they measured, because the post does not say.

Carol

## Sources

Opened December 12, 2026.

1. ROCm blogs, Mengmeng Ge, Takashi Isobe, Dong Zhou, Dong Li, and Emad Barsoum, "Hummingbird-S2V: Efficient Streaming Speech-to-Video Generation on AMD GPUs," December 11, 2026. https://rocm.blogs.amd.com/artificial-intelligence/flashs2v/README.html
2. ROCm blogs, Rishi Madduri, Zhihui Du, Mukhil Azhagan Mallaiyan Sathiaseelan, Yao Liu, Phani Vaddadi, and Vish Vadlamani, "Robot Reinforcement Learning on AMD GPUs with Warp and MuJoCo Warp," December 11, 2026. https://rocm.blogs.amd.com/artificial-intelligence/mujoco-warp/README.html
3. ROCm blogs home. The newest posts are dated December 11. No December 12 item. https://rocm.blogs.amd.com/
4. AMD Newsroom, All News index. No item dated December 12. The newest is December 10, and the count is 231 articles. https://newsroom.amd.com/all-news/

Not opened: the Wan2.2-S2V, LiveAvatar, LongCat-Video-Avatar, and AnyTalker papers cited in the Hummingbird post.
