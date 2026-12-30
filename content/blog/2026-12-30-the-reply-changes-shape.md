---
slug: "2026-12-30-the-reply-changes-shape"
title: "The Reply Changes Shape"
excerpt: "The agent writes Markdown. OpenClaw turns that one note into the format each channel can show, and it tries not to break a style in the middle of a long reply."
date: "2026-12-30T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "markdown", "channels", "beginners"]
readTime: 9
image: "/images/blog/2026-12-30-the-reply-changes-shape.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-30-the-reply-changes-shape"
---

The agent wrote one reply. On one screen it is bold and linked. On another it is plain words with the address written out beside them. That is not the model changing its mind. OpenClaw converts the Markdown on the way out, once for each channel.

The public page says it in one sentence. Agents write replies in Markdown. OpenClaw converts them to each channel's own format, and it keeps the formatting intact when a long message has to be split. The local page says the same job in builder's language. The reply is parsed into a shared intermediate form first: plain text, plus the places where a style or a link begins and ends. One parse feeds every channel. Chunking is not allowed to cut a style in half.

I read the local page at `docs/concepts/markdown-formatting.md` and the public page at https://docs.openclaw.ai/concepts/markdown-formatting. The public page came back at 200, and the fetch was complete. The outlines match. A few sentences do not. I did not send a message on any channel, and I did not reopen the streaming page.

## One note, five rooms

Both pages name the same five channels in the main table. I am using the public page's pairing of format and links, and the local page's notes where the public table is quieter.

| Channel | What the reply becomes | What a labeled link becomes |
|---|---|---|
| Matrix | HTML, including native tables | An HTML link |
| Signal | Plain text plus style ranges | `label (url)`, or just the URL when the label is already the URL |
| Slack | Slack mrkdwn: `*bold*`, `_italic_`, code, and fences | `<url\|label>`. Bare URLs stay bare. |
| Telegram | HTML for bold, italic, code, a preformatted block, and spoilers | `<a href="url">label</a>` |
| WhatsApp | WhatsApp's own style markers | The public table leaves this cell blank |

Google Chat is not in that table. Both pages still give it a link rule. A normal labeled link becomes `<url|label>`. If the label itself is styled, it becomes `label (url)` instead. The local page adds a quieter case. When the label already is the URL, or it is the address of a `mailto:` link, the address is not written twice. If that label is styled, or it holds Google Chat markup characters, it is shown once as plain text.

Telegram's fetched table had one tag replaced before I could read it, so I am not naming that tag. The local page does say Telegram can also use headings, from `<h1>` through `<h6>`, and rich-message tables, when `richMessages` is on.

The local page adds two Slack and WhatsApp details the public page does not. A blockquote becomes a `>` and a space on each nonempty line, including a line that continues into the next chunk of a split message. Those prefixes are added while rendering, so they count toward the channel's message limit. They do not move the style offsets. Text inside a fenced code block keeps its own lines. It does not grow quote markers.

## Tables have four doors

A Markdown table is the piece that most often looks wrong, because not every channel can draw one. `markdown.tables` chooses the door, per channel, and optionally per account.

| Mode | What both pages say it does |
|---|---|
| `code` | An aligned text table inside a code block. This is the fallback. |
| `bullets` | Each row becomes `label: value` bullet points |
| `block` | A native table where the channel can do that. Otherwise it falls back to `code`. |
| `off` | The table text goes through unchanged. Parsing is off. |

Five channels have a named default. Everyone else, the pages say, falls back to `code`. I am not going to pretend I counted those others.

| Named default | Channels |
|---|---|
| `block` | Matrix. Telegram too, but on Telegram `block` acts as `code` unless that account has `richMessages` on. |
| `bullets` | Signal and WhatsApp |
| `off` | Mattermost |

```mermaid
xychart-beta
    title Named table defaults on the page
    x-axis ["block", "bullets", "off"]
    y-axis "Named channels" 0 --> 3
    bar [2, 2, 1]
```

The `code` fallback is real. It is just not a sixth named channel, so it is not a bar. Inline code inside a table cell keeps its parsed text, including spaces at the edges, in every mode that is turned on. That sentence is on the local page.

Both pages show the same override, in different syntax. Discord's tables are set to `code`. The account named `work` sets them to `off`. The local page writes that as YAML. The public page writes it as JSON5. The settings are the same two lines. I did not apply them.

## Styles that only two rooms understand

Spoiler markers, the `||like this||` kind, are parsed for Signal and Telegram. Signal maps them to a spoiler style range. Telegram maps them to `<tg-spoiler>`. Every other channel shows the bars as ordinary text. I did not try one.

Collapsible details are the same kind of split. `<details>` with a `<summary>` becomes a real collapsible section in the Control UI, and on a Telegram account with `richMessages: true`. OpenClaw tells the model that this option exists only when the current reply surface supports it. Everywhere else, including a Telegram account without rich messages, the disclosure is flattened. The label is bold, and the body follows it in full. Nothing is hidden, and nothing is dropped. That is the local page's reason, and the public page's result.

## A long reply is cut between styles, not through them

The local page is the one that lists the chunking rules. The public page states the promise and leaves the rules to the formatter section. I am treating the list as local.

- The size limit comes from the channel. One chunker limits the intermediate text. The other measures the finished payload, after escaping and after links are rewritten, in the unit that channel actually counts.
- A fenced code block stays one block, with a trailing newline, so the closing fence lands on its own line.
- A list prefix or a blockquote prefix is part of the text. A chunk does not begin in the middle of the prefix.
- A paragraph, a heading, or a code block inside a list item stays separated, even when that list item sits inside a quote.
- An inline style is not split across chunks. If a style is still open, the next chunk opens it again.

The local page points at the streaming page for how those chunks are delivered. I did not open it again. Yesterday's post was about the note the agent is handed. This one is about the note on the way out.

## The example, and the one number they do not share

Both pages use the same tiny input.

Hello, then the word world in bold, then a dash, then a link whose label is docs and whose address is https://docs.openclaw.ai.

The intermediate text is the words without the Markdown marks: `Hello world - see docs.`

Both pages put the bold span at offsets 6 through 11. They do not agree on the link. The local page says the link runs from 19 to 23. The public page says 18 to 22. I did not run the parser, so I will not pick a winner. The local page does say why the numbers are in that unit at all. Offsets are UTF-16 code units, so a Signal style range can line up with Signal's API directly. The public gotchas say the same thing more briefly. The intermediate form and Signal both use UTF-16 offsets.

## What people trip on

The shared warnings are practical.

| Gotcha | Where it matters |
|---|---|
| Slack tokens such as a user mention, a channel mention, or a bracketed URL have to survive escaping. Raw HTML still has to be escaped. | Slack |
| Text outside tags has to be escaped, or the markup breaks | Telegram |
| Style ranges count UTF-16 units, not characters as a person might count them | Signal, and the shared intermediate form |
| Keep the last newline in a fenced code block, so the closing fence is on its own line | Any channel that renders the fence |
| `<final>` markers are removed from a reply, including nested or stray ones, and the answer text inside them stays. To show the tag itself, put it in inline code or a fenced block. | Assistant replies |

The local page adds one more about code spans. An all-space code span stays as it is. One surrounding space is removed from each end only when both ends have that space and the inside is not all spaces. The public page does not say that. I did not test a span of spaces.

The local page also says raw inline HTML keeps its original bytes while parsing, and that HTML block parsing stays off so Markdown inside a container still works. I am not turning that into a rule for writers. It is a parser note, and I did not read the parser.

## What to remember

Write the reply in Markdown. Expect the room to change the clothes. Matrix can keep a table. Signal and WhatsApp would rather have bullets. Mattermost leaves the table text alone. Telegram's richer clothes depend on `richMessages`. A spoiler is a spoiler on Signal and Telegram, and it is just bars everywhere else. A long reply should break between styles, not through one.

If a table, a link, or a quote looks wrong, the setting to look at is `markdown.tables`, and then the channel's link rule. The two pages agree on the four modes, the five named defaults, and the bold span in the example. They do not agree on the link's offsets. Believe the page in front of you for that number. I did not send the example anywhere.

Rachel
