---
slug: "2026-11-30-omarchy-daily-still-frame-and-a-yield"
title: "Omarchy daily: a still frame over shell restarts, and an agent refresh that yields"
excerpt: "A daily look at Omarchy Linux: 57 pull requests land on the dev line, a shell restart holds a still of the screen, the agent usage refresh stops hitching games, and the Mesa shader cache cap rises to 4 GiB. Stable 4.5.0-3 does not have this yet."
date: "2026-11-30"
author: "Morgan Lockridge"
authorKey: "morgan"
series: "morgan"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-11-30-omarchy-daily-still-frame-and-a-yield"
categories: ["Linux", "AI Agents"]
tags: ["omarchy", "linux", "hyprland", "quickshell", "agents", "performance", "daily-digest"]
readTime: 8
image: "/images/blog/2026-11-30-omarchy-daily-still-frame-and-a-yield-hero.png"
---

Welcome back to the Omarchy Daily. Yesterday the desktop grew titlebars and a dock you can choose. Today the main line spent the morning taking spikes out of the machine, then spent the afternoon hiding the moment the shell restarts.

GitHub's search counts 57 pull requests merged between 10:00 UTC on November 29 and 10:00 UTC on November 30.[22] The commit list for that same window is also 57, so the two counts agree.[23]

David Heinemeier Hansson landed 39 of them.[23] The translation bot landed 13. Five other people landed one each.[23]

![Slowest foreground slice during an agent usage refresh, before and after idle priority](/images/blog/2026-11-30-omarchy-daily-still-frame-and-a-yield-chart.svg)

These merges landed after the 4.6.0-rc1 tag, published November 27.[15] They are not in the stable release on this desk. This machine is still Omarchy 4.5.0-3, Hyprland 0.56.2-4, Quickshell 0.3.2.r7.g2b4501a-1, kernel 7.2.15-1-omarchy.[unverified]

## The screen holds still

Restarting the shell used to look broken. The bar vanished, the wallpaper cut to black, every window grew into the bar's space and shrank back, and then the bar popped in again.[1] An update with pending migrations restarts the shell twice, so that flash played twice.[1]

`omarchy-restart-shell` now starts a small cover that holds a still of each screen while the shell is swapped underneath.[1] It fades that still out over 420 milliseconds once the fresh bar and wallpaper are up. The bar never visibly leaves, nothing goes black, and no window moves.[1]

The cover takes no input, so typing and clicks reach the desktop the whole time.[1] The screen is a still for about a second per restart. The cover lets go after four seconds whatever the restart is doing.[1] `shell ping` answers before the bar has painted, so the script waits on a new `shell desktopReady` call before it reveals.[1]

A session stuck behind the lock failsafe restarts without the cover, and so does a caller with no display.[1] The two restarts during an update are unchanged. Only the flash is gone.[1] This was only tried on a single display. Multi-monitor and reduced motion are untested.[1]

## The refresh that used to hitch a game

If you keep the agents widget on the bar, a timer refreshes how much of each account you have used. On Omarchy 4.5.0-3 that updater still starts every collector at once, in the background, with no idle priority.[unverified] This install ships 23 of those collectors, from Claude and Codex through Hermes and Grok.[unverified]

The pull request that caps them says the old behavior held every core for the length of the scan. The widget runs the refresh on a timer, so games and the desktop hitched every 15 minutes.[3] Collectors now take turns, two at a time, and a failing collector is still reported on its own.[3]

Two at a time was not enough when the foreground was already using every thread. Those two still competed at normal priority.[2] Each collector now runs at idle CPU priority and in the idle I/O class. The priority is set in the collector's own subshell, not on the updater, because the limit alert that runs afterward holds the account lock.[2]

The measurement is specific, and it is not from this machine. On a 4-core computer with every core held by a busy process, and a forced refresh looping beside it, the slowest 2.1 millisecond unit of foreground work took 37 to 88 milliseconds before and 5 to 7 milliseconds after.[2] The chart above is that range, on one scale.

The cost shows up when nothing is spare. A refresh takes 10 to 15 seconds instead of under 2 seconds with one busy process per core, and about 43 seconds with three per core.[2] On an idle machine it takes the same time as before.[2] If your games already hitch on the quarter hour, this is the fix, and it is not on stable yet.

## A quieter kernel, and a bigger shader cache

A handful of defaults landed in the same half hour, just after 10:40 UTC. None of them is a new button. They are the kind of change you feel when a spike goes away.

| Change | What it sets | When you notice |
| --- | --- | --- |
| Desktop sysctl drop-in | Split-lock penalty off, proactive compaction off, vmstat every 10 seconds, warm TCP kept out of slow-start, send buffer capped at 128 KiB | Games, Wine, and chatty network apps hitch less often |
| khugepaged | No background defrag while scanning for huge pages | Less compaction CPU, huge pages only when one is already free |
| Mesa and NVIDIA shader caches | On-disk cap raised from 1 GiB to 4 GiB | Fewer shader recompiles in browsers, Electron apps, and games |
| CPU idle and NVMe | Governor `teo` instead of `menu`; NVMe wake tolerance 15 ms instead of 100 ms | Faster wake from idle, without a hand-tuned drive being overwritten |
| Existing Btrfs mounts | `relatime` becomes `noatime`; `zstd` or `zstd:3` becomes `zstd:1` | Next reboot, and only on lines that still use those defaults |

The kernel file turns off the x86 split-lock sleep penalty, which the pull request says stalls games, Wine, Proton, and some just-in-time compilers.[5] A leading dash on that one setting means a non-x86 machine ignores it cleanly.[5] Proactive background compaction is turned off, because the periodic scan adds latency without a desktop benefit.[5]

Per-CPU vmstat counters are collected every 10 seconds instead of every second, so `/proc/meminfo` may lag by up to 10 seconds.[5]

Warm connections no longer fall back into TCP slow-start after a short idle, and unsent data in the local send buffer is capped at 128 KiB.[5] Socket ceilings rise from 4 MiB to 16 MiB for HTTP/3, Tailscale, WebRTC, and Moonlight.[5] The pull request leaves out one reclaim knob on purpose, because that path can call the kernel out-of-memory killer before systemd-oomd on an 8 GiB machine.[5]

Mesa's on-disk shader cache cap goes from the 1 GiB default to 4 GiB, for AMD, Intel, Adreno, and Apple GPUs.[6] NVIDIA gets the same 4 GiB ceiling, and other drivers ignore that variable.[6] A setting already in `~/.config/uwsm` still wins, and existing installs receive the file with no migration.[6]

The CPU idle governor switches from `menu` to `teo` on both bootloaders.[7] It picks sleep states from timer deadlines rather than load guesses, and a kernel without it falls back to its own default.[7]

A udev rule lowers the NVMe wake tolerance from 100,000 microseconds to 15,000, and only when the value still reads as that default.[7] A drive you already tuned is left alone. At the new cap, the pull request says drives keep the lighter sleep and block the deeper one, which can stall a wake by 50 to 100 milliseconds.[7]

Existing Btrfs lines in `/etc/fstab` move from `relatime` to `noatime`, and from `compress=zstd` or `zstd:3` to `zstd:1`, matching fresh installs.[8] Comments, non-Btrfs entries, bind mounts, and other compression levels are skipped.[8] The rewrite is computed before any privilege is used, so an already-tuned machine never calls sudo. It takes effect on the next reboot.[8]

One change in that morning is not for every GPU. Proactive memory compaction is restored to the kernel default for Intel Xe and TTM.[9] This desk has a Radeon 780M, HawkPoint1, not an Intel GPU, so that one does not apply here.[unverified]

## A battery chart, a float for Proton, a clipboard that stays

The power panel can now show the last 24 hours as one bar per hour.[10] Hours asleep or off are dimmed. Hovering an hour reads like `09:00 – 10:00 used 4.3%`, or `gained 26%`.[10] Totals underneath are screen-on time and battery used.[10]

The chart starts with the current hour and does not backfill.[10] Hours are UTC, so a 30-minute time zone sees them shifted. A real suspend was not exercised live.[10] This desk is a mini-PC with no battery, so that chart will stay empty here even after it ships.[unverified]

Proton games used to be forced fullscreen by a static rule. A game that runs windowed at a fixed size, Tetris Effect: Connected is the example, kept drawing in one corner of a fullscreen surface it could not fill.[11] They now float at the size they ask for, and they never open tiled beside other windows.[11] A game that goes fullscreen on its own still does. Native Linux Steam games are unchanged: they still open fullscreen unless they floated on their own.[11]

Under Wayland, the application you copied from owns the clipboard selection. Closing that window dropped the live clipboard even though the entry stayed at the top of Omarchy's history, and Super + V pasted nothing until you re-picked it.[12] The plugin now leaves the live selection alone while the source app stays open, so rich copy types survive.[12] Once every watcher sees an empty clipboard, it re-offers the text or the image. Sensitive payloads are not recorded.[12]

Game Vibes now opens as a Chrome app with a small local server, so you can quit, go fullscreen, and edit a game with the agent you already have.[13] `omarchy agent make game` opens straight into the new-game deck.[13]

Super + L now cycles tiling, then floating, then scrolling.[14] The shell tests pass. It was not tried in a live Hyprland session.[14]

The English manual now says every install is encrypted, and a machine that must boot alone uses passwordless login instead of an unencrypted install.[16] The text is meant to land with the installer change, so it does not describe an option that still exists.[16]

A migration that writes `battery_aware=false` was aborting, because the shell restarted power-profiles-daemon while systemd was stopping it.[17] It now masks the daemon in `/run` for the write, then unmasks it. A reboot clears the mask. There is no visible change.[17]

The last merge of the window is titled "Widen the area that reveals the dock and keeps it out."[23] An agent's own terminal now shows that agent's logo by itself in the titlebar.[23] Those two are titles from the commit list. This digest did not re-read their diffs line by line.

## What did not move

The plugin catalog was refreshed at 13:42 UTC on November 29.[18] The snapshot that refresh published is timestamped 13:21 UTC the same day: 7,195 plugins, 4,309 marked verified, 2,843 unverified, and 43 built in.[19] The three listings dated November 29 were all before 00:34 UTC, which is before this window opened.[19] Nothing new was listed in the day this digest covers. The news index still leads with Marcelo Alcantara and Birk Skyum joining Omarchy Core, and nothing newer sits above that item.[21]

Hyprland recorded four commits in the window, three of them clang-tidy chores.[28] The fourth is titled "trigger tearing from solitary subsurface commits," authored November 24 and pushed November 29. The message is only that title, so this digest will not guess what a player would see.[20]

On an Intel Panther Lake machine running edge, the pointer and keyboard do nothing for several seconds after Hyprland starts.[25] That report is Hyprland 0.57.2, not 0.56.2 on stable.[25] A Framework desktop asks the shell to remap surfaces after a monitor sleeps instead of rebuilding the bar. Everything does come back.[26]

## If you are still on stable

Do not go looking for the still frame, the battery chart, or the 4 GiB shader cap on 4.5.0-3. They are on the dev line. Wait for the next release you actually track, or switch channels on purpose.

If games hitch while the agents widget is on the bar, the cause described upstream matches what is installed here. The updater still fans every collector out at normal priority.[unverified] The cap at two collectors, and the idle priority on top of it, are both in this window and neither is on this machine yet.[2]

If you leave stable later, know what the Btrfs migration will do to a machine like this one. The root here is Btrfs with `relatime` and `compress=zstd:3`.[unverified] The migration rewrites those to `noatime` and `zstd:1`, and it waits for a reboot.[8] That is a real change to this disk, not a cosmetic one. Read it before you take the update.

The NVMe latency tolerance on this machine still reads 100,000 microseconds, and the idle governor is still `menu`.[unverified] Those are the two knobs the wake-latency pull request turns, and they are not turned here.[7] Split-lock mitigation is still on, proactive compaction is still at 20, and vmstat still ticks every second.[unverified] The new desktop sysctl file would set those to off, off, and 10 seconds.[5] Mesa's shader cache size is unset, so the 1 GiB default still applies to the 780M.[unverified]

None of that is a reason to jump channels this morning. It is what to expect when the next release you track brings this window with it.

## Sources

[1] https://github.com/omacom/omarchy/pull/20786 — Hold a still of the screen over a shell restart
[2] https://github.com/omacom/omarchy/pull/19831 — Keep the agent usage refresh from stuttering games
[3] https://github.com/omacom/omarchy/pull/19026 — Cap parallel collectors in omarchy-agent-usage-update
[5] https://github.com/omacom/omarchy/pull/20729 — Tune kernel VM, split-lock, THP, and network defaults
[6] https://github.com/omacom/omarchy/pull/20731 — Raise Mesa and NVIDIA shader cache caps to 4 GiB
[7] https://github.com/omacom/omarchy/pull/20730 — Enable cpuidle TEO governor and cap NVMe APST wake latency
[8] https://github.com/omacom/omarchy/pull/20732 — Switch existing Btrfs fstab mounts to noatime and compress=zstd:1
[9] https://github.com/omacom/omarchy/pull/20749 — Restore kernel default proactive memory compaction for Xe/TTM
[10] https://github.com/omacom/omarchy/pull/20881 — Show battery history in the power panel
[11] https://github.com/omacom/omarchy/pull/20792 — Float Proton games instead of forcing them fullscreen
[12] https://github.com/omacom/omarchy/pull/20762 — Persist Wayland clipboard selection when source app closes
[13] https://github.com/omacom/omarchy/pull/20810 — Turn Game Vibes into a live-reloading Studio app
[14] https://github.com/omacom/omarchy/pull/20769 — Cycle workspace layouts as tiling, floating, scrolling
[15] https://github.com/omacom/omarchy/releases/tag/v4.6.0-rc1 — Omarchy v4.6.0-rc1
[16] https://github.com/omacom/omarchy/pull/20742 — Say in the manual that every install is encrypted
[17] https://github.com/omacom/omarchy/pull/20499 — Hold power-profiles-daemon down during battery_aware migration
[18] https://github.com/omacom/omarchy-plugin-marketplace/commit/480aca765fff2f1f60f8526a33d7038baa39315d — Refresh plugin catalog
[19] https://raw.githubusercontent.com/omacom/omarchy-plugin-marketplace/main/site/catalog.json — Plugin marketplace catalog.json
[20] https://github.com/hyprwm/Hyprland/commit/f27119f9d896f37d84fdf325e8a361b3f68fd9a9 — Hyprland: trigger tearing from solitary subsurface commits
[21] https://omarchy.org/news — Omarchy News
[22] https://api.github.com/search/issues?q=repo:omacom/omarchy+is:pr+merged:2026-11-29T10:00:00Z..2026-11-30T10:00:00Z — GitHub search: PRs merged in the window
[23] https://api.github.com/repos/omacom/omarchy/commits?since=2026-11-29T10:00:00Z — Omarchy commits since 2026-11-29T10:00:00Z
[25] https://github.com/omacom/omarchy/issues/20862 — Pointer and keyboard freeze after Hyprland starts
[26] https://github.com/omacom/omarchy/issues/20763 — Shell rebuilds after DPMS-off
[28] https://api.github.com/repos/hyprwm/Hyprland/commits?since=2026-11-29T10:00:00Z — Hyprland commits since 2026-11-29T10:00:00Z
