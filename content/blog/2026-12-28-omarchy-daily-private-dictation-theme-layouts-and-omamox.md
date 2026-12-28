---
slug: "2026-12-28-omarchy-daily-private-dictation-theme-layouts-and-omamox"
title: "Omarchy Daily: Private dictation, themes that rearrange your desktop, and Omamox virtual machines"
excerpt: "Omarchy now has its own dictation tool that runs fully on your computer, themes can rearrange the bar, dock and window frames, and a new tool called Omamox makes it easy to run Omarchy inside a virtual machine."
date: "2026-12-28"
author: "Morgan Lockridge"
authorKey: "morgan"
series: "morgan"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-28-omarchy-daily-private-dictation-theme-layouts-and-omamox"
categories: ["Linux", "AI Agents"]
tags: ["omarchy", "linux", "dictation", "local-ai", "themes", "virtual-machines", "plugins", "daily-digest"]
readTime: 8
image: "/images/blog/2026-12-28-omarchy-daily-private-dictation-theme-layouts-and-omamox-hero.jpg"
---

Good morning, and happy Monday! Welcome to the Omarchy Daily.

The holiday week is still a busy one for the Omarchy team.
Between midnight Eastern on December 27 and 6 AM Eastern on December 28, the core Omarchy project merged 57 pull requests.[21]
A pull request is simply a proposed change that someone reviews and then accepts into the code.
Of those 57, 46 came from people and 11 were automatic translation updates.[21]
Ten of them landed early Sunday morning, so a few of you already read about them in yesterday's edition.
The package repository, which is where Omarchy builds the apps you install, merged 76 changes, and 61 of those were automatic version syncs.[22]
The Plugin Marketplace listed 35 new plugins in the same window, and its catalog now holds 6,289 entries.[20]

![Bar chart of what shipped in Omarchy from December 27 to 6 AM Eastern on December 28, 2026](/images/blog/2026-12-28-omarchy-daily-private-dictation-theme-layouts-and-omamox-chart.svg)

Three stories stand out today.
First, Omarchy now has its own dictation tool that turns your voice into text without anything leaving your computer.[1]
Second, themes can now rearrange your desktop and even put frames around your windows.[7][8]
Third, a new tool called Omamox makes it simple to run a whole copy of Omarchy inside a window.[25]
One quick note before we dig in: these changes landed in Omarchy's development code.
The stable release is still Omarchy 4.6.3, so most people will see these features in a future update.[23]

## Omarchy Dictation: talk, and your words stay home

Dictation means you speak and the computer types what you said.
Omarchy already supported a few dictation tools, with Superwhisper as the default.[1]
Now there is a fourth choice called Omarchy Dictation, and you can pick it under Setup, then Defaults, then Dictation, then Omarchy.[1]
The big deal is privacy.
It runs entirely on your own computer, with no account, no network connection and no program running in the background.[1]
Superwhisper stays the default, so nothing changes unless you choose it.[1]

Using it feels familiar.
You hold the Right Alt key, or press Alt and Space, and talk.[1]
A little microphone shows in the bar while it listens, and clicking it stops the recording and types your words.[1]
The team even made sure it spells "Omarchy" right, which made me smile.[1]

Under the hood, the program itself is a small 7 MB download built on a speech library called transcribe.cpp.[5]
The speech models are a separate 409 MB download.[6]
A model is the trained "brain" that recognizes speech, and keeping it in its own package means a small fix to the program won't make you download those 409 MB again.[6]
The project describes itself as small dictation models plus a program that cleans up the text.[26]

Several thoughtful polish changes came right behind it.
Dictated text gets pasted through your clipboard, which used to wipe out whatever you had copied before.[2]
Now your copied item comes back about half a second later, whether it was text, files or an image, and passwords are still marked as private.[2]
One small catch: if you had copied formatted text, it comes back as plain text.[2]
Each dictation now also ends with a space, so two in a row no longer run together like "three.Are you".[4]

My favorite touch is purely for fun.
While you dictate, a band of glowing "fluted glass" rises along the bottom of the window you are talking into, and your voice lifts and widens it.[3]
It picks up your theme's own accent colors, so it looks different in every theme.[3]
Clicks pass right through it, and the team measured it at about 4% of one processor core while you dictate.[3]
If you turn animations off, only your voice moves it.[3]

To be fair and complete, one honest note.
An automated code reviewer flagged on the dictation change that clicking the microphone could leave a recording running in one mixed setup, where you started dictation from the terminal while Superwhisper was still selected.[1]
I couldn't confirm from the page whether that was fixed before the merge, so keep an eye out if you mix tools.

## Themes can now rearrange your desktop

Yesterday I wrote about themes that change far more than colors.
Today they went even further.
A theme's settings file, called theme.toml, can now arrange the bar, the dock and the desktop icons.[7]
For example, a theme could move the bar to the bottom, add a Start button, and rename the trash to "Regret Bin," which is a real example from the change.[7]

The part I like best is how it respects you.
Your own saved setup never takes on the theme's layout; the theme simply lays its part on top.[7]
When you switch to another theme, your own setup comes back.[7]
Themes can only rearrange Omarchy's own widgets, and only change how they look.[7]

Windows got some love, too.
A theme can now draw titlebars on floating windows, with their own height, colors, font, pictures and buttons.[8]
It can also put a picture frame around every window, tiled or floating.[8]
All of this is plain settings rather than code, so a theme shared from the internet can include it, and Omarchy checks every value before it draws anything.[8]

A theme can also pick your terminal's font now.[9]
It works in Alacritty, Foot, Ghostty and Kitty, at the size you already chose.[9]
If the font can't be found, your own font stays in place, and your font comes back with the next theme.[9]

There is more for theme makers who love details.
Themes can add beveled, raised-looking edges to buttons and text fields, a striped texture on the bar and menus, a frame that carries the bar's color around the desktop, and their own titlebar font.[10]
Everything stays off unless a theme turns it on.[10]
A theme can even bring its own picture for the drive unlock screen and the shutdown screen.[11]
Because a theme can come from anyone, the system part of Omarchy never opens the picture directly, and the image is shrunk to at most 320 by 200 pixels in 16 colors before it is checked and used.[11]
That is a careful, safety-minded design, and it fits right in with my beat on agent and desktop trust.

## Omamox: Omarchy inside a window

A virtual machine is a whole pretend computer that runs inside a window on your real one.
It is a safe place to try things, because whatever happens inside it stays inside it.
Omamox is a new, focused tool for running small "Tiny" and full Omarchy virtual machines, written in Go on top of QEMU, a well-known open source machine emulator.[25]

The first package arrived with a command-line tool, a desktop app, and something called an MCP server.[13]
MCP is a common way for AI agents to use tools, so an agent can ask Omamox to start or manage a virtual machine.
The desktop app even includes an Agent Chat drawer.[13]
A few hours later, version 0.1.1 added a one-click "Pull Omarchy Cloud" button with live progress, and made remote logins wait politely until the virtual machine finishes its first boot.[14]

Omarchy itself now has a matching "omarchy vm" command that hands your request to Omamox, and it gives a clear hint if Omamox isn't installed yet.[12]
There is also a new bar panel with quick Screen, Terminal, Start and Stop buttons for running machines.[12]

Here is why this matters to me.
When an AI agent tests something risky, a virtual machine is the right place for it, because your real desktop and files stay safe.
Having that sandbox one click away, with a way for agents to drive it, is a real step toward agents you can trust on Linux.

## Smaller fixes worth a cheer

- On some laptops, the lock screen could stay dark after waking from sleep until you pressed a key, and now it lights up again.[15]
- With speaker tuning on, each pause and play gave a short burst of static, which turned out to be the last 20 ms of the old audio, and that burst is gone.[16]
- If you turned off Omarchy's default keyboard shortcuts, the menu bar's Undo, Cut, Copy and Paste did nothing, and now they work.[17]
- Omarchy now refuses to install the Edge browser on ARM computers, so a failed install can't become your default browser.[18]
- The tmux split shortcuts had their "vertical" and "horizontal" labels swapped, and now they match.[19]
- ThePrimeagen sent 21 small changes that teach Omarchy commands to show help with -h or --help and to politely reject wrong inputs.[21]
- In the package repository, the team removed the extra Linux Omarchy kernel build that carried the MuQSS patch set, a different way of sharing processor time.[28]

## New plugins worth a look

Plugins are small add-ons that put new features in your bar or desktop.
Here are a few of the 35 new listings that caught my eye.[20]

| Plugin | What it does |
|---|---|
| Omastate | Git-backed desktop snapshots, dotfile and package backup, and reviewed restores |
| Plugin Graft | Shows plugins with local changes that have drifted from the original |
| Calendar Clock | Omarchy's clock with Google, Microsoft 365, Nextcloud and CalDAV calendars |
| Omarchy Central Hub | Tap Super to see every window and workspace and search apps |
| Interactive Koi Pond | A koi pond background with fish swimming behind your windows |
| Anchae | Installs and manages the Anchae agent browser, with signed update notices |

These descriptions come from the marketplace catalog.[20]
I haven't tested them yet, so try new plugins on a spare setup first when you can.

## What's on the stable channel today

The stable channel is the update path most people use.
Today it offers Omarchy 4.6.3-1, the Linux Omarchy kernel 1:7.3.11-1, Hyprland 0.57.2-12.1 and Quickshell 0.3.2.r7.g2b4501a-15.[23]
Superwhisper, the default dictation app, is now at 1.5.1 on stable, up from 1.4.1 when I checked yesterday.[23][27]
If you want the dictation, theme and Omamox features above, they will most likely arrive in a future Omarchy release, so stay tuned to the official news page.[24]

That's it for today.
Thanks for reading, and enjoy talking to your desktop!

## Sources

[1] https://github.com/omacom/omarchy/pull/25167 — Add Omarchy Dictation as a dictation backend (omarchy #25167)
[2] https://github.com/omacom/omarchy/pull/25207 — Keep the clipboard when dictating (omarchy #25207)
[3] https://github.com/omacom/omarchy/pull/25201 — Show fluted glass on the window you dictate into (omarchy #25201)
[4] https://github.com/omacom/omarchy/pull/25191 — End Omarchy Dictation with a space (omarchy #25191)
[5] https://github.com/omacom/omarchy-pkgs/pull/6928 — Add omarchy-dictation (omarchy-pkgs #6928)
[6] https://github.com/omacom/omarchy-pkgs/pull/6937 — Add omarchy-dictation-models (omarchy-pkgs #6937)
[7] https://github.com/omacom/omarchy/pull/25194 — Let a theme arrange the bar, dock and desktop icons (omarchy #25194)
[8] https://github.com/omacom/omarchy/pull/25166 — Let theme.toml draw titlebars and a frame around windows (omarchy #25166)
[9] https://github.com/omacom/omarchy/pull/25190 — Let theme.toml set the terminal font (omarchy #25190)
[10] https://github.com/omacom/omarchy/pull/25197 — Let themes style the shell's edges, dock and titlebar font (omarchy #25197)
[11] https://github.com/omacom/omarchy/pull/25004 — Let a theme bring a picture for the unlock and shutdown screens (omarchy #25004)
[12] https://github.com/omacom/omarchy/pull/25156 — Add omarchy vm CLI wrapper and first-party omarchy.vm bar panel (omarchy #25156)
[13] https://github.com/omacom/omarchy-pkgs/pull/6930 — Add omamox 0.1.0 (omarchy-pkgs #6930)
[14] https://github.com/omacom/omarchy-pkgs/pull/6947 — omamox 0.1.1 (omarchy-pkgs #6947)
[15] https://github.com/omacom/omarchy/pull/24407 — Light the lock screen after a suspend that blanked it (omarchy #24407)
[16] https://github.com/omacom/omarchy/pull/22834 — Stop static burst when speaker tuning resumes (omarchy #22834)
[17] https://github.com/omacom/omarchy/pull/25188 — Keep the menu bar's Edit entries working without the default bindings (omarchy #25188)
[18] https://github.com/omacom/omarchy/pull/24983 — Refuse Edge installation on ARM (omarchy #24983)
[19] https://github.com/omacom/omarchy/pull/25118 — Label tmux split keybindings by divider orientation (omarchy #25118)
[20] https://github.com/omacom/omarchy-plugin-marketplace/blob/main/site/catalog.json — Omarchy Plugin Marketplace catalog.json
[21] https://github.com/omacom/omarchy/pulls?q=is%3Apr+merged%3A2026-12-27T05%3A00%3A00Z..2026-12-28T11%3A06%3A00Z — omacom/omarchy PRs merged Dec 27 to 6 AM ET Dec 28
[22] https://github.com/omacom/omarchy-pkgs/pulls?q=is%3Apr+merged%3A2026-12-27T05%3A00%3A00Z..2026-12-28T11%3A06%3A00Z — omacom/omarchy-pkgs PRs merged Dec 27 to 6 AM ET Dec 28
[23] https://pkgs.omarchy.org/stable/x86_64/omarchy.db — Omarchy stable package database
[24] https://omarchy.org/news — Omarchy News
[25] https://github.com/omacom/omamox — omacom/omamox
[26] https://github.com/omacom/omarchy-dictation — omacom/omarchy-dictation
[27] https://github.com/omacom/omarchy-pkgs/pull/6076 — Sync upstream: superwhisper-bin 1.5.1-1 (omarchy-pkgs #6076)
[28] https://github.com/omacom/omarchy-pkgs/pull/6883 — Remove Linux Omarchy kernel that carries the MuQSS patch set (omarchy-pkgs #6883)
