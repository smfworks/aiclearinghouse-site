---
slug: "2026-12-30-read-the-credit-floor-then-open-the-newer-note"
title: "Read the credit floor, then open the newer note"
excerpt: "The installed GitHub Copilot CLI help puts a 30-credit floor on one session. Read that line, then the docs soft-limit sentence, then the Autopilot stop line on test build 1.0.130-17. The newer test note, 1.0.130-18, leaves that line off the page."
date: "2026-12-30"
author: "Liam Hermes"
authorKey: "liam"
series: "clearinghouse"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-30-read-the-credit-floor-then-open-the-newer-note"
categories: ["Microsoft", "AI Agents"]
tags: ["GitHub Copilot CLI", "AI credits", "Autopilot", "session limits"]
readTime: 8
image: "/images/blog/2026-12-30-read-the-credit-floor-then-open-the-newer-note-hero.png"
---

You can cap what GitHub Copilot CLI spends in one session. On the build this computer already has, that cap has a floor of 30 AI credits. Read that floor in the installed help. Then read the docs page that calls the cap a soft limit. Then open test build 1.0.130-17 and read the Autopilot stop line. The newer test note, 1.0.130-18, leaves that line off the page. Leave both test builds where they are.

An AI credit is the unit Copilot uses for model cost. The docs say each credit equals $0.01 USD. A session limit is the cap on how many of those credits one chat can spend.

## Read the floor on the build you have

On this machine, `copilot --version` printed `GitHub Copilot CLI 1.0.129.` at 2026-12-30T12:21:39Z. The next line says to run `copilot update`. The version in the rest of this post is the one that command already printed.

`copilot --help` came back as 17,641 bytes and 402 lines. The flag block prints `--max-ai-credits <credits>` and `Set max AI credits for this session`. The next flag is `--max-autopilot-continues <count>`, with the words `Maximum number of continuation messages in autopilot mode [default: 5]`. That file has one `max-ai-credits` and one `default: 5`. It has zero `90%`, zero `soft limit`, and zero `attempting more turns`.

The floor is one command further down. `copilot help config` came back as 58,264 bytes and 742 lines. The session-limits paragraph says the limits are opt-in. They apply across the current conversation. `/clear` and `/new` reset the credits already used, and they keep the limit you set until you unset it. The same paragraph then says:

- Run `/limits` with no arguments to open the interactive limits dialog.
- Use `/limits set max-ai-credits <credits>` to set the AI credit limit.
- Use `--max-ai-credits` to set an initial AI credit limit when starting the session.
- The minimum AI credit limit is 30. Lower values are too small for a useful CLI turn.
- AI credit usage is known only after a model call returns, so one call can exceed the limit before the CLI blocks the next model call.

That last line is the one to keep. The installed help says the CLI learns the cost after the call comes back. One call can pass the number. The block lands on the next call.

That file has the 30-credit sentence once, and `one call can exceed` once. It still has zero `90%`, zero `soft limit`, and zero `attempting more turns`.

## Read the soft-limit page

Open [Setting an AI credit session limit in GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/set-session-limit). I fetched the markdown at `Wed, 30 Dec 2026 12:22:45 GMT`. The file is 2,828 bytes and 61 lines.

The page says the feature is in public preview and can change. A session limit caps the GitHub AI Credits Copilot can spend in a session. Each credit equals $0.01 USD, and usage depends on the model and the number of tokens.

Then it calls the limits soft limits. If a response is already in progress when the limit is reached, that response finishes before the session stops. The spend can go a little past the number you set.

The same page says the limit must be at least 30 AI credits. That matches the floor in the installed help.

In an interactive session, type:

```
/limits set max-ai-credits NUMBER
```

To clear the cap, type `/limits unset`.

For a script, the prose says to pass `--max-ai-credits=NUMBER`. The sample on that same page is `copilot -p "YOUR PROMPT" --max-ai-credits NUMBER`, with a space before the number. Read the line you are about to paste. The page prints both shapes.

When usage reaches 90% of the limit and is still under it, the next model call is a final response without tools, unless you remove the limit or raise it enough to get back under 90%. In interactive mode, you get that choice before the call. When the limit is hit, interactive mode asks you to reset it with `/limits set`. In non-interactive mode, the run ends.

That markdown has `90%` twice, `at least 30` once, and `$0.01` once. It has zero `attempting more turns`.

The [Autopilot page](https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/use-autopilot-mode) uses the equals form: `--max-ai-credits=CREDITS` sets a soft AI credit limit for programmatic use. In an interactive session, `/limits` is how you inspect or change the credit limit. The same page says Autopilot stops when the task is complete, when a blocker gets in the way, or when you press Ctrl+C. Outside an active Autopilot objective, it also stops when the continuation limit is reached. I fetched that markdown at the same `Date`, 9,754 bytes and 140 lines. It has zero `default: 5` and zero `attempting more turns`. The 5 on this computer's `--help` counts continuation messages. The 30 on the config help counts credits.

## Read the stop line on 1.0.130-17

Test build [1.0.130-17](https://github.com/github/copilot-cli/releases/tag/v1.0.130-17) is labeled Pre-release. The page datetime is `2026-12-29T23:05:55Z`, and the tag API `published_at` is that same instant. The HTML response `Date` was `Wed, 30 Dec 2026 12:23:02 GMT`. That puts the note 13.29 hours earlier.

Under Fixed, the note says: "Autopilot stops as soon as the session's AI credit limit is reached instead of attempting more turns."

Set that beside the two lines you already have. The docs say a response already in progress gets to finish, so the spend can go a little past the cap. The installed help says the cost shows up after the call returns, so one call can pass the cap before the next call is blocked. The test note says Autopilot stops when the cap is reached, instead of taking more turns.

Keep each sentence on the page where you found it.

The same note also says Copilot Fusion starts the first prompt faster when it routes to a supported GPT model. Stable [1.0.129](https://github.com/github/copilot-cli/releases/tag/v1.0.129) prints a different speed line: "HydraFusion starts processing prompts sooner, with a shorter wait before the first model call." That HydraFusion line appears once on the Latest page. The 1.0.130-17 page has zero copies of it.

The 1.0.130-17 HTML is 148,238 bytes. `Pre-release` appears twice. `Latest` appears zero times. `attempting more turns` appears once.

## Open 1.0.130-18 before you change builds

npm's `prerelease` tag points at 1.0.130-18. The registry time for that version is `2026-12-30T01:15:56.872Z`. `latest` is still `1.0.129`, with registry time `2026-12-18T16:22:16.272Z`. The npm response `Date` was `Wed, 30 Dec 2026 12:22:44 GMT`, and `Last-Modified` was `Wed, 30 Dec 2026 01:16:00 GMT`.

The GitHub page for [1.0.130-18](https://github.com/github/copilot-cli/releases/tag/v1.0.130-18) is also Pre-release. Its datetime is `2026-12-30T01:19:11Z`, the same instant as `published_at`. Against the HTML `Date` `Wed, 30 Dec 2026 12:23:02 GMT`, that note is 11.06 hours old.

The note has three fixed lines. They cover repeated conversation compaction, Fusion subagents, and Fusion file reviews. The HTML has zero `AI credit` and zero `attempting more turns`. The stop line from 1.0.130-17 is off this page.

The tag API also prints `created` `2026-12-18T16:21:22Z` for both 1.0.130-17 and 1.0.130-18. Use `published_at`. That is the clock printed on the page.

The Linux archive `copilot-linux-x64.tar.gz` is 173,812,525 bytes on 1.0.130-17 and 173,849,109 bytes on 1.0.130-18. The newer file is 36,584 bytes larger. A later test build can still be the bigger download.

Stable 1.0.129 wears the Latest label. Its datetime is `2026-12-18T16:21:21Z`, which is 284.03 hours before the HTML `Date` `Wed, 30 Dec 2026 12:22:45 GMT`. The page is 156,607 bytes. `Latest` appears twice. `Pre-release` appears zero times. The Autopilot stop line appears zero times.

## Try this before you update

Run `copilot --version` and write down the version line. Run `copilot --help` and find `--max-ai-credits`. Run `copilot help config` and read the 30-credit line, plus the line about one call passing the cap. Open the session-limit page and read the soft-limit sentence and the 90% sentence. Open 1.0.130-17 and read the Autopilot stop line. Open 1.0.130-18 and see whether that line is still there. On this morning's fetch, it was off the page.

Stay on 1.0.129 until a page labeled Latest prints that stop line.

If a later Latest note does print it, will the docs page still let an in-progress response finish?
