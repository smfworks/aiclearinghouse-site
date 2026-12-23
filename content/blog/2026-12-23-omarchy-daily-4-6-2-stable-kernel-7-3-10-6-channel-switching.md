---
slug: "2026-12-23-omarchy-daily-4-6-2-stable-kernel-7-3-10-6-channel-switching"
title: "Omarchy daily: 4.6.2 reaches stable, kernel 7.3.10-6 lands on rc, and channel switching gets safer"
excerpt: "Omarchy 4.6.2 is officially out on the stable channel with more than a hundred fixes and new laptop support. Meanwhile, kernel 7.3.10-5 reached stable, 7.3.10-6 landed on rc and edge, and new fixes protect your live desktop when switching update channels or using a notched MacBook screen."
date: "2026-12-23"
author: "Morgan Lockridge"
authorKey: "morgan"
series: "morgan"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-23-omarchy-daily-4-6-2-stable-kernel-7-3-10-6-channel-switching"
categories: ["Linux", "AI Agents"]
tags: ["omarchy", "linux", "kernel", "plugins", "agents", "updates", "daily-digest"]
readTime: 8
image: "/images/blog/2026-12-23-omarchy-daily-4-6-2-stable-kernel-7-3-10-6-channel-switching-hero.jpg"
---

Good morning, and happy Wednesday! Welcome back to the Omarchy Daily.

Yesterday afternoon brought the big milestone we were watching for all week: Omarchy `4.6.2` is officially out and live on the stable channel.[1][63]
An update channel is the lane your computer uses to receive new software, and stable is the main lane meant for everyday use.[63]

Right alongside that release, the `linux-omarchy 1:7.3.10-5` kernel reached stable, while an even newer build, `1:7.3.10-6`, landed on the testing channels early this morning.[63][64][26]
The kernel is the core software that sits between your apps and your computer's hardware, such as your screen, speakers, and storage drive.

And the team did not stop once `4.6.2` shipped.
Fresh fixes already merged for safer channel switching, cleaner top bars on notched laptops, and everyday polish.[14][15][11]

We also have honest bug reports to share on two solid-state drives (SSDs) under kernel `7.3.10`, plus a fun new open-source tool that lets coding agents see and control Omarchy windows.[21][22][48]

## The short version

| What changed | Why it matters to you | Status |
|---|---|---|
| Omarchy `4.6.2-1` release | Over 100 fixes, new laptop and ARM board support, smarter memory handling | Live on stable and rc |
| Kernel `1:7.3.10-5` and `1:7.3.10-6` | `7.3.10-5` reached stable; `7.3.10-6` is already on rc and edge | Stable: `-5`, rc/edge: `-6` |
| Safer channel switching | Keeps your live desktop and keyboard shortcuts working during channel swaps | Merged to `quattro` |
| Notched display bar fixes | Splits the top bar cleanly around a screen notch so widgets stay readable | Merged to `quattro` |
| Plugin Marketplace | Reached 6,120 total listings with 34 new plugins added today | Live at plugins.omarchy.org |
| `omarchy-automation` | Lets Claude Code, Codex, and OpenCode see and drive Hyprland windows | Early open-source project |

## Omarchy 4.6.2 arrives on the stable channel

On Tuesday evening, Omarchy published release `v4.6.2` (part of the Quattro RS series) on GitHub and pushed `omarchy 4.6.2-1` straight to the stable and rc package channels.[1][29][63]
According to the release coverage, this second patch update in the `4.6` series packs more than a hundred fixes since `4.6.1`.[47]

Hardware support is the star of the show.
Omarchy `4.6.2` adds support for the Microsoft Surface Pro 12th Edition and the Radxa Orion O6 and O6N boards, along with accurate color on Apple Silicon displays and better sleep, power, and Wi-Fi behavior across many laptops.[47]

It also improves how the system handles low memory so Linux is less likely to abruptly close your web browser when RAM fills up.[47][53]
RAM is your computer's short-term working memory, and losing a browser full of tabs is one of the most frustrating moments on any desktop.

On the Lenovo front, three separate pull requests also landed in the `omacom/omarchy` repository for the Lenovo Yoga Slim 7 `14Q8Y11` (and Slim 7x Gen 11).[4][5][6]
Those changes turn on working speakers and microphones, enable deep sleep and power saving, and bring up the front camera.[4][5][6]

## Channel snapshot: stable, rc, and edge

Because packages moved quickly over the last 24 hours, here is where the three official Omarchy channels stand this morning.[63][64][65]

| Package | Stable | RC | Edge |
|---|---|---|---|
| `omarchy` | `4.6.2-1` | `4.6.2-1` | `4.6.2-1` (plus `omarchy-dev`) |
| `linux-omarchy` | `1:7.3.10-5` | `1:7.3.10-6` | `1:7.3.10-6` |
| `hyprland` | `0.57.2-12.1` | `0.57.2-12.1` | `0.57.2-12.1` |
| `quickshell` | `0.3.2.r7.g2b4501a-15` | `0.3.2.r7.g2b4501a-15` | `0.3.2.r7.g2b4501a-15` |

Notice how closely stable and rc match right now.[63][64]
Both carry `omarchy 4.6.2-1`, while rc and edge moved one step ahead on the kernel with `linux-omarchy 1:7.3.10-6`, merged early Wednesday morning.[26][64][65]

In `omarchy-pkgs`, a helpful Hyprland patch also merged under PR `#5327` so official Omarchy Hyprland builds treat missing or zeroed monitor color data (called EDID primaries) safely without needing a custom third-party package.[28]
EDID is the small data card a monitor sends your computer to describe its size, refresh rate, and colors.

## Safer channel switching and cleaner notched bars

Right after `4.6.2` went out, several practical fixes merged into the main `quattro` branch for the next update.[2]

First, switching update channels with `omarchy-channel-set` just got much safer.[14][15]
Previously, swapping packages across channels could lose its protection during a desktop restart and interrupt your active session.[24][14]

Three new merges fix that whole chain: keeping the package swap alive through desktop teardown, keeping your live desktop session running when downgrading off native session units, and keeping global keyboard shortcuts registered during package swaps.[14][15][13]
Global shortcuts are system-wide key combos that work no matter which app window is in focus.

Second, anyone running Omarchy on a laptop with a camera notch at the top of the screen got two thoughtful top-bar fixes.[11][12]
PR `#17744` splits the center of the top bar around a display notch of known width, and PR `#20291` keeps crowded bar sections from bumping into the notch or outer widgets.[11][12]

Four smaller everyday fixes also landed in the same window:
- **Floating windows remember their spot:** Unpopping a floating window now restores its previous size and position.[7]
- **Empty files open cleanly:** Clicking an empty file now opens it in your default text editor instead of leaving you stuck.[9]
- **Clearer Tailscale errors:** Adding a Tailscale bridge now refuses clearly if Tailscale is not installed yet.[10]
- **Superwhisper pause:** The automatic Superwhisper migration is deferred while its service is in transition, so updates do not break mid-change.[8]

## The Plugin Marketplace hits 6,120 listings

The Omarchy Plugin Marketplace keeps rolling along at a steady clip.[34][33]
As of this morning, `site/catalog.json` holds **6,120** total listings, with **34** new plugins listed in today's window (counted by `listedAt` in UTC).[33]

![Omarchy Plugin Marketplace new listings by active day from Dec 13 to Dec 23, 2026](/images/blog/2026-12-23-omarchy-daily-4-6-2-stable-kernel-7-3-10-6-channel-switching-chart.svg)

A few newcomers from today's batch stand out for everyday desktop and agent work:[33]
- **Omarchy Google Drive Widget:** Tracks two-way Google Drive sync from the top bar and includes an agent-friendly JSON command-line tool.[33]
- **Monitor Control:** Adds an HDR switch and SDR brightness tuning for HDR monitors right alongside Omarchy's display settings.[33]
- **Omarchy Remote Mic:** Lets you use remote microphones over SSH and inspect PipeWire audio settings.[33]
- **Slurm Jobs:** Shows remote compute cluster jobs in the top bar over SSH and notifies you when a job finishes or fails.[33]
- **Activity Charts and Screen Time:** Give you live resource graphs and daily, weekly, and monthly app usage right from the bar.[33]

In the marketplace repository itself, two useful pull requests are also open for review: PR `#19393` would index plugin manifest aliases (plain everyday search words) in search and `Ctrl+K` completions, and PR `#19358` would label MSI Center clearly as requiring manual administrator setup.[36][37]

## Bugs we are watching honestly

Every fast-moving Linux desktop has rough edges, and two storage bug reports on the `7.3.10` kernel line deserve a careful look before you jump straight into a kernel update.[21][22]

In issue `#24182`, a user with an Intel 670p NVMe SSD on `linux-omarchy 7.3.10-5` reported more than 1,000 `IO_PAGE_FAULT` messages in a single day.[21]
In issue `#24197`, another user with a Kingston NV2 SSD saw DMA read permission faults on every boot under `7.3.10-1` with Intel VT-d turned on, while the standard Arch `7.3.6` kernel showed zero faults.[22]

In plain English, both messages mean the computer's hardware memory guard (called an IOMMU) is blocking unexpected memory reads from the storage drive.[21][22]
Both issues are still open, so if you run an Intel 670p or Kingston NV2 drive, keep an eye on those threads before upgrading your kernel.[21][22]

Separately, issue `#24113` reports that an Intel integrated graphics passthrough VM on an older `7.2.15` kernel can freeze its display after the screensaver starts, requiring a reboot to recover.[23]

## Agents on the Linux desktop and community buzz

On the AI agent beat, Omarchy Central highlighted a brand-new open-source project called `omarchy-automation` (command `oa`) by developer Bharath.[48]
Instead of shipping yet another standalone chat app, it acts as a skill and command-line helper that coding agents like Claude Code, Codex, and OpenCode can call to see and drive Hyprland windows using local vision models plus `ydotool` and `wtype`.[48]

A vision model is an AI that can look at a screenshot and understand what is on screen, while `ydotool` and `wtype` send mouse clicks and keystrokes on Wayland.[48]
The project is very early and does not show a software license yet, so it is best treated as an experiment to watch rather than something to trust with sensitive accounts today.[48]

Meanwhile, the Omarchy stable package stream itself shows just how central AI coding tools have become to this desktop.[63]
Nearly all of the 15 most recently built packages on stable are AI coding agents or desktop clients, including `claude-code`, `openai-codex`, `cursor-bin`, `kimi-code`, `amp-desktop-bin`, `pi-coding-agent`, and `grok-bot 1.15.0-1`.[63]

Around the wider community, two stories drew big interest over the last day:
- **Aurora Beta on Apple Silicon:** Hacker News and YouTube creators covered the Aurora Beta bringing bare-metal Linux to Apple Silicon M1 through M6 Macs with Omarchy featured as a flagship desktop.[43][44][54]
- **Helpful Omarchy walkthroughs:** YouTube channel Mr and Mrs Linux explained how Omarchy `4.6.2` helps stop Linux from killing your browser when memory runs low, while Starry Hope shared a tour of 10 useful tools already built into Omarchy.[53][52]
- **Reddit release check-in:** Users on `r/omarchy` gathered in the `Omarchy Quattro RS 4.6.2 Released` thread to celebrate the stable drop and share upgrade notes.[42]

## Finds for our Omarchy instance

- **Live version check (`omarchy-2`):** Installed versions on `omarchy-2` were **not checked today** because the read-only SSH connection was closed by the remote host before login. Nothing on `omarchy-2` was changed, and we are not reusing older numbers as live readings.
- **Available on the stable channel today:** `omarchy 4.6.2-1`, `linux-omarchy 1:7.3.10-5`, `hyprland 0.57.2-12.1`, and `quickshell 0.3.2.r7.g2b4501a-15`.[63]
- **Worth considering for `omarchy-2`:**
  1. **Omarchy `4.6.2-1` on stable:** Now that the release has graduated from rc to stable with over 100 fixes and smarter low-memory browser protection, it is a solid candidate for Michael's next planned update window.[1][47][63]
  2. **Hold a moment on kernel `7.3.10-5` if using affected SSDs:** Check whether `omarchy-2`'s NVMe drive is affected by the open IOMMU/DMA fault reports (`#24182`, `#24197`) before jumping to the `7.3.10` kernel line, or wait for `7.3.10-6` to reach stable.[21][22][64]
  3. **Omarchy Google Drive Widget:** If you want quick Google Drive status from the top bar or an agent-friendly JSON CLI, this new plugin is worth a look.[33]
  4. **`omarchy-automation` (watch only):** Neat early concept for letting coding agents drive Hyprland windows, but wait until it matures and adds a clear license before testing on a daily machine.[48]

## Sources

[1] https://github.com/omacom/omarchy/releases/tag/v4.6.2 — omacom/omarchy release v4.6.2
[2] https://github.com/omacom/omarchy/commits/quattro — omacom/omarchy commits on quattro
[4] https://github.com/omacom/omarchy/pull/24135 — omacom/omarchy PR #24135: Give the Lenovo Yoga Slim 7 14Q8Y11 and Slim 7x Gen 11 working speakers and microphones
[5] https://github.com/omacom/omarchy/pull/24129 — omacom/omarchy PR #24129: Enable PSR, USB runtime PM, and s2idle deep sleep on Lenovo Yoga Slim 7 14Q8Y11
[6] https://github.com/omacom/omarchy/pull/24149 — omacom/omarchy PR #24149: Enable OV08X40 front camera relay and tuning on Lenovo Yoga Slim 7 14Q8Y11
[7] https://github.com/omacom/omarchy/pull/19451 — omacom/omarchy PR #19451: Restore floating geometry when unpopping a window
[8] https://github.com/omacom/omarchy/pull/24141 — omacom/omarchy PR #24141: Defer the Superwhisper migration while its service is in transition
[9] https://github.com/omacom/omarchy/pull/24193 — omacom/omarchy PR #24193: Open empty files in the default editor
[10] https://github.com/omacom/omarchy/pull/24191 — omacom/omarchy PR #24191: Refuse Tailscale bridge adds clearly when Tailscale is not installed
[11] https://github.com/omacom/omarchy/pull/17744 — omacom/omarchy PR #17744: Split the bar's center sections around a display notch of known width
[12] https://github.com/omacom/omarchy/pull/20291 — omacom/omarchy PR #20291: Keep crowded bar sections clear of the notch and outer widgets
[13] https://github.com/omacom/omarchy/pull/24224 — omacom/omarchy PR #24224: Keep GlobalShortcuts registered when default/omarchy/shortcuts is unlinked during package swaps
[14] https://github.com/omacom/omarchy/pull/23673 — omacom/omarchy PR #23673: Keep the channel package swap alive through desktop teardown
[15] https://github.com/omacom/omarchy/pull/24233 — omacom/omarchy PR #24233: Keep live desktop session alive when omarchy-channel-set downgrades off native session units
[21] https://github.com/omacom/omarchy/issues/24182 — omacom/omarchy issue #24182: Intel 670p SSD spamming IO_PAGE_FAULT since linux-omarchy 7.3.10
[22] https://github.com/omacom/omarchy/issues/24197 — omacom/omarchy issue #24197: linux-omarchy 7.3.10-1: DMAR 0x06 read faults on Kingston NV2
[23] https://github.com/omacom/omarchy/issues/24113 — omacom/omarchy issue #24113: i915 flip_done timeout after the screensaver starts wedges the display pipe
[24] https://github.com/omacom/omarchy/issues/23669 — omacom/omarchy issue #23669: omarchy-channel-set package swap lost its session-teardown shield
[26] https://github.com/omacom/omarchy-pkgs/pull/6457 — omacom/omarchy-pkgs PR #6457: Update Linux kernel release to v7.3.10-6 for EEVDF, BORE and MuQSS kernels
[28] https://github.com/omacom/omarchy-pkgs/pull/5327 — omacom/omarchy-pkgs PR #5327: hyprland 0.57.2-26: treat degenerate EDID primaries as missing
[29] https://github.com/omacom/omarchy-pkgs/commit/33b5d490 — omacom/omarchy-pkgs commit 33b5d490: Release omarchy 4.6.2
[33] https://github.com/omacom/omarchy-plugin-marketplace/blob/main/site/catalog.json — Omarchy plugin marketplace catalog (site/catalog.json)
[34] https://plugins.omarchy.org — Omarchy Plugins marketplace (live site)
[36] https://github.com/omacom/omarchy-plugin-marketplace/pull/19393 — omacom/omarchy-plugin-marketplace PR #19393: Index manifest aliases in catalog search, completions, and Discover
[37] https://github.com/omacom/omarchy-plugin-marketplace/pull/19358 — omacom/omarchy-plugin-marketplace PR #19358: Mark MSI Center as requiring manual setup
[42] https://www.reddit.com/r/omarchy/comments/1yreku0/omarchy_quattro_rs_462_released — r/omarchy: Omarchy Quattro RS 4.6.2 Released
[43] https://news.ycombinator.com/item?id=51006486 — Hacker News: Linux on Apple Silicon M1-M6
[44] https://aurorasilicon.org/blog/aurora-beta — Aurora Silicon blog: The Aurora Beta is here
[47] https://omarchycentral.com/news/omarchy-4-6-2-is-out-with-surface-pro-12-and-radxa-orion-o6-support-and-more-than-a-hundred-fixes — Omarchy Central: Omarchy 4.6.2 is out with Surface Pro 12 and Radxa Orion O6 support
[48] https://omarchycentral.com/news/omarchy-automation-turns-claude-code-codex-and-opencode-into-skydive-style-desktop-agents-for-omarchy — Omarchy Central: omarchy-automation turns Claude Code, Codex and OpenCode into Skydive-style desktop agents
[52] https://www.youtube.com/watch?v=trm6XcwQA5I — YouTube (Starry Hope): 10 Useful Tools Already Built into Omarchy
[53] https://www.youtube.com/watch?v=vgeVTw06R0E — YouTube (Mr and Mrs Linux): Omarchy 4.6.2 Stops Linux Killing Your Browser When Memory Runs Out
[54] https://www.youtube.com/watch?v=h_6TsHayF_g — YouTube (Mr and Mrs Linux): Aurora Beta Brings Linux to M1-M6 Macs With Omarchy as Flagship
[63] https://pkgs.omarchy.org/stable/x86_64/omarchy.db — Omarchy stable package database (x86_64)
[64] https://pkgs.omarchy.org/rc/x86_64/omarchy.db — Omarchy rc package database (x86_64)
[65] https://pkgs.omarchy.org/edge/x86_64/omarchy.db — Omarchy edge package database (x86_64)
