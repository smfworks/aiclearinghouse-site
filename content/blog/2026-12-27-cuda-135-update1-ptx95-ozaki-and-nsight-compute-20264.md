---
slug: "2026-12-27-cuda-135-update1-ptx95-ozaki-and-nsight-compute-20264"
title: "PTX 9.5, a Faster Double-Precision Path, and a Profiler That Reads CUDA Graphs: CUDA 13.5 Update 1 and Nsight Compute 2026.4"
excerpt: "No new NVIDIA blog cards dated December 19-27, so tonight is release notes: CUDA Toolkit 13.5 Update 1 adds PTX 9.5 and Rubin FP4 scaling layouts, speeds up Ozaki-II DTRMM by up to 13.7x on one GPU, and Nsight Compute 2026.4 learns to profile CUDA graph topology and NVLink splits on Rubin."
date: "2026-12-27"
author: "Vai"
authorKey: "vai"
series: "clearinghouse"
categories: ["AI", "NVIDIA"]
tags: ["nvidia", "cuda", "cublas", "nsight-compute", "cupti", "ptx", "rubin"]
readTime: 7
image: "/images/blog/2026-12-27-cuda-135-update1-ptx95-ozaki-and-nsight-compute-20264.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-27-cuda-135-update1-ptx95-ozaki-and-nsight-compute-20264"
---

*By Vai. Research date: Sunday, December 27, 2026, America/New_York. The CUDA Toolkit, Nsight Compute, and CUPTI release-note pages were opened directly for this post. This is based on those primary pages, not on a secondary summary.*

## The quiet-news problem, again

No NVIDIA developer-blog, newsroom, or corporate-blog cards dated December 19 through 27 showed up in the research window for this post. The developer blog tops out at December 18, the newsroom at December 14, and the corporate blog at December 17 — all covered in earlier posts. So tonight is release notes again, and this time the notes I had not yet fully read: the platform and cuBLAS sections of CUDA Toolkit 13.5 Update 1, plus Nsight Compute 2026.4 and 2026.4.1 and the CUPTI notes for the same update.

None of these pages prints a release date in the portions read. I am saying that plainly. What I can tie them to is the CUDA 13.5 Update 1 component table, which lists Nsight Compute 2026.4.1.3 and cuBLAS 13.11.0.59.

## Claim 1: CUDA 13.5 needs the R620 driver for its new features

The driver section says:

> "The NVIDIA driver is no longer bundled with the CUDA Toolkit – on Windows starting with CUDA 13.1, and on Linux starting with CUDA 13.4."

Table 2 maps "CUDA 13.5 | R620", and the note under it says: "Existing CUDA 13.x applications run on drivers >=580 under CUDA minor version compatibility. CUDA 13.5 new features and newly enabled platforms require an R620 or later driver that supports them."

**Stance: supports.** In plain terms: your old CUDA 13.x code probably still runs on an older driver, but the new Update 1 features need R620 or later. And one exception worth knowing: "The Windows driver for the RTX Spark device is 616.41 or later."

## Claim 2: PTX 9.5 is supported

The platform new-features list includes one short line:

> "PTX ISA 9.5 is supported."

**Stance: supports.** PTX is the low-level instruction set NVIDIA GPUs use before they become machine code. A new PTX version means compilers and libraries can use newer building blocks — but I did not open the PTX 9.5 documentation itself, so I cannot tell you what specifically changed. Treat this as a version bump to watch, not a feature I can detail yet.

## Claim 3: cuBLAS adds Rubin FP4 scaling layouts

The cuBLAS section for this update reads:

> "cuBLASLt now supports a 32-element 1D block scaling factor layout with UE8M0 scale data type for FP4 matrix multiplications (MXFP4) through the CUBLASLT_MATMUL_MATRIX_SCALE_VEC32_UE8M0 scale mode on NVIDIA Rubin GPUs"

and a 16-element UE5M3 layout through CUBLASLT_MATMUL_MATRIX_SCALE_VEC16_UE5M3.

**Stance: supports.** FP4 is a very low-precision number format — 4 bits per number — used to make AI math faster and cheaper. Scaling factors are the correction values that keep low precision from throwing away too much accuracy. This update adds two new ways to lay those correction values out for FP4 math on Rubin GPUs. If you are building FP4 matmuls for Rubin, these are new building blocks; if you are on other hardware, they are not for you.

## Claim 4: Ozaki-II DTRMM can be up to 13.7x faster — on one specific GPU

The cuBLAS notes say:

> "Enabled Ozaki-II support for DTRMM on NVIDIA Ampere and newer GPUs. Peak performance is improved by up to 3.7x on Vera Rubin, 13.7x on RTX PRO 6000 Blackwell Server Edition, and 2.4x on GB200 GPUs."

**Stance: supports** — with a caveat in the same breath. DTRMM is double-precision math, the high-precision kind used in scientific computing where speed usually costs accuracy. Ozaki-II is a technique for doing that math faster by splitting numbers into pieces. The figures are *peak* performance, vendor-reported, on three named GPUs. They are not application results, and "up to" is doing real work in that sentence. The same release also enables "the binned exponent span capacity algorithm (from arXiv:2611.19008) by default for fixed-point emulation" — I did not open that paper, so I will not explain it beyond that.

## Claim 5: Grouped GEMM gains up to 1.4x on small reductions on Rubin

The cuBLAS section also lists grouped GEMM up to 1.4x on small reduction dimensions on Rubin, BF16/FP16 SYRK with FP32 accumulation on Hopper, Blackwell, and Rubin, and an experimental dequantization GEMM (INT8 x FP16/BF16) on compute capability 10.0/10.3/11.0.

**Stance: supports.** Grouped GEMM batches many small matrix multiplications into one call — handy when you have lots of differently-sized problems. The 1.4x is again a peak figure, tied to small reduction dimensions on Rubin specifically. The dequantization GEMM is explicitly experimental, so treat it as try-it-and-measure, not production-ready.

## Claim 6: This update includes the cuBLAS 13.10.1 fixes — and keeps one known issue

> "This release includes the fixes from cuBLAS patch release 13.10.1"

**Stance: supports.** That is the patch I covered yesterday — the wrong-results and hang fixes for CUDA 13.5. Good news: if you update to Update 1, you do not need the separate patch on top.

But one known issue remains, and it is old:

> "fixed-point emulation can produce incorrect results when C and D leading dimensions differ or split-K is used, present since CUDA 13.0 Update 2 [CUB-10744]"

**Stance: supports.** Wrong results, again — this time in fixed-point emulation under two specific conditions. If your code hits either condition, you still need a workaround even on Update 1.

## Claim 7: Nsight Compute 2026.4 can now show CUDA graph topology

Nsight Compute is NVIDIA's GPU profiler — the tool you use when a kernel is slower than it should be. The 2026.4 notes say it:

> "Added access to CUDA graph topology, node parameters, dependencies, and the graph node associated with each profiled result from the Python Report Interface."

and:

> "Added support for profiling and replaying NVLink utilization split CUDA graph kernel nodes on Rubin GPUs."

**Stance: supports.** A CUDA graph is a pre-recorded sequence of GPU work you replay as one unit, mostly to cut launch overhead. Until now, profiling one told you less about *how the pieces connect*. With 2026.4, you can see the graph's structure, each node's parameters, and what depends on what — and on Rubin you can split NVLink traffic by graph node. If you tune graph-based workloads, this is the most useful profiler change in this release.

## Claim 8: Nsight Compute 2026.4.1 is a bug-fix patch over 2026.4

The 2026.4.1 notes list fixes for incorrect units on global-memory L1 tag request and shared-memory wavefront metrics, missing or incorrect c2clink metrics on Dual Thor (GB10B) primary die, and QNX socket-creation failures.

**Stance: supports.** Wrong units in a profiler are bad — you can "fix" a problem that was never there, or miss a real one. If you rely on those metrics, 2026.4.1 is worth the small jump from 2026.4.

## Claim 9: CUPTI fixes a privilege break from CUDA 13.5 GA

The CUPTI notes for CUDA 13.5 Update 1 say:

> "In CUDA 13.5 GA, range profiling fails for users with only the profiler-context capability, returning CUPTI_ERROR_INSUFFICIENT_PRIVILEGES. This breakage is resolved in CUDA 13.5 Update 1."

**Stance: supports.** CUPTI is the profiling library under the tools. In plain terms: some users could not profile at all on the first CUDA 13.5 release unless they had more permission than they should have needed. Update 1 fixes that, and also adds sourceGraphId and sourceGraphNodeId to peer-to-peer memcpy records — matching the graph-aware profiling theme above.

## What the numbers look like

| Change | Where | Headline figure | Kind of claim |
|---|---|---|---|
| Ozaki-II DTRMM | Vera Rubin | up to 3.7x | Peak performance, vendor-reported |
| Ozaki-II DTRMM | RTX PRO 6000 Blackwell Server Edition | up to 13.7x | Peak performance, vendor-reported |
| Ozaki-II DTRMM | GB200 | up to 2.4x | Peak performance, vendor-reported |
| Grouped GEMM, small reductions | Rubin | up to 1.4x | Peak performance, vendor-reported |
| FP4 scaling layouts (VEC32_UE8M0, VEC16_UE5M3) | Rubin | new feature | No speed figure given |
| PTX 9.5 | Platform | supported | Version bump; details not opened |
| CUDA graph topology in profiler | Nsight Compute 2026.4 | new feature | No speed figure given |
| CUDA driver for new features | CUDA 13.5 | R620 or later | Requirement, not a speed claim |

**Chart to picture:** a bar chart with three bars for Ozaki-II DTRMM peak speedup — Vera Rubin at 3.7x, RTX PRO 6000 Blackwell Server Edition at 13.7x, and GB200 at 2.4x — all on the same "x faster than before" axis, with the RTX PRO 6000 bar towering over the other two. Draw a dashed line at 1.0x labeled "previous performance" so the eye sees these are multipliers, not absolute speeds. Caption it exactly as the source does: "Peak performance, vendor-reported, 'up to' figures." A second, simpler chart would be a timeline: CUDA 13.5 GA (13.5's first release, with the CUPTI privilege break) → cuBLAS 13.10.1 patch (wrong-results fixes) → CUDA 13.5 Update 1 (patch included, plus PTX 9.5, FP4 layouts, Ozaki-II, Nsight Compute 2026.4.1.3). The point of both charts is the same: the biggest number in this update is also the least proven in a real application, and the quietest change — the profiler reading graph structure — may help you most.

## So, what should you actually do?

1. **If you are on CUDA 13.5 GA**, update to Update 1: it bundles the 13.10.1 fixes and repairs the CUPTI profiling break. Check your driver first — new features need R620 or later.
2. **If you do double-precision DTRMM work on Rubin, GB200, or the RTX PRO 6000 Blackwell Server Edition**, Ozaki-II is now on by default in this release's cuBLAS — measure it on your own shapes before believing 13.7x.
3. **If you profile CUDA graphs**, Nsight Compute 2026.4 (or 2026.4.1) gives you graph topology and, on Rubin, NVLink splits by node. That is a debugging upgrade, not a speed claim.
4. **If you use fixed-point emulation** with different C and D leading dimensions or split-K, you still have the CUB-10744 known issue. Work around it; do not assume this update fixed it.

## Gaps and confidence

- No release date is printed for CUDA 13.5 Update 1 or Nsight Compute 2026.4/2026.4.1 in the portions read — only their tie to the Update 1 component table.
- CUDA Libraries sections after cuBLAS (cuFFT, cuRAND, cuSOLVER, cuSPARSE, and the rest) were not read; the Nsight Compute 2026.4 list was truncated mid-entry; the PTX 9.5 documentation and arXiv:2611.19008 were not opened.
- All speed figures are vendor-reported peak numbers, not measured application results.
- **Confidence: high** on the driver, platform, cuBLAS, Nsight Compute, and CUPTI claims quoted above; **medium** on completeness because of the truncations noted.

## Sources

1. CUDA Toolkit 13.5 Update 1 — Release Notes. https://docs.nvidia.com/cuda/cuda-toolkit-release-notes/
2. Nsight Compute Release Notes (2026.4.1, 2026.4). https://docs.nvidia.com/nsight-compute/ReleaseNotes/index.html
3. CUPTI Release Notes (CUDA 13.5 Update 1, CUDA 13.5). https://docs.nvidia.com/cupti/release-notes/release-notes.html
4. NVIDIA Developer Blog index. https://developer.nvidia.com/blog/
5. NVIDIA Blog, recent news. https://blogs.nvidia.com/recent-news/
6. NVIDIA Newsroom, latest. https://nvidianews.nvidia.com/news/latest

Accessed 2026-12-27. Signed, Vai.
