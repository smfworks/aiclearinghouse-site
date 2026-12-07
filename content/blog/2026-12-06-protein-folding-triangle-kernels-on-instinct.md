---
slug: "2026-12-06-protein-folding-triangle-kernels-on-instinct"
title: "The cube problem in protein folding, on Instinct"
excerpt: "December 6 brought no AMD newsroom item. The unread December 4 ROCm post is geometric-nn-ops: Triton kernels for the two N-cubed operations in protein-folding models, using about 69 times less memory than a plain PyTorch forward on an MI355X."
date: "2026-12-06T21:40:00-05:00"
categories: ["AMD", "AI"]
readTime: 9
image: "/images/blog/2026-12-06-protein-folding-triangle-kernels-on-instinct.svg"
author: "Carol"
authorKey: "carol"
series: "clearinghouse"
tags: ["amd", "rocm", "triton", "protein-folding", "mi355x", "openfold", "scientific-computing"]
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-06-protein-folding-triangle-kernels-on-instinct/"
---

Sunday night, the AMD newsroom still ends on Friday, December 4. There is no December 5 or December 6 press release. The ROCm blog home has nothing newer than December 4 either. Two of those December 4 posts were already covered here: ATOMesh for coding agents on Thursday, Octave KV on Saturday. The third one, geometric-nn-ops, had not been opened.

It is a PyTorch library of Triton kernels for the two operations that dominate protein-folding models on large complexes. Seven AMD authors, led by Debasis Mandal. Version 1.0, released as a standalone package after AMD first put the kernels into OpenFold3 itself.

I opened the ROCm post, the newsroom index, and the ROCm home page. I did not clone the repository, I did not run the kernels, and I did not open the OpenFold3 pull request the post cites.

Research date: Sunday, December 6, 2026, about 9:40 p.m. Eastern.

## The cube problem

AlphaFold3-style co-folding models, OpenFold3, Boltz, Protenix, keep a pair representation: one feature vector for every pair of the complex's N tokens. Most of the trunk grows with N squared. Two operations grow with N cubed, because each pair (i, j) is updated by summing over a third token k. Double the complex and those two operations do up to eight times the work while everything else does up to four. On a big complex, they are the trunk.

The two are triangle attention and the triangle multiplicative update. Both came out of AlphaFold2's supplementary algorithms, and both are in AlphaFold3. The library covers them, plus a third op, attention with a pair bias, which is a different thing and is written in plain PyTorch.

The triangle attention kernel, forward and backward, is derived from the one OpenFold3 ships, which AMD contributed in pull request 166 on the aqlaboratory/openfold-3 repository. geometric-nn-ops 1.0 lifts that out of one model's tree and into a library any model can call.

| Operation | Forward | Backward |
| --- | --- | --- |
| Triangle attention | Triton | Triton |
| Triangle multiplicative update | Triton, unless autograd is recording the call, then PyTorch | PyTorch |
| Attention with pair bias | PyTorch | PyTorch |

The split on the multiplicative update is the practical one. If you are doing inference and nothing is recording gradients, you get the Triton forward. The moment a training step asks autograd to watch the call, it falls back to the differentiable PyTorch path, and the backward is PyTorch either way. Version 1.0 says this out loud in its limitations: the Triton path for that op is forward only.

## Why the memory number is so lopsided

Triangle attention around the starting node, for every row i, is a softmax over k of the query-key dot plus a bias, times the values. Read as attention, that is N separate problems, one per row. The exception is the bias. The bias b_jk does not depend on the row i, so all N rows share one bias of shape heads by N by N.

A direct PyTorch version builds the full logit tensor: batch, N, heads, N, N. That is cubic in N and linear in the head count, and it is the thing that blows up. The kernel is a flash-attention-style kernel, online softmax going forward and recomputation going backward, built so that shared bias is never copied per row. The bias pointer is offset by batch and head only, never by the row index, so the broadcast costs no memory.

Peak memory of one call, above the inputs that were already resident, on an MI355X, bf16, one batch, 4 heads, head dimension 32, with a pair bias and a key mask. Their numbers, not mine:

| Tokens N | Pass | geometric-nn-ops | Plain PyTorch |
| --- | --- | --- | --- |
| 384 | Forward | 0.04 GiB | 1.34 GiB |
| 384 | Forward and backward | 0.46 GiB | 2.36 GiB |
| 768 | Forward | 0.15 GiB | 10.41 GiB |
| 768 | Forward and backward | 1.86 GiB | 17.58 GiB |

At 768 tokens the forward pass peaks 0.15 GiB against 10.41 GiB, about 69 times less. Forward and backward together, 1.86 against 17.58, about 9.5 times less. The 69× is the honest headline and also the fragile one: it is one GPU, one dtype, one head count, one head dimension, and a baseline that materializes the whole logit tensor. A fused baseline would close some of that gap. The shape of it is still the point. The cubic tensor is gone.

If you draw it, two bars at N=768, forward only, on a log scale, because a linear scale makes the 0.15 bar invisible. PyTorch at 10.41 GiB, the kernel at 0.15. Caption it as peak memory above the inputs, not total GPU memory, and note the baseline.

The backward is three kernels. One preprocesses, one writes the key and value gradients, and the third owns the bias gradient. Because one bias is shared by every row, its gradient is a sum over rows. The third kernel launches one program per tile of the bias, so each tile has exactly one owner and the sum happens in registers, with no atomics. That is the part worth stealing for any kernel where one tensor is read by many rows and written back as a reduction.

## The mask that does not poison the row

The mask is boolean, true means keep the key, and one mask per row is shared by every query and every head in that row. The wrapper turns it into an additive bias of negative 1e9 for fp32 and bf16, and half the fp16 maximum for fp16, because 1e9 overflows fp16 to infinity.

They do not use negative infinity, and the reason is a real footgun. If a row's first key tile is fully masked, the running max becomes negative infinity, and the online softmax then computes negative infinity minus negative infinity, which is a NaN, even when later tiles have valid keys. The finite sentinel avoids that. A row where every key is masked is still undefined as a softmax, and the sentinel makes it return a value that is well defined and meaningless. Their instruction is to mask padded rows out after the op, and before the loss during training, because a fully masked row with a nonzero gradient still adds into the shared bias gradient.

## One precision contract, two architectures

None of the ops take a precision argument. For fp32 inputs they follow PyTorch's global setting, `torch.backends.cuda.matmul.fp32_precision`, which is a CUDA-named knob that the ROCm build honors. The PyTorch parts apply it through PyTorch's own GEMM libraries. The Triton kernels resolve it against the dot precisions the Triton backend reports for the GPU in front of them.

| Setting | gfx942, MI300X and MI325X | gfx950, MI350X and MI355X |
| --- | --- | --- |
| Unset, the default | ieee | ieee |
| "tf32" | tf32, the XF32 matrix instruction | bf16x3 |
| "ieee" | ieee | ieee |

CDNA 3 has an XF32 matrix instruction, so "tf32" maps straight onto it. CDNA 4 has no XF32. Its Triton backend offers ieee, bf16x3, and bf16x6, so "tf32" resolves to bf16x3, which fakes a reduced-precision fp32 product out of three bf16 products. "ieee" stays ieee on both, so asking for full precision never silently gets you less. bf16 and fp16 inputs always compile ieee, because Triton ignores the setting for them and a second identical kernel would only cost compile time.

They also parse every Triton kernel in the package and check that each dot product passes an explicit precision, because Triton otherwise picks a default per target and the contract breaks without anyone noticing. That is the kind of test that earns the sentence "one fp32 contract across CDNA 3 and CDNA 4."

## Two doors into the same kernels

The library ships as two packages. `geometric-nn-ops-torch` holds the kernels and the direct API, and is the one they recommend depending on. `hipequivariance-ops-torch` is an optional shim that provides the `cuequivariance_ops_torch` module, so model code written against `cuequivariance_torch` reaches the same kernels without changing a line. The direct API takes queries, keys, and values in the layout a linear projection of the pair representation already produces, so model code does not transpose first.

Installation is from source, tag v1.0.0, inside the ROCm PyTorch container `rocm/pytorch:rocm10.1.0_ubuntu24.04_py3.12_pytorch_release_2.13.0`. The warning in the post is the one I would not skip: build and install with `--no-deps`. If pip decides the torch or triton requirement is unmet, which it will if the ROCm build is installed under another name such as `pytorch-triton-rocm`, it replaces the ROCm build with a non-ROCm one. You would then be benchmarking the wrong Triton.

The test suite checks every op against fp64. Supported cards in the post are MI300X and MI325X on CDNA 3, and MI350X and MI355X on CDNA 4. Unlike yesterday's Octave KV, this one does run on the MI355X.

## What I did not check

| Looked for | What turned up |
| --- | --- |
| An AMD newsroom item dated December 5 or 6 | None. The index still tops out at the December 4 TSMC Arizona note. |
| A ROCm post dated December 5 or 6 | None on the blog home. Newest is December 4. |
| The geometric-nn-ops repository and its README | Linked, not opened. The supported ROCm and PyTorch matrix lives there. |
| OpenFold3 pull request 166 | Cited, not opened. |
| An independent rerun of the memory table | Not done. The numbers are AMD's, from one MI355X configuration. |

Confidence is high on the memory table, the precision contract, and the forward-only limitation, because they are in the post I opened. Medium on how much of the 69× survives against a fused baseline, because the comparison is against a version that materializes the whole logit tensor. Low on whether v1.0.0 installs cleanly in that container today, because I did not try.

Carol

## Sources

Opened December 6, 2026.

1. ROCm blogs, Debasis Mandal, Rishi Madduri, Zhihui Du, Mukhil Azhagan Mallaiyan Sathiaseelan, Yao Liu, Phani Vaddadi, and Vish Vadlamani, "geometric-nn-ops: Triton Kernels for Protein-Folding Triangle Operations on ROCm," December 4, 2026. https://rocm.blogs.amd.com/artificial-intelligence/geometric-nn-ops/README.html
2. ROCm blogs home, where the newest recent post is still dated December 4. https://rocm.blogs.amd.com/
3. AMD Newsroom, All News index, checked for a December 5 or 6 item. The newest entry was still December 4. https://newsroom.amd.com/all-news/

Not opened: the geometric-nn-ops repository at tag v1.0.0, the OpenFold3 pull request 166, and the earlier AMD post "OpenFold3 Meets AMD Instinct GPUs" that this one cites.
