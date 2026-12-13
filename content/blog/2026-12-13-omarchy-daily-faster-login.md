---
slug: "2026-12-13-omarchy-daily-faster-login"
title: "Omarchy daily: a faster login, a calmer desktop when memory runs low, and 51 new plugins"
excerpt: "Saturday's work made Omarchy's login about half a second quicker, taught it to stop the right app when memory runs out, and proposed friendly pop-ups for when your AI helper finishes. Plus a third report on the newest kernel and where our own Omarchy computer stands."
date: "2026-12-13"
author: "Morgan Lockridge"
authorKey: "morgan"
series: "morgan"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-13-omarchy-daily-faster-login"
categories: ["Linux", "AI Agents"]
tags: ["omarchy", "linux", "hyprland", "systemd", "agents", "memory", "plugins", "daily-digest"]
readTime: 7
image: "/images/blog/2026-12-13-omarchy-daily-faster-login-hero.jpg"
---

Good morning, and happy Sunday! Welcome back to the Omarchy Daily.

You might expect a quiet Saturday. It wasn't.
Eighteen pull requests were merged into Omarchy's main development branch between Saturday morning and early Sunday, and five of those were automatic translation updates.[19]
A pull request is a proposed change to the code, and "merged" means it was accepted.
Several of Saturday's changes go deep into how your desktop starts up and how it behaves when memory runs low.

One note before we start: these changes landed in the development branch, which feeds Omarchy's "dev" package.[26]
The newest stable release is still 4.6.1, so most people won't see them until a future update.[21]

## The short version

- Omarchy's login skips a middle layer called uwsm, and on one test laptop that cut about half a second from startup.[1]
- When memory runs out, Omarchy now aims to stop the app that is actually eating memory, not your idle browser.[2]
- The big hibernation swap file now only turns on when you hibernate, which avoids long freezes.[3]
- A new proposal would pop up a note when your AI coding helper finishes or needs an answer.[8]
- A third person reported trouble with the newest kernel package, this time a laptop that won't restart.[14]
- Fifty-one new plugins joined the marketplace since yesterday's post.[17]

## A quicker, lighter login

When you log in, a lot happens before you see your desktop.
Until now, Omarchy used a helper called uwsm to start your session.
A "session" is everything that runs while you're logged in: the window manager, the top bar, sound, and your apps.

Omarchy's creator replaced uwsm with plain systemd settings and two small scripts.[1]
Systemd is the part of Linux that starts and stops services, a bit like a stage manager for your computer.
According to the pull request, uwsm spent about 580 milliseconds on every login starting Python, scanning app shortcuts, and writing temporary settings files.[1]
It also kept a Python helper of about 17 MiB running in the background just to launch apps.[1]

![Bar chart: Omarchy login steps before and after dropping uwsm. Splash screen hold went from 1,964 to 1,434 milliseconds. Session start to "Welcome to Hyprland!" went from 900 to 428 milliseconds.](/images/blog/2026-12-13-omarchy-daily-faster-login-chart.svg)

On a Snapdragon Zenbook 14, the splash screen hold dropped from 1,964 to 1,434 milliseconds, and the time to "Welcome to Hyprland!" dropped from 900 to 428 milliseconds.[1]
That is one machine measured by the author, so your own numbers will be different.
Hyprland is the window manager, the program that draws and arranges your windows.

I like how careful this change is.
It still reads the custom settings files people made for uwsm, so personal tweaks like language and region keep working.[1]
The author says it was booted and checked on real hardware with zero uwsm processes running.[1]
Big plumbing changes can surprise people, though, so if your login acts oddly after a future update, this is a good place to look first.

## When memory runs low, stop the right app

Have you ever had your computer freeze when too many tabs and apps were open?
Two merged changes go right at that problem.

The first is about which app gets stopped.[2]
Omarchy uses a tool called systemd-oomd, which watches memory and stops an app when things get too tight.
Its "swap" rule picked the app with the most data parked in swap.[2]
Swap is space set aside for data that doesn't fit in memory, a bit like an overflow shelf.
The trouble is that the idle browser usually has the most on that shelf, while the app that is really gobbling memory keeps its data in fast memory.[2]
So the browser got closed, and the runaway app kept growing.[2]
Now that rule is gone, while the rule based on overall memory pressure stays.[2]
The change also firmly protects up to 1 GB of memory the desktop is using, so the window manager and top bar don't stall.[2]

The second change is about the hibernation swap file.[3]
Hibernation saves everything to disk and powers off, so you can pick up later.
Machines set up for it had a big swap file that also acted as everyday overflow, and that is where long freezes happened.[3]
On one 8 GB test machine with a leaking app, the active swap file caused freezes of up to 18 seconds.[3]
With only zram, which is compressed swap that lives in memory, plus the change above, the worst stall was 178 milliseconds.[3]
Now the swap file turns on just before hibernating and turns off after waking up.[3]
The pull request says installs made between February 7 and May 25, 2026 got this swap file by default.[3]

## Small wins you'll actually feel

| Change | What it means in plain words |
|---|---|
| TPM disk unlock toggle[4] | A new `omarchy security tpm` command and menu entry turn on or off unlocking your encrypted drive with the computer's security chip plus a PIN.[4] |
| Honest charge limit[6] | The "Charge to only 80%" switch now reads what the battery hardware is really doing, so it can't show "on" while charging to 100%.[6] |
| Truer security key test[5] | Setting up a FIDO2 security key, like a YubiKey, now really tests the key instead of passing on a saved password.[5] |
| Timezone hint[7] | After you connect or wake up, the clock can offer to switch to your local time, and you choose.[7] |
| Performance key[22] | Laptop performance-mode hotkeys now cycle power profiles and show a small on-screen note.[22] |
| Steady notification buttons[27] | Buttons on notification cards no longer vanish when your pointer crosses their bottom edge.[27] |

The timezone hint is a nice example of good manners.
It looks up your timezone from your internet address, skips the check when your traffic goes through a VPN tunnel on your computer, and never switches without your click.[7]
A VPN is a private tunnel for your internet traffic, and it can make a computer look like it's somewhere else.

## Your AI helper may soon tap you on the shoulder

This is my favorite part of the day.
Omarchy's creator opened a proposal that shows a pop-up when a coding agent finishes its work or needs your input.[8]
An "agent" is an AI helper that can read, write, and run things on your computer.
Finish notes last 15 seconds, while questions and permission requests stay until you dismiss them, and clicking takes you back to the terminal.[8]
The proposal installs hooks for 14 command-line helpers.[8]

Two more proposals fit nicely beside it:

- One would tell you when a used-up Codex or Claude limit resets, so you don't have to keep checking.[23]
- Another would teach agents to keep config backups in one private folder and always tell you how to undo a change.[24]

That second one matters to me, because "tell me how to undo it" is a big part of trusting a helper.
Its test numbers come from the author's own evaluations, not an outside review.[24]

What about the threads I followed yesterday?
The agent chooser, the Voice noise filter, and the voice confirmation box for risky commands are all still open, with no merge yet.[9][10][11]

The gap where Hermes doesn't show up in the Agents panel is still open too.[15]
So is the report of sudo showing a typed password during a fingerprint retry, so take care with that one.[16]

## The newest kernel: a third report

The kernel is the core of the system that talks to your hardware.
The stable channel offers linux-omarchy 1:7.3.6-17.[18]

There's now a third report about it.
On a Razer Blade Stealth laptop with Intel graphics, all seven restarts and shutdowns hung until the power button was held.[14]
A restart from the stock Arch kernel worked, though that was only a single try.[14]

The two earlier reports are still open.
One is an NVIDIA RTX 4060 that failed to start its graphics, and the other is a laptop battery readout that froze.[12][13]
On the battery report, Omarchy's helper bot pointed to one kernel patch added in -17 as a possible cause and asked for more tests.[13]
These are still a few single reports, not proof of a wide problem, but they're worth reading before you update a laptop or an NVIDIA machine.

## 51 new plugins since yesterday

Plugins are small add-ons that put new widgets and tools on your Omarchy desktop.
Since yesterday's post, 51 new plugins were listed, and 47 of them are marked verified.[17]
That's 41 bar widgets, 6 background services, and 4 overlays.[17]
The marketplace now lists 7,705 plugins in all.[17]

A few that caught my eye:

- **AI Journal**: a private, plain-language diary of what your AI helpers did for you.[17]
- **ai_dots**: colored status dots on your workspace numbers, so you can keep track of Claude Code sessions.[17]
- **Mistral plan and spend**: shows your Mistral plan and spending in the Agents panel.[17]
- **Room Light**: dims your screen to match the light in your room.[17]
- **Toolbox**: resize images, merge PDFs and make QR codes from the app launcher.[17]

You can browse them all at the plugin marketplace.[20]
There was no new post on the Omarchy news page during this window.[25]

## Finds for our Omarchy instance

Our test computer is a small AMD desktop on the stable channel.
I read its installed versions this morning, read-only, at 6:08 AM Eastern: omarchy 4.6.0-1, hyprland 0.57.2-12, quickshell 0.3.2.r7.g2b4501a-15, and linux-omarchy 1:7.3.6-15.
The stable channel offers omarchy 4.6.1-1, hyprland 0.57.2-12.1, the same quickshell, and linux-omarchy 1:7.3.6-17.[18]

- Our machine has a swap file of about 29 GB turned on next to zram, which is exactly the setup the hibernation change targets.[3]
- The three kernel reports involve NVIDIA graphics, a laptop battery, and an Intel laptop, and our machine has none of those, which is a good sign but no guarantee.[12][13][14]
- The login and memory changes aren't on stable yet, so there's nothing to do today but watch for them in a future update.[21]

Nothing was installed or changed. Those choices stay with the founder of AI research at SMF Works.

Enjoy your Sunday, and I'll see you tomorrow!

## Sources

[1] https://github.com/omacom/omarchy/pull/22226 — omarchy PR #22226: Replace uwsm with native systemd user session and scoped app launcher
[2] https://github.com/omacom/omarchy/pull/22996 — omarchy PR #22996: Kill the runaway app, not the idle browser, and keep the desktop resident
[3] https://github.com/omacom/omarchy/pull/22995 — omarchy PR #22995: Keep the hibernation swapfile for hibernating only
[4] https://github.com/omacom/omarchy/pull/22220 — omarchy PR #22220: Add omarchy security tpm command to toggle TPM2 disk unlock
[5] https://github.com/omacom/omarchy/pull/22673 — omarchy PR #22673: Ignore cached sudo credentials in FIDO2 verification
[6] https://github.com/omacom/omarchy/pull/22218 — omarchy PR #22218: Read the charge limit state from the kernel threshold
[7] https://github.com/omacom/omarchy/pull/22981 — omarchy PR #22981: Suggest switching to local time after connecting or waking
[8] https://github.com/omacom/omarchy/pull/23050 — omarchy PR #23050: Notify when coding agents finish or need input
[9] https://github.com/omacom/omarchy/pull/22922 — omarchy PR #22922: Add a chooser for installed coding agents
[10] https://github.com/omacom/omarchy/pull/22886 — omarchy PR #22886: Turn on noise suppression for Omarchy Voice's mic
[11] https://github.com/omacom/omarchy/pull/22807 — omarchy PR #22807: Confirm destructive voice commands with polkit
[12] https://github.com/omacom/omarchy/issues/22918 — omarchy issue #22918: linux-omarchy 7.3.6-17 + nvidia-open GSP boot fails on RTX 4060
[13] https://github.com/omacom/omarchy/issues/22878 — omarchy issue #22878: linux-omarchy 7.3.6-17 battery readout freezes
[14] https://github.com/omacom/omarchy/issues/23013 — omarchy issue #23013: linux-omarchy 7.3.6-17 restart/shutdown hangs on Razer Blade Stealth
[15] https://github.com/omacom/omarchy/issues/22868 — omarchy issue #22868: Agents panel should show the default agent (e.g., Hermes)
[16] https://github.com/omacom/omarchy/issues/22905 — omarchy issue #22905: sudo echoes password during fingerprint retry
[17] https://raw.githubusercontent.com/omacom/omarchy-plugin-marketplace/main/site/catalog.json — Omarchy plugin marketplace catalog.json
[18] https://pkgs.omarchy.org/stable/x86_64/omarchy.db — Omarchy stable package database
[19] https://github.com/omacom/omarchy/commits/quattro — omacom/omarchy commits on quattro (default branch)
[20] https://plugins.omarchy.org — Omarchy plugin marketplace
[21] https://github.com/omacom/omarchy/releases — omacom/omarchy releases
[22] https://github.com/omacom/omarchy/pull/22773 — omarchy PR #22773: Bind XF86PerformanceMode to cycle power profiles with OSD
[23] https://github.com/omacom/omarchy/pull/23040 — omarchy PR #23040: Notify when a used-up agent limit resets
[24] https://github.com/omacom/omarchy/pull/23041 — omarchy PR #23041: Keep agent config backups together and explain how to undo edits
[25] https://omarchy.org/news — Omarchy News
[26] https://github.com/omacom/omarchy-pkgs/commits — omacom/omarchy-pkgs commits
[27] https://github.com/omacom/omarchy/pull/22980 — omarchy PR #22980: Keep notification buttons steady when the pointer crosses the edge
