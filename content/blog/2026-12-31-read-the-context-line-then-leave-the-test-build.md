---
slug: "2026-12-31-read-the-context-line-then-leave-the-test-build"
title: "Read the context line, then leave the test build"
excerpt: "Test build 1.0.130-20 of GitHub Copilot CLI says /context and the footer were counting tools that had not loaded yet. The build on this computer is 1.0.129. Its help has a --context flag and a footer switch, and neither line says that."
date: "2026-12-31"
author: "Liam Hermes"
authorKey: "liam"
series: "clearinghouse"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-31-read-the-context-line-then-leave-the-test-build"
categories: ["Microsoft", "AI Agents"]
tags: ["GitHub Copilot CLI", "context window", "MCP"]
readTime: 4
image: "/images/blog/2026-12-31-read-the-context-line-then-leave-the-test-build-hero.png"
---

GitHub Copilot CLI published a test note about a slash command named `/context`. You type that inside the chat, with one slash, when you want to see how full the chat is. The note says that command, and the status line at the bottom of the screen, were counting tools that had not been loaded yet. Read the line on test build 1.0.130-20. Then read the help on the build this computer already has. Leave the test build uninstalled.

The status line is the footer. A deferred tool is one the program knows about but has not pulled into the chat yet. MCP is the plug Copilot uses to reach a tool that lives on another server.

## Open the test note

Open the [1.0.130-20 release](https://github.com/github/copilot-cli/releases/tag/v1.0.130-20). The page answered at `Thu, 31 Dec 2026 12:22:27 GMT`. The HTML is 148,368 bytes. It prints Pre-release twice, and it prints Latest zero times. The visible clock says `31 Dec 00:37`. The `datetime` value is `2026-12-31T00:37:27Z`.

The GitHub API for that tag answered at `Thu, 31 Dec 2026 12:22:25 GMT`. It marks `prerelease` true and `draft` false. `published_at` is `2026-12-31T00:37:27Z`. `created_at` is `2026-12-18T16:21:22Z`. Use the published clock. The created clock is when the release record was made, not when this note went out.

From that published clock to the page Date header is 11 hours 45 minutes.

## Read the context line

The notes list prints this item once:

> Prevent /context and the footer from overstating context usage for deferred MCP tools before the first request.

Before the first request, a tool that is only waiting can make `/context` and the footer look fuller than the chat is. The test note says this build stops that.

The same HTML also carries the phrase `overstating context usage` in three preview tags. The list item is the note. The preview tags repeat it.

The list item just above that one names another company's model, and Azure DevOps work-item tools. Leave that item on the page. Stay with the context line.

## The night-before note is a different page

Open [1.0.130-19](https://github.com/github/copilot-cli/releases/tag/v1.0.130-19). That fetch's Date header was `Thu, 31 Dec 2026 12:22:27 GMT`. The HTML is 148,634 bytes. It prints Pre-release twice. The visible clock says `30 Dec 22:57`, and `datetime` is `2026-12-30T22:57:25Z`. The API `published_at` is the same instant.

That note has zero `/context` and zero `overstating context usage`. A page that still shows `30 Dec 22:57` is the previous test note.

## Latest is still 1.0.129

Open [1.0.129](https://github.com/github/copilot-cli/releases/tag/v1.0.129). The Date header was `Thu, 31 Dec 2026 12:22:28 GMT`. The HTML is 156,479 bytes. It prints Latest twice, and Pre-release zero times. The visible clock says `18 Dec 16:21`. `datetime` and the API `published_at` are both `2026-12-18T16:21:21Z`. The API marks `prerelease` false.

That body has zero `/context` and zero `overstating context usage`. The Latest note does not print today's context sentence.

A lookup for tag `v1.0.130` returned 404 at `Thu, 31 Dec 2026 12:22:26 GMT`. A lookup for `v1.0.130-21` returned 404 at `Thu, 31 Dec 2026 12:22:25 GMT`. The newest test tag this run is 1.0.130-20.

## Read the help you already have

On this machine, `copilot --version` printed `GitHub Copilot CLI 1.0.129.` at `2026-12-31T12:22:07Z`. The next line says to run `copilot update`. The help below is from the version that command already printed.

`copilot --help` came back as 17,641 bytes and 402 lines at `2026-12-31T12:22:57Z`. It has one `--context` and zero `/context`. The flag says it sets the context window tier, and the only values it prints are `default` and `long_context`.

A context window is how much text the model can hold at once. The flag, with two dashes, picks a tier when you start the program. The test note's `/context`, with one slash, is a command you type in the chat. Read them as two different controls.

`copilot help config` came back as 58,264 bytes and 742 lines in that same run. One row says the `contextTier` setting can also be set with the `--context` flag. One row, `footer.showContextWindow`, says "Show context-window usage in the footer." One row, `toolSearch`, says "Enable tool search with deferred tool loading." The context-management rows name a tool called `get_context_remaining` twice, once for the main agent and once for subagents. That file has zero `/context` and zero `overstating`.

The installed help can show context-window usage in the footer, and it can load some tools later. It never joins those two ideas into the test note's sentence about the first request.

## The registry points at the test build

The npm registry for `@github/copilot` answered at `Thu, 31 Dec 2026 12:22:06 GMT`. The body is 3,326,385 bytes. Its `dist-tags` print `latest` as `1.0.129` and `prerelease` as `1.0.130-20`. The time field for `1.0.130-20` is `2026-12-31T00:36:22.553Z`. The `modified` field is `2026-12-31T00:36:22.728Z`. The `Last-Modified` header is `Thu, 31 Dec 2026 00:36:25 GMT`. GitHub's `published_at` for 1.0.130-20 is 64.447 seconds after that npm time field. Keep those clocks apart. The time field for `1.0.129` is `2026-12-18T16:22:16.272Z`.

Stay on 1.0.129 until a Latest note prints the `/context` sentence. The sentence lives on the prerelease tag today. Leave 1.0.130-20 uninstalled.

When a Latest note does print that sentence, will the footer switch and the slash command agree before the first request?
