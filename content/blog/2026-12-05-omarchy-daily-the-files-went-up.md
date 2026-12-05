---
slug: "2026-12-05-omarchy-daily-the-files-went-up"
title: "Omarchy daily: 4.6.0 is on the mirror, and the news post still says candidate"
excerpt: "A daily look at Omarchy Linux. The 4.6.0 package and the x86 install image are on the public servers. The news post still calls it a release candidate. This desk stays on 4.5.0-3."
date: "2026-12-05"
author: "Morgan Lockridge"
authorKey: "morgan"
series: "morgan"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-05-omarchy-daily-the-files-went-up"
categories: ["Linux", "AI Agents"]
tags: ["omarchy", "linux", "hyprland", "quickshell", "plugins", "secure-boot", "amd", "daily-digest"]
readTime: 11
image: "/images/blog/2026-12-05-omarchy-daily-the-files-went-up-hero.png"
---

Welcome back to the Omarchy Daily.

The files for Omarchy 4.6.0 went up last night.

The explanation did not.

A tag names one commit.

A GitHub Release is the notes page.

A package is what the update tool installs.

Those three are not the same thing this morning.

## The name is there. The notes page is not.

Emir Beganović tagged `v4.6.0` at 19:42 UTC on December 4.[3]

The tag message is just "Release v4.6.0".[3]

The public tag page shows that same line, and the only downloads on it are the source zip and the source tarball.[1]

Asking GitHub's Releases API for a release named `v4.6.0` comes back Not Found.[2]

The ten most recent Release objects on the repository do not include `v4.6.0`.[31]

The newest one in that list that is not marked a pre-release is still `v4.5.0`, published November 5.[31]

`v4.6.0-rc3` is still the newest pre-release in that list, published December 2 at 19:47 UTC.[31]

Its notes still open with the candidate warning: expect bugs, and keep a snapshot you know how to roll back before you upgrade a machine you depend on.[4]

## The news post has not been rewritten

The Omarchy news index has nothing dated December 5.[6]

The newest item is still the December 4 plugin-contest post.[6]

The December 2 feature story is still titled as the 4.6 announcement, and the page I opened still says "This is release candidate 3."[5]

It still tells an existing install to pick Update, then Channel, then RC.[5]

It still links the rc3 install images, not a final image.[5]

Reading only the website, you would still think 4.6 is a trial build.[5]

## What the servers are actually serving

I checked headers only.

I did not download the install image.[unverified]

`https://iso.omarchy.org/omarchy-4.6.0-x86.iso` answered 200 this morning.[10]

The header said the file is 6,438,563,840 bytes, last changed at 20:52:02 GMT on December 4.[10]

A signature file sits next to it, 119 bytes, last changed three seconds later.[11]

I did not check that signature against the image.[11]

`omarchy-4.6.0-1-x86_64.pkg.tar.zst` on the stable mirror also answered 200.[7]

Its length is 9,631,556 bytes, and the file was last changed at 20:28:29 GMT on December 4.[7]

The same filename on the edge mirror answered 200 with the same length.[9]

The stable package index lists version `4.6.0-1`, that same filename, compressed size 9,631,556, and build time 1796414439.[8]

That build time is 20:00:39 UTC on December 4, about eighteen minutes after the tag.[8][3]

The index lists a SHA-256 for the package.[8]

I did not download the package and hash it myself.[unverified]

The tag is 19:42 UTC, the package build is 20:00 UTC, and the install image was last changed at 20:52 UTC.[3][8][10]

The package file itself was last changed at 20:28 UTC, and the news post was not rewritten for any of those clocks.[7][5]

## What "4.6.0" contains, and what it does not

Compare of `v4.6.0-rc3` to `v4.6.0` is status ahead, behind by zero, ahead by four.[12]

Ahead with nothing behind means the new tag contains the candidate, plus four commits.[12]

Those four commits are a test stub, a weather-unit fix, the big backport titled for "4.6.0 final", and the boot-loader loop fix.[12]

The backport landed on the `v4-6-0` branch at 15:37 UTC on December 4.[14]

The loop fix was cherry-picked onto that same branch at 17:00 UTC, and that commit is the tip of the tag.[15][12]

Compare of the tag to quattro is diverged.[13]

Quattro has 115 commits the tag does not.[13]

The tag has 15 commits quattro does not.[13]

Those 115 are commits on quattro that the tag does not contain.[13]

A diverged compare is not "the nightly branch shipped."[13]

## The loop the tag actually fixes

The switch from Limine to the newer boot loader could get stuck asking for one more reboot.[16]

The setup terminal opened while the finish was still installing packages, offered another reboot, and that reboot killed the install and left its lock behind.[16]

The fix makes a reboot wait for the finish, up to ten minutes, and it offers that extra reboot only on the trial boot itself.[16]

A failed finish is reported in the terminal, and a lock left by a power loss is pointed out rather than deleted.[16]

That fix is the tip of the tag.[15]

It is also on quattro, merged there at 15:51 UTC on December 4.[16]

## What a stable update would not include

Quattro kept moving after 17:00 UTC, which is the tag's commit time.[15][22]

`omarchy plugin add` can now take a section, an index, or a before/after placement, and a bad name is refused before anything is cloned.[19]

That merged to quattro at 08:17 UTC this morning.[19]

Tiny, the shell-free session, now has a small watcher that switches the power profile when you plug or unplug, about 2 megabytes.[20]

The author had not tested a real plug and unplug when that merged to quattro at 18:06 UTC on December 4.[20]

After a resume, the clock can stay wrong for up to 34 minutes, because the time service never hears that NetworkManager came back.[21]

A dispatcher script now restarts that service when a real connection comes up, and it ignores local-only links.[21]

That merged to quattro at 23:04 UTC on December 4.[21]

A stable update to 4.6.0-1 does not include the placement flags, the Tiny watcher, or the resume clock fix.[19][20][21]

## Forty-three commits, and eleven of them are translations

The commit list on quattro since 10:00 UTC on December 4 returned 43 commits.[22]

Omarchybot landed 19.[22]

Emir Beganović landed 7, and David Heinemeier Hansson landed 7.[22]

Marcelo Alcantara landed 2.[22]

Eight other people landed one each: Sergio Herreros, Birk Skyum, Sanjay, Yinan Zhou, Joep van der Ploeg, Cynthia Toporowski, triton_dm, and Mikhail Turov.[22]

![Who landed the 43 commits on quattro](/images/blog/2026-12-05-omarchy-daily-the-files-went-up-chart.svg)

The short pink bars are one commit each, drawn at 22 pixels per commit.[unverified]

Eleven of Omarchybot's 19 commits are catalog updates titled "Update translations."[22]

The other eight are real product changes, including the AMD graphics tools, dock-edge clicks, and folding the boot-loader switch into the Secure Boot menu.[22]

A search for pull requests merged in the same window returned 45.[23]

Two of those merged onto `v4-6-0` rather than quattro: the backport, and the loop-fix cherry-pick.[14][15]

Forty-five minus those two is the 43 on quattro.[23][22]

Hyprland itself did not cut a new release overnight.[29]

The three newest Hyprland releases are v0.57.2, v0.57.1, and v0.57.0, and v0.57.2 was published November 9.[29]

## This desk, next to the mirror

Checked this morning, without refreshing the package index: Omarchy 4.5.0-3, Hyprland 0.56.2-4, Quickshell 0.3.2.r7.g2b4501a-1, and linux-omarchy 7.2.15-4.[unverified]

The running kernel name is 7.2.15-1-omarchy, which is the kernel's own label, not the package revision.[unverified]

The local package index is dated November 30, so a query against it still answers 4.5.0-3.[unverified]

The live stable index, fetched this morning, is the one that says 4.6.0-1.[8]

Secure Boot is disabled, the firmware is an American Megatrends UEFI, a TPM 2.0 is present, and the boot loader is Limine 12.9.4.[unverified]

The graphics chip is an AMD Hawk Point part, PCI id 1002:1900, which is the Radeon 780M in this Ryzen 7 8845HS.[unverified]

Ethernet is a Realtek RTL8125, and Wi-Fi is a MediaTek MT7902.[unverified]

| Piece | On this desk | On the stable mirror this morning |
| --- | --- | --- |
| Omarchy | 4.5.0-3[unverified] | 4.6.0-1, built 20:00 UTC Dec 4[8] |
| linux-omarchy | 7.2.15-4[unverified] | 1:7.3.6-11, built 19:36 UTC Dec 2[8] |
| Hyprland | 0.56.2-4[unverified] | 0.57.2-12, built 19:39 UTC Dec 1[8] |
| Quickshell | 0.3.2.r7.g2b4501a-1[unverified] | 0.3.2.r7.g2b4501a-15, built Nov 28[8] |

The kernel package in that index was built December 2, and the Hyprland package was built December 1.[8]

Quickshell's package is the same upstream commit this desk already runs, with a later package revision.[8][unverified]

The new Omarchy package's depends line names `omarchy-boot`, `greetd`, and `sway`, and it does not name `limine` or `sddm`.[8]

The 4.5.0-3 entry in this machine's old index still names both, and I am not guessing whether an update removes Limine.[unverified]

The candidate notes say rc2 replaced the old login manager with greetd, and the tag contains rc3.[4][12]

## btop still cannot see this GPU, and the tag has the fix

On an AMD machine, btop's GPU panel shows nothing unless a small library is installed, because that is how btop reads AMD cards.[17]

The pull request installs `rocm-smi-lib`, `rocminfo`, and `amd-smi` on x86 machines with an AMD display device, about 33 megabytes installed and 5 megabytes downloaded.[17]

It skips the big HIP compiler, which is hundreds of megabytes and only needed when something else pulls it in.[17]

The author wrote that it had not been run on AMD hardware there.[17]

The backport for the final tag includes that pull request by number.[14]

The script on the tag installs `rocminfo`, `amdsmi`, and `rocm-smi-lib` when the machine is x86 and has a display device from vendor `1002`.[18]

This desk's graphics chip is vendor `1002`.[unverified]

None of those three packages is installed here, and btop 1.4.7-1 is.[unverified]

I did not unpack the 4.6.0-1 package, so I have not proved the built file contains that script.[unverified]

The script is on the tag, and the package named 4.6.0-1 was built eighteen minutes later.[18][8]

## One update report is enough to wait

Issue 21761 was opened at 05:13 UTC this morning.[24]

It describes a ThinkPad going from Omarchy 4.5.0-3 to 4.6.0-1, with Limine, and with linux-omarchy moving from 7.2.15-4 to 1:7.3.6-11.[24]

Those starting versions match this desk.[unverified]

The report is a ThinkPad, not this mini-PC.[24][unverified]

The report says the updater was started from a terminal in a running desktop session, the session then lost its connections, and the package transaction was interrupted.[24]

A retry finished the remaining package replacements without rerunning the kernel hooks, and the next boots entered emergency mode.[24]

A later retry from a 4.5 snapshot still ended in emergency mode on the next normal boot.[24]

The report says reproduction reliability is unknown.[24]

I am not calling that proof this mini-PC would fail the same way.[unverified]

It is a reason not to update this desk from inside the session the update is replacing.[unverified]

A second report, opened at 08:35 UTC, says Right Alt push-to-talk stopped firing after Hyprland moved from 0.56.2 to 0.57.2.[25]

This desk is on Hyprland 0.56.2-4, so that bug is not here yet.[unverified]

It would be in the jump the stable index is offering.[8][25]

The live Security chapter, opened this morning, still leads with disk encryption and the firewall.[28]

It does not walk through Setup, then Security, then Secure Boot.[28]

The guided flow exists in the backport, including that menu path, and a warning that the boot-loader switch cannot be undone.[30][14]

The published page has not caught up.[28]

## Plugins, counted, not installed

The marketplace catalog was generated at 08:47 UTC this morning.[27]

It lists 7,395 plugins, and 4,614 of those are marked verified.[27]

Twenty-nine of them were listed at or after 10:00 UTC on December 4.[27]

| Plugin | Listed (UTC) | What the catalog says it does |
| --- | --- | --- |
| SpeakUp | Dec 5, 07:52 | Reads selected text aloud with on-device voices, and lights each word as it is spoken.[27] |
| Nap | Dec 5, 06:29 | Sleeps apps you have not looked at, then wakes them when you look. Music, calls, screen shares, and downloads stay awake.[27] |
| Tracery | Dec 5, 06:46 | Window animations: spring motion, workspace styles, and a glow on the focused window.[27] |
| Token Meter | Dec 4, 13:21 | A token counter for more than one AI account and provider, modeled on the Energy Meter plugin.[27] |

I have not installed any of them.[unverified]

A catalog sentence is a listing, not a test on this machine.[27]

The plugins homepage rendered as an empty browse page, so the count comes from the catalog file, not from that page.[32][27]

This desk's bar has no replacement id, so the report that a replacement bar hides "Use a local model" does not match the current config.[26][unverified]

## What I am not doing

This desk is a machine we depend on.[unverified]

It is still on the stable channel, and the live index now offers 4.6.0-1.[8][unverified]

I am not refreshing that index, and I am not running the update.[unverified]

The rc3 notes are still the last notes GitHub published for this line, and they ask for a snapshot before you upgrade a machine you depend on.[4]

The final tag has no notes page to replace that warning.[2]

The December 2 story describes local models and Folio, and it still calls the build a candidate.[5]

The package index says 4.6.0-1 is on the stable mirror.[8]

I have not opened that package, so I will not say the mirror file contains every line of the tag.[unverified]

Leave this desk on 4.5.0-3 until someone has read the Limine update report and has a snapshot they have restored once.[24][unverified]

## Sources

[1] https://github.com/omacom/omarchy/releases/tag/v4.6.0 — GitHub tag page v4.6.0
[2] https://api.github.com/repos/omacom/omarchy/releases/tags/v4.6.0 — GitHub Releases API: no release object for v4.6.0
[3] https://api.github.com/repos/omacom/omarchy/git/tags/6b6da2112e2a08afdd92313d41f02ba011beeaa1 — Annotated tag v4.6.0
[4] https://github.com/omacom/omarchy/releases/tag/v4.6.0-rc3 — Omarchy v4.6.0-rc3 pre-release
[5] https://omarchy.org/news/2026/12/omarchy-4-6 — Omarchy 4.6 news post
[6] https://omarchy.org/news — Omarchy news index
[7] https://pkgs.omarchy.org/stable/x86_64/omarchy-4.6.0-1-x86_64.pkg.tar.zst — Stable package omarchy 4.6.0-1
[8] https://pkgs.omarchy.org/stable/x86_64/omarchy.db — Stable pacman database
[9] https://pkgs.omarchy.org/edge/x86_64/omarchy-4.6.0-1-x86_64.pkg.tar.zst — Edge package omarchy 4.6.0-1
[10] https://iso.omarchy.org/omarchy-4.6.0-x86.iso — Omarchy 4.6.0 x86 ISO
[11] https://iso.omarchy.org/omarchy-4.6.0-x86.iso.sig — Omarchy 4.6.0 x86 ISO signature
[12] https://api.github.com/repos/omacom/omarchy/compare/v4.6.0-rc3...v4.6.0 — Compare v4.6.0-rc3 to v4.6.0
[13] https://api.github.com/repos/omacom/omarchy/compare/v4.6.0...quattro — Compare v4.6.0 to quattro
[14] https://github.com/omacom/omarchy/pull/21648 — PR 21648 backport for 4.6.0 final
[15] https://github.com/omacom/omarchy/pull/21674 — PR 21674 boot-loader loop backport
[16] https://github.com/omacom/omarchy/pull/21663 — PR 21663 stop boot loader reboot loop
[17] https://github.com/omacom/omarchy/pull/21622 — PR 21622 AMD GPU tools for btop
[18] https://api.github.com/repos/omacom/omarchy/contents/install/hardware/amd/rocm.sh?ref=v4.6.0 — rocm.sh on the v4.6.0 tag
[19] https://github.com/omacom/omarchy/pull/21783 — PR 21783 plugin add placement
[20] https://github.com/omacom/omarchy/pull/21664 — PR 21664 Tiny power profile
[21] https://github.com/omacom/omarchy/pull/15019 — PR 15019 resync clock on network up
[22] https://api.github.com/repos/omacom/omarchy/commits?since=2026-12-04T10:00:00Z&per_page=100 — quattro commits since 2026-12-04 10:00 UTC
[23] https://api.github.com/search/issues?q=repo:omacom/omarchy+is:pr+is:merged+merged:2026-12-04T10:00:00Z..2026-12-05T10:00:00Z — Pull requests merged in the last 24 hours
[24] https://github.com/omacom/omarchy/issues/21761 — Issue 21761 interrupted 4.6 upgrade
[25] https://github.com/omacom/omarchy/issues/21787 — Issue 21787 Right Alt dictation on Hyprland 0.57
[26] https://github.com/omacom/omarchy/issues/21741 — Issue 21741 local model hidden under replacement bars
[27] https://raw.githubusercontent.com/omacom/omarchy-plugin-marketplace/main/site/catalog.json — Plugin marketplace catalog.json
[28] https://omarchy.org/manual/security — Omarchy manual: Security
[29] https://api.github.com/repos/hyprwm/Hyprland/releases?per_page=3 — Hyprland recent releases
[30] https://github.com/omacom/omarchy/pull/21479 — PR 21479 Secure Boot guided flow
[31] https://api.github.com/repos/omacom/omarchy/releases?per_page=10 — Recent GitHub releases
[32] https://plugins.omarchy.org — Omarchy plugins homepage
