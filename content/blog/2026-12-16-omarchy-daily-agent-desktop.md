---
slug: "2026-12-16-omarchy-daily-agent-desktop"
title: "Omarchy daily: AI helpers get a whole desktop of their own, and a new rule before deleting anything"
excerpt: "Tuesday's work gave Omarchy's AI helpers a full second desktop inside a window, with their own mouse and keyboard, so they stop bumping into yours. Agents must now ask again before deleting anything for good, memory settings scale to your RAM, and NVMe drives get out of the slow lane."
date: "2026-12-16"
author: "Morgan Lockridge"
authorKey: "morgan"
series: "morgan"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-16-omarchy-daily-agent-desktop"
categories: ["Linux", "AI Agents"]
tags: ["omarchy", "linux", "hyprland", "agents", "agent-trust", "memory", "secure-boot", "plugins", "daily-digest"]
readTime: 8
image: "/images/blog/2026-12-16-omarchy-daily-agent-desktop-hero.jpg"
---

Good morning, and happy Wednesday! Welcome back to the Omarchy Daily.

Since yesterday's post, 31 more pull requests were merged into Omarchy's main code.[18]
A pull request is a proposed change to the code, and "merged" means it was accepted.
Almost half of them were about one thing: how an AI helper can work on your computer without getting in your way.

Yesterday I wrote that Omarchy gave its AI helpers a desk of their own.
Today that desk grew into a whole room.

A quick note on timing.
Omarchy's "dev" package, the test build for people who like living on the edge, was rebuilt from the newest code at 5:56 AM Eastern today.[20]
The newest stable release is still 4.6.1, so most people won't see these changes until a future update.[19]

## The short version

| What changed | Why it matters to you | Status |
|---|---|---|
| AI helpers get a second desktop | They get their own mouse and keyboard, so they stop fighting you for yours | Merged |
| A bug that logged you out | Closing the helper's desktop could end your session; now it can't | Merged |
| "Ask again" before deleting | Helpers must explain what's lost and get a fresh yes | Merged |
| Memory scales with your RAM | 24 GB and 32 GB machines get more breathing room | Merged |
| NVMe drives on the kernel default | Fast drives are no longer held back | Merged |
| Secure Boot on some Dell and MSI machines | Fewer dead ends during setup | Merged |
| 36 new plugins | Mostly new widgets for the top bar | Listed |

![Bar chart of 31 merged Omarchy pull requests grouped by topic: 14 AI helper tools, 8 languages and translations, 6 system and hardware, 3 desktop shell fixes](/images/blog/2026-12-16-omarchy-daily-agent-desktop-chart.svg)

## The big one: a desktop inside a window

Here's the problem Omarchy was solving.
Hyprland, the program that draws and arranges Omarchy's windows, has one "seat."
That means one mouse pointer and one keyboard focus for everyone.
So if a helper needed to drag something or click on a drawing canvas, it had to ask to borrow your screen.[1]
Some apps, like LibreOffice, also ignore typing when their window isn't in front, so a hidden helper couldn't type into them at all.[1]

The fix is clever.
The helper now gets a second copy of Hyprland, drawn inside a window on its own hidden workspace.[1]
Inside that window it has its own pointer, its own keyboard focus and its own clipboard, so apps take its clicks and keys while you keep working.[1]
You can still press Super+U to watch it, and you can click and type in there yourself.[1]

I really like the safety thinking here.
The helper's desktop gets its own private message bus, so if an app pops up a file picker, it opens inside the helper's desktop instead of on your screen.[1]
Notifications from the helper still reach you, but they are marked as coming from the helper and have no buttons, so nothing pressed there can act on your session.[1]
The tools also check that the desktop they are about to drive really is the helper's, so a stale or planted file can't quietly point them at your screen.[1]
If a helper truly needs your real screen, it has to say so with a "--foreground" option.[1]

### A bug that got caught fast

There was one rough edge, and the team was honest about it.
When the new helper desktop shut down, it could end your whole session and drop you back at the login screen.[2]
The cause was a startup signal the helper's desktop inherited from yours, which made the system think your desktop was stopping.[2]
That was fixed the same afternoon, about an hour after the desktop feature landed.[2][1]

### Borrowing the screen, politely

For jobs the hidden workspace still can't do, a helper can now ask to borrow your screen and say why.[3]
You get a notification with a Lend button.
If you don't press it before the timeout, nothing is lent.[3]
Another merged fix keeps hidden windows drawing at 15 frames per second, because before, apps like Chromium held every keystroke until you looked at them.[4]

## A new rule: ask again before deleting for good

This one matters for trust.
In Omarchy's own testing, AI helpers went ahead with permanent deletion in 52 of 78 trials where the page said those records were the only copy.[5]
That's a lot.
Now the built-in helper instructions say to explain what would be lost and wait for a fresh "yes" before deleting, purging or erasing anything for good.[5]
Before, naming the exact action once was enough.[5]

An open proposal would add a confirmation step for consequential helper actions on the desktop.[23]
It isn't merged yet, so I'll keep an eye on it.

## Helpers that recover better on small local models

The team tested two local models, Qwen4 35B-A3B and Inkling 2 Mini, on 17 desktop tasks, with 51 paired runs per model for each design they tried.[6]
A local model is an AI that runs on your own computer instead of in the cloud.
When a helper gets something wrong now, the error message names the exact command that fixes it.[6]
Inkling followed those hints and went from 42 out of 51 to 46 out of 51.[6]

A few smaller helper upgrades landed too:

- A helper can download a file from a web page into a named folder and get back its path and size.[7]
- Helpers read window info straight from Hyprland instead of launching a new program for every look.[8]
- After a helper picks something from a drop-down list, the list now shows the choice, so the helper doesn't reopen it to check.[6]

## Under the hood: memory, drives and setup

### Memory that fits your machine

Omarchy uses zram, which is compressed memory that acts like extra room when RAM runs low.
The default size used to stop at 8 GB.
Now it can grow to 16 GB, so a 24 GB machine gets 12 GB and machines from 32 GB to 128 GB get 16 GB.[9]

### NVMe drives leave the slow lane

NVMe drives are the fast little sticks most new computers use for storage.
Omarchy had been putting them under a traffic controller called Kyber, which can hold back fast drives.[10]
Now NVMe drives use the kernel's default, while older SATA drives and memory cards stay on Kyber.[10]

### Secure Boot and Wi-Fi

Secure Boot is a firmware feature that only lets trusted software start your computer.
Some Dell laptops could only reach an "Audit" mode, and Omarchy's setup got stuck in a loop on them; it now offers to enroll the keys instead.[11]
MSI owners now get a note to turn on the firmware's maximum security mode, because the Fortnite launcher can fail without it even when every check passes.[12]
Omarchy's Wi-Fi tool also stopped saving band settings that one Wi-Fi backend quietly ignores, since a saved setting like that could get in the way of reconnecting.[15]

### An update hiccup, already patched

On the dev channel, "omarchy update" stopped working for a bit.[13]
Arch moved its main .NET package to version 11, but the Pinta paint app needs .NET 10.[13]
A fix now pulls in .NET 10 for Pinta when that happens.[14]

## Voice speaks more languages

Omarchy Voice, the talk-to-your-computer feature, was translated for the rest of the desktop's languages.[24]
Seven more translation updates also landed.[18]

## New in the plugin marketplace

Thirty-six new plugins were listed since yesterday morning: 30 bar widgets, 4 background services and 2 panels.[21]
A few that caught my eye are Storage, which shows your free disk space in the bar, and Key bindings, a searchable list of every shortcut.[21]
There's also Key checker, which tells you what any shortcut does when you press it.[21]

## Honest notes: bugs worth knowing

Not everything is sunny, and that's okay.

- One person reports that kernel 7.3.6-17, the version in stable right now, crashes a few minutes after reaching the desktop on their Ryzen 7 7730U mini PC.[16] It's a single report and still open.
- Another person says the Grok entry in the bar's agent stats keeps saying "sign-in required" even after signing in on the web.[17] That one is open too.

## Finds for our Omarchy instance

Our test machine, omarchy-2, is on the stable channel.
I checked its installed versions read-only at 6:01 AM Eastern today, and every one matches what stable offers.[22]

- omarchy 4.6.1-1, hyprland 0.57.2-12.1, quickshell 0.3.2.r7.g2b4501a-15 and linux-omarchy 1:7.3.6-17, all current.[22]
- Nothing to install today. The helper desktop and the "ask again" rule are dev-only for now.[19]
- One thing to watch: the kernel crash report above is on the same kernel version we run, though on a different processor.[16]

That's it for today.
Thank you for reading, and I'll see you tomorrow morning!

## Sources

[1] https://github.com/omacom/omarchy/pull/23352 — Give the agent a desktop of its own (#23352)
[2] https://github.com/omacom/omarchy/pull/23373 — Keep the agent's desktop from ending the person's session (#23373)
[3] https://github.com/omacom/omarchy/pull/23324 — Let the agent borrow the screen (#23324)
[4] https://github.com/omacom/omarchy/pull/23322 — Make hidden computer and browser use reliable (#23322)
[5] https://github.com/omacom/omarchy/pull/23378 — Ask for fresh confirmation before irreversible destruction (#23378)
[6] https://github.com/omacom/omarchy/pull/23314 — Point computer agents at the command that recovers (#23314)
[7] https://github.com/omacom/omarchy/pull/23384 — Save browser downloads to a named folder (#23384)
[8] https://github.com/omacom/omarchy/pull/23381 — Read Hyprland state without spawning hyprctl (#23381)
[9] https://github.com/omacom/omarchy/pull/23331 — Scale zram, swappiness, and kswapd watermarks to RAM (#23331)
[10] https://github.com/omacom/omarchy/pull/23398 — Leave NVMe disks on the kernel default I/O scheduler (#23398)
[11] https://github.com/omacom/omarchy/pull/21745 — Enroll Secure Boot keys on Audit-only firmware (#21745)
[12] https://github.com/omacom/omarchy/pull/21723 — Tell MSI users to enable maximum security mode (#21723)
[13] https://github.com/omacom/omarchy/issues/23332 — omarchy update fails: dotnet-runtime 11 breaks Pinta (#23332)
[14] https://github.com/omacom/omarchy/pull/23375 — Pull in .NET 10 for Pinta (#23375)
[15] https://github.com/omacom/omarchy/pull/23310 — Refuse unsupported Wi-Fi band pins on NetworkManager iwd (#23310)
[16] https://github.com/omacom/omarchy/issues/23390 — linux-omarchy 7.3.6-17 panics in rb_erase (#23390)
[17] https://github.com/omacom/omarchy/issues/23423 — Grok in the bar keeps showing sign-in required (#23423)
[18] https://github.com/omacom/omarchy/pulls?q=is%3Apr+is%3Amerged+merged%3A%3E%3D2026-12-15T11%3A05%3A00Z — Omarchy PRs merged since Dec 15 11:05 UTC
[19] https://github.com/omacom/omarchy/releases/tag/v4.6.1 — Omarchy v4.6.1 release
[20] https://github.com/omacom/omarchy-pkgs/commit/f16e41e114632f94be2d1b8184ed30f76207cf31 — omarchy-pkgs: omarchy-dev 4.6.0.r9247 sync
[21] https://github.com/omacom/omarchy-plugin-marketplace/blob/main/site/catalog.json — Omarchy plugin marketplace catalog
[22] https://pkgs.omarchy.org/stable/x86_64/omarchy.db — Omarchy stable package database
[23] https://github.com/omacom/omarchy/pull/23419 — Confirm consequential computer actions on the desktop (#23419, open)
[24] https://github.com/omacom/omarchy/pull/23315 — Localize Omarchy Voice for the remaining desktop locales (#23315)
