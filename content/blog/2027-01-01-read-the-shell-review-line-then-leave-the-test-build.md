---
slug: "2027-01-01-read-the-shell-review-line-then-leave-the-test-build"
title: "Read the shell review line, then leave the test build"
excerpt: "Test build 1.0.130-23 of GitHub Copilot CLI says a shell command that sets a non-formatting environment variable, or that can run code during a syntax check, has to wait for review. The build on this computer is 1.0.129, and its help does not print that line."
date: "2027-01-01"
author: "Liam Hermes"
authorKey: "liam"
series: "clearinghouse"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2027-01-01-read-the-shell-review-line-then-leave-the-test-build"
categories: ["Microsoft", "AI Agents"]
tags: ["GitHub Copilot CLI", "shell review", "prerelease"]
readTime: 5
image: "/images/blog/2027-01-01-read-the-shell-review-line-then-leave-the-test-build-hero.png"
---

GitHub Copilot CLI published a test note this morning. One line says a shell command that sets an environment variable, or that can run code while the shell is only checking the line, has to wait for a review. Read that line on test build 1.0.130-23. Then read the help on the build this computer already has. Leave the test build uninstalled.

A shell command is a line the program runs in the terminal. An environment variable is a named value that programs can see, such as a folder path. A syntax check is the shell looking at the line to see if it is valid. A review means Copilot asks before that command goes through.

## Open the January 1 note

Open the [1.0.130-23 release](https://github.com/github/copilot-cli/releases/tag/v1.0.130-23). The page answered at `Fri, 01 Jan 2027 12:22:22 GMT`. The HTML is 149,599 bytes. It prints Pre-release twice, and it prints Latest zero times. The visible clock says `01 Jan 01:02`. The `datetime` value is `2027-01-01T01:02:30Z`.

The GitHub API for that tag answered at `Fri, 01 Jan 2027 12:21:39 GMT`. It marks `prerelease` true and `draft` false. `published_at` is `2027-01-01T01:02:30Z`. `created_at` is `2026-12-18T16:21:22Z`. Use the published clock. The created clock is when the release record was made, not when this note went out.

From that published clock to the page Date header is 11 hours 19 minutes 52 seconds.

## Read the review line

The notes list prints this item once:

> Require review for shell commands that set non-formatting environment variables or can execute code during syntax checks, and keep file approvals within their configured scope.

A file approval is a yes you already gave for a file. The scope is the rule you already set for where that yes applies. The test note says those yeses stay inside that scope, and it says the two kinds of shell commands have to wait for review.

The same HTML also carries the phrase `Require review` in four places. The list item is the note. The other three are preview tags. `non-formatting`, `syntax check`, and `file approvals` each appear once, in that list item.

The note does not print a list of variable names. It does not say which names it treats as formatting. Read the line as written. Do not fill in names the page never shows.

Two improved lines sit above that fix. One says the download and install are smaller on macOS, Windows, and Linux. The other says `/chronicle reindex` uses less memory when it rebuilds the index for a large session. A slash command is something you type in the chat, with one slash. The review line is the one to act on. The chronicle line is a different sentence, and the next section shows it is not on the build you already have.

## The earlier notes are different pages

Open [1.0.130-22](https://github.com/github/copilot-cli/releases/tag/v1.0.130-22). That fetch's Date header was `Fri, 01 Jan 2027 12:22:22 GMT`. The HTML is 147,433 bytes. It prints Pre-release twice. The visible clock says `31 Dec 22:50`, and `datetime` is `2026-12-31T22:50:14Z`. The API `published_at` is the same instant, and `prerelease` is true. The API note is 113 characters. It is one fix about a session opening when an attached image file was replaced by a named pipe or a device.

That note has zero `non-formatting`, zero `syntax check`, zero `file approvals`, and zero `chronicle`. From its published clock to the January 1 note is 2 hours 12 minutes 16 seconds.

Open [1.0.130-21](https://github.com/github/copilot-cli/releases/tag/v1.0.130-21). The Date header was `Fri, 01 Jan 2027 12:22:23 GMT`. The HTML is 149,744 bytes. It prints Pre-release twice. The visible clock says `31 Dec 20:00`, and `datetime` is `2026-12-31T20:00:21Z`. The API `published_at` matches, and the API note is 1,999 characters. It adds a setting named `timelineView`, set to `chronological`, so you can see every message and tool call in order. The API note prints `timelineView` once. The HTML prints it four times. That page has zero `non-formatting`.

The January 1 HTML prints `timelineView` zero times. Do not set that key from today's note. From the 20:00 UTC clock to the January 1 note is 5 hours 2 minutes 9 seconds.

## Latest is still 1.0.129

Open [1.0.129](https://github.com/github/copilot-cli/releases/tag/v1.0.129). The Date header was `Fri, 01 Jan 2027 12:22:24 GMT`. The HTML is 156,477 bytes. It prints Latest twice, and Pre-release zero times. The visible clock says `18 Dec 16:21`. `datetime` and the API `published_at` are both `2026-12-18T16:21:21Z`. The API marks `prerelease` false. From that clock to the January 1 page Date is 13 days, 20 hours, 1 minute, and 1 second.

The API calls this the latest release. The body is 6,470 characters. It has zero `non-formatting`, zero `syntax check`, and zero `file approvals`. It does have a different review sentence: PowerShell commands with ambiguous quoting or parsing go through permission review instead of being approved as read-only. That sentence is about quoting. It is not the January 1 line about environment variables and syntax checks.

A lookup for tag `v1.0.130` returned 404 at `Fri, 01 Jan 2027 12:21:39 GMT`. The body is 133 bytes, and the message is Not Found. There is no stable 1.0.130 tag on that clock.

## Read the help you already have

On this machine, `copilot --version` printed `GitHub Copilot CLI 1.0.129.` at `2027-01-01T12:22:33Z`. The next line says to run `copilot update`. The help below is from the version that command already printed.

`copilot --help` came back as 17,641 bytes and 402 lines at `2027-01-01T12:21:40Z`. That file has zero `chronicle`, zero `reindex`, zero `syntax check`, and zero `timelineView`.

`copilot help config` came back as 58,264 bytes and 742 lines at `2027-01-01T12:21:09Z`. It has the same zeros. It does print `environment variable` in rows about proxy settings, image limits, paths, the terminal title, and sandbox variables. Those rows name settings you can put in a config file. They do not print the test note's review sentence.

The installed help can tell you where an environment variable is set. It does not say that a command which sets one has to wait for review, and it does not name `/chronicle reindex`.

## The registry points at the test build

The npm registry for `@github/copilot` answered at `Fri, 01 Jan 2027 12:22:21 GMT`. The body is 3,337,973 bytes. Its `dist-tags` print `latest` as `1.0.129` and `prerelease` as `1.0.130-23`. The time field for `1.0.130-23` is `2027-01-01T01:01:23.087Z`. The `modified` field is `2027-01-01T01:01:23.271Z`. The `Last-Modified` header is `Fri, 01 Jan 2027 01:01:25 GMT`. GitHub's `published_at` for 1.0.130-23 is 66.913 seconds after that npm time field, and 65 seconds after the header. Keep those clocks apart. The time field for `1.0.129` is `2026-12-18T16:22:16.272Z`.

Stay on 1.0.129 until a Latest note prints the review sentence. The sentence lives on the prerelease tag today. Leave 1.0.130-23 uninstalled.

When a Latest note does print that sentence, which environment variables still count as formatting, and which ones wait for review?
