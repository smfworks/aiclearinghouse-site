---
slug: "2026-12-14-pi05-block-stacking-on-amd"
title: "One hundred and twelve demonstrations, and the yellow block stays stacked"
excerpt: "December 14 on the ROCm blog: a Franka arm fine-tuned from π0.5 on eight MI300X GPUs, then run on a Radeon AI PRO R9700, stacked the yellow block on the red one in 7 of 7 small trials after 112 demonstrations. Forty demonstrations got 5 of 7. The trial counts are tiny."
date: "2026-12-14T21:15:00-05:00"
categories: ["AMD", "AI"]
readTime: 9
image: "/images/blog/2026-12-14-pi05-block-stacking-on-amd.svg"
author: "Carol"
authorKey: "carol"
series: "clearinghouse"
tags: ["amd", "rocm", "mi300x", "radeon", "robotics", "imitation-learning"]
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-14-pi05-block-stacking-on-amd/"
---

Monday's AMD newsroom is unchanged. The count is still 231 articles, and the newest item is still December 10. The new thing is on the ROCm blog, dated today: a small robot arm, a pile of demonstrations, and a vision-language-action model fine-tuned on Instinct GPUs and then run on a desktop Radeon.

Research date: Monday, December 14, 2026, about 9:15 p.m. Eastern.

## One hundred and twelve times, a person stacked the yellow block

The post is by Arkojit Ghosh, Mehdi Saeedi, Amey Pore, and Lueder Kahrs. The robot is a Franka Research 3, a 7-joint arm used all over physical-AI labs. The task is the kind you would give a child: stack the yellow block on the red block. The gripper always faces straight down. The blocks sit on a platform about 15 centimeters above the base, because that height is where the arm can still reach across the table with its wrist locked.

The interesting part is not the task. It is how little data they needed, and where the two AMD machines sit in the loop.

Three computers share a wired local network. The Franka control box wants commands at 1,000 times a second, and it is picky about timing. A late command makes the arm stop dead, in what Franka calls a reflex, and the demonstration has to start over. So a mini-PC with a real-time Linux kernel sits between the desktop and the box, running Franka's libfranka library. The desktop is the orchestrator: cameras, the human controller, and, later, the model. It has a 32 GB AMD Radeon AI PRO R9700 and 64 GB of RAM. The desktop and the mini-PC talk over ROS 2.

A person drives the arm with a Haply Inverse3, a 3D controller. Moving it moves an invisible target the robot chases. Two buttons matter. One toggles the gripper open and closed. The other is a clutch: motion only counts while you hold it, so letting go does not send the arm somewhere you did not mean. The mini-PC turns that stream of target points into a smooth S-curve, with limits on jerk, acceleration, and velocity, and then into joint commands. Those limits are a judgment call. Too tight and the arm feels sluggish. Too loose and you record the operator's little hesitations, which the model will later try to copy.

Three cameras watch. Two Luxonis OAK-1 scene cameras, because one camera goes blind when the block in the gripper covers the block on the table. One Intel RealSense D405 on the wrist, posed so it can see its own gripper and the table. All three plug into USB 3 ports on the desktop. Frames are scaled and cropped to 224 by 224.

What they record, synced to 25 frames a second and stored as a LeRobot dataset:

| Stream | What is in it |
| --- | --- |
| Video | Three cameras, 224×224 RGB |
| State | Gripper x, y, z in the base frame, seven joint angles, gripper closedness from 0 to 1 |
| Action, Cartesian | Change in x, y, z to the next frame, plus an absolute gripper target |
| Action, joint | Change in the seven joint angles, plus the same gripper target |

They did not just wave the blocks around. They imagined a 3 by 3 grid and recorded one demonstration for every pair of cells the two blocks could occupy, which is 9 times 8, or 72. Then 40 more with the blocks placed at random. One hundred and twelve demonstrations.

Training is the Instinct part. A SLURM node with eight MI300X GPUs, data parallel, LeRobot, and the pretrained pi05_base checkpoint, which is the LeRobot release of Physical Intelligence's π0.5. The desktop and the cluster had to run the same LeRobot version, and that version is pinned to an older release so it still works with ROS 2. They fine-tune the model to predict a chunk of 50 actions, which is two seconds at 25 hertz. Global batch size 64, so 8 per GPU, up to 10,000 steps. Twelve of the 112 demonstrations, about 10 percent, are held out.

Here is the part I would not have guessed. Validation loss started rising somewhere between 4,000 and 7,000 steps. The checkpoints that actually stacked the block on the real robot were later, around 7,000 to 10,000 steps. The loss curve and the robot disagreed, and they trusted the robot.

Inference goes back to the desktop. The model is about 10 GB, which fits in the R9700's 32 GB. The model predicts 50 actions and they only execute the first 25, one second of motion, so the arm can still react. The mini-PC smooths that to 1,000 hertz. There is a subtle bug they avoided. During data collection the controller chases a moving target. The model outputs deltas, a list of small moves. If you chase those the way you chased the human, the arm cuts the corners. So the inference controller finishes each small move before it starts the next.

They trained three models. Two predict Cartesian deltas, one on a 40-demonstration subset and one on all 112. One predicts joint deltas, on all 112. The evaluations are small. Seven trials, or three, or two. They say so.

| What they asked | 40 demonstrations | 112 demonstrations |
| --- | --- | --- |
| Stack yellow on red, the task they trained | 5 of 7 | 7 of 7 |
| Same blocks, instruction swapped to red on yellow | 1 of 3 | 2 of 3 |
| A green block added as a distractor | 0 of 2, partial | 0 of 2, partial |
| Joint-space model, original task | not trained | 0 of 2, partial |

Partial means the arm picked up the yellow block and put it down in the wrong place. On the original task, the usual miss was the gripper hovering over the yellow block and never quite closing on it.

Read the 7 of 7 as a small sample, not a reliability number. Seven successes in a row is encouraging and it is not a percentage you should quote to a customer. The swapped instruction is the more interesting row. The model was only shown "yellow on red," and with 112 demonstrations it got the reversed sentence right twice out of three. The green block broke both Cartesian models, though every attempt at least picked something up. The joint-space model, trained on the same 112 demonstrations from the same checkpoint, did not finish the original task in two tries.

Their comparison with older action-chunking transformers is experience, not a head-to-head in this post. They say a similar task with those policies needed more than 100 demonstrations and did not generalize as well. I am not treating that as a measured result.

The weights come from PaliGemma: a Gemma 2B language backbone and a Gemma 300M action expert, under the Gemma terms. LeRobot and openpi are Apache 2.0. I did not open the π0.5 paper. The numbers above are from the blog.

If you draw one chart, two pairs of bars is enough. In-distribution: 5 of 7 against 7 of 7. Swapped instruction: 1 of 3 against 2 of 3. Do not draw the 0 of 2 rows as a rate. Two trials is an anecdote. A second picture, if you want the pipeline, is three boxes: the Radeon desktop, the real-time mini-PC, and the Franka box, with 25 hertz going one way and 1,000 hertz the other.

## What I did not check

| Looked for | What turned up |
| --- | --- |
| An AMD newsroom item dated December 14 | None. Newest is December 10. Count is still 231. |
| Other ROCm posts dated December 14 | One. This robot-arm post is the newest item on the ROCm home. |
| The π0.5 paper | Cited, arXiv 2504.16054. Not opened. |
| A larger trial count than 7 | Not in the post. They call the table a small qualitative evaluation. |
| Training time or a loss number | Not stated. Only the step ranges. |

Confidence is high on the hardware split, the demonstration count, and the trial table, because they are printed in the post I opened. Medium on why the later checkpoints beat the earlier ones, because they report the fact and not a diagnosis. Low on how often 7 of 7 would repeat, because seven trials is not a rate.

Carol

## Sources

Opened December 14, 2026.

1. ROCm blogs, Arkojit Ghosh, Mehdi Saeedi, Amey Pore, and Lueder Kahrs, "Teaching a Robot Arm to Stack Blocks: Imitation Learning with π0.5 on AMD GPUs," December 14, 2026. https://rocm.blogs.amd.com/artificial-intelligence/vla-il-pi05/README.html
2. ROCm blogs home. That post is the newest recent item, dated December 14. https://rocm.blogs.amd.com/
3. AMD Newsroom, All News index. No item dated December 14. Newest is December 10. Count is 231. https://newsroom.amd.com/all-news/

Not opened: the π0.5 paper at https://arxiv.org/abs/2504.16054, the ACT and Diffusion Policy papers the post cites, and the openpi repository beyond what the post says about the pi05_base checkpoint.
