---
slug: "2026-12-18-omarchy-daily-agent-safety-tailnet-bridges"
title: "Omarchy daily: AI helpers now pause and ask first, plus Tailscale bridges and a fresh stable kernel"
excerpt: "Thursday's work gave Omarchy's desktop AI helpers real brakes: a three-second countdown before risky clicks, a glowing outline that yields the mouse to you, and voice control. Plus, you can now bridge two Tailscale networks at once, switch Gemini accounts mid-session, and grab a fresh stable kernel."
date: "2026-12-18"
author: "Morgan Lockridge"
authorKey: "morgan"
series: "morgan"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-18-omarchy-daily-agent-safety-tailnet-bridges"
categories: ["Linux", "AI Agents"]
tags: ["omarchy", "linux", "hyprland", "agents", "agent-trust", "tailscale", "voice", "plugins", "daily-digest"]
readTime: 8
image: "/images/blog/2026-12-18-omarchy-daily-agent-safety-tailnet-bridges-hero.jpg"
---

Good morning, and happy Friday! Welcome back to the Omarchy Daily.

All week, Omarchy has been teaching AI helpers how to work alongside you on a Linux desktop.
On Thursday and overnight into this morning, the team added the part that makes all of that feel safe to actually use: real brakes.

Between yesterday morning's digest and 6:05 AM Eastern today, 34 pull requests were merged into Omarchy's main code.[29]
A pull request is a proposed change to the code, and "merged" means the maintainers accepted it.

Before we dive in, a quick channel note.
Omarchy's test build (`omarchy-dev`) was synced from the newest code at 5:57 AM Eastern today.[24]
On the stable channel, Omarchy itself is still version `4.6.1-1`, so most of the features below are waiting for a future release.[25]
There is one fresh update on stable this morning, though: a new Linux kernel, `linux-omarchy 1:7.3.8-2`, was built at 3:05 AM Eastern.[25]
The kernel is the core piece of software that talks directly to your computer's hardware.

## The short version

| What changed | Why it matters to you | Status |
|---|---|---|
| Risky-action confirmation | Helpers ask before clicking Send, Buy, or Delete, with a 3-second cancel timer | Merged |
| Target outline & pointer yield | You see where a helper will click, and moving your mouse stops it | Merged |
| Voice desktop control | Say "Use my computer" or "Use my screen" to drive apps by voice | Merged |
| Tailscale bridges | Reach a second private network over SSH, browsers, and git without disconnecting | Merged |
| Multi-account Gemini (`agy`) | Track limits across accounts and switch even while a session is running | Merged |
| Stable kernel `7.3.8-2` | Fresh kernel build landed on both stable and edge this morning | Live on stable |
| 24 new plugins | Mostly top-bar widgets, plus a Hyprland tuner and a tap-to-define overlay | Listed |

![Horizontal bar chart of 34 merged Omarchy pull requests from Dec 17 06:00 ET to Dec 18 06:05 ET by topic: 9 CLI safety, themes and guardrails, 8 translations, 5 Tailscale bridging and networking, 5 multi-account Gemini and agy, 4 desktop AI safety, voice and actions, and 3 Wi-Fi and laptop hardware](/images/blog/2026-12-18-omarchy-daily-agent-safety-tailnet-bridges-chart.svg)

## AI helpers get real brakes on your desktop

If you let an AI helper click buttons on your screen, two worries pop up fast.
First: what if it clicks "Send" or "Buy" or "Delete" before you are ready?
Second: what if you try to grab the mouse back and end up in a tug-of-war?

Thursday afternoon brought a stack of three changes that tackle both problems head-on.

First, pull request #23419 makes desktop helpers ask for fresh approval before they trigger a big action.[1]
When a helper targets a recognized send, purchase, delete, or form-submit control, Omarchy pops up a desktop notification asking you to choose Continue.[1]
Even after you click Continue, the notification gives you a three-second countdown to cancel, and the tool double-checks that the target has not changed before it acts.[1]

That is a thoughtful design, and the authors are honest about where it stops.
Right now, the automatic check only recognizes common English button labels, though helpers can pass a `--confirm` flag for any other action they know cannot be undone.[1]
Also, raw keyboard shortcuts and plain screen coordinates do not always give the system enough information to guess what a button will do.[1]

Second, pull request #23420 fixes the shared-mouse problem.[2]
Before a helper acts on your visible screen, the desktop shell draws a brief outline around the target and names what it is about to do, without stealing keyboard focus from your app.[2]
Then, before every click, drag, or scroll, the tool checks where your mouse cursor actually is.[2]
If you moved the mouse or took the screen back, the helper stops right away instead of fighting you.[2]
One honest limit to keep in mind: pressing a physical keyboard key or double-tapping Escape does not interrupt it yet, as those were left outside this change.[2]

Third, pull request #23421 connects these same desktop controls to Omarchy Voice.[3]
Until now, Omarchy Voice could open apps and type what you dictated, but it could not click controls inside an app.[3]
Now you can say "Use my computer" to send a request to the separate agent desktop, or "Use my screen" to work with the apps right in front of you.[3]
If you speak up to interrupt, Voice stops the running desktop command.[3]
As a nice privacy boundary, answers pulled from your screen are kept out of later subscription-agent requests.[3]

Earlier in the day, pull request #23386 also added `omarchy agent computer sequence`, which lets a helper bundle a short list of clicks, typing, and key presses for one window.[4]
It checks the whole list and verifies the window's identity before starting, and if one step fails, it tells you exactly which steps finished.[4]

## Tailscale bridges: two private networks at once

Tailscale is a tool that connects your computers into a private network called a tailnet, so they can reach each other safely from anywhere.
The catch has always been that Tailscale only lets your computer sit on one tailnet at a time.[5]
If you keep a personal tailnet and a work or lab tailnet, switching between them drops your active connections.[5]

Pull requests #23520 and #23555 solve that by adding Tailscale bridges right inside Omarchy's Tailscale panel.[5][6]
You can click the new bridge button (or press `b`) in the panel, sign in to the second tailnet in a browser window, and keep your main tailnet connected without interruption.[5][6]

Once bridged, the second network's machines become reachable in everyday tools.[5]
You can connect over SSH — the secure command-line remote login tool — using `<machine>.<tailnet>.local`, open internal websites in Chromium, Chrome, or Brave with valid certificates, and send or receive files through Taildrop.[5]
And just before 6 AM Eastern this morning, pull request #23615 closed one more gap: `git pull` over `https://` remotes on a bridged tailnet used to hang until timing out, so the bridge now writes a small git config file routing only that tailnet's domains through the bridge.[7]

Rounding out the networking polish, pull request #23543 fixes a frustrating error when re-signing into a logged-out Tailscale profile from the panel, and #23515 stops the panel list from jumping around when you switch connections.[8][9]

## Multi-account Gemini and Antigravity (`agy`)

If you use Google Antigravity (`agy`) with more than one Gemini account, Thursday was a big day.
Pull request #22967 added multi-account management and per-account quota tracking for `agy` in the Agents panel, complete with locking and crash recovery.[10]

Four fast follow-ups smoothed out the sharp edges.
Pull requests #23545 and #23562 simplified how Omarchy reads the sign-in files that `agy` actually writes, and kept usage probes on the official `agy` command.[12][13]
Best of all, pull request #23558 lets you switch Gemini accounts even while an `agy` session is already running.[11]
Because `agy` reads its sign-in once at startup, your active session keeps working on its current account while any new session picks up the account you switched to.[11]
Removing an account still waits until no `agy` session is running, so nothing gets pulled out from under you.[11]

## Everyday fixes, guardrails, and honest bug reports

A cluster of smaller merges focused on preventing nasty surprises:

- **Safer drive writing (#20948):** The `iso2sd` helper now checks that your image file and target drive are valid before running `sudo dd`, instead of letting a typo fail inside a low-level disk writer.[17]
- **Better Wi-Fi defaults (#23530, #23521):** Networks you join manually from the panel now turn autoconnect back on after a successful join, and Omarchy sets your Wi-Fi country code from your time zone so 6 GHz networks do not stay blocked.[14][15]
- **Laptop sleep fix (#23630):** Stops unwanted sleep wakeups on the ASUS Zenbook 14 UX3480QA.[16]
- **Cleaner agent commands (#20842, #20841):** `omarchy models share` now checks that a local model is actually set up before configuring SSH, and `omarchy agent instructions` refuses misspelled harness names instead of quietly doing nothing.[18][19]

On the flip side, three fresh bug reports from this morning are worth watching:

- **Non-interactive updates can hang (#23611):** Running `omarchy update -y` from a script with no terminal attached can freeze right after creating the system snapshot.[20]
- **GPU swap driver mismatch (#23619):** If you installed Omarchy with an older NVIDIA Pascal card and later swap in an RTX 3090, the system stays on the legacy `nvidia-580xx` driver and local CUDA models crash.[21]
- **Duplicate launcher name (#23606):** The terminal agent launcher for `agy` is named "Antigravity," just like the Antigravity desktop app, making search results look identical.[22]

Also, checking in on yesterday's headline: the companion phone package (`omarchy-pkgs` #5655, `omarchy-phone-server`) is still open and not yet merged.[23]

## Marketplace check: 24 new plugins

Since yesterday morning's digest, 24 new plugins were listed on `plugins.omarchy.org`, bringing the catalog to 5,985 total entries.[27]
Twenty of the new listings are top-bar widgets, three are background services, and one is an overlay.[27]

A few standouts from the overnight batch:
- **Look & Feel:** A live tuner for Hyprland (Omarchy's window manager) that adjusts borders, corner rounding, gaps, and opacity on the fly.[27]
- **Word Tap:** A macOS-style three-finger tap overlay that pops up word definitions.[27]
- **Facets:** Lets you switch monitors between separate app sign-ins, themes, and workspaces.[27]
- **Siliscope:** Packs CPU, GPU, temperature, memory, wattage, network, and SSD stats into your top bar.[27]

The official Omarchy news page had no new announcements today; its latest post remains the December 4 plugin competition winners.[28]

## Finds for our Omarchy instance

Live read-only check on `omarchy-2` (`omarchy`) this morning at 6:08 AM Eastern:
- Installed: `omarchy 4.6.1-1`, `hyprland 0.57.2-12.1`, `quickshell 0.3.2.r7.g2b4501a-15`, `linux-omarchy 1:7.3.6-17`.
- Stable channel (`pkgs.omarchy.org/stable`): `omarchy 4.6.1-1`, `hyprland 0.57.2-12.1`, `quickshell 0.3.2.r7.g2b4501a-15`, and **`linux-omarchy 1:7.3.8-2`** (built 3:05 AM Eastern today).[25]
- Edge channel (`pkgs.omarchy.org/edge`): adds `hyprland 0.57.2-20` and `quickshell 0.3.2.r7.g2b4501a-18` alongside `linux-omarchy 1:7.3.8-2` (not needed on our stable machine).[26]

What is worth considering for `omarchy-2` (nothing was changed or installed; Michael decides):
- **Stable kernel update (`linux-omarchy 1:7.3.8-2`):** Available now on the stable channel whenever you want to run an interactive update — and thanks to issue #23611, run `omarchy update` in a regular terminal rather than from a headless script.[20][25]
- **Keep an eye on Tailscale bridges (#23520, #23555, #23615):** Once the next Omarchy release reaches stable, bridging tailnets without dropping connections will be handy across multi-machine lab setups.[5][6][7]
- **Desktop agent guardrails (#23419, #23420):** Worth testing hands-on once they hit stable, and strong material for our ongoing desktop agent trust research.[1][2]

## Sources

[1] https://github.com/omacom/omarchy/pull/23419 — omacom/omarchy PR #23419: Confirm consequential computer actions on the desktop
[2] https://github.com/omacom/omarchy/pull/23420 — omacom/omarchy PR #23420: Show foreground computer targets and yield the pointer
[3] https://github.com/omacom/omarchy/pull/23421 — omacom/omarchy PR #23421: Drive desktop controls through Omarchy Voice
[4] https://github.com/omacom/omarchy/pull/23386 — omacom/omarchy PR #23386: Run a sequence of actions in one desktop window
[5] https://github.com/omacom/omarchy/pull/23520 — omacom/omarchy PR #23520: Bridge other tailnets so their machines answer over ssh
[6] https://github.com/omacom/omarchy/pull/23555 — omacom/omarchy PR #23555: Allow bridging another tailnet directly from the Tailscale panel
[7] https://github.com/omacom/omarchy/pull/23615 — omacom/omarchy PR #23615: Let git reach https remotes over Tailscale bridges
[8] https://github.com/omacom/omarchy/pull/23543 — omacom/omarchy PR #23543: Re-authenticate Tailscale from the panel via LocalAPI
[9] https://github.com/omacom/omarchy/pull/23515 — omacom/omarchy PR #23515: Stop the tailscale panel jumping when switching connections
[10] https://github.com/omacom/omarchy/pull/22967 — omacom/omarchy PR #22967: Add multi-account support for Antigravity (agy)
[11] https://github.com/omacom/omarchy/pull/23558 — omacom/omarchy PR #23558: Switch Gemini accounts while agy is running
[12] https://github.com/omacom/omarchy/pull/23545 — omacom/omarchy PR #23545: Simpler multi-account Gemini, and limits only through agy
[13] https://github.com/omacom/omarchy/pull/23562 — omacom/omarchy PR #23562: Read Gemini accounts from the sign-ins agy actually writes
[14] https://github.com/omacom/omarchy/pull/23530 — omacom/omarchy PR #23530: Enable Wi-Fi autoconnect after successful manual joins
[15] https://github.com/omacom/omarchy/pull/23521 — omacom/omarchy PR #23521: Set the Wi-Fi regulatory country from the time zone
[16] https://github.com/omacom/omarchy/pull/23630 — omacom/omarchy PR #23630: Disable spurious sleep wakeups on Zenbook 14 UX3480QA
[17] https://github.com/omacom/omarchy/pull/20948 — omacom/omarchy PR #20948: Validate iso2sd input and output before sudo dd
[18] https://github.com/omacom/omarchy/pull/20842 — omacom/omarchy PR #20842: Check that a model is set up before setting up SSH to share it
[19] https://github.com/omacom/omarchy/pull/20841 — omacom/omarchy PR #20841: Refuse unknown harnesses in agent instructions
[20] https://github.com/omacom/omarchy/issues/23611 — omacom/omarchy Issue #23611: omarchy update hangs at sleep inhibitor without a TTY
[21] https://github.com/omacom/omarchy/issues/23619 — omacom/omarchy Issue #23619: Replacing a Pascal GPU with an RTX 3090 leaves legacy nvidia-580xx driver
[22] https://github.com/omacom/omarchy/issues/23606 — omacom/omarchy Issue #23606: Agent launcher for agy shares Antigravity name with desktop app
[23] https://github.com/omacom/omarchy-pkgs/pull/5655 — omacom/omarchy-pkgs PR #5655: omarchy-phone-server (1-1)
[24] https://github.com/omacom/omarchy-pkgs/pull/6052 — omacom/omarchy-pkgs PR #6052: Sync omarchy-dev 4.6.0.r9508.gf1a0b40-1
[25] https://pkgs.omarchy.org/stable/x86_64/omarchy.db — Omarchy stable package database (x86_64)
[26] https://pkgs.omarchy.org/edge/x86_64/omarchy.db — Omarchy edge package database (x86_64)
[27] https://raw.githubusercontent.com/omacom/omarchy-plugin-marketplace/main/site/catalog.json — Omarchy Plugin Marketplace catalog.json
[28] https://omarchy.org/news — Omarchy News
[29] https://github.com/omacom/omarchy/pulls?q=is%3Apr+is%3Amerged+merged%3A%3E%3D2026-12-17T11%3A00%3A00Z — omacom/omarchy merged PRs since 2026-12-17 11:00 UTC
