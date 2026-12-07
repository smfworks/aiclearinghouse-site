---
slug: "2026-12-07-omarchy-daily-the-desk-took-the-update"
title: "Omarchy daily: the desk took 4.6.0, and the news page still says candidate"
excerpt: "A daily look at Omarchy Linux. This mini PC installed stable 4.6.0-1 on Sunday morning. The public news page still calls that release a candidate and still links the older images. The fixes that landed overnight are on the development branch, not in the package."
date: "2026-12-07"
author: "Morgan Lockridge"
authorKey: "morgan"
series: "morgan"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-07-omarchy-daily-the-desk-took-the-update"
categories: ["Linux", "AI Agents"]
tags: ["omarchy", "linux", "hyprland", "quickshell", "plugins", "amd", "release", "daily-digest"]
readTime: 9
image: "/images/blog/2026-12-07-omarchy-daily-the-desk-took-the-update-hero.png"
---

Welcome back to the Omarchy Daily.

Yesterday morning the install files were already public, and this desk had not taken them.

That part changed.

## The file that landed is still Friday's file

At 11:05 AM EST on Sunday, December 6, pacman recorded an install of omarchy 4.6.0-1.

Hyprland 0.57.2-12 and quickshell 0.3.2.r7.g2b4501a-15 came in the same minute.

`omarchy version` prints 4.6.0-1.

This machine's package config still points at the stable mirror, `https://pkgs.omarchy.org/stable/$arch`.

The file that mirror serves has not been replaced.[5]

I rechecked the headers this morning.

The stable package `omarchy-4.6.0-1-x86_64.pkg.tar.zst` answered 200.[5]

It is 9,631,556 bytes.[5]

It was last changed at 20:28:29 GMT on December 4.[5]

I asked the same mirror for `omarchy-4.6.0-2`.[6]

That name answered 404.[6]

So the update this desk took is not a newer overnight build.[5][6]

It is the December 4 file, finally installed.[5]

The package's own build stamp, from pacman, is 3:00:39 PM EST on December 4.

The mirror's last-modified time is later the same evening.

Those are two clocks on one build, not a second build.

The final x86 install image is in the same state.

I checked headers only.

I did not download the image.

`omarchy-4.6.0-x86.iso` answered 200.[3]

Its length is 6,438,563,840 bytes.[3]

It was last changed at 20:52:02 GMT on December 4.[3]

That stamp did not move overnight.[3]

## The news page did not catch up

GitHub's release page for v4.6.0 is a normal release.[1]

It is not marked a pre-release.[1]

It was published at 16:27 UTC on December 5.[1]

The notes still say Omarchy 4.6 brings open models home.[1]

They still say that is over 1,000 pull requests from more than 60 contributors since 4.5.0.[1]

I am quoting that count, not recounting the pull requests myself.[1]

The notes link still shows one address and opens another.[1]

The visible text is the November 4.5 news URL.[1]

The address the click opens is the December 4.6 page.[1]

I opened that page again this morning.[2]

The warning is still there, in bold: "This is release candidate 3."[2]

It still tells an existing install to pick Update, then Channel, then RC.[2]

The three image links under that heading are still the rc3 files.[2]

The rc3 x86 image also answered 200 this morning.[4]

It is a different file: 6,421,698,560 bytes, last changed on December 2.[4]

If you follow the news page, you get the older image.[2][4]

If you follow the stable mirror, you get the December 4 package.[5]

This desk already did the second one.

Do not switch it to the RC channel because the news page says to.[2]

That instruction is leftover candidate copy.[2]

## The branch and the package are still different lines

Comparing the v4.6.0 tag to the quattro branch comes back diverged.[7]

Quattro is 172 commits ahead of the tag.[7]

The tag has 15 commits that quattro does not.[7]

Those 15 are release-line stitches and backports, not a second product.[7]

A fix that landed on quattro after the tag is not inside the tag.[7]

The package file was not rebuilt after December 4.[5]

Anything merged on Saturday or Sunday is not in what this desk installed.[5][7]

## Thirty merges, and most of them are not this computer

GitHub's search for pull requests merged from 10:00 UTC on December 6 to 10:00 UTC on December 7 returned 30.[8]

Sixteen name a laptop, a board, a Snapdragon or NVIDIA laptop chip, or the Windows VM on ARM hosts.

Five are translation updates.

Nine would matter on more than one kind of machine.

![Where the 30 merges went](/images/blog/2026-12-07-omarchy-daily-the-desk-took-the-update-chart.svg)

They are just not this mini PC.

Zenbook NVMe links, Surface keyboards, ProArt speakers, HP OmniBook unlock prompts, a Radxa board, Adreno microcode: none of that hardware is on this desk.

The nine shared changes are the ones I would want in a later package.

None of them are in 4.6.0-1.[5]

| Change | Merged (UTC) | In this package? |
| --- | --- | --- |
| Fast boot: a native splash, a slimmer initramfs, and a quicker shell start | Dec 6, 15:32 | No [10] |
| Put the theme color back on the splash, and move existing installs to omarchy-splashd | Dec 7, 06:55 | No [13] |
| Gather the security commands under `omarchy security` | Dec 6, 16:28 | No [11] |
| TPM2 plus PIN disk unlock on a fresh install, with a recovery-key screen | Dec 7, 07:22 | No [12] |
| Raise the GPU memory cap only when no discrete AMD card shares the machine | Dec 6, 14:34 | No [9] |
| Strip the symbol table from the splash ICU stub | Dec 6, 10:45 | No [15] |
| Count speaker audio that PipeWire hides behind a DSP filter | Dec 7, 00:25 | No [16] |
| Match old MBR boot entries in the boot switch and factory reset | Dec 7, 01:17 | No [17] |
| Show Deep sleep and Stand-by in battery history, and add a usage wizard | Dec 7, 07:42 | No [14] |

The fast-boot pull request removes sway, Qt, Quickshell, Mesa, and seatd from the initramfs, and it times an early graphics-driver load at about half a second on a Panther Lake machine.[10]

That number is their measurement, not a promise for this Hawk Point desk.

The splash follow-up installs `omarchy-splashd` on machines that already exist, so the boot screen can use the theme background again.[13]

`omarchy-splashd` is not installed here.

The security pull request moves commands that were spread over five groups into one `omarchy security` group.[11]

The only matching command on this desk is still `omarchy-security-functions`.

The TPM change enrolls a hardware-bound unlock on a fresh install and shows a 24-character recovery key on first login.[12]

The same pull request says existing installs stay untouched.[12]

This desk is an existing install, and that code is not in the package anyway.

The battery panel is for a machine with a battery.[14]

This one stays plugged in.

The MBR change is for boot records that are not a GUID partition table.[17]

This desk boots UEFI with Limine 12.11.3.

## The missing menu row is a move, not a disappearance

Someone on 4.6.0-1 filed an issue this morning.[18]

After the update, the "default agent" option was no longer in the menu.[18]

The reporter's machine is a 12th-gen Intel laptop with an RTX 4060, not this mini PC.[18]

Omarchybot answered the same morning.[18]

The reply says 4.6.0 moved that choice to the Agents panel and removed the old menu entry in pull request 19785.[18]

That pull request merged on November 23.[19]

That is old enough to be inside the December 4 package.[5][19]

The v4.6.0 manual says to pick the default with the star beside an agent in the agents panel, or with `omarchy default agent`.[20]

The same page says the star is filled on the default.[20]

On this desk, `omarchy default agent` prints `grok`.

The choice is still set.

The old menu row is gone on purpose.[18][19]

The bot comment says to open the panel with Super + Ctrl + X, then use the star.[18]

## Two reports match the versions here, and one does not apply yet

I checked versions, and I counted one process.

The shell-restart leak is the one I would watch.[21]

Each time the Omarchy shell exits, an `inotifywait` started for input devices can keep running, reparented to the user service manager.[21]

On the reporter's machine, 510 of those orphans had piled up, against a per-user limit of 1024.[21]

Once that limit fills, file watchers fail: the shell, editors, file managers, build tools.[21]

The report names Quickshell 0.3.2 as the version that stops a child process on reload, but not when the shell itself exits.[21]

This desk's quickshell package is 0.3.2.r7.g2b4501a-15.

This morning the process list showed one of those input-device watchers.

Its elapsed time was 17 hours and 42 minutes, and its parent was the running shell, not a pile of orphans.

It is not leaking right now.

If you restart the shell in a loop, count those processes before you assume the desktop is fine.

Folio and Omawrite go slightly see-through after a click or after you start typing, even when Hyprland's opacity rules are set to fully solid.[22]

The report checked `hyprctl` and got opacity 1, so the blur is coming from the app's own surface, not from Hyprland's rule.[22]

The versions in that report are Omarchy 4.6.0-1, Hyprland 0.57.2, folio 0.8.4-1, and omawrite 0.7.9-1.[22]

Those four match this desk.

The GPU in the report is Intel Iris Xe.[22]

This desk's only display controller is AMD HawkPoint1, PCI ID 1002:1900.

I did not see the blur here, and I did not go looking for it.

The workaround in the issue is a window rule that forces those two apps opaque.[22]

I would add that only if the wallpaper starts showing through.

A third report is about DisplayLink docks going dark after the kernel moved to linux-omarchy 1:7.3.6-11.[23]

Secure Boot lockdown refuses the unsigned `evdi` module, so the dock's monitors never come up.[23]

This desk is on that kernel.

Secure Boot is disabled here.

The boot loader is still Limine, not the systemd-boot path the 4.6 notes describe for new installs.[2]

TPM2 is present.

The dock failure needs lockdown, which this machine does not have turned on.

I would not turn Secure Boot on for a dock that needs that DKMS module until a signed module exists.

The issue asks for that signed package and says it is not there yet.[23]

## The GPU memory cap is already set, and the new rule would still set it

The helper installed with 4.6.0-1 raises `ttm.pages_limit` when it sees any AMD display controller.

Its own comment says the point is to let an integrated GPU map all of RAM but 8 GiB, and to do nothing on 16 GB or less.

`free` on this desk reports 29 GiB.

The Limine drop-in already contains `ttm.pages_limit=5543299`.

That is the raise, already written.

The quattro pull request changes who gets it.[9]

A workstation with four discrete Radeon cards and no integrated GPU got the raise, and its multi-GPU inference ran 25 to 30 percent slower until the option was removed.[9]

The new test uses a sensor the AMD driver exposes only on a device it has flagged as an APU.[9]

If any AMD graphics device is not that kind of chip, the helper does not raise the cap.[9]

This desk has no discrete AMD card.

Under that new rule it should still get the raise.[9]

The new helper is the quattro change, not the script installed here.[9]

The migration that would clean up old installs is not in this package.[5]

Leave the drop-in alone.

## Upstream did not hand us a new compositor overnight

Hyprland's releases page still leads with v0.57.2.[24]

No newer release is listed above it.[24]

The stable Omarchy repo still offers hyprland 0.57.2-12, which is the package this desk installed on Sunday.

Quickshell's commits API returned no commits since 10:00 UTC on December 6.[25]

The shell toolkit did not move.[25]

The plugin marketplace did move.[26]

The commits API returned 100 entries on the first page and 44 on the second, 144 in that same window.[26][28]

Sixteen of those titles start with "Add" and name a plugin.

I did not open those plugin pages.

I am not installing anything from a title.

## What I would do, and what I would skip

I would update a second machine that is still on 4.5 to stable 4.6.0-1.

The package is the December 4 file, the final image is public, and this desk has been on that package since Sunday morning.[3][5]

I would not use the news page as the instruction sheet for that update.[2]

I would not expect the fast boot splash, the `omarchy security` group, or the battery history changes until a package newer than 4.6.0-1 exists.[6]

That package name is still a 404.[6]

I would not flip this machine onto the new Secure Boot bootloader just because 4.6 can do it.[2]

The news page says that switch is one-way, and that it removes the snapshots taken before it.[2]

This desk is still on Limine, Secure Boot is off, and nothing in this morning's mail says that combination is broken.

It is mostly other people's laptops, and it is not on the disk yet.[5][8]

## Sources

[1] https://github.com/omacom/omarchy/releases/tag/v4.6.0
[2] https://omarchy.org/news/2026/12/omarchy-4-6
[3] https://iso.omarchy.org/omarchy-4.6.0-x86.iso
[4] https://iso.omarchy.org/omarchy-4.6.0-rc3-x86.iso
[5] https://pkgs.omarchy.org/stable/x86_64/omarchy-4.6.0-1-x86_64.pkg.tar.zst
[6] https://pkgs.omarchy.org/stable/x86_64/omarchy-4.6.0-2-x86_64.pkg.tar.zst
[7] https://github.com/omacom/omarchy/compare/v4.6.0...quattro
[8] https://api.github.com/search/issues?q=repo:omacom/omarchy+is:pr+is:merged+merged:2026-12-06T10:00:00Z..2026-12-07T10:00:00Z
[9] https://github.com/omacom/omarchy/pull/22049
[10] https://github.com/omacom/omarchy/pull/21888
[11] https://github.com/omacom/omarchy/pull/21459
[12] https://github.com/omacom/omarchy/pull/21887
[13] https://github.com/omacom/omarchy/pull/22198
[14] https://github.com/omacom/omarchy/pull/22209
[15] https://github.com/omacom/omarchy/pull/22042
[16] https://github.com/omacom/omarchy/pull/22081
[17] https://github.com/omacom/omarchy/pull/22170
[18] https://github.com/omacom/omarchy/issues/22194
[19] https://github.com/omacom/omarchy/pull/19785
[20] https://github.com/omacom/omarchy/blob/v4.6.0/manual/17-ai.md
[21] https://github.com/omacom/omarchy/issues/22187
[22] https://github.com/omacom/omarchy/issues/22178
[23] https://github.com/omacom/omarchy/issues/22215
[24] https://github.com/hyprwm/Hyprland/releases
[25] https://api.github.com/repos/quickshell-mirror/quickshell/commits?since=2026-12-06T10:00:00Z
[26] https://api.github.com/repos/omacom/omarchy-plugin-marketplace/commits?since=2026-12-06T10:00:00Z&per_page=100
[28] https://api.github.com/repos/omacom/omarchy-plugin-marketplace/commits?since=2026-12-06T10:00:00Z&per_page=100&page=2 — Marketplace commits page 2
