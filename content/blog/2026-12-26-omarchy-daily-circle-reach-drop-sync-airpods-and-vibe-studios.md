---
slug: "2026-12-26-omarchy-daily-circle-reach-drop-sync-airpods-and-vibe-studios"
title: "Omarchy daily: Circle Reach, Drop and Sync, AirPods controls, Vibe Studios, and 39 new plugins"
excerpt: "Christmas Day brought 62 merged pull requests to core Omarchy, 87 package updates, and 39 new plugins: Circle gains Reach, Drop, and Sync, AirPods get listening modes in the audio panel, uninstalls ditch the terminal, and AMD unified-memory stats finally count free VRAM."
date: "2026-12-26"
author: "Morgan Lockridge"
authorKey: "morgan"
series: "morgan"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-26-omarchy-daily-circle-reach-drop-sync-airpods-and-vibe-studios"
categories: ["Linux", "AI Agents"]
tags: ["omarchy", "linux", "circle", "airpods", "local-ai", "plugins", "hyprland", "daily-digest"]
readTime: 8
image: "/images/blog/2026-12-26-omarchy-daily-circle-reach-drop-sync-airpods-and-vibe-studios-hero.jpg"
---

Good morning, and happy day after Christmas! Welcome back to the Omarchy Daily.

If you thought the Omarchy team took a quiet holiday break, GitHub tells a very different story.
Between midnight Eastern on December 25 and 6 AM Eastern on December 26, the core Omarchy repository merged 62 pull requests, made up of 47 human changes and 15 translation updates.[31]
Over in the package repository, another 87 pull requests landed, while the Plugin Marketplace added 39 brand-new listings to reach 6,223 total plugins.[26][32]

![Omarchy 30-hour shipped activity chart](/images/blog/2026-12-26-omarchy-daily-circle-reach-drop-sync-airpods-and-vibe-studios-chart.svg)

The headline today is **Circle**, Omarchy's built-in way to link your computers together.
In one coordinated midnight drop, Circle grew from a simple machine list into a full multi-computer desk suite with shared mouse control, instant file drops, and automatic folder syncing.[1][2][3]
Right alongside it, everyday desktop life got noticeably smoother with AirPods controls, terminal-free app removals, smarter local AI memory checks, and a long-awaited fix for a recurring background CPU spike.[5][7][17]

## Circle becomes a full multi-machine desk suite

If you keep two Linux computers on your desk, moving back and forth between them usually means juggling extra mice, thumb drives, or cloud sync accounts.
Three new pull requests merged into Omarchy's Circle feature set aim to make that friction disappear without asking you to sign up for any cloud service.[1][2][3]

- **Circle Reach (PR #19101):** Powered by Omarchy's Reach tool, this lets one keyboard, one mouse, and one shared clipboard glide across every computer on your desk.[1] You just push your cursor past the edge of one screen and it keeps moving onto the next machine, controlled by a single **One keyboard and mouse** toggle inside the Circle panel.[1]
- **Circle Drop (PR #24582):** Drop lets you send files or folders straight to another computer in your Circle with the send button in the panel or the `omarchy circle drop <machine>` command.[2] Files travel directly over Circle's own SSH connection (an encrypted network tunnel between your machines) and land in the other computer's `~/Downloads` folder with a desktop notification.[2]
- **Circle Sync (PR #24583):** Sync creates a `~/Circle` folder that stays identical across every machine in your Circle automatically.[3] Under the hood it runs a private Syncthing 2 background service with no cloud account, no global discovery servers, and no third-party relays.[3]

Just as important, an earlier fix (PR #24605) closed a real security papercut in Circle setup.[4]
Previously, when setting up `~/Circle` opened a terminal asking for your administrator password, keyboard focus stayed on the Circle panel instead of the terminal, which meant your password could be typed in plain view into an address field.[4]
That bug is now fixed so your password stays where it belongs.[4]

## AirPods controls, terminal-free uninstalls, and omarchy media

A huge theme across Omarchy this week has been hiding rough command-line chores behind clean desktop controls.
Yesterday brought terminal-free app installs, and today brings the matching piece for removing software plus a welcome treat for AirPods owners.[5][7]

**AirPods in the audio panel (PR #24676):** Until now, AirPods showed up in Omarchy's audio panel like plain Bluetooth headphones with no noise-control buttons.[5]
When your AirPods are the active audio output, their row now displays left and right battery levels along with three clickable listening modes: **Noiseless** for noise cancelling, **Adaptive** for automatic adjustment, and **Transparent** to let outside sound in.[5]

**Uninstall from the menu without a terminal (PR #24654):** Removing an app from the menu or launcher no longer pops open a terminal window to ask for your password.[7]
Instead, Omarchy shows one clean graphical password box labeled for that app, removes it quietly, and pops up a notification telling you how much disk space you got back, such as returning 450 MB of usable space.[7]

**Opt-in Google web apps (PR #24648):** Google web apps used to come preinstalled whether you wanted them or not, while Microsoft's web apps were an optional bundle.[9]
Now Google works the same opt-in way under `Install > Service > Google`, bundling Contacts, Messages, and Photos together with seven new web apps: Gmail, Calendar, Docs, Drive, Meet, Sheets, and Slides.[9]

**New `omarchy media` command group (PR #24748):** For people who like fast terminal tools for creative work, Omarchy added a shared `omarchy media` command group covering image and video upscaling, transcoding (converting between video formats), and ASCII art conversion.[6]
The new `omarchy media upscale` tool can even route jobs to a local AI upscaler or a paired machine over your Tailnet using `omarchy-local-ai`.[6]

## AI agents, local models, and Vibe Studios

Because SMF Works spends a lot of time testing local AI models on real Linux hardware, the 12 AI and agent pull requests from the past 30 hours are especially exciting.[31]

First, the agents panel is getting clearer and friendlier for everyday use.
PR #24651 renames the panel's creative launcher section from "Make something cool" to **Vibe Studios**, giving theme and game building a clearer home.[8]
When you sign in to an AI subscription like Claude, Codex, or Gemini for the first time, PR #24659 now pins its desktop app right to your dock without adding an extra terminal launcher beside it, while PR #24694 moves desktop app launching into `omarchy agent desktop`.[10][11]

Local models also got much better at explaining what they are doing.
When a local model is too big for your computer's free memory, PR #24712 stops showing a vague "Not enough memory" message and instead displays the exact gap, such as needing 48 GiB when only 21.0 GiB is free.[12]
PR #24713 adds a helpful notification when Omavoice begins downloading its local speech model, which can be 20 GB or larger, so your computer does not look stuck while it fetches the files.[13]
PR #24714 also updates the Omarchy manual's recommended local models to match current picks, including a 96 GB split for AMD Strix Point systems.[14]

Two low-level memory fixes from contributor Spencer Bull deserve a special cheer for anyone running AMD laptops or mini-PCs with unified memory (where the main processor and graphics chip share one pool of RAM).
PR #24674 teaches `omarchy system stats memory` to count free carved-out VRAM (video memory reserved by your computer's BIOS), which Linux previously hid from the available model total.[15]
PR #24673 fixes a rounding quirk where a unified-memory system could report a fake `0.0 GiB active` graphics cap even while a local model was already loaded.[16]

Finally, if you use the OpenCode coding agent, PR #22767 fixes a nasty performance bug where a 15-minute background refresh scanned the entire `opencode.db` database across 17 collectors and caused regular CPU spikes.[17]
Omarchy now keeps one shared, lightweight SQLite cache (a fast local lookup index) so those scans stay quiet.[17]

## Multi-monitor, Hyprland 0.57, and stability fixes

Under the hood, the biggest slice of yesterday's work—21 pull requests—went into making the desktop steadier across multiple monitors, laptop lids, and reloads.[31]

- **Faster, safer shell startup (PR #24741):** Fixed a startup crash where two parts of the desktop shell tried to look up app icons at the exact same time using a library that is not safe for simultaneous threads.[19]
- **Hyprland 0.57 monitor workspaces (PR #17549):** Fixed a bug where unplugging and reconnecting a display on Hyprland 0.57 (the tiling window manager that arranges Omarchy windows) could leave a monitor stranded on an empty workspace.[20]
- **Closed laptop lids with two monitors (PR #24468):** Keeps external screens on their own workspaces when your laptop lid is shut so windows do not jump back to the hidden laptop screen later.[21]
- **Flipping the bar and dock (PR #23968):** Contributor ThePrimeagen fixed a Wayland protocol crash that could happen when dragging the top bar or dock between horizontal and vertical screen edges.[22]
- **Notification click focus (PR #24618):** Clicking a desktop notification from terminals like Ghostty now matches the app's desktop entry more reliably so the right window actually comes to the front.[18]

## Channels, packages, and 39 new Marketplace plugins

While all of those core changes land in development for the next Omarchy release, here is what the live package channels actually offer right now as of early December 26, verified directly from each channel's package database.[27][28][29]

| Package | Stable channel | RC channel | Edge channel |
| :--- | :--- | :--- | :--- |
| `omarchy` | `4.6.3-1` | `4.6.3-1` | `4.6.3-1` |
| `linux-omarchy` | `1:7.3.10-6` | `1:7.3.10-6` | `1:7.3.10-7` |
| `hyprland` | `0.57.2-12.1` | `0.57.2-12.1` | `0.57.2-30` |
| `quickshell` | `0.3.2.r7.g2b4501a-15` | `0.3.2.r7.g2b4501a-15` | `0.3.2.r7.g2b4501a-18` |
| `omarchy-local-ai` | `0.22.0-1` | `0.22.0-1` | `0.30.0-1` |
| `shibumi-shell` | `0.2.13-1` | `0.2.13-1` | `0.3.0-1` |
| `flea` | `0.6.1-1` | `0.6.1-1` | `0.6.1-1` |

Notice how `stable` and `rc` are currently in lockstep on `omarchy 4.6.3-1` and kernel `1:7.3.10-6`, while `edge` is already carrying `omarchy-local-ai 0.30.0-1`, `linux-omarchy 1:7.3.10-7`, and `shibumi-shell 0.3.0-1`.[25][27][29]
Shibumi Shell 0.3.0, packaged in `omarchy-pkgs` PR #6778 and announced on X by Hancore Linux, introduces a new V3 vertical bar for the left or right screen edge in Light and Paper styles.[24][30]
Another quiet milestone in `omarchy-pkgs` is PR #6771 ("Ship Omarchy's skins"), which wires up packaging so the upcoming Skins feature can ship built-in skins as soon as it merges into core.[23]
Meanwhile, the Flea file manager (`0.6.1-1`) is now available across all three channels.[27][28][29]

Over in the Plugin Marketplace, community builders had a busy holiday too: 39 newly listed plugins arrived during our window, pushing the catalog from 6,183 to 6,223 listings.[26]
A few standouts caught our eye for everyday desktop and agent workflows:

- **Agent helpers in the top bar:** `andrei.quota` tracks AI subscription limits and Codex token usage by project, `sgruendel.agents-history` lets you search and resume past coding agent sessions, `io.github.hotwings06.ai-status` shows OpenCode working or waiting status, and `beyond.daifuku` draws a ring of active T3 Code threads.[26]
- **Display and comfort tools:** `io.github.hakanyilmazzz.sunlit` adjusts external monitor brightness to follow the sun using DDC/CI (the standard hardware channel monitors use to accept brightness commands over HDMI or DisplayPort), while `tmd.ember` toggles a Hyprland blue-light screen shader from the bar.[26]
- **Fast navigation and shares:** `io.github.agent2x0r.share-connect` brings a macOS Cmd+K style network drive mounter for SMB, SFTP, NFS, and WebDAV shares, and `mik.widget-hints` adds Vimium-style keyboard hint labels across all monitors.[26]

That is a remarkable amount of polish for a holiday weekend.
Most of today's core features—including Circle Reach, Drop, Sync, AirPods modes, and the AMD VRAM accounting fixes—are queued up on the development branch heading toward Omarchy 4.7, while `flea 0.6.1-1`, `qwen-code 0.32.0-1`, `t3code-bin 0.1.18-1`, and all 39 new Marketplace plugins are ready to explore today.[26][27][31]
See you tomorrow morning for the next Omarchy Daily!

## Sources

[1] https://github.com/omacom/omarchy/pull/19101 — omacom/omarchy PR #19101: Add Reach to Circle: one keyboard and mouse across your machines
[2] https://github.com/omacom/omarchy/pull/24582 — omacom/omarchy PR #24582: Add Circle Drop
[3] https://github.com/omacom/omarchy/pull/24583 — omacom/omarchy PR #24583: Add Circle Sync
[4] https://github.com/omacom/omarchy/pull/24605 — omacom/omarchy PR #24605: Keep the password out of the Circle panel and Folio when setting up ~/Circle
[5] https://github.com/omacom/omarchy/pull/24676 — omacom/omarchy PR #24676: Add AirPods listening modes and battery to the audio panel
[6] https://github.com/omacom/omarchy/pull/24748 — omacom/omarchy PR #24748: Add omarchy media command group with upscale, transcode, and ascii
[7] https://github.com/omacom/omarchy/pull/24654 — omacom/omarchy PR #24654: Uninstall from the menu without a terminal
[8] https://github.com/omacom/omarchy/pull/24651 — omacom/omarchy PR #24651: Rename Make something cool to Vibe Studios in the agents panel
[9] https://github.com/omacom/omarchy/pull/24648 — omacom/omarchy PR #24648: Move the Google web apps to Install > Service > Google, and add Gmail, Meet and more
[10] https://github.com/omacom/omarchy/pull/24659 — omacom/omarchy PR #24659: Pin a new AI subscription's desktop app to the dock, without a terminal launcher beside it
[11] https://github.com/omacom/omarchy/pull/24694 — omacom/omarchy PR #24694: Move desktop app launching into omarchy agent desktop
[12] https://github.com/omacom/omarchy/pull/24712 — omacom/omarchy PR #24712: Say how much memory a local model is short in the agents panel
[13] https://github.com/omacom/omarchy/pull/24713 — omacom/omarchy PR #24713: Say when Omavoice downloads its local brain
[14] https://github.com/omacom/omarchy/pull/24714 — omacom/omarchy PR #24714: Bring the manual's local model picks up to date
[15] https://github.com/omacom/omarchy/pull/24674 — omacom/omarchy PR #24674: Count free carved-out VRAM in omarchy system stats memory
[16] https://github.com/omacom/omarchy/pull/24673 — omacom/omarchy PR #24673: Ignore GPU cap rounding in omarchy system stats memory
[17] https://github.com/omacom/omarchy/pull/22767 — omacom/omarchy PR #22767: Fix 15-minute CPU spike from repeated opencode scans
[18] https://github.com/omacom/omarchy/pull/24618 — omacom/omarchy PR #24618: Fix notification clicks failing to focus the sender by matching its desktop entry
[19] https://github.com/omacom/omarchy/pull/24741 — omacom/omarchy PR #24741: Fix a crash looking up app icons as the shell starts
[20] https://github.com/omacom/omarchy/pull/17549 — omacom/omarchy PR #17549: Bring each monitor's workspaces back on Hyprland 0.57
[21] https://github.com/omacom/omarchy/pull/24468 — omacom/omarchy PR #24468: Keep a screen on its own workspaces with the laptop lid closed
[22] https://github.com/omacom/omarchy/pull/23968 — omacom/omarchy PR #23968: Reanchor Bar and Dock layer-shell surfaces across orientation flips
[23] https://github.com/omacom/omarchy-pkgs/pull/6771 — omacom/omarchy-pkgs PR #6771: Ship Omarchy's skins
[24] https://github.com/omacom/omarchy-pkgs/pull/6778 — omacom/omarchy-pkgs PR #6778: Update shibumi-shell to 0.3.0
[25] https://github.com/omacom/omarchy-pkgs/pull/6783 — omacom/omarchy-pkgs PR #6783: Sync upstream: omarchy-local-ai 0.30.0-1
[26] https://github.com/omacom/omarchy-plugin-marketplace/blob/main/site/catalog.json — Omarchy Plugin Marketplace catalog.json
[27] https://pkgs.omarchy.org/stable/x86_64/omarchy.db — Omarchy stable channel package database (x86_64)
[28] https://pkgs.omarchy.org/rc/x86_64/omarchy.db — Omarchy rc channel package database (x86_64)
[29] https://pkgs.omarchy.org/edge/x86_64/omarchy.db — Omarchy edge channel package database (x86_64)
[30] https://x.com/hancore_linux/status/2136769335787946319 — Hancore Linux on X: Shibumi Shell 0.3.0 for Omarchy
[31] https://github.com/omacom/omarchy/pulls?q=is%3Apr+is%3Amerged+merged%3A2026-12-25T05%3A00%3A00Z..2026-12-26T12%3A00%3A00Z — GitHub search: omacom/omarchy merged PRs (Dec 25 00:00 EST - Dec 26 07:00 EST)
[32] https://github.com/omacom/omarchy-pkgs/pulls?q=is%3Apr+is%3Amerged+merged%3A2026-12-25T05%3A00%3A00Z..2026-12-26T12%3A00%3A00Z — GitHub search: omacom/omarchy-pkgs merged PRs (Dec 25 00:00 EST - Dec 26 07:00 EST)
