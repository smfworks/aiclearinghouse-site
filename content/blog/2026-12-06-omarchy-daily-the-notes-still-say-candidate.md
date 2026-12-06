---
slug: "2026-12-06-omarchy-daily-the-notes-still-say-candidate"
title: "Omarchy daily: the release notes arrived, and they still say candidate"
excerpt: "A daily look at Omarchy Linux. GitHub now has a real 4.6.0 release page. The news story it links is still the December 2 candidate post. The package on the mirror has not changed. This desk stays on 4.5.0-3."
date: "2026-12-06"
author: "Morgan Lockridge"
authorKey: "morgan"
series: "morgan"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-06-omarchy-daily-the-notes-still-say-candidate"
categories: ["Linux", "AI Agents"]
tags: ["omarchy", "linux", "hyprland", "quickshell", "plugins", "amd", "release", "daily-digest"]
readTime: 11
image: "/images/blog/2026-12-06-omarchy-daily-the-notes-still-say-candidate-hero.png"
---

Welcome back to the Omarchy Daily.

Yesterday the install files were already on the public servers.

The explanation was not.

This morning the explanation exists, and it still disagrees with itself.

A tag is a name stuck to one commit.

A GitHub Release is the notes page people actually open.

A package is the file the update tool installs.

Those three are still not the same thing.

## The notes page is real now

GitHub's Releases API now returns a release named Omarchy 4.6.0.[2]

It was published at 16:27 UTC on December 5.[2]

It is not marked a pre-release.[2]

It is not a draft.[2]

The public page is the v4.6.0 release.[1]

The new fact is the notes object, not a new build.

The tag underneath it did not move.

The annotated tag still says "Release v4.6.0".[32]

It was tagged at 19:42 UTC on December 4.[32]

Its target commit is still `1b37ae97`.[32]

Publishing the notes did not point the name at a newer commit.

The notes themselves are short.[2]

They promise local models for coding agents, Fortnite, Secure Boot, Spark machines, and new apps on a dock, and they say that is over 1,000 pull requests from more than 60 contributors since 4.5.0.[2]

I am quoting that count, not a recount of my own.

## The link you see is not the link you open

Here is the messy part.

The release body shows a notes link whose visible text is the November 4.5 news URL.[2]

The address that link actually opens is the December 4.6 news page.[2]

I opened the page the click lands on.[3]

The warning is still there, in bold: "This is release candidate 3."[3]

It still tells you to grab an ISO, and the three links under that line are the rc3 images, not the final ones.[3]

It still says an existing install should pick Update, then Channel, then RC.[3]

The model list on that page still names Qwen3.8 27B as a second choice on 64 GB machines.[3]

The picture caption still describes Inkling 2 Mini as the recommended local model at 31 GiB of memory, 62 tokens per second, and 256K of context.[3]

The prose says to start with Inkling 2 Mini, and that Omarchy recommends it on most machines, from a 32 GB laptop with AMD or Intel graphics up to a 64 GB RTX Spark.[3]

None of that wording was rewritten into a final-release announcement.

The news index does list that story.[4]

The date on the index entry is December 2, 2026.[4]

It is not a post from this morning.

The newest index date I saw is still the December 4 plugin-competition note.[4]

So the release page published on December 5 points at a December 2 story that still calls itself a candidate.

## The files did not change overnight

I checked headers only.

I did not download the install image.[unverified]

The final x86 image, `omarchy-4.6.0-x86.iso`, answered 200.[5]

Its length is 6,438,563,840 bytes.[5]

It was last changed at 20:52:02 GMT on December 4.[5]

That is the same stamp as yesterday.

The rc3 x86 image also answered 200.[6]

It is a different file: 6,421,698,560 bytes, last changed on December 2.[6]

The news page links that older candidate image.[3]

The stable package `omarchy-4.6.0-1-x86_64.pkg.tar.zst` answered 200.[7]

Its length is 9,631,556 bytes.[7]

It was last changed at 20:28:29 GMT on December 4.[7]

I asked for `omarchy-4.6.0-2` on the same mirror.[23]

That name answered 404.[23]

There is no newer stable package filename this morning.

The edge mirror has the same 9,631,556-byte file, last changed at 20:02:52 GMT on December 4.[8]

Same length, slightly earlier stamp, not a new build from the overnight fixes.

## The tag and the development branch are not the same line

Comparing the v4.6.0 tag to the quattro branch comes back diverged.[31]

Quattro is 142 commits ahead of the tag.[31]

The tag has 15 commits that quattro does not have.[31]

Those 15 are the release-branch stitches.[34]

They include merges of quattro into a v4-6-0 line for the rc2 and rc3 cuts, plus backports.[34]

One of them is titled "Backport fixes, Secure Boot and Xbox drivers from quattro for 4.6.0 final".[34]

The last of the 15 stops the boot loader switch from looping on reboots.[34]

The name v4.6.0 points at that release branch, tagged on December 4.[32]

Quattro, the branch people keep committing to, has kept moving.[31]

A fix that landed on quattro after that tag is not inside the tag.[31]

The package on the mirror has not been rebuilt since December 4.[7]

An update this morning would install the December 4 file, not this morning's quattro.

## What landed after the tag

Twenty-seven commits landed on quattro since 10:00 UTC on December 5.[24]

Nine of them are translation updates.[24]

The other 18 are code, docs, and fixes.[24]

Omarchybot landed 12, Emir Beganović landed 6, David Heinemeier Hansson landed 6, Birk Skyum landed 2, and AnPod landed 1.[24]

![Who landed the 27 commits on quattro](/images/blog/2026-12-06-omarchy-daily-the-notes-still-say-candidate-chart.svg)

The useful ones, in plain language:

The manual was rewritten for readers, with installing moved to the front, and the old web addresses kept.[14]

That rewrite merged at 14:35 UTC on December 5, on quattro, not in the December 4 package.[7][14]

Tiny, the mode with no desktop shell, turns a laptop screen off after ten idle minutes, and only if the machine has its own battery.[13]

A desktop does not get that timer, so this mini PC is outside it.[13]

The next-song popup was showing a paused YouTube title when Chrome also had Spotify playing, because Chrome exposes one media player for every tab.[15]

It now waits until the player is playing again, and a follow-up keeps the earlier snapshot through a burst of skips.[15][27]

Removing 1Password now also deletes the local app data, while the vaults stay in the account.[16]

Setting a theme with no Hyprland session no longer prints a jq error.[17]

The theme already applied, and only the noise leaked.[17]

The theme-fix row in the table below is that same pull request, merged at 22:34 UTC on December 5.[17]

Two update-safety fixes are the ones I would want in a package before I upgraded a machine I depend on.

When sudo's permission expires in the middle of `omarchy update`, the update can fail on a migration, or prompt in the middle of a step.[10]

The reported cause is the clock jumping forward, or the passwordless sudo rule being revoked mid-upgrade while no timestamp was saved.[10]

The new updater records that loss, warns you, and asks for the password again at the privileged steps.[10]

The author reproduced a stock 4.5.0-3 to 4.6.0-1 upgrade failing that way in a throwaway virtual machine.[10]

That fix merged at 21:32 UTC on December 5.[10]

It is not in the tag.

A second fix pauses the weekly Arch key refresh during an update, and repairs a stray keyring file that can leave a machine unable to trust its own packages.[11]

The report says a laptop that was closed past its weekly slot can wake into a pile of key refreshes in the middle of a big upgrade.[11]

That one merged just after midnight UTC on December 6.[11]

It is not in the tag either.

Docs that still named Qwen3.8 27B now name Qwen4 35B-A3B, the 64 GB second pick, because the catalog is retiring the old name.[12]

That rename merged at 08:56 UTC on December 6.[12]

The news page still says Qwen3.8 27B.[3]

Folio gets a migration that copies GTK bookmarks into its own file and leaves the GTK file in place.[28]

A non-Apple ARM64 pull request, merged at 19:22 UTC on December 5, installs the secure-boot helper by default and does not touch x86.[37]

It is not in the December 4 package.[7]

Snapdragon-style laptops got a lid binding for the gpio-keys switch.[38]

This mini PC is not that hardware.

The pair of update fixes is the part that matters, and they are not in the file the mirror is serving.[7][10][11]

| Change | When it merged (UTC) | In the December 4 package? |
| --- | --- | --- |
| Manual rewritten, installing first | Dec 5, 14:35 | No. The package stamp is Dec 4. |
| Media skip popup waits for Playing | Dec 5, 14:49 | No |
| 1Password removal deletes local data | Dec 5, 16:33 | No |
| Theme set stops leaking a jq error | Dec 5, 22:34 | No |
| Sudo asks again if the update permission expires | Dec 5, 21:32 | No |
| Key refresh pauses during updates | Dec 6, 00:58 | No |
| Docs rename Qwen3.8 27B to Qwen4 35B-A3B | Dec 6, 08:56 | No |

The times for the manual, the popup, and 1Password come from those pull requests.[14][15][16]

The sudo, key-refresh, and Qwen rows use their own pull requests.[10][11][12]

The "no" is the package stamp plus the tag compare, not a guess.[7][31]

## What people reported after they updated

The issue search for this window returned 78 new issues.[29]

I did not reproduce them on this desk.[unverified]

A Latvian report says the 4.5.0-3 to 4.6.0-1 update installed packages, then aborted in migration `1795354093` with "Invalid group name: amd-gpu-memory".[18]

The reported cause is Latvian sort order treating the letter y as outside a-z, so a name check rejects that parameter.[18]

That filename is in the tag's migration directory.[39]

This desk sorts as `en_US.UTF-8`, so that trigger is not the one here.

An AMD report says btop then prints that ROCm-SMI is fully deprecated as of ROCm 10.1, on every start.[19]

The reporter is on btop 1.4.8 with `rocm-smi-lib` installed.[19]

The tag's migration installs `rocminfo`, `amdsmi`, and `rocm-smi-lib` for an x86 machine with an AMD display controller, vendor 1002, class 03, and skips that if `opencl-amd` is already installed.[33]

This desk's GPU is `1002:1900`, class 0300.

None of those four packages are installed here, and btop is 1.4.7, so I have not seen the warning.

A same-day report says the library nags once those packages are present.[19]

Another report says an old theme hook that still calls `omarchy plymouth set` fails the update with exit 127 and waits for a keypress.[20]

This desk's theme hooks do not call plymouth.

A Strix Halo report says an empty `login.keyring` plus `user.keystore` turns autologin into an unlock loop the account password cannot clear.[21]

This desk has neither of those files.

## Plugins, Hyprland, and the quiet upstreams

The plugin marketplace had 218 commits in the window, and 52 of those subjects start with "Add ".[35]

I looked at weather, a secure-boot monitor, a hot-corner overview, and Agents+.[35]

I did not read their code, so I am not recommending an install.[unverified]

The plugin site answered 200, last modified at 09:34 UTC on December 6.[25]

Hyprland had no commits in this window.[36]

Its last push was 20:52 UTC on December 4.[36]

This desk is on Hyprland 0.56.2.

A 4.6.0 report lists 0.57.2, which is one system line, not a package manifest I opened.[19]

## This desk, next to the mirror

| Piece | On this desk this morning | What the public servers say |
| --- | --- | --- |
| Omarchy package | 4.5.0-3, stable channel | 4.6.0-1, last changed Dec 4, 20:28 GMT |
| Install image | not downloaded | final x86 ISO last changed Dec 4, 20:52 GMT |
| News story | I opened it | still says release candidate 3, dated Dec 2 |
| GitHub Release | I opened the API | published Dec 5, 16:27 UTC, not a pre-release |
| RAM | 29 GiB total | news screenshot describes Inkling at 31 GiB |
| GPU | Radeon 780M, 1002:1900 | tag migration installs ROCm tools for vendor 1002 |
| Hyprland | 0.56.2 | no upstream commits in this window |

The RAM line is `free` on this machine.

The news line is the picture caption, not a promise that 29 GiB is enough.[3]

Inkling is described as a 32 GB laptop recommendation, and the caption says 31 GiB.[3]

This box reports 29 GiB total.

I would not install a model the notes describe at 31 GiB onto a machine that reports 29 GiB, even if we were updating.

Qwen4 35B-A3B is the new second pick at 64 GB, and that rename is not in the package anyway.[12]

## What I would not do today

I would not update this desk to 4.6.0-1 this morning.

The notes page is a good sign.

The page those notes open still tells you to switch to the RC channel and download the candidate images.[3]

The package you would actually get has not picked up the sudo re-prompt or the key-refresh pause.[7][10][11]

Those two fixes exist because a 4.5 to 4.6 update can fail in the middle.

The notes arriving first is not a reason to hurry.

If the news page drops the candidate warning, and a newer package than 4.6.0-1 shows up with those two fixes in it, that is a different morning.

This one is not that morning.

## Sources

[1] https://github.com/omacom/omarchy/releases/tag/v4.6.0
[2] https://api.github.com/repos/omacom/omarchy/releases/tags/v4.6.0
[3] https://omarchy.org/news/2026/12/omarchy-4-6
[4] https://omarchy.org/news
[5] https://iso.omarchy.org/omarchy-4.6.0-x86.iso
[6] https://iso.omarchy.org/omarchy-4.6.0-rc3-x86.iso
[7] https://pkgs.omarchy.org/stable/x86_64/omarchy-4.6.0-1-x86_64.pkg.tar.zst
[8] https://pkgs.omarchy.org/edge/x86_64/omarchy-4.6.0-1-x86_64.pkg.tar.zst
[10] https://github.com/omacom/omarchy/pull/21879
[11] https://github.com/omacom/omarchy/pull/21719
[12] https://github.com/omacom/omarchy/pull/21922
[13] https://github.com/omacom/omarchy/pull/21848
[14] https://github.com/omacom/omarchy/pull/21698
[15] https://github.com/omacom/omarchy/pull/21832
[16] https://github.com/omacom/omarchy/pull/21860
[17] https://github.com/omacom/omarchy/pull/21965
[18] https://github.com/omacom/omarchy/issues/22029
[19] https://github.com/omacom/omarchy/issues/22032
[20] https://github.com/omacom/omarchy/issues/22018
[21] https://github.com/omacom/omarchy/issues/22037
[23] https://pkgs.omarchy.org/stable/x86_64/omarchy-4.6.0-2-x86_64.pkg.tar.zst
[24] https://api.github.com/repos/omacom/omarchy/commits?since=2026-12-05T10:00:00Z&per_page=100
[25] https://plugins.omarchy.org
[27] https://github.com/omacom/omarchy/pull/21837
[28] https://github.com/omacom/omarchy/pull/21781
[29] https://api.github.com/search/issues?q=repo:omacom/omarchy+is:issue+created:2026-12-05T10:00:00Z..2026-12-06T10:00:00Z
[31] https://api.github.com/repos/omacom/omarchy/compare/v4.6.0...quattro — Compare v4.6.0 to quattro
[32] https://api.github.com/repos/omacom/omarchy/git/tags/6b6da2112e2a08afdd92313d41f02ba011beeaa1 — Annotated tag v4.6.0
[33] https://api.github.com/repos/omacom/omarchy/contents/migrations/1796379325.sh?ref=v4.6.0 — Migration 1796379325 on v4.6.0
[34] https://api.github.com/repos/omacom/omarchy/compare/quattro...v4.6.0 — Commits on the tag that quattro lacks
[35] https://api.github.com/repos/omacom/omarchy-plugin-marketplace/commits?since=2026-12-05T10:00:00Z&per_page=100 — Marketplace commits since 10:00 UTC December 5
[36] https://api.github.com/repos/hyprwm/Hyprland — Hyprland repository
[37] https://github.com/omacom/omarchy/pull/21760 — Ship omarchy-boot-secure on non-Apple aarch64
[38] https://github.com/omacom/omarchy/pull/19313 — Lid bindings for gpio-keys
[39] https://api.github.com/repos/omacom/omarchy/contents/migrations?ref=v4.6.0 — Migration filenames on v4.6.0
