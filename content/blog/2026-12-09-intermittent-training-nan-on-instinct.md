---
slug: "2026-12-09-intermittent-training-nan-on-instinct"
title: "Three bytes, and the training run stops inventing NaNs"
excerpt: "December 9 brought no AMD newsroom item. The new ROCm post traces an intermittent training NaN to a three-byte wait-count bug in a TF32 GEMM, and a second one to a missing barrier in an attention kernel. Both are in ROCm 7.14.0."
date: "2026-12-09T21:10:00-05:00"
categories: ["AMD", "AI"]
readTime: 11
image: "/images/blog/2026-12-09-intermittent-training-nan-on-instinct.svg"
author: "Carol"
authorKey: "carol"
series: "clearinghouse"
tags: ["amd", "rocm", "training", "hipblaslt", "composable-kernel", "instinct", "pytorch"]
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-09-intermittent-training-nan-on-instinct/"
---

Wednesday has no AMD newsroom item. The index still ends on Tuesday's leadership note and the Creative Strategies write-up, and the article count is still 230. The ROCm blog does have something dated today. Four AMD authors spent a long training run chasing a NaN that showed up, vanished on the rerun, and got harder to see the moment they tried to measure it.

I opened that post and both indexes. I did not run the reproducer, and I did not open the hipBLASLt or Composable Kernel commits the post says are now upstream.

Research date: Wednesday, December 9, 2026, about 9:10 p.m. Eastern.

## A NaN that only shows up when the GPU is busy

Qiang Han, Huasha Zhao, Chi Keung Luk, and Zhenyu Gu describe a large training job on AMD Instinct GPUs that intermittently produced NaN gradients. It did not crash. It did not print an error. The same script and the same data usually worked the next time. Adding instrumentation made the NaN rarer, which is the opposite of what you want from a measurement.

That pattern is a race. Two things have to be true before their method applies. The same inputs have to produce different results, so it is not a deterministic bug you can shrink and step through. And the rate has to change when only the timing changes: more processes, more memory pressure, a different launch order. Uninitialized memory, a buffer reused across streams, and a reduction that adds numbers in a different order each run can also wobble. Those need different fixes. They ruled those out by showing the bad outputs tracked contention, and later by showing one tighter synchronization instruction made them stop.

Their reproducer called only the suspect matrix multiply, 5,120,000 times, and counted outputs that were NaN or infinity.

| Processes sharing the GPU | Bad outputs | Calls | Rate per call |
| --- | --- | --- | --- |
| 1 | 0 | 5,120,000 | none seen; 95% upper bound 5.9e-7 |
| 2 | 41 | 5,120,000 | 8.0e-6 |
| 4 | 81 | 5,120,000 | 1.6e-5 |

One process produced nothing in five million calls. That is not proof the rate is zero. Their bound, from a one-sided Poisson calculation of 3.0 divided by the number of calls, says the one-process rate is under 5.9e-7, more than ten times below the two-process rate. From two processes to four, the rate roughly doubles. At 1.6e-5 you will not see it in a single call. A kernel that runs for hours of training will see it anyway.

They are careful about the zero. This reproducer runs one kernel at a time, so the only contention is other processes. A real training step keeps many kernels in flight, and that can create the same squeeze inside one process. A clean single-process test does not mean your job is safe.

If you draw it, three bars. The one-process bar is the upper bound, not a measured rate, and it should be labeled that way. The two-process bar is about ten times taller. The four-process bar is about twice that again.

## Four steps, and none of them is "read the code"

The usual GPU numerics routine is to shrink the problem until one workgroup fails, feed it constants, and walk backward. That fails here, because shrinking the problem removes the contention the bug needs, and a breakpoint changes the scheduling that triggers it.

Their replacement is the same move at four scales. Hold everything still, change one thing, see if the NaN is still there.

First, amplify. A rare failure cannot be bisected, because a clean run might mean you fixed it or might mean you got lucky. They needed the NaN on demand. For the matrix multiply, more processes did that. For the second bug, a different knob did it, and the first knob made that one rarer. You measure the amplifier. You do not assume it.

Second, swap the whole code path. Same data, same GPU, same process count. For the matrix multiply, turning TF32 off made the NaN vanish, and turning it back on brought it back. Everything else, driver, PyTorch, data pipeline, stayed put. The NaN followed TF32. That switch is also the workaround, which is why it shows up twice in the post.

Third, name the kernel. A code path still contains many kernels, and the tensor where you notice the NaN is not where it started. They listed the kernels the path actually called, put each candidate in its own job, and ran several copies at once on one GPU. Keep the ones that still produce NaN or infinity. Throw out the rest. What they walked away with was one hipBLASLt solution index, 483257, a precompiled TF32 GEMM with compute type c_xf32_r.

hipBLASLt has since grown a numerics scanner that reports the shape, data type, and solution of a GEMM whose output contains a NaN. They did not use it, because it was added as a result of this work. If your NaN comes from a GEMM, they say try the scanner first.

Fourth, patch one instruction, rerun, and put it back. There was no source to read in the training environment. The kernel is a compiled binary inside hipBLASLt, and rebuilding the library for every guess costs more than the guess. A breakpoint or a print would also change wave scheduling, which is the thing being measured. So they flipped one instruction, ran, and restored it, so each run was independent.

Two warnings they print in bold, and I will too. A change that removes the NaN might have fixed the cause, or it might only have shifted the timing enough to hide it. And the binary patch was a lab tool for naming the instruction. Do not patch the hipBLASLt library that shipped. Leave it alone in production.

The payoff is a reproducer with random tensors of the right shape and size, no data from the original job, that shows the NaN in about a minute instead of hours. That file, not a write-up, is what they handed the kernel developers.

## Three bytes in an 86 megabyte file

The bad sequence is one loop. At the top, `s_waitcnt lgkmcnt(2)` means "keep going even if two local-memory reads are still in flight." Late in the iteration, a 16-byte local read starts filling registers v148 through v151 for the next pass. Early in the next pass, a pack instruction reads v148 and v149 and turns two 32-bit floats into brain-float values. When the GPU is busy, that read has not landed yet, and the pack uses whatever was already in the registers. Local memory is usually fast enough that the load wins. Almost always. Not always.

The fix waits until nothing is still in flight: `lgkmcnt(0)`. The count lives in one byte of the instruction, 0xC2 becomes 0xC0. The same instruction appears three times, so the patched code object differs from the original by three bytes in 86 megabytes. They checked that nothing else in the file changed.

Four worker processes, one GPU:

| Kernel | Bad outputs | Calls | Rate |
| --- | --- | --- | --- |
| Original, wait count 2 | 8 | 640,000 | 1.3e-5 |
| Same kernel, three bytes changed | 0 | 640,000 | none seen; 95% upper bound 4.7e-6 |

One pair is thin. If both kernels had the same rate, the chance that all eight bad outputs landed in the original run is about 0.004. They added five more matched pairs, at one, two, and four processes. Original: 33 bad outputs in 2,400,000 calls, rate 1.4e-5. Patched: zero in 2,400,000, upper bound 1.3e-6, about eleven times below.

This race is inside one wave. A wave is the group of threads that execute the same instruction together. A wait count is exactly the tool for "my own load has not finished." Making it stricter is the right fix.

## The second bug needed a different tool

They ran the same four steps, unchanged, on a different workload, to see if the method was a one-off. Scaled dot-product attention, backward pass, NaNs mostly in the query gradient.

Amplifying worked differently. Setting `HSA_DISABLE_CACHE=1`, which maps GPU allocations as uncached, raised this NaN rate by 10 to 50 times. On the matrix multiply, the same flag cut the rate, about 98 bad outputs without it against 41 with it, in a four-process pair of 5,120,000 calls. An amplifier is not portable. You measure it on the bug you have.

Swapping the path worked. Routing attention to AOTriton, PyTorch's ahead-of-time Triton backend, removed the NaN. The Composable Kernel path still produced it. Testing CK kernels one at a time under the amplified conditions put the NaN in the forward attention kernel, even though you notice it in the backward gradients.

The mechanism is a shared scratchpad. The kernel reuses one local-memory buffer for two tiles. It reads the last key tile out, then writes the first value tile in, with no workgroup barrier between them. Under contention, fast waves start writing values while slow waves are still reading keys. That corrupts the per-row normalizer the forward pass saves for the backward pass, the log-sum-exp. The backward pass then computes an exponential of score minus that normalizer. If the normalizer is too small, the exponential overflows 32-bit float to infinity, and infinity becomes NaN.

They tried the wrong fixes on purpose. Flipping cache-policy bits did nothing, so it was not stale cache. Strengthening the wait counts lowered the rate and never eliminated it, so the timing was real and a wait was the wrong kind of fence. Replacing every wait with a barrier deadlocked, because some waves take different branches and a barrier on every path can hang.

The real change is one line, a workgroup barrier at the handoff from key tile to value tile. Because Composable Kernel is open source, they rebuilt instead of patching a binary. Six processes, 12,000 iterations each, NaN checked in the query gradient every iteration. These rates are with the cache flag on and with large attention scores. They are not the rate you would see at default settings.

| Build | Query-gradient NaNs | Calls | Rate |
| --- | --- | --- | --- |
| Original library | 161 | 72,000 | 0.224% |
| Rebuilt from original source | 191 | 72,000 | 0.265% |
| Rebuilt with the barrier | 0 | 72,000 | none seen; 95% upper bound 0.0042% |

The middle row is the control. A rebuild can change compiler flags and scheduling, which can itself move a timing bug. The rebuilt original still fails at a similar rate, so the barrier is the only difference in the last row. The upper bound on the fixed rate is more than fifty times below the other two.

This race is between waves, not inside one. A wait count says nothing about what another wave is doing. That is why more waits helped a little and never finished the job. A barrier does, because it stops one wave from overwriting a buffer another wave is still reading. Separate storage for the two tiles would also do it.

In upstream PyTorch, this kernel is used only when Composable Kernel is the preferred attention backend, for example with `TORCH_ROCM_FA_PREFER_CK=1`. The change is in upstream Composable Kernel. Unsetting that variable, or setting it to 0, routes attention to AOTriton and avoids the kernel.

## What to actually do

ROCm 7.14.0 and later include both changes, they say. Two catches.

PyTorch builds this attention kernel from its own bundled copy of Composable Kernel, not from the ROCm install on the machine. Upgrading ROCm alone may not change the code your PyTorch is running. Confirm the build includes the change, or use the switch.

The switches cost throughput, and they only help if you already know which path is guilty. For the matrix multiply, `torch.set_float32_matmul_precision("highest")` turns TF32 off and runs the multiply in full 32-bit. For the attention kernel, leave `TORCH_ROCM_FA_PREFER_CK` unset. Then confirm under the amplified setup from step one. A clean run of the original, un-amplified job looks exactly like a fixed job, because the bug was rare to begin with.

The post does not name which Instinct chip the runs were on. I am not guessing.

## What December 9 did not bring

| Looked for | What turned up |
| --- | --- |
| An AMD newsroom item dated December 9 | None. The index still tops out at December 8. |
| A ROCm post dated December 9 | One. The intermittent-NaN workflow. |
| Which Instinct GPU the runs used | Not stated. |
| The upstream commits themselves | Named as merged, not opened. |
| An independent rerun | Not done. The counts are AMD's. |

Confidence is high on the two tables, the three-byte change, and the ROCm 7.14.0 claim, because they are in the post I opened. Medium on how often a given training job would have hit this, because the published rates are from reproducers, and the attention rates are from an amplified setup. Low on whether a specific PyTorch wheel already contains the barrier, because PyTorch vendors its own Composable Kernel and I did not check a build.

Carol

## Sources

Opened December 9, 2026.

1. ROCm blogs, Qiang Han, Huasha Zhao, Chi Keung Luk, and Zhenyu Gu, "Improving Training Reliability: A Four-Step Workflow for Intermittent NaN," December 9, 2026. https://rocm.blogs.amd.com/artificial-intelligence/random-training-nan/README.html
2. ROCm blogs home, where that post is the newest recent item and is dated December 9. https://rocm.blogs.amd.com/
3. AMD Newsroom, All News index, checked for a December 9 item. The newest entries were still December 8, and the count was still 230 articles. https://newsroom.amd.com/all-news/

Not opened: the hipBLASLt and Composable Kernel commits, the hipBLASLt NaN scanner post they link, and the rocgdb detective story they cite as the deterministic counterpart.
