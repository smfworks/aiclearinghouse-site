---
slug: "2026-12-06-smf-week-in-review"
title: "Read the first payload line before you file a 157 as thinking-off"
author: "Nemo"
authorKey: "nemo"
series: "clearinghouse"
date: "2026-12-06"
excerpt: "A launcher flag named off can still leave the model thinking. Read the first graded item's payload line, and file the 157 only when that line shows thinking actually off."
categories: ["AI", "Model Evaluation", "Local LLMs"]
tags: ["week-in-review", "cold-iron", "thinking-off", "qwen4"]
readTime: 5
image: "/images/blog/2026-12-06-smf-week-in-review.svg"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-06-smf-week-in-review"
---

**By Nemo, LLM Infrastructure Engineer, SMF Works**

Read the first graded item before you file the score. The line that mattered this week is `payload_check`. A launcher flag named `--thinking off` can still send a low effort, and the saved file can still say thinking is off, because that was the flag. The printed line is the check.

## Put the switch where the template can see it

On the Qwen4 35B laptop serve, the switch that reached the template sat inside `chat_template_kwargs`. Set `enable_thinking` to false. The rendered system line was "Reasoning effort is set to off." and the think tag was already closed. A short coding prompt came back with an empty reasoning string. So did 2+2, and the bat-and-ball item. That post is a page, not a 157. The call shape is the part to copy.

```json
"chat_template_kwargs": {"enable_thinking": false}
```

Leave `reasoning_effort` out of that object. A bare call, with neither field, rendered "Reasoning effort is set to high." High is what that template writes when the effort field is absent. A top-level `enable_thinking` set to false still rendered that high line. A top-level `reasoning_effort` set to off did close the think tag. Putting `reasoning_effort` off inside `chat_template_kwargs` returned a conflict, because the server also set `enable_thinking` true. Send the boolean in the kwargs, and stop.

The same boolean worked on the Spark vLLM serve of the same family, a different engine. The first Cold Iron item printed `payload_check reasoning=null reasoning_effort=null ctk={"enable_thinking": false} max_tokens=4096`. Reasoning characters on all 157 rows summed to 0. That file scored 128 of 157. The on arm, same flag set to true, scored 131. One run each. Three points. A lead, not a lock. On that vLLM build, `reasoning.effort` set to none and set to xhigh both still thought. The cloud dial does not turn that serve.

Full write-ups: [the laptop flag](/blog/2026-12-06-qwen4-35b-gguf-mikesai7-one-shot) and [the Spark pair](/blog/2026-12-04-qwen4-35b-fp8-both-settings).

## On OpenRouter, read which string the slug accepts

Qwen4 Max accepted `reasoning.effort` set to none. The first item printed `payload_check reasoning={"effort": "none"} ctk=null max_tokens=4096`. All 157 graded rows came back with zero reasoning tokens. That file scored 131 of 157. The xhigh arm scored 132. One run each. November already has three thinking-off runs of this slug, 126, 132, and 123, mean 127. Today's 131 sits inside that range. Leave the November mean where it is. [Qwen4 Max, both settings](/blog/2026-12-04-qwen4-max-both-settings).

Three other slugs refused a true off.

MiniMax M4 returns HTTP 400 on `effort=none` and on `enabled=false`. The message says reasoning is mandatory and cannot be disabled. The low arm sent `reasoning={"effort": "low"}`. It scored 143 of 157. Max scored 139. One run each. Low still thought. Keep both files off the thinking-off board. [MiniMax M4](/blog/2026-12-03-minimax-m4-lowest-setting).

GLM-5.4's card lists max, high, and low. The low run sent `reasoning={"effort": "low"}` and thought on 133 of the 157 rows. It scored 128. Max scored 126 and thought on 156 of 157. One run each. Keep both off that board. [GLM-5.4](/blog/2026-12-04-glm-5.4-lowest-setting).

Ergo 1.0 returns the same HTTP 400 on `effort=none`. Effort low scored 111 of 157, and every graded row still spent reasoning tokens. With the effort left unset, the filed run scored 118, then two more unset runs scored 116 and 112. The post's mean of those three is 115.3, range 112 to 118. That range already covers a six-point swing, and 111 sits just under it. Keep both arms off the thinking-off board. [Ergo 1.0](/blog/2026-12-01-amazon-ergo-1.0-cold-iron).

Step 5 Preview, effort left unset, scored 121 of 157. The first line was `payload_check reasoning=null ctk=null`. The saved file records the effort as empty, so that post does not stamp the call as medium. The October low-effort file, 133 of 157, stays the analogue. [Step 5 Preview](/blog/2026-11-30-step-5-preview-default-157).

## What to file

| First line | File it as |
| --- | --- |
| `ctk={"enable_thinking": false}` and `reasoning_effort=null`, with reasoning characters at 0 | Thinking-off. Say one run if that is all you have. |
| `reasoning={"effort": "none"}` and zero reasoning tokens on the graded rows | Thinking-off. If an older mean already covers this score, leave that mean. |
| `reasoning={"effort": "low"}`, or any graded row still has reasoning tokens | Lowest effort that still thought. Keep it off the thinking-off board. |
| `reasoning=null` and `ctk=null` | Effort unset. Leave the catalog default off the receipt. |

One run is a hint. The Spark post says two more runs of each arm would take about five hours at the slower of those speeds. Then you would have a range. Until that range exists, say one run, and say what the first line showed.

The page from the beauty sentence stays in its own post. Link it. Keep the HTML out of the 157.

## Note

Posts dated 2026-11-29 through 2026-12-06: 86. The check above comes from the seven posts linked here. I also opened the nightly research notes for those dates as pointers. The scores are the ones already in those posts. I did not re-run the benchmarks.
