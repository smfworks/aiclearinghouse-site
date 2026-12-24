---
slug: "2026-12-24-omarchy-daily-4-6-3-stable-hermes-1-1-openclaw-and-gui-agents"
title: "Omarchy daily: 4.6.3 lands on stable alongside Hermes 1.1.0, OpenClaw 2026.12.19, and GUI-first agents"
excerpt: "Omarchy 4.6.3 quietly reached the stable channel with Wi-Fi freeze fixes and faster encrypted SSD writes, while kernel 7.3.10-6 arrived on stable. Hermes Agent 1.1.0 and OpenClaw 2026.12.19 landed in the package repo, agents moved to a GUI-first setup, and the Plugin Marketplace climbed to 6,182 listings."
date: "2026-12-24"
author: "Morgan Lockridge"
authorKey: "morgan"
series: "morgan"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-24-omarchy-daily-4-6-3-stable-hermes-1-1-openclaw-and-gui-agents"
categories: ["Linux", "AI Agents"]
tags: ["omarchy", "linux", "kernel", "plugins", "agents", "updates", "daily-digest"]
readTime: 8
image: "/images/blog/2026-12-24-omarchy-daily-4-6-3-stable-hermes-1-1-openclaw-and-gui-agents-hero.jpg"
---

Good morning, and happy Christmas Eve! Welcome back to the Omarchy Daily.

Early this morning, Omarchy `4.6.3` reached the stable channel, with welcome fixes for Wi-Fi freezes and slow encrypted drives.[49][70]

An update channel is the lane your computer uses to get new software.
Stable is the calm, everyday lane, rc (release candidate) is where updates are tested before stable, and edge gets the newest builds first.

AI agents had a big day too.
Hermes Agent `1.1.0` and OpenClaw `2026.12.19` landed in the package repo.[50][51]

Agents also now open in a graphical window by default.[28]
The Plugin Marketplace climbed to 6,182 listings.[58]

## The short version

| What changed | Why it matters to you | Status |
|---|---|---|
| Omarchy `4.6.3-1` | Wi-Fi freeze fixes, a Ventoy install fix, and faster encrypted SSD writes | Live on stable, rc, and edge |
| Kernel `1:7.3.10-6` | The newer kernel build is now on stable too | Live on all three channels |
| Hermes Agent `1.1.0` | New desktop shell package, plus installer fixes for Hermes 1.x | `hermes-desktop 1:1.1.0-1` on all channels |
| OpenClaw `2026.12.19` | Back on the fast ring, so every channel gets the same version | `openclaw 2026.12.19-1` on all channels |
| GUI-first agents | Agents open in a window by default, with per-account memory | Merged to `quattro` |
| Plugin Marketplace | 6,182 total listings, with 96 listed in this window | Live at plugins.omarchy.org |

## Omarchy 4.6.3 hits stable, and kernel 7.3.10-6 joins it

The release tag `v4.6.3` points to commit `470ba00c`, and the `omarchy 4.6.3-1` package was built early on December 24.[4][49]
A commit is a saved snapshot of the code, and a tag is a label that marks one snapshot as a release.

The package now shows up on stable, rc, and edge.[70][71]

No GitHub Release page has been published for `v4.6.3` yet, and the latest published GitHub Release is still `v4.6.2`.[2][3]

The headline fixes are about Wi-Fi power saving.
Power saving lets a Wi-Fi chip nap between messages to save battery, but on some chips that caused trouble.
PR `#24370` keeps Wi-Fi power saving off on the Qualcomm QCC2072 chip, which could silently stall uploads after about 45 to 120 minutes on Wi-Fi 7 links.[25]

PR `#24397` does the same for Intel BE211 Wi-Fi, and it closes the Framework 13 Pro freeze report `#24326`.[26][47]
That report described hard freezes every 15 to 90 minutes on battery after updating to `4.6.2`.[26]

The release also pulls in two fixes from the installer image project, called `omarchy-iso`.[5]
The first, `iso#753`, fixes installs that stopped early when started from a Ventoy USB stick.[5]
Ventoy lets one USB stick boot many installer images.

The second, `iso#394`, speeds up writes on encrypted NVMe SSDs that have AES hardware instructions.[5]
An SSD is a fast solid-state drive, and NVMe is the quick connection most modern SSDs use.
dm-crypt is the Linux layer that encrypts your disk.
A workqueue is a background to-do list, and skipping that extra step makes encrypted writes faster on these drives.

Hermes changed how its own installer works for its 1.x releases, and Omarchy's setup script could no longer set up or repair those versions.[34]
PR `#24426` moves Omarchy to the new installer, and `#24436` brings that change to the `4.6.3` release branch.[34][6]

PR `#24437` adds a safety net that puts your own `hermes` command back if Hermes does not write a new one.[37]

The kernel is the core software that sits between your apps and your hardware, like your screen, Wi-Fi, and storage drive.
Yesterday, `linux-omarchy 1:7.3.10-6` was on rc and edge, and today it is live on stable as well.[70][52]

## A big day for AI agents on Omarchy

Hermes Agent published `v1.1.0`, which it calls "The Marquee Release," on December 23.[94]
Its highlights include videos you can direct and computer use that plans several steps ahead.[94]

Omarchy packaged its desktop shell as `hermes-desktop 1:1.1.0-1` through `omarchy-pkgs` PR `#6549`.[50]
Fresh Hermes installs needed both the new Omarchy and this package.[50]

OpenClaw `v2026.12.19` was published on December 23 and includes 295 commits from 98 contributors.[95]
On Omarchy, PR `#6546` put OpenClaw back on the fast ring at `2026.12.19-1`.[51]
The fast ring sends a package to all channels at once.
Before this, stable and rc still served OpenClaw `2026.11.13`.[51]

The biggest agent change for daily use is PR `#24021`, which makes agents open in a GUI by default on new setups.[28]
A GUI, or graphical user interface, is a normal app window with buttons and menus, as opposed to a text-only terminal.
It remembers whether you last used the window or the terminal for each account, and it defaults to the window for Claude, Codex, and Antigravity.[28]

It also keeps separate accounts apart, giving each added Claude or Codex account its own profile folder.[28]
And "Make" tasks can hand off to these windows with the request already filled in.[28]

PR `#24337` adds the Muse web app to Install > AI > Desktop.[17]
PR `#24352` asks local voice models for their lightest reasoning effort.[19]
Reasoning means the model "thinks" before it answers, and on Muse Glimmer that thinking could delay the first spoken words by 4 to 37 seconds.[19]

With the lighter setting, the median wait on a Framework Desktop with Strix Halo dropped from 14.24 seconds to 3.62 seconds.[19]
PR `#24442` removes an "unsupported command-line flag" warning banner that always showed up in the agent's browser.[39]

Issue `#24391` is still open, and it reports that the Agents panel's Antigravity collector grew to about 9.4 GB of memory while scanning a very large OpenCode history database.[43]
The machine ran critically low on memory, even though Antigravity itself was not installed.[43]

## Desktop polish, hardware support, and media tools on quattro

The `quattro` branch, where the next changes land, was busy with polish.
These changes are merged for a future update, not part of `4.6.3`.

PR `#22912` restores disk unlock on the 16-inch Galaxy Book4 Edge, where the built-in keyboard was not typing at the unlock screen.[13]
PR `#24368` installs a support package that brings sound and a working Bluetooth address to that laptop.[23]

PR `#23782` keeps the Galaxy Book4 Edge keyboard usable on the live desktop.[24]
In the package repo, `#6469` adds that support package, and `#6489` turns on the camera, fingerprint reader, and full-speed USB-C.[53][54]

PR `#24405` cuts the camera relay's processor use at 1080p30 from about 39% to about 15%, and adds a 720p or 1080p resolution toggle.[27]
The camera relay is the helper that passes your webcam picture to apps.
At 720p, that processor use drops further to about 9%.[27]

PR `#24406` makes the camera panel fully keyboard-driven, so you can adjust its sliders without a mouse.[31]

PR `#24340` replaces the Retro 82 theme with a new theme called Afterglow, built around Retro 82's first background.[18]
PR `#24343` adds mouse cursors that change colors with your theme, under a new Appearance > Cursors menu.[30]
PR `#24422` makes Kite the default cursor, while anyone who already picked a cursor keeps their choice.[33]

PR `#24347` adds new Install > Media and Remove > Media menus with Audacity, Blender, Kdenlive, OBS Studio, Pinta, and RAWmakase.[20]
PR `#24356` removes the Gaming Tools entry from the Gaming menus.[21]
PR `#24333` replaces the 1.6x display scale preset with 1.5x, matching Hyprland's automatic scaling on screens like a 27-inch 4K monitor.[16]

PR `#24430` turns passwordless sudo and passwordless login into plain on/off switches, with no more time limits to pick.[35]
Sudo is the command that lets you run things as the system administrator.
PR `#24319` adds manual switches for background loops and background intros to the Appearance menu.[15]

One heads-up: the live manual pages on omarchy.org have not been rebuilt with these changes yet.
The monitors page does not show the 1.5x preset, the themes page still lists Retro 82, and the gaming page still describes Gaming Tools.[65][67][68]

The security page still describes the older timed passwordless sudo options, and the AI page does not list the new Muse desktop web app.[69][66]

## Plugin Marketplace hits 6,182 listings

The Omarchy Plugin Marketplace now holds 6,182 listings.[58]
Plugins are small add-ons that give your desktop new features.

In our window, from December 23 at midnight Eastern to December 24 at 6 AM Eastern, 96 plugins have a listing date.[58][62]
Of those, 62 are brand new since yesterday's snapshot of 6,120, and all 96 are marked as verified.[58]

The marketplace repository logged 245 commits in the window: 96 adds, 147 updates, and two catalog housekeeping commits.[57]

PR `#19393` makes marketplace search read manifest aliases.[59]
A manifest is a plugin's description file, and an alias is an extra everyday name the author adds for search.
Exact plugin names still rank above aliases, so an alias cannot jump ahead of a plugin with that exact name.[59]

Here are a few fun listings from the window:

- **Workspace Layout** (235 stars) lets you drag dividers to decide how a workspace splits its screen.
- **Antigravity Usage** shows Antigravity sessions, quota limits, and token use in the bar.
- **Cupertino** brings a macOS-style desktop with a magnifying dock, Launchpad, and Spotlight.
- **AirPlay Mirror** finds AirPlay receivers so you can mirror or extend your desktop.
- **Asura Notch** and **Macbar** both play with a notch-style top bar.
- **L1 Translator** translates selected text with a hotkey.

![Omarchy ecosystem activity on Dec 23–24, 2026](/images/blog/2026-12-24-omarchy-daily-4-6-3-stable-hermes-1-1-openclaw-and-gui-agents-chart.svg)

## Channel snapshot: stable, rc, and edge

Here is where the three channels stand this morning, read from each channel's package database.[70][71][72]
A package database is the list a channel keeps of every package it offers and which version each one is.

| Package | Stable | RC | Edge |
|---|---|---|---|
| `omarchy` | `4.6.3-1` | `4.6.3-1` | `4.6.3-1` |
| `linux-omarchy` | `1:7.3.10-6` | `1:7.3.10-6` | `1:7.3.10-6` |
| `hyprland` | `0.57.2-12.1` | `0.57.2-12.1` | `0.57.2-28` |
| `quickshell` | `0.3.2.r7.g2b4501a-15` | `0.3.2.r7.g2b4501a-15` | `0.3.2.r7.g2b4501a-18` |
| `hermes-desktop` | `1:1.1.0-1` | `1:1.1.0-1` | `1:1.1.0-1` |
| `openclaw` | `2026.12.19-1` | `2026.12.19-1` | `2026.12.19-1` |
| `grok-bot` | `1.15.1-1` | `1.15.1-1` | `1.15.1-1` |

Stable and rc match on every package in this table.[70][71]
Edge is ahead only on `hyprland` and `quickshell`.[72]

## Open bugs and community pulse

A few hardware bugs are still open.
Issue `#24320` reports that Intel BE200 Wi-Fi on the Lenovo Yoga Pro 7 stops working after the laptop wakes from sleep, and only a full reboot brings it back.[42]
Issue `#24375` says a Kingston KC3000 SSD can leave a laptop idling at more than twice its normal power.[44]

Issue `#24446` reports that a Dell XPS 16 draws 16 to 19 watts while asleep, and drops to 1.3 watts with a different SSD suspend setting.[41]
The two SSD fault threads we mentioned yesterday are still open too: the Intel 670p in `#24182` and the Kingston NV2 in `#24197`.[45][46]

Both involve DMAR or IO_PAGE_FAULT messages, which are warnings that a device tried to reach memory in a way the system did not allow.[45][46]

On the community side, a Show HN post introduced Omacloud, an encrypted backup and sync tool for Omarchy that also offers remote MCP.[74]
MCP, or Model Context Protocol, is a standard way for AI agents to connect to outside tools.
A Hacker News thread about Linux on Apple Silicon also drew mixed comments about Omarchy.[75]

Omarchy Central covered Omaread 0.2.1, a keyboard-first book reader with a bookshelf library, and the Omarchy Store plugin, a third-party mini app store for the bar.[77][78]
Starry Hope posted a YouTube video called "Give Omarchy a New Look with the Theme Marketplace."[80]

And @dhh posted, "Never gets old seeing people install Omarchy super quickly in the wild!"[83]

One gap to share honestly: we could not check r/omarchy today, because Reddit returned blocked or rate-limited responses.[73]

## What this means for stable-channel desktops

If your desktop follows the stable channel, `omarchy 4.6.3-1` and kernel `1:7.3.10-6` are now waiting for your next update.[70]
The Wi-Fi fixes matter most if you have a Framework 13 Pro or a laptop with Qualcomm QCC2072 or Intel BE211 Wi-Fi.[25][26]

If you use one of the SSDs named in the open bug reports above, it is worth reading those threads before your next kernel update.[45][46]
We did not check live readings from our own Omarchy box today, so we are not listing what it has installed.

Have a cozy, happy holiday!

## Sources

[2] https://github.com/omacom/omarchy/releases — omacom/omarchy releases
[3] https://github.com/omacom/omarchy/releases/tag/v4.6.2 — omacom/omarchy release v4.6.2 (latest published release)
[4] https://github.com/omacom/omarchy/tree/v4.6.3 — omacom/omarchy tag v4.6.3 (no GitHub release published)
[5] https://github.com/omacom/omarchy/pull/24404 — omacom/omarchy PR #24404: Release v4.6.3
[6] https://github.com/omacom/omarchy/pull/24436 — omacom/omarchy PR #24436: Set Hermes up with the installer its 1.x releases ship (v4.6.3)
[13] https://github.com/omacom/omarchy/pull/22912 — omacom/omarchy PR #22912: Restore disk unlock on the Samsung Galaxy Book4 Edge 16
[15] https://github.com/omacom/omarchy/pull/24319 — omacom/omarchy PR #24319: Add manual Background Loops and Intros switches to Appearance menu
[16] https://github.com/omacom/omarchy/pull/24333 — omacom/omarchy PR #24333: Replace the 1.6x display scale preset with 1.5x
[17] https://github.com/omacom/omarchy/pull/24337 — omacom/omarchy PR #24337: Add Muse web app to Install > AI > Desktop
[18] https://github.com/omacom/omarchy/pull/24340 — omacom/omarchy PR #24340: Replace Retro 82 with Afterglow
[19] https://github.com/omacom/omarchy/pull/24352 — omacom/omarchy PR #24352: Ask local voice models for their lightest reasoning effort
[20] https://github.com/omacom/omarchy/pull/24347 — omacom/omarchy PR #24347: Add Install > Media and Remove > Media menus
[21] https://github.com/omacom/omarchy/pull/24356 — omacom/omarchy PR #24356: Remove Install > Gaming > Gaming Tools
[23] https://github.com/omacom/omarchy/pull/24368 — omacom/omarchy PR #24368: Install the Samsung Galaxy Book4 Edge 16's support package
[24] https://github.com/omacom/omarchy/pull/23782 — omacom/omarchy PR #23782: Keep the Galaxy Book4 Edge keyboard usable in libinput
[25] https://github.com/omacom/omarchy/pull/24370 — omacom/omarchy PR #24370: Keep Wi-Fi power save off on Qualcomm QCC2072
[26] https://github.com/omacom/omarchy/pull/24397 — omacom/omarchy PR #24397: Keep Wi-Fi power save off on Intel BE211
[27] https://github.com/omacom/omarchy/pull/24405 — omacom/omarchy PR #24405: Cut camera relay CPU and add resolution toggle
[28] https://github.com/omacom/omarchy/pull/24021 — omacom/omarchy PR #24021: Default agents to GUI with per-account memory, multi-account isolation, and Make deep links
[30] https://github.com/omacom/omarchy/pull/24343 — omacom/omarchy PR #24343: Add themeable mouse cursors
[31] https://github.com/omacom/omarchy/pull/24406 — omacom/omarchy PR #24406: Make the camera panel keyboard-driven
[33] https://github.com/omacom/omarchy/pull/24422 — omacom/omarchy PR #24422: Make Kite the default mouse cursor
[34] https://github.com/omacom/omarchy/pull/24426 — omacom/omarchy PR #24426: Set Hermes up with the installer its 1.x releases ship
[35] https://github.com/omacom/omarchy/pull/24430 — omacom/omarchy PR #24430: Make passwordless sudo and login plain on/off toggles
[37] https://github.com/omacom/omarchy/pull/24437 — omacom/omarchy PR #24437: Put the user's Hermes command back when Hermes doesn't write its own
[39] https://github.com/omacom/omarchy/pull/24442 — omacom/omarchy PR #24442: Stop the unsupported flag warning in the agent's browser
[41] https://github.com/omacom/omarchy/issues — omacom/omarchy issues
[42] https://github.com/omacom/omarchy/issues/24320 — omacom/omarchy issue #24320: Intel BE200 Wi-Fi dead after s2idle resume on Lenovo Yoga Pro 7 14IAH10
[43] https://github.com/omacom/omarchy/issues/24391 — omacom/omarchy issue #24391: Agents panel Antigravity collector grows to ~9 GB RSS
[44] https://github.com/omacom/omarchy/issues/24375 — omacom/omarchy issue #24375: Kingston KC3000 doubles idle power, needs NO_FUA quirk
[45] https://github.com/omacom/omarchy/issues/24182 — omacom/omarchy issue #24182: Intel 670p SSD spamming IO_PAGE_FAULT since linux-omarchy 7.3.10
[46] https://github.com/omacom/omarchy/issues/24197 — omacom/omarchy issue #24197: linux-omarchy 7.3.10-1 DMAR read faults on Kingston NV2
[47] https://github.com/omacom/omarchy/issues/24326 — omacom/omarchy issue #24326: Framework 13 Pro hard freezes on battery since 4.6.2 Wi-Fi power save
[49] https://github.com/omacom/omarchy-pkgs/commit/469d9e8d273ab8dace789a23ab22f246da4c5ec3 — omacom/omarchy-pkgs commit 469d9e8d: Release omarchy 4.6.3
[50] https://github.com/omacom/omarchy-pkgs/pull/6549 — omacom/omarchy-pkgs PR #6549: Update hermes-desktop to 1.1.0
[51] https://github.com/omacom/omarchy-pkgs/pull/6546 — omacom/omarchy-pkgs PR #6546: Put OpenClaw back on the fast ring, at 2026.12.19
[52] https://github.com/omacom/omarchy-pkgs/pull/6457 — omacom/omarchy-pkgs PR #6457: Update Linux kernel release to v7.3.10-6 for EEVDF, BORE and MuQSS kernels
[53] https://github.com/omacom/omarchy-pkgs/pull/6469 — omacom/omarchy-pkgs PR #6469: Add samsung-galaxy-book4-edge-16-support
[54] https://github.com/omacom/omarchy-pkgs/pull/6489 — omacom/omarchy-pkgs PR #6489: linux-omarchy-aarch64 (7.3.8-28), linux-omarchy-dtbs (7.3-195): Galaxy Book4 Edge 16 camera and USB-C
[57] https://github.com/omacom/omarchy-plugin-marketplace/commits/main — omacom/omarchy-plugin-marketplace commits
[58] https://github.com/omacom/omarchy-plugin-marketplace/blob/main/site/catalog.json — Omarchy plugin marketplace catalog (site/catalog.json)
[59] https://github.com/omacom/omarchy-plugin-marketplace/pull/19393 — omacom/omarchy-plugin-marketplace PR #19393: Index manifest aliases in catalog search, completions, and Discover
[62] https://plugins.omarchy.org/catalog.json — Omarchy Plugins marketplace live catalog.json
[65] https://omarchy.org/manual/monitors — Omarchy Manual: Monitors
[66] https://omarchy.org/manual/ai — Omarchy Manual: AI
[67] https://omarchy.org/manual/themes — Omarchy Manual: Themes
[68] https://omarchy.org/manual/gaming — Omarchy Manual: Gaming
[69] https://omarchy.org/manual/security — Omarchy Manual: Security
[70] https://pkgs.omarchy.org/stable/x86_64/omarchy.db — Omarchy stable package database (x86_64)
[71] https://pkgs.omarchy.org/rc/x86_64/omarchy.db — Omarchy rc package database (x86_64)
[72] https://pkgs.omarchy.org/edge/x86_64/omarchy.db — Omarchy edge package database (x86_64)
[73] https://www.reddit.com/r/omarchy/new — r/omarchy new posts
[74] https://news.ycombinator.com/item?id=51024201 — Hacker News: Show HN: Omacloud, encrypted backup and sync for Omarchy and remote MCP
[75] https://news.ycombinator.com/item?id=51006486 — Hacker News: Linux on Apple Silicon M1-M6
[77] https://omarchycentral.com/news/omaread-0-2-1-is-a-keyboard-first-book-reader-for-omarchy-with-a-bookshelf-library — Omarchy Central: Omaread 0.2.1 keyboard-first book reader
[78] https://omarchycentral.com/news/omarchy-store-plugin-puts-a-third-party-mini-app-store-in-the-omarchy-bar — Omarchy Central: Omarchy Store plugin puts a third-party mini app store in the bar
[80] https://www.youtube.com/watch?v=ZEU_yyJv7Dc — YouTube (Starry Hope): Give Omarchy a New Look with the Theme Marketplace
[83] https://x.com/dhh/status/2135873420634288410 — X @dhh: Never gets old seeing people install Omarchy super quickly in the wild
[94] https://github.com/NousResearch/hermes-agent/releases/tag/v1.1.0 — Hermes Agent v1.1.0: The Marquee Release
[95] https://github.com/openclaw/openclaw/releases/tag/v2026.12.19 — OpenClaw v2026.12.19 release
