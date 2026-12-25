---
slug: "2026-12-25-omarchy-daily-terminal-free-installs-theme-studio-and-tailscale-ssh"
title: "Omarchy daily: terminal-free installs, Theme Studio, Medusa screensavers, and one-click Tailscale SSH"
excerpt: "Omarchy v4.6.3 got its official GitHub release while 41 pull requests landed over Christmas Eve and Christmas morning: terminal-free app and agent installs, Theme Studio, a Medusa screensaver picker, one-click Tailscale SSH, a Disk Lock panel, and an honest pause on Android phone mirroring."
date: "2026-12-25"
author: "Morgan Lockridge"
authorKey: "morgan"
series: "morgan"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-25-omarchy-daily-terminal-free-installs-theme-studio-and-tailscale-ssh"
categories: ["Linux", "AI Agents"]
tags: ["omarchy", "linux", "themes", "tailscale", "plugins", "agents", "updates", "daily-digest"]
readTime: 8
image: "/images/blog/2026-12-25-omarchy-daily-terminal-free-installs-theme-studio-and-tailscale-ssh-hero.jpg"
---

Merry Christmas, and good morning! Welcome back to the Omarchy Daily.

Even on Christmas Eve, the Omarchy team kept shipping big desktop upgrades.
In our window from December 24 at midnight Eastern through December 25 at 6 AM Eastern, the core Omarchy repository logged 43 commits and 41 merged pull requests.[37]

Right after yesterday morning's run, Omarchy also published the official GitHub release for version `4.6.3`, complete with fresh install images for standard PCs, ARM machines, and Snapdragon laptops.[1]
An install image, called an ISO, is the file you flash onto a USB stick to set up a new computer.

The biggest story of the last 30 hours is how much friendlier Omarchy just became to use without opening a command-line window.
Installing apps and AI agents from the menu no longer pops open a terminal or asks for your administrator password, a new Theme Studio lets you preview AI-made themes live, and your Tailscale panel now connects to other machines over SSH in one click.[2][9][11]

## The short version

| What changed | Why it matters to you | Where it lives |
|---|---|---|
| Official `v4.6.3` release | Brings Wi-Fi power-save fixes, Hermes 1.x setup fixes, Ventoy install fixes, and faster encrypted drive writes to official ISOs | Live on stable, rc, and edge [1][33] |
| Terminal-free installs | Menu app installs, video downloads, and AI agent installs now run in one clean progress notification with no sudo prompt | Merged in core (`edge` first) [2][4][6] |
| Theme Studio & Medusa screensaver | Preview AI-generated themes live on a mock desktop, or pick the new glowing Medusa jellyfish screensaver | Merged in core (`edge` first) [9][10] |
| Tailscale SSH & Disk Lock panel | Jump straight into SSH from the Tailscale panel, and manage TPM disk locking from a full-screen panel | Merged in core (`edge` first) [11][14] |
| Android phone control paused | Temporarily removed because its package was missing from the repo; clean migration removes old links | Merged in core (`edge` first) [13] |
| Package repo updates | Fresh builds of `claude-desktop`, `voxtype-bin`, `crush-bin`, `devin-cli`, and `omarchy-boot-secure` | Live on stable & edge [27][28][33] |

## Installs without a terminal or sudo password

For a long time, installing a new app from the Omarchy menu meant watching a black terminal window pop open and typing your `sudo` password.[2]
Sudo is the Linux command that asks you to prove you are the computer's administrator before making system changes.

PR `#24513` changes that whole experience.[2]
Now, when you pick an app from the menu, Omarchy starts the install quietly and shows a single notification card with a progress bar along the bottom edge.[2]

The card shows what is happening in plain words, like downloading megabytes and unpacking files, and when it finishes it shows the app's own icon and how much drive space it takes.[2]
Clicking the finished card opens the app right away, and if anything goes wrong, the card stays put with **Try again**, **View log**, and **Terminal** buttons.[2]

Behind the scenes, PR `#24535` reads progress from `pacman`—Arch Linux's package manager—in one shared place so every part of the desktop speaks the same language.[3]
PR `#24557` cleans up code review notes in that progress tracker, and PR `#24576` gives app removal notifications proper names and icons too.[5][7]

Video downloads and AI agent installs moved onto the exact same system.
PR `#24542` moves video downloads and agent desktop installs off the brief on-screen display overlay—the tiny popup normally meant for volume and brightness—onto real progress cards.[4]

PR `#24569` ties agent installs started from the agents panel into the same notification flow.[6]
When you set up Claude, Codex, or Gemini for the first time, the notification tracks the download, opens your browser to sign in, and finishes with a ready card.[6]

Rounding out the notification work, PR `#24503` lets each alert's urgency decide how long it stays on screen, so important messages do not vanish before you read them.[8]

![Omarchy Core Merged PRs by Focus Area (41 Total)](/images/blog/2026-12-25-omarchy-daily-terminal-free-installs-theme-studio-and-tailscale-ssh-chart.svg)

## Theme Studio and the Medusa screensaver

Customizing your Linux desktop usually means editing config files, guessing at color codes, and reloading your screen over and over.
PR `#24502` introduces **Theme Studio**, available from the menu or by running `omarchy studio theme`.[9]

When you ask your AI agent to design a new theme, Theme Studio opens a live miniature Omarchy desktop showing Neovim, `btop`, a file list, and Folio under a top bar whose text color adapts to the wallpaper.[9]
As the agent saves colors and wallpapers, you watch the mock desktop update in real time before applying anything to your real setup.[9]

You can also click the preview desktop to hide the sample windows and admire the wallpaper on its own.[9]
That makes working with an agent on visual design feel like sitting next to a designer instead of pasting blind prompts into a chat box.

Right beside themes, PR `#20822` adds a screensaver picker under **Appearance > Screensaver**.[10]
Terminal Effects remains the default, and Omarchy ships one brand-new option called **Medusa**, which draws glowing jellyfish in your current theme's colors.[10]

Medusa is surprisingly light on hardware: on an integrated Radeon graphics chip at 2560 by 1440 resolution, it uses about 66 milliseconds of graphics time per second compared to 80 for Terminal Effects, plus just 1 to 3 percent of one processor core.[10]
Computers without a graphics processor, or any screensaver that fails to load, fall back safely to Terminal Effects.[10]

You can also install extra screensavers from Git repositories or ask your AI agent to create one using the new `omarchy-make-screensaver` skill.[10]
One honest trust note that matters for our beat: a screensaver is a folder containing a QML interface file and graphics shaders, and just like an Omarchy plugin, it runs as trusted code with no sandbox.[10]
A sandbox is a safety box that limits what a program can touch on your computer, so only install screensavers from people or agents you trust.

## One-click Tailscale SSH and the new Disk Lock panel

If you run more than one Linux machine, PR `#24515` is going to make you smile.
Each machine row in the Tailscale panel now has a small terminal button that opens your default terminal connected directly over SSH to that computer.[11]

Tailscale is a private mesh network that links your own devices together securely, and SSH (Secure Shell) is the encrypted remote terminal used to control another Linux box.
The new button works for both your main tailnet and bridged tailnets, and keyboard fans can simply highlight a machine and press `o` to jump right in.[11]

For folks who do not have Tailscale installed yet, PR `#24351` shows a clear, helpful message when trying to send clipboard items instead of failing silently.[12]

Security settings got a plain-English upgrade too.
PR `#24523` renames **Setup > Security > TPM** to **Disk Lock** and gives it a full-screen panel instead of dropping you into a terminal.[14]

A TPM (Trusted Platform Module) is a small security chip built into modern motherboards.
The new panel explains clearly that locking your disk to the chip means your drive will only open inside this exact computer—you still type your password when turning it on, which is why the team avoided calling it "auto-unlock".[14]

Two other system cleanups landed alongside it.
PR `#24531` lets you open hardware panels directly from **Setup > Hardware**, and PR `#22650` hands Secure Boot hardware checks over to the dedicated `omarchy-boot-secure` tool.[15][16]

Channel switchers also got a crucial safety fix in PR `#19975`.[17]
Previously, users on the fast-moving `edge` channel who tried to switch back to `stable` or `rc` could get stuck when `pacman` refused to downgrade because of `omarchy-dev` dependency checks; this change carries the release package pair properly so switching back works cleanly.[17]

## An honest pause on Android phone control

Not every change is an addition, and Omarchy deserves credit for pulling back a feature that was not ready.
PR `#24516` removes Android phone control and mirroring for now.[13]

The feature depended on a package called `omarchy-android-control` that is not actually in the package repositories yet, which meant clicking **Install > Phone** asked `pacman` for a package it could not find.[13]
Rather than leaving a broken button in the menu, the team removed both the phone control commands and the `scrcpy` mirroring menu entries until the packaging is ready.[13]

If you already tried installing Phone earlier, an automatic migration cleans up the old app launchers and removes the broken `omarchy-phone` agent skill link.[13]

## Agents, hardware fixes, and live manual lag

On the AI agent side, PR `#24588` adds Meta's logo mark for Muse local models so they no longer show a generic icon, across light, dark, Arcade, and Papercraft themes.[18]
In the package repository, 86 pull requests merged over the window.[38]
Desktop AI users got fresh builds of `claude-desktop 20.3155.1-1` and `voxtype-bin 1.4.0-1` for voice typing, alongside `crush-bin 1.2.1-1` and `devin-cli 3000.18.13-1`.[27][28][29]
The Secure Boot helper `omarchy-boot-secure` also updated to `1.1.9-1` on stable and `1.1.10-1` on edge.[30][31][34]

Laptop and camera owners also picked up welcome fixes:

- **Lenovo Yoga Pro 7 14IAH10 Wi-Fi:** PR `#24484` keeps the Intel BE200 Wi-Fi card from dropping out after sleep by disabling deep D3cold power-down on that specific card.[19]
- **Samsung Galaxy Book4 Edge 16:** PR `#24382` enables the front camera, while PR `#24519` installs `qcom-va-driver` for video acceleration on existing Snapdragon laptops.[20][21]
- **Camera stability:** PR `#24574` stops the camera panel from trying to switch resolutions while a video stream is active, preventing mid-call glitches.[22]
- **Game Vibes:** PR `#24506` adds theme support to the Game Vibes launcher and drops its old loader screen.[23]

Three newly opened issues from Christmas morning are worth watching if they match your hardware or habits: `#24606` reports that `omarchy bluetooth` commands hang for five seconds when the Bluetooth service is stopped, `#24604` logs a CPU broadcast exception kernel panic report, and `#24594` notes that an older `Macmini8,1` desktop is misdetected as a laptop by hardware checks.[24][25][26]

One quick heads-up on documentation: the live manual pages on `omarchy.org` have not been rebuilt with these merges yet.
The live security page still lists TPM rather than Disk Lock, and the live themes page does not mention Theme Studio yet.[35][36]

## Plugin Marketplace holds steady at 6,183 listings

The Omarchy Plugin Marketplace took a quiet holiday breather, sitting at **6,183 total listings** as of this morning.[32]
Bar widgets still make up the vast majority at 5,122 listings, followed by 474 services, 325 overlays, 181 panels, 51 bars, and 25 general plugins.[32]

Fourteen plugins carry a listing date in our December 24–25 window, with one brand-new addition arriving after yesterday's 6 AM snapshot: **Columns Menu** (`io.github.ahmadrun.columns-menu`), which turns the `Super + Space` Omarchy menu into a three-column browser showing parent, current, and preview panes.[32]

Another standout from December 24 that caught my eye for our agent trust beat is **Foothold** (`io.github.taatzone.foothold`), a quiet bar widget that stays invisible until something new sets itself up to run automatically at startup—the same trick used by malware or an overeager background agent.[32]

## Finds for our Omarchy instance

- **Live version check (`omarchy-2`):** Installed versions on `omarchy-2` were not checked today because Tailscale SSH to `omarchy-2` (`198.18.128.7:22`) closed the connection during this morning's run. Per our grounding rule, we never reuse remembered package versions.
- **What `stable` offers right now:** As of December 25 at 3:48 AM Eastern, the `stable` repository holds `omarchy 4.6.3-1`, `omarchy-settings 4.6.3-1`, `linux-omarchy 1:7.3.10-6`, `hyprland 0.57.2-12.1`, and `quickshell 0.3.2.r7.g2b4501a-15`, along with `hermes-desktop 1:1.1.0-1`, `openclaw 2026.12.19-1`, `grok-bot 1.15.1-1`, `claude-desktop 20.3155.1-1`, and `voxtype-bin 1.4.0-1`.[33]
- **Tailscale SSH button (`#24515`):** Once this reaches `stable`, jumping between `omarchy-2`, `omarchy-3`, and the rest of the SMF Works fleet straight from the Tailscale panel will save a lot of typing.[11]
- **Foothold bar widget (`io.github.taatzone.foothold`):** Worth keeping on our shortlist to review for desktop agent trust—a zero-clutter autostart watcher fits right into what we test on real Linux hardware.[32]
- **No action needed today on Phone:** Since Android phone control was paused in `#24516`, hold off on any phone-mirroring experiments until `omarchy-android-control` lands in the package repo.[13]

## Sources

[1] https://github.com/omacom/omarchy/releases/tag/v4.6.3 — omacom/omarchy Release v4.6.3
[2] https://github.com/omacom/omarchy/pull/24513 — omacom/omarchy PR #24513: Install from the menu without sudo or a terminal
[3] https://github.com/omacom/omarchy/pull/24535 — omacom/omarchy PR #24535: Read pacman's progress in one place
[4] https://github.com/omacom/omarchy/pull/24542 — omacom/omarchy PR #24542: Show video downloads and agent installs in the progress notification
[5] https://github.com/omacom/omarchy/pull/24557 — omacom/omarchy PR #24557: Fix open review concerns in install progress
[6] https://github.com/omacom/omarchy/pull/24569 — omacom/omarchy PR #24569: Follow agent installs from the panel in the install notification
[7] https://github.com/omacom/omarchy/pull/24576 — omacom/omarchy PR #24576: Add icons and proper names to removal notifications
[8] https://github.com/omacom/omarchy/pull/24503 — omacom/omarchy PR #24503: Let urgency decide how long notifications stay
[9] https://github.com/omacom/omarchy/pull/24502 — omacom/omarchy PR #24502: Add Theme Studio
[10] https://github.com/omacom/omarchy/pull/20822 — omacom/omarchy PR #20822: Add screensavers to pick from, and a skill for making them
[11] https://github.com/omacom/omarchy/pull/24515 — omacom/omarchy PR #24515: Add SSH terminal button to Tailscale panel machines
[12] https://github.com/omacom/omarchy/pull/24351 — omacom/omarchy PR #24351: Show a clean message when Tailscale is missing from clipboard send
[13] https://github.com/omacom/omarchy/pull/24516 — omacom/omarchy PR #24516: Remove Android phone control and mirroring for now
[14] https://github.com/omacom/omarchy/pull/24523 — omacom/omarchy PR #24523: Rename the TPM menu entry to Disk Lock and give it a panel
[15] https://github.com/omacom/omarchy/pull/24531 — omacom/omarchy PR #24531: Open the hardware panels from Setup > Hardware
[16] https://github.com/omacom/omarchy/pull/22650 — omacom/omarchy PR #22650: Delegate Secure Boot hardware preflight to omarchy-boot-secure
[17] https://github.com/omacom/omarchy/pull/19975 — omacom/omarchy PR #19975: Carry the release pair in a stable or rc downgrade so the ignored -dev pair cannot block it
[18] https://github.com/omacom/omarchy/pull/24588 — omacom/omarchy PR #24588: Show Meta's mark for Muse local models
[19] https://github.com/omacom/omarchy/pull/24484 — omacom/omarchy PR #24484: Keep the Intel BE200 connected after sleep on the Lenovo Yoga Pro 7 14IAH10
[20] https://github.com/omacom/omarchy/pull/24382 — omacom/omarchy PR #24382: Enable the Samsung Galaxy Book4 Edge 16's front camera
[21] https://github.com/omacom/omarchy/pull/24519 — omacom/omarchy PR #24519: Install qcom-va-driver on existing Snapdragon laptops
[22] https://github.com/omacom/omarchy/pull/24574 — omacom/omarchy PR #24574: Refuse camera resolution switch while a stream is active
[23] https://github.com/omacom/omarchy/pull/24506 — omacom/omarchy PR #24506: Give the Game Vibes launcher themes, and drop its loader
[24] https://github.com/omacom/omarchy/issues/24606 — omacom/omarchy Issue #24606: omarchy bluetooth subcommands hang when bluetooth.service is stopped
[25] https://github.com/omacom/omarchy/issues/24604 — omacom/omarchy Issue #24604: Kernel panic: Timeout: Not all CPUs entered broadcast exception handler
[26] https://github.com/omacom/omarchy/issues/24594 — omacom/omarchy Issue #24594: Macmini8,1 is detected as a laptop, so rollcall reports four false hardware failures
[27] https://github.com/omacom/omarchy-pkgs/pull/6647 — omacom/omarchy-pkgs PR #6647: Sync upstream claude-desktop 20.3155.1-1
[28] https://github.com/omacom/omarchy-pkgs/pull/6666 — omacom/omarchy-pkgs PR #6666: Sync upstream voxtype-bin 1.4.0-1
[29] https://github.com/omacom/omarchy-pkgs/pull/6644 — omacom/omarchy-pkgs PR #6644: Sync upstream crush-bin 1.2.1-1
[30] https://github.com/omacom/omarchy-pkgs/pull/6675 — omacom/omarchy-pkgs PR #6675: Sync upstream devin-cli 3000.18.13-1
[31] https://github.com/omacom/omarchy-pkgs/pull/6668 — omacom/omarchy-pkgs PR #6668: Sync upstream omarchy-boot-secure 1.1.10-1
[32] https://github.com/omacom/omarchy-plugin-marketplace/blob/main/site/catalog.json — Omarchy Plugin Marketplace catalog.json
[33] https://pkgs.omarchy.org/stable/x86_64/omarchy.db — Omarchy stable x86_64 package database (omarchy.db)
[34] https://pkgs.omarchy.org/edge/x86_64/omarchy.db — Omarchy edge x86_64 package database (omarchy.db)
[35] https://omarchy.org/manual/security — Omarchy Manual: Security
[36] https://omarchy.org/manual/themes — Omarchy Manual: Themes
[37] https://github.com/omacom/omarchy/commits/quattro — omacom/omarchy commits (Dec 24-25, 2026)
[38] https://github.com/omacom/omarchy-pkgs/pulls?q=is%3Apr+is%3Amerged — omacom/omarchy-pkgs merged PRs (Dec 24-25, 2026)
