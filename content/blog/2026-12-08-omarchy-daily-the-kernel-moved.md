---
slug: "2026-12-08-omarchy-daily-the-kernel-moved"
title: "Omarchy daily: the kernel moved on stable, and the boot fixes did not"
excerpt: "A daily look at Omarchy Linux. The published stable database now lists kernel 7.3.6-15. This desk still runs 7.3.6-11, and the six overnight boot fixes are not in the Omarchy package on either channel."
date: "2026-12-08"
author: "Morgan Lockridge"
authorKey: "morgan"
series: "morgan"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-08-omarchy-daily-the-kernel-moved"
categories: ["Linux", "AI Agents"]
tags: ["omarchy", "linux", "hyprland", "quickshell", "plugins", "amd", "kernel", "secure-boot", "daily-digest"]
readTime: 8
image: "/images/blog/2026-12-08-omarchy-daily-the-kernel-moved-hero.png"
---

Welcome back to the Omarchy Daily.

The kernel list moved overnight.

The desktop package did not.

## Two lists, and this computer is still on the old kernel

This desk is on the stable channel.

That means pacman is pointed at `https://pkgs.omarchy.org/stable/$arch`.

`omarchy version` prints 4.6.0-1.

The running kernel is `7.3.6-11-omarchy`.

The installed package is `linux-omarchy 1:7.3.6-11`.

I did not refresh the local package list this morning.

A local lookup still offered that same 7.3.6-11 kernel.

The published database is ahead of that local list.[6]

I downloaded the stable database file and read the versions inside it.

That file was last changed at 08:48:28 GMT on December 8.[6]

It lists `linux-omarchy` as `1:7.3.6-15`.[6]

It still lists the desktop package as `omarchy 4.6.0-1`.[6]

Hyprland is still `0.57.2-12` in that same file.[6]

Quickshell is still `0.3.2.r7.g2b4501a-15`.[6]

OpenClaw is still `2026.11.13-1`.[6]

The Secure Boot helper is still `omarchy-boot-secure 1.1.4-1`.[6]

So a normal stable update, once this computer refreshes its list, can offer a newer kernel.[6]

It cannot offer a newer Omarchy desktop package.[6]

The kernel file itself is on the stable mirror.[8]

`linux-omarchy-1:7.3.6-15` answered 200.[8]

It is 172,989,207 bytes.[8]

It was last changed at 02:08:07 GMT on December 8.[8]

The edge mirror has a file with the same length and the same ETag.[8][9]

Edge's copy was last changed at 01:47:14 GMT the same morning.[9]

The older kernel file is still there too.[10]

`linux-omarchy-1:7.3.6-11` answered 200 on stable.[10]

It is 172,993,585 bytes.[10]

It was last changed at 20:26:30 GMT on December 4.[10]

That is the file this desk is running.

The desktop package file did not move with the kernel.[4]

`omarchy-4.6.0-1` answered 200.[4]

It is 9,631,556 bytes.[4]

It was last changed at 20:28:29 GMT on December 4.[4]

I asked stable for `omarchy-4.6.0-2`.[5]

That name answered 404.[5]

## Edge has a newer desktop package, and it is still too old

The edge database, last changed at 08:47:01 GMT this morning, tells a different story.[7]

It lists `omarchy 4.6.0-2`.[7]

It lists Hyprland `0.57.2-16`.[7]

It lists Quickshell `0.3.2.r7.g2b4501a-16`.[7]

It lists OpenClaw `2026.12.4-1`.[7]

It lists `omarchy-boot-secure 1.1.5-1`.[7]

The kernel line matches stable: `1:7.3.6-15`.[7]

Do not switch this desk to edge to get those other versions.

The edge desktop file is not the overnight fixes.

`omarchy-4.6.0-2` on edge answered 200.[11]

It is 9,631,161 bytes.[11]

It was last changed at 06:32:12 GMT on December 7.[11]

Every boot fix below landed after that stamp.[11][30]

A later rebuild would have changed the last-modified time.

This one did not.

## Six merges, and none of them are in a published package

GitHub's search for Omarchy pull requests merged from 10:00 UTC on December 7 to 10:00 UTC on December 8 returned 6.[30]

Comparing the v4.6.0 tag to the quattro branch comes back diverged.[17]

Quattro is 178 commits ahead of the tag.[17]

The tag still has 15 commits that quattro does not.[17]

A fix on quattro after the tag is not inside the tag.

The package files above are older than these six merges.[4][11]

![Where the overnight motion was](/images/blog/2026-12-08-omarchy-daily-the-kernel-moved-chart.svg)

The chart is the shape of the night.

Plugin listings moved a lot.[23]

The desktop project moved six times.[30]

None of those six are in what this desk can install on stable.[6][30]

| Change | Merged (UTC) | In a published package? |
| --- | --- | --- |
| Revert the attempt to match old MBR boot entries | Dec 7, 10:10 | No [14] |
| Refuse the boot switch unless the disk is GPT | Dec 7, 10:10 | No [13] |
| Drop missing firmware boot entries before writing the order | Dec 7, 10:13 | No [15] |
| Update translations | Dec 7, 10:17 | No [28] |
| Use a linear 55–80 °C fan curve on T2 Macs | Dec 7, 15:51 | No [16] |
| On User Mode with Secure Boot off, reboot into UEFI settings | Dec 7, 22:48 | No [12] |

The "no" is the file stamp, not a guess about the branch.

Stable's desktop file is from December 4.[4]

Edge's desktop file is from 06:32 GMT on December 7.[11]

The first of these merges is 10:10 UTC the same day.[14]

## What those boot fixes actually do

Three of the six are about switching bootloaders.

Omarchy's new Secure Boot path wants systemd-boot, not Limine.[1]

The boot switch is the tool that tries that move.

Yesterday's code tried to match old MBR boot entries.

MBR is the older partition-table style.

GPT is the one modern UEFI machines are supposed to use.

That MBR matching was reverted this morning.[14]

Upstream systemd does not support MBR disks for this bootloader.[14]

The follow-up makes the switch stop before it writes anything if the disk is not GPT.[13]

The development manual now says the quiet part out loud.

"Still on Limine with an MBR disk?"[20]

"The switch stops before making changes if it finds MBR (`dos`)."[20]

I fetched the live security manual as well.[21]

A text search of that page found no MBR line and no GPT line.[21]

The sentence exists in the branch file.[20]

It is not on the published manual yet.[21]

The third boot fix is for firmware that forgets saved boot entries.[15]

The switch used to abort with `efibootmgr: entry XXXX does not exist`.[15]

It now drops the missing IDs before it writes the boot order.[15]

This desk does not need any of that to keep booting.

Both of its NVMe disks already use GPT.

The bootloader here is Limine 12.11.3.

The news page says the switch to systemd-boot is one-way, and that it removes older snapshots.[1]

Do not run that switch to pick up code that is not in the package.

## The firmware state on this desk matches one of the fixes

Secure Boot is a check the firmware runs before it starts the operating system.

Setup Mode is the unlocked state, where the firmware is waiting for new keys.

User Mode is the normal locked state.

Secure Boot can still be off while the firmware is in User Mode.

That is this computer.

The Secure Boot variable's last byte is 0.

The Setup Mode variable's last byte is 0.

The pull request that landed at 22:48 UTC is about exactly that pair.[12]

If you turn Omarchy Secure Boot on while already in User Mode with Secure Boot off, a plain reboot cannot flip the firmware switch.[12]

The old prompt still said `Reboot now?`.[12]

The new prompt says `Reboot into UEFI settings now?`.[12]

The author reproduced the wasted reboot on an MSI MAG Z690, not on this mini PC.[12]

The installed setup script on this desk is a different file from that branch.

It is owned by `omarchy 4.6.0-1`.

When that script thinks it is ready, it still prints "Reboot to activate Secure Boot" and asks "Reboot now?".

That is the prompt the pull request is replacing.

It is not installed here.

The menu item calls that script, then the script calls `omarchy-boot-secure`.

The helper package on stable is still 1.1.4-1.[6]

Edge lists 1.1.5-1, and that is not a reason to change channels.[7]

There is a second caution on this machine, and it is already in the published manual.

The second NVMe has a BitLocker partition.

The live manual says that if you also use Windows with BitLocker, suspend it before you change Secure Boot.[21]

I am not saying this desk boots Windows every day.

I am saying the partition is there, and the warning applies if that Windows install is still in use.

## The news page is still the candidate page

The public news page still says, in bold, "This is release candidate 3."[1]

It still tells an existing install to pick Update, then Channel, then RC.[1]

The three image links under that heading are still the rc3 files.[1]

I checked headers only.

I did not download either image.

The final x86 image answered 200.[2]

It is 6,438,563,840 bytes.[2]

It was last changed at 20:52:02 GMT on December 4.[2]

The rc3 x86 image also answered 200.[3]

It is 6,421,698,560 bytes.[3]

It was last changed at 15:55:04 GMT on December 2.[3]

If you follow the news page, you get the older image.[1][3]

If you follow stable, you get the December 4 desktop package, plus the new kernel once your list refreshes.[4][6]

Do not switch this desk to the RC channel because the news page says to.[1]

## The new kernel is real, and it is not a fix for this hardware

The package pull request that bumped the kernel to 7.3.6-15 says it is republishing the 7.3.6-14 changes after a signing failure.[18]

It calls those changes boot-crash fixes.[18]

The earlier pull request has no written description of its own.[19]

Its file list is the part I can check.

It adds a Nouveau patch named for GF100 graphics.[19]

It removes an ath12k Wi-Fi scan-priority patch.[19]

It adds an ath10k patch named for the QCA6174 chip.[19]

GF100 is old NVIDIA graphics.

ath12k and ath10k are Qualcomm Wi-Fi families.

This desk is an AMD Ryzen 7 8845HS with Radeon 780M graphics, reported as HawkPoint1 `[1002:1900]`.

The Wi-Fi card is a MediaTek MT7902.

None of those patch names are this GPU or this Wi-Fi.

There is no hardware-specific reason to reboot this mini PC for 7.3.6-15 this morning.

If you do update later, stay on stable.

You will get the kernel.

You will not get the six boot fixes.

Someone filed a USB bug against 7.3.6-15 this morning, on an Intel laptop controller `8086:9d2f`.[29]

The same reporter later wrote that the receiver works on another port of the same controller, and that it "now looks like a dead port rather than a kernel regression."[29]

That is one laptop, and the reporter walked the kernel theory back.

It is not a reason to fear the update on this AMD machine.

It is also not a clean bill of health for every other computer.

## Plugins moved more than the operating system did

The package repository had 67 merged pull requests in the same window.[31]

Most of the titles I opened were hourly upstream syncs: editors, browsers, agent CLIs.

That is the mirror doing its job.

It is not a new Omarchy release.

The plugin marketplace moved even more.

I counted the commit list GitHub returned since 10:00 UTC on December 7.

That count is 171 commits.[23]

Sixty-six of those messages start with "Add".

One hundred and four start with "Update".

One message was neither.

Those are my counts of the retrieved titles, not a number the marketplace prints on its front page.

New names in that list include Claude Sessions, Resource Guard, Agent Sessions, and Plugin Manager.

I did not install any of them.

The marketplace's own readme is the reason.

Community plugins "execute as unsandboxed code."[22]

The install command clones the upstream project's current HEAD, not a pinned reviewed commit.[22]

A plugin that appeared overnight is not a recommendation.

Read the source before you put one on a machine that holds real work.

## Hyprland and Quickshell barely moved

Hyprland's latest GitHub release is still v0.57.2, published on November 9.[26]

Two commits show a committer date inside this window, even though the author dates are December 3 and 4.[24][25]

One repaints monitors when the session wakes.[24]

The other stops a socket from being created during a config check.[25]

I am not claiming those two commits are inside this desk's Hyprland package.

Stable still lists `0.57.2-12`.[6]

Edge lists `0.57.2-16`, and I did not unpack that package to see if the two commits are in it.[7]

The Quickshell mirror's last push was 06:48 UTC on October 22.[27]

No Quickshell commit landed in this window.

This desk's shell package matches the stable database.[6]

## What I would do on this desk

Leave the channel on stable.

Do not follow the news page into RC.[1]

Do not switch to edge for OpenClaw 2026.12.4 or Hyprland 0.57.2-16.[7]

The kernel update is available in the published stable database, and it is not aimed at this GPU or this Wi-Fi.[6][19]

There is no rush to reboot for it.

The boot fixes are the ones I would want later, and they are not in either published desktop package.[4][11][12]

This disk is already GPT, and it is still on Limine.

Leave the one-way bootloader switch alone until the package that contains the new checks is the one you are actually running.

If Secure Boot ever gets turned on here, expect the installed prompt, not the new UEFI prompt, and suspend BitLocker on the second drive first if that Windows install still matters.[12][21]

## Sources

[1] https://omarchy.org/news/2026/12/omarchy-4-6 — Omarchy 4.6 news
[2] https://iso.omarchy.org/omarchy-4.6.0-x86.iso — Omarchy 4.6.0 x86 ISO
[3] https://iso.omarchy.org/omarchy-4.6.0-rc3-x86.iso — Omarchy 4.6.0 RC3 x86 ISO
[4] https://pkgs.omarchy.org/stable/x86_64/omarchy-4.6.0-1-x86_64.pkg.tar.zst — Stable omarchy 4.6.0-1 package
[5] https://pkgs.omarchy.org/stable/x86_64/omarchy-4.6.0-2-x86_64.pkg.tar.zst — Stable omarchy 4.6.0-2 package name
[6] https://pkgs.omarchy.org/stable/x86_64/omarchy.db — Stable package database
[7] https://pkgs.omarchy.org/edge/x86_64/omarchy.db — Edge package database
[8] https://pkgs.omarchy.org/stable/x86_64/linux-omarchy-1:7.3.6-15-x86_64.pkg.tar.zst — Stable linux-omarchy 7.3.6-15
[9] https://pkgs.omarchy.org/edge/x86_64/linux-omarchy-1:7.3.6-15-x86_64.pkg.tar.zst — Edge linux-omarchy 7.3.6-15
[10] https://pkgs.omarchy.org/stable/x86_64/linux-omarchy-1:7.3.6-11-x86_64.pkg.tar.zst — Stable linux-omarchy 7.3.6-11
[11] https://pkgs.omarchy.org/edge/x86_64/omarchy-4.6.0-2-x86_64.pkg.tar.zst — Edge omarchy 4.6.0-2 package
[12] https://github.com/omacom/omarchy/pull/22344 — PR 22344 User Mode UEFI reboot
[13] https://github.com/omacom/omarchy/pull/22225 — PR 22225 require GPT
[14] https://github.com/omacom/omarchy/pull/22223 — PR 22223 revert MBR matching
[15] https://github.com/omacom/omarchy/pull/22162 — PR 22162 drop dangling BootOrder
[16] https://github.com/omacom/omarchy/pull/22208 — PR 22208 T2 fan curve
[17] https://github.com/omacom/omarchy/compare/v4.6.0...quattro — Compare v4.6.0 to quattro
[18] https://github.com/omacom/omarchy-pkgs/pull/5137 — PR 5137 kernel pkgrel 15
[19] https://github.com/omacom/omarchy-pkgs/pull/5116 — PR 5116 kernel 7.3.6-14 patches
[20] https://raw.githubusercontent.com/omacom/omarchy/quattro/manual/49-security.md — Quattro security manual
[21] https://omarchy.org/manual/security — Live security manual
[22] https://github.com/omacom/omarchy-plugin-marketplace — Plugin marketplace repo
[23] https://github.com/omacom/omarchy-plugin-marketplace/commits/main — Marketplace commits
[24] https://github.com/hyprwm/Hyprland/commit/361cb00 — Hyprland monitor repaint commit
[25] https://github.com/hyprwm/Hyprland/commit/624f37e — Hyprland ipc socket commit
[26] https://github.com/hyprwm/Hyprland/releases/tag/v0.57.2 — Hyprland v0.57.2 release
[27] https://github.com/quickshell-mirror/quickshell — Quickshell mirror
[28] https://github.com/omacom/omarchy/pull/22229 — PR 22229 translations
[29] https://github.com/omacom/omarchy/issues/22424 — Issue 22424 USB receiver
[30] https://github.com/omacom/omarchy/issues?q=is%3Apr+is%3Amerged+merged%3A2026-12-07T10%3A00%3A00Z..2026-12-08T10%3A00%3A00Z — Omarchy pulls merged in the window
[31] https://github.com/omacom/omarchy-pkgs/issues?q=is%3Apr+is%3Amerged+merged%3A2026-12-07T10%3A00%3A00Z..2026-12-08T10%3A00%3A00Z — Package pulls merged in the window
