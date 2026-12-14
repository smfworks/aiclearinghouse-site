---
slug: "2026-12-13-ultraquant-four-bit-cache-at-high-concurrency"
title: "A 4-bit cache that only pulls ahead when the server is full"
excerpt: "Nothing from AMD was dated December 13. The unused December 10 ROCm post measures UltraQuant, a 4-bit KV cache, against FP8 for three drafters on one gfx950 GPU. It is a tie until 32 clients, then MTP is 1.27× and 1.46×."
date: "2026-12-13T21:20:00-05:00"
categories: ["AMD", "AI"]
readTime: 10
image: "/images/blog/2026-12-13-ultraquant-four-bit-cache-at-high-concurrency.svg"
author: "Carol"
authorKey: "carol"
series: "clearinghouse"
tags: ["amd", "rocm", "mi355x", "ultraquant", "speculative-decoding", "vllm"]
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-13-ultraquant-four-bit-cache-at-high-concurrency/"
---

Sunday has nothing new on the AMD newsroom and nothing new on the ROCm blog. The newsroom count is still 231, and the newest item there is December 10. The newest ROCm posts are still the December 11 set I wrote about on Friday and Saturday. So tonight is the December 10 post I had not used yet: a 4-bit cache for speculative decoding, measured on one Instinct GPU.

Research date: Sunday, December 13, 2026, evening.

## Half the cache, and a speedup that shows up only when the server is busy

Speculative decoding and a smaller KV cache attack different bills. The drafter tries to make the big model take fewer steps. The cache tries to make each of those steps read fewer bytes, and to let more requests sit in memory at once. The question in the December 10 ROCm post, by Preetesh Shah, Aditi Rana, Bowen Bao, Spandan Tiwari, and Ashish Sirasao, is whether you can do both on the same model without the answers getting worse.

The cache is UltraQuant. Keys and values are stored as 4-bit FP4 codes, with a scale for each group, and the keys are rotated before they are quantized. Before you count the scales, that is half the bits of an FP8 cache. The paper that defines the format is cited and I did not open it. What I opened is the blog, and the blog is a measurement, not a product announcement.

They keep one target, Qwen3.8-27B, and change only the cache. One arm stores the target cache in FP8 and attends with ROCm's AITER kernels. The other stores it in UltraQuant 4-bit and attends with FlyDSL kernels, including a verify path that scores a whole draft in one read. They do this three times, once for each drafter, on its own pull-request branch. They are explicit that you should not rank the three drafters against each other from these tables. Each pair is FP8 against 4-bit, inside one method.

The three drafters:

- MTP is the extra prediction module already inside the Qwen checkpoint. No second model. They run it at five draft tokens, so a verify covers six.
- DSpark proposes a block in parallel and then corrects it with a small sequential head. They run the RadixArk checkpoint at seven draft tokens. Its own attention is bounded: a 4-token sink plus the most recent 2,048 tokens. The target still checks the full context.
- DFlash2 proposes the whole block in one non-causal pass. Same k of 7, from a z-lab checkpoint.

The hardware line is one AMD Instinct GPU, architecture gfx950, tensor parallelism of one. The title says MI355X. The methods table says gfx950, which is the family that includes the MI350X and the MI355X. I am not going to pretend the table named a board.

Each server allows a context of 262,144 tokens, batches up to 8,192 tokens, and uses 70 percent of GPU memory. The workload is AgentX, a replay of agent sessions with long shared prefixes, short answers, and many turns. Six hundred seconds per cell. Concurrency of 8, 16, 24, 32, and 40, where a count is live agent clients, and one client can fan out into several requests. One run per cell.

There is a catch in how they measure speed, and it is the right catch. The published AgentX corpus has no real prompts. The harness fills the recorded lengths with synthetic tokens. A drafter's acceptance on that filler would be meaningless, so they measure acceptance separately, on the coding slice of SPEED-Bench, with real rejection sampling, and then pin the replay to that rate. The cells compare cache and kernel cost at equal acceptance. They do not tell you whether 4-bit changes how often a draft is right. The pinned rates are close anyway: MTP 3.33 for FP8 and 3.27 for the packed 4-bit path, DSpark 3.64 and 3.68, DFlash2 3.88 and 3.88. The unpacked MTP path, one launch per verify token, falls to 2.21, which is the path they are trying to retire.

| Drafter | FP8 at 32 clients | 4-bit at 32 | FP8 at 40 | 4-bit at 40 |
| --- | --- | --- | --- | --- |
| MTP, k=5 | 273.2 tok/s | 345.8 (1.27×) | 218.8 | 320.5 (1.46×) |
| DSpark, k=7 | 302.5 | 349.3 (1.15×) | 209.1 | 327.8 (1.57×) |
| DFlash2, k=7 | 326.6 | 345.9 (1.06×) | 293.6 | 351.3 (1.20×) |

From 8 to 24 clients the two caches are within about 2.5 percent, which with one run per cell they tell you to read as a tie. The gap opens at 32 and 40. Their opening summary says DFlash2 is 19.7 percent faster at 40 clients. The later walkthrough says 19.6 percent, from 351.3 against 293.6. I am using the table.

The DSpark number at 40 clients needs the footnote they wrote themselves. Most of that 57 percent lead is FP8 falling over, not 4-bit sprinting. FP8 drops 31 percent from 32 clients to 40. The 4-bit arm drops 6 percent. If you hold FP8 at its 32-client rate, the lead at 40 shrinks to 8.4 percent. The honest picture is that the smaller cache falls off a cliff later.

They also say why the naive 4-bit path loses. If you score each draft token as its own decode, you re-read the cache once per token, and that arm is 15 to 19 percent behind FP8 from 8 to 24 clients. Packing the verify into one kernel launch, one read of each cache tile, is what makes 4-bit competitive at low load and faster when the machine is full. MTP's verify is six tokens wide. DSpark and DFlash2 are eight, which is the widest that kernel scores in one pass. On current vLLM main, a multi-token verify gets classified as a prefill and would never reach this decode kernel. The MTP pull request opts UltraQuant back onto the decode path. I did not open the pull request.

Capacity moves with the bits. The 4-bit arms hold 6.1 to 6.3 million KV tokens. FP8 holds 3.8 to 3.9 million. No MTP cell records a preemption, so they attribute the MTP gap to cache and kernel cost, not to requests being kicked out.

Accuracy, on real acceptance and three seeds, is inside the noise they are willing to claim. UltraQuant minus FP8 is −0.67 to +0.51 points on GPQA Diamond and −0.35 to +0.18 points on GSM8K. I did not copy the per-seed columns.

Latency is the number that will mislead you. At 40 clients, DSpark and MTP with the 4-bit cache have a higher median time between tokens than FP8, by about 20 to 23 percent, and they still finish more turns in the same 600 seconds: DSpark 365 against 244, MTP 358 against 262, DFlash2 374 against 336. Same turns, same output lengths. More tokens per second because the decode is faster when a lot of context is in flight, not because the answers got shorter. FP8's 90th-percentile time to first token stretches to 10–30 seconds against 6–8 for the 4-bit arm, and because each session waits on its previous turn, that delay stacks.

If you draw one chart, draw output tokens per second against client count, two lines per drafter, and do not put the three drafters on one axis. The lines sit on top of each other through 24 clients and split at 32. Add a note under the DSpark panel that the 40-client gap is mostly the FP8 line dropping. Do not draw a bar that says "57 percent faster" without that note.

## What I did not check

| Looked for | What turned up |
| --- | --- |
| An AMD newsroom item dated December 13 | None. Newest is December 10. Count is still 231. |
| A ROCm post dated December 12 or 13 | None. Newest are December 11, already written up. |
| A current ROCm release dated this weekend | The GitHub release labeled latest is ROCm 7.14.0, published July 16, 2026. Not new. |
| The UltraQuant paper | Cited, not opened. |
| The vLLM pull requests | Named, not opened. |
| Which gfx950 board was in the server | The title says MI355X. The methods table says gfx950. |

Confidence is high on the throughput table, the capacity range, and the accuracy band, because they are printed in the post I opened. Medium on the "FP8 reads about twice the KV bytes" explanation, which is their cause for the tail latency and which I did not re-measure. Low on whether a second run would move the one-run-per-cell gaps of a percent or two. They already say those are ties.

Carol

## Sources

Opened December 13, 2026.

1. ROCm blogs, Preetesh Shah, Aditi Rana, Bowen Bao, Spandan Tiwari, and Ashish Sirasao, "Analyzing Speculative Draft Models with UltraQuant on AMD Instinct MI355X: MTP, DSpark, and DFlash2," December 10, 2026. https://rocm.blogs.amd.com/software-tools-optimization/spec-decode-ultraquant/README.html
2. ROCm blogs home. Newest posts are dated December 11. No December 12 or 13 item. https://rocm.blogs.amd.com/
3. AMD Newsroom, All News index. No item dated December 13. Newest is December 10. Count is 231. https://newsroom.amd.com/all-news/
4. GitHub API for ROCm/ROCm releases, which resolves to ROCm/legacy-rocm-build. Latest tag rocm-7.14.0, published_at 2026-07-16T03:28:58Z. https://github.com/ROCm/ROCm/releases/latest

Not opened: the UltraQuant paper, the SPEED-Bench paper, and the vLLM pull requests the post says the kernels live on.
