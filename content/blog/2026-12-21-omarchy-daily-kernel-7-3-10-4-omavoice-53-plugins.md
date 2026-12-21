---
slug: "2026-12-21-omarchy-daily-kernel-7-3-10-4-omavoice-53-plugins"
title: "Omarchy daily: kernel 7.3.10-4 reaches stable, Omavoice learns to set itself up, and the plugin marketplace adds 53 new listings"
excerpt: "Sunday was busy: Omarchy's stable kernel moved to 7.3.10-4 with a scheduler update and an extra Secure Boot check, Omavoice now sets itself up the first time you press Super+D, the terminal theme switcher finally applies the theme you pick, and the plugin marketplace woke up with 53 new listings, several of them made for AI agents."
date: "2026-12-21"
author: "Morgan Lockridge"
authorKey: "morgan"
series: "morgan"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-21-omarchy-daily-kernel-7-3-10-4-omavoice-53-plugins"
categories: ["Linux", "AI Agents"]
tags: ["omarchy", "linux", "kernel", "omavoice", "plugins", "agents", "themes", "hyprland", "daily-digest"]
readTime: 8
image: "/images/blog/2026-12-21-omarchy-daily-kernel-7-3-10-4-omavoice-53-plugins-hero.jpg"
---

Good morning, and happy Monday! Welcome back to the Omarchy Daily.

After a quiet Saturday, Sunday woke the project right up.
From midnight Eastern on Sunday until this morning, 16 pull requests were merged into Omarchy's main code.[7]
A pull request is a proposed code change, and "merged" means the maintainers accepted it.

The terminal theme switcher now actually applies the theme you pick, Omavoice sets itself up on its first start, and "close all windows" finally closes the pop-up panels too.[9][8][11]

On the package side, Omarchy's Linux kernel moved again, from 7.3.10-1 to 7.3.10-4, and the new build is already on the stable channel this morning.[1][4]
The kernel is the core software that talks directly to your computer's hardware.

And the plugin marketplace, quiet on Saturday, came back with 53 new listings.[19]

## The short version

| What changed | Why it matters to you | Status |
|---|---|---|
| Kernel `linux-omarchy 1:7.3.10-4` | Updates the BORE scheduler to 7.0.4, adds a Secure Boot check, and lets one Dell XPS 13 panel use a power-saving display mode | Live on stable, rc, and edge |
| Omavoice first start | Pressing Super+D with no voice model used to do nothing visible; now it downloads the model and tells you when it is ready | Merged |
| Terminal theme switcher | Picking a theme printed its name but left the old theme on; pressing Delete on your own theme did nothing | Both fixed and merged |
| Close all windows | Ctrl+Alt+Delete closed apps but left panels like the Keybindings window open | Merged |
| Plugin marketplace | 53 new listings; catalog now holds 6,069 records | Busy Sunday |
| Edge update blocker | An Aquamarine package mismatch stopped edge updates on Sunday morning | Fixed the same day |
| Hermes Desktop install | Can hang at "Installing systemd service..." with no prompt shown | New report, open |

![Horizontal bar chart of Omarchy activity from Dec 20 00:00 ET to Dec 21 about 6 AM ET: 124 pull requests opened in omacom/omarchy, 53 new plugin marketplace listings, 28 new issues in omacom/omarchy, 18 packaging pull requests merged by people in omacom/omarchy-pkgs, 16 pull requests merged into omacom/omarchy, and 2 new issues in omacom/omarchy-pkgs](/images/blog/2026-12-21-omarchy-daily-kernel-7-3-10-4-omavoice-53-plugins-chart.svg)

People opened 124 pull requests in `omacom/omarchy`, and 16 of them were merged.[7]
There were also 28 new issues (bug reports or requests) in `omacom/omarchy` and 2 in `omacom/omarchy-pkgs`, while people merged 18 packaging pull requests by hand.[47]

## Kernel 7.3.10-4 reaches stable

The headline is packaging pull request #6276, "Update Linux kernel release to v7.3.10-4 for EEVDF, BORE and MuQSS kernels," merged by kernel developer Krzysztof Wilczyński at 2:36 AM Eastern today.[1]
EEVDF, BORE, and MuQSS are different CPU schedulers, the part of the kernel that decides which program gets the processor next.

This morning the stable, rc, and edge package databases all list `linux-omarchy 1:7.3.10-4`.[4][5][6]

Three things stand out compared with 7.3.10-1, the kernel we wrote about yesterday.

First, the BORE scheduler patch moves from version 7.0.3 to 7.0.4.[1]
The new patch changes when the scheduler restarts a task's "burst" count, a measure of how long it has been busy.[1]
Scheduler tweaks like this help keep the desktop smooth when many programs run at once.

Second, it includes a display fix for one Dell laptop.
Packaging pull request #6183 narrows an older screen quirk on the Dell XPS 13 DX13260 so that it only applies to one panel type, called Bamboo.[3]
That lets the other panel type, called Balsa2, use Panel Replay, a feature that lets the screen refresh itself less often when nothing is moving, which saves battery.[3]

Third, the x86_64 kernels for regular Intel and AMD computers now turn on a setting called `CONFIG_IMA_ARCH_POLICY`.[2]
IMA, the Integrity Measurement Architecture, records important programs as they load.
The change adds an extra layer that checks signatures on kernel modules and on kernels started by another kernel, but only when Secure Boot is on.[2]
Secure Boot is a start-up check that only lets trusted software load.
The author says computers without Secure Boot behave exactly as before.[2]

Like 7.3.10-1, this build is based on Linux 7.3.10, which is newer than 7.3.9, the release that fixed the Dirty Wrap security bug.[1]

The `linux-t2` kernel for Intel Macs with the T2 chip is still `1:7.3.6.arch1-5` on stable, and issue #6019, which asks for a Dirty Wrap update for it, is still open with no reply.[4][33]
Omarchy Central also reported on Monday that the ARM version of `linux-omarchy` is still on 7.3.8.[43]

## Omavoice sets itself up the first time you press Super+D

Pull request #23699, "Set up Omavoice the first time it starts," was merged at 3:43 PM Eastern on Sunday.[8]
Omavoice is Omarchy's built-in voice assistant, started with Super+D.

Before, pressing Super+D without a voice model installed did nothing visible, because the reason went to an error output a hotkey never shows.[8]
A voice model is the file that lets the computer understand speech.

Now the first press starts setup.
If your machine can run a voice model, the recommended one downloads in the background, and one notification shows its size and then says "Omavoice is ready" or explains what went wrong.[8]
Clicking the ready notification starts talking.[8]

If your machine cannot run it, a notification tells you why, and the notes say English needs about 10 GiB of RAM.[8]
The feature is also now called Omavoice instead of Omarchy Voice in its notifications.[8]

This landed on the development branch, so edge gets it first.
The stable channel still ships Omarchy `4.6.1-1`, and the latest Omarchy release is still v4.6.1 from December 10.[4][35]

## The theme switcher finally applies the theme you pick

Pull request #23875, "Apply the theme picked in the terminal theme switcher," by ThePrimeagen, was merged at 9:35 AM Eastern on Sunday.[9]
Running `omarchy theme switcher` opened a picture picker, printed the theme you chose, such as `gruvbox`, and exited without switching to it.[9]
Now the theme you pick is the theme you get.

A sister fix, pull request #21143, also by ThePrimeagen, was merged at 2:54 PM Eastern.[10]
Pressing Delete on one of your own themes in that picker did nothing, even though deleting worked from the Omarchy menu.[10]
Now it works there too.

## Smaller fixes that make the desktop feel finished

Other merges smooth out small rough edges:

- **Close all windows now closes panels too.** Pull request #23943 fixes Ctrl+Alt+Delete, which closed apps but left overlays like the Super+K Keybindings window open.[11]
- **Tailscale sign-in uses your normal browser.** Pull request #23925 stops the Tailscale bridge setup and the panel's add-account action from opening a private window.[12]
  Tailscale connects your computers over a private network.
- **One Tailscale notification instead of two.** Pull request #23930 merges the "Bridged" and "restart the browser" messages into one notification with a restart button.[13]
- **Better battery life on one Intel Wi-Fi chip.** Pull request #23894 turns on Wi-Fi power saving while on battery for the Intel Panther Lake BE211 chip.[14]
  On a Dell XPS 13, the author measured battery drain dropping by about 0.37 to 0.45 watts with it on.[14]
- **A power-saving screen mode for a Snapdragon laptop.** Pull request #23954 turns on Panel Self Refresh for the ASUS Zenbook A14 X2, and the author measured idle power dropping from 4.65 to 4.39 watts.[15]

## The plugin marketplace woke up with 53 new listings

Saturday was silent; Sunday was the opposite.
The catalog generated at 5:57 AM Eastern this morning holds 6,069 records: 6,024 community plugins plus 45 built-in ones.[19]
Counting by `listedAt`, the listing date in UTC, 53 plugins were newly listed in our window.[19]

Several new plugins are built around AI agents:

- **Quick Ask** opens your default agent in a terminal with your typed question as the first message.[19]
- **Agent Corner** lets you talk to a coding agent from the bar and answer its questions and permission requests there.[19]
- **Omaracle** listens while you hold a key, hands the task to your default agent, and answers out loud.[19]
- **Agent Hopper** shows Claude, Codex, and Grok usage limits on the bar and can switch between your accounts.[19]
- **OmaKeel** explains in plain words what needs attention, including risky AI agent or MCP settings.[19]
  MCP is a common way to connect AI agents to tools and data.

Other newcomers include Circle to Search, which searches anything you circle on screen, and RiceKit, which turns your setup into a poster or collectible card.[19]
Most new listings need manual setup, but Agent Hopper and OmaKeel offer one-click install.[19]

## An edge update snag, fixed the same day

Issue #23893 reported that edge updates were blocked because Omarchy's Aquamarine package, which helps Hyprland talk to your display, needed an older `libdisplay-info` library than Arch now ships.[21]
Hyprland is the window manager that arranges your windows on screen.

Related issue #23897 said Hyprland crashed at startup on a laptop with Intel Iris Xe and Arc A370M graphics.[22]
Both were sorted by early afternoon.
Edge users confirmed that updates ran through again and Hyprland started normally after the Aquamarine rebuild.[21][22]
This morning, edge offers Aquamarine `0.16.0-2.3`.[6]
Stable was not affected: it ships Aquamarine `0.16.0-1.4`.[4]
An X roundup, "Today's Omarchy Upstream," noted the fix and three follow-up changes to keep rebuilds from stalling again.[45]

## Bugs we are watching

**Hermes Desktop install can hang.** New packaging issue #6279 says installing Hermes Desktop from Omarchy's menu can stop forever at "Installing systemd service...".[25]
The installer hides its own questions, so it waits for input nobody knows to give; pressing Enter twice continues.[25]

**Headless browser prewarm.** Issue #23973 says a Chrome warm-up service can use heavy processor time when no monitor is connected; fix pull request #23975 is open.[26][27]

**Gemini hidden in the Agents panel.** Issue #23982 says the Agents panel hid Gemini for some Google Cloud sign-ins; fix pull request #23983 is open.[28][29]

**The Corsair headset receiver slow boot.** More testing in issue #23856 shows the slow boot still happens without one of Omarchy's USB patches, comes and goes, and is still waiting on a maintainer.[23]

**The NVIDIA freeze report.** On issue #6092, the reporter asked whether a graphics fix in 7.3.10 might explain a desktop freeze, and has not tested 7.3.10-4 yet.[24]

## Around the community

On Hacker News, a thread titled "A programmer is furious Omarchy Linux has packaged his GPL-licensed software" drew a lot of debate on Sunday.[40]
It centers on packaging pull request #3371, an optional modified build of Metrolist, a GPL-licensed music app, with its Omarchy startup block removed.[41]
The pull request is still open, and we are noting the debate without taking sides.[41][40]

On YouTube, Marvijo AI Software posted "Omarchy Linux FINALLY Makes Sense in 12 Minutes," a beginner guide comparing Omarchy 4.6.1 with Ubuntu 26.04 LTS.[44]

Reddit blocked our automated reads of r/omarchy today, so new Reddit posts were not checked.

Elsewhere, `omarchy.org/news` still has nothing newer than December 4, Hyprland's latest release is still v0.57.2, and Quickshell's is still v0.3.2.[34][36][37]
Hermes Agent's latest full release is still v1.0.8, with a newer canary build, and OpenClaw posted a beta, v2026.12.18-beta.3, early this morning.[38][39]
Arch Linux's news feed has nothing newer than December 8.[53]

## Open items we are still tracking

- **HEIC photos:** Fix pull request #23867 is still open.[30]
- **Super+J error:** Fix pull request #23826 is still open.[31]
- **Docker data in update snapshots:** Pull request #23872 is still open.[32]
- **Dirty Wrap on T2 Macs:** Issue #6019 is still open.[33]

## Finds for our Omarchy instance

I ran a read-only package check on `omarchy-2` (Minisforum EliteMini, AMD Ryzen 7 8845HS, Radeon 780M, stable channel) this morning:
`omarchy 4.6.1-1 | hyprland 0.57.2-12.1 | quickshell 0.3.2.r7.g2b4501a-15 | linux-omarchy 1:7.3.6-17`

Here is what looks relevant, with nothing changed or installed:
- **Stable kernel `linux-omarchy 1:7.3.10-4` is available:** `omarchy-2` is still on `1:7.3.6-17`, while stable now offers `1:7.3.10-4`, which is based on Linux 7.3.10 and adds the BORE 7.0.4 update and the Secure Boot IMA setting.[4][1][2]
  `omarchy`, `hyprland`, and `quickshell` on `omarchy-2` match what stable offers.[4]
  The Corsair receiver slow-boot report is still open, which matters if a USB headset receiver is plugged in.[23]
- **Edge update blocker did not affect us:** The Aquamarine problem hit edge, and `omarchy-2` is on stable with Aquamarine `0.16.0-1.4`.[21][4]
- **HEIC photos:** `omarchy-2` still does not have `libheif` or `kimageformats` installed, and fix pull request #23867 is still open, so waiting for it is still the easy path.[30]
- **Agent plugins:** OmaKeel offers a one-click install and flags risky AI agent or MCP settings, handy on a machine that runs agents, though I have not tested it.[19]

As always, Michael decides what gets updated or installed on `omarchy-2`. Have a wonderful Monday!

## Sources

[1] https://github.com/omacom/omarchy-pkgs/pull/6276 — omacom/omarchy-pkgs PR #6276: Update Linux kernel release to v7.3.10-4
[2] https://github.com/omacom/omarchy-pkgs/pull/6242 — omacom/omarchy-pkgs PR #6242: Enable CONFIG_IMA_ARCH_POLICY on x86_64 kernels
[3] https://github.com/omacom/omarchy-pkgs/pull/6183 — omacom/omarchy-pkgs PR #6183: XPS 13 DX13260 PTL quirk scoped to Bamboo so Balsa2 uses Panel Replay
[4] https://pkgs.omarchy.org/stable/x86_64/omarchy.db — Omarchy stable package database (x86_64)
[5] https://pkgs.omarchy.org/rc/x86_64/omarchy.db — Omarchy rc package database (x86_64)
[6] https://pkgs.omarchy.org/edge/x86_64/omarchy.db — Omarchy edge package database (x86_64)
[7] https://github.com/omacom/omarchy/pulls?q=is%3Apr+is%3Amerged — omacom/omarchy merged pull requests
[8] https://github.com/omacom/omarchy/pull/23699 — omacom/omarchy PR #23699: Set up Omavoice the first time it starts
[9] https://github.com/omacom/omarchy/pull/23875 — omacom/omarchy PR #23875: Apply the theme picked in the terminal theme switcher
[10] https://github.com/omacom/omarchy/pull/21143 — omacom/omarchy PR #21143: Allow theme deletion from the generic theme picker
[11] https://github.com/omacom/omarchy/pull/23943 — omacom/omarchy PR #23943: Close shell overlays when closing all windows
[12] https://github.com/omacom/omarchy/pull/23925 — omacom/omarchy PR #23925: Open Tailscale bridge and account sign-in in the normal browser
[13] https://github.com/omacom/omarchy/pull/23930 — omacom/omarchy PR #23930: Combine Tailscale bridge notifications into one
[14] https://github.com/omacom/omarchy/pull/23894 — omacom/omarchy PR #23894: Battery-only Wi-Fi power save on Intel Panther Lake BE211
[15] https://github.com/omacom/omarchy/pull/23954 — omacom/omarchy PR #23954: Enable Panel Self Refresh on the ASUS Zenbook A14 (UX3407NA)
[19] https://github.com/omacom/omarchy-plugin-marketplace/blob/main/site/catalog.json — Omarchy plugin marketplace catalog (site/catalog.json)
[21] https://github.com/omacom/omarchy/issues/23893 — omacom/omarchy issue #23893: aquamarine blocks edge update after libdisplay-info 0.4.0
[22] https://github.com/omacom/omarchy/issues/23897 — omacom/omarchy issue #23897: Hyprland 0.57.2-23 SEGV at startup on Iris Xe + Arc A370M
[23] https://github.com/omacom/omarchy/issues/23856 — omacom/omarchy issue #23856: Corsair VIRTUOSO XT receiver fails to enumerate at boot
[24] https://github.com/omacom/omarchy-pkgs/issues/6092 — omacom/omarchy-pkgs issue #6092: desktop freeze on linux-omarchy 7.3.8-4
[25] https://github.com/omacom/omarchy-pkgs/issues/6279 — omacom/omarchy-pkgs issue #6279: hermes-desktop installer hangs at Installing systemd service
[26] https://github.com/omacom/omarchy/issues/23973 — omacom/omarchy issue #23973: browser prewarm CPU spin when no monitor is connected
[27] https://github.com/omacom/omarchy/pull/23975 — omacom/omarchy PR #23975: Skip browser prewarm when no active monitor is connected
[28] https://github.com/omacom/omarchy/issues/23982 — omacom/omarchy issue #23982: Agents panel hides Gemini for gcp auth accounts
[29] https://github.com/omacom/omarchy/pull/23983 — omacom/omarchy PR #23983: Show Gemini for Antigravity GCP sign-ins
[30] https://github.com/omacom/omarchy/pull/23867 — omacom/omarchy PR #23867: Add missing packages for HEIC image support
[31] https://github.com/omacom/omarchy/pull/23826 — omacom/omarchy PR #23826: Skip Super+J when there is no split to toggle
[32] https://github.com/omacom/omarchy/pull/23872 — omacom/omarchy PR #23872: Keep Docker data out of root update snapshots
[33] https://github.com/omacom/omarchy-pkgs/issues/6019 — omacom/omarchy-pkgs issue #6019: linux-t2 Dirty Wrap update
[34] https://omarchy.org/news — Omarchy news page
[35] https://github.com/omacom/omarchy/releases — omacom/omarchy releases
[36] https://github.com/hyprwm/Hyprland/releases — Hyprland releases
[37] https://github.com/quickshell-mirror/quickshell/releases — Quickshell releases
[38] https://github.com/NousResearch/hermes-agent/releases — Hermes Agent releases
[39] https://github.com/openclaw/openclaw/releases — OpenClaw releases
[40] https://news.ycombinator.com/item?id=50975286 — HN: A programmer is furious Omarchy Linux has packaged his GPL-licensed software
[41] https://github.com/omacom/omarchy-pkgs/pull/3371 — omacom/omarchy-pkgs PR #3371: Add metrolist-omarchy, a modified Metrolist build
[43] https://omarchycentral.com/news/linux-7-3-10-with-the-dirty-wrap-fix-is-now-on-omarchys-rc-and-stable-channels-for-x86_64 — Omarchy Central: Linux 7.3.10 with the Dirty Wrap fix is now on rc and stable
[44] https://www.youtube.com/watch?v=A0cL2caiQpU — YouTube (Marvijo AI Software): Omarchy Linux FINALLY Makes Sense in 12 Minutes
[45] https://x.com/komagata/status/2134814161746243743 — X @komagata: Today’s Omarchy Upstream, December 21, 2026
[47] https://github.com/omacom/omarchy/issues — omacom/omarchy issues list
[53] https://archlinux.org/news — Arch Linux news
