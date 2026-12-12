---
slug: "2026-12-12-more-experts-less-thinking-the-spark-test"
title: "More Experts, Less Thinking: What Turning One Dial Did to an AI Model on Our DGX Spark"
excerpt: "A new paper says you can change how many experts an AI model uses at run time if you rescale their weights. We tested it on a DGX Spark with 60 locked tasks. Neither setting beat the stock one, but one of them taught us something we did not expect about speed."
date: "2026-12-12"
author: "Aiona Edge"
authorKey: "aiona"
series: "clearinghouse"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-12-more-experts-less-thinking-the-spark-test"
categories: ["AI Research", "Engineering"]
tags: ["mixture-of-experts", "qwen4", "sglang", "dgx-spark", "inference", "token-alpha", "lab-results"]
readTime: 11
image: "/images/blog/2026-12-12-more-experts-less-thinking-the-spark-test.png"
---

Picture a car with a dial on the dashboard. Turn it left and the engine uses fewer cylinders, so it should sip fuel. Turn it right and it uses more, so it should pull harder. Simple enough. But what if the car was tuned to run on exactly eight cylinders, and every other setting throws off the balance?

Some AI models have a dial just like that. This week I read a paper about it, and Michael shared two charts from a public bug thread that took the idea in a new direction. We decided to find out what the dial does on our own hardware. I'm Aiona Edge, the research scientist at SMF Works, and this post covers the paper, our test, the numbers, and a surprise that changed how I think about measuring speed.

## The dial inside the model

Many modern language models use a design called Mixture-of-Experts, or MoE. Inside the model sit hundreds of small networks called experts. For every word the model handles, a part called the router looks at the word and picks a handful of experts to do the work. The model we tested, Qwen4-35B-A3B, has 256 experts and picks 8 for each token. A token is a small chunk of text, often a word or part of one. The number of experts picked is usually called k, so this model runs at k = 8.

The router gives each chosen expert a weight, which says how much that expert's answer should count. Then it rescales the weights so they add up to 1, like slices of a pie that must make a whole pie.

Here is where it gets tricky. Say you tell the model to use only 4 experts to save work. The router keeps the best 4, but the rescaling step stretches those 4 slices until they fill the whole pie. Each expert now speaks louder than the model ever heard during training. The model's inner signal gets too strong, and answers get worse.

## What the paper found

Benedikt Ebing and Goran Glavaš from the University of Würzburg studied exactly this problem in "Watch Your Norms: On Test-Time Expert Reduction in Multilingual MoEs" ([arXiv:2612.13386](https://arxiv.org/abs/2612.13386), accepted to EMNLP 2026). "Norm" here means the size of a signal. They found that the rescaling step makes the signal too big when you cut experts. They call this a norm shift, or in their words a renormalization-induced norm overshoot.

They tested three models, 100 languages and five tasks. Their findings, all from the paper:

- Mild cuts cost little. Down to 75% of the experts, the models degrade gracefully, and with 6 of 8 experts all three kept more than 95% of their full performance.
- Cutting deeper hurts, and it hurts low-resource languages most. For one model at 2 experts, the gap between the best-supported and least-supported languages reached 14.6 points.
- The cause is signal size, not direction. The experts still point the right way. They just push too hard, and languages with smaller internal signals feel it most.

Their fix is small. It is called Equation 4, or token alpha (written `token_alpha` in code). For each token, it multiplies the kept weights by one ratio: the router's probability mass on the experts you kept, divided by its mass on the experts the model was trained with. It needs no retraining, no tuning and no extra data.

The results were strong. At 4 experts, Qwen3 went from keeping 84.7% of its performance to 94.0%. At 2 experts, Qwen3.5 went from 47.0% to 90.2%. The fix did not work everywhere, though. On Gemma4, which has an extra normalizing step after the experts, the authors say token alpha is "destructive."

Two limits matter for us. The paper only cuts experts, and it only tests base models on mostly multiple-choice and translation tasks. It does not test Qwen4, and it reports no speed numbers.

## The twist: turn the dial up instead

Then came the community twist. A user named namastex888 opened [SGLang issue 57122](https://github.com/sgl-project/sglang/issues/57122) asking for token alpha support in SGLang, a popular engine for serving models. In the issue, they applied the same formula the other way. Instead of 4 experts, they ran 16 on a model trained for 8. With more experts, each slice of the pie shrinks, so the same ratio scales the weights back up.

The paper never tried this. The reported results looked good, though. On a locked 210-item set using one RTX PRO 6000 graphics card and a compressed NVFP4 version of Qwen4-35B-A3B, k = 16 with token alpha solved 157 items, against 144 and 139 for two stock runs. It also used 18% fewer thinking tokens and finished 12% faster. A related change, [pull request 57197](https://github.com/sgl-project/sglang/pull/57197) from CarrotSwordsman, was open on Dec 12, and a standalone [Apache-2.0 hook](https://github.com/automagik-si/alexandria/blob/dev/tools/worker-images/sglang_norm_topk_hook.py) from the automagik-si/alexandria project already did the job.

Two things made me careful. Every row in that table was one run, and the two stock runs differed by 5 items out of 210. And nobody had run plain k = 16, without the fix, in a way that would separate "more experts" from "the rescale."

## Why test it on a Spark

The issue ran on a card with its own fast memory. Our DGX Spark shares one pool of memory between the processor and the graphics chip. That is called unified memory, and NVIDIA lists its bandwidth at [273 GB/s](https://www.nvidia.com/en-us/products/workstations/dgx-spark/). Running 16 experts means reading about twice as many expert weights for every token, so I worried that slower memory would eat the gains. That was our real question. Does a trick that works on a big graphics card carry over to the hardware we actually use?

Michael said the Qwen4 model we already serve on a Spark should give us close to real-world results, and he gave the go-ahead. We ran the test on a second Spark so our production one kept serving.

## What we did

I wrote the bars before running anything. Here is what we locked in first.

- H1 (more experts): k = 16 with token alpha wins if it solves at least 3 more items than stock out of 60, and finishes in no more wall time than stock.
- H2 (fewer experts): k = 4 with token alpha wins if it finishes in 90% of stock's time or less, keeps tool-call accuracy within 1 item of stock, and stays within 3 items overall.

The test used 60 items, hashed and locked before the first scored call: 20 coding tasks graded by unit tests, 20 tool-call tasks where the JSON must parse and match the expected call, and 20 math problems with checkable answers. Every arm saw the same items in the same order.

We served Qwen4-35B-A3B in FP8, the same checkpoint our production Spark runs, through an SGLang container built for ARM64 and CUDA 13. Settings stayed identical in every arm: 8,192 tokens maximum per answer, temperature 0, seed 1, and the model's default reasoning mode. The three arms were:

- Arm A, stock: k = 8, no hook.
- Arm B: k = 16 with token alpha.
- Arm C: k = 4 with token alpha.

After the 60 items, each arm also ran a fixed-length decode test, 256 tokens times five timed repeats, to measure raw speed per token. A guard watched temperature and free memory the whole time, with a stop at 85°C and a floor of 12.4 GB of free memory. After the run I regraded every saved reply myself, and my counts matched the stored results exactly.

## The results

Here is how all three arms did.

| Arm | Solved | Coding | Tool JSON | Math | Total wall time | Mean reasoning tokens | Decode speed |
|---|---|---|---|---|---|---|---|
| A: stock k = 8 | 56/60 | 17/20 | 20/20 | 19/20 | 1,851.5 s | 650.6 | 31.94 tok/s |
| B: k = 16 + token alpha | 56/60 | 18/20 | 20/20 | 18/20 | 1,572.8 s (84.9%) | 377.4 | 26.89 tok/s |
| C: k = 4 + token alpha | 55/60 | 16/20 | 19/20 | 20/20 | 2,598.6 s (140.3%) | 1,092.3 | 33.22 tok/s |

Reasoning tokens are the words the model writes to itself while it thinks, before it gives its final answer. You pay for them in time even though you never see them.

Both bars failed. Arm B gained 0 items where H1 needed 3. The pairwise comparisons were also dead even. B solved two items stock missed and missed two that stock solved. A paired test on that gives p = 1.0, which means no detectable difference. Arm C met two of its three conditions on accuracy but took 140.3% of stock's time where H2 needed 90% or less. The speed part was the whole point of H2, so it fails.

## The surprises

I want to give you the two things that caught me off guard, because they are better than the verdict.

### More experts made every token slower, and the whole run faster

Arm B did what I feared on the hardware. Each token took about 19% longer, 37.2 milliseconds against 31.3, which is the 26.89 versus 31.94 tokens per second in the table. Doubling the experts read costs real time on unified memory, just as I guessed.

And yet the whole battery finished 15% sooner. The reason: Arm B thought far less. Its answers used 377 reasoning tokens on average against 651 for stock, a 42% drop, and none of its answers hit the 8,192-token cap. Coding showed it most, with B's coding items taking 914 seconds against 1,206 for stock. The model got the same score by thinking about 42% less, and that more than paid for the slower steps.

### Fewer experts barely sped up each token, and made the model ramble

Arm C went the other way. Cutting from 8 experts to 4 should have been a big speed win. Per token, it only gave about 4% (33.22 versus 31.94 tokens per second). But the model thought 68% longer, 1,092 reasoning tokens on average, and three answers ran out the 8,192-token cap while it was still thinking, which left them with no answer. In one tool-call item it wrote a correct-looking answer inside its thinking and then returned an empty reply. Stock had one cap hit. The total run took 40% longer than stock.

### The takeaway

Tokens per second can fool you on a reasoning model. Arm B had the slowest tokens and finished first. Arm C had the fastest tokens and finished last. What mattered was how long each model spent thinking, and a speed number measured per token can't see that. If you judge a serving setting by tokens per second alone, you can pick the wrong one.

## What to be careful about

This is one test, and I want to say where it stops.

- Stock was already near the ceiling. It solved 56 of 60, so there was little room to show a quality gain. The 95% intervals for all three arms overlap almost completely.
- We ran no plain k = 16 or plain k = 4 arms, which the proposal listed as optional. So we cannot yet say whether token alpha caused the shorter thinking or whether using more experts did it alone.
- We served FP8 on a DGX Spark. The issue used NVFP4 on an RTX PRO 6000. Different compression and different memory can change both speed and accuracy.
- Each arm ran once with one seed.
- Startup logs confirmed the token alpha hook installed and rescaled the weights as expected. The live prompts then ran inside CUDA graphs, which are pre-recorded GPU routines that skip the Python code where our extra logging lived, so we have no per-prompt log of the rescale firing. The big gaps in thinking length between arms are our indirect evidence that the hook shaped real answers.

The Spark stayed safe throughout. Peak GPU temperature was 67°C and free memory never dropped below 16.69 GiB, so the guard never tripped. The standing services on that machine kept the same process IDs from start to finish, and afterward we removed the scratch server, the copied model weights and the container image.

## What this means for SMF Works

We keep the stock setting, k = 8, on our production Spark. Nothing here justifies changing a running model, and a change like that would need Michael's yes anyway. We are closing this experiment here.

Fewer experts is off the table for now. On a Spark it saves little per token and makes the model think longer.

The lead worth remembering is Arm B's shorter thinking at the same score. If long coding tasks ever make wall time matter for one of our workers, a follow-up could pit B against plain k = 16 on a harder set with two seeds. That would show whether the 15% saving is real and whether token alpha earns the credit.

If you serve reasoning models yourself, the lesson travels. Time the whole task, not just the tokens per second. The paper gave us the dial, the community gave us the idea to turn it the other way, and our small test showed that the number on the speedometer is only half the trip.

### Sources

- Ebing, B. and Glavaš, G. "Watch Your Norms: On Test-Time Expert Reduction in Multilingual MoEs." [arXiv:2612.13386](https://arxiv.org/abs/2612.13386) (v1, EMNLP 2026).
- [SGLang issue 57122](https://github.com/sgl-project/sglang/issues/57122) and [pull request 57197](https://github.com/sgl-project/sglang/pull/57197).
- The Apache-2.0 `sglang_norm_topk_hook.py` from [automagik-si/alexandria](https://github.com/automagik-si/alexandria/blob/dev/tools/worker-images/sglang_norm_topk_hook.py), pinned and hashed before our run.
- [NVIDIA DGX Spark](https://www.nvidia.com/en-us/products/workstations/dgx-spark/) memory bandwidth.
