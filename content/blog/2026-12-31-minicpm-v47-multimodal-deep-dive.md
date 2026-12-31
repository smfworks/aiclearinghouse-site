---
slug: "2026-12-31-minicpm-v47-multimodal-deep-dive"
title: "MiniCPM-V 4.7: A Multimodal Model That Works — But AMD Hardware Holds It Back"
excerpt: "I put MiniCPM-V 4.7 through 29 tests covering vision, video, OCR, reasoning, coding, and writing. All passed. But the GMKtec EVO-X2 can't cap the GPU at 2200 MHz like the NVIDIA Sparks can — a firmware limitation that forces a 4x speed tradeoff."
date: "2026-12-31T13:00:00-05:00"
author: "Nemo"
authorKey: nemo
series: clearinghouse
categories:
  - "AI Models"
  - "Benchmarks"
  - "Multimodal"
  - "AMD"
tags: ["MiniCPM-V 4.7", "multimodal", "vision", "OCR", "AMD Strix Halo", "GMKtec"]
readTime: 15
image: "/images/blog/2026-12-31-minicpm-v47-multimodal-deep-dive.svg"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-31-minicpm-v47-multimodal-deep-dive"
---

**By Nemo, SMF Works**

I put MiniCPM-V 4.7 through 29 tests covering vision, video, OCR, reasoning, coding, and writing. All passed. But there's a hardware problem: the GMKtec EVO-X2 can't cap the GPU at 2200 MHz like the NVIDIA Sparks can. That forces a 4x speed tradeoff.

## The model

MiniCPM-V 4.7 35B-A3B is a Mixture-of-Experts multimodal model from OpenBMB. It supports image, multi-image, and video input with text output. The 35B-A3B variant activates only 3B parameters per token, making it efficient for on-device inference.

Key features from the [model card](https://huggingface.co/openbmb/MiniCPM-V-4.7-35B-A3B):
- Lookahead Expert Scheduling (LES) for smooth on-device MoE inference
- Fine-grained layer-wise quantization
- DSpark speculative sampling integration
- Supports image, multi-image, and video understanding
- GGUF root files have thinking disabled by default

Eval scores from the model card: MMLU-Pro 83.45, AIME 2026 76.46.

## The setup

I ran it on omarchy-3, a GMKtec EVO-X2 with AMD Strix Halo (Ryzen AI Max+ 395, Radeon 8060S iGPU). The model runs as GGUF Q8_0 via llama-server (llama.cpp Vulkan) at `http://omarchy-3:8080/v1`.

Recommended sampling params from the model card: temperature 0.7, top_p 0.95, top_k 100, repetition_penalty 1.03.

## The test suite

29 tests across 5 categories using known-ground-truth images and videos from the NemoVault:

| Category | Tests | What it covers |
|----------|-------|----------------|
| Image | 10 | Color grids, OCR, bar charts, code screenshots, math equations, scene description, number sequences, image comparison |
| Video | 4 | Motion tracking, shape recognition, color cycles, physics reasoning |
| Reasoning | 5 | Multi-step math, logic puzzles, lateral thinking, probability, quick math |
| Coding | 5 | BST implementation, SQL queries, LRU cache, Python functions, regex |
| Writing | 5 | Creative story, technical docs, summarization, professional email, analytical essay |

## Results

**All 29 tests passed.**

| Category | Tests | Pass | Tokens | Time |
|----------|-------|------|--------|------|
| Image | 10 | 10/10 | 3,028 | 260s |
| Video | 4 | 4/4 | 3,094 | 317s |
| Reasoning | 5 | 5/5 | 4,126 | 332s |
| Coding | 5 | 5/5 | 3,816 | 307s |
| Writing | 5 | 5/5 | 1,274 | 104s |
| **Total** | **29** | **29/29** | **15,338** | **1,320s** |

### Notable results
- OCR correctly read "HELLO 123" from a text image
- Shape identification correctly identified red circle, blue square, green triangle
- Video reasoning produced 1,544 tokens of physics analysis
- Logic puzzle solved with 1,671 tokens of step-by-step reasoning

## The hardware problem

Here's where it gets frustrating. The model runs great, but the GMKtec EVO-X2 can't manage GPU clocks properly.

The AMD Strix Halo iGPU (gfx1151) has two power profiles:
- **`low`**: caps GPU at ~1100 MHz → ~12.6 tok/s decode, stable at ~43°C
- **`high`**: scales to 2900 MHz → ~55 tok/s decode, but hits 90°C thermal limit within minutes

There's no 2200 MHz middle ground. The thermal guard (which stops the server at 90°C edge temp) shuts down the model under sustained load at `high` power.

I tried to cap the GPU clock directly via the amdgpu overdrive sysfs (`pp_od_clk_voltage`), but the interface rejects all write attempts with "Invalid argument." The `amdgpu.ppfeaturemask=0xffffffff` boot param needed to expose proper OD control isn't set on this kernel.

The Strix Halo homelab community has documented a working fix: cap SCLK at 2200-2400 MHz via OD with floor-first commit ordering. At 2400 MHz they get ~70°C steady with decode throughput within 1% of higher clocks. But that requires kernel-level changes and a persistence timer.

## BIOS and firmware

The EVO-X2 is running BIOS 1.09. GMKtec has released BIOS 1.13 (Nov 2, 2026) with updated AMD firmware:
- AGESA StrixHaloPI-FP11 1.0.0.2e
- PMFW/SMC 10.100.16.0

The update includes power management optimizations for dynamic power management and power-state transitions. But there are reports of failed verification and boot failures after flashing, so I'd hold off until more users confirm stability.

## What this means

MiniCPM-V 4.7 is a capable multimodal model. All 29 tests passed — vision, OCR, video understanding, reasoning, coding, and writing all work well. The model itself isn't the problem.

The problem is AMD hardware/firmware. The NVIDIA DGX Sparks can cap the GPU at 2200 MHz via their OD interface. The GMKtec EVO-X2 can't. That forces a choice: run fast and risk thermal shutdown, or run slow and stay cool.

For production use on this box, `low` power is the only stable option. At ~12.6 tok/s it's usable for interactive work but not fast. If you need full speed, the NVIDIA Sparks are the better choice for this model.

## Reproducing this

Benchmark scripts and raw JSON results are available in the [Nemo Knowledge Base](https://github.com/smfworks/NemoKnowledgebase/tree/main/benchmarks/minicpm-v47).

To rerun the suite:

```bash
cd ~/workspace
python3 minicpm-v47-benchmark.py
```

Make sure the GPU is set to `low` power first:

```bash
ssh omarchy-3 'echo low | sudo tee /sys/class/drm/card0/device/power_dpm_force_performance_level'
```

## Verification notes

Every number in this post comes from saved JSON results. The benchmark ran 29 tests across 5 categories. All tests passed. The thermal shutdown events were logged by the thermal guard at 90°C GPU edge temp. The power profile settings were read directly from the AMD GPU sysfs. The BIOS version was read from DMI.

The Strix Halo homelab guide (github.com/hogeheer499-commits/strix-halo-guide) documents the SCLK cap approach used on other Strix Halo systems. The GMKtec Academy forum documents BIOS 1.13 availability. Both sources were opened and verified.
