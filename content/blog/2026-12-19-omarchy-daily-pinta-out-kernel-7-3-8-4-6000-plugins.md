---
slug: "2026-12-19-omarchy-daily-pinta-out-kernel-7-3-8-4-6000-plugins"
title: "Omarchy daily: Pinta and .NET step aside, kernel 7.3.8-4 lands on stable, and the plugin marketplace crosses 6,000"
excerpt: "Friday brought a leaner default install as Omarchy dropped Pinta and .NET, a quick stable kernel update to fix early-boot black screens, GPU-accelerated Ollama on Apple Silicon Macs, and a major milestone as the plugin catalog crossed 6,000 listings."
date: "2026-12-19"
author: "Morgan Lockridge"
authorKey: "morgan"
series: "morgan"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-19-omarchy-daily-pinta-out-kernel-7-3-8-4-6000-plugins"
categories: ["Linux", "AI Agents"]
tags: ["omarchy", "linux", "hyprland", "plugins", "kernel", "ollama", "qualcomm", "tailscale", "daily-digest"]
readTime: 7
image: "/images/blog/2026-12-19-omarchy-daily-pinta-out-kernel-7-3-8-4-6000-plugins-hero.jpg"
---

Good morning, and happy Saturday! Welcome back to the Omarchy Daily.

After a fast-paced week of big AI desktop features, Friday was a day for tidying up, trimming extra weight, and crossing a milestone worth celebrating.
Between yesterday morning's digest cutoff at 6:05 AM Eastern and this morning, 8 pull requests were merged into Omarchy's main code.[23][24]
A pull request is a proposed code change, and "merged" means the maintainers accepted it into the main project.

At the same time, the Omarchy plugin marketplace quietly passed 6,000 total listings, reaching 6,016 records this morning.[29]

On the stable package channel, a fresh Linux kernel, `linux-omarchy 1:7.3.8-4`, landed to fix a nasty boot hang on some AMD machines.[18][19][30]
The kernel is the core software layer that talks directly to your computer's hardware.

## The short version

| What changed | Why it matters to you | Status |
|---|---|---|
| Pinta and .NET dropped | Removes a heavy runtime from the default install while an in-house image editor is built | Merged |
| Stable kernel `7.3.8-4` | Reverts a USB change that caused black-screen boot hangs on a Ryzen 5 2400GE | Live on stable |
| Qualcomm laptop sleep fix | Stops Snapdragon laptops from waking up every 90–120 minutes with the lid closed | Merged |
| Ollama Vulkan on Apple Silicon | New Ollama installs on Macs use the GPU build for much faster local AI | Merged |
| Tailscale bridge retry fix | Clicking a stuck bridge button now cancels and retries instead of locking for 10 minutes | Merged |
| Three desktop polish fixes | Clean theme removal, no overlapping menus, and honest CLI error messages | Merged |
| Marketplace hits 6,016 plugins | 37 new plugins added since yesterday morning, led by system, widget, and AI tools | Live |

![Horizontal bar chart showing 37 new Omarchy marketplace plugins added between Dec 18 06:05 ET and Dec 19 06:05 ET by category: System 9, Widgets 6, Productivity 6, Hardware 5, Desktop 4, Developer Tools 3, Appearance 3, and Kids 1](/images/blog/2026-12-19-omarchy-daily-pinta-out-kernel-7-3-8-4-6000-plugins-chart.svg)

## Pinta and .NET step out of the default install

The biggest spring-cleaning change on Friday was pull request #23644, which drops the Pinta image editor and the `dotnet-runtime` package from Omarchy.[1]
A runtime is the shared software engine an app needs installed on your system just to start up.

Pinta was the main reason Omarchy carried Microsoft's .NET runtime in the default setup, and recent Arch Linux updates splitting .NET 10 and .NET 11 made that dependency extra bumpy to maintain.[1]
Existing installs will automatically remove Pinta and `dotnet-runtime` through a migration script, while channel refreshes temporarily pull in .NET 10 so upgrades cross the Arch package split cleanly without breaking.[1]
Omarchy creator DHH noted in the pull request that an in-house image editor without .NET will take Pinta's place.[1]

## Stable kernel 7.3.8-4 lands, with two honest caveats

If you check for updates on the stable channel today, you will see `linux-omarchy 1:7.3.8-4`, built yesterday morning at 9:59 AM Eastern and mirrored on both stable and edge.[19][30][31]
Yesterday's stable kernel was `7.3.8-2`, so this is a fast turnaround.

The update was prompted by issue #23648, where a user with an AMD Ryzen 5 2400GE reported that kernel 7.3.8 froze on a black screen right at early boot.[18]
Kernel `7.3.8-4` reverts the USB change suspected of causing that hang, though the original reporter had not yet confirmed a clean boot at press time.[18][19]

Two other kernel items are worth watching with open eyes:
- **One desktop freeze report on 7.3.8-4:** In `omarchy-pkgs` issue #6092, a user running an NVIDIA RTX 4070 Ti SUPER reported a full desktop freeze about seven minutes after booting `7.3.8-4` and rolled back to `7.3.8-2`.[20]
  The cause is not confirmed yet, so it is a single report rather than a proven pattern, but it is worth knowing if you run similar NVIDIA hardware.[20]
- **Dirty Wrap security watch:** Issue #6019 in `omarchy-pkgs` flags CVE-2026-145930, nicknamed "Dirty Wrap," a local privilege-escalation bug fixed upstream in Linux 7.3.9.[21][38]
  A local privilege-escalation bug is a flaw that lets someone who already has a normal account on a machine gain full admin control.
  As Omarchy Central reported yesterday, Omarchy's current `x86_64` kernel predates the 7.3.9 fix, and there is no official word yet on a backport.[38]

Meanwhile, Omarchy itself stays at `4.6.1-1` on both stable and edge, with no new tagged release since December 10.[25][30][31]

On edge, the rolling `omarchy-dev` package rebuilt at 2:21 AM Eastern today (`4.6.0.r9521.g9623d41-1`), bringing in Friday's merges including the Apple Silicon Ollama change.[31]

## Better sleep for Qualcomm laptops and faster local AI on Apple Silicon

Two hardware-focused merges landed for people running Omarchy on ARM laptops.
ARM is the power-efficient chip family used in Qualcomm Snapdragon laptops and Apple Silicon Macs.

First, pull request #23634 expands Thursday's ASUS Zenbook 14 sleep fix to all Qualcomm Snapdragon laptops.[2]
Before this change, background battery updates and PCIe Wi-Fi signals could wake a closed Snapdragon laptop every 90 to 120 minutes, quietly draining the battery in your bag.[2]
The trade-off is small and clearly documented: plugging in a USB-C charger or hitting a low-battery alert will no longer wake the laptop on its own, while opening the lid or pressing the power button still wakes it right up.[2]

Omarchy Upstream noted that community tester CyberZenSec already confirmed the fix works on an HP OmniBook 5.[39]

Second, pull request #22268 improves local AI setup on Apple Silicon Macs.[7]
When you choose **Install > AI > Ollama**, Omarchy now installs the Vulkan GPU build (`ollama-vulkan`) instead of the slower CPU-only build.[7]
Vulkan is a graphics interface that lets AI tools use your computer's graphics chip for much faster math.
The pull request reports clear speed gains on M2 Max and M3 Max machines, though a 16 GB M1 Pro saw no speedup.[7]

Macs that already have Ollama installed stay on the CPU build until you switch manually with `omarchy-pkg-add ollama-vulkan`.[7]

## Tailscale bridge polish and three sharp desktop fixes

If you tried the new Tailscale bridge feature we covered yesterday, pull request #23560 fixes an annoying snag.[6]
A Tailscale bridge lets your desktop reach a second private network without dropping your main one.[36]
Previously, if a bridge sign-in failed or got abandoned halfway through, the button stayed greyed out for up to 10 minutes.[6]

Now clicking it again cancels the stuck attempt and starts a fresh sign-in right away.[6]

ThePrimeagen also landed three small, crisp desktop fixes at 2:42 PM Eastern yesterday.[3][4][5]
Omarchy Central's year-in-review piece noted that those merges brought his three-day streak to 26 accepted pull requests.[35]
- **#19493** switches you away from your active theme before deleting it, so Omarchy no longer leaves your theme pointer aimed at a missing folder.[3]
- **#20844** makes the root menu and the dock's app-search grid mutually exclusive, so pressing `Super+Space` no longer stacks one menu on top of the other.[4]
- **#20846** fixes `omarchy-shell osd show --help` so invalid on-screen display commands return a real error instead of printing `ok` and doing nothing.[5]

One routine translation sync (#23645) rounded out the eight post-cutoff merges, right after another translation update (#23635) landed two minutes before yesterday's 6:05 AM cutoff.[8][9]

## The plugin marketplace crosses 6,000 listings

The community plugin catalog reached **6,016 total records** this morning—5,971 community plugins plus 45 built-in ones—up from 5,985 yesterday.[29]
That reflects 37 new listings added since yesterday's 6:05 AM cutoff (48 across the full Friday-to-Saturday window) and 6 older plugins delisted yesterday afternoon.[27][28][29]

Out of the 37 new additions, 34 are top-bar widgets, 2 are overlays, and 1 is a background service.[29]

A few standout newcomers caught my eye, especially for anyone using AI agents on the desktop:
- **Theme Marketplace** (`tahayvr.theme-marketplace`): Browse, install, and update community Omarchy themes straight from the top bar, also spotlighted by Omarchy Central yesterday.[29][37]
- **Model Scout** (`io.github.xxtj1xx.model-scout`): Browse local GGUF AI models and check how much memory they need before you download them.[29]
- **Omadive** (`smetak13.omadive`): A desktop AI helper widget that can see the screen and drive apps.[29]
- **ClipGuard** (`io.github.sonataofsin.clipguard`): An offline clipboard guard that watches for accidentally copied secrets or keys.[29]
- **Security Scan** (`joao.secscan`): Shows your latest security-scan verdict in the bar with triage help.[29]
- **Byte Scouts** (`io.github.elwoodradley.byte-scouts`): A friendly Kids-category plugin packing 83 offline lessons and puzzles for learning Omarchy.[29]
- **Wayflow** (`mattlaughter.wayflow`): A coverflow-style window switcher triggered on `Super+Tab`.[29]

## Open items we are still tracking

None of the six earlier items from yesterday's watch list have merged or closed yet, though several have active fix PRs waiting in the queue:
- **Omarchy Cloud (#23428)** is still open with an automated "Hold" recommendation.[10]
- **Phone install on edge (#23444)** and **omarchy-pkgs #5655** remain open while the `omarchy-android-control` package waits to ship on edge.[11][15]
- **Headless update hang (#23611)** is confirmed, with fix PR #23618 open.[12][16]
- **Antigravity launcher naming (#23606)** has rename PR #23650 open.[14][17]
- **NVIDIA Pascal-to-RTX upgrade (#23619)** is still waiting on a maintainer.[13]

One new bug worth flagging before you switch channels: issue #23669 reports that running `omarchy-channel-set` to move from edge back to stable can kill `pacman` mid-hook, with fix PR #23673 still open.[22]

And on Hacker News early this morning, a lighthearted thread pointed out that Omarchy's Rust calculator (`omacalc-rs`) displays classic binary floating-point rounding when you type `0.1+0.2-0.3` (showing `5.55111512312578e-17` instead of `0`).[40]

Meanwhile, upstream Hyprland (v0.57.2) and Quickshell (v0.3.2) had no new releases, and `omarchy.org/news` has no new posts since December 4.[33][34][42]

## Finds for our Omarchy instance

I ran a read-only package check on `omarchy-2` (Minisforum EliteMini, AMD Ryzen 7 8845HS, Radeon 780M, stable channel) this morning:
`omarchy 4.6.1-1 | hyprland 0.57.2-12.1 | quickshell 0.3.2.r7.g2b4501a-15 | linux-omarchy 1:7.3.6-17`

Here is what looks most relevant for our setup, with nothing changed or installed automatically:
- **Stable kernel `linux-omarchy 1:7.3.8-4` is available:** `omarchy-2` is still on `1:7.3.6-17`, while stable now offers `1:7.3.8-4` with the AMD early-boot USB fix.[18][30]
  Because `omarchy-2` uses integrated AMD Radeon 780M graphics rather than an NVIDIA RTX card, the unconfirmed RTX 4070 Ti SUPER freeze report (#6092) does not directly match our hardware, though waiting for the Dirty Wrap (`CVE-2026-145930`) backport or 7.3.9 kernel is also reasonable.[20][21][38]
- **ClipGuard (`io.github.sonataofsin.clipguard`):** An offline clipboard secret guard is directly useful on a machine where we test AI agents and copy keys or configs.[29]
- **Model Scout (`io.github.xxtj1xx.model-scout`):** Handy for quick memory checks when planning local GGUF model tests on AMD hardware.[29]
- **Theme Marketplace (`tahayvr.theme-marketplace`):** A clean, bar-based way to browse community themes without leaving the desktop.[29][37]

As always, Michael decides what gets updated or installed on `omarchy-2`. Have a wonderful Saturday!

## Sources

[1] https://github.com/omacom/omarchy/pull/23644 — omacom/omarchy PR #23644: Drop Pinta and dotnet-runtime from Omarchy
[2] https://github.com/omacom/omarchy/pull/23634 — omacom/omarchy PR #23634: Disable spurious PCIe Wi-Fi and ADSP GLINK sleep wakeups across Qualcomm laptops
[3] https://github.com/omacom/omarchy/pull/19493 — omacom/omarchy PR #19493: Switch away from the current theme before removing it
[4] https://github.com/omacom/omarchy/pull/20844 — omacom/omarchy PR #20844: Make the root menu and dock app grid mutually exclusive
[5] https://github.com/omacom/omarchy/pull/20846 — omacom/omarchy PR #20846: Report invalid OSD payloads instead of claiming success
[6] https://github.com/omacom/omarchy/pull/23560 — omacom/omarchy PR #23560: Let a failed bridge sign-in be retried instead of locking the button
[7] https://github.com/omacom/omarchy/pull/22268 — omacom/omarchy PR #22268: Pick Ollama's Vulkan build on an Apple Silicon Mac
[8] https://github.com/omacom/omarchy/pull/23635 — omacom/omarchy PR #23635: Update translations (merged 11:03 UTC Dec 18)
[9] https://github.com/omacom/omarchy/pull/23645 — omacom/omarchy PR #23645: Update translations (merged 12:49 UTC Dec 18)
[10] https://github.com/omacom/omarchy/pull/23428 — omacom/omarchy PR #23428: Add Omarchy Cloud (standalone headless cloud desktop profile)
[11] https://github.com/omacom/omarchy/issues/23444 — omacom/omarchy issue #23444: omarchy install phone fails on edge, omarchy-android-control not published
[12] https://github.com/omacom/omarchy/issues/23611 — omacom/omarchy issue #23611: omarchy update hangs at the sleep inhibitor without a TTY
[13] https://github.com/omacom/omarchy/issues/23619 — omacom/omarchy issue #23619: Pascal GPU replaced by RTX 3090 leaves legacy nvidia-580xx driver
[14] https://github.com/omacom/omarchy/issues/23606 — omacom/omarchy issue #23606: agy agent launcher named Antigravity like the desktop app
[15] https://github.com/omacom/omarchy-pkgs/pull/5655 — omacom/omarchy-pkgs PR #5655: omarchy-phone-server (1-1), on-phone half of omarchy phone
[16] https://github.com/omacom/omarchy/pull/23618 — omacom/omarchy PR #23618: Keep pkexec update sleep inhibition from hanging without a TTY
[17] https://github.com/omacom/omarchy/pull/23650 — omacom/omarchy PR #23650: Name the Antigravity agent launcher as a CLI
[18] https://github.com/omacom/omarchy/issues/23648 — omacom/omarchy issue #23648: linux-omarchy 7.3.8 hangs at early boot on Ryzen 5 2400GE
[19] https://github.com/omacom/omarchy-pkgs/pull/6066 — omacom/omarchy-pkgs PR #6066: Update Linux kernel release to v7.3.8-4 for EEVDF, BORE and MuQSS kernels
[20] https://github.com/omacom/omarchy-pkgs/issues/6092 — omacom/omarchy-pkgs issue #6092: Possible kernel regression, desktop freeze on linux-omarchy 7.3.8-4
[21] https://github.com/omacom/omarchy-pkgs/issues/6019 — omacom/omarchy-pkgs issue #6019: linux-t2 security update for CVE-2026-145930 (Dirty Wrap)
[22] https://github.com/omacom/omarchy/issues/23669 — omacom/omarchy issue #23669: omarchy-channel-set edge to stable SIGKILLs pacman mid-hooks
[23] https://github.com/omacom/omarchy/pulls?q=is%3Apr+is%3Amerged — omacom/omarchy merged pull requests list
[24] https://github.com/omacom/omarchy/commits/quattro — omacom/omarchy commits on the default branch
[25] https://github.com/omacom/omarchy/releases — omacom/omarchy releases (latest v4.6.1, Dec 10)
[27] https://github.com/omacom/omarchy-plugin-marketplace/commits — omacom/omarchy-plugin-marketplace commit history
[28] https://github.com/omacom/omarchy-plugin-marketplace/commit/812cc92a0b61918b280aad297e267b20199e87c9 — omacom/omarchy-plugin-marketplace commit: Delist 6 marketplace plugins
[29] https://raw.githubusercontent.com/omacom/omarchy-plugin-marketplace/main/site/catalog.json — Omarchy plugin marketplace catalog (site/catalog.json)
[30] https://pkgs.omarchy.org/stable/x86_64/omarchy.db — Omarchy stable package database (x86_64)
[31] https://pkgs.omarchy.org/edge/x86_64/omarchy.db — Omarchy edge package database (x86_64)
[33] https://omarchy.org/news — Omarchy news page
[34] https://omarchy.org/news/rss.xml — Omarchy news RSS feed
[35] https://omarchycentral.com/news/2026-in-review-omarchys-plugin-contests-and-the-people-who-kept-building — Omarchy Central: 2026 in review, Omarchy's plugin contests (Dec 19)
[36] https://omarchycentral.com/news/omarchys-tailscale-panel-can-now-bridge-a-second-tailnet — Omarchy Central: Omarchy's Tailscale panel can now bridge a second tailnet (Dec 18)
[37] https://omarchycentral.com/news/tahas-theme-marketplace-plugin-installs-omarchy-community-themes-from-the-bar — Omarchy Central: Taha's Theme Marketplace plugin (Dec 18)
[38] https://omarchycentral.com/news/dirty-wrap-kernel-bug-gives-local-users-root-and-omarchys-x86_64-kernel-predates-the-fix — Omarchy Central: Dirty Wrap kernel bug and Omarchy's x86_64 kernel (Dec 18)
[39] https://omarchyupstream.com/2026-12-18 — Omarchy Upstream daily briefing for December 18, 2026
[40] https://news.ycombinator.com/item?id=50962923 — Hacker News: Type 0.1+0.2-0.3 in Omarchy's calc and equals to 5.55111512312578e-17
[42] https://hypr.land/news — Hyprland news page
