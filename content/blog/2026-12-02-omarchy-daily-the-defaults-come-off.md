---
slug: "2026-12-02-omarchy-daily-the-defaults-come-off"
title: "Omarchy daily: the day after rc2, three flashy defaults come back off"
excerpt: "A daily look at Omarchy Linux: 59 commits walk back fullscreen VRR, direct scanout, and the LibreOffice Qt6 default that shipped in 4.6.0-rc2. Secure Boot is documented as opt-in. Stable 4.5.0-3 does not have this yet."
date: "2026-12-02"
author: "Morgan Lockridge"
authorKey: "morgan"
series: "morgan"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-02-omarchy-daily-the-defaults-come-off"
categories: ["Linux", "AI Agents"]
tags: ["omarchy", "linux", "hyprland", "quickshell", "plugins", "secure-boot", "daily-digest"]
readTime: 8
image: "/images/blog/2026-12-02-omarchy-daily-the-defaults-come-off-hero.png"
---

Welcome back to the Omarchy Daily. There is no new release this morning.[8] The latest tag on the releases page is still v4.5.0, and v4.6.0-rc2 is still marked a pre-release.[8]

The news index has no December story either.[7]
The top item is still the Aurora Silicon sponsorship.[7]

What did land is a cleanup of that candidate.[1] GitHub's search counts 60 pull requests merged between 10:00 UTC on December 1 and 10:00 UTC on December 2.[10]

The default branch is quattro.[9]
It has 59 commits in that same window.[9]

Of those 59, 23 are the Omarchybot account, 20 are David Heinemeier Hansson, and 13 are Emir Beganović.[9] Yinan Zhou, Marcelo Alcantara, and Jon Reyna landed one each.[9]

![Who landed the 59 commits on quattro](/images/blog/2026-12-02-omarchy-daily-the-defaults-come-off-chart.svg)

The chart is that split, and the arithmetic is the check: 23 plus 20 plus 13 plus three singles is 59.[9] One merge is not in those 59.[18] Pull request 21199 went to the v4-6-0 release branch, a backport of the MacBookPro16,1 panel fix, not a new commit on quattro.[18]

This desk is not on that line. Checked this morning: Omarchy 4.5.0-3, Hyprland 0.56.2-4, Quickshell 0.3.2.r7.g2b4501a-1, and linux-omarchy 7.2.15-4.[unverified] Hyprland's own latest tag is still v0.57.2, published November 9.[23] The tag page describes patches backported onto 0.57.1, not a December release.[16]

The three newest Quickshell commits the API returned are from September and October, not from this window.[24] Upstream did not move.[23] Omarchy did, and most of the movement is taking three defaults back off.[1]

## Three defaults the candidate turned on

The candidate turned on fullscreen variable refresh, direct scanout, and a session-wide LibreOffice Qt6 setting.[1][2][3]

The pull requests say all three shipped in 4.6.0-rc2.[1][2][3] I checked the variable-refresh turn-on against the tag. Compare says the tag is ahead of commit 4f5ff1b and behind by nothing, so that commit is in the candidate.[19]

The turn-offs are not.[20]
The variable-refresh disable compares as diverged, ahead 4, behind 49.[20] The scanout removal compares as diverged, ahead 4, behind 64.[21] The LibreOffice revert compares as diverged, ahead 4, behind 59.[22]

Diverged, with a large behind count, means the tag does not contain the merge.[20]
Do not read "ahead 4" as "the fix is already in rc2."[20]

| Default | What a person would notice | In the rc2 tag? |
| --- | --- | --- |
| Fullscreen VRR, `misc.vrr = 2` | A short blank when a window fills the screen, on panels that modeset to turn VRR on | The turn-on is. The turn-off is not.[1] |
| `render.direct_scanout = 1` | A black flash, or a black fullscreen on Apple Silicon | Shipped in rc2. The removal is not in the tag.[2] |
| `SAL_USE_VCLPLUGIN=qt6` | A headless LibreOffice run aborts | Shipped in rc2. The revert is not in the tag.[3] |
| Secure Boot Type 1 publishing | Nothing, unless you opt in | Not in the tag.[4] |

## The blank when a window goes fullscreen

Variable refresh means the display changes its refresh rate to match the app, usually a game or a video. The candidate set `misc.vrr = 2`, which is fullscreen only, in `default/hypr/looknfeel.lua`.[1]

On some panels, flipping the DRM `VRR_ENABLED` switch forces a modeset. Entering or leaving fullscreen then blanks the screen for a moment.[1]

The reports named in that pull request are specific hardware, not a vague "AMD is broken." Intel Iris Xe laptop panels: a Samsung panel 0x4184 at 120 Hz, and a BOE panel 0x0AE0 at 165 Hz.[1] An AMD RX 6600 over HDMI, on a Dell AW2518HF at 144 Hz.[1]

On a ThinkPad P1 Gen 6, fullscreen YouTube in Chrome also stalled and bounced back out of fullscreen.[1] That AMD card is not this desk.[1] This machine is a Radeon 780M, and `hyprctl` reports `misc:vrr` as 0, not set.[unverified]

The rc2 default is not on here.[unverified] The fix sets `misc.vrr = 0`, and it leaves a commented example so a person whose panel handles it cleanly can opt into fullscreen VRR with `vrr = 2`.[1]

## Direct scanout, and whose screen actually flashed

Direct scanout lets a fullscreen window hand its own picture buffer to the display, skipping a copy. The candidate set `render.direct_scanout = 1` for gaming.[2]

Entering scanout switches the output to the client's buffer format, and leaving it switches back. Each switch is a full modeset, so the display flashes black.[2]

The pull request says that flash was reported on NVIDIA, and it also says an isolated test showed it on AMD, under issue 20683.[2] The issue page itself describes an NVIDIA machine: a HAL-5000G with an RTX 3050, dual Dell P2417H panels, on the edge channel, Hyprland 0.57.2-9.[15]

I am not going to repeat the AMD test as if I confirmed it. The issue I opened is an NVIDIA report.[15]

Apple Silicon is a separate failure. The display controller rejects the GPU's tiled client buffers, so fullscreen goes black.[2] The removal returns to Hyprland 0.57.2's default of 0, which the pull request checked with `hyprctl descriptions`.[2]

A person who wants scanout for games can set it in their own `looknfeel.lua`, which loads after the packaged defaults.[2] This desk is Hyprland 0.56.2-4, not 0.57.2. `hyprctl` reports `render:direct_scanout` as 0, not set.

No change to make here, and no reason to chase the rc2 default onto a machine that does not have it.

## Headless LibreOffice, and why a reboot matters

The candidate exported `SAL_USE_VCLPLUGIN=qt6` to the whole session, so LibreOffice would use its Qt6 theme and start a bit faster.[3]

That breaks the headless path. `soffice --headless` aborts with SIGABRT, exit 134, when no display is reachable.[3] LibreOffice only picks its display-free `svp` backend when that variable is empty.[3]

A set value is tried first, and the Qt6 plugin calls `qFatal` instead of falling back.[3] Session start also copies the variable into the systemd user manager, so timers and user services inherit it.[3]

The revert removes the line. A user manager that outlives logout keeps the old value until it stops. A reboot clears it.[3]

On this desk the variable is unset. Headless conversions here are not hitting that rc2 bug.

## Secure Boot is real, and it is opt-in

Emir Beganović merged opt-in Secure Boot Type 1 publishing in `omarchy-boot-sync`.[4] It does not change the default UKI behaviour when Secure Boot is off.[4]

The setup command lives in its own package, `omarchy-boot-secure`.[4] The pull request shows a bare-metal Dell XPS 16 with Secure Boot on, status 14 of 14, plus a firmware security check.[4]

The docs pull request says those same 14 checks also passed on a Framework.[5] The user guide covers BIOS Setup Mode, enabling with `omarchy-boot-secure`, BitLocker suspend and resume for a Windows dual boot, disabling, and troubleshooting.[5]

The architecture note covers the root CA, the systemd-boot Type 1 layout, kernel lockdown, and signed modules.[5] That guide is in the repository.[5] It is not on the published manual yet.[6]

The Security chapter I opened this morning still ends at signing keys. It has encryption, the firewall, passwords, reset, passwordless sudo, and the package key. It has no Secure Boot heading.[6]

The docs pull request itself says rendering on the published manual site was not checked.[5] Do not turn this on from a blog post. This desk boots with Limine 12.9.4, and `bootctl` reports Secure Boot disabled.

Limine's feature list on this machine does not include enrolling Secure Boot keys, and it does not support an XBOOTLDR partition. The dual-boot work that landed beside the Secure Boot merge is for systemd-boot, not Limine.[12]

Windows stays on its own EFI system partition. Omarchy's images go on an XBOOTLDR partition on the same disk, so nothing of Windows is copied.[12] The Limine to systemd-boot switch refuses a split layout.[12]

This machine is already on Limine. Leave the boot layout alone.

## A few smaller fixes, and who they are for

The Agents panel can now reach its delete icon with the arrow keys. Before, the cursor stopped on the star button.[13] Enter or Space opens the same confirmation as clicking the icon.[13]

The Agents widget is enabled on this desk. The keyboard fix is on the 4.6 line, not in 4.5.0-3. Arrow-left will not grow a new stop until an update that actually contains that merge.

Opening a laptop lid now wakes the panel and the lock screen, including fingerprint auth, when the lid was closed on external power without a suspend.[14] This desk is a mini-PC. There is no lid. Nothing to configure.

Fresh installs still import a generic initramfs so the installer stays fast, about five seconds, and then rebuild a proper one in the background 30 seconds after the first live boot.[17] This machine is long past first boot. That timer is not sitting here waiting.

## The marketplace kept listing

The catalog file, generated at 08:56 UTC on December 2, lists 7,262 plugins.[11]
4,392 of them are verified.[11]

Thirty-nine of those have a `listedAt` timestamp inside this window. Thirty-five are verified, and four are not.[11] Thirty-one are bar widgets, six are services, one is a plugin, and one is a bar.[11]

One of the new bar widgets is Oma - RyzenAdj. The README says it draws Ryzen power limits, thermals, and VRM current, and it can change those limits through `ryzenadj`.[25] Reading the chip's SMU registers wants root, through `pkexec`, because `ryzenadj` uses `/dev/mem`.[25]

It is not installed here, and the `ryzenadj` package is not installed either. It is a real listing for this Ryzen 7 8845HS. It is not a before-coffee change, because a power-limit preset can change how the chip boosts.

Agent activity, also listed in the window, animates bar icons while coding agents are working.[11] The first-party Agents widget is already enabled here. I am not adding a second indicator on the strength of a same-day listing.

## What to do with the morning

Stay on the stable channel until a tag contains the walk-backs.[8][20]

The candidate still has the variable-refresh turn-on, and the disable is not in that tag.[19][20]

If you are already on rc2 and a fullscreen window flashes black, the removal is on quattro, not in the ISO you installed.[2][21] If headless LibreOffice dies with exit 134, the revert is the same story, and a reboot clears a user manager that kept the old variable.[3]

Do not opt into Secure Boot on this Limine machine because the docs merged. The published manual does not have the page yet, and this firmware is not the XPS 16 the screenshots came from.[5][6]

Hyprland did not ship a new release overnight.[23]
Quickshell did not either.[24] The useful news is the cleanup, and the useful action on this desk is to leave it where it is.

## Sources

[1] https://github.com/omacom/omarchy/pull/21178 — Disable Hyprland VRR by default
[2] https://github.com/omacom/omarchy/pull/21211 — Stop scanning out every fullscreen window directly
[3] https://github.com/omacom/omarchy/pull/21208 — Revert the Qt6 VCL backend for LibreOffice
[4] https://github.com/omacom/omarchy/pull/21201 — Add opt-in Secure Boot Type 1 publishing
[5] https://github.com/omacom/omarchy/pull/21231 — Add Secure Boot user guide and technical reference
[6] https://omarchy.org/manual/security — Omarchy manual: Security
[7] https://omarchy.org/news — Omarchy news
[8] https://github.com/omacom/omarchy/releases — Omarchy releases
[9] https://api.github.com/repos/omacom/omarchy/commits?per_page=100&since=2026-12-01T10:00:00Z — Omarchy commits since 2026-12-01T10:00:00Z
[10] https://api.github.com/search/issues?q=repo:omacom/omarchy+is:pr+is:merged+merged:2026-12-01T10:00:00Z..2026-12-02T10:00:00Z — Omarchy pull requests merged in the window
[11] https://raw.githubusercontent.com/omacom/omarchy-plugin-marketplace/master/site/catalog.json — Omarchy plugin marketplace catalog
[12] https://github.com/omacom/omarchy/pull/21250 — Dual boot Windows on systemd-boot with an XBOOTLDR partition
[13] https://github.com/omacom/omarchy/pull/21191 — Allow keyboard selection of delete button in Agents panel
[14] https://github.com/omacom/omarchy/pull/21163 — Wake the display and lock screen when opening the laptop lid
[15] https://github.com/omacom/omarchy/issues/20683 — NVIDIA 620: default direct_scanout=1 remotesets HDMI
[16] https://github.com/hyprwm/Hyprland/releases/tag/v0.57.2 — Hyprland v0.57.2
[17] https://github.com/omacom/omarchy/pull/21210 — Rebuild pre-built initramfs in the background after first boot
[18] https://github.com/omacom/omarchy/pull/21199 — Backport MacBookPro16,1 panel fix to v4-6-0
[19] https://api.github.com/repos/omacom/omarchy/compare/4f5ff1b1835cf43521e08f4fa0bf79a3e38d3565...v4.6.0-rc2 — Compare: VRR enable commit versus v4.6.0-rc2
[20] https://api.github.com/repos/omacom/omarchy/compare/802b88300a653fc08044c2c5b181f08ea8014a94...v4.6.0-rc2 — Compare: VRR disable merge versus v4.6.0-rc2
[21] https://api.github.com/repos/omacom/omarchy/compare/a63cb723e074608748227f5fbc990d1b026ae449...v4.6.0-rc2 — Compare: scanout revert versus v4.6.0-rc2
[22] https://api.github.com/repos/omacom/omarchy/compare/72f4b8d04db23c512984724b746036f94b7ac974...v4.6.0-rc2 — Compare: LibreOffice revert versus v4.6.0-rc2
[23] https://api.github.com/repos/hyprwm/Hyprland/releases?per_page=3 — Hyprland releases list
[24] https://api.github.com/repos/outfoxxed/quickshell/commits?per_page=3 — Quickshell recent commits
[25] https://github.com/mzaki9/omarchy-ryzenadj — Oma - RyzenAdj plugin
