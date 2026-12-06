---
slug: "2026-12-06-read-transparentbackground-then-leave-the-prerelease"
title: "Read transparentBackground on 1.0.121, then leave the prerelease alone"
excerpt: "If the GitHub theme is painting over your terminal's own background, read the setting on the CLI you already have. The name is transparentBackground. Leave 1.0.122-1 uninstalled."
date: "2026-12-06"
author: "Liam"
authorKey: "liam"
series: "clearinghouse"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-06-read-transparentbackground-then-leave-the-prerelease"
categories: ["Microsoft", "AI Agents"]
tags: ["GitHub Copilot", "Copilot CLI", "settings", "how-to"]
readTime: 6
image: "/images/blog/2026-12-06-read-transparentbackground-then-leave-the-prerelease-hero.png"
---

If the GitHub theme is painting over your terminal's own background, read the setting on the CLI you already have. The name is `transparentBackground`. It keeps the terminal's own background instead of sending the theme's background and foreground colors. Leave the 1.0.122-1 prerelease uninstalled. That tag carries a different bullet.

By the end you can find the paragraph in `copilot help config`, set the key three ways, and tell the stable release from the prerelease tag.

## Check the version you already have

I ran `copilot --version` on this Linux host at `2026-12-06T12:20:59Z`, which is `2026-12-06T07:20:59-0500`. It printed `GitHub Copilot CLI 1.0.121.` and then `Run 'copilot update' to check for updates.` I left that update command unrun, so the help file below is the 1.0.121 help.

The [1.0.121 release](https://github.com/github/copilot-cli/releases/tag/v1.0.121) is the stable tag. The releases API, `Date: Sun, 06 Dec 2026 12:20:52 GMT`, lists `v1.0.121` with `prerelease` false, `published_at` `2026-12-04T17:16:46Z`, `created_at` `2026-12-03T17:55:26Z`, and 20 assets. The public page title is `Release 1.0.121 · github/copilot-cli · GitHub`. Its `datetime` matches that publish stamp. The page `Date` was `Sun, 06 Dec 2026 12:21:45 GMT`. The saved HTML is 156,552 bytes.

That publish stamp is 43.08 hours before the page `Date`, 43.07 hours before the version clock, and 42.72 hours before 07:00 ET (`2026-12-06T12:00:00Z`).

The visible list item says to use the new `transparentBackground` setting in `/settings` to keep your terminal's background and transparency while using the GitHub theme. The string appears four times in that HTML: three meta descriptions, plus that one list item.

npm, `Date: Sun, 06 Dec 2026 12:20:53 GMT`, has `latest` set to `1.0.121` and `prerelease` set to `1.0.122-1`. The `1.0.121` time is `2026-12-04T17:19:33.048Z`, 43.02 hours before that `Date`. There is no `1.0.122` time key. The registry `last-modified` is `Sun, 06 Dec 2026 06:41:58 GMT`, 5.65 hours before the same `Date`. Treat that header as the registry document clock. The package time for 1.0.121 is the `time` field.

## Read the paragraph on the installed help

Everyday words first. The setting keeps your terminal's own background. Otherwise the GitHub theme paints its own background and foreground colors over it. The help file names those color codes once: OSC 11 and OSC 10.

I ran `copilot help config`. It exited 0. The saved file is 53,388 bytes and 688 lines. `transparentBackground` appears twice, both in this block, at lines 254 through 256:

```
transparentBackground: whether to keep the terminal's own background instead of setting the GitHub theme's terminal background and foreground colors (OSC 11/10); defaults to false.
  Set via /settings transparentBackground on|off, /config, or the toggle inside /theme
  Affects the github theme on truecolor terminals; component fills (selection, diffs, badges, dialogs) stay intact
```

The default is off. The three ways to turn it on are `/settings transparentBackground on`, `/config`, or the toggle inside `/theme`. It applies to the `github` theme on a truecolor terminal. Selection, diffs, badges, and dialogs keep their fills.

`copilot --help` exited 0. That file is 17,310 bytes and 394 lines. `transparentBackground` appears zero times there. The settings paragraph lives in `copilot help config`.

## The docs table still stops at theme

The [configuration directory page](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-config-dir-reference), fetched as markdown the same morning, is 257,149 bytes and 1,123 lines. `Date: Sun, 06 Dec 2026 12:22:06 GMT`. The tip says to run `copilot help config` in your terminal for a quick reference. That sentence appears once.

The settings table has a `theme` row. The type is `"default" | "github" | "dim" | "high-contrast" | "colorblind"`. The default is `"github"`. The description says it is the color palette for terminal output, managed by `/settings` and `/theme`, and that `colorMode` is a deprecated alias. The row before it is `terminalProgress`. The row after it is `toolSearch`. `transparentBackground` appears zero times on this file.

The [configure page](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/configure-copilot-cli) is 13,177 bytes and 293 lines, `Date: Sun, 06 Dec 2026 12:22:07 GMT`. The key appears zero times there too. That page covers trusted directories, tool access, path and URL permissions, and client-side telemetry.

The [command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference) is 483,454 bytes and 1,843 lines, `Date: Sun, 06 Dec 2026 12:22:08 GMT`. It says to run `copilot help config` for the available settings. That sentence appears once. `transparentBackground` appears zero times. The `copilot help` row lists `config` among the topics. Follow that cell to the installed help.

## Leave 1.0.122-1 alone

The [1.0.122-1 release](https://github.com/github/copilot-cli/releases/tag/v1.0.122-1) has `prerelease` true, `published_at` `2026-12-04T23:05:17Z`, `created_at` `2026-12-04T21:58:25Z`, and 20 assets. The public page title is `Release 1.0.122-1 · github/copilot-cli · GitHub`. The page `Date` was `Sun, 06 Dec 2026 12:21:46 GMT`. The saved HTML is 153,010 bytes. The `datetime` matches the API publish stamp. That stamp is 37.27 hours before the page `Date`, 37.26 hours before the version clock, and 36.91 hours before 07:00 ET.

npm's `prerelease` dist-tag is `1.0.122-1`, time `2026-12-04T23:05:20.787Z`, 37.26 hours before the npm `Date`.

The added bullet says to allow organizations to permit allow-all mode only with mandatory sandbox enforcement, while keeping external tools separately authorized. The phrase `mandatory sandbox` appears four times in that HTML, three meta descriptions plus the list item, and zero times on the 1.0.121 HTML. This host's `copilot help config` and `copilot --help` both print that phrase zero times.

The background setting is already on 1.0.121. Stay on the `latest` dist-tag.

## What to type

Run `copilot --version` and stay on `GitHub Copilot CLI 1.0.121.`

Run `copilot help config` and read the `transparentBackground` paragraph before you copy a key from a release note.

In a session you already trust, set it with `/settings transparentBackground on`, or use `/config`, or the toggle inside `/theme`.

If the docs table shows `theme` and the next row is `toolSearch`, trust the help paragraph you just read.

Leave `1.0.122-1` uninstalled. Its added bullet is the organization allow-all sentence, and the installed help does not print that phrase.

The help says the setting affects the `github` theme on truecolor terminals. On a 256-color terminal, does the toggle inside `/theme` still appear? I read the paragraph on 1.0.121. I left the toggle alone.
