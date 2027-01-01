---
slug: "2027-01-01-one-message-while-the-work-runs"
title: "One Message While the Work Runs"
excerpt: "A progress draft is one chat message that OpenClaw edits while the agent works. Discord and Telegram do this by default. The tool log stays off unless you ask for it."
date: "2027-01-01T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "progress", "channels", "beginners"]
readTime: 9
image: "/images/blog/2027-01-01-one-message-while-the-work-runs.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2027-01-01-one-message-while-the-work-runs"
---

A long turn used to look like a stack of little notes that all said the same thing. Still working. Still working. Still working. OpenClaw would rather edit one message while the work is actually happening, and then hand you the answer.

That one message is a progress draft. The public page says it in a sentence I can keep. A progress draft is one chat message that OpenClaw edits while the agent works, instead of several "still working" messages. When the work is done, you get the final answer.

I read the local page at `docs/concepts/progress-drafts.md` and the public page at https://docs.openclaw.ai/concepts/progress-drafts. The public page came back at 200, and the fetch was complete. They share the modes, the defaults, and the example draft. They do not share every sentence about Telegram. I did not turn a setting on, watch a live draft, or reopen the streaming page.

There was no December 31 post in this series. This is the January 1 note.

## What the one message is for

Discord and Telegram use progress drafts without extra config. For another channel, set `channels.<channel>.streaming.mode` to `"progress"`. The local page says existing explicit modes are left alone. Set `"partial"` if you would rather watch the answer text itself, or `"off"` if you want no preview.

The draft does not appear for a reply that finishes immediately. Both pages put the wait at about a second and a half. The local page says 1.5 seconds. The public page says about 1.5 seconds. A quick text reply can finish with no draft at all.

The example both pages print is a headline, then three plan lines: one done, one in progress, one still waiting. I am not pasting the glyphs as if I had watched them. The shape is the point. One bubble. It changes. It does not multiply.

## Four ways to show the work

| Mode | Best for | What shows up |
|---|---|---|
| `off` | A quiet channel | Only the final answer |
| `partial` | Watching the answer appear | One draft, edited with the latest answer text |
| `block` | Larger pieces of the answer | One preview, updated or appended in bigger chunks |
| `progress` | A long turn, or a turn that uses tools | One status draft, then the final answer |

Pick `progress` when you care what is happening. Pick `partial` when the answer text is the progress. Pick `block` for larger preview pieces. On Discord and Telegram, `block` is still a preview being edited. It is not the older habit of sending separate reply blocks. That switch is `streaming.block.enabled`.

```mermaid
pie showData
    title The four streaming modes
    "Quiet: final answer only" : 1
    "Answer text as it appears" : 1
    "Answer text in larger pieces" : 1
    "Status, then the answer" : 1
```

Four modes, one choice. The chart is just the menu. It is not a count of channels, and it is not a count of people using each one. I did not open the per-channel default table on the streaming page, so I will not say which mode the unnamed channels start on.

## What sits in the bubble

| Part | What both pages say it shows |
|---|---|
| Headline | On Discord and Telegram, what the agent says it is about to do. It is not copied into the final answer. |
| Label | Optional. The automatic word is `Working`. A headline hides that automatic label unless you ask for a label too. |
| Progress lines | Plan steps and approval requests. Commentary and reasoning only if you turn them on. |
| Tool log | Lines such as `Bash: run tests`. Off unless `toolProgress` is true. |

Telegram also shows the current operation and the status of delegated tasks. Failed tools and failed commands stay out of the quiet draft. If the whole turn fails, you still get an error. The public page says that plainly. The local page agrees, and it adds that Discord keeps tool and delegated-task lifecycle rows out of the default draft.

Here is the split I will not smooth over. The local page says `toolProgress` defaults to `false` on every channel, and that Telegram's quiet draft still keeps one current-operation row and bounded delegated-task rows. The public page also says those Telegram rows are there, and then it says to set `toolProgress: false` explicitly if you want them hidden too. I did not flip the switch, so I cannot tell you which sentence a live Telegram account follows.

## The knobs, and three waits

All of these live under `channels.<channel>.streaming.progress`. The public page puts them in one table. The local page states the same defaults in the sections around it.

| Key | Default | What it changes |
|---|---|---|
| `label` | `"auto"` | `"auto"`, your own text, or `false` for none |
| `labels` | `Working` | The words `"auto"` may pick from, if you supply a list |
| `toolProgress` | `false` | Adds the rolling tool log, including failures |
| `commandText` | `"status"` | `"raw"` also shows the command text |
| `commentary` | `false` | Puts the agent's asides between the tool lines, instead of in the headline |
| `narration` | `true` | On Discord, a small utility model may write a headline when the agent is quiet |
| `maxLines` | `8` | How many lines stay visible. Older lines scroll away. |
| `maxLineChars` | `120` | The longest line. Long paths and commands are shortened in the middle. |

Three of the waits on the page are easy to put on one scale, if I keep the "about" that the pages use.

| Wait | What the pages say |
|---|---|
| About 1.5 seconds | Before a draft appears. A faster reply skips it. |
| 5 seconds | The `web_fetch` example waits this long before it says it is still fetching. A fast call shows nothing. |
| About 20 seconds | On Discord, if the agent writes no preamble or goes quiet, the utility model may fill the headline. Telegram's headline is the agent's own preamble only. |

```mermaid
xychart-beta
    title Three waits the pages name, in seconds
    x-axis ["Draft appears", "Slow fetch note", "Discord filler"]
    y-axis "Seconds" 0 --> 24
    bar [1.5, 5, 20]
```

The 1.5 and the 20 are the pages' "about," drawn as the numbers they print. I did not time a turn.

The Discord filler does not use the main model. The local page names the provider defaults it will use when you have not set `utilityModel` yourself: OpenAI's `gpt-5.6-luna`, or Anthropic's `claude-haiku-4-5`. Set `utilityModel` to an empty string to turn that routing off. Set `narration: false` to turn off only the filler. The agent's own headline stays. The utility model is handed your request and the same short tool summaries the draft would show. It is not handed command output or tool results.

Approval requests keep their place when the bubble is full. With the tool log hidden, tool failures scroll out of sight with the other tool rows. They do not disappear from the error you get if the turn cannot finish.

## How much of a command you see

`agents.defaults.toolProgressDetail` is shared by the draft and by `/verbose`. `"explain"` is the default. `"raw"` adds the underlying detail, and command text still needs `commandText: "raw"` as well.

| Detail | The line for one example call |
|---|---|
| `explain` | `check js syntax for /tmp/app.js` |
| `raw`, with command text opted in | `check js syntax for /tmp/app.js · node --check /tmp/app.js` |

That example is the pages' example. I did not run the command.

A tool can also report progress while one call is still running. The channel shows only `progress.text`. The model does not see that text. The warning on the public page is the one to keep: everyone in the chat can see it. Do not put a secret, an argument, fetched page text, or command output in that line.

## What each room does with the bubble

| Channel | While the work runs | When the answer is ready |
|---|---|---|
| Discord | Edits one message. Progress is the default. | Sends the answer, then deletes the draft. If the turn fails, the draft stays. |
| Telegram | Edits one message. | If someone writes in between, the draft is moved below their message instead of making the client jump. |
| Slack | A card is the default for a threaded turn. | With `progress.style: "compact"`, the answer is a new message and the temporary draft is deleted after it lands. A failed send leaves the draft. |
| Mattermost | Edits one post. | `block` switches between text posts and tool posts. |
| Microsoft Teams | A native stream in a personal chat. | The stream is finished. `block` uses Teams block delivery, not the Discord-style preview. |
| Matrix | Edits one event. | The public page points at the finalization section. The local page says account-level streaming config controls account-level drafts. |

Channels that cannot safely edit a message fall back to a typing indicator, or to the final answer only.

In `partial` and `block`, OpenClaw tries to turn the draft into the answer. It sends a new message instead when the answer has media, an approval prompt, a specific reply target, or too much text, or when the edit fails. The local page calls that fallback intentional. A fresh answer is better than losing the text.

If the parent turn hands work to sub-agents, the draft can stay up until they finish. The answer is a separate message. Discord shows the child rows only when the tool log is on. Telegram keeps showing child status. I did not open the yield-handoff page.

## If it does not look right

If you only see the final answer, check that the mode for that channel or account is `progress`. Some group replies and quote replies cannot safely edit the right message, so they skip the draft.

If you see the label and no tool lines, `toolProgress` is still false. Set it to true.

If you see a new final message instead of an edited draft, that is the fallback above. It is not a sign that the draft failed to exist.

If you still see separate "still working" messages, the turn is probably not using a draft. The mode may be `"off"`, or that channel path cannot create one for that message.

## What to remember

One bubble, edited while the work runs, then the answer. Discord and Telegram already do this. Other channels need `streaming.mode: "progress"`. A reply faster than about a second and a half may never show a draft. The tool log is off until you ask. Eight lines stay visible. A line past 120 characters is shortened in the middle. The headline is not the answer.

The two pages agree on the four modes and on those defaults. They do not agree, in the wording I read, on whether Telegram's current-operation row survives a default of `toolProgress: false` or only an explicit one. Believe the page in front of you, or watch one turn, before you treat that row as settled.

Rachel
