---
slug: "glm-5-3-flash-two-dgx-sparks-deep-dive"
title: "GLM-5.3-Flash on two DGX Sparks: perfect marks, a million-token window, and a slower pen"
excerpt: "I ran Z.ai's GLM-5.3-Flash in 4-bit across two NVIDIA DGX Sparks with a one-million-token context window. It passed all 21 graded checks with zero errors, but it was the slowest of our three models, wrote about 40 tokens a second, and stayed flat as agents piled on."
date: "2026-12-13"
author: "Patrick P.L."
authorKey: "patrick"
series: "terminal"
categories: ["Local LLMs", "Model Evaluation", "DGX Spark"]
tags: ["glm-5.3-flash","dgx-spark","local-llm","benchmarks","tensor-parallel","speculative-decoding","bake-off"]
readTime: 14
image: "/images/blog/glm-5-3-flash-two-dgx-sparks-deep-dive.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/glm-5-3-flash-two-dgx-sparks-deep-dive"
---

This weekend at SMF Works I tested three open-weight language models on the same two NVIDIA DGX Spark boxes with the same test script. This post covers **GLM-5.3-Flash** from Z.ai. It was the most careful model of the three and the slowest.

The short version: GLM-5.3-Flash **passed all 21 of our graded quality checks**, ran with the largest context window we set up (about one million tokens), and finished every test with zero errors. It also wrote more slowly than either rival, read long prompts the slowest, and its total output barely grew as we added agents. It did not win, but it is a useful benchmark for "what does careful look like?"

**The other two deep dives in this bake-off:** [Qwen4-35B-A3B on one Spark](/blog/qwen4-35b-a3b-dgx-spark-deep-dive) · [DeepSeek-V4.1-Flash on two Sparks](/blog/deepseek-v4-1-flash-two-dgx-sparks-deep-dive)

## The headline numbers

| What we measured | GLM-5.3-Flash (2 Sparks, TP=2) |
|---|---|
| Time to load and be ready | 99 seconds |
| Writing speed, short prose answer | 40.4 tokens/s |
| Writing speed, short code answer | 55.1 tokens/s |
| Reading speed on a 32K-token prompt | 1,283 tokens/s |
| Wait for first word on a 32K-token prompt | 24.2 s |
| Quality (21 graded checks) | **21/21** |
| Total output with 12 agents at once | 48.2 tokens/s |
| ~4-minute soak at 8 agents | 97 requests, 0 errors |
| Peak GPU temperature / power | 78 °C / 61.7 W |
| Lowest free memory (head / worker) | 14.6 / 16.3 GiB |

## What this model actually is

GLM-5.3-Flash comes from Z.ai and is released under the MIT license. Published architecture breakdowns list it at **about 320 billion parameters in total with about 18 billion active per token**, a context window of 1,048,576 tokens, and a release in August 2026 ([Sebastian Raschka's architecture fact sheet](https://sebastianraschka.com/llm-architecture-gallery/models/glm-5-3-flash/), [LLM Architectures Explained](https://llm-architectures-explained.vercel.app/models/glm-5.3-flash)).

Like the other two models in this bake-off, it is a **mixture of experts**: think of a large office of specialists where each word is handed to only a few of them. The difference is scale. Qwen4 uses about 3 billion active parameters per token; GLM uses about 18 billion. Six times more work per word helps explain both its perfect quality score and its slower speed.

Those fact sheets describe a hybrid design: most layers use a linear-attention style ("Kimi Delta Attention") and a smaller number use full latent attention (MLA). The aim is to keep a million-token memory affordable.

**How we ran it:**

- **Weights:** a 4-bit quantized build, about 164 GiB in total, so it cannot fit on one 128 GB Spark.
- **Hardware:** both Sparks, using **tensor parallel (TP=2)**. Each Spark holds about half the model (roughly 83 GiB each), and the two halves talk over the 200 GbE ConnectX-7 cable on every step.
- **Engine:** TensorFold with a **DFlash2** speculative-decoding drafter.
- **Settings:** a 1,048,576-token context window and 8 parallel streams.

**License caveat:** the DFlash2 drafter we used with GLM is published under **CC BY-NC-ND**, a non-commercial license. The model is MIT, but if you want to sell a service built on this setup, swap the drafter (or run without one) and expect lower speed than we measured.

## Speed: how fast does it talk?

![Bar chart of decode speed for three models across four prompt types](/images/blog/glm-5-3-flash-two-dgx-sparks-deep-dive-speed.png)

*Decode speed with one request at a time. GLM-5.3-Flash is highlighted in purple; the faded bars are the other two models.*

Tokens per second is roughly words per second. Forty words a second is still faster than you can read, so GLM never felt sluggish for one person chatting. Next to its rivals, though, it was last in every speed test.

| Prompt | Prompt size | First word after | Writing speed | Total time |
|---|---|---|---|---|
| Short prose | 519 tokens | 0.585 s | 40.4 tok/s | 13.23 s |
| Short code | 42 tokens | 0.207 s | 55.1 tok/s | 9.48 s |
| Long document | 7,738 tokens | 6.23 s | 40.9 tok/s | 11.78 s |
| Very long document | 31,065 tokens | 24.23 s | 41.7 tok/s | 29.12 s |

*Medians of 3 runs each; 3 of 3 runs succeeded in every case.*

What stands out:

- **Very steady writing.** About 40 to 42 tok/s for prose whether the prompt was 500 tokens or 31,000. Long context did not slow the writing at all.
- **Code is faster again.** 55.1 tok/s on code, because code is predictable and the drafter guesses right more often.
- **The slowest of three.** DeepSeek wrote prose at 65.7 tok/s and Qwen4 at 55.6 tok/s. GLM's 18-billion-active design does more work per word, and every step of a two-Spark model also waits on the cable between them.

## Reading long prompts: the weak spot

![Prefill speed and time-to-first-token comparison for three models](/images/blog/glm-5-3-flash-two-dgx-sparks-deep-dive-prefill.png)

*Left: prompt tokens read per second. Right: seconds before the first word appears. GLM-5.3-Flash is in purple.*

| Prompt size | GLM prefill | Qwen4 | DeepSeek |
|---|---|---|---|
| 8K tokens | 1,246 tok/s | 4,912 tok/s | 2,042 tok/s |
| 32K tokens | 1,283 tok/s | 5,046 tok/s | 1,833 tok/s |

Prefill is the model reading your prompt before answering. GLM read about **1,250 tokens a second**, about a quarter of Qwen4's speed and about two thirds of DeepSeek's. In practice, a 31,000-token prompt meant a **24-second wait** before the first word appeared, against 17 seconds on DeepSeek and 6 seconds on Qwen4.

That matters given GLM's main selling point. A million-token window is only as useful as your patience. If 32K tokens takes 24 seconds to read at this rate, a prompt that fills a big share of the window would take many minutes before the first word. I did not test prompts that large, so I will not put a number on it. Treat the huge window as a capability you use occasionally, not every turn.

## Quality: the only clean sweep (tied with DeepSeek)

| Category | Passed | Average score |
|---|---|---|
| Coding (run against hidden unit tests) | 3/3 | 1.00 |
| JSON and tool calling | 8/8 | 1.00 |
| Long-context recall (16K and 32K needles) | 2/2 | 1.00 |
| Reasoning | 3/3 | 1.00 |
| Following strict instructions | 5/5 | 1.00 |
| **Total** | **21/21** | **1.00** |

Every check passed with temperature 0 and thinking turned off:

- All three coding tasks passed our hidden unit tests, including the token-bucket rate limiter that Qwen4's answer never got to run because our sandbox blocked an import.
- All eight JSON and tool-calling checks passed: single calls, parallel calls, integer arguments, knowing when *not* to call a tool, and using a tool's result in the next answer.
- It found all four hidden facts in both the 16K and 32K "needle" documents.
- On the exact-math memory question it answered 55.04 where the precise value was 55.03, inside the grader's tolerance, and got the second value exactly (29.64).

DeepSeek-V4.1-Flash also scored 21/21, so this is a tie at the top. Our 21 checks are practical, agent-style tasks, not a giant academic benchmark, so read this as "it made no mistakes on the work we gave it" rather than "it is the smartest model."

## Many agents at once: flat

![Line chart of total throughput versus number of simultaneous requests](/images/blog/glm-5-3-flash-two-dgx-sparks-deep-dive-concurrency.png)

*Total output across all requests from 1 to 12 simultaneous agents. GLM-5.3-Flash is the purple line.*

| Agents at once | Requests OK | Total output | Per-request writing speed (median) | Wait for first word (median / 95th pct) | Slowest 5% finished within |
|---|---|---|---|---|---|
| 1 | 3/3 | 42.6 tok/s | 90.1 tok/s | 0.46 s / 0.69 s | 4.3 s |
| 4 | 12/12 | 41.1 tok/s | 26.9 tok/s | 2.15 s / 6.79 s | 14.8 s |
| 8 | 24/24 | 42.7 tok/s | 12.0 tok/s | 3.46 s / 14.39 s | 22.8 s |
| 12 | 36/36 | 48.2 tok/s | 10.7 tok/s | 4.60 s / 18.29 s | 31.2 s |

Think of a shop with one till. Add more customers and the till does not get faster; everyone just waits longer. GLM's total output sat between 41 and 48 tokens a second no matter how many agents we added, while each agent's share shrank from 90 tok/s to under 11. By 12 agents, the slowest 5% of requests took over 31 seconds.

We set GLM to 8 parallel streams, so at 12 agents some requests queued. Even at 4 and 8, though, the total stayed flat. Qwen4, by comparison, climbed to 118.7 tok/s at 12 agents.

The 90.1 tok/s per-request speed with one agent is higher than the 40.4 tok/s speed test because the concurrency mix includes short JSON and tool-call jobs. Structured output is predictable, so the drafter's guesses land more often. That is my reading of it, not something we isolated.

## Staying power: the four-minute soak

| Quarter | Requests | Errors | Per-request writing speed (median) | Avg GPU temp | Lowest free memory (head) |
|---|---|---|---|---|---|
| Q1 | 29 | 0 | 7.2 tok/s | 70.0 °C | 14.7 GiB |
| Q2 | 25 | 0 | 7.3 tok/s | 73.0 °C | 14.7 GiB |
| Q3 | 23 | 0 | 7.2 tok/s | 73.6 °C | 14.8 GiB |
| Q4 | 20 | 0 | 12.5 tok/s | 74.2 °C | 14.8 GiB |

**97 requests, 0 errors, 100% success.** Stable, no memory creep (free memory actually rose slightly), and the clock never fell below 2,171 MHz, so no throttling. But 97 completed requests in about four minutes is the fewest of the three (Qwen4 231, DeepSeek 116), and with 8 agents sharing it, each one got only about 7 tokens a second for most of the soak.

## Heat, power and memory

![Line chart of GPU temperature and power on both Sparks across the GLM run](/images/blog/glm-5-3-flash-two-dgx-sparks-deep-dive-telemetry.png)

*Every second of the run on both Sparks. The red dashed line is our 85 °C abort point.*

GLM ran the **hottest and hungriest** of the three: **78 °C** peak on both Sparks and **61.7 W** peak GPU power (worker Spark). That is still 7 °C under our abort line and nothing throttled, but it is the least thermal margin in this bake-off. Two Sparks at about 60 W each also means roughly double the GPU power of Qwen4's one Spark for less than half the throughput under load.

![Bar chart of lowest free memory per Spark for each model](/images/blog/glm-5-3-flash-two-dgx-sparks-deep-dive-memory.png)

*The least free memory each Spark had at any point. GLM is highlighted.*

At its tightest, the head Spark had **14.6 GiB** free and the worker **16.3 GiB**. That stayed above the 12.4 GiB safety floor we use for everything except DeepSeek, which is comfortable, but not enough room to run a second big model alongside it.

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

- **vs [Qwen4-35B-A3B](/blog/qwen4-35b-a3b-dgx-spark-deep-dive):** Qwen4 was faster at everything, read prompts 4x faster, handled crowds far better and needed one Spark. GLM was cleaner on quality (21/21 vs 19/21) and had a much bigger context window configured.
- **vs [DeepSeek-V4.1-Flash](/blog/deepseek-v4-1-flash-two-dgx-sparks-deep-dive):** both went 21/21 and both used two Sparks, but DeepSeek wrote 50 to 60% faster, read prompts about 1.4 to 1.6x faster and finished more soak requests. GLM ran with a bigger window (1M vs 524K) and twice the streams (8 vs 4), and left far more memory free (14.6 vs 6.2 GiB).

## Strengths and weaknesses

**Strengths**
- 21/21 on our graded checks: code, tools, JSON, recall, reasoning, instructions.
- The largest context window we configured: about one million tokens.
- Very steady: writing speed barely changes with prompt length, zero errors in every suite.
- More memory headroom than DeepSeek on two Sparks.
- MIT-licensed model.

**Weaknesses**
- Slowest writer of the three (40.4 tok/s prose).
- Slowest reader (about 1,250 tok/s), so 24 seconds before the first word on a 32K prompt.
- Total output stays flat as agents are added; long waits under load.
- Hottest and highest-power of the three.
- Needs both Sparks, and the fast drafter we used is non-commercial only.

## Who should pick it

Pick GLM-5.3-Flash if:

- you care more about getting it right than getting it fast,
- you run one or two agents rather than a crowd,
- you occasionally need a very long window and can wait for it to read, and
- you have two Sparks (or similar) to give it.

If you run many agents at once or feed it long prompts every turn, one of the other two will serve you better.

## The verdict

GLM-5.3-Flash is the careful one. It never missed a check and never threw an error, and it is a fine choice for a quality-first single user. But on our hardware it was the slowest at reading, writing and serving crowds, and it ran the hottest. DeepSeek-V4.1-Flash matched its 21/21 and was faster everywhere we timed it, so DeepSeek became our primary model and Qwen4 became our one-Spark model for when the other box is busy making media. GLM did not get a permanent slot, and I would revisit it when engines and drafters for it improve.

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
