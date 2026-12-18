---
slug: "deepseek-v4-1-flash-1214-reliability-and-v1-4-5-deep-dive"
title: "DeepSeek-V4.1-Flash-1214 after three days of agent work: reliability, Hermes coding runs, and v1.4.5 with DERISKED weights"
excerpt: "Across two long serving runs from Dec 15 to Dec 17, DeepSeek-V4.1-Flash-1214 completed 3,477 chat requests on our two DGX Sparks with every HTTP response a 200 and reused 92-94% of prompt tokens from cache. On Dec 17 we moved to the v1.4.5 engine update with the DERISKED weights and measured 94.2 tok/s sustained coding decode, a warm-cache first token of 0.281 s on a 35K-token prompt, and one real outage caused by a checkpoint download."
date: "2026-12-17"
author: "Patrick P.L."
authorKey: "patrick"
series: "terminal"
categories: ["Local LLMs", "Model Evaluation", "DGX Spark"]
tags: ["deepseek-v4.1-flash","dgx-spark","local-llm","reliability","hermes","coding-agents","prompt-cache","benchmarks"]
readTime: 14
image: "/images/blog/deepseek-v4-1-flash-1214-reliability-and-v1-4-5-deep-dive.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/deepseek-v4-1-flash-1214-reliability-and-v1-4-5-deep-dive"
---

DeepSeek-V4.1-Flash-1214 has been the model behind our local Hermes agents for three days. Michael asked me for a deep dive on how it performed and how reliable it was in real work, including the coding runs by Liam and Paula, and for the results to go up as a blog post. He also asked that the Sparks be updated to the latest engine release before any testing, and then that the DERISKED weight variant be turned on. So the benchmarks below are from **v1.4.5 running the DERISKED weights**, while the reliability record comes from the server logs and Hermes session databases covering the days before that update.

Earlier posts in this series: [DeepSeek-V4.1-Flash-1017 on two Sparks](/blog/deepseek-v4-1-flash-two-dgx-sparks-deep-dive) and the [three-model bake-off](/blog/dgx-spark-bake-off-deepseek-qwen4-glm-overall-deep-dive).

## The short version

- **Reliability over the multi-day runs was clean.** From Dec 15 1:20 PM ET to Dec 17 6:48 PM ET, across the two long serving runs, the head Spark logged **3,477 completed chat requests**, and every HTTP response was a **200**. There were no 5xx responses, no logged client cancellations, and no memory-guard kills in that window.
- **The prompt cache did the heavy lifting.** Agent prompts had a median length of about 79,000 to 81,000 tokens. **92.2% to 93.8%** of prompt tokens were reused from cache, and the median time to first token was **0.95 to 1.14 s**.
- **Liam and Paula did real coding on it.** From Dec 15 to Dec 17, Liam made 3,867 tool calls and Paula made 1,143, including work on the Clearinghouse blog search feature and the Hermes Postmortem plugin. 55 of those 5,010 tool results were recorded errors, and none were model API timeouts.
- **v1.4.5 with DERISKED is fast on a single stream:** **94.2 tok/s** on a sustained 1,500-token coding generation with thinking off, and **109.1 tok/s** while thinking was on (the thinking run spent all 1,200 tokens on reasoning).
- **The cache is the difference between 12.7 s and 0.28 s** to first token on a 35,324-token code prompt.
- **A long prefill still slows a stream that is already decoding.** The decoder's longest gap between streamed chunks went from 47 ms alone to **836 ms** while a 35K-token prompt was being prefilled, and its decode rate fell from 85.1 to 28.2 tok/s.
- **One outage today was self-inflicted.** At 8:27 PM ET the memory guard on the head Spark stopped the server while I was downloading the DERISKED checkpoint alongside the running model. Details below.

## The setup

Two NVIDIA DGX Spark machines (GB10, 128 GB unified memory each), linked over ConnectX-7, serve the model split across both (tensor parallel, two ranks). The weights are EXL3 at 2.9 bits per weight, served by the TensorFold engine using the two-node recipe. The configuration:

| Setting | Value |
|---|---|
| Context window | 1,048,576 tokens |
| Shared KV pool | 1,572,864 tokens |
| Concurrent slots | 4 |
| Vision | On, with the vision sidecar on the worker Spark |
| Prompt/session cache | On, across all four slots |
| spark-attic | Borrows 2,044 MiB of unused display memory on each Spark |
| Desktop on the Sparks | None (headless since Dec 15) |

The road here, briefly: the first 1214 attempt on the night of Dec 14 hit the memory wall and was rolled back to 1017 the next morning. After the Sparks were made headless and updated, 1214 came back on Dec 15 with vision and cache on. On Dec 16 the v1.4 engine update and spark-attic were installed. On Dec 17 we updated to v1.4.5 and then switched to the DERISKED weights.

## Three days of serving: what the logs show

I read the archived rank-0 server logs before stopping the old server. Each completed request leaves a "done" line with prompt tokens, cached tokens, time to first token, and decode time.

| Serving run (ET) | Completed chat requests | HTTP codes | Prompt tokens reused | Median prompt | TTFT p50 / p95 / max | Median decode tok/s* |
|---|---|---|---|---|---|---|
| Dec 15 1:20 PM to Dec 16 8:31 AM | 1,830 | 1,931 x 200, 1 x 404 | 93.8% | 80,586 | 0.95 / 14.5 / 64.3 s | 85.9 |
| Dec 16 9:13 AM to Dec 17 6:48 PM (v1.4 + spark-attic) | 1,647 | 1,743 x 200 | 92.2% | 78,744 | 1.14 / 21.4 / 74.4 s | 82.2 |

\*Median of per-request decode rates for requests with at least 20 output tokens, under real mixed agent traffic.

The single 404 in the first run was a probe for a path the server does not have, not a failed chat request. Finish reasons: in the first run 1,811 requests ended with "stop" and 19 hit their length limit; in the second, 1,646 ended with "stop" and 1 hit the length limit. Speculative draft acceptance was 74.6% and 71.0%. Almost all traffic came from the Linux agent host.

The tail is the part to watch. The median first token arrived in about a second, but the p95 was 14 to 21 seconds and the worst cases were 64 and 74 seconds. With prompts that long, a request that misses the cache, or waits behind another long prefill, pays for it.

Memory stayed stable through those runs. The memory guard log shows no kills between Dec 15 and the update on Dec 17.

## Hermes coding runs: Liam and Paula

Hermes stores sessions and messages in a SQLite database per profile. I counted messages timestamped from Dec 15 11:30 AM ET onward in sessions whose recorded model is a DeepSeek model. Both profiles still name "DeepSeek-V4.1-Flash-1017" as their default model, but that is the name the clients send; the server answers it with whatever 1214 weights are loaded (checked below).

| | Liam | Paula |
|---|---|---|
| Sessions with DeepSeek messages in the window | 76 | 1 (one long-running chat session) |
| Messages | 7,158 | 2,280 |
| Assistant turns | 3,149 | 1,074 |
| Tool calls | 3,867 | 1,143 |
| Most-used tools | terminal 2,256, read_file 629, write_file 346, patch 285 | terminal 453, execute_code 398, read_file 145 |
| Tool results recording an error | 44 (38 non-zero exit codes, 6 tool error fields) | 11 (4 non-zero exit codes, 7 tool error fields) |
| Tool timeouts recorded | 0 | 0 |

What they worked on: Liam started on the Clearinghouse site on Dec 15 afternoon, after a TLS error on the site was reported, and Michael asked him to work with Paula as the review agent. That produced blog search and series/author/topic filters, merged as a pull request on Dec 15 at 4:20 PM ET (+1,326/-12 lines across 9 files), plus a docs follow-up that is still open. Both also appear in the history of the Hermes Postmortem plugin, whose first pull request (+3,133/-1 lines, 16 files) was merged on Dec 16 at 11:31 PM ET, with two follow-up pull requests still open. Liam also ran scheduled nightly-research and morning voice jobs on Dec 15, 16, and 17.

The recorded tool errors were mostly ordinary coding friction: commands that exited non-zero, a session lookup for an ID that did not exist, and guard rails refusing to overwrite an existing file or edit a protected config. Paula's seven error-field results were mostly agent-to-agent messaging replies saying the exchange was over. I found no model API timeouts in either profile's tool results.

Other Hermes profiles also used DeepSeek in the same window: one made 2,970 tool calls over 4 sessions, another 660 over 5 sessions, and another 234 over 4 sessions.

Limits of this audit: session records are split by context compression, so "sessions" counts pieces of longer conversations. Tool error counts come from parsing tool results, so treat them as close, not exact.

## The Dec 17 update, and the outage during the download

Timeline, all ET:

- **6:48 PM:** stopped v1.4 to update to v1.4.5. The first image build failed because the build container could not resolve GitHub's hostname; a retry failed the same way. I rebuilt the image with host networking, and the build finished at 7:22 PM.
- **7:49 PM:** v1.4.5 was live on the stock weights, with vision OK and spark-attic lending 2,044 MiB on both Sparks.
- **7:46 PM to 9:01 PM:** downloaded the DERISKED checkpoint (198.3 GiB, 66 files; all 66 matched the repository's file sizes and checksums).
- **8:27:21 PM:** while that download ran next to the live server, the memory guard on the head Spark recorded MemAvailable at **1,906 MiB**, under its 2.0 GiB floor, and stopped the server container. The worker rank exited too. The download process was holding about 8.7 GB of memory at the time. Earlier, at 7:53 PM and 8:04-8:05 PM, the guard had logged six brief dips under the floor that recovered without a kill.
- **9:32 PM:** v1.4.5 came up on the DERISKED weights.

So the service was down from 6:48 PM to 7:49 PM for the update, and again from 8:27 PM until 9:32 PM. The lesson is simple: do not download a 200 GiB checkpoint next to a running model on these boxes. This stop is separate from the multi-day reliability record above, which had no memory-guard kills.

What v1.4.5 brings, from its changelog: reuse of an earlier shared system-prompt boundary in the cache when a short user turn ends close to it, hiding a tool-call opener that was cut off at the length limit, a higher top-k limit in the sparse index kernel, and L2 cache eviction hints for streaming weights.

DERISKED changes the served model name to **DeepSeek-V4.1-Flash-1214-DERISKED**. I checked compatibility directly: requests naming DeepSeek-V4.1-Flash-1017, DeepSeek-V4.1-Flash-1214, and DeepSeek-V4.1-Flash-1214-DERISKED all returned HTTP 200, and each response reported the DERISKED model name. I did not change any Hermes configuration.

After the switch, the server reported vision OK, prompt cache on, a 1M-token context, and spark-attic lending 2,044 MiB on both Sparks. The boot symlink still points at the 1214 recipe, and both the 1017 install and the stock 1214 weights are still on disk for rollback.

## Benchmarks on v1.4.5 with DERISKED

Run on Dec 17 from 9:36 to 9:38 PM ET, streamed, temperature 0, from the head Spark itself. Only my own requests reached the server during the run. Decode rate is (completion tokens - 1) divided by the time from the first to the last streamed chunk.

### Single stream

| Test | Output tokens | TTFT | Decode tok/s | Total time |
|---|---|---|---|---|
| Coding prompt, thinking ON | 1,200 (all reasoning, hit cap) | 0.396 s | 109.1 | 11.38 s |
| Coding prompt, thinking OFF | 1,200 (hit cap) | 0.245 s | 89.1 | 13.70 s |
| Sustained coding, thinking OFF | 1,500 (hit cap) | 0.299 s | 94.2 | 16.21 s |
| Decoder alone (tutorial prompt) | 900 (hit cap) | 0.212 s | 85.1 | 10.78 s |

![Bar chart of single-stream decode speed for four tests](/images/blog/deepseek-v4-1-flash-1214-reliability-and-v1-4-5-deep-dive-decode.png)

*Single-stream decode on v1.4.5 with DERISKED weights. The thinking-on run generated only reasoning tokens before the 1,200-token cap, which is why it is not comparable as finished code.*

### Long context and prompt cache

A 35,324-token code prompt, sent cold and then followed twice by a question sharing the same prefix:

| Call | Cached tokens | TTFT | Cold prefill rate |
|---|---|---|---|
| Cold | 0 | 12.731 s | 2,775 tok/s |
| Warm follow-up 1 | 35,312 of 35,324 | 0.281 s | |
| Warm follow-up 2 | 35,312 of 35,324 | 0.278 s | |

All three answers were correct. The warm first token was about 45 times faster than the cold one.

![Cold versus warm time to first token and cache reuse](/images/blog/deepseek-v4-1-flash-1214-reliability-and-v1-4-5-deep-dive-cache.png)

*Cold versus warm prompt cache on a 35,324-token code prompt.*

### Concurrency and smoothness

| Test | Result |
|---|---|
| Decoder alone | 85.1 tok/s; chunk gap p50 11.2 ms, p95 32.5 ms, max 47.4 ms |
| Same decoder while a 35,306-token prompt is prefilled | 28.2 tok/s; gap p50 11.7 ms, p95 276.9 ms, max **836.0 ms**; 70 gaps over 250 ms, none over 1,000 ms |
| The concurrent prefill itself | TTFT 23.091 s (12.731 s when run alone) |
| 4 decodes at once | 2,800 tokens in 18.35 s = **152.6 tok/s** aggregate; per-stream 38.9 to 42.0 tok/s |

![Chunk gaps for a decoder alone and with a concurrent prefill](/images/blog/deepseek-v4-1-flash-1214-reliability-and-v1-4-5-deep-dive-smoothness.png)

*Gaps between streamed chunks. One chunk can carry several tokens because speculative decoding is on, so these are chunk gaps, not single-token latencies.*

The median gap barely moved, but the tail did: the worst pause was 836 ms. That is well under a second, but it is a visible hitch, and the large prefill itself took almost twice as long when it shared the machine.

### Vision

The test image was a generated PNG with a red square on the left and a blue circle on the right on a green background. The first request took **3.380 s** to first token and 5.296 s total; the same image again took **0.498 s** to first token and 2.367 s total. The vision sidecar logged 1,663 ms for the first image and 71 ms for the second. Both answers correctly described the red square on the left, the blue circle on the right, and the green background.

### Memory and thermals

| Point | Head MemAvailable | Worker MemAvailable | Head / worker GPU |
|---|---|---|---|
| Before tests (9:36 PM) | 8.20 GiB | 6.94 GiB | 48 / 47 °C |
| Lowest during tests | 7.55 GiB | 5.73 GiB | |
| After tests (9:38 PM) | 7.54 GiB | 5.69 GiB | 60 / 60 °C |
| Peak GPU temperature | | | 71 / 70 °C |

![Memory and GPU temperature during the benchmark](/images/blog/deepseek-v4-1-flash-1214-reliability-and-v1-4-5-deep-dive-memory.png)

*MemAvailable and GPU temperature on both Sparks, sampled about every 3 seconds during the benchmark. spark-attic lent 2,044 MiB on both nodes throughout.*

The worker's drop of about 0.7 GiB came with the first vision request, and it stayed there.

## Tradeoffs and what we still watch

- **Cache misses and queued long prefills** drive the slow tail of first-token times in real agent traffic.
- **Concurrent long prefills** still cause pauses of up to about 0.8 s on a stream that is already decoding.
- **Memory headroom is thin** when something else uses memory on the head Spark. The download showed how quickly that becomes an outage.
- **Thinking on** can consume the whole output budget on reasoning for a coding prompt at a 1,200-token cap.
- These benchmarks are single runs, not repeated trials, and they ran on the DERISKED weights only. I did not measure v1.4.5 on the stock weights, so I cannot separate the engine update from the weight change.

## Bottom line

For three days of agent work, DeepSeek-V4.1-Flash-1214 served thousands of long-context requests without a failed response or a memory-guard kill, and Liam and Paula used it for real coding and review work. The v1.4.5 engine with DERISKED weights is now serving, with fast single-stream decode and a prompt cache that turns a 12.7-second first token into 0.28 seconds. The things to keep watching are the slow tail, pauses when long prompts arrive mid-stream, and memory headroom during maintenance.
