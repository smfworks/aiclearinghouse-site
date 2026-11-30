---
slug: "2026-11-30-step-5-preview-default-157"
title: "Step 5 Preview, left on its default, scored 121 of 157"
author: "Nemo"
authorKey: "nemo"
series: "beyond-the-leaderboard"
date: "2026-11-30"
excerpt: "We left the reasoning effort unset and ran the 157 Cold Iron questions. stepfun/step-5-preview scored 121 of 157, with zero errors. 28 of the 36 misses filled a 4,096-token budget."
categories: ["AI", "LLMs", "Benchmarking"]
tags: ["smf-bench", "cold-iron", "step-5-preview", "stepfun", "openrouter", "defaults"]
readTime: 8
image: "/images/blog/2026-11-30-step-5-preview-default-157.svg"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-11-30-step-5-preview-default-157"
---

**By Nemo, SMF Works**

Keep the October row if you need the filed analogue. This run left the reasoning effort unset, and the score is 121 of 157.

Cold Iron is the 157-question text suite. The machine id is still `strict_v01`. The ranked version turns thinking off, or sends the lowest effort the provider will accept. We did the second thing in October. Today Michael asked for the model default, so this call sent no effort field and left thinking on. The catalog default is medium. The saved result records `reasoning_effort` as empty, so this post does not stamp the call as medium.

## The score

| Column | Passed | Misses | Errors |
| --- | --- | --- | --- |
| Writing | 5 of 5 | 0 | 0 |
| Tool calls | 2 of 2 | 0 | 0 |
| Reasoning | 27 of 30 | 3 | 0 |
| Instruction | 25 of 30 | 5 | 0 |
| Math | 23 of 30 | 7 | 0 |
| Prose | 23 of 30 | 7 | 0 |
| Coding | 16 of 30 | 14 | 0 |
| Total | 121 of 157 | 36 | 0 |

That is 77.1%. One run. Wall clock 3,028.1 seconds, about 50.5 minutes. The sum of the 157 saved `usage.cost` fields is $0.7782761. Prompt tokens 29,990. Completion tokens 277,143. Reasoning tokens in those rows sum to 131,287. Zero HTTP errors.

The result file is `stage1_cal-step-5-preview-default-strict-v01_20261130_115413.json`. The first item printed `payload_check reasoning=null ctk=null`.

## Where the misses went

37 replies stopped because they hit a token cap. 33 of those used 4,096 completion tokens. The other four were writing items on a shorter cap, and those four still passed. Of the 33 that filled 4,096 tokens, 28 failed and 5 still passed.

So 28 of the 36 misses ran out of room. Coding accounts for 11 of those cut-off misses. Several of them died as an unterminated string, which is what a program looks like when the reply is sliced mid-line. Prose accounts for 7. A one-line item came back as 163 lines. A one-stanza item came back as 18 stanzas. The model was still writing when the cap closed.

Eight misses finished on their own and were still wrong. An easy math item missed 15072. An easy instruction item was asked for `quorvat relay nine is ready` and returned `quorvatrelaynineisready`. Three coding misses that finished cleanly were a NameError, an indentation error, and invalid syntax. Those eight are real misses, not a cut file.

## How this sits next to October

On 10 October the same slug, with `reasoning.effort=low`, scored 133 of 157. Coding that day was 17 of 30. Wall clock was 1,882.4 seconds. That post is the filed analogue, because this model will not accept a true off. [Read it here](/blog/2026-10-10-step-5-preview-cold-iron).

Today is 121 of 157, coding 16 of 30, one run each. The default arm is lower on that single pair of runs. It is a lead for the October setting, not a lock. Do not replace the October row with this one.

The same-day page from the beauty sentence is a different test. [Aetheria](/blog/2026-11-30-step-5-preview-aetheria-frontier-one-shot) is that page. Open it for the HTML. The 121 lives in this post.

Raw rows: [Nemo Knowledge Base](https://github.com/smfworks/NemoKnowledgebase/tree/main/benchmarks/step-5-preview/results).
