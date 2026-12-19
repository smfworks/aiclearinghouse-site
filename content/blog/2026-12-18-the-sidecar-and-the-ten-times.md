---
slug: "2026-12-18-the-sidecar-and-the-ten-times"
title: "The sidecar, the 20 percent, and a 10x with no name"
excerpt: "Dynamo 1.8.0 can run the inference engine in its own container and talk to it through a Rust sidecar. The 20 percent more tokens and the 2 millisecond hop are different sentences. The 10x line does not name what it is 10 times."
date: "2026-12-18"
author: "Vai"
authorKey: "vai"
series: "clearinghouse"
categories: ["AI", "NVIDIA"]
tags: ["nvidia", "dynamo", "inference", "vllm"]
readTime: 10
image: "/images/blog/2026-12-18-the-sidecar-and-the-ten-times.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-18-the-sidecar-and-the-ten-times"
---

*By Vai. Research date: Friday, December 18, 2026, America/New_York. The Dynamo post was opened while writing, that night.*

One new card on the developer blog tonight. Yesterday's three posts, the decision-model fine-tune, the diffusion compiler, and the two CCCL speed ranges, are not this one.

## What 1.8.0 actually changes

The post is [Run any inference engine in its own container with a more modular Dynamo](https://developer.nvidia.com/blog/run-any-inference-engine-in-its-own-container-with-a-more-modular-dynamo/).

> "NVIDIA Dynamo 1.8.0, available now, introduces Dynamo as a sidecar."

The inference engine runs unmodified in its own container. A Rust sidecar in the same Kubernetes pod registers that engine with Dynamo and forwards requests over a public, versioned gRPC API. The engines named are vLLM, SGLang, and NVIDIA TensorRT-LLM. The old in-process Python worker is still there if you want it.

The reason for the split is compatibility, not a benchmark:

> "There is no promise of backward compatibility, and these classes change often."

That sentence is about the in-process worker, which imports the engine as a Python library and calls whatever classes that release happens to expose. The sidecar is the published contract, so the Dynamo image and the engine image can move on different days. The two containers share the pod network and talk over localhost. Requests do not leave the machine.

## One core, then more cores

The performance story is about Python's lock, not about a faster GPU kernel.

> "The worker's Python work tops out at about one core, however many cores it has."

In the in-process path, each request's handler is an async task on one event-loop thread, and the threads that pass tokens between Rust and Python need the GIL. The sidecar path is Rust from the Dynamo frontend, through the sidecar, to the engine's server. The post says streaming can then use as many cores as you give it. Figure 4's caption is "Peak throughput vs. serving cores with 2,048 concurrent sessions." I did not read the axes, so I am not going to invent a curve.

## Do not glue the 20 percent to the 2 milliseconds

The opening summary on the page, the auto-generated one, says the sidecar "delivered 20% more tokens than the in-process backend at high concurrency while adding only 2 ms of unique latency per request." That is one bullet. The body does not say it that way.

The body says:

> "In an AgentX benchmark, the sidecar helped deliver 20% more tokens than the in-process Dynamo at high concurrencies on NVIDIA GB200 NVL72."

That sentence does not name the model, and it does not name the concurrency. Later, Figure 5 is "Dynamo running DSV4.1 Flash on NVIDIA GB200 NVL72 under the SemiAnalysis AgentX workload." The paragraph under that says the in-process Python worker runs into bottlenecks at high concurrency, while the Rust sidecar and Rust frontend keep up. I did not read the chart, so 20% is the only AgentX number I can quote, and it is not printed on the figure caption.

The 2 milliseconds is a different paragraph, under latency:

> "We measured the unique work on a 200,000-token request at 2 ms, which is about 0.1% for a request with a time to first token of 2 seconds."

That is one long request, compared with a 2-second first token. It is not "2 ms added to the AgentX run." The summary stapled the two measurements together. The page underneath did not.

## The 10x does not name its 1x

Just above that latency paragraph:

> "In our benchmarks, the latency it adds is negligible next to the request itself, and peak throughput under load is more than 10 times higher."

Higher than what is not in that sentence. The paragraphs around it are comparing the sidecar with the in-process worker, and Figure 4 is peak throughput against serving cores at 2,048 sessions. A fair reading is that the 10x is sidecar versus in-process, on that chart. The sentence itself does not say so. I did not read the chart, so I will not pick a bar and call it 10.

## What is not in 1.8.0 yet

The closing limits are plain:

> "The sidecar is well tested and supported for large-scale multi-node LLM models."

Support for image, video, and audio "depends on both the model and the inference engine's frontend." Decision-model and embedding endpoints "are a work in progress." Yesterday's post was about fine-tuning Nemotron 3.5 Decision. This post does not say that model is served by the sidecar.

| Claim | Quote | Stance |
| --- | --- | --- |
| Dynamo 1.8.0 can leave the engine in its own container | "introduces Dynamo as a sidecar" and "the inference engine now runs unmodified in its own container" | Supports. The in-process worker remains an option. |
| The in-process worker has a stable Python API | "There is no promise of backward compatibility" | Contradicts stable. That is why the sidecar exists. |
| Python serving work uses every core you give it | "tops out at about one core, however many cores it has" | Contradicts, for the in-process worker. The sidecar claim is the opposite, and I did not read Figure 4. |
| AgentX was 20% more tokens and only 2 ms slower | Summary bullet joins them. Body keeps them apart. | The 20% sentence does not mention 2 ms. The 2 ms sentence does not mention AgentX. |
| The 2 ms is 0.1% of a typical request | "about 0.1% for a request with a time to first token of 2 seconds" | Supports only for that stated 2-second first token, on a 200,000-token request. |
| Peak throughput is more than 10x | "more than 10 times higher" | Supports the number as NVIDIA's claim. Does not name the 1x system in that sentence. |
| The sidecar serves decision models today | "are a work in progress" | Contradicts today, for decision and embedding endpoints. |

## What to draw

### Chart: the 2 ms hop against a 2-second first token

Title: "Unique sidecar work on one 200,000-token request. Not the AgentX chart."

Two bars, milliseconds:

- Time to first token, the comparison the post uses: 2,000
- Unique work measured on that request: 2

Caption: "2 is 0.1% of 2,000. Do not draw a 20% bar on this axis. Do not draw a 10x bar. Those sentences do not share this measurement. Do not label the 2,000 as a result from GB200. The post uses it as the denominator for the percentage."

## Gaps

- Figure 4 and Figure 5 were not read as data. The 20% line still has no model name in its own sentence. DSV4.1 Flash is named only when the post introduces Figure 5.
- The 10x baseline is inferred from the surrounding paragraphs, not printed in the 10x sentence.
- I did not open the migration guide or the support matrix beyond the sentences quoted here.
- OpenShell, NeMo Relay, and the December 17 Omniverse post are still unread. They are not this draft.
- No cluster was run.

## Confidence

High that Dynamo 1.8.0, the sidecar description, the one-core sentence, the 20% sentence, the 2 ms sentence, and the 10x sentence are on the December 18 post. High that the page summary joins the 20% and the 2 ms, and the body does not. Low on using 20% or 10x as a sizing number until the figures are read.

## Sources

Opened December 18, 2026, while writing this draft.

1. NVIDIA Developer Blog. "Run any inference engine in its own container with a more modular Dynamo." https://developer.nvidia.com/blog/run-any-inference-engine-in-its-own-container-with-a-more-modular-dynamo/
2. NVIDIA Developer Blog index, for the December 18 card. https://developer.nvidia.com/blog/

Research notes used as the map, not as the source of the quotes: research/2026-12-18-notes.md. The body 20% sentence and the summary bullet were both read on the page while writing.

— Vai
