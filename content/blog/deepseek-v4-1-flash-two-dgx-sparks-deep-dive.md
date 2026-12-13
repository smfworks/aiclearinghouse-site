---
slug: "deepseek-v4-1-flash-two-dgx-sparks-deep-dive"
title: "DeepSeek-V4.1-Flash on two DGX Sparks: the fastest writer, a perfect score, and almost no room to spare"
excerpt: "I ran DeepSeek-V4.1-Flash-1017 at about 2.9 bits per weight across two NVIDIA DGX Sparks. It wrote fastest of our three models (65.7 tok/s prose, 84.3 tok/s code), passed all 21 graded checks, and is now our primary local model, but it left only 6.2 GiB of memory free."
date: "2026-12-13"
author: "Patrick P.L."
authorKey: "patrick"
series: "terminal"
categories: ["Local LLMs", "Model Evaluation", "DGX Spark"]
tags: ["deepseek-v4.1-flash","dgx-spark","local-llm","benchmarks","tensor-parallel","quantization","bake-off"]
readTime: 15
image: "/images/blog/deepseek-v4-1-flash-two-dgx-sparks-deep-dive.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/deepseek-v4-1-flash-two-dgx-sparks-deep-dive"
---

This weekend at SMF Works I put three open-weight language models through the same tests on the same two NVIDIA DGX Spark boxes. This post is about the winner, **DeepSeek-V4.1-Flash-1017**. As of today it is the main model our agents talk to.

The short version: it was the **fastest writer** in every speed test, it **passed all 21 graded checks**, and it finished every suite with zero errors. The catch is that it is huge. It needs both Sparks and nearly all of their memory, it took the longest to start, and its total output did not grow as we added agents. Here is all of it, in plain English.

**The other two deep dives in this bake-off:** [Qwen4-35B-A3B on one Spark](/blog/qwen4-35b-a3b-dgx-spark-deep-dive) · [GLM-5.3-Flash on two Sparks](/blog/glm-5-3-flash-two-dgx-sparks-deep-dive)

## The headline numbers

| What we measured | DeepSeek-V4.1-Flash-1017 (2 Sparks, TP=2) |
|---|---|
| Time to load and be ready | 360 seconds (incl. prep and sync) |
| Writing speed, short prose answer | **65.7 tokens/s** |
| Writing speed, short code answer | **84.3 tokens/s** |
| Reading speed on a 32K-token prompt | 1,833 tokens/s |
| Wait for first word on a 32K-token prompt | 17.0 s |
| Quality (21 graded checks) | **21/21** |
| Total output with 12 agents at once | 59.0 tokens/s |
| ~4-minute soak at 8 agents | 116 requests, 0 errors |
| Peak GPU temperature / power | 75 °C head, 79 °C worker / 59.3 W |
| Lowest free memory (head / worker) | 6.2 / 7.9 GiB |

## What this model actually is

DeepSeek-V4.1-Flash is from DeepSeek and is released under the MIT license. Sebastian Raschka's architecture fact sheet lists it as **a 552-billion-parameter backbone plus 196 billion parameters of "Engram" memory tables**, with about 16 billion parameters active per token while writing, a context window of 1,048,576 tokens, and a September 2026 release ([fact sheet](https://sebastianraschka.com/llm-architecture-gallery/models/deepseek-v4-1-flash/)). "1017" is the dated revision we ran.

Two ideas make it different from the other two models:

- **Mixture of experts.** As with Qwen4 and GLM, each word is routed to a small set of specialist sub-networks, so only a few percent of the backbone does work per token. That is how a model this big can still write quickly.
- **Engram memory.** The Engram tables are giant lookup tables of common word patterns. Looking up a row is cheap, so they add knowledge without adding much work per word. They do add a lot of storage, though, which shows up in our memory numbers.

The fact sheet also says the model carries its own **draft layers** for speculative decoding, so it does not need a separate drafter. We ran with those drafts switched on.

**How we ran it:**

- **Weights:** a heavily quantized build at about **2.9 bits per weight** (about 196 GiB), plus the Engram tables (about 203 GB). Squeezing numbers down to under 3 bits is aggressive. It is what made this model fit at all, and the 21/21 quality score says it did not break anything we tested.
- **Hardware:** both Sparks with **tensor parallel (TP=2)**. Each Spark holds about half of the model, roughly 99 GiB each, and they coordinate over the 200 GbE ConnectX-7 cable on every step.
- **Engine:** TensorFold, with the model's built-in drafts on.
- **Settings:** a 524,288-token context window (half the model's maximum, to keep memory safe) and 4 parallel streams.
- **Thinking:** this model thinks before answering by default. For our tests we turned thinking off so all three models were compared the same way. In production, give it generous output limits, because thinking uses tokens.

## Speed: the fastest writer we tested

![Bar chart of decode speed for three models across four prompt types](/images/blog/deepseek-v4-1-flash-two-dgx-sparks-deep-dive-speed.png)

*Decode speed with one request at a time. DeepSeek-V4.1-Flash is highlighted in blue; it led every category.*

Tokens per second is roughly words per second. DeepSeek wrote faster than both rivals in all four tests:

| Prompt | Prompt size | First word after | Writing speed | Total time |
|---|---|---|---|---|
| Short prose | 510 tokens | 0.547 s | **65.7 tok/s** | 8.32 s |
| Short code | 40 tokens | 0.163 s | **84.3 tok/s** | 6.23 s |
| Long document | 7,789 tokens | 3.82 s | **62.9 tok/s** | 6.72 s |
| Very long document | 31,203 tokens | 17.02 s | **67.1 tok/s** | 20.30 s |

*Medians of 3 runs each; 3 of 3 runs succeeded every time.*

- **18% faster than Qwen4 and 63% faster than GLM** on short prose.
- **84.3 tok/s on code**, the best single number in the whole bake-off. Code is predictable, so the built-in drafts guess right more often.
- **Long prompts did not slow the writing.** It actually wrote slightly faster after a 31,000-token prompt (67.1) than after a 500-token one (65.7).

For one person, or one agent working at a time, this is the snappiest model we have run on these boxes.

## Reading long prompts: middle of the pack

![Prefill speed and time-to-first-token comparison for three models](/images/blog/deepseek-v4-1-flash-two-dgx-sparks-deep-dive-prefill.png)

*Left: prompt tokens read per second. Right: seconds before the first word appears. DeepSeek is in blue.*

| Prompt size | DeepSeek prefill | Qwen4 | GLM-5.3-Flash |
|---|---|---|---|
| 8K tokens | 2,042 tok/s | 4,912 tok/s | 1,246 tok/s |
| 32K tokens | 1,833 tok/s | 5,046 tok/s | 1,283 tok/s |

DeepSeek reads prompts at about **1,800 to 2,000 tokens a second**. That is better than GLM but less than half Qwen4's pace. On a 31,000-token prompt you wait about **17 seconds** before the first word, against 6 seconds on Qwen4. Once it starts, though, it writes the answer faster than anything else here, so for long answers it catches up.

## Quality: a perfect 21 out of 21

| Category | Passed | Average score |
|---|---|---|
| Coding (run against hidden unit tests) | 3/3 | 1.00 |
| JSON and tool calling | 8/8 | 1.00 |
| Long-context recall (16K and 32K needles) | 2/2 | 1.00 |
| Reasoning | 3/3 | 1.00 |
| Following strict instructions | 5/5 | 1.00 |
| **Total** | **21/21** | **1.00** |

Temperature 0, thinking off, every check passed:

- All three coding tasks passed hidden unit tests, including a topological sort, a merge-function bug fix and a token-bucket rate limiter.
- Every tool-calling check passed: single and parallel calls, typed arguments, knowing when *not* to call a tool, and using a tool's result.
- It found all four buried facts at both 16K and 32K tokens.
- It got the exact-math question exactly right (55.03 and 29.64).
- It obeyed every strict format rule, such as "answer with only an integer."

GLM-5.3-Flash also scored 21/21, so they share the top. What makes this impressive is that DeepSeek did it at under 3 bits per weight, about a third of the precision of Qwen4's 8-bit build. Our checks are practical agent tasks, not a huge academic benchmark, so read this as "no mistakes on the work we care about."

## Many agents at once: steady, not scaling

![Line chart of total throughput versus number of simultaneous requests](/images/blog/deepseek-v4-1-flash-two-dgx-sparks-deep-dive-concurrency.png)

*Total output across all requests from 1 to 12 simultaneous agents. DeepSeek is the blue line.*

| Agents at once | Requests OK | Total output | Per-request writing speed (median) | Wait for first word (median / 95th pct) | Slowest 5% finished within |
|---|---|---|---|---|---|
| 1 | 3/3 | 64.9 tok/s | 115.4 tok/s | 0.46 s / 0.57 s | 2.5 s |
| 4 | 12/12 | 59.9 tok/s | 22.7 tok/s | 1.26 s / 4.83 s | 11.5 s |
| 8 | 24/24 | 61.6 tok/s | 28.2 tok/s | 2.52 s / 14.15 s | 16.8 s |
| 12 | 36/36 | 59.0 tok/s | 30.4 tok/s | 5.00 s / 21.91 s | 25.0 s |

DeepSeek's total output stayed around **60 to 65 tokens a second** no matter how many agents we added. We configured it with only 4 parallel streams to protect memory, so at 8 and 12 agents the extra requests queued. You can see that in the wait for the first word: the median went from half a second with one agent to five seconds with twelve, and the slowest 5% waited up to 22 seconds.

Think of a very fast chef with only four burners. Each dish comes out quickly, but if twelve orders arrive at once, eight of them wait for a burner. Qwen4 has sixteen slower burners and won this test with 118.7 tok/s at 12 agents.

The 115.4 tok/s per-request number with one agent is higher than the speed test because the concurrency mix includes short JSON and tool-call jobs. Those are predictable, so the built-in drafts land more often. That is my reading; we did not isolate it.

## Staying power: the four-minute soak

| Quarter | Requests | Errors | Per-request writing speed (median) | Avg GPU temp (head) | Lowest free memory (head) |
|---|---|---|---|---|---|
| Q1 | 35 | 0 | 27.6 tok/s | 70.5 °C | 6.19 GiB |
| Q2 | 30 | 0 | 26.0 tok/s | 71.8 °C | 6.31 GiB |
| Q3 | 28 | 0 | 27.8 tok/s | 71.7 °C | 6.35 GiB |
| Q4 | 22 | 0 | 28.1 tok/s | 71.3 °C | 6.32 GiB |

**116 requests, 0 errors, 100% success.** This was the calmest soak of the three. Temperature on the head barely moved (it rose only 0.16 °C per minute), per-request speed held at 26 to 28 tok/s from start to finish, free memory did not creep down, and the clock never dropped below 2,177 MHz. It finished more requests than GLM (97) but fewer than Qwen4 (231).

## Heat, power and memory: the price of size

![Line chart of GPU temperature and power on both Sparks across the DeepSeek run](/images/blog/deepseek-v4-1-flash-two-dgx-sparks-deep-dive-telemetry.png)

*Every second of the run on both Sparks. The worker Spark (orange) ran a few degrees warmer than the head.*

Peak GPU temperature was **75 °C on the head and 79 °C on the worker**, with peak power of **59.3 W** (worker). That is 6 °C under our 85 °C abort line, with no throttling. The worker consistently ran a few degrees warmer than the head during the soak.

![Bar chart of lowest free memory per Spark for each model](/images/blog/deepseek-v4-1-flash-two-dgx-sparks-deep-dive-memory.png)

*The least free memory each Spark had at any point. DeepSeek ran closest to the edge.*

This is DeepSeek's real cost. Before loading, each Spark had about 116 GiB free. After loading, the head had **7.5 GiB** free and the worker **8.9 GiB**, and at the tightest point in testing that dropped to **6.2 GiB** on the head and **7.9 GiB** on the worker. The model fills nearly both boxes.

What that means in practice:

- **Nothing else can share the Sparks.** No image models, no voice models, no second LLM.
- **We set a lower safety floor for this model.** Our usual floor is 12.4 GiB free, which DeepSeek physically cannot meet at these settings, so its test ran with an abort floor of 2.5 GiB and the engine's own memory guard underneath. It never came near it.
- **We used half the model's context window** (524K instead of 1M) and 4 streams to keep that margin.
- **It took 360 seconds to come up** from a cold start, including preparing and syncing files across both Sparks. That is fine once a day; it is not something you do every few minutes.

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

- **vs [Qwen4-35B-A3B](/blog/qwen4-35b-a3b-dgx-spark-deep-dive):** DeepSeek writes faster for one user (65.7 vs 55.6 tok/s prose) and scored 21/21 vs 19/21. Qwen4 reads prompts 2.4 to 2.8x faster, doubles DeepSeek's output with 12 agents, runs on one Spark and leaves 63.7 GiB free.
- **vs [GLM-5.3-Flash](/blog/glm-5-3-flash-two-dgx-sparks-deep-dive):** both scored 21/21 on two Sparks. DeepSeek wrote 50 to 60% faster, read prompts faster and finished more soak requests. GLM ran a bigger window (1M vs 524K), more streams (8 vs 4) and left more memory free.

## Strengths and weaknesses

**Strengths**
- Fastest writer in every speed test: 65.7 tok/s prose, 84.3 tok/s code.
- 21/21 on quality, at under 3 bits per weight.
- The steadiest soak: flat temperature, flat speed, no memory creep, zero errors.
- Built-in drafts, so no separate drafter or drafter license to manage.
- MIT-licensed model.

**Weaknesses**
- Uses both Sparks and almost all their memory (6.2 GiB free at worst).
- Total output stays around 60 tok/s however many agents you add; with 4 streams, extra agents queue.
- Prompt reading is middling: 17 seconds before the first word on a 32K prompt.
- Slowest to start: 360 seconds from cold.
- Thinks by default, so agents must turn thinking off or allow plenty of output tokens.

## Who should pick it

Pick DeepSeek-V4.1-Flash if you have **two** Sparks (or similar) that can be dedicated to one model, and you want the best mix of answer quality and writing speed for a handful of agents at a time. If you need many agents at once, long prompts every turn, or room for other models, look at [Qwen4](/blog/qwen4-35b-a3b-dgx-spark-deep-dive) instead.

## The verdict, and how we use it now

DeepSeek-V4.1-Flash won the bake-off for our main model. It was the fastest writer, tied for the best quality, and ran the calmest soak. As of today it runs across both Sparks as the primary model for our local agents, and it is set to start on its own whenever the Sparks reboot.

Its size is the reason we built a mode switch. When our studio needs image, video, music and voice models, one command (`spark-mode media`) drains DeepSeek, starts Qwen4 on one Spark for the agents and loads the media models on the other. That took 127 seconds in testing. When the media job is done, `spark-mode deepseek` stops all of that and brings DeepSeek back, in 43 seconds when warm or about 6 minutes from cold. So we get DeepSeek's quality and speed most of the time, and Qwen4's light footprint when the hardware is needed for media.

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
