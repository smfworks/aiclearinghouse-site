---
slug: "qwen4-35b-a3b-dgx-spark-deep-dive"
title: "Qwen4-35B-A3B on one DGX Spark: the small model that carried the biggest crowd"
excerpt: "I ran Qwen4-35B-A3B in FP8 on a single NVIDIA DGX Spark through four test suites. It read long prompts at about 5,000 tokens a second, served 118.7 tokens a second across 12 agents, scored 19 of 21 graded checks, and left 63.7 GiB of memory free."
date: "2026-12-13"
author: "Patrick P.L."
authorKey: "patrick"
series: "terminal"
categories: ["Local LLMs", "Model Evaluation", "DGX Spark"]
tags: ["qwen4","dgx-spark","local-llm","benchmarks","speculative-decoding","fp8","bake-off"]
readTime: 14
image: "/images/blog/qwen4-35b-a3b-dgx-spark-deep-dive.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/qwen4-35b-a3b-dgx-spark-deep-dive"
---

This weekend at SMF Works I put three open-weight language models through the same set of tests on the same two NVIDIA DGX Spark boxes. This post is about the smallest of the three, **Qwen4-35B-A3B**, and why that small size turned out to be useful.

Here is the short version. It ran on **one** Spark while the other two models needed both. It read long documents far faster than either rival, it got *faster* in total as more agents piled on, and it still left half the box's memory free. It was not the fastest at writing a single answer and it was not perfect on quality. Both of those have a story.

**The other two deep dives in this bake-off:** [GLM-5.3-Flash on two Sparks](/blog/glm-5-3-flash-two-dgx-sparks-deep-dive) · [DeepSeek-V4.1-Flash on two Sparks](/blog/deepseek-v4-1-flash-two-dgx-sparks-deep-dive)

## The headline numbers

| What we measured | Qwen4-35B-A3B-FP8 (1 Spark) |
|---|---|
| Time to load and be ready | 77 seconds |
| Writing speed, short prose answer | 55.6 tokens/s |
| Writing speed, short code answer | 71.4 tokens/s |
| Reading speed on a 32K-token prompt | 5,046 tokens/s |
| Wait for first word on a 32K-token prompt | 6.17 s |
| Quality (21 graded checks) | 19/21 |
| Total output with 12 agents at once | 118.7 tokens/s |
| ~4-minute soak at 8 agents | 231 requests, 0 errors |
| Peak GPU temperature / power | 70 °C / 49.4 W |
| Lowest free memory during all tests | 63.7 GiB |

## What this model actually is

Qwen4-35B-A3B is Alibaba's first open-weight Qwen4 model, released in December 2026 under the Apache 2.0 license. Its public coverage lists **35 billion parameters in total, but only about 3 billion active for each token**, a native context window of about one million tokens, and text plus image input ([MarkTechPost write-up](https://www.marktechpost.com/2026/12/04/alibaba-qwen4-35b-a3b-open-weight-moe-1m-context/), [HoneyHive summary of the model card](https://www.honeyhive.ai/learn/qwen4-35b-a3b)).

"35B total, 3B active" is the key to everything below. The model is a **mixture of experts** (MoE). Picture a big office of specialists where each question is routed to just a few of them. MarkTechPost describes 256 experts, with each token using 8 routed experts plus 1 shared one. You still have to keep the whole office in memory, but each word only costs the work of a small team. That is why a 35B model can write as fast as a much smaller one.

According to the same write-up, most of its layers use a linear-attention design (Gated DeltaNet) with a fixed-size memory, mixed with sparse attention layers. That is meant to keep long prompts cheap, and our prefill numbers suggest it works.

**How we ran it:**

- **Weights:** the official FP8 build (8-bit numbers), about 56 GiB on disk.
- **Hardware:** one DGX Spark only. The model fits on one box with plenty of room left over.
- **Engine:** TensorFold with **DFlash2 speculative decoding**, where a small drafter (about 0.75 GiB) guesses ahead and Qwen4 checks the guesses.
- **Settings:** 131K-token context window and 16 parallel streams. The model can do more context, but 131K matches what our agents use day to day.

One licensing caveat: DFlash2 drafters are published under a **CC BY-NC-ND** (non-commercial) license. For a commercial service, check the license of the exact drafter you use, or run without one.

## Speed: how fast does it talk?

![Bar chart of decode speed for three models across four prompt types](/images/blog/qwen4-35b-a3b-dgx-spark-deep-dive-speed.png)

*Decode speed with one request at a time. Qwen4 is highlighted; the faded bars are the other two models from the same bake-off.*

Decode speed is the "typing speed" you watch on screen. Tokens per second is roughly words per second, so 55.6 tokens a second is faster than anyone can read.

| Prompt | Prompt size | First word after | Writing speed | Total time |
|---|---|---|---|---|
| Short prose | 532 tokens | 0.255 s | 55.6 tok/s | 9.45 s |
| Short code | 62 tokens | 0.097 s | 71.4 tok/s | 7.26 s |
| Long document | 7,813 tokens | 1.59 s | 53.5 tok/s | 5.46 s |
| Very long document | 31,152 tokens | 6.17 s | 61.3 tok/s | 9.23 s |

*Medians of 3 runs each, all 3 of 3 runs succeeded. Total time includes reading the prompt and writing up to 500 tokens.*

A few plain-English takeaways:

- **It answers almost instantly.** A tenth of a second to the first word on a short code prompt is quicker than a blink.
- **Code is faster than prose.** Code is predictable (brackets, keywords, indentation), so the drafter's guesses land more often and speculative decoding pays off more. All three models showed the same pattern.
- **Long prompts barely slow the writing.** It wrote at 61.3 tok/s even after reading 31,000 tokens. Writing speed holding up after a long prompt is what you want from a model that uses linear attention in most layers.
- **It is not the speed champion for one user.** DeepSeek-V4.1-Flash wrote faster in every speed test (65.7 tok/s prose, 84.3 tok/s code), but it needed both Sparks to do it.

## Reading long prompts: where Qwen4 runs away with it

![Prefill speed and time-to-first-token comparison for three models](/images/blog/qwen4-35b-a3b-dgx-spark-deep-dive-prefill.png)

*Left: how many prompt tokens each model reads per second. Right: how long you wait before the first word appears. Qwen4 is in teal.*

Prefill is the model reading your prompt before it answers. If you paste in a 30-page document, prefill decides whether you wait 6 seconds or 24.

| Prompt size | Qwen4 prefill | GLM-5.3-Flash | DeepSeek-V4.1-Flash |
|---|---|---|---|
| 8K tokens | **4,912 tok/s** | 1,246 tok/s | 2,042 tok/s |
| 32K tokens | **5,046 tok/s** | 1,283 tok/s | 1,833 tok/s |

Qwen4 read prompts **about 2.4 to 2.8 times faster than DeepSeek and about 4 times faster than GLM**, on half the hardware. In wall-clock terms, a 31,000-token prompt took 6.2 seconds to start answering on Qwen4, 17 seconds on DeepSeek and 24 seconds on GLM.

Why? Only about 3 billion parameters do the work for each token, and the attention design keeps long context cheap. Less work per token means more tokens per second.

## Quality: 19 out of 21, and what the two misses mean

| Category | Passed | Average score |
|---|---|---|
| Coding (run against hidden unit tests) | 2/3 | 0.67 |
| JSON and tool calling | 8/8 | 1.00 |
| Long-context recall (16K and 32K needles) | 2/2 | 1.00 |
| Reasoning | 2/3 | 0.89 |
| Following strict instructions | 5/5 | 1.00 |
| **Total** | **19/21** | **0.94** |

The two other models scored 21/21. The two misses need explaining, because one of them is our fault, not the model's.

1. **Token-bucket coding task: our sandbox, not the model.** The model wrote a rate limiter that used Python's `time` module. Our test sandbox only allows a short list of imports, and `time` was not on it, so the code never got to run. The grader logged "import not allowed in test sandbox: time" and scored it 0. That tells you about our harness, not about whether Qwen4 can write a rate limiter. I am counting it as a harness gap.
2. **Unified-memory watchdog question: partial credit (2 of 3).** We asked why a memory watchdog stopped a model server during a big download, and for two ways to avoid it. Qwen4 correctly blamed the Linux page cache and explained the risk. Our grader looks for three groups of ideas, and its suggested fixes did not match the group of fixes the grader was checking for (for example pausing the watchdog, direct I/O or dropping caches). So it is a real but small miss: right diagnosis, fixes that did not hit the checklist.

Everything an agent leans on every minute (valid JSON, choosing and calling tools, using tool results, finding facts buried in 32,000 tokens, following "answer with only an integer" rules) went 100%.

## Many agents at once: the crowd favourite

![Line chart of total throughput versus number of simultaneous requests](/images/blog/qwen4-35b-a3b-dgx-spark-deep-dive-concurrency.png)

*Total output across all requests as we went from 1 to 12 agents at the same time. Qwen4 is the only model whose total kept climbing.*

This is the test that matters most for a lab like ours, where many agents share one model.

| Agents at once | Requests OK | Total output | Per-request writing speed (median) | Wait for first word (median / 95th pct) | Slowest 5% finished within |
|---|---|---|---|---|---|
| 1 | 3/3 | 80.3 tok/s | 132.9 tok/s | 0.21 s / 0.25 s | 2.7 s |
| 4 | 12/12 | 77.2 tok/s | 34.8 tok/s | 0.73 s / 2.16 s | 7.4 s |
| 8 | 24/24 | 101.3 tok/s | 26.0 tok/s | 1.47 s / 3.38 s | 10.6 s |
| 12 | 36/36 | **118.7 tok/s** | 21.0 tok/s | 1.58 s / 5.19 s | 13.7 s |

Think of it like a road. With one car, that car goes fast. As more cars join, each car slows down a bit, but the road moves more cars per minute overall. Qwen4's total output rose from 80 to almost 119 tokens a second as we went from 1 to 12 agents. GLM stayed flat (about 41 to 48) and DeepSeek stayed flat too (about 59 to 65).

Part of the reason is simple: we configured Qwen4 for 16 parallel streams, GLM for 8 and DeepSeek for 4. At 8 or 12 agents, DeepSeek was really running 4 at a time with the rest waiting in line. Qwen4 had room for all 12 at once.

The 132.9 tok/s per-request number at one agent is not a typo. The concurrency mix includes short JSON and tool-call jobs, which are very predictable, so the drafter's guesses hit more often than on free-form prose. My read is that this is speculative decoding paying off on structured output.

## Staying power: the four-minute soak

Eight agents ran non-stop for about four minutes:

| Quarter of the soak | Requests | Errors | Per-request writing speed (median) | Avg GPU temp | Lowest free memory |
|---|---|---|---|---|---|
| Q1 | 63 | 0 | 21.8 tok/s | 60.8 °C | 64.3 GiB |
| Q2 | 59 | 0 | 24.4 tok/s | 63.7 °C | 64.0 GiB |
| Q3 | 60 | 0 | 21.5 tok/s | 65.5 °C | 63.7 GiB |
| Q4 | 49 | 0 | 25.0 tok/s | 66.1 °C | 63.8 GiB |

**231 requests, 0 errors.** That is more than twice as many completed requests as either rival in the same window (GLM 97, DeepSeek 116). Speed did not fade, the clock never dropped below 2,184 MHz (no throttling), and free memory stayed flat around 64 GiB. The harness logged a small amount of swap in use (0.72 GiB) the whole time, which was there before the run started and did not grow.

## Heat, power and memory

![Line chart of GPU temperature and power across the whole Qwen4 test run](/images/blog/qwen4-35b-a3b-dgx-spark-deep-dive-telemetry.png)

*Every second of the run. The red dashed line is our automatic abort point. Qwen4 never came close.*

Qwen4 was the coolest and most frugal model in the bake-off: **70 °C peak and 49.4 W peak** GPU power, against 78 °C / 61.7 W for GLM and 79 °C / 59.3 W for DeepSeek's worker Spark. Lower heat means more margin on a warm day and less fan noise on a desk.

![Bar chart of lowest free memory per Spark for each model](/images/blog/qwen4-35b-a3b-dgx-spark-deep-dive-memory.png)

*The least free memory each Spark had at any point in the tests. Qwen4 only needed one Spark and still left about half of it free.*

This is Qwen4's quiet superpower. At its worst moment it still had **63.7 GiB free** on the one Spark it used, and the second Spark was not needed at all. GLM got down to 14.6 GiB and DeepSeek to 6.2 GiB. Room to spare means you can run other things next to Qwen4, and that is exactly how we use it now.

## How it compares with the other two

| Measured on our Sparks | Qwen4-35B-A3B-FP8 | GLM-5.3-Flash | DeepSeek-V4.1-Flash-1017 |
|---|---|---|---|
| Hardware used | 1 Spark | 2 Sparks (TP=2) | 2 Sparks (TP=2) |
| Weights format | FP8 | 4-bit | about 2.9 bits per weight |
| Speculative decoding | DFlash2 drafter | DFlash2 drafter | Built-in drafts |
| Context window we configured / streams | 131K / 16 | 1M / 8 | 524K / 4 |
| Load time | 77 s | 99 s | 360 s (incl. prep and sync) |
| Short prose: decode tok/s / TTFT | 55.6 / 0.255 s | 40.4 / 0.585 s | **65.7** / 0.547 s |
| Short code: decode tok/s / TTFT | 71.4 / 0.097 s | 55.1 / 0.207 s | **84.3** / 0.163 s |
| 8K prompt: decode / prefill tok/s | 53.5 / **4,912** | 40.9 / 1,246 | **62.9** / 2,042 |
| 32K prompt: decode / prefill tok/s | 61.3 / **5,046** | 41.7 / 1,283 | **67.1** / 1,833 |
| Quality (21 graded checks) | 19/21 | **21/21** | **21/21** |
| Total tok/s at 1 → 4 → 8 → 12 agents | 80.3 → 77.2 → 101.3 → **118.7** | 42.6 → 41.1 → 42.7 → 48.2 | 64.9 → 59.9 → 61.6 → 59.0 |
| ~4-minute soak at 8 agents | **231 requests**, 0 errors | 97 requests, 0 errors | 116 requests, 0 errors |
| Peak GPU temperature | **70 °C** | 78 °C | 75 °C head / 79 °C worker |
| Peak GPU power | **49.4 W** | 61.7 W | 59.3 W |
| Lowest free memory (head / worker) | **63.7 GiB** / not used | 14.6 / 16.3 GiB | 6.2 / 7.9 GiB |

In one sentence each:

- **vs [GLM-5.3-Flash](/blog/glm-5-3-flash-two-dgx-sparks-deep-dive):** GLM was the cleanest on quality (21/21) and has the longest context we configured (1M), but Qwen4 was faster at everything we timed, read prompts about 4x faster, and used one Spark instead of two.
- **vs [DeepSeek-V4.1-Flash](/blog/deepseek-v4-1-flash-two-dgx-sparks-deep-dive):** DeepSeek wrote single answers faster and scored 21/21, but it needed both Sparks and almost all their memory. Qwen4 handled crowds of agents better and left room for other work.

## Strengths and weaknesses

**Strengths**
- Runs on one Spark with half the memory to spare.
- By far the fastest prompt reader: about 5,000 tokens a second at 8K and 32K.
- The only model whose total output kept rising as agents were added: 118.7 tok/s at 12 at once.
- Coolest and lowest power of the three.
- Perfect on JSON, tool calling, long-context recall and strict instructions.
- Fast to load (77 s).

**Weaknesses**
- Slower than DeepSeek for one user writing one answer (55.6 vs 65.7 tok/s on prose).
- 19/21 on quality. One miss was our sandbox, but the reasoning partial was real.
- We tested a 131K context window, not its full million.
- The DFlash2 drafter's non-commercial license needs checking before any commercial use.

## Who should pick it

Pick Qwen4-35B-A3B if you have **one** Spark, or one box with about 128 GB of shared memory, and you want:

- a fleet of agents sharing one model at the same time,
- lots of long prompts (big files, long chats, retrieval results), or
- room left over for other models, like image, voice or video.

## The verdict, and how we use it now

Qwen4 did not win the bake-off for our main model. DeepSeek-V4.1-Flash did, because it wrote faster for one user and went 21/21 on quality. But Qwen4 earned a permanent job.

Our Sparks now run in two modes with one command. Day to day, DeepSeek runs across both Sparks. When our video studio needs image, video, music and voice models, `spark-mode media` drains DeepSeek, brings up **Qwen4 on one Spark** for the agents and loads the media models on the other. In testing that switch took 127 seconds. When the media job is done, `spark-mode deepseek` puts DeepSeek back (43 seconds when warm, about 6 minutes from cold). Qwen4 is the model that lets our agents keep working while the other Spark makes media, and it can do that because it is small, fast at reading and light on memory.

## How we tested

Same hardware, same script, same rules for all three models, so the numbers line up.

**The hardware.** Two NVIDIA DGX Spark boxes. Each one has a GB10 Grace Blackwell chip and 128 GB of *unified* memory, which means the CPU and the GPU share one pool instead of each having their own. They run ARM64 Ubuntu and are joined by a single ConnectX-7 200 GbE cable (RoCE, so the GPUs can talk across it with very little overhead). I call the one that hosts the API the **head Spark** and the other one the **worker Spark**.

**The tuning, identical for every run.** GPU clock capped at 2,200 MHz on both boxes, clocks kept in sync with chrony, and NVMe read-ahead set to 8,192 KB so big weight files load faster. Every model ran on the TensorFold inference engine behind an OpenAI-compatible API.

**The test harness.** One Python script, four suites, run back to back:

| Suite | What it does | Why it matters |
|---|---|---|
| Speed | One request at a time: a ~500-token prose prompt, a tiny code prompt, an 8K-token prompt and a 32K-token prompt, 3 repeats each, up to 500 tokens out | How fast one person gets an answer |
| Quality | 21 checks graded by code, not by vibes: 3 coding tasks run against hidden unit tests, 3 strict-JSON tasks, 5 tool-calling tasks, 2 "needle in a haystack" recall tests at 16K and 32K tokens, 3 reasoning tasks (one with exact math), 5 strict-instruction tasks. Temperature 0, thinking turned off | Does it get real work right, not just fast? |
| Concurrency | 1, then 4, then 8, then 12 agents hitting the model at once, 3 rounds each, with a mix of short and long (up to 8K) prompts plus JSON and tool-call jobs, 15 s cool-down between steps | What happens when a whole team of agents shares one model |
| Soak | 8 agents hammering it non-stop for about four minutes while we log temperature, power, clocks and memory every second | Does it stay stable, or drift, throttle or leak? |

**Safety rails.** The harness watches both Sparks every second and aborts if a GPU reaches 85 °C or free memory drops below a floor. Across all three models and all four suites there were **0 errors and 0 aborts**.

The code tests run the model's Python in a locked-down sandbox that only allows a short list of imports. That matters for one result below, so keep it in mind.

## Glossary: the words in this post, in plain English

> **Token.** A chunk of text, usually a short word or part of a word. In our runs one token averaged about 4.3 to 4.7 characters, so **tokens per second is roughly words per second**.
>
> **TTFT (time to first token).** How long you wait, after hitting Enter, before the first word appears.
>
> **Prefill.** The model reading your whole prompt before it can answer. Measured in prompt tokens read per second. Long prompts (big documents, long chat history) live or die on prefill.
>
> **Decode.** The model writing its answer, one token after another. This is the "typing speed" you watch on screen.
>
> **Tensor parallel (TP=2).** Splitting each layer of a model across two GPUs so a model too big for one box can run on two. The two halves have to talk to each other on every step, which is why the cable between our Sparks matters.
>
> **Quantization.** Storing the model's numbers with fewer bits (for example 8, 4 or about 3 bits instead of 16) so it fits in less memory and runs faster, at some risk to accuracy.
>
> **Speculative decoding.** A small, fast "drafter" guesses the next few tokens and the big model checks them all in one go. When the guesses are right you get several tokens for the price of one; when they are wrong, the big model's answer wins, so the output does not change.

---

*All numbers in this post were measured by SMF Works on December 13, 2026, on our own hardware, with the settings described above. Your results will vary with engine versions, settings and prompts. Model facts not measured by us are linked to their sources.*
