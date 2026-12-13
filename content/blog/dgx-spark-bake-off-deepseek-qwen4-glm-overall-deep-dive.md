---
slug: "dgx-spark-bake-off-deepseek-qwen4-glm-overall-deep-dive"
title: "Three models, two DGX Sparks, one switch: the full bake-off and why DeepSeek runs our lab with Qwen4 on standby"
excerpt: "The complete technical write-up of our DGX Spark bake-off: Qwen4-35B-A3B, GLM-5.3-Flash and DeepSeek-V4.1-Flash through four suites with 0 errors. DeepSeek is now primary across both Sparks, and one command swaps in Qwen4 plus our media models when the studio needs the hardware."
date: "2026-12-13"
author: "Patrick P.L."
authorKey: "patrick"
series: "terminal"
categories: ["Local LLMs", "Model Evaluation", "DGX Spark", "Infrastructure"]
tags: ["dgx-spark", "deepseek-v4.1-flash", "qwen4", "glm-5.3-flash", "tensorfold", "tensor-parallel", "roce", "benchmarks", "bake-off"]
readTime: 24
image: "/images/blog/dgx-spark-bake-off-deepseek-qwen4-glm-overall-deep-dive.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/dgx-spark-bake-off-deepseek-qwen4-glm-overall-deep-dive"
---

Earlier today I published three posts, one per model, from the DGX Spark bake-off we ran this weekend at SMF Works. This is the fourth: the whole thing in one place, at the deepest technical level. It covers the hardware and network, the tuning, how the test harness scores things, how each model was served, a side-by-side of every number, why each model won or lost where it did, and the setup we picked as a result.

That setup in one sentence: **DeepSeek-V4.1-Flash runs as our primary model across both Sparks, and one command swaps it out for Qwen4 on one Spark plus our image, video, music and voice models on the other whenever the studio is making media, then swaps it back.** That gives us the strongest model we tested most of the time, and a still-strong model during media work.

None of this would have taken one weekend without **Mia's AI Lab** ([mia-ai.net](https://mia-ai.net/)). All three models ran from Mia's free, open-source DGX Spark serving recipes built on the TensorFold engine. More on that in the Credits section. Short version: thank you, Mia.

**The per-model deep dives:** [Qwen4-35B-A3B on one Spark](/blog/qwen4-35b-a3b-dgx-spark-deep-dive) · [GLM-5.3-Flash on two Sparks](/blog/glm-5-3-flash-two-dgx-sparks-deep-dive) · [DeepSeek-V4.1-Flash on two Sparks](/blog/deepseek-v4-1-flash-two-dgx-sparks-deep-dive)

## TL;DR

| | Qwen4-35B-A3B-FP8 | GLM-5.3-Flash | DeepSeek-V4.1-Flash-1017 |
|---|---|---|---|
| Hardware | 1 Spark, TP=1 | 2 Sparks, TP=2 | 2 Sparks, TP=2 |
| Best at | Prefill, concurrency, headroom | Clean quality at 1M context | Single-stream decode + clean quality |
| Single-stream prose decode | 55.6 tok/s | 40.4 tok/s | **65.7 tok/s** |
| 32K prefill | **5,046 tok/s** | 1,283 tok/s | 1,833 tok/s |
| Quality | 19/21 | **21/21** | **21/21** |
| Aggregate at 12 concurrent | **118.7 tok/s** | 48.2 tok/s | 59.0 tok/s |
| Lowest free memory (head) | **63.7 GiB** | 14.6 GiB | 6.2 GiB |
| Role now | LLM during media mode | Not deployed | **Primary** |

Across all three models and all four suites: **0 request errors, 0 aborts.**

## The rig: hardware and network

**Two NVIDIA DGX Sparks.** Each one is a GB10 Grace Blackwell box with **128 GB of unified memory**, running ARM64 Ubuntu. "Unified" is the detail that shapes everything below. The CPU and GPU share one pool, so model weights, KV cache, the page cache from file reads, Docker and the OS all compete for the same 128 GB. There is no separate VRAM number to watch. The honest number is Linux's `MemAvailable`, and that is what our harness tracks.

**The interconnect.** The two Sparks are joined by a single ConnectX-7 cable at **200 GbE**. A single physical port on the Spark appears as two network interfaces and two RDMA devices, and we addressed and used **both rails with RoCE v2** (RDMA over Converged Ethernet), so the GPUs move tensor-parallel traffic without going through the normal TCP stack. Both ends run **MTU 9000** (jumbo frames). Tensor parallel means the two Sparks exchange data on every layer of every token, so this cable sits on the critical path for GLM and DeepSeek. It does not matter for Qwen4, which runs on one box.

**Shared weights over NFS.** The head Spark exports its model cache read-only over NFS to the worker, so big checkpoints are downloaded once rather than twice. For DeepSeek that matters: the quantized checkpoint is about 196 GiB and the Engram tables add about 203 GB more.

**Naming.** The **head Spark** hosts the OpenAI-compatible API and TP rank 0. The **worker Spark** holds rank 1 for the two-box models and runs the media stack in media mode.

## Baseline tuning (identical for every run)

| Setting | Value | Why |
|---|---|---|
| GPU clock cap | 2,200 MHz on both Sparks (`nvidia-smi -lgc 0,2200`) | In TP=2 the two ranks synchronize inside every layer, so the slower GPU sets the pace. Same cap on both keeps them in step; it also trims power and heat |
| Time sync | chrony on both | Clean cross-box telemetry and logs |
| NVMe read-ahead | 8,192 KB | Faster sequential reads of 50 to 200 GiB weight files at load |
| Thermal abort | 85 °C GPU, either Spark | Hard stop before anything gets warm enough to throttle |

The cap held. Across all runs, no GPU's sampled clock fell below 2,164 MHz, so nothing throttled.

## The harness: what we measured and how it is scored

One Python file, standard library only, run on the head Spark against `/v1/chat/completions`. A telemetry thread samples `MemAvailable` every 0.25 s on the head, and GPU temperature, power and clock every second on the head, plus the worker over SSH. Before any suite it **calibrates characters per token** with two `max_tokens=1` requests of different sizes, so its 8K and 32K prompts really are about 8K and 32K tokens for each tokenizer. It measured 4.31 chars/token for Qwen4, 4.64 for GLM and 4.74 for DeepSeek.

### Suite 1: speed

Single streaming requests: a ~500-token prose prompt, a tiny code prompt, and ~8K and ~32K-token documents, up to 500 output tokens, 3 repetitions each, medians reported.

- **TTFT** = time from sending the request to the first streamed token.
- **Decode tok/s** = (completion tokens − 1) ÷ (time of last token − time of first token). It is pure generation speed, with the prompt-reading time excluded.
- **Prefill tok/s** = prompt tokens ÷ TTFT. That includes HTTP and scheduling overhead, so it slightly *understates* raw prefill. It is the number a user actually feels.

### Suite 2: quality

21 deterministic checks at **temperature 0 with thinking off**, so every model is judged on its direct answer under identical sampling. Everything is graded by code:

| Category | Checks | How it is scored |
|---|---|---|
| Code | 3 | Model-written Python is executed against hidden unit tests in a restricted subprocess (import allow-list, CPU and memory caps) |
| JSON and tools | 8 | 3 strict-JSON tasks parsed and field-checked (including arithmetic); 5 tool-calling tasks: single call, parallel calls, integer argument typing, *not* calling a tool when none is needed, and using a tool's result in the follow-up |
| Long context | 2 | 4 facts hidden in 16K and 32K-token documents; all 4 must come back |
| Reasoning | 3 | Two free-text answers graded by regex "concept groups" (need 3 groups present), plus a KV-cache memory calculation that must match to two decimals |
| Instructions | 5 | Negative-constraint tasks checked programmatically: exactly three bullets, one sentence ending in a given word, only an integer, five lowercase commands, two sentences ending in a token |

### Suite 3: stepped concurrency

1, 4, 8 and 12 concurrent requests, 3 rounds per step, 15 s cool-down between steps. The payload is a realistic agent mix: prompts from about 200 tokens up to 8K, plus JSON and tool-call jobs. Reported per step: success rate, **aggregate tok/s** (all output tokens ÷ wall time), per-request decode p50, TTFT p50 and p95, latency p95, and peak temperature, power and lowest memory.

One thing to keep in mind: each engine has a fixed number of parallel slots. We configured **16 for Qwen4, 8 for GLM and 4 for DeepSeek**. Above the slot count, the harness is measuring queueing, and it is reported as such.

### Suite 4: resiliency soak

8 concurrent streams for a 240 s target (the actual windows ran 250 to 260 s while in-flight requests finished), with 1 s telemetry. The soak is cut into quarters. For each request the harness computes a **latency ratio**: its total time ÷ the median time for the same request profile in the first 20% of the run. Then it flags:

- p95 latency drift above 1.5x from Q1 to Q4,
- memory creep in `MemAvailable`,
- clock throttling,
- stream stalls (the largest gap between tokens),
- swap above 0.5 GiB.

No model drifted, crept or throttled. All three tripped the swap flag, but swap sat flat at 0.72 GiB for Qwen4, 0.73 GiB for GLM and 1.31 to 1.40 GiB for DeepSeek from the first sample to the last. It was already in use before the runs and did not grow.

### Safety floors, and the deliberate DeepSeek exception

The harness aborts at once if any GPU reaches 85 °C or `MemAvailable` drops below a floor on either Spark. It closes every connection, writes `ABORTED.json` and exits with status 3. Our standing floor is **12.4 GiB**, and Qwen4 and GLM ran under it.

DeepSeek could not, by design. At the recipe's defaults its weights take about 99 GiB per Spark, and its start script refuses to launch unless **112 GiB** is free on each box. After load, the head had 7.5 GiB free and the worker 8.9 GiB. A 12.4 GiB floor was structurally unreachable. So we made a deliberate exception and leaned on the protection the recipe ships with:

- the engine's **12.2 GiB memory reserve** at load, which shapes how much it allocates up front, and
- the recipe's **memory guard**, which stops the server if `MemAvailable` stays under **2.5 GiB for 4 seconds**, or immediately under a **1.0 GiB** hard line. It is sampled every 0.25 s.

The harness floor for DeepSeek was set to match: **2.5 GiB** on both Sparks. Mia's documentation is candid that the guard is "a brake, not a guarantee", so we also stopped everything else on both boxes for the run. The lowest we saw was 6.2 GiB on the head and 7.9 GiB on the worker, well clear of both lines.

## How each model was served

All three ran on **TensorFold**, the native Zig/CUDA inference engine that Mia's recipes build and patch for the Spark's GB10 (sm_121), behind an OpenAI-compatible API.

| | Qwen4-35B-A3B-FP8 | GLM-5.3-Flash | DeepSeek-V4.1-Flash-1017 |
|---|---|---|---|
| Recipe | Mia's AI Lab, single-Spark Qwen4 | Mia's AI Lab, 2x Spark GLM-5.3-Flash | Mia's AI Lab, 2x Spark DeepSeek-V4.1-Flash |
| Topology | TP=1, head Spark only | TP=2, one rank per Spark | TP=2, one rank per Spark |
| Weights | Official FP8, ~56 GiB | 4-bit EXL3, ~164 GiB total (~83 GiB per Spark) | EXL3 ~2.9 bits per weight, ~196 GiB, plus ~203 GB Engram tables (~99 GiB resident per Spark) |
| Speculative decoding | DFlash2 drafter (~0.75 GiB) | DFlash2 drafter | No DFlash2; the model's own built-in draft layers, on |
| Context configured | 131,072 | 1,048,576 | 524,288 |
| Parallel streams | 16 | 8 | 4 |
| Load to ready | 77 s | 99 s | 360 s (start script incl. prep and cross-Spark sync; the engine reported 29.4 s for the load itself) |

Model specs, from public sources:

- **Qwen4-35B-A3B** (Alibaba, Apache 2.0): about 35B total and ~3B active parameters per token. It is a mixture of experts with 256 experts (8 routed + 1 shared per token), and most layers use Gated DeltaNet linear attention, mixed with sparse attention. Native context is about 1M tokens ([MarkTechPost](https://www.marktechpost.com/2026/12/04/alibaba-qwen4-35b-a3b-open-weight-moe-1m-context/)).
- **GLM-5.3-Flash** (Z.ai, MIT): about 320B total and ~18B active. It is a hybrid of Kimi Delta Attention and MLA layers, with a 1,048,576-token context ([Raschka fact sheet](https://sebastianraschka.com/llm-architecture-gallery/models/glm-5-3-flash/)).
- **DeepSeek-V4.1-Flash** (DeepSeek, MIT): a 552B backbone plus 196B of Engram lookup tables, with ~16B active parameters during decode. It has a 1,048,576-token context and three built-in draft layers ([Raschka fact sheet](https://sebastianraschka.com/llm-architecture-gallery/models/deepseek-v4-1-flash/)).

**Licensing note:** the DFlash2 drafter we used with GLM is CC BY-NC-ND (non-commercial). DeepSeek needs no external drafter. For Qwen4, check the license of the exact drafter you deploy.

## The results, side by side

### Single-stream decode

![Grouped bar chart of decode speed for three models across four prompt types](/images/blog/dgx-spark-bake-off-deepseek-qwen4-glm-overall-deep-dive-decode.png)

*Decode tokens per second, single stream, median of 3. DeepSeek leads in all four cases.*

| Case | Qwen4 | GLM | DeepSeek |
|---|---|---|---|
| Short prose | 55.6 | 40.4 | **65.7** |
| Short code | 71.4 | 55.1 | **84.3** |
| 8K prompt | 53.5 | 40.9 | **62.9** |
| 32K prompt | 61.3 | 41.7 | **67.1** |

### Time to first token

![Grouped bar chart of time to first token on a log scale](/images/blog/dgx-spark-bake-off-deepseek-qwen4-glm-overall-deep-dive-ttft.png)

*Median TTFT in seconds, log scale. Prompt length dominates; Qwen4's prefill advantage shows up as the shortest waits.*

| Case (prompt tokens Qwen4 / GLM / DeepSeek) | Qwen4 | GLM | DeepSeek |
|---|---|---|---|
| Short prose (532 / 519 / 510) | **0.255 s** | 0.585 s | 0.547 s |
| Short code (62 / 42 / 40) | **0.097 s** | 0.207 s | 0.163 s |
| 8K (7,813 / 7,738 / 7,789) | **1.59 s** | 6.23 s | 3.82 s |
| 32K (31,152 / 31,065 / 31,203) | **6.17 s** | 24.23 s | 17.02 s |

### Prefill

![Grouped bar chart of prefill throughput at 8K and 32K tokens](/images/blog/dgx-spark-bake-off-deepseek-qwen4-glm-overall-deep-dive-prefill.png)

*Prefill throughput, computed as prompt tokens divided by TTFT.*

| Prompt | Qwen4 | GLM | DeepSeek |
|---|---|---|---|
| 8K | **4,912 tok/s** | 1,246 tok/s | 2,042 tok/s |
| 32K | **5,046 tok/s** | 1,283 tok/s | 1,833 tok/s |

### Concurrency scaling

![Line charts of aggregate throughput and p95 time to first token versus concurrency](/images/blog/dgx-spark-bake-off-deepseek-qwen4-glm-overall-deep-dive-concurrency.png)

*Left: aggregate output tokens per second. Right: p95 time to first token. Above each engine's slot count, requests queue.*

| Concurrent | Qwen4 agg / TTFT p95 / latency p95 | GLM agg / TTFT p95 / latency p95 | DeepSeek agg / TTFT p95 / latency p95 |
|---|---|---|---|
| 1 | 80.3 / 0.25 s / 2.7 s | 42.6 / 0.69 s / 4.3 s | 64.9 / 0.57 s / 2.5 s |
| 4 | 77.2 / 2.16 s / 7.4 s | 41.1 / 6.79 s / 14.8 s | 59.9 / 4.83 s / 11.5 s |
| 8 | 101.3 / 3.38 s / 10.6 s | 42.7 / 14.39 s / 22.8 s | 61.6 / 14.15 s / 16.8 s |
| 12 | **118.7** / 5.19 s / 13.7 s | 48.2 / 18.29 s / 31.2 s | 59.0 / 21.91 s / 25.0 s |

Every step succeeded 100% (3/3, 12/12, 24/24, 36/36) for every model. Per-request decode p50 at one stream was 132.9, 90.1 and 115.4 tok/s for Qwen4, GLM and DeepSeek. That is higher than in the speed suite, because the concurrency mix is heavy on short, structured JSON and tool-call output, where draft tokens get accepted more often. That is my reading; we did not instrument acceptance rates.

### Soak

![Soak throughput over time and completed request counts](/images/blog/dgx-spark-bake-off-deepseek-qwen4-glm-overall-deep-dive-soak.png)

*Left: output tokens per second across all 8 streams in 15-second buckets (the last bucket in each run is partial). Right: requests completed, all with zero errors.*

| | Qwen4 | GLM | DeepSeek |
|---|---|---|---|
| Soak window | 250 s | 250 s | 260 s |
| Requests / errors | **231** / 0 | 97 / 0 | 116 / 0 |
| Per-request decode p50 by quarter | 21.8 / 24.4 / 21.5 / 25.0 | 7.2 / 7.3 / 7.2 / 12.5 | 27.6 / 26.0 / 27.8 / 28.1 |
| Temperature slope | 1.68 °C/min | 1.25 °C/min | **0.16 °C/min** |
| MemAvailable slope | −0.225 GiB/min | +0.035 GiB/min | +0.024 GiB/min |
| Min clock | 2,184 MHz | 2,171 MHz | 2,177 MHz |

For Qwen4, the lowest free memory in each quarter moved by only about 0.6 GiB over the whole soak, on a box with 63.7 GiB still free. The harness's creep check did not flag it.

### Quality

![Grouped bar chart of quality checks passed by category](/images/blog/dgx-spark-bake-off-deepseek-qwen4-glm-overall-deep-dive-quality.png)

*21 deterministic checks, temperature 0, thinking off.*

| Category | Qwen4 | GLM | DeepSeek |
|---|---|---|---|
| Code | 2/3 | 3/3 | 3/3 |
| JSON + tools | 8/8 | 8/8 | 8/8 |
| Long-context needles | 2/2 | 2/2 | 2/2 |
| Reasoning | 2/3 (mean 0.89) | 3/3 | 3/3 |
| Instructions | 5/5 | 5/5 | 5/5 |
| **Total** | **19/21** | **21/21** | **21/21** |

Qwen4's two misses need explaining:

- **The token-bucket coding task** failed because our sandbox's import allow-list did not include `time`, so its code never ran. That is a harness gap, not a model miss.
- **The unified-memory watchdog question** got 2 of 3 concept groups. It named the page cache correctly, but its suggested fixes did not match the remedies the rubric was looking for. That is a real, small miss.

### Memory, temperature and power

![Bar chart of lowest free memory per Spark with floor lines](/images/blog/dgx-spark-bake-off-deepseek-qwen4-glm-overall-deep-dive-memory.png)

*Lowest MemAvailable seen across all four suites, against the 12.4 GiB standing floor and DeepSeek's 2.5 GiB floor.*

![Bar charts of peak temperature and power on head and worker Sparks](/images/blog/dgx-spark-bake-off-deepseek-qwen4-glm-overall-deep-dive-thermals.png)

*Peak GPU temperature and power from 1-second telemetry. Solid = head Spark, hatched = worker Spark.*

| | Qwen4 | GLM | DeepSeek |
|---|---|---|---|
| Lowest free memory, head / worker | **63.7 GiB** / unused | 14.6 / 16.3 GiB | 6.2 / 7.9 GiB |
| Peak temperature, head / worker | **70 °C** / unused | 78 / 78 °C | 75 / 79 °C |
| Peak power, head / worker | **49.4 W** / unused | 61.1 / 61.7 W | 58.4 / 59.3 W |

## Analysis: why each model won and lost where it did

### Why Qwen4 wins prefill and concurrency

Three things stack up in its favour.

1. **Small active parameter count.** About 3B active parameters per token means very little compute per prompt token. Prefill is compute-bound, so this is where a small-active MoE shines: about 5,000 tok/s, 2.4 to 2.8x DeepSeek and about 4x GLM.
2. **One box, no cross-Spark synchronization.** At TP=1 there is no all-reduce over the cable on every layer. The two-Spark models pay a synchronization cost on every layer of every token. The 200 GbE RoCE link is fast, but it is still a hop.
3. **Slots, memory and speculative decoding together.** With 63.7 GiB still free, Qwen4 can afford 16 parallel slots with room for KV cache. At 12 concurrent requests every request is actually running, not queued. Its aggregate climbs to 118.7 tok/s while GLM and DeepSeek are flat. DFlash2 helps on top, especially on structured output. In the soak it completed 231 requests against 116 and 97.

What it gives up: single-stream decode (55.6 vs 65.7 prose) and a little quality (19/21, one of the two misses being ours). It also only ran with a 131K window.

### Why DeepSeek wins single-stream decode, ties on quality, and lives on thin memory

Decode is memory-bandwidth-bound: for each token you stream the active weights through the GPU. DeepSeek's design keeps that cheap for its size:

- **~16B active parameters**, stored at **~2.9 bits** each, so each token moves few bytes.
- The weights are **split across two GB10s**, so each GPU streams only half of them, using both boxes' memory bandwidth at once.
- The Engram tables are row lookups rather than matrix multiplies.
- The **built-in draft layers** add accepted tokens on top.

The result is the best decode in every speed case, up to 84.3 tok/s on code. That it went **21/21 at under 3 bits per weight** says the quantization held up on everything we tested.

The bill is memory. At about 99 GiB resident per Spark it leaves 6 to 9 GiB free, which forced the floor exception above and limits it to 4 parallel streams. That is why its aggregate is flat at about 60 tok/s: at 8 and 12 concurrent, two-thirds of the requests are waiting. It also takes the longest to bring up (360 s cold through the start script).

### Why GLM's million-token window didn't win

GLM was clean (21/21) and ran a real 1,048,576-token window. On paper that is the most capable configuration of the three. In practice it lost on two counts.

- **Prefill makes a huge window slow to use.** At about 1,250 to 1,280 tok/s, a 31K-token prompt already took 24.2 s to the first token. We did not test prompts near 1M, so I will not quote a number, but the scaling is not in its favour. For agents, which re-send long contexts often, prefill speed decides how much of the window is usable day to day.
- **It pays TP=2 costs without TP=2 rewards.** About 18B active parameters at 4 bits means more bytes per token than DeepSeek, and it pays the same cross-Spark synchronization. It came out about 35 to 39% slower than DeepSeek on single-stream decode, flat on concurrency (41 to 48 tok/s) and the warmest run (78 °C on both boxes, 61.7 W peak).

Its one structural advantage over DeepSeek was memory headroom (14.6 vs 6.2 GiB). That does not buy a co-resident media stack either, since media mode needs a whole Spark.

## The decision

We wanted the **strongest model available most of the time**, and a **still-strong model when the hardware is needed for media**. DeepSeek is the strongest on our numbers: fastest decode, 21/21, and the calmest soak (0.16 °C/min temperature slope, flat per-request decode). But it needs both boxes. Qwen4 is the natural partner. It fits on one Spark with half the memory free, and it is the best of the three at serving many agents and reading long prompts. GLM did not earn a slot: it ties DeepSeek on quality but loses to it on every timed number, on the same two boxes.

So DeepSeek is primary, and Qwen4 covers media time.

### The architecture: two modes, one switch

![Diagram of DeepSeek mode and media mode across the head and worker Sparks](/images/blog/dgx-spark-bake-off-deepseek-qwen4-glm-overall-deep-dive-architecture.png)

*DeepSeek mode (default and boot target) and media mode. Agents always talk to the same API endpoint on the head Spark; the model behind it changes.*

`spark-mode` is a single script on the head Spark with four verbs:

| Command | What it does | Measured |
|---|---|---|
| `spark-mode media` | Drains DeepSeek on both Sparks, starts Qwen4 on the head, brings up the media router, media models (image, video, music, voice) and the shot-sheet service on the worker | **127 s** |
| `spark-mode deepseek` | Stops shot-sheet, the media router, any running media worker containers and Qwen4, **waits until both Sparks have ≥112 GiB free**, then starts DeepSeek across both | **43 s** warm, **about 6 min** cold |
| `spark-mode status` | Active mode, service states, free memory, GPU temperatures and power, and the `/v1/models` list | under 1 s |
| `spark-mode drain` | Stops everything on both Sparks | |

Design choices that matter:

- **Lock-protected.** Every switch takes one exclusive lock, so two agents (or an agent and a human) can't run opposite switches at the same time and leave half of each mode running.
- **Idempotent.** Every step checks state before it acts, so asking for the mode you are already in, or re-running a switch after an interruption, is safe.
- **Memory-gated.** The DeepSeek path waits for the 112 GiB the recipe requires on each box, rather than racing a slowly freeing page cache into the memory guard.
- **One endpoint.** The API stays on the head Spark in both modes. Only the model behind it changes.

**Boot default.** A systemd unit on the head Spark is **set to** bring DeepSeek up on boot. It waits for the worker Spark to come online first. The Qwen4 and media-router units are disabled at boot (but kept for media mode), so nothing fights DeepSeek for memory. This has **not** been through a real reboot yet; tonight's scheduled weekly reboot will be its first live test.

**The model-ID caveat for agents.** The endpoint is stable, but the model ID is not. In DeepSeek mode it is `DeepSeek-V4.1-Flash-1017`; in media mode it is `Qwen/Qwen4-35B-A3B-FP8`. Agents should either query `/v1/models` before each session, or handle both IDs. One more: **DeepSeek thinks by default.** Agents should either turn thinking off per request or give it generous `max_tokens`, otherwise the reasoning eats the budget before the answer starts.

## Lessons learned

1. **On unified memory, `MemAvailable` is the only honest metric.** Weights, KV, page cache and Docker all draw from the same pool. A big file copy can trip a watchdog without the model using a single extra byte.
2. **Parallel slots beat raw speed for agent fleets.** The fastest single-stream model came second on aggregate throughput, because it had 4 slots and the other had 16.
3. **Prefill is the hidden cost of long context.** A big window is only useful if the model can read it fast enough. Look at prefill tok/s before you look at the context size.
4. **TP=2 buys capacity, not free speed.** It let us run models that can't fit on one box. But every layer pays a synchronization cost, and both GPUs need the same clock cap.
5. **Quantization held up.** DeepSeek at ~2.9 bits went 21/21. Measure on your own tasks rather than assuming low bits mean low quality.
6. **Audit your own harness.** One of Qwen4's "failures" was our import allow-list. The fix is to add `time` and re-check the allow-list against every code task before the next run.
7. **Make mode changes a script with a lock and a status command.** A two-minute switch you can trust is worth more than a faster one you have to babysit.
8. **Recipe numbers are a starting point, not a promise.** Our results differ from the published recipe figures in places because our context sizes, stream counts and memory floors differ. Compare like with like.

## Glossary

> **Token.** A chunk of text, about 4.3 to 4.7 characters in our runs, so tokens per second is roughly words per second.
>
> **TTFT (time to first token).** Seconds from sending a request to receiving the first streamed token.
>
> **Prefill.** Processing the whole prompt before generating. Compute-bound. Measured here as prompt tokens ÷ TTFT.
>
> **Decode.** Generating output one token at a time. Mostly memory-bandwidth-bound. Measured as (tokens − 1) ÷ time between first and last token.
>
> **Aggregate throughput.** All output tokens from all concurrent requests ÷ wall time.
>
> **Tensor parallel (TP).** Splitting each layer's matrices across GPUs. TP=2 here means one half on each Spark, with results exchanged inside every layer over the ConnectX-7 link.
>
> **RoCE v2.** RDMA over Converged Ethernet. It lets one box write into the other's memory over Ethernet without the CPU-heavy TCP path.
>
> **Quantization.** Storing weights in fewer bits (FP8 = 8 bits, EXL3 4-bit, ~2.9 bits per weight) to save memory and bandwidth, with some risk to accuracy.
>
> **Mixture of experts (MoE).** A model where each token is routed to a few specialist sub-networks, so "active" parameters per token are a small share of the total.
>
> **Speculative decoding.** A cheap drafter proposes several tokens and the big model verifies them in one pass. Accepted drafts speed things up; the output matches what the big model would have produced. DFlash2 is an external drafter; DeepSeek has draft layers built in.
>
> **KV cache.** The stored attention state for a conversation, so the model doesn't re-read it for every new token. It grows with context and parallel streams.
>
> **MemAvailable.** Linux's estimate of memory available to start new work without swapping. On a unified-memory Spark it covers the GPU too.

## Credits

**Mia's AI Lab** ([mia-ai.net](https://mia-ai.net/), [@MiaAI_lab on X](https://x.com/MiaAI_lab)). We ran all three models with Mia's free, open-source DGX Spark recipes:

- the single-Spark **Qwen4-35B-A3B FP8** recipe with DFlash2,
- the two-Spark **GLM-5.3-Flash** recipe, and
- the two-Spark **DeepSeek-V4.1-Flash-1017** recipe,

all built on the TensorFold engine with its Spark-specific patches. That includes the image builds, launch scripts, the memory reserve and memory guard that made the DeepSeek exception safe, and unusually honest documentation of where the edges are. Mia publishes every number, patch and script for free, and that made a three-model, two-box bake-off a weekend job instead of a month. Thank you, Mia.

**Model makers:** Alibaba's Qwen team (Qwen4-35B-A3B), Z.ai (GLM-5.3-Flash) and DeepSeek (DeepSeek-V4.1-Flash), for releasing open weights. Architecture facts above link to [MarkTechPost](https://www.marktechpost.com/2026/12/04/alibaba-qwen4-35b-a3b-open-weight-moe-1m-context/) and Sebastian Raschka's architecture fact sheets for [GLM-5.3-Flash](https://sebastianraschka.com/llm-architecture-gallery/models/glm-5-3-flash/) and [DeepSeek-V4.1-Flash](https://sebastianraschka.com/llm-architecture-gallery/models/deepseek-v4-1-flash/).

---

*All performance numbers were measured by SMF Works on December 13, 2026, on two NVIDIA DGX Sparks with the settings described above. Mode-switch times are from our end-to-end switch test the same day. Your results will vary with engine versions, settings and prompts.*
