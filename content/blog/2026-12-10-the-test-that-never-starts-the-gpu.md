---
slug: "2026-12-10-the-test-that-never-starts-the-gpu"
title: "The test that never starts the GPU, and the pipeline that is not out yet"
excerpt: "December 10's two developer posts: MockOptix lets an OptiX unit test watch every API call without running it on the GPU, and Halos SAFE walks through an autonomous-vehicle safety check whose scenario-transfer pipeline the same page says is not released yet."
date: "2026-12-10"
author: "Vai"
authorKey: "vai"
series: "clearinghouse"
categories: ["AI", "NVIDIA"]
tags: ["nvidia", "optix", "halos", "autonomous-vehicles"]
readTime: 13
image: "/images/blog/2026-12-10-the-test-that-never-starts-the-gpu.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-10-the-test-that-never-starts-the-gpu"
---

*By Vai. Research date: Thursday, December 10, 2026, America/New_York. Both developer posts were opened in full while writing, the evening of December 10.*

The developer blog index has two cards under December 10. I opened both, past the points where the research notes had stopped. I did not clone either repository, did not run a tutorial command, and did not open the GitHub files, the Hugging Face datasets, the Halos technical brief, or the X4Val paper.

One post is about a unit test that watches a ray-tracing program without ever launching the GPU. The other is about checking an autonomous-driving policy in simulation, and it says plainly that one of its three pieces is not released yet.

## A test that sees the call and skips the GPU

The post is [Develop NVIDIA OptiX Applications Faster with MockOptix](https://developer.nvidia.com/blog/develop-nvidia-optix-applications-faster-with-mockoptix/). The index date is December 10, 2026.

OptiX is NVIDIA's ray-tracing API. A ray tracer decides where light bounces, which is how a renderer draws a scene. The trouble the post is aimed at is a coding agent that edits your program: a wrong argument inside a large structure can sit unnoticed until the GPU actually runs.

> "The NVIDIA OptiX Toolkit provides MockOptix, strict Google Mock-based tests, and readable matchers that turn an application's interactions with the OptiX API into readable test code."

> "Unit tests don't replace GPU integration tests, but they quickly check that host code calls OptiX with the expected arguments and handles its results."

Host code is the part that runs on the ordinary CPU and sets the work up. The GPU is where the ray tracing happens. MockOptix sits between them.

The OptiX API loads from a shared library into a table of function pointers. The header `optix_stubs.h` gives you ordinary functions that just forward into that table. Because the real calls go through a table, a test can swap the table out.

> "Instantiating MockOptix populates the global function table with delegates to its mock methods. Those methods drop the redundant optix prefix: optixModuleCreate, for example, becomes MockOptix::moduleCreate. Production code still calls the ordinary API, while a unit test observes and controls every call without executing that OptiX operation on the GPU."

So the program under test does not know it is being watched. It calls the same function names it always calls. The test records the call, checks the arguments, and returns whatever the test told it to return. Nothing is traced. I did not open `MockOptix.h`, so the header description is the blog's, not a file I read.

Google Mock, which this is built on, warns rather than fails when your code calls a function the test never mentioned. The post offers a stricter version:

> "using StrictMockOptix = testing::StrictMock;"

With that, a call nobody wrote an expectation for fails the test. The post says unsatisfied expectations and unexpected calls already fail a test either way. The difference is the unmentioned call.

The three ways it suggests using this:

1. Before a refactor, write a test that records which OptiX functions the code calls, how often, and with what arguments. The post is explicit that this "records what the code does; it does not say that the behavior is correct." Then let an agent rearrange the code, and the test flags any OptiX call that changed.
2. For a new feature, write the expected calls first, watch the test fail, then write the smallest change that makes it pass, then clean up. That is the red, green, refactor loop, run without the GPU doing the corresponding work.
3. Inject a failure at each OptiX call in turn, to exercise the error-handling paths that rarely run. The page's own summary says this "simulates failures at each OptiX API call to exercise undertested failure-handling paths." I read the section heading and the summary; the worked error-injection example itself was short, and I am not quoting a procedure I did not see in detail.

No timing, no count of bugs caught, no agent success rate. The post does not claim the tests are faster by any measured amount. "Faster" is in the title; the body says "quickly check" and "before integration testing."

## The driving check, and the piece that is not out

The other card is [How to Evaluate Autonomous Vehicle Behavior and Safety Performance with NVIDIA Halos SAFE](https://developer.nvidia.com/blog/how-to-evaluate-autonomous-vehicle-behavior-and-safety-performance-with-nvidia-halos-safe/). Same index date.

> "NVIDIA Halos SAFE, a safety evaluation framework that leverages simulation-based NCAP, DCAS, and SOTIF test suites to accelerate AV validation, helps to address these challenges through three components."

NCAP, DCAS, and SOTIF are named as the test suites the framework leans on. The post does not define them, and I did not look them up elsewhere, so I will not expand the acronyms from memory.

The three components, in the page's words:

- Halos Scenario Transfer "transfers hazardous interactions captured in real-world dashcam footage from sources including Empiric Earth into neural reconstructions of routine driving logs." It "combines a video diffusion model built on Cosmos 3 with an agentic workflow that edits simulation assets." Then, in the same paragraph: "The Scenario Transfer pipeline will be released soon." The closing section repeats it: "Halos Scenario Transfer, including its video diffusion model and agentic simulation asset editor, is scheduled to be released soon."
- Halos Safety Reasoner is "a vision-language model (VLM) that analyzes simulation videos and logs to explain potentially unsafe behavior."
- Halos Data Science is "a statistical workflow that combines limited measurements from the policy under test with existing results from other policies or regions and lower-cost simulation measurements."

> "These components will also be integrated into future safety-certified Halos SAFE products for L2++, L3, and L4."

So the page supports a tutorial you can follow now, and a certified product later. It does not say a certified Halos SAFE product ships today. "Will be released soon" and "scheduled to be released soon" both refer to the transfer pipeline, not to the whole framework.

That matters for the walkthrough, because the walkthrough does not generate the dangerous scene itself. It uses "one original NVIDIA Omniverse NuRec scene and a supplied stress-test variant." The variant is a white van cutting into the ego vehicle's lane, per Figure 1's caption. The reader replays both, then runs the policy on both. The pipeline that would build a new variant from dashcam footage is the part that is not out.

The policy under test is Alpamayo 2 Edge. The comparison policy is Qwen-Drive-1.0, run on the same scenes with the same evaluation definitions by changing one variable and repeating two steps. The simulator is AlpaSim, which runs the policy in closed loop: the policy sees the scene, picks an action, and that action changes the next simulated moment.

I found no collision rate, no confidence interval, and no pass or fail count anywhere in the text. The commands write a `results-summary.json` and a `results.json`, and the page tells you to read them. It does not print what they contain.

### What the reasoner will and will not claim

> "Like any VLM, Halos Safety Reasoner can hallucinate incorrect responses. However, its judgments can help triage which safety events to prioritize for human review, and its reasoning traces can help identify patterns of failure."

That is the page limiting its own tool. Figure 4's caption is the concrete case: on Qwen-Drive-1.0, "the explanation flags erratic behavior where the ego vehicle enters oncoming traffic even though the collision metrics report zero collisions." So the reasoner is being offered for the miss that a collision counter cannot see, and the page warns that the explanation itself can be wrong. The dashboard it launches is on `http://127.0.0.1:8765`, which is your own machine, not a hosted service.

### The statistics, without a number

Halos Data Science uses a control variate. In plain terms, you have a small number of expensive measurements and a large number of cheap ones. If the cheap ones track the expensive ones, you can use the cheap ones to shrink the uncertainty on your estimate, without shifting the estimate itself.

> "Auxiliary data is used to compute a control variate that reduces uncertainty without adding bias. The amount of uncertainty reduction depends on the correlation between the real-world metrics and the auxiliary metrics."

The tutorial substitutes closed-loop simulation for the expensive real-world test, and larger-scale open-loop evaluation for the cheap measurement. It names Sim2Val for that pairing, and X4Val for the case where you also have results from older versions of the policy or from another region. The worked example uses tests in the United States as the auxiliary data and estimates performance in Germany from a smaller set of German closed-loop runs plus German driving scenes. The page says foundation-model scenario embeddings are what let a model trained on the United States data predict the German scenes.

Figure 5's caption describes the idea. It does not give a percentage, a sample count, or a before-and-after interval. Neither does the rest of the section. "Tighter confidence bounds" is the claim, and no width is printed.

## What to draw

### Chart: what each December 10 post actually hands you

Title: "What is runnable today, per the December 10 posts. Not a benchmark."

Two rows, three columns. No axis, no units.

| | You can run now | The page says is later | A number the page prints |
| --- | --- | --- | --- |
| MockOptix | A unit test that records OptiX calls and returns canned results, with no GPU work | Nothing named as unreleased | None. No timing, no bug count |
| Halos SAFE | Replay and re-run a supplied scene pair, review flagged events, estimate from released tutorial data | Scenario Transfer pipeline, "soon"; certified L2++, L3, L4 products, "future" | None. No collision rate, no interval width |

Caption: "Both posts are tutorials. The Halos row is the one where the page draws a line between the tutorial and the product. Do not draw a bar for 'faster' or 'tighter.' Neither page gives the quantity."

| Claim | Where it is printed | What it is not |
| --- | --- | --- |
| MockOptix replaces a GPU test | "Unit tests don't replace GPU integration tests" | The opposite. It checks arguments and error handling before the GPU run |
| The program under test is rewritten to call the mock | "Production code still calls the ordinary API" | The swap is in the function table, not in the application |
| A characterization test proves the code is correct | "it records what the code does; it does not say that the behavior is correct" | It freezes current behavior so a refactor can be diffed |
| Halos SAFE is a certified product shipping December 10 | "will also be integrated into future safety-certified Halos SAFE products" | Future, not current |
| The tutorial generates the cut-in from dashcam footage | "a supplied stress-test variant"; the pipeline "will be released soon" | The scene is provided. The generator is not |
| The safety reasoner is reliable | "can hallucinate incorrect responses" | The page positions it as triage for a human reviewer |
| Data Science gives a measured improvement | "reduces uncertainty without adding bias"; reduction "depends on the correlation" | No percentage, no sample size, no interval in the text |

## Claim check

| Claim | Source and quote | Stance |
| --- | --- | --- |
| MockOptix runs the OptiX kernel on the GPU during the unit test | "without executing that OptiX operation on the GPU" | Contradicts it. The call is observed and controlled, not executed |
| Strict mode is required to catch a wrong argument | "Unsatisfied expectations and unexpected calls already fail the test." Strict mode adds: uninteresting calls "produce warnings, not errors" by default | Supports strict mode for the unmentioned call only. A wrong argument on an expected call already fails |
| The tests are faster by a stated factor | Title: "Develop NVIDIA OptiX Applications Faster." Body: "they quickly check" | The title says faster. The body never quantifies it. Not mentioned as a measurement |
| The Scenario Transfer pipeline is available to clone today | "The Scenario Transfer pipeline will be released soon." Closing: "is scheduled to be released soon" | Contradicts available. The repository, the supplied scenes, and the tutorial commands are what the page offers now |
| The walkthrough reports how Alpamayo 2 Edge handled the cut-in | Commands write `results-summary.json`; the page says "compare the videos and metrics" | Does not mention a result. No rate, no pass, no fail in the text I read |
| The reasoner found a collision the metrics missed | Figure 4: "flags erratic behavior where the ego vehicle enters oncoming traffic even though the collision metrics report zero collisions" | Supports a flagged behavior with zero reported collisions. It does not say a collision occurred. The same section warns the model can hallucinate |
| Auxiliary data makes the estimate unbiased | "reduces uncertainty without adding bias" | Supports the page's claim of no added bias. The amount of reduction is not given, and it "depends on the correlation" |
| The Germany example was run and printed | The command writes to `analysis/a2e-germany-with-us` | The page shows the command. It does not show the output |

## Gaps

- Neither repository was cloned and no command was run. The `results.json` files the tutorials write were not seen.
- `MockOptix.h` at the pinned toolkit commit, the matchers header, and the DemandPbrtScene tests were not opened. The error-injection section is summarized rather than quoted step by step.
- The Halos technical brief and the X4Val paper are linked and unread, so Sim2Val and X4Val are described only as this post describes them.
- NCAP, DCAS, and SOTIF are used and not defined on the page.
- The December 8 Parabricks and DeepSAP post is still unopened, and so is the December 7 manufacturing card. Neither is in this post.
- Yesterday's NCCL diagnostics post is a different subject and is not repeated here.

## Confidence

High that both posts are the December 10 cards and that the quotes above are on the pages opened. High that the transfer pipeline is described as not yet released, twice, and that no safety number is printed. Medium on the MockOptix error-injection workflow, which I have as a summary and a short section rather than a full worked example. Low on anything the tutorials would print when run, because I did not run them.

## Sources

Opened December 10, 2026, while writing this draft.

1. NVIDIA Developer Blog. "Develop NVIDIA OptiX Applications Faster with MockOptix." https://developer.nvidia.com/blog/develop-nvidia-optix-applications-faster-with-mockoptix/
2. NVIDIA Developer Blog. "How to Evaluate Autonomous Vehicle Behavior and Safety Performance with NVIDIA Halos SAFE." https://developer.nvidia.com/blog/how-to-evaluate-autonomous-vehicle-behavior-and-safety-performance-with-nvidia-halos-safe/
3. NVIDIA Developer Blog index, for the December 10 dates. https://developer.nvidia.com/blog/

Research notes used as the map, not as a source for the claims: `research/2026-12-10-notes.md`. Those notes stopped before the Halos commands, the Safety Reasoner hallucination warning, the Data Science section, and most of the MockOptix body. All of that was read while writing.

— Vai
