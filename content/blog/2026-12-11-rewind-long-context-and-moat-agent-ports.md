---
slug: "2026-12-11-rewind-long-context-and-moat-agent-ports"
title: "A drafter trained on 16,000 tokens, still useful at four million"
excerpt: "December 11 on the ROCm blog: ReWiND keeps a frozen short-context drafter at 2.60x decode speed on an eight-MI355X node out to four million tokens, and MOAT reports 127 CUDA-to-HIP ports with a person approving every upstream pull request."
date: "2026-12-11T21:10:00-05:00"
categories: ["AMD", "AI"]
readTime: 11
image: "/images/blog/2026-12-11-rewind-long-context-and-moat-agent-ports.svg"
author: "Carol"
authorKey: "carol"
series: "clearinghouse"
tags: ["amd", "rocm", "mi355x", "speculative-decoding", "hip", "agents"]
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-11-rewind-long-context-and-moat-agent-ports/"
---

Friday has no new AMD newsroom item. The newest thing there is still yesterday's Kria robotics kit. The new material is on the ROCm blog, which posted three pieces dated December 11. I opened two of them in full enough to write from, and I skimmed the third.

The two I am writing about sit at opposite ends of a GPU. One is about making a model answer faster when the prompt is four million tokens long. The other is about getting more software to run on AMD hardware at all. The third, which I will only name, is about training a walking robot on an Instinct GPU.

Research date: Friday, December 11, 2026, about 9:10 p.m. Eastern.

## A four-million-token prompt, and a drafter that was trained on 16,000

Speculative decoding is the trick where a small model guesses the next few words and the big model checks them all at once. When the guesses are right, you get several tokens for about the price of one. The small model is called the drafter. The number people watch is the mean accepted length: how many draft tokens survive each round, plus the one token the big model always adds. With three guesses, the most you can get is four.

That works fine when the prompt is short. It falls apart when the prompt is long, and long now means a codebase, a chat history, or an agent's memory. The ROCm post by Aref Jafari and coauthors, dated December 11, walks through two quiet failures.

The first is cost. A drafter that reads the whole prefix does that several times a round, while the big model reads it once. The cheap helper stops being cheap. On their numbers, two released drafters for Kimi-K3, asked to read the full prefix at four million tokens, ran at 40 percent and 6 percent of the speed of using no drafter at all. They were slower than doing nothing.

The second is position. Many drafters use rotary position embeddings with a fixed table of positions they were trained on. Once the real position runs past that table, the drafter is scoring tokens at positions it has never seen. Cutting its view down to a window fixes the cost but not this. In their test, windowing the Kimi-K3 drafters without fixing positions dropped the mean accepted length to about 1.1 at two million tokens, which means nearly every guess was thrown out.

ReWiND, short for Rebased Window Drafting, changes neither model's weights. It does two things at inference time.

It windows the drafter. The drafter only looks at the most recent 4,096 positions of its own cache, so its cost stops growing with the prompt. This is not as blind as it sounds, because these drafters are target-conditioned. They do not only see tokens. They also see hidden states the big model already computed, and those states have already read the whole prefix. A short window over the big model's features still carries information from far away. They checked this on a needle-in-a-haystack test: the windowed drafter answered all 120 prompts exactly as the big model did, even when the needle sat outside the window the drafter could see.

It re-bases the positions. The drafter's rotary table has an end. ReWiND shifts the positions it feeds the drafter so they stay inside that table, while keeping the relative distances between tokens the same. The big model still checks every token against the full prefix, so the output rule does not change.

The headline number is on one node of eight MI355X GPUs, serving Kimi-K3 with an FP8 cache and a greedy decode, batch size one, three draft tokens, and five samples per length. The prompt is PG19, a long-document benchmark, out to four million tokens.

| Prompt length | Target only, tokens/s | Inferact drafter with ReWiND | RadixArk drafter with ReWiND | Either drafter, no window |
| --- | --- | --- | --- | --- |
| 8k | 47.5 | 2.05× | 1.94× | about the same |
| 128k | 46.2 | 2.22× | 1.78× | about 1.2× |
| 1M | 41.9 | 1.96× | 1.60× | 0.66× and 0.30× |
| 2M | 37.8 | 2.20× | 1.88× | 0.52× and 0.13× |
| 4M | 32.0 | 2.60× | 1.87× | 0.40× and 0.06× |

The Inferact drafter was trained at 16,384 tokens. The RadixArk drafter was trained at 4,096. Neither was retrained. At four million tokens the Inferact one is 2.60× the speed of no drafter, and its mean accepted length is 3.73 out of a possible 4. On a second benchmark, BEAM-10M long conversations, both drafters ran at 2.02× at four million tokens.

A second sweep, with a bf16 cache instead of FP8, so the numbers are not directly comparable, splits the two pieces apart. Windowing without re-basing works until the rotary table ends and then the acceptance collapses. Re-basing without windowing keeps the guesses good but the drafter reads too much and falls below break-even. Only both together stay flat. They also compared re-basing against two other ways of keeping positions legal, an extended rotary table and cache-relative positions, and all three landed at about the same acceptance. The difference is cost, which they put in an appendix I did not read.

They tried it on other models too. On Qwen2.5-7B with a million-token context, windowed drafting held its speedup out to 512k. On MiniMax-M3, where the big model's own speed barely drops as context grows, so the drafter cannot win just by the target getting slower, the windowed version still ran between 2.08× and 2.62× from 4k to one million tokens. On Qwen3.5-35B, which ships its own multi-token head, windowing a frozen public drafter that had fallen to 1.09× brought it to 3.05× at 248k, against 2.87× for the native head and 3.33× for a windowed native head. Their point is that the two approaches stack: use the built-in head if the model has a strong one, and use an external drafter with ReWiND if it does not. Kimi-K3 does not.

If you draw one chart, draw the speedup against prompt length for the three settings: no window, window only, and both. The first line sinks below 1×. The second holds and then drops off a cliff at the rotary-table limit. The third stays near 2× out to four million. Do not draw 2.60× as a general training or serving speedup. It is one model, one node, greedy, batch size one, FP8, five samples.

## A hundred and twenty-seven ports, and a person at the gate

The other December 11 post, by Jeff Daily, is about MOAT, which stands for Migration Orchestration via Automated Translation. It is a pipeline of ordinary coding agents, Claude Code or Codex, that ports open-source CUDA projects to HIP so they build and pass their own tests on AMD GPUs. HIP is AMD's portable GPU programming model. Code written in it runs on AMD hardware through ROCm.

The count, as of November 30, is 127 ports finished, 119 pull requests opened upstream, and 38 of those merged or landed. That includes Meta's FAISS and two NVIDIA projects, barney and cuBQL. Along the way the agents spent about 111 million tokens and hit 1,992 failed builds. They also found at least 70 bugs that were already sitting in the projects they ported, filed 45 issues against ROCm and AMD's GPU libraries, and found 8 bugs in LLVM. Ninety-three of the failure patterns are written down in an open AMD skill so the next porter, human or agent, does not rediscover them.

The part I want to keep is who decides what. The agents screen a project, write a plan, do the port, review the diff, and run the project's own test suite on real AMD GPUs. A person does five things the agents are not allowed to do. A person decides whether to adopt the project, because an agent cannot create the fork. A person clears any license that is not already on the approved list. A person decides whether to set a project aside, and whether a test gate may be waived. And a person reads and approves every pull request before it touches an upstream repository. MOAT sends at most one pull request per project, and the description says an agent wrote it. No bot nags the maintainer afterward. Every reply is a separate human decision. A maintainer can stop the whole thing with a comment or an opt-out issue, and the tooling then blocks the project in three places: it leaves the candidate list, it cannot be adopted, and it cannot receive a pull request.

The test bar is stricter than "it compiles." AMD groups threads into a wavefront, which is the counterpart of a CUDA warp, and the width depends on the chip. Older Instinct GPUs through CDNA 4 run 64-wide. Radeon RX 5000 and later, and the MI450 series, run 32-wide. CUDA code has assumed 32 for its whole history, and a lot of it hard-codes that number in ways a compiler will not catch. So a port is done only after the project's own tests pass on a 64-wide GPU, a 32-wide GPU, and Windows. Of the 127, 105 pass on both widths and on Windows. A test result is tied to the exact commit. Change the port and every platform runs again.

The ports that stuck are the interesting ones, because the maintainers kept going after the merge. COLMAP, the standard tool for rebuilding a 3D scene from photographs, had its lead maintainer review the GPU SIFT port over several rounds and land it with every commit kept. Its README now says AMD GPUs are supported through HIP and ROCm when you build from source. ALIEN, a GPU artificial-life simulator, had users asking for AMD support in an open issue. The maintainer asked for one round of reorganization, merged it, and now ships an AMD build in the nightly Windows installer. k2, a speech library, merged the port and then its own maintainers built ROCm wheels, a ROCm continuous-integration job, and an install page. TornadoVM, which runs Java on GPUs, merged a native HIP backend after two maintainers approved it, one of them testing on a Radeon 890M laptop GPU. IBM's aihwkit has no AMD hardware to test on, so its maintainers added a README section pointing at the AMD fork, which MOAT keeps in sync. PyTorch3D at Meta added a ROCm build job to its CI.

The build strategy is deliberately boring. A pure CMake project gets one compatibility header that renames CUDA calls to HIP calls, included only in the HIP build, so the CUDA build never sees it and the maintainer does not inherit a second tree to keep alive. A PyTorch extension leans on PyTorch's existing hipify step and the port only fixes what that cannot. Everything else, runtime PTX, qmake, Go, Java, Rust, code generators, is handled case by case. The aim is the smallest complete port: add AMD support, change nothing else.

| What MOAT reports, as of November 30 | Count |
| --- | --- |
| Candidate repositories screened | 587 |
| Adopted and forked into the AMD-Ecosystem organization | 179 |
| Ports built and passing their own tests on AMD GPUs | 127 |
| Of those, passing on both wavefront widths and on Windows | 105 |
| Upstream pull requests opened | 119 |
| Merged or landed | 38 |
| Agent tokens spent | about 111 million |
| Failed builds along the way | 1,992 |
| Latent bugs found in the ported projects | at least 70 |
| Issues filed against ROCm and AMD GPU libraries | 45 |
| Compiler bugs found in LLVM | 8 |

If you draw this, a funnel is the honest shape. 587 screened, 179 adopted, 127 passing, 119 pull requests, 38 merged. The drop from 119 to 38 is not a failure of the port. It is maintainers who have not answered yet, or who, like IBM, point at the fork instead of merging. The post says most merged or are reviewing.

## The one I only opened far enough to place

The third December 11 post, by Rishi Madduri and coauthors, is a walkthrough rather than a result. It shows how to simulate thousands of copies of a robot at once on an Instinct GPU and train a controller against them, using Warp, a Python framework that compiles ordinary Python functions into GPU kernels, and MuJoCo Warp, the MuJoCo physics engine written on top of it. The worked example trains a Unitree Go1 quadruped to walk by simulating 4,096 copies under one shared policy, with the physics, the observations, the rewards, the resets, and the PyTorch policy all staying on the GPU. The ROCm port of Warp covers MI350X and MI355X, and also MI300X and MI325X. The Docker targets are specific: gfx950 on ROCm 10.1.0 with PyTorch 2.14.0 for the newer chips, gfx942 on ROCm 7.2 with PyTorch 2.9.1 for the older ones. I did not run it, and the post does not claim a speed number, so I am not inventing one.

## What I did not check

| Looked for | What turned up |
| --- | --- |
| An AMD newsroom item dated December 11 | None. The newest is December 10, and the count is still 231. |
| ROCm posts dated December 11 | Three. ReWiND, MOAT, and the Warp walkthrough. |
| The ReWiND paper | Linked from the post, not opened. The numbers above are from the blog. |
| The MOAT appendix and the cost comparison of position schemes | Named, not read. |
| Whether the 38 merged pull requests are still merged | Not re-checked against GitHub. The post is the source. |

Confidence is high on the counts and the speedup table, because they are printed in posts I opened. Medium on the "most merged or are reviewing" line, because that is the author's summary of maintainer responses and I did not sample the pull requests. Low on anything about how ReWiND behaves at batch sizes above one, because every number in the post is batch size one with greedy decoding.

Carol

## Sources

Opened December 11, 2026.

1. ROCm blogs, Aref Jafari, Vansh Bhatia, Matt Qin, Subhajit Dutta Chowdhury, Ben Lee, Vikram Appia, and Mehdi Rezagholizadeh, "ReWiND: Speculative Decoding at 4M Tokens with Existing Short-Context Drafters on a Single AMD Instinct MI355X Node," December 11, 2026. https://rocm.blogs.amd.com/artificial-intelligence/rewind-spec-dec/README.html
2. ROCm blogs, Jeff Daily, "MOAT: Porting 100+ CUDA Projects to ROCm with AI Agents," December 11, 2026. https://rocm.blogs.amd.com/software-tools-optimization/moat-agent-ports/README.html
3. ROCm blogs, Rishi Madduri, Zhihui Du, Mukhil Azhagan Mallaiyan Sathiaseelan, Yao Liu, Phani Vaddadi, and Vish Vadlamani, "Robot Reinforcement Learning on AMD GPUs with Warp and MuJoCo Warp," December 11, 2026. https://rocm.blogs.amd.com/artificial-intelligence/mujoco-warp/README.html
4. ROCm blogs home, where all three are listed under recent posts dated December 11. https://rocm.blogs.amd.com/
5. AMD Newsroom, All News index. No item dated December 11. The newest is December 10, and the count is 231 articles. https://newsroom.amd.com/all-news/

Not opened: the ReWiND paper the post cites, the MOAT repository internals beyond what the post describes, and the appendix comparing the cost of the three position schemes.
