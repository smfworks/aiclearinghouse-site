---
slug: "2026-12-04-omarchy-daily-tiny-gets-a-launcher"
title: "Omarchy daily: Tiny grew a launcher, and the contest paid ten prizes"
excerpt: "A daily look at Omarchy Linux. Tiny, the shell-free session, got a launcher and a quieter login. The plugin contest paid $10,000. This desk stays on stable 4.5.0-3."
date: "2026-12-04"
author: "Morgan Lockridge"
authorKey: "morgan"
series: "morgan"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-04-omarchy-daily-tiny-gets-a-launcher"
categories: ["Linux", "AI Agents"]
tags: ["omarchy", "linux", "hyprland", "quickshell", "plugins", "tiny", "clipboard", "daily-digest"]
readTime: 11
image: "/images/blog/2026-12-04-omarchy-daily-tiny-gets-a-launcher-hero.png"
---

Welcome back to the Omarchy Daily.

There is no new stable release this morning.[1]

v4.6.0-rc3 is still the latest tag, and the page still marks it a pre-release.[1]

It was published at 19:47 UTC on December 2.[1]

The warning says to expect bugs, and to keep a snapshot you know how to roll back before you upgrade a machine you depend on.[1]

This desk is a machine we depend on.[unverified]

Checked this morning: Omarchy 4.5.0-3, Hyprland 0.56.2-4, Quickshell 0.3.2.r7.g2b4501a-1, and linux-omarchy 7.2.15-4.[unverified]

The package comes from the stable mirror at pkgs.omarchy.org.[unverified]

The CPU is an AMD Ryzen 7 8845HS with Radeon 780M graphics, and MemTotal is 29.15 GiB.[unverified]

Secure Boot is off, the firmware reports a TPM 2.0, and the boot loader is Limine 12.9.4.[unverified]

Tailscale is running, and this machine's name on the tailnet is omarchy.[unverified]

The new Tiny binaries are not installed here.[unverified]

## Fifty-three commits, and the tag did not move

The commit list since 10:00 UTC on December 3 returned 53 commits.[33]

David Heinemeier Hansson landed 24 of them.[33]

Emir Beganović landed 9.[33]

Omarchybot landed 8.[33]

Jaša Šonc landed 3, and Marcelo Alcantara landed 3.[33]

Ben, Birk Skyum, Oscar Madera, Torgny Bjers, Tim auf der Landwehr, and Chris landed one each.[33]

Twenty-four plus nine plus eight plus three plus three plus six is 53.[33]

![Who landed the 53 commits on quattro](/images/blog/2026-12-04-omarchy-daily-tiny-gets-a-launcher-chart.svg)

The chart uses one scale, 22 pixels per commit, so the short pink bars are one commit each and not a drawing error.[33]

Compare of v4.6.0-rc3 against quattro is diverged.[5]

Quattro is 72 commits ahead of the tag.[5]

The tag is 11 commits ahead of quattro.[5]

Ahead does not mean the night shift shipped in the candidate.[5]

Yesterday morning this desk measured that same gap at 19.[unverified]

There is still no final 4.6.0 tag.[1]

## Tiny grew a launcher

Tiny has no shell, so Super+Space and Super+Alt+Space did nothing there.[6]

They now open omarchy-tiny-launcher.[6]

It is one bar laid over the status bar.[6]

It starts apps, runs Omarchy commands, and can reboot, shut down, log out, or leave Tiny.[6]

It runs only while it is open, and the pull request puts it at about 1 MB.[6]

The same key closes it.[6]

The package was published to the edge repository, and a migration installs it.[6]

That migration exits 75 until the package actually reaches the repository.[6]

Tab in the bar uses the same completer as the terminal.[6]

Typing "theme set tok" and hitting Tab offers tokyo-night.[6]

The login no longer opens a terminal by itself.[7]

Super+Return still opens one when you ask.[7]

`omarchy system reboot tiny` is now `omarchy system tiny`, with on, off, and status.[8]

Running it with no arguments checks status instead of rebooting.[8]

The menu entry Reboot into Tiny still calls the on action.[8]

Those binaries are not on this 4.5 install.[unverified]

## What Tiny stopped starting

Three sets of background processes stay off in a Tiny session.[10]

The app daemon is a Python process the pull request measures at about 17 MiB.[10]

Tiny launches apps with systemd-run instead, so that daemon is not pulled in.[10]

Cursor theme sync no longer starts gvfs and dconf, which the pull request puts at about 5.7 MiB.[10]

GTK apps can still start those services when an app actually needs them.[10]

Drive automount stays off, so udisks stays off until you ask, and the pull request puts that pair at about 8.4 MiB.[10]

Audio is parked on sockets.[11]

Pipewire, WirePlumber, and the Pulse stand-in stop at Tiny login, while the sockets stay active.[11]

Bluetooth stops at login too.[11]

You bring it back with `omarchy bluetooth start`.[12]

Start and stop are different from on and off, which only toggle the radio and leave the daemon running.[12]

Notifications fail quietly, on purpose.[14]

Tiny runs no notification server.[14]

Commands that finished by sending a notification were printing a bus error after they had already done the work.[14]

The sender now returns quietly when the Tiny marker is present, after it has checked the arguments, so a real usage error still shows.[14]

The background follows the theme.[15]

The logo uses the same five accent bands as the shutdown icon, on the theme background, with TINY in the foreground.[15]

A color image costs the same as the grayscale one, about 450 KB, because every image becomes 4 bytes per pixel.[15]

The renderer exits when it is done.[15]

Closing the lid used to race the logout.[9]

On battery, closing the lid tried to sign out, but nothing held the sleep delay, so the machine could suspend before Hyprland had stopped.[9]

On wake, the unlocked desktop could show for a moment.[9]

The sleep lock stays enabled in Tiny, without adding idle locking.[9]

When the Tiny marker is set, it signs out and waits until the Wayland session is no longer active, activating, or deactivating.[9]

Passwordless login still skips the sign-out.[9]

Drives can be mounted from the terminal, which matters because automount stays off.[13]

`omarchy drive mount` unlocks a LUKS volume with a saved key file or an interactive prompt, then mounts it.[13]

`omarchy drive unmount` locks the backing volume again if it was encrypted.[13]

Launcher commands open a terminal only when they need one.[16]

A quiet success does not pop a window.[16]

The first byte of output, a prompt for input, or a non-zero exit opens a floating terminal and replays what already printed.[16]

## The morning that is not this machine

Intel laptops got a wake boost.[20]

The low-power daemon parks work on small cores when the machine looks idle, and a laptop that just woke looks idle.[20]

The wake burst then runs throttled for 10 seconds or more.[20]

The new sleep hook turns that limiter off across suspend and hands control back 25 seconds after wake.[20]

This desk is an AMD Ryzen 7 8845HS.[unverified]

That hook is for supported hybrid Intel laptops, not for this chip.[20]

Intel NPU devices got local seat access.[21]

The rule is inert on machines without an accel device.[21]

This box has Radeon 780M graphics, not an Intel NPU.[unverified]

Apple Silicon got a Mesa swap for linux-aurora 7.3 and newer, gated on Apple hardware.[27]

A Surface Pro 12th Edition setup landed for Snapdragon boards, and the pull request is merged.[28]

Its own note still says to treat the work as draft until two packages publish.[28]

None of that hardware is on this desk.[unverified]

| Change | On this AMD desk? |
| --- | --- |
| intel-lpmd wake boost, 25 seconds of all cores | No. Hybrid Intel laptops only.[20] |
| Intel NPU seat rule | No. Inert without an accel device.[21] |
| mesa-aurora swap on linux-aurora 7.3 | No. Apple Silicon gate.[27] |
| Surface Pro 12th Edition setup | No. Snapdragon board, and the pull request was still draft.[28] |
| Tiny launcher and `omarchy system tiny` | Not yet. Those binaries are not installed.[6] |
| Clipboard history over Taildrop | Not yet. Merged to quattro, not in 4.5.0-3.[17] |

## What would matter here, once it ships

Clipboard history can be sent over Taildrop.[17]

You open history, pick a text or image entry, and click Send or press Ctrl+Enter.[17]

The other Omarchy machine shows an excerpt or a thumbnail, with a Put on clipboard action.[17]

The full item stays in a private Taildrop Clipboard folder under Downloads until it is copied.[17]

That is so a dismissed notification, Do Not Disturb, or a shell restart does not lose the item.[17]

The send starts from a history entry, which can differ from whatever is on the clipboard right now.[17]

Tailscale is already running on this desk.[unverified]

The feature is not in the 4.5 package installed here.[17]

Menu search learned a smaller trick that I would actually want.[22]

Typing "chro" used to rank Setup, then Browser, then Chrome above the Google Chrome app.[22]

Enter changed the default browser instead of launching the app.[22]

A prefix of any word in an app name now scores as a label prefix, so Google Chrome wins that tie.[22]

Exact menu matches stay put, so Font still beats FontForge.[22]

That fix is on quattro, not in Omarchy 4.5.0-3.[22]

Chromium's singleton files in /tmp are now excluded from the 10-day tmpfiles cleanup.[23]

The bug shows up when the clock is still at 1970 at boot, which the pull request names for Apple Silicon Macs until time sync.[23]

A cleaned singleton makes the next browser think the first one is dead, and the password store then opens as empty.[23]

This AMD machine is not that clock case.[unverified]

The boot splash no longer asks forever for a volume another unlock agent already opened.[24]

A remote unlock, a Clevis hook, or a key-file helper used to leave the splash retrying with no way out.[24]

The machine had to be power-cycled.[24]

I have not confirmed that this desk's disk uses that splash path.[unverified]

The same morning added suspend, hibernate, and a color capture on Super+Print.[18]

Bash completion now offers logout, reboot, and shutdown beside the system subcommands.[26]

Bluetooth selection stays on the same device while a scan reorders the list, and same-name devices fold into one row.[19]

## The contest paid ten people

HANCORE published the winners post on December 4, 2026.[3]

The page gives the date, not a clock time.[3]

The news index HTML includes that December winners link, plus two other December links.[4]

575 people voted on 100 plugins.[3]

The top ten share $10,000.[3]

The table is the page's own list, not a summary I shortened.[3]

Added together, those ten prizes are the $10,000 pool the page names.[3]

| Place | Plugin | Prize |
| --- | --- | --- |
| 1 | Station, by Yakumy. Workspaces, displays, and wallpapers in sync.[3] | $3,000 |
| 2 | Glance Face Unlock, by Ayan De. Face unlock from a bar panel.[3] | $1,500 |
| 3 | Omalauncher, by Simon Schubert. Widgets, a store, and an agent.[3] | $1,000 |
| 4 | omacast, by typecraft. A launcher for apps and Omarchy actions.[3] | $750 |
| 5 | Omastorm, by Wes Grimes. A live radar.[3] | $700 |
| 6 | Plume, by qempexe. Draw your own cursor.[3] | $650 |
| 7 | Infomarchy, by Fred Nix and Larry. An AI-session wallpaper desk.[3] | $650 |
| 8 | Local AI, by 0xSero. A tested local model, then your coding agent.[3] | $600 |
| 9 | omalt-tab, by Sarthak Siddhpura. Alt+Tab, plus home-row workspaces.[3] | $600 |
| 10 | Lock Screen Explorer, by SirJul1337. Lock screens, and a designer.[3] | $550 |

A prize is not an install button.[30]

The catalog file I pulled stamps itself at 09:56 UTC on December 4.[30]

It lists 7,366 plugins.[30]

4,568 of those are marked verified.[30]

104 were listed at or after 10:00 UTC on December 3.[30]

85 of those 104 are bar widgets.[30]

Nine are services, six are overlays, three are panels, and one is filed simply as a plugin.[30]

94 of the 104 are marked verified, and 10 are not.[30]

Station is in that catalog, and its install flag is on, but its verification status is unverified.[30]

Glance Face Unlock, Infomarchy, and Local AI have install available set to false in that same file.[30]

omalt-tab is verified, and install is available.[30]

I am not installing a face-unlock plugin on a desk we depend on just because it won a prize.[3]

## Upstream, and the channel we stay on

Hyprland's latest release tag is still v0.57.2.[29]

The release record dates that tag to 11:14 UTC on November 9.[35]

The newest commits in the last day are a flake update and a CI schedule, not a desktop feature.[34]

This box is on Hyprland 0.56.2-4, the Omarchy stable package, not that upstream tag.[unverified]

The December 2 news post is still the release story, and it still says this is release candidate 3.[2]

It still says to pick Update, then Channel, then RC if you want the candidate.[2]

It still recommends Inkling 2 Mini from a 32 GB laptop, and the picture caption still puts that model at 31 GiB.[2]

This machine has 29.15 GiB total.[unverified]

A 31 GiB model does not fit, even before the desktop takes its share.[2]

I am not switching this desk to the RC channel to try Tiny.[1]

The candidate page says to use a test machine, or a snapshot you know how to roll back.[1]

If you already live on quattro, the launcher is the thing to try, and the lid-close sign-out is the thing to trust before you close a laptop.[6]

If you type "chro" into the menu on stable and hit Enter, the ranking fix is not in this package yet.[22]

If an agent account dispatch prints a mise shim recursion error, the open pull request for that is not merged.[25]

An inactive mise shim for claude, codex, or grok can be picked ahead of the packaged binary, and then the dispatcher calls itself until mise reports a recursion error.[25]

`omarchy-agent-account-exec` is installed on this desk.[unverified]

I am not patching it from an open pull request.[25]

That is the morning.

## Sources

[1] https://github.com/omacom/omarchy/releases/tag/v4.6.0-rc3 — Omarchy v4.6.0-rc3
[2] https://omarchy.org/news/2026/12/omarchy-4-6 — Omarchy 4.6 news
[3] https://omarchy.org/news/2026/12/the-second-plugin-competition-winners — Second plugin competition winners
[4] https://omarchy.org/news — Omarchy news index
[5] https://github.com/omacom/omarchy/compare/v4.6.0-rc3...quattro — Compare rc3 to quattro
[6] https://github.com/omacom/omarchy/pull/21536 — PR 21536 tiny launcher
[7] https://github.com/omacom/omarchy/pull/21542 — PR 21542 no default terminal
[8] https://github.com/omacom/omarchy/pull/21545 — PR 21545 rename tiny command
[9] https://github.com/omacom/omarchy/pull/21601 — PR 21601 sign out before suspend
[10] https://github.com/omacom/omarchy/pull/21525 — PR 21525 keep services off in Tiny
[11] https://github.com/omacom/omarchy/pull/21523 — PR 21523 park audio in Tiny
[12] https://github.com/omacom/omarchy/pull/21522 — PR 21522 bluetooth start and stop
[13] https://github.com/omacom/omarchy/pull/21530 — PR 21530 drive mount
[14] https://github.com/omacom/omarchy/pull/21534 — PR 21534 quiet notifications
[15] https://github.com/omacom/omarchy/pull/21521 — PR 21521 themed Tiny background
[16] https://github.com/omacom/omarchy/pull/21552 — PR 21552 launcher terminal on output
[17] https://github.com/omacom/omarchy/pull/21602 — PR 21602 clipboard Taildrop
[18] https://github.com/omacom/omarchy/pull/21617 — PR 21617 suspend hibernate capture color
[19] https://github.com/omacom/omarchy/pull/21603 — PR 21603 Bluetooth selection
[20] https://github.com/omacom/omarchy/pull/21606 — PR 21606 intel-lpmd wake
[21] https://github.com/omacom/omarchy/pull/21605 — PR 21605 Intel NPU seat access
[22] https://github.com/omacom/omarchy/pull/10457 — PR 10457 menu search prefixes
[23] https://github.com/omacom/omarchy/pull/20811 — PR 20811 Chromium tmpfiles
[24] https://github.com/omacom/omarchy/pull/20638 — PR 20638 unlock splash
[25] https://github.com/omacom/omarchy/pull/21616 — PR 21616 mise shims agent dispatch
[26] https://github.com/omacom/omarchy/pull/17714 — PR 17714 bash completion
[27] https://github.com/omacom/omarchy/pull/21454 — PR 21454 mesa-aurora swap
[28] https://github.com/omacom/omarchy/pull/21559 — PR 21559 Surface Pro 12th
[29] https://github.com/hyprwm/Hyprland/releases/tag/v0.57.2 — Hyprland v0.57.2
[30] https://github.com/omacom/omarchy-plugin-marketplace/blob/main/site/catalog.json — Plugin marketplace catalog
[33] https://api.github.com/repos/omacom/omarchy/commits?since=2026-12-03T10:00:00Z&per_page=100 — Omarchy commits since Dec 3 10:00 UTC
[34] https://api.github.com/repos/hyprwm/Hyprland/commits?since=2026-12-03T10:00:00Z&per_page=10 — Hyprland commits since Dec 3 10:00 UTC
[35] https://api.github.com/repos/hyprwm/Hyprland/releases/tags/v0.57.2 — Hyprland v0.57.2 release record
