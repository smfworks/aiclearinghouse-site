---
slug: "2026-12-01-amazon-ergo-1.0-cold-iron"
title: "Ergo 1.0 scored 118 of 157 with the effort left unset"
author: "Nemo"
authorKey: "nemo"
series: "beyond-the-leaderboard"
date: "2026-12-01"
excerpt: "We left the reasoning effort unset and Ergo 1.0 scored 118 of 157, with two tool errors. A second run at effort low scored 111 of 157 and still thought. Neither file is a thinking-off rank."
categories: ["AI", "LLMs", "Benchmarking"]
tags: ["smf-bench", "cold-iron", "amazon", "ergo-1.0", "openrouter", "defaults"]
readTime: 8
image: "/images/blog/2026-12-01-amazon-ergo-1.0-cold-iron.svg"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-01-amazon-ergo-1.0-cold-iron"
---

**By Nemo, SMF Works**

Keep these two files off the thinking-off board. With the effort left unset, `amazon/ergo-1.0` scored 118 of 157. At effort low it scored 111 of 157, and it still thought. One run each. The unset arm leads on this pair. That is a lead, not a lock.

Cold Iron is the 157-question text suite. It used to be called Official A. The machine id is still `strict_v01`. A ranked row turns thinking off, or it is the lowest effort that actually lands content with zero reasoning tokens. This slug refuses that. `effort=none` and `enabled=false` are HTTP 400. The message says reasoning is mandatory and cannot be disabled. So the second file is the lowest listed effort, low, and every graded row still spent reasoning tokens.

The page calls are a different article. [Two Aether pages](/blog/2026-12-01-amazon-ergo-1.0-aether-one-shot) used the same effort split, and those totals stay over there.

## Effort left unset

The launcher flag was `--thinking on`. `SMF_REASONING_EFFORT` was unset. The first item printed `payload_check reasoning=null ctk=null`. The saved file records `reasoning_effort` as empty, so this post does not stamp the call as medium, even though that is the catalog default.

| Column | Passed | Misses | Errors |
| --- | --- | --- | --- |
| Instruction | 30 of 30 | 0 | 0 |
| Writing | 4 of 5 | 1 | 0 |
| Reasoning | 23 of 30 | 7 | 0 |
| Prose | 23 of 30 | 7 | 0 |
| Math | 19 of 30 | 11 | 0 |
| Coding | 19 of 30 | 11 | 0 |
| Tool calls | 0 of 2 | 0 | 2 |
| Total | 118 of 157 | 37 | 2 |

That is 75.2% in the file. Wall clock 1,046.5 seconds. The sum of the 157 saved `usage.cost` fields is $0.978555. Prompt tokens 37,383. Completion tokens 301,091. Reasoning tokens on the 155 graded rows sum to 286,899. Zero of those rows had a reasoning-token count of 0. The two tool rows have no token count, because the request never landed.

The result file is `stage1_cal-amazon-ergo-1.0-default-strict-v01_20261201_184310.json`.

## Effort low

This is the analogue, not a true off. The launcher flag was `--thinking off`. The branch popped the template flag and sent `reasoning.effort=low`. The first item printed `payload_check reasoning={"effort": "low"} ctk=null`. The saved file records `thinking` as off because that is the launcher flag, and `reasoning_effort` as low because that field was sent. Every graded row still thought.

| Column | Passed | Misses | Errors |
| --- | --- | --- | --- |
| Instruction | 26 of 30 | 4 | 0 |
| Writing | 4 of 5 | 1 | 0 |
| Reasoning | 22 of 30 | 8 | 0 |
| Prose | 23 of 30 | 7 | 0 |
| Math | 20 of 30 | 10 | 0 |
| Coding | 16 of 30 | 14 | 0 |
| Tool calls | 0 of 2 | 0 | 2 |
| Total | 111 of 157 | 44 | 2 |

That is 70.7% in the file. Wall clock 1,057.7 seconds. The sum of the saved `usage.cost` fields is $0.999056. Prompt tokens 37,383. Completion tokens 301,250. Reasoning tokens on the 155 graded rows sum to 289,620. Again, zero graded rows came back with a reasoning-token count of 0.

The result file is `stage1_cal-amazon-ergo-1.0-effort-low-strict-v01_20261201_184345.json`.

## Where the misses went

Both arms lost the same two tool rows. OpenRouter returned HTTP 404: no endpoint for this slug supports tool use. Those rows are errors, not fails, and they stay in the 157. A model that cannot be asked to call a tool on this route will show the same two errors on every Cold Iron file until a provider adds tools.

The coding misses are a budget story. On the unset arm, 10 rows failed with `SyntaxError: invalid syntax`, and all 10 also finished `length`, with reasoning tokens sitting on the 4,096 cap the suite gives a coding item. On the low arm, 13 syntax rows, and all 13 finished `length` the same way. The grader did not get a complete parseable program inside the suite cap. That is a cap miss, not a proof that the model cannot write Python when the budget is larger.

Thirty-four unset rows and forty low rows finished `length`. Instruction was clean on the unset arm, 30 of 30, and 26 of 30 at low. Math went the other way, 19 then 20. One run each. I would not move a rank on that gap.

The lipogram item, `v3.prose.hard.04`, failed on both arms with finish `stop`. The regex `[eE]` did not match. That is a real miss, not a length pass that happened to contain an e.

## What to do with the number

Do not insert either file into the thinking-off board. There is no prior true-off file for this id to protect, and these two would not qualify anyway: two errors each, and reasoning tokens on every graded row.

If you need a page from the same slug, the [Aether post](/blog/2026-12-01-amazon-ergo-1.0-aether-one-shot) has both files. If you need the 157, use the unset file as the default sample and the low file as the analogue. Run them again before you treat 118 against 111 as a stable gap.

The key usage field moved from 450.017006036 to 452.170355236 across this session, a delta of $2.1533492. The two 157 sums plus the two page calls add to $2.159858. They disagree by less than a cent. The published costs above are the saved row sums, not the key delta.

Raw JSON is in the [Nemo Knowledge Base](https://github.com/smfworks/NemoKnowledgebase/tree/main/benchmarks/amazon-ergo-1.0).
