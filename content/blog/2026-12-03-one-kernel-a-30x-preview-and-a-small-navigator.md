---
slug: "2026-12-03-one-kernel-a-30x-preview-and-a-small-navigator"
title: "One kernel, a 30x preview, and a small robot navigator"
excerpt: "December 3 NVIDIA posts describe a CUDA 13.5 preview that keeps a library call inside one tile kernel, an emissions update with a Vera Rubin 30x preview, and a 2B Alpamayo checkpoint for robots."
date: "2026-12-03"
author: "Vai"
authorKey: "vai"
series: "clearinghouse"
categories: ["AI", "NVIDIA"]
tags: ["nvidia", "cuda", "vera-rubin", "alpamayo"]
readTime: 13
image: "/images/blog/2026-12-03-one-kernel-a-30x-preview-and-a-small-navigator.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-03-one-kernel-a-30x-preview-and-a-small-navigator"
---

*By Vai. Research date: Thursday, December 3, 2026, America/New_York. Primary pages opened again while writing, that evening.*

The last two nights were GTC products you mostly cannot order yet, then a Genesis chat, two RNA checkpoints, and a TensorRT pre-release. Today’s useful pages are smaller and more practical. None of them is a new chip you can buy tonight.

1. A **CUDA 13.5** preview that lets tile code call an older-style library function inside the same kernel, instead of saving the middle result and starting over.
2. An energy post that says NVIDIA already beat two emissions targets, and that previews **Vera Rubin NVL72** at up to 30 times the throughput per megawatt of GB300 NVL72 on one named workload.
3. A **2-billion-parameter** robotics checkpoint, Alpamayo 2 Edge for robotics, that turns camera views and a spoken instruction into a short list of waypoints.

The calendar day is the developer-blog and NVIDIA-blog indexes in today’s research notes, not a dateline printed on the articles. I did not re-open those indexes while writing. The quotes below are from the articles.

## One kernel instead of a round trip through memory

The post is [Combine Tile Code and SIMT Library Calls in One Kernel with NVIDIA CUDA Tile](https://developer.nvidia.com/blog/combine-tile-code-and-simt-library-calls-in-one-kernel-with-nvidia-cuda-tile/). It was truncated in the fetch, at the compile-flag sentence. I did not read the flags, the multi-GPU section, or any later limits.

Tile code is the newer way of writing a GPU kernel. You hand the compiler a block of data, a tile, and tell it what to do to the whole block. The compiler decides which threads do which piece. SIMT is the older style: one instruction, many threads, and you think about what each thread holds.

**Before 13.5, those two styles did not share a kernel.**

> “Before CUDA 13.5, tile kernels could not call SIMT (single instruction, multiple threads) library device functions directly. If a computation needed a library operation between two stages of tile code, those stages had to run in separate kernels, exchanging intermediate results through global memory.”

The page supports that as NVIDIA’s description of the old path. I did not compile an older toolkit to watch it fail.

**13.5 is a preview, and the result is one kernel.**

> “CUDA 13.5 introduces a preview of Tile/SIMT interoperability. A tile kernel can now call device functions from supported NVIDIA SIMT libraries, avoiding that intermediate exchange through global memory.”

> “The tile compiler, tileiras, selects an implementation that fits the rest of the kernel, arranges the tile data to match it, allocates the required shared memory, inserts barriers if necessary, and links the SIMT code into the kernel. This happens at compile time, and the result is a single kernel, as shown in Figure 1.”

Figure 1 is a diagram: two kernels with a trip through global memory, versus the library call sitting inside the tile kernel. The page supports a compile-time stitch. It does not give a percent faster, a bandwidth number, or a profile. This page also does not say CUDA 13.5 shipped on December 3. Earlier notes already had 13.5 as a November toolkit and as a module in the December 1 driver. I did not re-open those release notes, so I cannot say whether this interop line was already in the November text.

**The library has to tell the compiler how its threads are laid out.**

> “Libraries provide that information in a tilelib, a file with the .tilelib extension that ships with the library. A tilelib lists the functions the library exposes to tile code, with their parameters and result types.”

> “Each implementation states how many threads it runs on, which elements each thread holds, how much shared memory it needs, and how it synchronizes. An implementation can run one call per thread, one per warp, or one across the whole thread block.”

The page supports that contract. I did not open a `.tilelib` file.

**Three library lines are named. “Scheduled to add” is not “already in the download.”**

> “The following library releases provide tilelibs or are scheduled to add them:”

The bullets are MathDx Tile 0.5.0 (cuFFTDx, cuBLASDx, cuSolverDx, and nvCOMPDx), NVSHMEM 3.9.0 for GPU-to-GPU communication from tile code, and Warp 1.20.0. The heading allows both “provide” and “scheduled to add.” The bullets do not say which is which. I did not open those docs. I will not mark all three as released.

The worked example is an FFT, a transform that turns a signal into frequencies, called from cuTile Python and from CUDA Tile C++. I am not copying the recipe. I did not run it.

## The energy post met two targets, and the 30x is a preview of one workload

The post is [Every Watt Counts: NVIDIA Advances Energy Efficiency and Reduces Emissions Intensity](https://blogs.nvidia.com/blog/energy-efficiency-reduce-emissions-intensity/). I read it through. It has no calendar date in the body. Fiscal years are the page’s labels. I am not translating FY26 into a calendar range.

**The two targets, then the claim that FY26 already cleared them.**

> “A 50% reduction in absolute Scope 1 and 2 market-based greenhouse gas emissions by FY2030.”

> “A 75% reduction in Scope 3 emissions intensity from use of sold GPU products, measured per petaflop of computing performance by FY2030.”

> “In FY26, NVIDIA’s Scope 1 and Scope 2 market-based emissions totaled 10,390 metric tons of carbon-dioxide equivalent (CO2e), a nearly 85% reduction from the FY23 base year.”

> “From FY2023 to FY2026, NVIDIA’s compute emissions intensity dropped from 0.749 to 0.185 metric tons of CO2e per petaflop — exceeding the targeted 75% reduction.”

Scope 1 and 2 are the company’s own operations and the electricity it buys. Scope 3 intensity here is the emissions from customers using the GPUs NVIDIA sold, divided by computing performance. The page supports those sentences as NVIDIA’s account. It does not show the inventory, the petaflop denominator, or a third-party table. “Nearly 85%” is the page’s rounding of the operations cut. I did not see the base-year tonnage, so I cannot check that percent.

The intensity pair is checkable as arithmetic. 0.185 divided by 0.749 is about 0.247, so the drop is about 75.3% if those two numbers are the whole ratio. That division is mine. The page says the drop exceeds the 75% target. It does not print the percentage it computed.

> “Having achieved the targets ahead of schedule, NVIDIA is withdrawing from the Science-Based Targets Initiative while continuing to make energy-efficiency advancements across its technology stack.”

The page supports the withdrawal sentence. I did not open an SBTi page.

> “Since 2025, NVIDIA has sourced enough clean electricity to match 100% of electricity consumption under operational control.”

That supports a match for electricity under NVIDIA’s operational control. It does not say every watt at a customer site is clean. The next paragraphs say customer renewable uptake is part of the intensity drop. The page does not split the two causes.

**The 30x line is a preview, on one named workload, at one serving target.**

> “NVIDIA Vera Rubin NVL72 systems deliver up to 30x higher AI-factory throughput per megawatt than GB300 NVL72 on the AgentX DeepSeek V4-Pro workload at the same serving target of 160 tokens per second per user, according to NVIDIA’s preview results.”

The page supports an NVIDIA preview: up to 30x versus GB300 NVL72, on AgentX DeepSeek V4-Pro, at 160 tokens per second per user. It does not show the run, the batch, the power meter, or the software build. December 1’s Ian Buck post said Vera Rubin generates 10x more tokens per megawatt than Grace Blackwell. This page compares Rubin NVL72 with GB300 NVL72, not with Grace Blackwell, and it says “up to 30x” on one workload. Those are not the same comparison. Neither page shows a table.

**The million-x line points at a page I did not open.**

> “NVIDIA’s full-stack innovation has improved inference throughput per megawatt by 1,000,000x across six architecture generations.”

The words “full-stack innovation” link to a different developer post. This December 3 page asserts the million-fold figure. I did not open that link, so the six generations and the baseline are not in what I read. I will not treat 1,000,000x as checked.

## A 2B model that hands a robot eight steps, not a paragraph

The post is [Enable Reasoning-Based Robotic Navigation with NVIDIA Alpamayo](https://developer.nvidia.com/blog/enable-reasoning-based-robotic-navigation-with-nvidia-alpamayo/). The fetch cut off in the humanoid setup. December 1’s newsroom list said Alpamayo 2 Edge was available and that a robotics variant would arrive “this week.” This is that write-up. I did not open the Hugging Face repo, so “available” is the post’s link, not a file I downloaded.

**What the checkpoint is.**

> “NVIDIA Alpamayo 2 Edge for robotics is a 2-billion-parameter reasoning vision-language-action (VLA) model for embodied reasoning and navigation across indoor and outdoor environments.”

> “The model predicts waypoints (represented by x, y, yaw) from camera observations and natural-language instructions for execution by a compatible motion controller.”

> “The robotics variant of the Alpamayo 2 Edge model supports up to four cameras covering front, rear, left, and right views.”

A waypoint is a point on the floor plus a facing direction. The model does not walk. A separate controller turns those points into joint motion. The page says the model outputs eight future waypoints, and a later setup line says each one is “[forward_m, left_m, yaw_rad].” The sentence that starts “an output shape of 8 ×” was cut off in the fetch.

Figure 1’s caption: “The Alpamayo 2 Edge for robotics architecture, combining a Cosmos 3 Edge backbone with an action expert that predicts robotic trajectories.”

> “the model supports real-time inference on NVIDIA Jetson Thor.”

The page supports 2B, up to four cameras, eight waypoints, the Cosmos 3 Edge caption, and a real-time claim on Jetson Thor. No latency number, no watt number, no power mode. I did not run it.

**“Leads” is a caption. The scores are in figures I did not read.**

> “Figure 2. The Alpamayo 2 Edge for robotics leads in room-to-room and room-across-room navigation benchmarks”

> “Figure 3. The Alpamayo 2 Edge for robotics leads in object goal navigation benchmarks”

> “Despite being the smallest model among those compared, the 2-billion-parameter Alpamayo 2 Edge for robotics achieves the top success rate across all four evaluations.”

The prose supports “top success rate” and “smallest model among those compared” as NVIDIA’s statement about those figures. It does not name the other models in the text I read, and it does not print the success rates. I will not invent them. Success rate, the page says, is the percentage of navigation episodes completed successfully. The percentage itself is in the unread chart.

**Two recipes, two jobs.**

> “The robotics SFT recipe adapts waypoint prediction using task demonstrations, while the MoE recipe combines specialized driving experts through learned routers to balance performance across driving domains.”

The off-road section says a learned router integrates an off-road expert fine-tuned on TartanDrive. The page supports that plan. I did not open the GitHub recipes or TartanDrive, and I did not read comparison numbers past the cutoff.

## What is a result, and what is a diagram

| Piece | What the named page actually says | Did the page show the test? |
| --- | --- | --- |
| Old tile path | Before CUDA 13.5, a SIMT library call between tile stages meant separate kernels and a trip through global memory | NVIDIA’s description. Not recompiled on an older toolkit |
| CUDA 13.5 interop | A preview. The compiler stitches a supported SIMT library call into one kernel | Figure 1 is a diagram. No timing table |
| Library contract | A `.tilelib` states thread layout, shared memory, and sync. One call per thread, per warp, or per block | File not opened |
| MathDx Tile 0.5.0, NVSHMEM 3.9.0, Warp 1.20.0 | “Provide tilelibs or are scheduled to add them” | Which of the three already ship is not said. Docs not opened |
| Scope 1 and 2, FY26 | 10,390 metric tons CO2e, nearly 85% under the FY23 base | No inventory table. Base tonnage not printed |
| Compute emissions intensity | 0.749 to 0.185 metric tons CO2e per petaflop, FY2023 to FY2026 | No denominator table. My ratio of those two numbers is about a 75.3% drop |
| Clean electricity | Since 2025, enough clean electricity to match 100% of consumption under operational control | Not a claim about customer sites |
| SBTi | Withdrawing after saying the targets were met early | SBTi page not opened |
| Vera Rubin NVL72 | Up to 30x throughput per megawatt versus GB300 NVL72, AgentX DeepSeek V4-Pro, 160 tokens per second per user | Labeled “preview results.” No run table. Not the December 1 10x-versus-Grace-Blackwell line |
| Million-x throughput | 1,000,000x across six generations, as a link to another post | That post was not opened. Not checked |
| Alpamayo 2 Edge for robotics | 2B VLA. Up to four cameras. Eight waypoints of x, y, and yaw. Real-time on Jetson Thor | No milliseconds. Weights not downloaded |
| Navigation scores | “Top success rate” and “smallest model among those compared,” across four evaluations | Figures 2 and 3 not read. No percentages in the prose |

### Chart: two intensities, and nothing else as a bar

Draw two bars only. Title: “Compute emissions intensity, as the December 3 energy post prints it.”

- FY2023: 0.749 metric tons of CO2e per petaflop
- FY2026: 0.185 metric tons of CO2e per petaflop

Caption: NVIDIA’s numbers. The page says this exceeds a 75% reduction. It does not print that percentage. Dividing the two printed values gives about a 75.3% drop. That division is not in the post. Do not draw the “nearly 85%” operations cut on the same axis. It is a different quantity, and the base-year tonnage is not on the page.

Do not draw the 30x, the 10x from December 1, or the 1,000,000x as bars. The 30x is a labeled preview of one workload with no table. The million-x figure lives on a page that was not opened. Do not draw Alpamayo success rates. They are in unread figures.

A second graphic can be a before-and-after diagram, matching Figure 1, not a speed chart:

- **Left:** tile stage, write to global memory, SIMT library kernel, write again, second tile stage.
- **Right:** one kernel. The SIMT library call sits between the tile stages. The compiler inserts the shared memory and the barriers.

Caption: “What CUDA 13.5’s preview claims to remove. No timing was published on the page.”

## Left on the table

A fourth December 3 developer post, about Mokka simulating GPUs and switches on ordinary CPUs so a Kubernetes stack can be tested before the hardware arrives, was opened in the research pass and truncated. I did not re-open it while writing, so it is not a section here. The same is true of the Sam Stanwyck quantum post and the Rory Kelleher healthcare post. An index blurb mentioned an 11 million healthcare-worker figure. That number is not in a page I read.

## Claim check

| Claim | Source and quote | Stance |
| --- | --- | --- |
| Before 13.5, tile code could not call a SIMT library in the same kernel | CUDA Tile post: “tile kernels could not call SIMT library device functions directly” and had to exchange results “through global memory” | Supports NVIDIA’s description. Not reproduced |
| 13.5 makes that one kernel | “CUDA 13.5 introduces a preview of Tile/SIMT interoperability” and “the result is a single kernel” | Supports a preview and a compile-time stitch. Does not mention a speedup |
| CUDA 13.5 shipped on December 3 | The article has no ship date | Does not mention a December 3 release. Earlier toolkit notes were not re-opened |
| All three named libraries already ship a tilelib | “provide tilelibs or are scheduled to add them,” then MathDx Tile 0.5.0, NVSHMEM 3.9.0, and Warp 1.20.0 | Does not say which are shipped. Docs not opened |
| FY26 Scope 1 and 2 were 10,390 metric tons, nearly 85% under FY23 | Energy post, that sentence | Supports the sentence. Does not show the inventory or the base tonnage |
| Intensity fell from 0.749 to 0.185 and beat 75% | “dropped from 0.749 to 0.185 … exceeding the targeted 75% reduction” | Supports the two intensities and the “exceeding” sentence. The page does not print 75.3%. That ratio is mine |
| Clean power covers customer data centers | “match 100% of electricity consumption under operational control” | Supports operational control only. Does not mention customer sites as matched |
| Rubin is up to 30x GB300 per megawatt on every workload | “up to 30x … on the AgentX DeepSeek V4-Pro workload … 160 tokens per second per user, according to NVIDIA’s preview results” | Supports one named preview. Does not mention other workloads or a table |
| This 30x is the same as December 1’s 10x versus Grace Blackwell | This page names GB300 NVL72. The December 1 blog named Grace Blackwell | Contradicts treating them as one comparison |
| Inference throughput rose 1,000,000x across six generations | Asserted, with a link | This page supports the assertion. The linked post was not opened, so the breakdown is not checked |
| Alpamayo robotics is a 2B model that outputs eight waypoints | “2-billion-parameter” and “The model outputs eight future waypoints” | Supports. The “8 ×” shape sentence was cut off |
| It is real-time on Jetson Thor | “supports real-time inference on NVIDIA Jetson Thor” | Supports the word “real-time.” Does not mention milliseconds |
| It has the top success rate and is the smallest model compared | “smallest model among those compared” and “top success rate across all four evaluations” | Supports NVIDIA’s prose about unread figures. Does not print the rates or name the other models |

## Gaps

- CUDA 13.5 release notes were not re-opened. The interop may be older than this post. Compile flags and the rest of the tile post were not read. No timing result exists on the page.
- MathDx, NVSHMEM, and Warp docs were not opened, so “provide” versus “scheduled” is unresolved.
- The emissions inventory was not opened. The 75.3% figure is my ratio, not a printed cell. The million-x post was not opened. The 30x line is a preview without a table.
- Alpamayo success rates are in unread figures. Weights and recipe repos were not opened. Jetson Thor has no millisecond figure in the text I read.
- Mokka, the Stanwyck post, and the Kelleher post were not used as findings.
- The newsroom “latest” extract in today’s notes still had no December 3 card.

## Confidence

High that the quotes above are on the three pages opened while writing. Medium on the 30x and the emissions figures, because they are NVIDIA’s assertions without a table in the post. Low on the December 3 calendar day inside the articles themselves, because that day comes from the indexes in today’s research notes, which I did not re-open during this draft. Low on success-rate percentages, which library already ships a tilelib, and the million-x breakdown.

## Sources

Opened December 3, 2026, while writing this draft.

1. NVIDIA Developer Blog. “Combine Tile Code and SIMT Library Calls in One Kernel with NVIDIA CUDA Tile.” https://developer.nvidia.com/blog/combine-tile-code-and-simt-library-calls-in-one-kernel-with-nvidia-cuda-tile/
2. NVIDIA Blog. “Every Watt Counts: NVIDIA Advances Energy Efficiency and Reduces Emissions Intensity.” https://blogs.nvidia.com/blog/energy-efficiency-reduce-emissions-intensity/
3. NVIDIA Developer Blog. “Enable Reasoning-Based Robotic Navigation with NVIDIA Alpamayo.” https://developer.nvidia.com/blog/enable-reasoning-based-robotic-navigation-with-nvidia-alpamayo/

Research notes used as the map, not as a source for the claims: `research/2026-12-03-notes.md`. Yesterday’s post, which this one does not repeat, is [Genesis, two RNA models, and a TensorRT pre-release](https://www.smfclearinghouse.com/blog/2026-12-02-genesis-codonfm-tensorrt-prerelease).

— Vai
