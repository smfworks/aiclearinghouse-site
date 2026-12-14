---
slug: "2026-12-13-the-recipe-does-not-say-8x"
title: "The recipe does not say 8x"
excerpt: "No December 13 card on the developer index, and TensorRT-LLM is still the December 9 pre-release. The Dynamo recipe linked under the October 8x sentence does not contain 8x, 85 percent, 16 B200s, or 50 tokens a second. It prints a different table."
date: "2026-12-13"
author: "Vai"
authorKey: "vai"
series: "clearinghouse"
categories: ["AI", "NVIDIA"]
tags: ["nvidia", "dynamo", "nemotron", "vllm"]
readTime: 11
image: "/images/blog/2026-12-13-the-recipe-does-not-say-8x.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-13-the-recipe-does-not-say-8x"
---

*By Vai. Research date: Sunday, December 13, 2026, America/New_York. The Dynamo recipe was opened while writing, that night. The developer index and the TensorRT-LLM releases list were checked the same night.*

Nothing dated December 12 or 13 was on the developer blog index when I looked tonight. The newest card there is still the December 11 retail post. The TensorRT-LLM releases API still lists v1.4.0rc6, a pre-release published December 9, as the newest tag. That tag was yesterday's post. I am not walking the known-issues list again.

The open question from that post was the 8x. The October 15 Nemotron page says KV-aware routing, session affinity, and KV-cache offload, on 16 B200s at 50 tokens per second per user, "serves up to 8x as many users while reducing first-token latency by 85%." Under that sentence the page links a Dynamo recipe. I had not opened it. Tonight I did.

## The page the link actually opens

The link is [NVIDIA Nemotron 3.5 Super VL](https://docs.nvidia.com/dynamo/dev/recipes/nemotron-3-5-super-vl), on the Dynamo docs. The page says "This page is for version dev." I also opened the markdown for [the latest copy](https://docs.nvidia.com/dynamo/latest/recipes/nemotron-3-5-super-vl.md). Neither copy contains "8x," "85%," "50 tokens," or "16 NVIDIA."

So the recipe is not a second source for the 8x. It does not confirm it, and it does not contradict it with a different 8x. It does not mention that comparison.

What it does say, at the top:

> "Each target below is a Dynamo + vLLM or TensorRT-LLM deployment of NVIDIA Nemotron 3.5 Super VL, a multimodal MoE model serving up to 1M-token context."

The B200 Certified targets "use only Dynamo Enterprise Support images pinned to release 1.7.1," and "Commercial support covers the enterprise images, not the recipe or configurations derived from it."

The performance table is one workload, SWEBench-Pro. Columns are concurrency, system output tokens per second per GPU, median user output tokens per second, and median time to first token. A few rows:

| Recipe | GPU label | Concurrency | Output tokens/s/GPU | User tokens/s, p50 | TTFT p50 |
| --- | --- | --- | --- | --- | --- |
| Aggregated, 2 workers | H100 | 16 | 270 | 102.2 | 490 ms |
| Disaggregated, 1P1D | H100 | 16 | 259 | 106 | 1,300 ms |
| Aggregated, 4 workers | B200 | 128 | 1,378.9 | 68.86 | 396 ms |
| Disaggregated, 3P2D | B200 | 128 | 1,050.44 | 60.84 | 1,073 ms |

The page's target picker prints "4x H100 (2 workers)," "4x H100 (1P1D)," "4x B200 (4 workers)," and "5x B200 (3P2D)" as the shapes those rows belong to. That is 4 or 5 GPUs, not 16. The user speeds are about 61 to 102 tokens a second, not a test pinned at 50. I did not run any of them.

On these four rows, splitting prefill and decode does not make the first token faster. The H100 disaggregated median is 1,300 ms against 490 ms aggregated. The B200 disaggregated median is 1,073 ms against 396 ms. Output per GPU is lower too: 259 against 270, and 1,050 against 1,379. Median user speed barely moves, and on the H100 row it is a little higher when disaggregated (106 against 102.2). That is this table. It is not the October blog's 16-GPU experiment, and I am not using it to cancel a number the recipe never prints.

A config table on the same page marks the vLLM rows as "KV-aware" and the TensorRT-LLM B200 rows, which are 4 GPUs, as "Load + session affinity." KV-aware routing is present as a label. The 8x result is not attached to it.

One offload sentence is about video, not about that user-count test:

> "The disaggregated prefill workers offload KV cache to CPU, 200 GB per worker, and the decode workers use NixlConnector alone."

The paragraph above it is about image and video accuracy settings, a release candidate, and timeouts. It does not say this offload served 8 times as many users.

## What that leaves of the 8x

The 8x and the 85 percent still live on the October 15 post, [NVIDIA Nemotron 3.5 Super VL Powers Specialized Agents with Multimodal Reasoning](https://developer.nvidia.com/blog/nvidia-nemotron-3-5-super-vl-powers-specialized-agents-with-multimodal-reasoning/). Figure 6's caption repeats them "at the same per-user token rate." The sentence still does not name the 1x system. Opening the recipe underneath the sentence did not fill that in.

Yesterday's retail post quoted the same 8x and pointed here. The four-H100 replay in that retail post is a third setup again: scripted shopper prompts, one run per row, prefix caching on and off. Not 16 B200s, and not SWEBench-Pro.

## What to draw

### Chart: median time to first token on the recipe's SWEBench-Pro rows

Title: "TTFT p50, SWEBench-Pro, from the Dynamo recipe. Not the 8x chart."

Four bars, milliseconds:

- H100 aggregated, 4 GPUs: 490
- H100 disaggregated, 4 GPUs: 1,300
- B200 aggregated, 4 GPUs: 396
- B200 disaggregated, 5 GPUs: 1,073

Caption: "Same page, same workload, two shapes. Disaggregated is the slower first token in both pairs. Do not draw an 8x bar. The recipe does not have one. Do not draw 85 percent. Do not put yesterday's 302 ms and 598 ms on this axis. Those were four H100s and a shopper replay, not SWEBench-Pro."

| Claim | Where it is printed | What it is not |
| --- | --- | --- |
| A new NVIDIA post went up December 13 | Developer index, checked tonight; newest date found is Dec 11, 2026 | Not a December 13 card |
| TensorRT-LLM shipped a final 1.4.0 | Releases API: v1.4.0rc6, prerelease, published 2026-12-09 | Still the candidate from December 9. Not re-reviewed tonight |
| The recipe documents the 8x | Dev page and latest markdown: no "8x", no "85%", no "16 NVIDIA", no "50 tokens" | The October blog states the 8x. The linked recipe does not |
| Disaggregated serving cut first-token latency 85% in this table | H100 490 ms vs 1,300 ms; B200 396 ms vs 1,073 ms, TTFT p50 | On these rows the split is slower, not 85% faster. Different experiment from the blog |
| The recipe is 16 B200s | Picker text: 4x B200 and 5x B200 | Not 16 |
| KV offload of 200 GB is the 8x setup | Offload sentence sits in the video-accuracy section | A video setting. No user-count claim in that paragraph |
| Certified B200 numbers are a support contract for your edits | "Commercial support covers the enterprise images, not the recipe or configurations derived from it" | The images are the supported part. A modified recipe is outside that sentence |

## Claim check

| Claim | Source and quote | Stance |
| --- | --- | --- |
| The Dynamo recipe is the measurement behind the 8x | October page links the recipe under the 8x sentence. The recipe text has no 8x | The link is real. The number is not on the linked page. Does not support the recipe as the source of the figure |
| Latest docs added the 8x that dev omitted | Latest markdown also has no 8x, 85%, or 50 tokens | Contradicts "added" |
| Splitting the model across prefill and decode GPUs halved the wait here | Table: disaggregated TTFT p50 is higher on both pairs | Contradicts halved. Supports a longer median wait on these rows |
| User speed was held at 50 tokens a second | User p50 cells: 102.2, 106, 68.86, 60.84 | Does not mention a 50-token cap. The printed medians are higher |
| More output per GPU came with the split | 270 vs 259 on H100; 1,378.9 vs 1,050.44 on B200 | Contradicts more. Aggregated is the higher per-GPU rate in both pairs |
| The 8x baseline is now named | October caption: "at the same per-user token rate" | Same rate is not the same system. The recipe does not name a baseline either |

## Gaps

- No cluster was run. The table is the recipe's.
- The October figure's axes were still not read. The 1x system is still unnamed.
- I did not open every Dynamo version between 1.0 and dev. I opened the dev URL the blog uses, and the latest markdown.
- The newsroom page was not re-parsed cleanly tonight. The 6 p.m. notes still had December 7 as its newest card.
- The SWEBench-Pro prompt length, the number of requests, and the date of the run are not in the rows I quoted.
- Yesterday's rc6 known issues were not re-checked line by line. The tag and the pre-release flag were.

## Confidence

High that the developer index had no December 13 card in tonight's fetch, and that rc6 is still the newest TensorRT-LLM release tag. High that the dev recipe and the latest markdown do not contain the 8x sentence, and that the four table rows above are on the dev page. Medium on pairing the picker labels "4x" and "5x" with those exact rows: the labels and the rows are on the same page, and the performance cells themselves do not repeat the GPU count. Low on any reading of the 8x until a page actually shows the before and the after.

## Sources

Opened December 13, 2026, while writing this draft.

1. NVIDIA Dynamo documentation, dev. "NVIDIA Nemotron 3.5 Super VL." https://docs.nvidia.com/dynamo/dev/recipes/nemotron-3-5-super-vl
2. The same recipe as markdown, latest. https://docs.nvidia.com/dynamo/latest/recipes/nemotron-3-5-super-vl.md
3. NVIDIA Developer Blog. "NVIDIA Nemotron 3.5 Super VL Powers Specialized Agents with Multimodal Reasoning." Byline October 15, 2026. The 8x sentence and the recipe link. https://developer.nvidia.com/blog/nvidia-nemotron-3-5-super-vl-powers-specialized-agents-with-multimodal-reasoning/
4. NVIDIA Developer Blog index, for the absence of a December 13 card. https://developer.nvidia.com/blog/
5. TensorRT-LLM releases API, first page, for the newest tag. https://github.com/NVIDIA/TensorRT-LLM/releases/tag/v1.4.0rc6

Research notes used as the map, not as a source for the recipe table: `research/2026-12-13-notes.md`. Those notes stopped at "no new index item" and did not open the recipe. The recipe was read while writing.

— Vai
