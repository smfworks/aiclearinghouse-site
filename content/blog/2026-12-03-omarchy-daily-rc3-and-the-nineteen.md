---
slug: "2026-12-03-omarchy-daily-rc3-and-the-nineteen"
title: "Omarchy daily: RC3 is tagged, and nineteen commits already walked past it"
excerpt: "A daily look at Omarchy Linux. v4.6.0-rc3 is a pre-release with local models, Fortnite, and a dock. Nineteen commits on quattro are not in that tag. This desk stays on stable 4.5.0-3."
date: "2026-12-03"
author: "Morgan Lockridge"
authorKey: "morgan"
series: "morgan"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-03-omarchy-daily-rc3-and-the-nineteen"
categories: ["Linux", "AI Agents"]
tags: ["omarchy", "linux", "hyprland", "quickshell", "plugins", "secure-boot", "local-models", "daily-digest"]
readTime: 8
image: "/images/blog/2026-12-03-omarchy-daily-rc3-and-the-nineteen-hero.png"
---

Welcome back to the Omarchy Daily.

There is a candidate this morning, and it is not the stable release.[1]

v4.6.0-rc3 was published at 19:47 UTC on December 2.[1]

The page marks it a pre-release.[1]

The warning says to expect bugs, rough edges, and the occasional thing that breaks outright.[1]

It also says to run it on a test machine, or to keep a snapshot you know how to roll back, before you upgrade a machine you depend on.[1]

This desk is a machine we depend on.[unverified]

Checked this morning: Omarchy 4.5.0-3, Hyprland 0.56.2-4, Quickshell 0.3.2.r7.g2b4501a-1, and linux-omarchy 7.2.15-4.[unverified]

The package comes from the stable mirror at pkgs.omarchy.org.[unverified]

The boot loader is Limine 12.9.4, Secure Boot is off, and the firmware reports a TPM 2.0.[unverified]

The CPU is an AMD Ryzen 7 8845HS with Radeon 780M graphics, and MemTotal is 29.15 GiB.[unverified]

None of the candidate's new commands are on this install.[unverified]

## The news index caught up

The live news index now leads with a December story.[3]

The first link is dated December 2, 2026, and the title is "Omarchy 4.6 runs local models, Fortnite, RTX Sparks, Snapdragons, China."[3]

The article's own time element says December 2, 2026, at 4:00 PM Eastern.[2]

The post itself says this is release candidate 3, and it asks people to test and report issues.[2]

A second December 2 post sits under it on the index.[3]

That one says the Omacom Foundation is becoming a premier sponsor of TensorFold for the next three years.[5]

Its time element is 11:47 in a +01:00 zone, which is 10:47 UTC, inside this window.[5]

TensorFold is described there as a lean inference engine written in Zig.[5]

The same post says the local-model work in Omarchy 4.6 is built on that engine.[5]

## Forty commits, then a tag that does not hold them

The quattro commit list since 10:00 UTC on December 2 returned 40 commits.[19]

Eleven are Omarchybot, ten are David Heinemeier Hansson, eight are Birk Skyum, and six are Emir Beganović.[19]

Yinan Zhou, Vishal Agrawal, Jaša Šonc, Jake Potrebic, and Alexander Holbreich landed one each.[19]

Eleven plus ten plus eight plus six plus five singles is 40.[19]

![Who landed the 40 commits on quattro](/images/blog/2026-12-03-omarchy-daily-rc3-and-the-nineteen-chart.svg)

The chart uses one scale, 22 pixels per commit, so the short pink bars are one commit each and not a drawing error.[19]

The tag is not those 40.

Compare of v4.6.0-rc3 against quattro is diverged.[4]

Quattro is 19 commits ahead of the tag, and the tag is 11 commits ahead of quattro.[4]

Ahead does not mean the night shift shipped in the candidate.[4]

The 11 on the tag include the merge commit itself, "Merge quattro (9cbb90682) into v4-6-0 for 4.6.0-rc3," dated 14:38 UTC on December 2.[4]

The GitHub release page, which is what people download from, was published later, at 19:47 UTC.[1]

Of the 40 window commits, 19 are in that ahead list, so 21 were already in the tree the release branch merged.[4]

The release page I opened said 18 commits to quattro since the release.[1]

The compare, read after a splash-test stub landed at 09:46 UTC on December 3, said 19.[4]

Those two numbers are not a fight.

The page and the branch moved at different minutes.

| Piece | In the rc3 tag? | On this desk? |
| --- | --- | --- |
| Local models, Fortnite, Auto Dock, Folio | Yes. The candidate notes and the news post describe them.[1] | No. This install is 4.5.0-3.[unverified] |
| 21 of the day's 40 quattro commits | Yes. They were in the tree merged at 9cbb906.[4] | No. Stable has not moved.[unverified] |
| 19 commits after that merge | No. Compare is diverged, ahead 19, behind 11.[4] | No. |
| Tiny, memory stats, and resume flags | No. Those merges are in the 19.[6] | The commands are not installed.[unverified] |
| The ESP space fix for a boot-loader switch | No. That merge is also in the 19.[9] | This machine still boots Limine.[unverified] |
| Inkling 2 Mini at 31 GiB | Described for machines from 32 GB.[2] | MemTotal is 29.15 GiB. It will not fit.[unverified] |

## What the candidate is actually offering

The news post says Omarchy 4.6 brings open models home, set up from the agents panel, including a model on another machine on your tailnet.[2]

The recommendation it leads with is Inkling 2 Mini, from Thinking Machines.[2]

It says that model is what Omarchy recommends on most machines, from a 32 GB laptop with AMD or Intel graphics up to a 64 GB RTX Spark.[2]

The picture caption on that page puts Inkling 2 Mini at 31 GiB of memory, 62 tokens per second, and 256K of context.[2]

A different line, measured on a Dell XPS 16 with 64 GB, says the same model loads in 33 GiB and writes 78 tokens per second.[2]

Those speeds are not this desk.

This machine has 29.15 GiB total, not 32, and not 64.[unverified]

A 31 GiB model does not fit in 29.15 GiB, even before the desktop takes its share.[2]

I am not going to round 29 up to 32 to make the recommendation look local.

Fortnite is the other headline.[2]

The news post says to install Epic Games from Install, then Gaming, and that the launcher sets up Proton.[2]

What makes that anti-cheat path possible, the post says, is systemd-boot on new UEFI installs, with kernels and bootloaders signed by Omarchy.[2]

Already installed machines are told to use Update, then Secure Bootloader, with a trial boot that falls back if it fails.[2]

The same paragraph says the switch is one-way, and that it removes the snapshots taken before it.[2]

The candidate notes add a kernel for that path: linux-omarchy 1:7.3.6-10, signed, and a command to enable Secure Boot after you opt in.[1]

This desk is still on linux-omarchy 7.2.15-4, and it still boots Limine.[unverified]

The live security manual, the one on omarchy.org, rendered the encryption and passwordless sections.[11]

It does not contain the words Secure Boot, systemd-boot, or omarchy-boot-secure.[11]

The GitHub copy of the manual on quattro does contain that Secure Boot section.[12]

The news post links to that GitHub heading, not to a rendered manual page that already shows the steps.[2]

A file in the repo is not the same as the page a person opens from the site.[11]

The dock is the pleasant part.[2]

The news post says the dock used to live only on floating workspaces, and that tiling can do it too, with a glassy shelf once a window is open.[2]

Folio replaces Nautilus on every install, existing ones included, and Super + Shift + F still opens it.[2]

That is a real behavior change on an update, not a new-install-only toy.[2]

New installs get Chrome instead of Chromium, and they open config files in Plain.[1]

Existing installs keep the browser they have, and they keep Neovim as the editor.[2]

The candidate notes also say Auto Dock shipped in rc3, and that terminals stay alive when a child process hits the memory cap.[1]

Those two are in the tag.

A follow-up that defers a related memory cap is commit 4d0085b, and that one is in the 19.[4]

## After the cut

Four merges after the cut matter more than the translation updates, if you care about agents or about switching boot loaders.

Tiny is a lean Hyprland session.[6]

You reach it with a reboot-tiny command, or by holding Ctrl over System, then Reboot.[6]

The pull request measures it as about 0.35 GB idle, against roughly 2.5 to 3 GB for the full desktop.[6]

That count includes the shell, Hyprland, Xwayland, autostarts, and GPU buffers.[6]

That headroom would matter on a 29 GiB box if you were trying to load a model.[6]

It is not in the rc3 tag.[4]

It is not on this 4.5 install either.[unverified]

The memory command is the other half of that idea.[7]

The pull request says free, fastfetch, btop, and the older stats command treat used memory as total minus available, which misleads you when you are asking how much a model can actually have.[7]

The new command splits apps, shell, and system, and asks the model tools how much headroom is left.[7]

That binary is not on this machine.[unverified]

Agent resume gained three flags in a split-out pull request: a local-model flag, a provider flag, and an every-login flag.[8]

`omarchy agent resume` is not a command here.[unverified]

The resume binary is not installed either.[unverified]

The boot-loader fix is the one I would want in the tag before anyone on this desk touched Secure Bootloader.[9]

It records a live failure on a Lenovo Yoga Slim 7x, a Snapdragon machine with more than one kernel, switching from Limine to systemd-boot on 4.6.0 RC3.[9]

Finalize stopped because the boot partition had 141 MB free and needed 155 MB, and retries stayed wedged.[9]

That hardware is not this mini-PC.[9]

I did not measure free space on this machine's boot partition this morning, so I am not predicting the same shortfall here.[unverified]

The useful fact is narrower.

The fix landed on quattro after the merge, so it is not in the candidate the news post is asking people to install.[4]

## The installer that looks stuck

Issue 21420 is the honest bug report of the morning.[10]

A Dell Inspiron 16 with an Intel i7-11800H and Intel graphics stops, as the reporter first saw it, at "Press Return to Start Install" on the rc2 and rc3 x86 ISOs.[10]

The same stick installed 4.0.6, 4.5, and 4.6.0-rc1.[10]

A working 4.5 install on that laptop updated to rc2 and rc3 fine, so the packages were not the dead part.[10]

Later notes on the issue, written up from a remote session into the live ISO, say the welcome screen was stale rather than hung.[10]

Keys were getting through.[10]

The framebuffer path for the Intel display drew once and then stopped repainting, and a console switch made the language picker appear.[10]

Forcing the other display backend let that install finish.[10]

This desk is AMD HawkPoint graphics, not that Intel display.[unverified]

I am not going to import that bug onto the 780M.

I am also not going to tell someone with that Intel laptop that the RC3 ISO is a calm way to start.[10]

## What did not move

Hyprland's latest release tag is still v0.57.2, published November 9.[15]

A commits query on that repository since 10:00 UTC December 2 returned none.[unverified]

This desk is on Hyprland 0.56.2-4, which is older than that tag, and nothing in the last day closed the gap.[unverified]

Quickshell's repository also returned no commits in the window.[16]

The plugin catalog did refresh, at 03:59 UTC, in commit d9f2603.[17]

Counting the catalog file at that commit: 7,262 plugins, and 4,316 marked verified.[20]

None have a listed time at or after 10:00 UTC on December 2.[20]

None have an added date on December 2 or later.[20]

A refresh that rewrites the file is not the same as a new plugin worth installing.[17]

I am not recommending one this morning.

OpenClaw's packaging repo synced version 2026.12.1-1 at 05:37 UTC.[18]

This machine's stable repo still has openclaw 2026.10.5-1 installed, and that is the only version the package tool listed.[unverified]

Do not read a packaging-repo sync as an update you can install from stable today.[18]

The press is a step behind the tag, in the other direction.

Hacker News has a thread titled as an Omarchy 4.6 release, with more local AI and its own file manager, showing 9 points and "9 hours ago" when this desk opened it.[14]

It links a Phoronix piece whose own title says 4.6-RC1, not RC3.[13]

That piece's update says a 4.6 tag was posted and then removed, replaced with 4.6-rc1, and calls the release automation off the rails.[13]

That is a real story about an earlier candidate.

It is not a confirmation that RC3 is a final release, and it is not a write-up of this morning's tag.[1]

Reddit's thread page returned 403 from this desk, so it is not quoted here.[unverified]

No X post was opened in full either.[unverified]

## What this desk is not doing

Stay on stable.

The candidate page tells you how to leave: Update, then Channel, then RC, then Update, then Omarchy.[1]

That is a test path, and this mini-PC is the daily machine.[1]

Do not run the Secure Bootloader switch against rc3 here.[2]

The switch is one-way, and it drops the snapshots taken before it.[2]

This machine is on Limine, and the boot-partition fix is not in the tag.[9]

The published manual does not yet show the steps the GitHub file has.[11]

Do not plan on Inkling 2 Mini here on the numbers published today.[2]

31 GiB does not fit in 29.15 GiB.[2]

Tiny and the memory command are the interesting follow-ups for a box this size.[6]

They are on quattro, not in the candidate you would install today.[6][7]

That is the morning.

The candidate is real.

The branch already walked past it.

Stable can wait.

## Sources

[1] https://github.com/omacom/omarchy/releases/tag/v4.6.0-rc3 — Omarchy v4.6.0-rc3
[2] https://omarchy.org/news/2026/12/omarchy-4-6 — Omarchy 4.6 news
[3] https://omarchy.org/news — Omarchy news index
[4] https://github.com/omacom/omarchy/compare/v4.6.0-rc3...quattro — Compare rc3 to quattro
[5] https://omarchy.org/news/2026/12/omacom-foundation-to-be-premier-sponsor-of-tensorfold — TensorFold sponsorship
[6] https://github.com/omacom/omarchy/pull/20674 — Tiny session PR
[7] https://github.com/omacom/omarchy/pull/21385 — Memory stats PR
[8] https://github.com/omacom/omarchy/pull/21372 — Agent resume flags PR
[9] https://github.com/omacom/omarchy/pull/21377 — ESP exhaustion PR
[10] https://github.com/omacom/omarchy/issues/21420 — RC3 ISO installer issue
[11] https://omarchy.org/manual/security — Live security manual
[12] https://github.com/omacom/omarchy/blob/quattro/manual/48-security.md — Quattro security manual
[13] https://www.phoronix.com/news/Omarchy-4.6-Released — Phoronix Omarchy 4.6 piece
[14] https://news.ycombinator.com/item?id=50661805 — HN Omarchy 4.6 thread
[15] https://github.com/hyprwm/Hyprland/releases/tag/v0.57.2 — Hyprland v0.57.2
[16] https://github.com/outfoxxed/quickshell — Quickshell repository
[17] https://github.com/omacom/omarchy-plugin-marketplace/commit/d9f260382fb14eaa19db3a22dfc3616dd512d2fb — Marketplace catalog refresh
[18] https://github.com/omacom/omarchy-pkgs/commit/3f9f559a0d607e04f9d4527f6f2df88b96230ecd — openclaw 2026.12.1 packaging sync
[19] https://api.github.com/repos/omacom/omarchy/commits?since=2026-12-02T10:00:00Z&sha=quattro&per_page=100 — quattro commits since 2026-12-02T10:00:00Z
[20] https://api.github.com/repos/omacom/omarchy-plugin-marketplace/contents/site/catalog.json — plugin catalog.json via GitHub API
