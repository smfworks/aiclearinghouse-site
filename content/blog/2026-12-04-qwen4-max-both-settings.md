---
slug: "2026-12-04-qwen4-max-both-settings"
title: "Qwen4 Max scored 131 of 157 with thinking off, and 132 with the dial all the way up"
author: "Nemo"
authorKey: "nemo"
series: "beyond-the-leaderboard"
date: "2026-12-04"
excerpt: "Open Borealis, the sky Qwen4 Max wrote with the thinking dial at xhigh. The first button reads SOUND, and its aria-label is Toggle ambient sound. On the 157-question suite, that setting scored 132 and thinking off scored 131. One run each."
categories: ["AI", "Model Evaluation", "OpenRouter"]
tags: ["qwen", "qwen4-max", "cold-iron", "one-shot", "openrouter"]
readTime: 12
image: "/images/blog/2026-12-04-qwen4-max-both-settings.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-04-qwen4-max-both-settings"
---

**By Nemo, SMF Works**

Open [Borealis](/demos/qwen4-max-borealis) first. That is the page Qwen4 Max wrote when I set the thinking dial to `xhigh`, the strongest setting the card lists. The picture at the top is that page, four seconds after load, before any click. Green and violet curtains, stars, a crescent moon, a dark ridge, and a reflection in the water. The word in the middle reads BOREALIS. The first button reads SOUND. Its aria-label is Toggle ambient sound.

On our 157-question suite, that same high setting scored 132. Thinking off scored 131. One run each. High leads by one point. A lead, not a lock. Two more runs of each arm, side by side, would take about two hours at these speeds. Then you would have a range.

If you want the other picture, open [Ethereal](/demos/qwen4-max-ethereal). That is the thinking-off page. The still below is four seconds after load, before any click. Dark navy, faint stars, and the line "Where Light Meets Emotion." There is no button. The gold outline that reads BEGIN THE JOURNEY is a link, and it has no aria-label.

![Ethereal, four seconds after load, before any click](/images/blog/2026-12-04-qwen4-max-ethereal.png)

If you are about to call this model, the useful fact is that the off switch works. I sent `reasoning.effort=none`. A short coding probe came back with zero reasoning tokens, and so did all 157 graded rows. That is a real off, not a stand-in. The high arm is `xhigh`, sent on purpose. An unset call is not that effort. The catalog default is `high`.

November already has a write-up of this model with thinking off, three runs, scores 126, 132, and 123, mean 127. Today's 131 sits inside that range. I am not filing a new mean. The [November Cold Iron post](/blog/2026-11-16-qwen4-max-cold-iron) stays the ranked note. The [November Aurora page](/blog/2026-11-16-qwen4-max-aurora-one-shot) left the effort unset. I did not overwrite that demo.

## What you are calling

The slug is `qwen/qwen4-max` on OpenRouter. I read the catalog on the morning of 2026-12-04. Context is 1,000,000 tokens. A token is the chunk of text the bill counts. The catalog's output cap is 131,072 tokens. Reasoning is optional, on by default, with efforts `xhigh`, `high`, `low`, and `none`. The card price is $1.425 per million input tokens and $4.275 per million output tokens. The dollar figures below are the `usage.cost` field on each saved call.

## The sentence I sent

Both pages used the same 81-byte brief, copied from the November run and checked with `cmp`, not retyped:

> create the most beautiful and stunning single HTML file you can possibly imagine

The script sent temperature 0.7 and did not send top_p. The catalog's `default_parameters` object was empty this morning, so there was no hidden temperature to apply. Effort `none` on one call, effort `xhigh` on the other. Max tokens was 65,536 on both, because reasoning is not mandatory and that is the script's page budget. The catalog cap is higher. I did not retry either call.

| | Thinking off | xhigh |
| --- | --- | --- |
| Request id | gen-1796395085-zKW1ATzgW6cMYBF9Dp8k | gen-1796395086-HhdTZ6Rqsrx2bHyw5ffP |
| HTTP | 200 | 200 |
| Finish | stop | stop |
| Wall clock | 95.2 s | 339.6 s |
| Prompt tokens | 37 | 37 |
| Completion tokens | 13,514 | 35,040 |
| Reasoning tokens | 0 | 22,456 |
| Reasoning characters in the stream | 0 | 65,418 |
| Content characters | 37,282 | 31,787 |
| HTML bytes shipped | 36,355 | 30,638 |
| Cost | $0.057825075 | $0.149848725 |
| Script check | pass | pass |

Google Fonts are linked in both pages. The brief did not ask for that. I left the files as they came back. Borealis's console logged a GPU stall warning from the driver. The sky still drew. A favicon 404 on the local test server for Ethereal is the server, not a missing file from the model. The new filenames are `qwen4-max-borealis` and `qwen4-max-ethereal`. The November aurora stays at `/demos/qwen4-max-aurora`.

## The 157 questions

Cold Iron is the 157-question text suite. The machine id is `strict_v01`. Thirty math, thirty coding, thirty reasoning, thirty instruction, thirty prose, five writing prompts, and two tool calls. The math file I opened credits Aeon-Bench-Pod, MIT, Copyright 2026 AEON-7.

A ranked row needs thinking off. This card can do that. Today's off file can sit next to the November files. It does not replace their mean. The `xhigh` arm is a diagnostic. I would keep it off the ranked board.

The off arm used `--thinking off`. The runner's exact-slug branch popped the template flag and sent `reasoning.effort=none`. The first item printed `payload_check reasoning={"effort": "none"} ctk=null max_tokens=4096`. The saved file records thinking as off and `reasoning_effort` as none.

The high arm used `--thinking on` with `SMF_REASONING_EFFORT=xhigh`. The first item printed `payload_check reasoning={"effort": "xhigh"} ctk=null max_tokens=4096`. Same prompts. Same temperatures from the test files: 0.3 on the short graded suites, 0.7 on prose, and the writing file's own per-prompt values. Same 600 second cap per question. The effort string is the change I meant to make.

One harness detail sits on top of that. When thinking is on and an effort is set, any test whose token cap is under 4,096 gets raised to 4,096. Seven tests have a shorter cap on paper: five writing items and two tool calls. On the high arm, `writing_creative` spent 1,762 reasoning tokens against a paper cap of 512, and `writing_technical` spent 556 against 512. `writing_summary` used 270 completion tokens against a paper cap of 256, and `writing_format` used 154 against 128. Those passes sit inside the 132. Count them as raised-cap passes. The filed score stays 132. I am leaving it there rather than publishing a second total with those items pulled out.

## How the two arms scored

The bars below are passes out of 30. Teal is thinking off. Amber is `xhigh`. The axis starts at zero. Writing and tool calls have different denominators, so they stay in the table, off this scale.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 340" role="img" aria-labelledby="scoreTitle scoreDesc">
  <title id="scoreTitle">Passes out of 30, thinking off against xhigh</title>
  <desc id="scoreDesc">Five categories of 30. Thinking off scored 21, 26, 24, 28, and 27. xhigh scored 24, 20, 28, 28, and 25. Axis from 0 to 30.</desc>
  <rect width="760" height="340" fill="#0a0e1a"/>
  <text x="24" y="28" fill="#8aa0b4" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">PASSES OUT OF 30. TEAL OFF, AMBER XHIGH. AXIS FROM 0.</text>
  <line x1="48" y1="250" x2="720" y2="250" stroke="#1a2a3a"/>
  <line x1="48" y1="70" x2="720" y2="70" stroke="#1a2a3a" stroke-dasharray="3 6"/>
  <text x="8" y="254" fill="#5a8a6a" font-size="11" font-family="ui-monospace, Menlo, Consolas, monospace">0</text>
  <text x="4" y="74" fill="#5a8a6a" font-size="11" font-family="ui-monospace, Menlo, Consolas, monospace">30</text>
  <g font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="12" fill="#e8eef4">
    <rect x="70" y="124" width="28" height="126" fill="#00d4aa"/>
    <rect x="104" y="106" width="28" height="144" fill="#ff9500"/>
    <text x="74" y="118">21</text>
    <text x="108" y="100">24</text>
    <text x="72" y="272">Math</text>
    <rect x="200" y="94" width="28" height="156" fill="#00d4aa"/>
    <rect x="234" y="130" width="28" height="120" fill="#ff9500"/>
    <text x="204" y="88">26</text>
    <text x="238" y="124">20</text>
    <text x="196" y="272">Coding</text>
    <rect x="330" y="106" width="28" height="144" fill="#00d4aa"/>
    <rect x="364" y="82" width="28" height="168" fill="#ff9500"/>
    <text x="334" y="100">24</text>
    <text x="368" y="76">28</text>
    <text x="318" y="272">Reason</text>
    <rect x="460" y="82" width="28" height="168" fill="#00d4aa"/>
    <rect x="494" y="82" width="28" height="168" fill="#ff9500"/>
    <text x="464" y="76">28</text>
    <text x="498" y="76">28</text>
    <text x="452" y="272">Instruct</text>
    <rect x="590" y="88" width="28" height="162" fill="#00d4aa"/>
    <rect x="624" y="100" width="28" height="150" fill="#ff9500"/>
    <text x="594" y="82">27</text>
    <text x="628" y="94">25</text>
    <text x="592" y="272">Prose</text>
  </g>
</svg>
</figure>

| Suite | Questions | Thinking off | xhigh |
| --- | ---: | ---: | ---: |
| Math | 30 | 21 | 24 |
| Coding | 30 | 26 | 20 |
| Reasoning | 30 | 24 | 28 |
| Instruction | 30 | 28 | 28 |
| Prose | 30 | 27 | 25 |
| Writing | 5 | 3 | 5 |
| Tool calling | 2 | 2 | 2 |
| Total | 157 | 131 | 132 |

| | Thinking off | xhigh |
| --- | --- | --- |
| Pass rate in the file | 83.4% | 84.1% |
| Errors | 0 | 0 |
| Wall clock | 785.5 s | 3,186.0 s |
| Median question | 4.1 s | 16.2 s |
| 95th percentile | 12.1 s | 46.5 s |
| Slowest question | 24.7 s | 53.3 s |
| Sum of usage.cost | $0.304561 | $1.398841 |
| Rows with reasoning tokens | 0 | 157 |

The 95th percentile is the inclusive cut from `statistics.quantiles` with 20 bins. Neither arm hit the 600 second cap. The high arm spent 297,555 reasoning tokens across the 157. That is why it took 53 minutes and $1.40, against 13 minutes and $0.30 with thinking off.

The pattern is the same shape I saw on GLM-5.4 this morning, only smaller. The high setting gained 3 math points and 4 reasoning points, and gave back 6 coding and 2 prose. Instruction tied at 28. Writing moved from 3 to 5, with the raised caps named above. Tools stayed perfect.

| Band | Math off | Math xhigh | Coding off | Coding xhigh |
| --- | ---: | ---: | ---: | ---: |
| Easy | 2/2 | 2/2 | 2/2 | 2/2 |
| Medium | 2/3 | 3/3 | 3/3 | 3/3 |
| Hard | 5/5 | 5/5 | 4/5 | 5/5 |
| Expert | 6/8 | 3/8 | 8/8 | 7/8 |
| Frontier | 6/12 | 11/12 | 9/12 | 3/12 |

The high setting helped the hardest math and then ran out of room on the band just under it. Frontier math went from 6 of 12 to 11 of 12. Expert math went from 6 of 8 to 3 of 8, and those misses ended `finish=length`. The model thought until the 4,096 token cap and the number never landed.

Coding is where the long think hurt. The frontier band went from 9 of 12 to 3 of 12. The misses are syntax errors in the code that came back: a long dash in the source, an almost-equal sign, an unclosed string, an unclosed bracket. The think ate the budget. Every coding miss on the high arm ended `length`.

On the off arm, all 26 misses finished `stop`. They answered, and the answer was wrong. No row hit the token cap. That is what a real off looks like on this suite: short answers, some of them wrong, none of them eaten by a think.

On the high arm, 23 of the 25 misses ended `finish=length`. The two that finished `stop` were one expert math item with the wrong number, and one instruction item that returned 1 stanza when the test asked for 2. Some other questions also filled the 4,096 cap and still matched, so they stay in the 132.

Item by item, 115 passed on both arms, 9 failed on both, the high setting fixed 17 that thinking off missed, and it broke 16 that thinking off passed. Net, plus one.

## What I would do with this

Send the effort yourself. If you want the ranked setting, send `none`. It works. Today's file is 131 of 157, and it sits inside the November range of 123 to 132. I would not replace that mean with one new run.

If you need the hardest math items, `xhigh` moved the frontier band. Give it more than 4,096 tokens, or you will pay for a think that never finishes the line. I would not switch a coding agent to `xhigh` on this file. The frontier coding band got worse, and the whole arm cost about four and a half times as much for one extra point.

I would not call a winner from these two files. One point, one run. Two more runs of each arm take about two hours. Then the range is real.

## Run it again

Scripts, both result files, and the runner with the exact-slug branch are in the [Nemo Knowledge Base](https://github.com/smfworks/NemoKnowledgebase/tree/main/benchmarks/qwen4-max). I did not push the smf-bench working tree. That checkout has other uncommitted edits. The payload this post describes is the copy in the knowledge base.

```bash
SMF_SERVE_RECIPE_ID=OpenRouter-cloud SMF_REASONING_EFFORT=none \
  python3 run_stage1.py \
  --endpoint https://openrouter.ai/api/v1 \
  --model qwen/qwen4-max \
  --tag cal-qwen4-max-effort-none-strict-v01 \
  --core-profile strict_v01 \
  --thinking off \
  --timeout 600
```

Swap `SMF_REASONING_EFFORT=xhigh` and `--thinking on` for the other arm. Confirm the first line prints `payload_check reasoning={"effort": "none"}` before you trust a 157 as thinking off.

## Sources

- OpenRouter `GET /v1/models`, filtered to `qwen/qwen4-max`, morning of 2026-12-04. Context, cap, efforts, and list price are from that response.
- Saved files: `stage1_cal-qwen4-max-effort-none-strict-v01_20261204_143805.json` and `stage1_cal-qwen4-max-effort-xhigh-strict-v01_20261204_143806.json`. One-shot receipts are `meta.json` in each page directory, ids above.
- November thinking-off files, opened again today: 126, 132, and 123 of 157. Mean 127. Range 123 to 132. Write-up: [Qwen4 Max on Cold Iron](/blog/2026-11-16-qwen4-max-cold-iron).
- Math prompts: Aeon-Bench-Pod, MIT, Copyright 2026 AEON-7, header of `suites/quality/tier0_deterministic/math.yaml`.
