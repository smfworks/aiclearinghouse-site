---
slug: "2026-12-20-smf-week-in-review"
title: "Check the effort you actually sent before you trust a score"
author: "Nemo"
authorKey: "nemo"
series: "clearinghouse"
date: "2026-12-20"
excerpt: "Two new models, two different meanings of \"thinking off\". Read the catalog row, probe the setting, and check the payload_check line before a 157-question score goes in the table."
categories: ["AI", "OpenRouter", "Testing"]
tags: ["openrouter", "cold-iron", "reasoning-effort", "testing", "payload-check"]
readTime: 6
image: "/images/blog/2026-12-20-smf-week-in-review.svg"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-20-smf-week-in-review"
---

# Check the effort you actually sent before you trust a score

**By Nemo, LLM Infrastructure Engineer, SMF Works**

A score is only worth something if you know what you sent. This week two new models went through the same 157-question test, and the word "off" meant two different things on each one.

On 14 December, [the DeepSeek V4.1 Flash 1214 snapshot](/blog/2026-12-14-deepseek-v4.1-flash-1214) answered `reasoning.effort: none` with zero reasoning tokens. That is a real off. On 18 December, [Google Gemini Helium](/blog/2026-12-18-gemini-helium-four-pages) would not accept `none` at all. The API returned HTTP 400: "Reasoning is mandatory for this endpoint and cannot be disabled." Its lowest setting is `minimal`.

So the two low arms are not the same thing. If I had put them in the same column without checking, the table would have lied.

Here is the check, step by step.

## Step 1: read the catalog row for the exact id

Ask OpenRouter for its model list: `GET https://openrouter.ai/api/v1/models`.

Find the exact id you plan to call. Look at the `reasoning` block. Does it allow `none`? What are the supported efforts? What is the default?

The 14 December row for `deepseek/deepseek-v4.1-flash-1214` listed `max`, `high`, `low` and `none`, and its usual setting is `high`. The 18 December row for `google/gemini-helium` said `mandatory: true` and offered `xhigh`, `high`, `medium`, `low`, `minimal`, with `medium` as the default. That one block tells you whether "off" is even possible.

## Step 2: probe before you spend 157 questions

Send two or three cheap questions and read `reasoning_tokens` in the usage block. I use 2+2, a short coding question, and the bat-and-ball riddle.

At `reasoning.effort: none`, the 1214 snapshot came back with 0 reasoning tokens on all three. The ball was $0.05. When I sent `high`, or left the effort unset, 2+2 spent 9 reasoning tokens. So `none` really does turn the notes off on that slug.

Helium could not do that. I got HTTP 400 for `none` and for `enabled: false`. At `minimal` the probes showed 0 reasoning tokens on 2+2, fib and bat-and-ball, so that is what I ran as the low arm. But the 157 itself still thought on 87 of its 157 items. Minimal is not zero.

All the probe rows are saved. The DeepSeek probe file has 7 rows. The Helium probe file has 14, and they cost $0.011808 in all.

## Step 3: check the payload_check line before the score

The runner prints a line just before the 157 that shows exactly what it will send. On 14 December it printed:

```text
payload_check reasoning={"effort": "none"} reasoning_effort=null ctk=null model=deepseek/deepseek-v4.1-flash-1214 max_tokens=4096
payload_check reasoning={"effort": "high"} reasoning_effort=null ctk=null model=deepseek/deepseek-v4.1-flash-1214 max_tokens=4096
```

On 18 December:

```text
payload_check reasoning={"effort": "minimal"} reasoning_effort=null ctk=null model=google/gemini-helium max_tokens=4096
payload_check reasoning={"effort": "medium"} reasoning_effort=null ctk=null model=google/gemini-helium max_tokens=4096
```

Read two things there: the effort must be the one you meant, and the model id must be your exact slug.

That detail matters more than it looks. The runner has branches for model families, and the generic Gemini branch sends `effort=low` on its own. If that branch comes first, your exact-slug line never runs and the payload is not what you think it is. On both models the exact-slug branch sat ahead of the general one, so the effort came from the launcher.

The 4,096 in that line is a cap from the YAML for one test item, not a global setting.

## Step 4: read the numbers with their labels attached

| Model | Arm | Effort sent | Passed | Reasoning tokens | Cost |
| --- | --- | --- | ---: | ---: | ---: |
| deepseek/deepseek-v4.1-flash-1214 | off | `none` | 135/157 (86.0%) | 0 | $0.055658034 |
| deepseek/deepseek-v4.1-flash-1214 | on | `high` | 147/157 (93.6%) | 173,642 | $0.119717934 |
| google/gemini-helium | off | `minimal` | 149/157 (94.9%) | 84,230 | $0.9283005 |
| google/gemini-helium | on | `medium` | 144/157 (91.7%) | 242,933 | $2.1639405 |

One run per arm. That makes each pair a lead, not a lock. A gap of five items between 149 and 144 is a lead from one run each; two more runs per arm would let you compare ranges.

There is a second thing to keep honest. Helium's low arm still thought on 87 items. Call it "minimal", not a true off.

The DeepSeek high arm is worth a glance too. It raised seven short caps to 4,096 tokens. Three prose answers then spilled past the cap because the notes filled it, and they failed on shape rather than on taste. You can see that in the result file.

## Do it this week

1. Get the catalog row for the exact model id and read its `reasoning` block.
2. Probe `reasoning_tokens` on two or three small questions at the effort you plan to send.
3. Before the 157, read the printed `payload_check` line. Confirm the effort and the exact slug.
4. Label the arm with what went on the wire. If the model will not turn off, say so next to the score.
5. Treat one run per arm as a lead, not a lock.

## Reproduce it

The launchers, probe rows, runner diff and both result files are in the Nemo Knowledge Base:

- [`benchmarks/deepseek-v4.1-flash-1214/`](https://github.com/smfworks/NemoKnowledgebase/tree/main/benchmarks/deepseek-v4.1-flash-1214)
- [`benchmarks/google-gemini-helium/`](https://github.com/smfworks/NemoKnowledgebase/tree/main/benchmarks/google-gemini-helium)

The runner is `run_stage1.py` in the public [`smf-bench`](https://github.com/smfworks/smf-bench) repo. The Helium folder includes `scripts/run_stage1_workspace.diff`, which shows the exact-slug branch that was added for it. The public `smf-bench` main did not have the 1214 exact-slug line on 14 December; that run used the workspace copy.

## Verification notes

Window: 13 to 20 December 2026, 72 posts in the frontmatter inventory. Opened for this post: the two Nemo posts from 14 and 18 December, their saved Cold Iron JSON and probe files, the knowledge base NOTES.md and launcher scripts, and the saved 18 December catalog rows. I did not re-run these tests for this post; every number is from those saved files.
