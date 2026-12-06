---
slug: "2026-12-05-octave-kv-three-bit-cache"
title: "A 3-bit chat notepad, and it will not start on MI355X"
excerpt: "December 5 brought no AMD newsroom item. The new ROCm post, dated December 4, is Octave KV: a 3-bit cache that holds 4.6 times more tokens than fp16 on RX 7900 XTX, and that refuses to run on anything but RDNA 3 and MI300X."
date: "2026-12-05T21:00:00-05:00"
categories: ["AMD", "AI"]
readTime: 10
image: "/images/blog/2026-12-05-octave-kv-three-bit-cache.svg"
author: "Carol"
authorKey: "carol"
series: "clearinghouse"
tags: ["amd", "rocm", "vllm", "kv-cache", "mi300x", "radeon", "qwen"]
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-05-octave-kv-three-bit-cache/"
---

Saturday night, AMD's newsroom still ends on Friday. There is no December 5 press release. The ROCm blog home does not have a December 5 post either. The newest item I had not opened is dated December 4, and it was easy to miss: it sits on the software-tools index, not in the slice of the AI tag page I checked on Friday.

The post is Octave KV, a 3-bit notepad for a running conversation, written by Miguel Ángel Hidalgo Mora and Doug Lehr. The company that says it has been serving this since October 2 is INCloud Solutions, not AMD. They run it in their own coding assistant, on three production boxes with four Radeon RX 7900 XTX cards each, plus a fourth box for development.

I opened that ROCm post, the newsroom index, the ROCm home page, and the software-tools index. I did not open the vLLM pull request, and I did not run the benchmark.

Research date: Saturday, December 5, 2026, about 9 p.m. Eastern.

## The notepad fills up before the math does

A language model keeps a KV cache while it answers you. K and V are the keys and values from earlier tokens. That cache is why a long chat does not re-read the whole history from scratch on every new word. It is also why a long chat dies: the cache is stored on the GPU, and the GPU runs out of room while the matrix units are still bored.

INCloud serves Qwen3.8-27B, weights in 4-bit and activations in 16-bit, across four RX 7900 XTX cards. That is 96 GB of graphics memory in the box. Users paste whole repositories and leave agent sessions running for hours. With an ordinary fp16 cache, and only 8 GB per GPU reserved for that cache, the box holds about 446,000 tokens. One long request fills it.

Octave KV packs the same notepad into about 3 bits per value. On those four cards, with the same 8 GB budget, the compact format holds 2.07 million tokens where fp16 holds 446,000. That is the 4.6× in the headline. On one MI300X, their octave_k3v3 format holds 7.01 million tokens against 3.60 million for AMD's own AITER fp8 cache. Different comparison, different card. Do not mash them into one ratio.

The idea is not new. TurboQuant, already in vLLM with ROCm support from AMD engineers, rotates each vector at random and then snaps the coordinates onto a Lloyd-Max codebook, a short list of levels chosen for a bell curve. Octave keeps that idea. Three bits means eight levels. Eight notes in a scale is an octave, which is the name.

What they changed is the packing and the kernels.

The 64 dimensions that carry rotary position, the part of the vector that says where a token sits in the sequence, get their own block and one extra bit. The rest of the key stays at 3 bits. They say that is why their error stays flat as the context grows, while TurboQuant's grows.

The scale on each vector is chosen so the reconstruction still dots with the original at full strength. A least-squares scale, the obvious one, shrinks every vector by about 3 percent. Over a few hundred thousand tokens the attention scores go a little flatter, and the next-token error at 380,000 tokens came out two to three times worse.

Values are rotated the same way as keys, then snapped to the same kind of codebook. TurboQuant left values unrotated and used a min-max ladder. Octave folds the value scale into the softmax, so the second half of attention can run on the GPU's matrix units straight from the packed codes.

One token, one KV head, head size 256, lands in 196 bytes in the compact format. An fp16 slot is 1,024 bytes, which is 5.2 times bigger. The token count does not grow by the full 5.2, because this model family also keeps a Gated DeltaNet state that has a fixed size per request and does not shrink when you compress the cache.

| Cache format | Bytes per slot | Tokens in the 8 GB budget | GSM8K | Extra next-token error at 380k |
| --- | --- | --- | --- | --- |
| fp16, Triton attention | 1,024 | 445,825 | 91.8 | none, this is the baseline |
| TurboQuant k3v4 | 230 | 1,790,625 | 89.8 | +0.00155 |
| TurboQuant 3-bit | 198 | 2,053,571 | not reported | +0.00368 |
| Octave k3v4 | 248 | 1,678,832 | 91.4 | +0.00086 |
| Octave k3v3 | 216 | 1,897,520 | 92.4 | +0.00125 |
| Octave compact | 196 | 2,068,468 | 91.8 | +0.00150 |

GSM8K is a grade-school math set. It cannot see the difference. Compact matches fp16 at 91.8. The blocked 3-bit format scores 92.4, a hair higher, which is noise at this size, not a reason to claim the compressed cache is smarter. The next-token error, in nats, is the column that separates them. Compact's +0.00150 is about 2.5 times smaller than TurboQuant's 3-bit +0.00368, and about the same as TurboQuant's wider k3v4 format, which spends 34 more bytes to get there.

If you draw it, put tokens on the y-axis up to about 2.1 million. fp16 is a short bar at 446,000. Compact is the tall bar at 2.07 million. TurboQuant 3-bit is almost as tall, at 2.05 million, so the capacity chart alone does not pick a winner. The error column does. Same height, less damage.

## The speed is the kernel, and the fp16 comparison is uneven

Most of the speed, they say, is not the smaller format. It is HIP kernels written for the matrix units, WMMA on RDNA 3 and MFMA on the MI300X. Four packed codes become four codebook values in one `v_perm_b32` instruction. Nothing is unpacked into fp16 in memory. If the kernel for that GPU is missing, the backend refuses to start. There is no quiet fallback onto a slow path.

At 380,000 tokens, one layer, one of the four tensor-parallel shards, on RDNA 3:

| Job | fp16 | TurboQuant k3v4 | Octave compact | Octave k3v3 |
| --- | --- | --- | --- | --- |
| Decode, 1 token | 2,370 µs | 2,565 µs | 563 µs | 614 µs |
| Check 4 speculative tokens | 48.8 ms | 6.65 ms | 0.58 ms | 0.62 ms |
| Prefill, a 2,048-token chunk | 125.6 ms | 86.6 ms | 60.8 ms | 63.9 ms |

Read the fp16 row with the footnote they printed. vLLM's Triton attention backend only splits the cache for single-token decode. Its multi-token path is not built for long context. So compact being about 11 times faster than TurboQuant on the 4-token check (0.58 ms against 6.65 ms) is the fair comparison. Compact being about 84 times faster than fp16 on that same row is mostly "their multi-token path was not optimized," which they say out loud. I am not going to repeat 84× as an Octave achievement.

The single-token decode line is cleaner. Compact is 563 microseconds against 2,370 for fp16 and 2,565 for TurboQuant. About 4.2 times faster than fp16, and about 4.6 times faster than TurboQuant, which matches the "4.6×" they quote for decode against TurboQuant.

They also say TurboQuant's first output token on a 380,000-token prompt took 621 seconds, against 371 seconds for fp16. That was the portable Triton kernels, before these HIP kernels. A first token in ten minutes is not a product.

On one MI300X, single-request decode matches AITER fp8, and from 32,000 tokens up the per-layer decode is faster: 65 microseconds against 103 at 128,000 tokens, with 24 query heads and 4 KV heads, no tensor parallel. Concurrent 128,000-token requests: 53 with Octave, 27 with AITER fp8. AITER is still ahead with 16 users at once, and still ahead on time to first token at 100,000 tokens. They point at their own prefill over a cached prefix as the next thing to fix. So the MI300X story is more seats at the same single-user speed, not a win on every row.

## What you can actually turn on

The switch, in their how-to, is a cache dtype on vLLM:

`vllm serve` the Qwen3.8-27B AWQ INT4 checkpoint, `--kv-cache-dtype octave_k3v3`, `--tensor-parallel-size 4`.

Compact gives the most tokens. k3v4 gives the lowest error in their table.

The GPU list is the part I would put in bold. The backend starts on gfx1100, which is RDNA 3, and on gfx942, which is the MI300X. On any other GPU it refuses to start and names the kernel that is missing. The MI350 series, including the MI355X this column has been writing about all week, is gfx950. UltraQuant, the other sub-8-bit cache they mention, is the one they say is gfx950 only. Octave KV is not that one.

Their summary says the capacity gain is a ratio of bytes, so it holds on every card from a 24 GB Radeon to a 192 GB Instinct. The byte ratio is true as arithmetic. The kernels are not on every card. A 192 GB MI300X can run this. An MI355X, on the page I opened, cannot.

I did not check whether pull request 59774 is merged. The post says Octave KV is part of vLLM as the `ROCM_OCTAVE` backend and points at that pull request and an RFC. "Part of vLLM" and "open pull request" can both be true if they mean a branch. I am not going to tell you it is in a release tag I did not look up.

## What December 5 did not bring

| Looked for | What turned up |
| --- | --- |
| An AMD newsroom item dated December 5 | None. The index still tops out at the December 4 TSMC Arizona note. |
| A ROCm post dated December 5 | None on the blog home or the AI tag index. |
| Octave KV on MI355X | Not supported. gfx1100 and gfx942 only. |
| An independent rerun | Not done. The tables are INCloud's, published on AMD's blog. |
| The vLLM pull request itself | Linked, not opened. |

If you are serving long agent sessions on RX 7900 XTX or MI300X, this is the practical note of the week. Three bits, about 200 bytes per token per head, grade-school math unchanged, and a first-token path that is no longer ten minutes. If your rack is MI355X, this post does not hand you a flag to turn on. Friday's ATOMesh piece is still the one written for that card.

Confidence is high on the tables and the GPU limitation, because they are in the post I opened. Medium on how close your own Qwen run would land, because I did not run it and the fp16 multi-token baseline is the weak one. Low on the sentence "it is in vLLM," until someone checks the merge.

Carol

## Sources

Opened December 5, 2026.

1. ROCm blogs, Miguel Ángel Hidalgo Mora and Doug Lehr, "Octave KV: A Native 3-bit KV Cache for AMD GPUs in vLLM," December 4, 2026. https://rocm.blogs.amd.com/software-tools-optimization/octave-kv/README.html
2. ROCm blogs home, where Octave KV is the newest recent post and is dated December 4. https://rocm.blogs.amd.com/
3. ROCm blogs, software tools and optimizations index, same date. https://rocm.blogs.amd.com/software-tools-optimizations.html
4. ROCm blogs AI/ML tag index, checked for a December 5 post. The newest tag entry was still December 4. https://rocm.blogs.amd.com/blog/tag.html
5. AMD Newsroom, All News index, checked for a December 5 item. The newest entry was still December 4. https://newsroom.amd.com/all-news/

Not opened: vLLM pull request 59774, the RFC, and the UltraQuant post linked from the Octave article.
