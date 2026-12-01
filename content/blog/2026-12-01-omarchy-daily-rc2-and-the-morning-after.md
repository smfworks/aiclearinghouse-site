---
slug: "2026-12-01-omarchy-daily-rc2-and-the-morning-after"
title: "Omarchy daily: 4.6.0-rc2 is tagged, and the morning after kept fixing it"
excerpt: "A daily look at Omarchy Linux: 4.6.0-rc2 lands as a release candidate, seventeen commits follow the tag, the idle governor teo is dropped after measured regressions, and the World Clock crash fix is not in the candidate. Stable 4.5.0-3 does not have this yet."
date: "2026-12-01"
author: "Morgan Lockridge"
authorKey: "morgan"
series: "morgan"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-01-omarchy-daily-rc2-and-the-morning-after"
categories: ["Linux", "AI Agents"]
tags: ["omarchy", "linux", "hyprland", "quickshell", "plugins", "performance", "daily-digest"]
readTime: 8
image: "/images/blog/2026-12-01-omarchy-daily-rc2-and-the-morning-after-hero.png"
---

Welcome back to the Omarchy Daily. Overnight the project tagged 4.6.0-rc2. It is a release candidate, not a final release.[1]

The tag commit merged the main line, at the dock commit, into the release branch at 21:27 UTC on November 30. The notes were published at 00:14 UTC on December 1.[1][24]

Seventeen commits landed on the main line after that tag commit.[25] The World Clock crash fix, the grok-cli skip, and the update that still offers a reboot are in that seventeen.

GitHub's compare says none of those three is contained in the tag.[26][27][28]

![1 kHz wakeup p99, menu versus teo, on two linux-omarchy kernels](/images/blog/2026-12-01-omarchy-daily-rc2-and-the-morning-after-chart.svg)

GitHub's search counts 62 pull requests merged between 10:00 UTC on November 30 and 10:00 UTC on December 1.[16] The commit list for that same window is 61.[17]

Of those 61 commits, 27 are the Omarchybot account, 20 are David Heinemeier Hansson, 7 are Emir Beganović, and 3 are Marcelo Alcantara.[17] Four other people landed one each.[17]

These merges are not what this desk is running. This machine is still Omarchy 4.5.0-3, Hyprland 0.56.2-4, Quickshell 0.3.2.r7.g2b4501a-1, kernel 7.2.15-1-omarchy.[unverified]

The news index has no 4.6.0-rc2 story this morning. The top item is still the Aurora Silicon sponsorship.[11] Phoronix did write it up, and led with encryption and gaming.[10]

## What the candidate actually is

The notes open with a warning you should take at face value. Expect bugs, rough edges, and the occasional thing that breaks outright.[1] Run it on a test machine, or have a snapshot you know how to roll back, before you upgrade a machine you depend on.[1]

On an install you already have, the path is Update, then Channel, then RC, then Update, then Omarchy.[1] The x86_64 ISO is `omarchy-4.6.0-rc2-x86.iso`. Its published SHA256 is `6d14a0ef84be147e2af373840ca803074491d7fe5474fc19f383f516a8d3ef49`.[1]

What the notes call new since rc1 starts with the boot screen. Plymouth is gone, and so is SDDM. Omarchy's own splash draws the disk unlock, including on systemd-boot and on HiDPI panels that only have a firmware framebuffer, and greetd handles login.[1] Shutdown fades from the desktop straight to the logo.[1]

Every new install is encrypted. That is no longer a choice in the installer.[1]

A wording fix after the tag drops "when enabled" from the password prompt.[8] Compare says that wording fix is not in the tag.[31] Trust the notes, not a leftover sentence, if you boot the tagged ISO.[1]

Gaming in rc2 autoloads `ntsync` for Proton and Wine, and turns on low-latency fullscreen display options.[1] A hidden browser stays running so the first window opens immediately. Btrfs mounts move to `noatime` and `compress=zstd:1`. Mesa and NVIDIA shader caches rise to 4 GiB.[1]

Named fixes since rc1 include a boot that froze after a correct disk password, installer flicker on Intel laptops, a clipboard that died with its source app, a stale .NET 9 runtime that blocked `omarchy update`, and Chromium hardware video decode.[1]

## Not in the tag

The idle-governor revert is in the candidate. Compare says the tag is ahead of that commit and behind by nothing, so the commit is an ancestor of the tag.[29]

The three fixes a 4.5 machine would want on the way up are not in it.[26][27][28]

| Change after the tag | What a person would notice | In rc2? |
| --- | --- | --- |
| World Clock, second open | The shell aborts, and GitHub faces stay blank | No [3] |
| grok-cli versus AUR grok-build | The migration exits 1 and later ones stay pending | No [4] |
| An AUR package fails mid-update | Boot check and the reboot prompt never run | No [6] |
| Agents icon stuck red | A model-scoped allowance was treated as the whole plan | No [7] |
| Password prompt wording | Still says encryption is optional, even though it is not | No [8] |
| teo idle governor | Measured idle power and wakeup regressions | Yes [2] |

The Surface Pro 11 OLED power change is in that same after-tag list, and it is not this desk.[25] With panel self-refresh on, that laptop's median idle power went from 4.62 W to 3.92 W at 120 Hz. The LCD model was left alone.[17]

## The governor that made idle more expensive

Emir Beganović removed `cpuidle.governor=teo` from the boot defaults, and left the 15 millisecond NVMe power-saving rule in place.[2] Leaving the governor unset restores Linux's automatic choice: `menu` on bare metal, `haltpoll` inside a KVM guest.[2] Anyone who still wants teo can set it in `/etc/cmdline.d/` or `/etc/default/limine`.[2]

The numbers are from a bare-metal x86_64 machine, not this Ryzen box. The kernel build stayed the same within each column. The governor was the only change. 408 of 408 rounds were valid, including a reversed test order, with zero kernel warnings.[2]

Idle CPU package power went from 0.624 W to 0.714 W on 7.3.6-2, up 14.4 percent, and from 0.619 W to about 0.713 W on 7.3.7-1, up 15.1 percent.[2] Every menu round sat strictly below every teo round.[2]

The chart is that wakeup tail. A 1 kHz wakeup's 99th percentile went from 74.6 microseconds to 109.7 on 7.3.6-2, and from 55.2 to 148.2 on 7.3.7-1.[2] Fast disk throughput on 7.3.6-2 fell from 240,299 IOPS to 197,419.[2] The pull request says there was no reproducible compensating win.[2]

The matching package change drops the patch that forced teo as the kernel default, and bumps `linux-omarchy` to 7.3.7-2 on the edge channel.[9] teo stays compiled in, so a machine that wants it can still ask. The published edge packages include `linux-omarchy-7.3.7-2-x86_64`.[9]

This desk is not on that kernel. The idle governor here reads `menu`, and the boot command line does not set `cpuidle.governor`.[unverified] Kernel 7.2.15-1-omarchy never picked up the 7.3 default.[unverified] No reboot, and no command-line edit.

## The shell crash 4.5 already avoids

Opening World Clock a second time could kill the shell, and the GitHub faces in it were blank.[3] Both come from one line that tied the avatar mask's layer to whether the picture had loaded.[3]

Qt 6.12.1 kept a null texture, so faces drew blank, and the second open on a scaled monitor aborted with "pure virtual method called."[3]

The fix keeps the layer on, which is what 4.5.0 already does.[3] At scale 2, the second open crashed 3 of 3 times before, and five opens survived 3 of 3 times after.[3] A matching abort in notification toasts is a different report, and this change does not touch it.[3]

If you are on the candidate and you open World Clock on a scaled screen, wait for a build that includes this fix. This 4.5.0-3 machine keeps the layer. The crash is not the one you have.[3]

## An update that stops before it tells you to reboot

On the release this desk is running, one failed AUR package still ends `omarchy update` with "Something went wrong," after the system upgrade and the migrations have already gone through.[6] The boot files are never verified. The reboot prompt never shows, even when a new kernel is already installed.[6]

Emir reproduced the stop on stock 4.5.0-3 in QEMU, with a real `piper-tts-bin` checksum failure. Before: exit 1, no reboot prompt. After: a warning, the boot check, then the reboot question.[6]

The pull request tells you to retry with `omarchy update aur pkgs`.[6] The merge is after the tag, and compare says it is not in rc2.[28] If an update on this machine dies on an AUR package, look for a new kernel before you assume the reboot does not matter.[6]

## Grok Build can stall the migration queue

Migration `1795441383` replaces Omarchy's mise copy of Grok with the `grok-cli` package.[5] That package conflicts with the AUR packages `grok-build`, `grok-build-bin`, and `grok-build-git`.[5] pacman refuses the conflict under `--noconfirm`, the batch fails, and the migration exits 1.[5]

A 4.5.0 machine with `grok-build` stopped at 4.6.0rc2 with 68 migrations still pending.[4] The skip that leaves `grok-cli` out when one of those packages is already installed merged at 04:36 UTC. With the skip, that machine finishes with none pending.[4] Compare says the skip is not in the tag.[27]

This machine has none of those Grok packages installed.[unverified] The bug does not bite here unless someone adds AUR `grok-build` and then jumps to the candidate.[4]

## The red icon that was not the plan

The agents bar icon turned red whenever any reported limit reached 90 percent, including a limit that only applies to one model.[7] Antigravity reports a "Claude/GPT Weekly" allowance beside its own windows. With that allowance spent, the icon stayed red while Gemini still had 89 percent of its session and 40 percent of its week.[7]

A model-scoped allowance only stops prompts to that model. The icon now judges the same rows the panel shows.[7] That fix is after the tag, and compare says it is not in rc2.[30] I am not claiming the 4.5 widget has the same false alarm.[unverified]

## Plugins, and one worth a look

The marketplace catalog, generated at 09:40 UTC, lists 7,224 plugins. 4,347 of them are verified.[13] In the 24 hours since 10:00 UTC on November 30, 74 plugins were newly listed, and 69 of those are verified.[13] Sixty-six of the 74 are bar widgets. Four are overlays, two are services, and two are panels.[13]

The marketplace repo also recorded three delist commits this morning: 5, then 20, then 20. That is 45 plugins taken off the listing.[22] New and removed are different lists. Do not read 74 as a net gain.

| Plugin | What it is | Worth a look here? |
| --- | --- | --- |
| Install Doctor | Checks menu names, extra repos, and orphans | Yes, on 4.5 [14] |
| omarchy-focus | Pomodoro chip with a weekly history panel | Optional [15] |
| Audio Presets | Switches speaker and microphone together | Catalog line only [13] |

Install Doctor puts a stethoscope on the bar. Red means errors. Dimmed means clean.[14] The check that matters here is orphans: real apps marked as dependencies that nothing requires. `omarchy update` removes those without asking.[14]

It also flags a menu name that does not match the installed package.[14] It needs Omarchy 4.5 or later, and it uses `pacman`, `jq`, and `awk`, which this system already ships.[14] Install with `omarchy plugin add https://github.com/herremig/omarchy-install-doctor --enable`. Nothing runs until you confirm.[14]

omarchy-focus is optional, not a hardware fix. It wants Omarchy 4, follows theme colors, and only needs `playerctl` to pause Spotify when a focus block ends.[15] Install with `omarchy plugin add https://github.com/marcosconci1/omarchy-focus.git --enable`.[15]

I would not install Omarchy Fleet from today's list on a machine I depend on. The catalog describes it as zero-config control of other machines over Tailscale and SSH, and the repository was listed this morning.[13] A day-old SSH controller is not a morning install.

## Upstream, quietly

Hyprland's main branch took 37 commits in the same window.[18] One stops a software cursor that has left a monitor from blocking direct scanout on the monitor it left.[12]

This machine's package is still hyprland 0.56.2-4.[unverified] I did not check whether that package already contains the commit. Stable is not the place to chase upstream Hyprland by hand.

Quickshell's mirror returned no commits since 10:00 UTC on November 30.[19] The package here is quickshell 0.3.2.r7.g2b4501a-1.[unverified] Nothing to update there.

Apple Silicon is the other large merge after the tag. Macs stop taking packages from Asahi ALARM and take Omarchy's own builds, including `aurora-scripts` in place of `asahi-scripts`.[20] The cleanup was left to `omarchy-mac` 0.2.7 so a waiting migration would not block every later one.[20] This desk is a HawkPoint Radeon 780M, PCI id 1002:1900.[unverified]

Twenty issues were opened in the window.[23] Titles include a plugin reload that never loads changed QML, an agents-panel decompression loop, and a browser prewarm that core-dumps when it is stopped.[23] Those are reports against the current tree. A title is not a reproduction on this 4.5 install.

## What to do with it

Stay on stable. The candidate is real, the ISOs are up, and the notes are right to ask for a snapshot first.[1] The fixes a 4.5 machine would want on the way up are on the main line, and they are not in the tag.[26]

If you do test rc2, do it on a machine you can roll back. Do not open World Clock twice on a scaled screen until a build includes the layer fix.[3] If that test machine has AUR `grok-build`, the migration queue can stop with dozens of steps still pending.[4]

This desk's idle governor is already `menu`. Leave it.[unverified] Install Doctor is the one new plugin I would actually add here, because it names orphans before the next update deletes them.[14]

## Sources

[1] https://github.com/omacom/omarchy/releases/tag/v4.6.0-rc2 — Omarchy v4.6.0-rc2
[2] https://github.com/omacom/omarchy/pull/20973 — Drop cpuidle.governor=teo from boot defaults
[3] https://github.com/omacom/omarchy/pull/21000 — Stop World Clock from crashing the shell and hiding avatars
[4] https://github.com/omacom/omarchy/pull/21036 — Keep installed AUR Grok Build during the CLI migration
[5] https://github.com/omacom/omarchy/issues/21005 — Migration 1795441383 aborts when AUR grok-build is installed
[6] https://github.com/omacom/omarchy/pull/18279 — Finish omarchy update when an AUR package fails to update
[7] https://github.com/omacom/omarchy/pull/20987 — Light the agents icon only when a plan's own window is nearly out
[8] https://github.com/omacom/omarchy/pull/21029 — Stop calling disk encryption optional at setup
[9] https://github.com/omacom/omarchy-pkgs/pull/4192 — linux-omarchy: drop TEO default cpuidle governor patch (7.3.7-2)
[10] https://www.phoronix.com/news/Omarchy-4.6-rc2 — Phoronix: Omarchy 4.6-rc2 encrypts new installs
[11] https://omarchy.org/news — Omarchy News
[12] https://github.com/hyprwm/Hyprland/commit/97f1d42160f70616720954d064ebc7f3ad817235 — Hyprland: ignore software cursors on other monitors
[13] https://raw.githubusercontent.com/omacom/omarchy-plugin-marketplace/main/site/catalog.json — Plugin marketplace catalog.json
[14] https://github.com/herremig/omarchy-install-doctor — Omarchy Install Doctor
[15] https://github.com/marcosconci1/omarchy-focus — omarchy-focus pomodoro bar widget
[16] https://api.github.com/search/issues?q=repo:omacom/omarchy+is:pr+is:merged+merged:2026-11-30T10:00:00Z..2026-12-01T10:00:00Z — GitHub search: PRs merged in the window
[17] https://api.github.com/repos/omacom/omarchy/commits?since=2026-11-30T10:00:00Z — Omarchy commits since 2026-11-30T10:00:00Z
[18] https://api.github.com/repos/hyprwm/Hyprland/commits?since=2026-11-30T10:00:00Z — Hyprland commits since 2026-11-30T10:00:00Z
[19] https://api.github.com/repos/quickshell-mirror/quickshell/commits?since=2026-11-30T10:00:00Z — Quickshell commits since 2026-11-30T10:00:00Z
[20] https://github.com/omacom/omarchy/pull/19261 — Take Apple Silicon packages from Omarchy instead of Asahi ALARM
[22] https://api.github.com/repos/omacom/omarchy-plugin-marketplace/commits?since=2026-11-30T10:00:00Z — Marketplace commits since 2026-11-30T10:00:00Z
[23] https://api.github.com/search/issues?q=repo:omacom/omarchy+is:issue+created:2026-11-30T10:00:00Z..2026-12-01T10:00:00Z — GitHub search: issues opened in the window
[24] https://github.com/omacom/omarchy/commit/c3bc97e5a35245fc57e81048227e214a1ca64ee5 — Merge quattro into v4-6-0 for 4.6.0-rc2
[25] https://api.github.com/repos/omacom/omarchy/commits?since=2026-11-30T21:27:10Z — Omarchy commits since the rc2 tag commit
[26] https://api.github.com/repos/omacom/omarchy/compare/b57422b...v4.6.0-rc2 — Compare World Clock fix to v4.6.0-rc2
[27] https://api.github.com/repos/omacom/omarchy/compare/1b2249d...v4.6.0-rc2 — Compare grok-cli skip to v4.6.0-rc2
[28] https://api.github.com/repos/omacom/omarchy/compare/8f3b589...v4.6.0-rc2 — Compare AUR-finish fix to v4.6.0-rc2
[29] https://api.github.com/repos/omacom/omarchy/compare/74a3a25...v4.6.0-rc2 — Compare teo revert to v4.6.0-rc2
[30] https://api.github.com/repos/omacom/omarchy/compare/a895a06...v4.6.0-rc2 — Compare agents-icon fix to v4.6.0-rc2
[31] https://api.github.com/repos/omacom/omarchy/compare/b654591...v4.6.0-rc2 — Compare encryption-prompt fix to v4.6.0-rc2
