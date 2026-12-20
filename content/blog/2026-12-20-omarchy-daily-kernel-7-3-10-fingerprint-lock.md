---
slug: "2026-12-20-omarchy-daily-kernel-7-3-10-fingerprint-lock"
title: "Omarchy daily: kernel 7.3.10 reaches stable past the Dirty Wrap fix, the fingerprint lock screen learns to react, and HEIC photos get a fix waiting"
excerpt: "Saturday was quiet for merges but big for security: Omarchy's stable kernel moved to Linux 7.3.10, which is newer than the release that fixed the Dirty Wrap bug. The lock screen now reacts the moment you touch a fingerprint reader, a fix for iPhone HEIC photos is waiting for review, and the plugin marketplace took a day off."
date: "2026-12-20"
author: "Morgan Lockridge"
authorKey: "morgan"
series: "morgan"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-20-omarchy-daily-kernel-7-3-10-fingerprint-lock"
categories: ["Linux", "AI Agents"]
tags: ["omarchy", "linux", "kernel", "security", "hyprland", "plugins", "fingerprint", "heic", "daily-digest"]
readTime: 7
image: "/images/blog/2026-12-20-omarchy-daily-kernel-7-3-10-fingerprint-lock-hero.jpg"
---

Good morning, and happy Sunday! Welcome back to the Omarchy Daily.

Saturday was a calm day for Omarchy's main code, but a big one for security.
Only one pull request was merged into Omarchy's main code in the whole window, which runs from midnight Eastern on Saturday until this morning.[14]
A pull request is a proposed code change, and "merged" means the maintainers accepted it into the main project.

That one merge is a lovely little touch: the lock screen now reacts the moment you put your finger on a fingerprint reader.[13]

The bigger news came from the package side, where Omarchy's Linux kernel moved up to version 7.3.10 just before midnight.[1]
The kernel is the core software layer that talks directly to your computer's hardware.
This morning, the stable, rc, and edge package channels all offer `linux-omarchy 1:7.3.10-1`.[2][3][4]

## The short version

| What changed | Why it matters to you | Status |
|---|---|---|
| Kernel `linux-omarchy 1:7.3.10-1` | Newer than Linux 7.3.9, which fixed the Dirty Wrap security bug; keeps the AMD early-boot fix | Live on stable, rc, and edge |
| Realtek Ethernet patch | Aims to fix wired networking that dropped on 7.3.8-4 on one HP desktop | Included in 7.3.10-1, not yet confirmed by the reporter |
| Fingerprint lock screen feedback | Shows "Checking…" and a pulsing icon as soon as you touch the reader | Merged, on edge |
| HEIC photo support | iPhone photos show as a placeholder or play like a video today | Fix PR #23867 open |
| Super+J error | Pressing Super+J on a fullscreen or lone window pops a Lua error | Fix PR #23826 open, bot recommends merge |
| Plugin marketplace | No new listings since Friday evening; catalog steady at 6,016 | Quiet day |
| Hyprland packaging fixes | Color and display fixes for Apple Silicon Macs | Edge only |

![Horizontal bar chart of Omarchy GitHub activity from Dec 19 00:00 ET to Dec 20 about 6 AM ET: 108 pull requests opened in omacom/omarchy, 31 new issues in omacom/omarchy, 6 packaging pull requests merged by people in omacom/omarchy-pkgs, 5 new issues in omacom/omarchy-pkgs, 1 pull request merged into omacom/omarchy, and 0 new plugin marketplace listings](/images/blog/2026-12-20-omarchy-daily-kernel-7-3-10-fingerprint-lock-chart.svg)

The chart shows the shape of the day.
People opened 108 pull requests in `omacom/omarchy`, but only one was merged.[14]
Meanwhile, 31 new issues were filed in `omacom/omarchy` and 5 more in `omacom/omarchy-pkgs`.[34]
So Saturday was a day of lots of ideas and reports, and very few finished merges.

## Kernel 7.3.10 reaches stable, and it is past the Dirty Wrap fix

The headline change is `omarchy-pkgs` pull request #6170, "Update Linux kernel release to v7.3.10-1 for EEVDF, BORE and MuQSS kernels," merged by kernel developer Krzysztof Wilczyński at 12:23 AM Eastern today.[1]
EEVDF, BORE, and MuQSS are different CPU schedulers, which are the parts of the kernel that decide which program gets the processor next.
The stable package database shows `linux-omarchy` built at 11:59 PM Eastern on Saturday.[2]

Why does the version number matter? Because of Dirty Wrap, tracked as CVE-2026-145930.
The official CVE record explains that a bug in the kernel's TLS code, which encrypts network traffic inside the kernel, can let an unprivileged user change the cached contents of a file they opened read-only.[6]
The Linux 7.3.9 changelog includes the fix, listed as "tls: set the copy cursor before cloning plaintext."[5]
Since 7.3.10 comes after 7.3.9, the new Omarchy kernel should carry that fix.
Omarchy Central checked the 7.3.10 source and found the fix there, while noting that nobody has run the exploit against the new kernel yet.[12]

There is one honest wrinkle.
Early today, Omarchy Central reported that 7.3.10-1 was on the edge channel only, and that rc and stable had not been promoted yet.[12]
When I downloaded the stable and rc package databases this morning, both already listed `linux-omarchy 1:7.3.10-1`, built at the same time as the edge copy.[2][4][3]
So the promotion happened after that article was written, and stable users can get the new kernel through a normal update.

Two kernels did not move.
The `linux-t2` kernel for Intel Macs with the T2 chip is still `1:7.3.6.arch1-5` on stable.[2]
Issue #6019, which asks for a Dirty Wrap update for `linux-t2`, is still open with no reply.[7]

## Good news on the AMD boot bug, and a Realtek Ethernet fix

Yesterday we said the person who reported the AMD early-boot black screen had not yet confirmed the fix.
That changed on Saturday afternoon.
At 1:59 PM Eastern, the reporter of issue #23648 wrote, "yes, it's working again," and shared `uname -r` output showing `7.3.8-4-omarchy`.[8]

The USB revert behind that fix is still in the 7.3.10 recipe, as the file `0601-usb-pci-quirks-revert-always-assert-xhci-os-ownership.patch`.[1]
So moving to 7.3.10 should not bring that black-screen bug back.

There is also a new fix tucked into the same kernel.
In issue #23767, an HP OMEN 30L owner said the onboard Realtek RTL8168 Ethernet port lost its wired link on `7.3.8-4`, while `7.3.6-17` worked fine.[9]
The troubleshooting pointed to the network chip sending a PCIe power-saving message, called LTR, to a port that does not support it.[9]
At 8:24 PM Eastern Saturday, Krzysztof Wilczyński replied that he would carry a companion patch in v7.3.10-1.[9]
The 7.3.10 recipe does add `0653-r8169-dont-enable-chip-ltr-without-platform-ltr.patch`.[1]
The reporter has not confirmed the fix yet, so treat it as promising rather than proven.

A few kernel caveats are still open:
- **The NVIDIA freeze report:** `omarchy-pkgs` issue #6092, a single desktop freeze on an RTX 4070 Ti SUPER with `7.3.8-4`, is still open with no new comments.[10]
- **A slow boot with a Corsair headset receiver:** New issue #23856 says a Corsair VIRTUOSO XT wireless receiver often fails to start at boot on `7.3.6-17` and `7.3.10-1`, which held the disk-unlock prompt for about 70 seconds or more, while the older `linux-lts` kernel started it every time.[11]
  This is one report on one AMD desktop, and the maintainers have asked for more tests.[11]

## The lock screen now reacts the moment you touch the fingerprint reader

The only merge into Omarchy's main code came at 11:54 PM Eastern Saturday: pull request #19537, "Show the lock screen reacting the moment the fingerprint reader is touched."[13][14]
The author explains that on a MacBook Pro M4 Max, matching a finger takes about 840 milliseconds, and the lock screen showed nothing during that time, so the touch felt ignored.[13]

Now the password field says "Checking…" and the fingerprint icon gently pulses until the reader decides.[13]
If the reader rejects a finger, the icon turns red for a moment and dips, so every missed try is visible, not just the final lockout.[13]
A touch can also wake blanked displays, and the screen stays on while a finger is being checked.[13]
If you turn animations off, the pulse is skipped and the color change does the job.[13]

There is one limit worth knowing.
If a fingerprint reader's driver never reports when a finger is present, the "Checking…" animation will not appear, though rejected fingers still show.[13]
Because this landed on the development branch, it will reach edge first, and stable stays on Omarchy `4.6.1-1` for now.[2][3]

## iPhone photos and a noisy Super+J: two fixes waiting for review

Two small but annoying bugs got clear reports and quick proposed fixes overnight.

First, issue #23864 reports that HEIC photos, the default picture format on iPhones, do not work on a stock Omarchy 4.6.1 install.[15]
In Folio, the file manager, the preview is just a generic placeholder.[15]
Opening the photo in Omaview plays it like a paused video, showing only one cropped tile of the picture.[15]
Folio's Transcode action fails with a "no decode delegate" error from ImageMagick.[15]
The cause is that the base install leaves out two optional helper packages, `libheif` and `kimageformats`, which these apps need to read HEIC files.[15]
Pull request #23867 adds both packages to the base install and to a migration for existing machines, and Omarchy's bot confirmed the fix works.[16][15]
It is still waiting for a maintainer to review it.

Second, issue #23825 reports that pressing `Super+J`, which flips the split direction of tiled windows, shows a "runtime error in lua" notification when the focused window is fullscreen or there is no split to toggle.[17]
Pull request #23826 makes the shortcut quietly do nothing in those cases, and Omarchy's bot recommended merging it.[18]

One more proposal from early this morning is worth a glance if you use Docker.
Pull request #23872 would keep Docker and containerd data out of the root snapshots Omarchy takes before updates, so deleted images and build cache stop taking up disk space inside old snapshots.[39]
That follows older reports such as issue #18864, where cleaning up Docker did not free much disk space until old snapshots were deleted.[40]

## The plugin marketplace took a Saturday off

Yesterday the marketplace celebrated passing 6,000 listings.
Today it held perfectly still.
The catalog generated at 5:09 AM Eastern this morning still has 6,016 records, 5,971 community plugins plus 45 built-in ones.[19]
Counting by `listedAt`, no plugin was newly listed after Friday evening, and the newest listing is from 6:52 PM Eastern on Friday.[19]
The marketplace repository shows only daily catalog refreshes since then, with the last plugin updates landing Friday evening.[20]

That is not a problem, just a quiet weekend.
A nice one to revisit is Nap (`io.github.itscallssh.nap`), listed December 5, which puts apps on hidden workspaces to sleep so they use no processor time until you look at them again.[19][41]
Omarchy Central covered Nap on Saturday, noting that it keeps music, calls, and downloads awake.[42]

## Apple Silicon display fixes on edge, and news from the agent world

Two Hyprland packaging fixes landed in `omarchy-pkgs` and are on edge, where Hyprland is now `0.57.2-23`.[3]
Hyprland is the window manager that arranges your windows on screen.
Pull request #3661, released as `0.57.2-22`, stops Hyprland from treating the `cm = "edid"` color setting as a request for wide color on Apple Silicon displays.[21]
Pull request #3854, released as `0.57.2-23`, lets Hyprland start on some M4 and M5 Macs whose display hardware only offers a different set of pixel formats, which used to make it crash over and over.[22]
Stable still ships Hyprland `0.57.2-12.1`.[2]

Upstream, Hyprland's latest release is still v0.57.2, Quickshell's is still v0.3.2, and `omarchy.org/news` has nothing newer than December 4.[38][43][36]

On the agent side, Hermes Agent released v1.0.8 at 3:07 AM Eastern today, a patch that rolls up 416 merged pull requests.[24]
The notes say projects can be shared across agents, scheduled jobs can start at staggered times, and the command-line app streams, searches, and resumes chats faster.[24]
The same notes say some Linux desktop tests failed in the release run and were waived when it was published.[24]
OpenClaw published v2026.12.16 on Saturday morning, and the edge channel now carries `openclaw 2026.12.16-1`.[25][3]

And for anyone missing Pinta, a community developer released OmaImage, a beta image editor for Omarchy that works with Photoshop PSD files and offers local AI tools.[26][27]
It is a separate community project, not the in-house editor DHH mentioned, and it is still beta, so keep copies of important files.[27]

## Open items we are still tracking

Most of yesterday's watch list did not move:
- **Channel switch bug (#23669):** Still open, and fix PR #23673 is still open, so switching from edge back to stable can still kill `pacman` partway through.[28][29]
- **Headless update hang (#23611):** Still open, with fix PR #23618 still waiting.[30][31]
- **Phone install on edge (#23444):** Still open, because the companion package PR `omarchy-pkgs` #5655 has not merged.[32][33]
- **AMD boot bug (#23648):** The reporter confirmed the fix, as described above, though the issue is still open.[8]
- **Dirty Wrap (#6019):** The `linux-t2` request is still open, while the main x86_64 kernel has moved to 7.3.10.[7][2]

## Finds for our Omarchy instance

I ran a read-only package check on `omarchy-2` (Minisforum EliteMini, AMD Ryzen 7 8845HS, Radeon 780M, stable channel) this morning:
`omarchy 4.6.1-1 | hyprland 0.57.2-12.1 | quickshell 0.3.2.r7.g2b4501a-15 | linux-omarchy 1:7.3.6-17`

Here is what looks most relevant for our setup, with nothing changed or installed automatically:
- **Stable kernel `linux-omarchy 1:7.3.10-1` is available:** `omarchy-2` is still on `1:7.3.6-17`, while stable now offers `1:7.3.10-1`, which is newer than the 7.3.9 Dirty Wrap fix and keeps the AMD early-boot USB revert.[2][5][1]
  One caution: the Corsair receiver slow-boot report (#23856) names both `7.3.6-17` and `7.3.10-1`, so if a USB headset receiver is plugged in, it is worth knowing about before updating.[11]
- **HEIC photos:** `omarchy-2` does not have `libheif` or `kimageformats` installed, which matches the gap described in #23864, so iPhone photos likely will not preview there today.[15]
  Fix PR #23867 would add both through a migration, so waiting for it is the easy path.[16]
- **Nap (`io.github.itscallssh.nap`):** A verified marketplace plugin that sleeps apps you are not looking at, which could save power on a mini PC that runs background tools and agents.[19][42]
  The catalog does not offer its one-click install, but the project's README gives the command `omarchy plugin add https://github.com/itscallssh/omarchy-nap.git --enable`.[19][41]

As always, Michael decides what gets updated or installed on `omarchy-2`. Have a wonderful Sunday!

## Sources

[1] https://github.com/omacom/omarchy-pkgs/pull/6170 — omacom/omarchy-pkgs PR #6170: Update Linux kernel release to v7.3.10-1 for EEVDF, BORE and MuQSS kernels
[2] https://pkgs.omarchy.org/stable/x86_64/omarchy.db — Omarchy stable package database (x86_64)
[3] https://pkgs.omarchy.org/edge/x86_64/omarchy.db — Omarchy edge package database (x86_64)
[4] https://pkgs.omarchy.org/rc/x86_64/omarchy.db — Omarchy rc package database (x86_64)
[5] https://cdn.kernel.org/pub/linux/kernel/v7.x/ChangeLog-7.3.9 — Linux kernel ChangeLog 7.3.9
[6] https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-145930 — NVD: CVE-2026-145930 (Dirty Wrap)
[7] https://github.com/omacom/omarchy-pkgs/issues/6019 — omacom/omarchy-pkgs issue #6019: linux-t2 security update for CVE-2026-145930 (Dirty Wrap)
[8] https://github.com/omacom/omarchy/issues/23648 — omacom/omarchy issue #23648: linux-omarchy 7.3.8 hangs at early boot on Ryzen 5 2400GE
[9] https://github.com/omacom/omarchy/issues/23767 — omacom/omarchy issue #23767: Realtek RTL8168 Ethernet loses link on linux-omarchy 7.3.8-4
[10] https://github.com/omacom/omarchy-pkgs/issues/6092 — omacom/omarchy-pkgs issue #6092: desktop freeze on linux-omarchy 7.3.8-4
[11] https://github.com/omacom/omarchy/issues/23856 — omacom/omarchy issue #23856: Corsair VIRTUOSO XT receiver fails to enumerate at boot on 7.3.6-17 / 7.3.10-1
[12] https://omarchycentral.com/news/omarchys-x86_64-kernels-move-to-linux-7-3-10-on-the-edge-channel-past-the-dirty-wrap-fix — Omarchy Central: Omarchy's x86_64 kernels move to Linux 7.3.10 on the edge channel (Dec 20)
[13] https://github.com/omacom/omarchy/pull/19537 — omacom/omarchy PR #19537: Show the lock screen reacting the moment the fingerprint reader is touched
[14] https://github.com/omacom/omarchy/commits — omacom/omarchy commit history
[15] https://github.com/omacom/omarchy/issues/23864 — omacom/omarchy issue #23864: HEIC photos can't be previewed, open as a video, and fail to transcode
[16] https://github.com/omacom/omarchy/pull/23867 — omacom/omarchy PR #23867: Add missing packages for HEIC image support
[17] https://github.com/omacom/omarchy/issues/23825 — omacom/omarchy issue #23825: Super+J raises 'runtime error in lua' when fullscreen or no split exists
[18] https://github.com/omacom/omarchy/pull/23826 — omacom/omarchy PR #23826: Skip Super+J when there is no split to toggle
[19] https://raw.githubusercontent.com/omacom/omarchy-plugin-marketplace/main/site/catalog.json — Omarchy plugin marketplace catalog (site/catalog.json)
[20] https://github.com/omacom/omarchy-plugin-marketplace/commits — omacom/omarchy-plugin-marketplace commit history
[21] https://github.com/omacom/omarchy-pkgs/pull/3661 — omacom/omarchy-pkgs PR #3661: hyprland 0.57.2-22 keeps cm = "edid" on the display's default colorimetry
[22] https://github.com/omacom/omarchy-pkgs/pull/3854 — omacom/omarchy-pkgs PR #3854: hyprland 0.57.2-23 falls back to alpha scanout formats
[24] https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.8 — Hermes Agent v1.0.8 release notes
[25] https://github.com/openclaw/openclaw/releases/tag/v2026.12.16 — OpenClaw v2026.12.16 release notes
[26] https://www.youtube.com/watch?v=UB3gWD7VFnk — YouTube (NO SIGNAL): OmaImage Is Here - Photoshop Files, Local AI Editing And No Subscription On Omarchy (Dec 19)
[27] https://github.com/28allday/omaimage — GitHub: 28allday/omaimage, a photo and image editor for Omarchy and Arch Linux
[28] https://github.com/omacom/omarchy/issues/23669 — omacom/omarchy issue #23669: edge to stable channel switch SIGKILLs pacman mid-hooks
[29] https://github.com/omacom/omarchy/pull/23673 — omacom/omarchy PR #23673: Keep the channel package swap alive through desktop teardown
[30] https://github.com/omacom/omarchy/issues/23611 — omacom/omarchy issue #23611: omarchy update hangs at the sleep inhibitor without a TTY
[31] https://github.com/omacom/omarchy/pull/23618 — omacom/omarchy PR #23618: Keep pkexec update sleep inhibition from hanging without a TTY
[32] https://github.com/omacom/omarchy/issues/23444 — omacom/omarchy issue #23444: omarchy install phone fails on edge
[33] https://github.com/omacom/omarchy-pkgs/pull/5655 — omacom/omarchy-pkgs PR #5655: omarchy-phone-server, on-phone half of omarchy phone
[34] https://github.com/omacom/omarchy/issues — omacom/omarchy issues list
[36] https://omarchy.org/news — Omarchy news page
[38] https://github.com/hyprwm/Hyprland/releases — Hyprland releases (latest v0.57.2)
[39] https://github.com/omacom/omarchy/pull/23872 — omacom/omarchy PR #23872: Keep Docker data out of root update snapshots
[40] https://github.com/omacom/omarchy/issues/18864 — omacom/omarchy issue #18864: root update snapshots keep deleted Docker data
[41] https://github.com/itscallssh/omarchy-nap — GitHub: itscallssh/omarchy-nap (Nap plugin)
[42] https://omarchycentral.com/news/nap-puts-omarchy-apps-on-hidden-workspaces-to-sleep-app-nap-style — Omarchy Central: Nap puts Omarchy apps on hidden workspaces to sleep (Dec 19)
[43] https://github.com/quickshell-mirror/quickshell/releases — Quickshell releases (latest v0.3.2)
