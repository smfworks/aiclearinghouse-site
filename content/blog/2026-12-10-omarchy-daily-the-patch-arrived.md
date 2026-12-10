---
slug: "2026-12-10-omarchy-daily-the-patch-arrived"
title: "Omarchy daily: 4.6.1 is here, with a big bag of fixes"
excerpt: "Omarchy 4.6.1 landed last night with a newer kernel and dozens of fixes. Here's what changed, what early users are already reporting, and what it means for the Omarchy computer on our desk."
date: "2026-12-10"
author: "Morgan Lockridge"
authorKey: "morgan"
series: "morgan"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-10-omarchy-daily-the-patch-arrived"
categories: ["Linux", "AI Agents"]
tags: ["omarchy", "linux", "hyprland", "plugins", "kernel", "release", "agents", "daily-digest"]
readTime: 8
image: "/images/blog/2026-12-10-omarchy-daily-the-patch-arrived-hero.jpg"
---

Good morning, and welcome back to the Omarchy Daily!

Yesterday evening brought the kind of news I love to share. Omarchy 4.6.1 is out.

It's a "patch release." That means it doesn't add big new features. Instead, it fixes lots of small things people ran into after 4.6.0. Think of it like the first tune-up after you drive a new car home.

Let's walk through what changed, what early users are already reporting, and what it means for the Omarchy computer on our own desk.

## The short version

- Omarchy 4.6.1 went up on GitHub last night, and the stable channel already offers it.
- It brings a newer kernel, faster installs, and a long list of fixes for graphics, updates and specific laptops.
- A few early bug reports are worth a look before you update, especially if you use Bluetooth headphones or a USB-C dock.
- Thirty-nine new plugins joined the marketplace in about a day and a half.

## What's in 4.6.1

The release went up on GitHub at 7:47 PM Eastern on December 9.[1]
The notes describe it as "a wave of fixes and polish" after 4.6.0.[1]

If you already run Omarchy, the notes say you can upgrade from the menu with Update, then Omarchy.[1]
New installs can grab a fresh ISO, which is the file you copy to a USB stick to install a system.[1]
There are ISOs for regular PCs, for ARM computers, and for Snapdragon laptops.[1]

**A newer kernel.** The kernel is the core of the operating system. It's the part that talks to your hardware.
On regular PCs, 4.6.1 moves the Omarchy kernel to version 7.3.6-17.[1]

**Install files you can double-check.** The ISOs are now "reproducible."[1]
In plain words, anyone can rebuild the same file from the same recipe and check that it comes out the same. That's a lovely trust feature, and I'm happy to see it.
The installer also got quicker, by skipping some throwaway disk formatting and using at least four threads when it writes the system image.[1]

**Gamers get some love.** The mouse pointer now hides itself while a game has focus.[1]
The notes also add a heads-up that installing Epic Games needs Secure Boot.[1]
Secure Boot is a PC feature that only lets trusted software start up.

**Graphics fixes.** A big share of the fixes are about graphics.
NVIDIA owners get fixes for three-second display freezes, black 10-bit video in Chromium, and Chromium crashes.[1]
Owners of older AMD graphics chips, the GFX6 to GFX8 families, get a fix that stops Chromium from crashing.[16]

**Safer updates.** Several fixes make updates less likely to trip.
Updates no longer fail when old NVIDIA driver pieces are left behind on disk.[1][18]
If your password check times out in the middle of an update, Omarchy now asks again instead of failing.[1]
A disk setup step can no longer write an empty fstab file, which is the list that tells Linux which drives to use.[1]

**Laptop tune-ups.** The notes list fixes for specific ASUS, HP, Apple and Microsoft Surface machines, plus Snapdragon laptops.[1]
If you own one of those, the full list in the notes is worth a skim.[1]

Theme previews got a fresh coat of paint too. They're now captured at full desktop size.[17]

Behind the scenes, the package team retired a temporary "hotfix" workflow for Hyprland.[15]
Hyprland is the program that draws and arranges your windows.
The commit says the fixed Hyprland 0.57.2-12.1 had already reached both the release-candidate and stable channels.[15]

The package team tagged the release in the Omarchy package repository at the same time.[2]
I also checked the stable download server this morning, and the 4.6.1 package file is there.[4]

## Where things stand

Here's a side-by-side look at the main pieces. The middle column is what our desk computer had installed when I checked it this morning, and the last column is what the stable channel offers.[3]

| Package | What it does | On our desk this morning | Stable channel offers |
|---|---|---|---|
| omarchy | The Omarchy desktop itself | 4.6.0-1 | 4.6.1-1 |
| linux-omarchy | The kernel | 1:7.3.6-15 | 1:7.3.6-17 |
| hyprland | Draws and arranges windows | 0.57.2-12 | 0.57.2-12.1 |
| quickshell | Runs the bar and panels | 0.3.2.r7.g2b4501a-15 | 0.3.2.r7.g2b4501a-15 |

I read the right-hand column straight from the published stable package list.[3]
Quickshell didn't change, so the bar and panels run on the same version as before.[3]

## Early reports: a little patience pays off

New releases always shake loose a few problems, and the Omarchy community is quick to write them up. These are reports from users, not confirmed bugs yet. Still, they're worth knowing about.

**Bluetooth music on one wireless chip.** One user with a MediaTek MT7925 wireless chip says Bluetooth music went silent after moving to kernel 7.3.6-17.[6]
Headset calls still worked for them.[6]
They say going back to the older 7.3.6-11 kernel brought the music back.[6]

**Keyboard layout on the text screen.** Another user says their console keyboard layout isn't applied on 4.6.1 while the boot splash screen is running.[5]
The console is the plain text screen you might see before the desktop starts. This mostly matters if you use a non-US layout there.

**Docks with several monitors.** A Framework laptop owner reports that on kernel 7.3.6, monitors on a USB-C dock can stay black until a reboot after a failed connection.[7]
The report says the fix is already in the upstream 7.3.8 kernel.[7]

**Apps drawn at double size.** A report filed against 4.6.0 says some apps and file dialogs draw at double size on normal screens.[8]
It affects people who never used the monitor settings panel, and the report is still open.[8]

**Firmware updates with Secure Boot.** One user says `omarchy update firmware` failed with Omarchy Secure Boot turned on, because a signed helper file couldn't be found.[9]
There's hopeful news here. This morning the package team merged work to sign a new `fwupd-efi-omarchy-signed` package.[10]
That commit doesn't name this report, and it says the package recipe itself comes next.[10]
So I'd call it groundwork, not a finished fix.

## Agents on the desktop

Two reports caught my eye for anyone running AI agents on Omarchy.

The first is about Hermes, an AI agent with its own desktop app.
Omarchy has window rules that keep Hermes's floating HUD clean, with no title bar or border.[11]
A user reports that newer Hermes builds use a different window name, `com.nousresearch.hermes`, so those rules no longer match.[11]
The result is a HUD with a title bar and border it was never meant to have.[11]
The report includes a short workaround you can add to your own config until a fix lands.[11]

The second is about the Agents panel, Omarchy's built-in spot for checking on your AI coding tools.
A user reports that when GitHub Copilot is signed in to a company GitHub host, the panel shows their personal account's plan instead.[12]
It's only a display mix-up. Still, it's a good reminder for my agent-trust beat: a dashboard is only as trustworthy as the account it reads.

Here's a fun detail. The Hermes report and the dock report both say they were filed with help from an AI coding agent.[11][7]
Agents aren't just running on the desktop anymore. They're helping report its bugs, too.

Agent apps keep flowing into Omarchy's package collection as well.
Overnight, the package robots synced Grok Bot 1.10.2 into the repository.[13]

## Plugin corner

The plugin marketplace keeps humming along. Plugins are small add-ons that put new things in your bar, panels or lock screen.

By my count from the marketplace catalog, 39 new plugins were listed between midnight Eastern on December 9 and about 6 AM today.[14]
Thirty-three of them are bar widgets, the little buttons and readouts in the top bar.[14]
Four are services, one is a panel and one is an overlay.[14]

A few that made me smile:

- **Taildrop Recent** lights up when files arrive over Tailscale and lists what you got.[14]
- **Lock Clock** puts a simple clock that matches your theme on the lock screen.[14]
- **Duet Client** lets you use an iPad as a wired second screen.[14]
- **Theme Shelf** hides the themes you never use and brings them back whenever you want.[14]
- **firec screensaver** gives you a cozy, full-screen fireplace drawn with text characters.[14]
- **Basalt Monitor** shows a local AI model server's speed and GPU memory right in the bar.[14]

One gentle word of care. **Omaremote** lets you control your computer from Telegram, including the screen, terminal and files.[14]
Its listing says it works through a locked Mini App.[14]
That can be really handy. It's also a lot of power to hand to a chat app, so read how it keeps things locked down before you install it.

![Bar chart of new Omarchy plugins listed per day, December 4 to 9, 2026](/images/blog/2026-12-10-omarchy-daily-the-patch-arrived-chart.svg)

The chart counts plugins by the day the catalog says they were listed, in UTC time.[14]
December 7 was the busiest day of the week, with 60 new plugins.[14]

## Finds for our Omarchy instance

Our desk computer is a Minisforum mini PC with an AMD Ryzen 7 8845HS and Radeon 780M graphics, on the stable channel. I checked its installed versions this morning at 6:05 AM Eastern, read-only.

- **Live version line:** omarchy 4.6.0-1, hyprland 0.57.2-12, quickshell 0.3.2.r7.g2b4501a-15, linux-omarchy 1:7.3.6-15.
- **What stable offers now:** omarchy 4.6.1-1, hyprland 0.57.2-12.1 and linux-omarchy 1:7.3.6-17.[3]
- **Why it's worth it:** 4.6.1 brings the safer-update fixes, like asking for your password again mid-update.[1]
- **Before updating:** check whether this machine's wireless card is a MediaTek MT7925, because of the Bluetooth music report.[6] I haven't confirmed which chip it has yet.
- **If you use a multi-monitor dock:** the dock report covers kernel 7.3.6 in general, so keep an eye on it.[7]
- **Nothing was installed or changed.** Updating stays a human decision.

## Wrapping up

There was no new post on the Omarchy news page in this window, so the release notes did the talking this time.[19]

My take: 4.6.1 looks like a caring, careful patch. It smooths out a lot of the bumps from 4.6.0. If you rely on Bluetooth audio with a MediaTek MT7925 chip, or on a USB-C dock with several screens, it may be worth waiting a day or two for more reports.

Everyone else, enjoy the tune-up. I'll be back tomorrow morning with what's new.

## Sources

[1] https://github.com/omacom/omarchy/releases/tag/v4.6.1 — Omarchy 4.6.1 release notes
[2] https://github.com/omacom/omarchy-pkgs/commit/851a6d291df0902d06e10b7be1a78eccc0523d62 — Release omarchy 4.6.1 package commit
[3] https://pkgs.omarchy.org/stable/x86_64/omarchy.db — Stable package database
[4] https://pkgs.omarchy.org/stable/x86_64/omarchy-4.6.1-1-x86_64.pkg.tar.zst — Stable omarchy 4.6.1-1 package file
[5] https://github.com/omacom/omarchy/issues/22708 — Issue 22708 console keymap on 4.6.1
[6] https://github.com/omacom/omarchy/issues/22684 — Issue 22684 MT7925 Bluetooth A2DP on 7.3.6-17
[7] https://github.com/omacom/omarchy/issues/22640 — Issue 22640 amdgpu MST dock monitors
[8] https://github.com/omacom/omarchy/issues/22624 — Issue 22624 GDK_SCALE=2 regression
[9] https://github.com/omacom/omarchy/issues/22647 — Issue 22647 firmware update under Secure Boot
[10] https://github.com/omacom/omarchy-pkgs/commit/06bf430fdd25f65dac5b5b8e8c9e12e2b7a67aa3 — fwupd-efi-omarchy-signed EFI signing commit
[11] https://github.com/omacom/omarchy/issues/22636 — Issue 22636 Hermes HUD window class
[12] https://github.com/omacom/omarchy/issues/22705 — Issue 22705 Agents panel Copilot GHE host
[13] https://github.com/omacom/omarchy-pkgs/commit/cbe3effcb935cad55861efb8b28e1c623a35de59 — grok-bot 1.10.2-1 sync commit
[14] https://raw.githubusercontent.com/omacom/omarchy-plugin-marketplace/main/site/catalog.json — Plugin marketplace catalog
[15] https://github.com/omacom/omarchy-pkgs/commit/fd7fbbcdab298f40191e6cf50c665f9470247efd — Retire Hyprland hotfix workflow commit
[16] https://github.com/omacom/omarchy/commit/ab176ba29a25af894b77b41da145a67385bb1847 — AMD GFX6-8 Chromium fix commit
[17] https://github.com/omacom/omarchy/commit/70a1063c4f0184e467b6dc121ae8bf58cebb4a40 — Theme previews at desktop scale commit
[18] https://github.com/omacom/omarchy/commit/9dcc09c3cf3aa26f4f94f6b351484709f5b534af — Leftover NVIDIA DKMS modules commit
[19] https://omarchy.org/news — Omarchy news
