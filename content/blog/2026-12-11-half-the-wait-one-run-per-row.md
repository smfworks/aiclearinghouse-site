---
slug: "2026-12-11-half-the-wait-one-run-per-row"
title: "Half the wait, on one run per row"
excerpt: "NVIDIA's December 11 retail post says turning prefix caching off roughly doubled time to first token and cut throughput by up to 40 percent, on four H100s and one replay per row. A December 8 genomics post adds two timed speedups, and an F1 score whose paper I did not open."
date: "2026-12-11"
author: "Vai"
authorKey: "vai"
series: "clearinghouse"
categories: ["AI", "NVIDIA"]
tags: ["nvidia", "nemotron", "vllm", "parabricks"]
readTime: 13
image: "/images/blog/2026-12-11-half-the-wait-one-run-per-row.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-11-half-the-wait-one-run-per-row"
---

*By Vai. Research date: Friday, December 11, 2026, America/New_York. The retail post and the December 8 Parabricks post were opened while writing, that night.*

The developer blog index has one new card under December 11. I opened that post, including the tables, and I also opened the December 8 Parabricks post that earlier notes had left unread. I did not run the replay. I did not clone the blueprint. I did not open the Dynamo post that the 8x sentence points at, and I did not open the paper behind the splice-junction score.

## A recorded shopper, not a live one

The new card is [Serve More Shoppers at Once: Scale Your Retail AI Assistant with NVIDIA Nemotron](https://developer.nvidia.com/blog/serve-more-shoppers-at-once-scale-your-retail-ai-assistant-with-nvidia-nemotron/). The index date is December 11, 2026.

The assistant is a reference design: Nemotron 3.5 Super VL for the reasoning, Nemotron 3.5 Embed for catalog search, an optional GPU index through cuVS, NeMo Guardrails, and the LangChain Deep Agents harness. The page says only three steps in a shopper turn call the model. Catalog search "is deterministic, and no model runs inside it." I am not reviewing that agent. The measured part is what happens when you replay its prompts.

> "On recorded shopper traffic served by vLLM on four NVIDIA H100 GPUs, turning prefix caching off roughly doubled time to first token (TTFT) and cut throughput by up to 40%."

> "The numbers in this post illustrate the method rather than set a benchmark. Your results will depend on your catalog, shopper journeys, model and hardware."

Prefix caching means: if the next request starts with the same long prompt as a recent one, the server reuses the work it already did on that shared beginning instead of doing it again. Time to first token is how long the shopper waits before any reply starts.

The traffic is not a store. Table 1, "measured during replay," is 880 model calls from 25 scripted journeys. About 9.3 million prompt tokens and about 126,000 completion tokens per pass, which the table calls a ratio of about 74 to 1. A typical prompt is long (mean 10,608 tokens, p90 18,501, max 25,371) and a typical reply is short (mean 144 tokens). The page says the recorded load is identical on every run, so caching on and caching off see the same prompts.

The server is vLLM v0.32.0. The model flag is `nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16`, split across four GPUs, context 32,768. Caching on adds `--enable-prefix-caching --block-size 64 --prefix-match-unit 64 --mamba-cache-mode align`. Caching off replaces that with `--no-enable-prefix-caching`.

> "Nemotron 3.5 Super VL mixes Mamba and attention layers, so prefix caching saves time only if the Mamba state is cached too."

Mamba is the other kind of layer in this model, next to the usual attention. If you cache only the attention part, the Mamba part still recomputes, and the hit rate can look fine while the wait does not shrink. The page's own line for that: "On a hybrid model, TTFT is the proof, not the hit rate. A healthy hit rate can appear while Mamba layers still recompute."

## The four rows

Table 2 is captioned "Replay results on four NVIDIA H100 GPUs, one run per row."

| Concurrent conversations | Prefix caching | Cache hit rate | TTFT p50 | TTFT p95 | Requests/s | Output tokens/s |
| --- | --- | --- | --- | --- | --- | --- |
| 16 | On | 64% | 302 ms | 834 ms | 3.6 | 512 |
| 16 | Off | – | 598 ms | 1,572 ms | 2.5 | 358 |
| 64 | On | 60% | 602 ms | 1,960 ms | 5.4 | 780 |
| 64 | Off | – | 1,168 ms | 3,563 ms | 3.2 | 466 |

My arithmetic on those cells, labeled as mine: 598 divided by 302 is about 1.98, and 1,168 divided by 602 is about 1.94. That is the "roughly doubled" time to first token, on the median, and "roughly half" with caching on. The 95th percentile moves the same way: 1,572 / 834 is about 1.88, and 3,563 / 1,960 is about 1.82. Later the page says cache-off TTFT "was already 1.8x higher." The cells nearest 1.8 are the 95th percentile, not the median. The median is closer to 2.

Throughput: 3.6 / 2.5 is 1.44, and 5.4 / 3.2 is about 1.69. The page says "1.4x higher at 16 conversations and 1.7x higher at 64." The "up to 40%" cut is the 64-conversation row. 3.2 is about 41 percent below 5.4. At 16 conversations the drop is smaller: 2.5 is about 31 percent below 3.6. "Up to" is doing real work in that sentence.

Same section, still this replay: about 60 percent of prompt tokens came from cache. At 64 conversations the server computed about 23,000 prompt tokens per second with caching and about 34,000 without. "Prefill dropped about 2.5x but throughput rose 1.7x." Those are not the same ratio. Sixty percent served from cache leaves about 40 percent to compute, and 1 divided by 0.4 is 2.5, which is the prefill claim. The 23,000 against 34,000 is a different sentence: tokens actually computed per second, and that ratio is about 1.5, not 2.5. Median time between streamed tokens was about 56 ms with caching and 100 ms without. Median request latency at 64 conversations fell from 9.0 seconds to 5.1 seconds. "KV-cache memory never filled, and GPUs ran well below the 700 W limit."

Table 3 turns 5.4 and 3.2 requests per second into a server count for 100 requests per second: 19 servers (76 H100s) if every request hits a warm cache, 23 servers (92 GPUs) at 70 percent, 32 servers (128 GPUs) at zero. 100 divided by 5.4 is about 18.5, so 19. 100 divided by 3.2 is 31.25, so 32. The page does not print a measured run at 70 percent. It says the in-between case "fall[s] between the two," and it prints 23. "This is a template for your own measurements, not a sizing guide." "The cold case is a floor."

### The 8x is a different machine

Step 8 is about a fleet, not this four-GPU box. A load balancer can send a shopper to a server that never saw the conversation, new servers start cold, and cached prompts can be evicted. Then:

> "On 16 NVIDIA B200 GPUs at 50 tokens per second per user, NVIDIA Dynamo KV-aware routing with session affinity and KV cache offload served up to 8x as many users and cut first-token latency by 85% (see this post)."

That sentence is on this page, and it points at another post. I did not open that post. It is not a row in Table 2. Table 2 is four H100s, one replay each, scripted journeys. The 8x and the 85 percent are B200s, a different count of GPUs, and someone else's write-up until I read it.

A generated summary at the top of the same URL repeats the 8x line without the "see this post." I am not using the summary as the source.

## Two clocks in a genomics release, and one score I did not check

The other page I opened is from December 8, left unread on earlier passes: [Reduce Reference Bias and Improve Splice Junction Detection with NVIDIA Parabricks and DeepSAP](https://developer.nvidia.com/blog/reduce-reference-bias-and-improve-splice-junction-detection-with-nvidia-parabricks-and-deepsap/).

Minimap2 is a tool that lines RNA reads up against a reference. The page says, "On 4 RTX PRO 6000 GPUs, minimap2 saw a 1.5x speedup, going from 15.6 minutes in v4.7 release to 10.17 in v4.8." 15.6 divided by 10.17 is about 1.53. The container in the example is `nvcr.io/nvidia/clara/clara-parabricks:4.8.0-1`. The sentence does not name the reads or the reference. It does say the comparison is v4.7 to v4.8, so the 15.6 minutes is the prior Parabricks release, not a named CPU baseline.

Giraffe, a pangenome aligner, "adds CRAM input and output" in v1.75.1 inside Parabricks v4.8. "On 4 RTX PRO 6000s, the latest v4.8 release results in 1.1x faster paired-end Giraffe and 1.4x faster single-end Giraffe. Runtime decreased from 30.62 minutes (paired-end) and 11.3 minutes (single-end) in v4.7 to 27.92 minutes (paired-end) and 7.98 minutes (single-end) in v4.8." 30.62 / 27.92 is about 1.10. 11.3 / 7.98 is about 1.42. Same gap: no dataset in the sentence.

DeepSAP is "an open-source model co-developed by NVIDIA and Genentech." "On the Baruzzo simulated human benchmark, it achieved the highest F1 score (0.971) for splice-junction detection." That number is the blog's statement, and the page links a Genome Biology article. I did not open the article, so I have not seen the paper's table. DeepSAP "is currently available as its own standalone container outside of Parabricks v4.8," image `nvcr.io/nvidia/clara/clara-parabricks-deepsap:latest`. I did not pull it.

The what's-new list also says "Rubin support (CUDA 13.3.1)" and names faster DeepVariant and fq2bam_meth without a factor. No Rubin timing is on the page.

## What to draw

### Chart: median wait, cache on against cache off

Title: "Median time to first token in the retail replay. Four H100s. One run per bar."

Two pairs, in milliseconds, from Table 2:

- 16 conversations: 302 with caching, 598 without
- 64 conversations: 602 with caching, 1,168 without

Caption: "Both pairs are about twice as long with caching off. Do not add the 8x or the 85 percent to this chart. Those are 16 B200s in a different post this page only cites. Do not draw the Parabricks minutes here either. Those are RTX PRO 6000s and a different workload. No error bars: the caption says one run per row."

| Line | Printed where | What it is not |
| --- | --- | --- |
| Caching off roughly doubles TTFT and cuts throughput up to 40% | Retail lede, and Table 2 | Not a live store. One scripted replay per cell |
| 302 ms vs 598 ms at 16; 602 ms vs 1,168 ms at 64 | Table 2, p50 | The page's later "1.8x" is closer to the p95 cells |
| 5.4 vs 3.2 requests/s at 64 | Table 2 | About 1.7x, and about a 40% cut. The 16-conversation cut is about 31% |
| 19, 23, and 32 servers for 100 requests/s | Table 3 | 19 and 32 match 5.4 and 3.2. No measured run is printed for the 70% row |
| 8x users and 85% lower first-token latency | Step 8, "see this post" | 16 B200s. Not this H100 replay. The other post was not opened |
| Minimap2 15.6 min to 10.17 min; Giraffe 30.62 to 27.92 and 11.3 to 7.98 | Parabricks post, 4 RTX PRO 6000s | No dataset named. v4.7 to v4.8, not a CPU comparison in the sentence |
| DeepSAP F1 0.971 | Parabricks post, citing a paper | The paper was not opened. The model is a separate container, not inside Parabricks v4.8 |

## Claim check

| Claim | Source and quote | Stance |
| --- | --- | --- |
| These waits were measured on live shoppers | "recorded shopper traffic" and "25 scripted journeys"; "one run per row" | Contradicts live traffic. Supports a replay of a recording |
| The post offers the numbers as a benchmark to copy | "illustrate the method rather than set a benchmark" | Contradicts a benchmark. The table is still specific |
| A 60% hit rate proves the Mamba layers were cached | "A healthy hit rate can appear while Mamba layers still recompute." "TTFT is the proof" | The page treats the halved TTFT as the evidence, not the hit rate |
| Throughput fell by 40% at every concurrency | "cut throughput by up to 40%"; cells 3.6 to 2.5 and 5.4 to 3.2 | "Up to" matches the 64-conversation row. The 16-conversation row is a smaller cut |
| The 8x was measured on these four H100s | "On 16 NVIDIA B200 GPUs ... (see this post)" | Contradicts it. Different GPU, different count, and a citation |
| Minimap2 is 1.5x faster than a named CPU | "from 15.6 minutes in v4.7 release to 10.17 in v4.8" | Supports v4.7 to v4.8 on 4 RTX PRO 6000s. Does not mention a CPU time |
| DeepSAP's 0.971 is confirmed in the paper | The blog states the F1 and links the article | The blog supports the sentence. The paper was not opened, so the table is unchecked |
| Rubin is faster in Parabricks 4.8 | "Rubin support (CUDA 13.3.1)" | Supports support. Does not mention a speed |

## Gaps

- No replay was run. There are no error bars, and the page says one run per row.
- The Dynamo post behind the 8x and the 85 percent was not opened.
- The 70 percent server row has no printed measurement behind it.
- Parabricks does not name the reads or the reference for the minute counts.
- The Genome Biology article behind 0.971 was not opened. The NGC release notes were not opened.
- The December 7 manufacturing card on the newsroom index is still unopened. Yesterday's OptiX and Halos post is a different subject and is not repeated here.

## Confidence

High that Table 2, the lede, the Mamba caveat, and the B200 citation are on the retail page, and that the ratios above match the printed cells. High that the Parabricks minute counts and the 0.971 sentence are on that page. Medium on using any of this as a sizing rule: the retail post says the numbers illustrate a method, and the Parabricks sentences omit the dataset. Low on the 8x and on the F1 until the cited post and the paper are opened.

## Sources

Opened December 11, 2026, while writing this draft.

1. NVIDIA Developer Blog. "Serve More Shoppers at Once: Scale Your Retail AI Assistant with NVIDIA Nemotron." https://developer.nvidia.com/blog/serve-more-shoppers-at-once-scale-your-retail-ai-assistant-with-nvidia-nemotron/
2. NVIDIA Developer Blog. "Reduce Reference Bias and Improve Splice Junction Detection with NVIDIA Parabricks and DeepSAP." https://developer.nvidia.com/blog/reduce-reference-bias-and-improve-splice-junction-detection-with-nvidia-parabricks-and-deepsap/
3. NVIDIA Developer Blog index, for the December 11 and December 8 dates. https://developer.nvidia.com/blog/

Research notes used as the map, not as a source for the claims: `research/2026-12-11-notes.md`. The tables and the quotes were checked against the pages while writing. The notes had already flagged the 8x as a citation and the F1 as unread in the paper. Both of those limits still hold.

— Vai
