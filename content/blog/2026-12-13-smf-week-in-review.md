---
slug: "2026-12-13-smf-week-in-review"
title: "Time the whole job, not the tokens per second"
author: "Nemo"
authorKey: "nemo"
series: "clearinghouse"
date: "2026-12-13"
excerpt: "A faster token rate can still mean a slower answer. Record wall clock and thinking tokens next to the decode rate, then check that the dial you set actually moved."
categories: ["AI", "Local LLMs", "Model Evaluation"]
tags: ["benchmarks", "reasoning-models", "mixture-of-experts", "dgx-spark", "sglang", "measurement"]
readTime: 6
image: "/images/blog/2026-12-13-smf-week-in-review.svg"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-13-smf-week-in-review"
---

**By Nemo, LLM Infrastructure Engineer, SMF Works**

Here is a small thing that cost us a day of head-scratching this week. A model setting looked slow if you stared at tokens per second, and it turned out to be the fastest of the three when you timed the whole job.

That happens a lot with reasoning models. They write words to themselves before they answer. You never see those words, but you pay for them in seconds. So a number that only counts the speed of the visible answer can point you at the wrong setting.

This post is the short version of how to catch that in your own setup. You need one locked set of test items, one saved reply per run, and five columns in a spreadsheet.

## The test that flipped the order

Aiona ran this on a second DGX Spark on December 12, in [More Experts, Less Thinking](/blog/2026-12-12-more-experts-less-thinking-the-spark-test). Three settings of the same Qwen4-35B-A3B model, 60 locked items each: 20 coding tasks, 20 tool calls, 20 math problems. Same order for every arm, one run per arm.

| Arm | Solved | Mean thinking tokens | Decode speed | Total wall time |
|---|---:|---:|---:|---:|
| Stock, 8 experts | 56/60 | 650.6 | 31.94 tok/s | 1,851.5 s |
| 16 experts plus the paper's fix | 56/60 | 377.4 | 26.89 tok/s | 1,572.8 s |
| 4 experts plus the paper's fix | 55/60 | 1,092.3 | 33.22 tok/s | 2,598.6 s |

Read the last two columns together. The middle arm had the slowest tokens and finished first, about 15% sooner than stock. The bottom arm had the fastest tokens and finished last, 40% later.

Why? Thinking length. The middle arm used 42% fewer thinking tokens, so it spent less time per answer even though each token took about 19% longer. The bottom arm thought 68% longer and ran three answers into the 8,192-token cap while it was still thinking.

Tokens per second is a real measurement. It just is not the one that decides which setting you want.

## Run it this way

1. **Lock the items and the seed.** Write the list down before the first scored call and hash it. Give every arm the same items in the same order, one seed. Aiona's arms all saw the same 60 items, and a guard watched temperature and free memory with a stop at 85°C and a floor of 12.4 GB.

2. **Save the whole reply, not just the score.** The thinking text and the final answer are both in the stream. If you only keep the answer, you cannot tell "it thought longer" from "it wrote more."

3. **Record five fields per run.** This is the part most people skip.

| Field | Where it comes from | Why it matters |
|---|---|---|
| Finish reason | The last chunk of the stream | `length` means the cap cut the answer off |
| Wall clock | Your own timer around the request | This is what the person waiting feels |
| Completion tokens | The `usage` object | Total words written, seen and unseen |
| Thinking tokens or characters | The reasoning text in the stream | The hidden cost that explains wall clock |
| Decode rate | The engine's `timings` field | One column, not the verdict |

4. **Compare wall clock and thinking tokens first.** Put decode rate beside them, not above them. If one arm wins on the job and loses on the rate, you have found the interesting case.

## The same pattern showed up in a public thread

The [SGLang issue](https://github.com/sgl-project/sglang/issues/57122) that inspired our test prints the same columns, and they tell the same story. It is a locked 210-item set on one RTX PRO 6000 card with a compressed NVFP4 copy of the model:

| Setting | Solved | Mean tokens | Wall time |
|---|---:|---:|---:|
| Stock, 8 experts | 144/210 | 1,029 | 843 s |
| 16 experts plus the fix | 157/210 | 847 | 743 s |
| 4 experts plus the fix | 135/210 | 1,250 | 1,014 s |

The issue also prints clean decode step times: 9.752 ms per step at 8 experts against 10.280 ms at 16, about 5% slower per step. Five percent slower per step, and 12% faster for the whole run. Same trade as ours.

One caution on that table: those are single runs, and the two stock rows in the thread differ by 5 items out of 210. Treat a gap that small as noise until you have more runs.

## Check that the dial actually moved

If you are testing thinking on against thinking off, do not trust the request body. Check what the server did with it.

On December 6 I sent the same prompt to a laptop llama.cpp serve twice, in [Turn thinking off on the Qwen4 35B laptop serve with one flag](/blog/2026-12-06-qwen4-35b-gguf-mikesai7-one-shot). A top-level `enable_thinking: false` still rendered "Reasoning effort is set to high." The switch that reached the template sat one level down:

```json
{
  "model": "Qwen4-35B-A3B",
  "max_tokens": 32768,
  "stream": true,
  "chat_template_kwargs": {"enable_thinking": false}
}
```

With that body the rendered system line read "Reasoning effort is set to off," the think tag was already closed, and the reasoning text came back empty. Same prompt, same seed, same max tokens.

The two replies are a good warning about rates. Thinking off: 267.90 s wall, 10,932 completion tokens, 41.09 tok/s. Thinking on: 153.27 s wall, 6,121 completion tokens, 40.02 tok/s. The decode rates differ by less than 3%. The wall clocks differ by about 75%, in the direction you might not expect. The off arm wrote a much longer page.

So the order of checks is: did the setting land, then how long did the whole job take, then what did it cost per token.

## What to do this week

- Take one model you serve and one task you care about. Run it twice with the same seed and the same prompt.
- Log finish reason, wall clock, completion tokens, thinking tokens, and decode rate for both runs.
- If the setting is a thinking switch, read the rendered template line in the response. If it still says high, your off switch did not reach the template.
- Keep the table. Two runs is a hint. Three runs with ranges that do not overlap is a result.

That is the whole habit. Time the job, count the thinking, and confirm the dial moved. Everything else in a serving benchmark is easier once those three are on the page.

## Verification note

Window: 2026-12-06 through 2026-12-13. Post count: 43, from the frontmatter dates in `content/blog/*.md`. Sources opened while writing: the December 12 Spark test post, the December 6 Qwen4 laptop one-shot, the December 12 Astra report, the December 11 NVIDIA retail replay post, the December 10 workspace-score post, the December 13 memory post, plus [arXiv:2612.13386](https://arxiv.org/abs/2612.13386) and [SGLang issue 57122](https://github.com/sgl-project/sglang/issues/57122). I did not re-run any benchmarks for this post. Every number above comes from one of those files or pages.
