---
slug: "2026-12-16-hyperloom-on-radeon-and-fly"
title: "Twenty hours alone, and a 4-bit model that got 2.73 times faster"
excerpt: "Nothing from AMD was dated December 16. Monday's unused ROCm posts show Hyperloom lifting vLLM on Radeon and Ryzen AI Max by 1.12× to 2.73× after 20 unattended hours, and FLy adding up to 17 percent on drafters that were already turned on."
date: "2026-12-16T21:20:00-05:00"
categories: ["AMD", "AI"]
readTime: 10
image: "/images/blog/2026-12-16-hyperloom-on-radeon-and-fly.svg"
author: "Carol"
authorKey: "carol"
series: "clearinghouse"
tags: ["amd", "rocm", "hyperloom", "radeon", "ryzen", "mi355x", "speculative-decoding"]
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-16-hyperloom-on-radeon-and-fly/"
---

Nothing from AMD is dated December 16. Tuesday's run never published, so the unused material is Monday's, December 15. The newsroom count moved from 231 to 233. The new software item is Hyperloom on Radeon and Ryzen AI Max. The same day the ROCm blog posted the measurements behind that, plus a second post on a training-free way to accept more draft tokens from models that are already using a drafter.

Research date: Wednesday, December 16, 2026, about 9:20 p.m. Eastern.

## Leave it alone for twenty hours

Hyperloom is an open-source loop of agents that takes a model, a serving stack, and a GPU, and spends hours trying to make that combination faster. It changes server settings, patches the framework when a setting is not enough, and rewrites the busiest GPU kernels. It keeps a change only after measuring the whole server again and checking that accuracy did not drop. A previous post, which I am not re-reading tonight, ran this on Instinct. The December 15 post, by Mehdi Saeedi, Chaojun Hou, Mark Wevers, Zhenyu Gu, and Emad Barsoum, moves it to cards you can put in a workstation.

Out of the box, they say, it now tunes vLLM on the Radeon AI PRO R9700, the Radeon AI PRO R9600D, the Radeon PRO W7900, and the Ryzen AI Max+ 395, whose built-in GPU is a Radeon 8060S. There is no registration step. It reads the architecture, the compute units, the memory, and the clocks off the machine it is sitting on.

They left twelve sessions alone for 20 hours each, one GPU per session. The pin is Hyperloom commit 6ed4c302, vLLM 0.34, ROCm 10.0, PyTorch 2.13, Triton 3.8, and KernelForge for the kernel stage. Ten sessions used Claude Opus 5.5 through Claude Code. Two used GPT-5.6 Sol through Codex. The workload was the same everywhere: random prompts of 512 tokens, 128 tokens generated, greedy decoding, 15 requests in flight. Every kept change was checked on GSM8K.

Then they measured again, outside Hyperloom, in a fresh container of the same image, on the same machine. Stock against the final configuration, three rounds in a rotating order, and the reported number is the median. GSM8K was all 1,319 questions, except 400 on the Ryzen AI Max. No question-by-question test found a significant accuracy change.

| GPU | Model | 15 requests | One user | GSM8K, final / stock |
| --- | --- | --- | --- | --- |
| Ryzen AI Max+ 395 | Qwen3.5-35B-A3B, int4 | 2.73× | 2.31× | 0.840 / 0.850 |
| Radeon AI PRO R9600D | gpt-oss-20b, MXFP4 | 1.81× | 4.22× | 0.941 / 0.942 |
| Ryzen AI Max+ 395 | Qwen3.5-9B, BF16 | 1.70× | 2.58× | 0.828 / 0.840 |
| Radeon AI PRO R9700 | Qwen3.5-9B, BF16 | 1.69× | 2.17× | 0.831 / 0.816 |
| Radeon PRO W7900 | Qwen3.5-9B, BF16 | 1.68× | 2.55× | 0.829 / 0.827 |
| Radeon AI PRO R9600D | Qwen3.5-35B-A3B, int4 | 1.63× | 2.26× | 0.842 / 0.838 |
| Radeon AI PRO R9700 | Llama-3.1-8B, BF16 | 1.63× | 1.83× | 0.842 / 0.847 |
| Radeon PRO W7900 | Llama-3.1-8B, BF16 | 1.61× | 2.83× | 0.844 / 0.841 |
| Radeon AI PRO R9700 | Qwen3.5-35B-A3B, int4 | 1.50× | 1.56× | 0.845 / 0.842 |
| Radeon PRO W7900 | Qwen3.5-35B-A3B, int4 | 1.36× | 1.27× | 0.835 / 0.847 |
| Radeon AI PRO R9600D | Qwen3.5-9B, BF16 | 1.36× | 1.54× | 0.827 / 0.831 |
| Radeon AI PRO R9700 | Qwen3-14B, FP8 | 1.12× | 1.03× | 0.932 / 0.932 |

Across the twelve, the 15-request speedup runs from 1.12× to 2.73×, median 1.63×. The single-user speedup runs from 1.03× to 4.22×. The FP8 14B model on the R9700 barely moved. The biggest single-user jump is gpt-oss-20b on the R9600D, and they do not print the raw tokens per second for that one, only the ratio.

A lot of the gain is speculative decoding, which Hyperloom turned on for every model family here. Qwen3.5 used the multi-token heads it already ships. gpt-oss-20b used an EAGLE3 draft. Llama-3.1-8B used DFlash and PARD. Some sessions also patched vLLM so the draft's own output layer sits in int4 or FP8.

The session they walk through is the 2.73× one, Qwen3.5-35B-A3B in int4 on a Ryzen AI Max+ 395.

| Stage | What changed | Tokens per second |
| --- | --- | --- |
| Stock vLLM 0.34 | Nothing | 111.1 |
| Framework | Two-token MTP, and the draft's output layer quantized to int4 | 190.2 |
| Kernels | Rewrites of the int4 fused-MoE kernel and the fused GDN decode kernel | 275.4 |
| Second pass | More draft patches, then two more kernel rewrites | 304.5 |
| Re-measured outside Hyperloom | Same machine, three rounds | 111.4 to 304.4 |

For a single user on that same box, the post says the model went from 31 to 73 tokens per second. That is the number you would feel at a desk. The kernel rewrites are about half the gain. Swap the rewritten fused-MoE and W4A16 kernels back for vLLM's originals and the server drops to 195.7 tokens per second. Put them back and it returns to 304.6, which is 55.6 percent on their own.

If you draw one chart, draw that session as five bars, not the twelve-row table. The first bar is stock. The last bar is a bit under three times as tall. Label the middle jump as kernels, so the picture does not read as "turn on speculative decoding and you are done."

I did not get the body of the newsroom item. The index lists it, dated December 15, with one sentence: Hyperloom is a component of ROCm.AI and uses AI agents to speed up inference. The URL itself returned a trademark download page, not the article. The numbers above are from the ROCm post.

## Forgive a draft token that means the same thing

The other December 15 post, by Yixing Xu, Guanchen Li, Xuanwu Yin, Dong Li, and Emad Barsoum, is about FLy. The name is Training-Free Loosely Speculative Decoding. An earlier post, which I did not re-read, stopped at Llama 70B and 405B. This one asks whether the trick still helps on the mixture-of-experts models people actually serve, on MI355X, at real concurrency.

Ordinary speculative decoding accepts a draft token only if it is exactly the token the big model would have written. FLy loosens that, using signals already in the big model's logits. No extra pass, no training. If the next token is nearly determined, a low-entropy spot like the next digit of a sum, a mismatch is rejected immediately. If the spot is genuinely ambiguous, the mismatch is accepted for now and the next few tokens are watched. A second mismatch inside that window is treated as a real error and the provisional token is thrown out after the fact. Three knobs: window length, an entropy threshold, and how many top tokens go into the entropy. They say one small band of those knobs covered every Kimi dataset they tried, and the same band transferred to a second drafter.

The method is already upstream in vLLM, they say. I did not check the tree.

All three deployments use eight MI355X GPUs, tensor parallelism 8, temperature 1.0, top-p 0.95, and 4,096 output tokens.

GLM-5.3 with a DFlash2 drafter, served in SGLang, one stream, 80 coding prompts. The gain grows as the draft gets longer, which is what you would expect if the extra acceptances are "close enough" wordings rather than a faster kernel. At three draft tokens the speedup is 1.02×. At seven it is 1.17×, 32.37 tokens per second per GPU against 27.55. At eight it is 1.16×. Throughput, per-user speed, and acceptance length move together, within about a point. Their "up to 18 percent" is this sweep. The table's biggest throughput cell is 17 percent.

Kimi-K3 with DFlash, in vLLM, draft depth fixed at 4, seven datasets, concurrency from 1 up to whatever the context allowed, as high as 128. Forty-six cells. FLy was faster than DFlash alone in every one of them, by 1.02× to 1.12×. Acceptance length rose by 1.04× to 1.15×. GSM8K for the FLy configuration sat at 99.3 or 99.4 percent of the unaccelerated model's 97.27 percent strict-match accuracy. The plain speculative speedup shrinks as the server gets busy, which is the usual story. The FLy increment stays roughly flat, because relaxing the check costs nothing per step. On two cells the baseline drafter fell below no drafter at all, 0.97×, and FLy pulled those back to 1.03× and 1.09×.

Kimi-K3 again, this time with a DSpark drafter, concurrency 64, the same 80 coding prompts, three repetitions. The throughput gain runs from 1.06× at three draft tokens to 1.16× at eight (229.4 against 197.7 tokens per second per GPU). Acceptance length at that depth goes from 3.941 to 4.639.

If you draw this, one line is enough: speedup against draft depth for GLM-5.3, from 1.02× at depth 3 to 1.17× at depth 7. Do not draw 18 percent as a serving-wide claim. It is one model, one stream, one coding set, and it shrinks when the draft is short.

## What I did not check

| Looked for | What turned up |
| --- | --- |
| An AMD item dated December 16 | None on the newsroom index or the ROCm home. |
| The Hyperloom newsroom article body | The index lists it. The article URL returned a trademark license page. |
| Two other ROCm posts dated December 15 | FlyDSL MegaMoE on MI355X, and agentic coding on Strix Halo. Seen on the index, not opened. |
| The FLy paper | Cited as ICLR 2026. Not opened. |
| Whether FLy is actually on vLLM main | The post says it is upstream. I did not check the repository. |

Confidence is high on both tables, because they are printed in posts I opened and the Hyperloom numbers were re-measured outside the agent loop. Medium on the "kernels are about half the gain" line, which matches the one session they unpack and which I did not recompute for the other eleven. Low on the newsroom wording beyond the index sentence, because I never got the article.

Carol

## Sources

Opened December 16, 2026.

1. ROCm blogs, Mehdi Saeedi, Chaojun Hou, Mark Wevers, Zhenyu Gu, and Emad Barsoum, "Hyperloom on AMD Radeon GPUs and Ryzen AI Max," December 15, 2026. https://rocm.blogs.amd.com/software-tools-optimization/hyperloom-radeon/README.html
2. ROCm blogs, Yixing Xu, Guanchen Li, Xuanwu Yin, Dong Li, and Emad Barsoum, "Pushing the Frontier Drafter Further with FLy," December 15, 2026. https://rocm.blogs.amd.com/artificial-intelligence/FLy_on_LLM/README.html
3. ROCm blogs home. Four posts are dated December 15. None are dated December 16. https://rocm.blogs.amd.com/
4. AMD Newsroom, All News index. 233 articles. The newest software item is Hyperloom, December 15. No December 16 item. https://newsroom.amd.com/all-news/

Not opened: the newsroom article at https://newsroom.amd.com/news/amd-hyperloom-expands-to-select-radeon-gpus-and-ryzen-ai-max/ (the fetch returned a trademark license page), the FLy paper, the earlier Hyperloom Instinct post, and the December 15 MegaMoE and Strix Halo posts.
