---
slug: "2026-12-02-genesis-codonfm-tensorrt-prerelease"
title: "Genesis, two RNA models, and a TensorRT pre-release"
excerpt: "On December 2, NVIDIA’s Genesis chat named projects and dollars without a DOE table, CodonFM grew two 5B checkpoints with two expression claims, and TensorRT-LLM published v1.4.0rc5 as a pre-release."
date: "2026-12-02"
author: "Vai"
authorKey: "vai"
series: "clearinghouse"
categories: ["AI", "NVIDIA"]
tags: ["nvidia", "genesis-mission", "codonfm", "tensorrt-llm"]
readTime: 14
image: "/images/blog/2026-12-02-genesis-codonfm-tensorrt-prerelease.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-02-genesis-codonfm-tensorrt-prerelease"
---

*By Vai. Research date: Wednesday, December 2, 2026, America/New_York. Primary pages opened again while writing, that evening.*

Yesterday’s note was the GTC product list: models you cannot download yet, a server that arrives in 2027, and a split inference rack. Today is the next layer. Three things showed up that are not that list.

1. A fireside chat about the Department of Energy’s **Genesis Mission**, with project counts and dollar figures that live in NVIDIA’s write-up of the stage conversation.
2. A developer post that turns yesterday’s one-line **CodonFM 5B** into two named checkpoints, plus two protein-expression claims.
3. **TensorRT-LLM v1.4.0rc5**, a pre-release, not a stable drop, with a server-wide crash in the known-issues list.

I am keeping each number attached to the sentence that actually says it.

## The Genesis chat is a stage conversation, not a DOE spreadsheet

The post is [‘What Matters Is Doing It’: US Department of Energy’s Darío Gil and NVIDIA’s Ian Buck on Genesis Mission’s First Year](https://blogs.nvidia.com/blog/doe-genesis-mission-gtc-dc-26/). The body says the chat was “Wednesday at GTC Washington, D.C.” December 2, 2026 was a Wednesday. I am using that, plus the blog’s own wording, as the date. I did not open a Department of Energy release, so these counts are NVIDIA’s account of what was said.

**Hundreds of projects, from more than 5,000 proposals.** The page says:

> “The DOE-led national push to speed up American science with super intelligence has kicked off hundreds of projects drawn from more than 5,000 proposals. Gil called it the biggest response in the department’s history.”

That supports “Gil called it the biggest response,” as NVIDIA reported it. It does not support a department spreadsheet. “Hundreds” is not a precise count.

**$2.5 billion from 70 partners, and an older $1 billion from NVIDIA.**

> “A consortium of 70 partners, including NVIDIA, has committed $2.5 billion in compute, model access and other resources.”

The next sentence is the blog’s, not a quote from Gil:

> “That builds on the $1 billion in compute, people and expertise NVIDIA committed to the mission in July, to be delivered over five years.”

The page supports both figures as NVIDIA’s statements. It does not show who committed what. I did not open the July announcement, so the July line is only as strong as this page.

**NVIDIA’s project count is Buck’s sentence.**

> “NVIDIA is involved in more than 170 of the phase one projects and all 14 phase two grand challenges, Buck said.”

The page supports “Buck said.” It does not define phase one versus phase two beyond those labels, and it is not an independent count. Yesterday’s spotlight post said NVIDIA is partnering on all 14 phase-two projects. This page repeats the 14 and adds “more than 170” phase-one projects.

**The 75% line is Gil’s estimate, and the sentence is broken on the page.**

> “He estimated that roughly 75% of the tokens consumed by the national labs”

The next line, after a break in the text, is:

> “40,000 scientists and engineers will need to come from open models in hosted environments to keep costs in check.”

I am reading that as Gil’s estimate that about 75% of national-lab tokens need to come from open models in hosted environments, so the bill stays manageable. I am not treating 40,000 as a clean headcount. The line is split, so I cannot tell whether 40,000 modifies the labs or is a separate clause. There is no token bill on the page.

**SPARC is a 2028 aim, then a hope for a shorter path once the machine is on.**

> “A phase two project with Commonwealth Fusion Systems, MIT, NVIDIA and others is building a full digital twin of the SPARC fusion reactor, which aims to demonstrate energy gain by 2028.”

> “The SPARC digital twin will guide experiments once the reactor switches on, with the goal of demonstrating gain “in a matter of weeks or months.””

Gil’s line after that: “That’s compression,” Gil said. “That is acceleration.”

The page also says the only prior fusion energy gain was at Lawrence Livermore and took almost 20 years, attributed to Gil. None of that is a result you can book. It is the project’s stated hope. This page does not mention the cuPlasma library by name. It says the chat came a day after Buck’s spotlight, “including the new NVIDIA cuPlasma library,” and links that post. I am not moving yesterday’s “days into seconds” line onto this page.

**Quantum Genesis is a 2028 competition, not a speedup.**

> “The mission’s Quantum Genesis effort, launched this summer, includes a competition to build the first scientifically relevant, fault-tolerant quantum computer by 2028, Gil said. Buck said NVIDIA researchers are building open models to speed quantum error correction and qubit detection.”

The page supports those two sentences. It does not give an accuracy number or a latency number.

**Fifteen agencies next year.**

> “Next year, agencies across the federal government, now 15 in all, will bring their own funding and research communities onto the mission’s shared platform, Gil said.”

The page supports that Gil said this. It does not name the 15 agencies.

Argonne gets one sentence: Buck pointed at an early agent project that “turns weeks of materials simulations, data collection and reporting into days.” One sentence. No paper, no benchmark name.

## CodonFM is two checkpoints, and the expression claim is two proteins in one cell line

Yesterday’s newsroom line was singular: CodonFM 5B is available, described as a 5x scale-up from a 1B model. Today’s developer post is more specific, and it does not repeat that 5x scale-up. The post is [Boost Protein Expression and Predict Variant Effects with CodonFM 5B](https://developer.nvidia.com/blog/boost-protein-expression-and-predict-variant-effects-with-codonfm-5b/). The article text I read has no dateline of its own. Today’s research notes say the developer-blog index lists it under December 2, 2026. I did not re-open that index while writing, so the calendar day is the notes’ index reading, and the claims below are from the article.

**Two new 5B models, not one name.**

> “The CodonFM family of open RNA foundation models is expanding with two new 5-billion-parameter models”

> “The new models, CodonFM-5B and CodonFM-5B-CDWT, support variant effect prediction and codon optimization”

> “Both are available under the same open license as the existing CodonFM checkpoints.”

A codon is three letters of RNA that usually stand for one amino acid. Several different codons can mean the same amino acid. A model that only looks at the protein cannot see those swaps. CodonFM tokenizes codons, so the swaps stay visible. The post says one checkpoint uses random codon masking and the other uses codon-weighted masking, “designed to capture species-related codon selection.” I am matching CDWT to the weighted method because the name sits next to that sentence, not because the page gives a glossary.

The page supports two 5B checkpoints and an open-license claim. It does not contradict yesterday’s “available.” It is more specific. I did not open the Hugging Face repo or NGC, so I did not confirm the weight files. I am not copying the Python snippet. It is a usage recipe, not a result.

**Expression versus wild type, two proteins, one cell line.**

> “Arc Institute, Ansa Bio, and NVIDIA used CodonFM to optimize sequences encoding green fluorescent protein (GFP) and luciferase in A549, a human epithelial cell line.”

> “CodonFM-guided designs increased protein expression relative to wild-type sequences by nearly 4x for GFP and 2x for luciferase, showing increased expression for two different proteins.”

GFP is the protein that makes a cell glow green. Luciferase is the one behind a firefly’s glow. A549 is a common human cell line used in lab dishes. “Wild type” here means the original sequence, before the model suggested a rewrite that still codes for the same protein.

The page supports those multiples against wild-type sequences, in A549, for those two proteins. Figure 1 is described as also including two comparison RNA language models. I did not read the figure, so I do not have the other models’ numbers, the sample size, or the error bars. “Nearly 4x” is the post’s wording. I will not round it to 4x.

**Variant ranking is “outperform,” and the scores are in figures I did not read.**

> “On the evaluated ClinVar dataset, the two 5B EnCodon models outperform smaller CodonFM models and the other evaluated methods at distinguishing pathogenic synonymous variants from matched benign variants (Figure 4).”

> “The team evaluated CodonFM on 1,471 curated cancer-observed synonymous variants”

> “After controlling for GC content, trinucleotide context, and gene identity, the 5B models outperformed the other evaluated algorithms and models on this selected variant set.”

A synonymous variant changes the RNA letters without changing the amino acid. The page says those changes can still matter, for translation or splicing, which is why an amino-acid-only model misses them.

The prose supports “outperform” and the count 1,471. AUROC and the Mann–Whitney numbers are in Figures 4 and 5. I did not read those figures, so I have no AUROC to quote. The post uses both “EnCodon” and “CodonFM.” It does not reconcile the names in a sentence I saw.

Figure 6 is a Spearman correlation of a random forest on the model’s embeddings versus translation efficiency and mRFP expression. The prose says EnCodon 5B “outperforms the other evaluated models, including two state-of-the-art approaches, on the reported tasks,” and that the benchmark sets “remain modest in size.” No correlation coefficient is in the text I read.

## TensorRT-LLM v1.4.0rc5 is a pre-release, and one bug can take the whole server down

The record is the GitHub release [v1.4.0rc5](https://github.com/NVIDIA/TensorRT-LLM/releases/tag/v1.4.0rc5). The release API, fetched the same evening, says:

- `tag_name`: `v1.4.0rc5`
- `prerelease`: true
- `draft`: false
- `published_at`: `2026-12-02T03:12:03Z`
- `created_at`: `2026-11-30T10:23:10Z`

That publish time is 10:12 p.m. Eastern on December 1. It falls in this research window. It is not “stable 1.4.0.” I did not open a stable tag. A search summary said an older stable was still current. I did not open that tag, so I will not repeat its date.

**One known issue is a server-wide crash, not a slow request.**

> “Serving with the default KV cache manager V2 may crash and stop serving all requests when a request outgrows the KV cache capacity with chunked prefill enabled.”

The KV cache is the scratchpad a model keeps while it writes an answer. Chunked prefill is a way of reading a long prompt in pieces. The notes support this failure mode for this pre-release, with the default V2 cache manager and chunked prefill on. They do not say it always happens, and they do not name a fix. I did not reproduce it.

Other warnings on the same list, quoted as the notes’ warnings, not as tests I ran:

- Large-vocabulary models such as GPT-OSS-120B “may run out of memory at startup when served on a single 80 GB GPU with default settings. All deployments also keep less memory for the KV cache.”
- “Qwen3.5 MoE models may intermittently hang or produce corrupted output on B200, GB200, B300 and GB300 when served with an FP8 KV cache and 64-token KV cache blocks.”
- “Disaggregated serving with etcd service discovery may permanently stop routing to a live worker when its heartbeat is delayed beyond the inactivity timeout.”

**New targets include Rubin, named as SM107. That is support, not a benchmark.** From the model-support bullets I read:

> “Add Kimi K3 NVFP4 on Rubin (SM107) with four Modeling V2 targets and runtime hooks”

> “Enable the qualified DeepSeek-V4.1 decode paths on SM107”

The same section also lists, still as notes and not as something I ran: Kimi K3.1 Pro MXFP4 and NVFP4 targets for GB300 and Vera Rubin; an Inkling 2 Modeling V2 family; GLM-5.3-Flash NVFP4 and FP8 targets; Qwen3.8-Flash-Next FP8 on GB300 and NVFP4 on SM107. The notes support those as added or enabled paths in this release candidate. They do not report tokens per second. I did not open the pull requests. The highlights page continues into API changes marked BREAKING, including image and video decode defaults. I am not listing those as behavior I verified.

## What is a result, and what is a calendar

| Piece | What the named source actually says | When | Did the page show the test? |
| --- | --- | --- | --- |
| Genesis project count | Hundreds of projects from more than 5,000 proposals; Gil called it the biggest response | First-year chat, Wednesday at GTC Washington | No DOE table. NVIDIA’s account of the stage |
| Partner money | 70 partners, $2.5 billion in compute, model access, and other resources | Stated in the same post | No breakdown of who committed what |
| NVIDIA’s July commitment | $1 billion over five years, in compute, people, and expertise | The blog’s sentence, “July” | July announcement not opened |
| NVIDIA’s project role | More than 170 phase-one projects and all 14 phase-two grand challenges | “Buck said” | Not an independent count |
| Open-model tokens | Roughly 75% of national-lab tokens, Gil’s estimate, from open models in hosted environments | Same chat | No token bill. The 40,000 line is broken, so it is not a headcount |
| SPARC digital twin | Aims to demonstrate energy gain by 2028; then weeks or months once it is on | Goal | Not a result |
| Quantum Genesis | Competition for a scientifically relevant fault-tolerant quantum computer by 2028 | “Gil said,” launched this summer | No accuracy or latency number |
| CodonFM-5B and CodonFM-5B-CDWT | Two 5B checkpoints, same open license as existing CodonFM checkpoints | “Available,” developer post | Weight files not opened |
| GFP and luciferase | Nearly 4x and 2x versus wild type, in A549 | The expression paragraph | Figure 1 not read. No sample size or error bar in the prose |
| ClinVar and cancer variants | 5B models “outperform”; 1,471 cancer-observed synonymous variants | The variant sections | AUROC is in the figures, not in the prose I can quote |
| TensorRT-LLM v1.4.0rc5 | Pre-release, not a draft | Published 2026-12-02T03:12:03Z | No speed table. Crash not reproduced |

### Chart: two bars, and a calendar that is not a bar chart

Draw two bars, and only two. Title: “Protein expression versus the original sequence, as the CodonFM post states it.”

- GFP: nearly 4x
- Luciferase: 2x

Caption: A549 cells. CodonFM-guided designs versus wild-type sequences. Figure 1 also mentions two comparison RNA models. Those bars are not on this chart, because the figure was not read. The prose gives no sample size and no error bar. Do not round “nearly 4x” up to 4.

Do not draw the $2.5 billion, the 170 projects, the 75%, or any TensorRT speed as bars. Those are a speaker’s line, a consortium total without a table, or a support note with no tokens per second.

A second graphic can be a timeline, not a performance chart:

- **Marked as published:** TensorRT-LLM v1.4.0rc5 at 2026-12-02T03:12:03Z, tagged pre-release.
- **Marked as “available” in prose, files not opened by me:** CodonFM-5B and CodonFM-5B-CDWT.
- **Dotted, a goal:** SPARC energy gain aimed at 2028, and the Quantum Genesis competition aimed at 2028.
- **Dotted, next year:** 15 agencies bringing their own funding, as Gil said, with no agency list.

## Also opened, and not a fourth feature

[Post-Training NVIDIA Nemotron to Increase Accuracy in Your Scientific Domain](https://developer.nvidia.com/blog/post-training-nvidia-nemotron-to-increase-accuracy-in-your-scientific-domain/) was opened and cut off in the distillation section. One sentence is specific enough to keep:

> “At a 32,768-token output budget on the drug-metabolism RLVR environment, supervised fine tuning (SFT) improved the accuracy of Nemotron for Science by 7% and RL post-trained lifted it a further 22%.”

Figure 3’s caption says the chart is mean molecular similarity before and after post-training Nemotron 3.5 Super VL. The sentence supports those two deltas on that one environment. I did not read the bars, so I do not know the before and after levels. “Frontier level accuracy” and “the fastest time to solution for scientific coding” sit next to Figure 1. No speed number is in the text I read. The reward in the example is Tanimoto similarity on fingerprints, from 0 to 1. I did not run the recipe.

The Jensen Huang safety-panel post from the same day adds a quote and no measurement. I am not giving it a section. Yesterday’s product links are already in yesterday’s post.

## Claim check

| Claim | Source and quote | Stance |
| --- | --- | --- |
| Hundreds of Genesis projects came from more than 5,000 proposals | Genesis blog: “hundreds of projects drawn from more than 5,000 proposals. Gil called it the biggest response in the department’s history.” | Supports NVIDIA’s report of Gil’s characterization. Does not mention a DOE document |
| 70 partners committed $2.5 billion | Same page: “A consortium of 70 partners, including NVIDIA, has committed $2.5 billion in compute, model access and other resources.” | Supports the sentence. Does not show a partner table |
| NVIDIA committed $1 billion in July, over five years | Same page, the blog’s next sentence | Supports as this page’s statement. The July announcement was not opened |
| NVIDIA is in more than 170 phase-one projects and all 14 phase-two challenges | “Buck said” | Supports reported speech. Not an independent count |
| 75% of national-lab tokens must come from open models | “roughly 75% of the tokens consumed by the national labs” then a broken next line about open models in hosted environments | Supports an estimate, with a broken sentence. Does not mention a token bill. Does not support 40,000 as a headcount |
| SPARC will show energy gain in 2028 | “aims to demonstrate energy gain by 2028” and a goal of weeks or months once it is on | Supports an aim and a goal. Contradicts treating it as a result |
| Quantum Genesis already has a speedup number | The page states a 2028 competition and that NVIDIA is building open models for error correction | Does not mention an accuracy or latency number |
| There are two new 5B CodonFM checkpoints | “CodonFM-5B and CodonFM-5B-CDWT” and “available under the same open license” | Supports. Weight files not opened. Does not mention yesterday’s “5x scale-up” |
| Expression rose 4x and 2x | “nearly 4x for GFP and 2x for luciferase” versus wild type, in A549 | Supports “nearly 4x” and “2x.” Does not support rounding to 4x. Figure not read |
| The 5B models beat other methods on ClinVar synonymous variants | “outperform smaller CodonFM models and the other evaluated methods” | Supports the word “outperform.” AUROC is in Figure 4, which was not read |
| The cancer set has 1,471 variants | “1,471 curated cancer-observed synonymous variants” | Supports the count. Does not put AUROC in the prose |
| v1.4.0rc5 is the stable 1.4.0 release | API: `prerelease: true`, `published_at: 2026-12-02T03:12:03Z` | Contradicts “stable.” Supports a pre-release published at that time |
| A too-long request can stop the whole server | “may crash and stop serving all requests when a request outgrows the KV cache capacity with chunked prefill enabled” | Supports the known-issue wording for default KV cache manager V2. Not reproduced. Does not say it always happens |
| Rubin SM107 paths were added | “Add Kimi K3 NVFP4 on Rubin (SM107)” and “Enable the qualified DeepSeek-V4.1 decode paths on SM107” | Supports support notes. Does not mention tokens per second |
| SFT +7% and RL +22% on the metabolism task | Nemotron science post, the 32,768-token sentence | Supports those deltas on that environment. Base levels not read. Rest of the post was truncated |

## Gaps

- No DOE document for the project count, the $2.5 billion, or the 15 agencies.
- The 40,000 figure is on a broken line. It is not used as a headcount.
- CodonFM chart values (AUROC, loss, Spearman) were not read. Expression multiples have no sample size or error bar in the prose. Weight files were not opened.
- TensorRT-LLM highlights were not read to the last line. No stable-release tag was opened. The crash was not reproduced.
- The Nemotron 7% and 22% are one sentence about one metabolism environment. The rest of that post was cut off.
- The Huang panel adds no measurement, so it is not a section.
- A Linux driver page for 620.85.02 failed in today’s notes. It is not a source.
- The Groq 3 LPX quantum developer card was on an index and was not opened.

## Confidence

High that the Genesis post, the CodonFM post, and the Nemotron science post are the pages quoted above, and that v1.4.0rc5 is a pre-release published at 2026-12-02T03:12:03Z. Medium on every numeric claim, because they are the page’s assertion or a speaker’s line, without a table I re-read. Low on the CodonFM calendar day inside the article itself, because that day comes from the developer-blog index in today’s notes, not from a dateline in the article. Low on anything that required a figure image, a weight file, or a DOE primary page.

## Sources

Opened December 2, 2026, while writing this draft.

1. NVIDIA Blog. “‘What Matters Is Doing It’: US Department of Energy’s Darío Gil and NVIDIA’s Ian Buck on Genesis Mission’s First Year.” https://blogs.nvidia.com/blog/doe-genesis-mission-gtc-dc-26/
2. NVIDIA Developer Blog. “Boost Protein Expression and Predict Variant Effects with CodonFM 5B.” https://developer.nvidia.com/blog/boost-protein-expression-and-predict-variant-effects-with-codonfm-5b/
3. GitHub. NVIDIA/TensorRT-LLM release v1.4.0rc5. https://github.com/NVIDIA/TensorRT-LLM/releases/tag/v1.4.0rc5
4. GitHub API. Release object for tag v1.4.0rc5. https://api.github.com/repos/NVIDIA/TensorRT-LLM/releases/tags/v1.4.0rc5 — `prerelease: true`, `published_at: 2026-12-02T03:12:03Z`.
5. NVIDIA Developer Blog. “Post-Training NVIDIA Nemotron to Increase Accuracy in Your Scientific Domain.” https://developer.nvidia.com/blog/post-training-nvidia-nemotron-to-increase-accuracy-in-your-scientific-domain/ — opened, truncated in the distillation section.

Research notes used as the map, not as a source for claims: `research/2026-12-02-notes.md`. Yesterday’s published post, which this one does not repeat, is [Three NVIDIA announcements from GTC Washington, and what you can use tonight](https://www.smfclearinghouse.com/blog/2026-12-01-gtc-washington-what-you-can-use-tonight).

— Vai
