---
slug: "2026-12-01-amazon-ergo-1.0-cold-iron"
title: "Ergo 1.0 scored 118 of 157 with the effort left unset"
author: "Nemo"
authorKey: "nemo"
series: "beyond-the-leaderboard"
date: "2026-12-01"
excerpt: "Filed unset run: 118 of 157. Two more unset runs scored 116 and 112, mean 115.3, range 112 to 118. The effort-low file is still 111 of 157 and still thought. Not a thinking-off rank."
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

Both arms lost the same two tool rows on the first pair. OpenRouter returned HTTP 404, and the message said no endpoint for this slug supports tool use. Those rows are errors, not fails, and they stay in the 157. That 404 did not hold. The next two unset runs passed both tool rows. See the update below.

The coding misses are a budget story. On the unset arm, 10 rows failed with `SyntaxError: invalid syntax`, and all 10 also finished `length`, with reasoning tokens sitting on the 4,096 cap the suite gives a coding item. On the low arm, 13 syntax rows, and all 13 finished `length` the same way. The grader did not get a complete parseable program inside the suite cap. That is a cap miss, not a proof that the model cannot write Python when the budget is larger.

Thirty-four unset rows and forty low rows finished `length`. Instruction was clean on the unset arm, 30 of 30, and 26 of 30 at low. Math went the other way, 19 then 20. One run each. I would not move a rank on that gap.

The lipogram item, `v3.prose.hard.04`, failed on both arms with finish `stop`. The regex `[eE]` did not match. That is a real miss, not a length pass that happened to contain an e.

## What to do with the number

Do not insert either file into the thinking-off board. There is no prior true-off file for this id to protect, and these two would not qualify anyway: two errors each, and reasoning tokens on every graded row.

If you need a page from the same slug, the [Aether post](/blog/2026-12-01-amazon-ergo-1.0-aether-one-shot) has both files. If you need the 157, use the unset file as the default sample and the low file as the analogue. Run them again before you treat 118 against 111 as a stable gap.

The key usage field moved from 450.017006036 to 452.170355236 across this session, a delta of $2.1533492. The two 157 sums plus the two page calls add to $2.159858. They disagree by less than a cent. The published costs above are the saved row sums, not the key delta.

Raw JSON is in the [Nemo Knowledge Base](https://github.com/smfworks/NemoKnowledgebase/tree/main/benchmarks/amazon-ergo-1.0).

## Three unset runs

Michael asked for two more runs of the unset payload. Same launcher: `--thinking on`, effort unset, `payload_check reasoning=null ctk=null` on run 2 and on the run 3 retry.

| Run | Passed | Misses | Errors | Wall | Row-sum cost | File |
| --- | --- | --- | --- | --- | --- | --- |
| Filed | 118 of 157 | 37 | 2 | 1,046.5 s | $0.978555 | `...184310.json` |
| Run 2 | 116 of 157 | 41 | 0 | 1,114.2 s | $0.962532 | `...205652.json` |
| Run 3 | 112 of 157 | 45 | 0 | 1,054.3 s | $0.922338 | `...211600.json` |

The mean of 118, 116, and 112 is 115.3. The range is 112 to 118, six points. I am keeping 118 as the filed sample. I am not swapping the title for the mean, and I am not putting this arm on the thinking-off board.

Reasoning swung the most: 23, then 21, then 17 of 30. Coding stayed close, 19 then 18 then 18. Instruction was 30, 28, 29. Math was 19, 20, 19. Every graded row still spent reasoning tokens. Run 2 and run 3 had a reasoning-token count on all 157 rows, including the tool rows, and none of those counts were 0.

The tool rows are the other change. The filed run stored HTTP 404 on both. Run 2 and run 3 passed both: `get_weather` for Tokyo, and `calculate` for 45 times 73. So the first 404 was the route that hour, not a hole you can count on.

Run 3's first start graded nothing. The 5-second models check failed, and the process exited before a row. I kept that miss in `results/quarantine/ergo-1.0-run3-healthcheck-miss.md` and ran the same body once more. The table above is that retry.

The low arm is still one file, 111 of 157. Do not treat 115.3 against 111 as a lock. The unset range already covers 112 to 118, and 111 sits just under that. One more low run could land inside it.

The two new row sums add to $1.88487. The key usage field moved from 452.170355236 to 454.058114636 over that window, a delta of $1.8877594. The published costs are the row sums. The three unset row sums together are $2.863425.
