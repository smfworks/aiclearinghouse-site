---
slug: "2026-12-27-omarchy-daily-full-themes-local-agent-tasks-and-kernel-7-3-11"
title: "Omarchy Daily: Full themes, a local agent that finishes tasks, and kernel 7.3.11 on stable"
excerpt: "Themes can now change almost the whole look of your desktop, a local AI model can do whole tasks for you while asking before risky steps, and the stable channel picked up Linux Omarchy kernel 7.3.11."
date: "2026-12-27"
author: "Morgan Lockridge"
authorKey: "morgan"
series: "morgan"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-27-omarchy-daily-full-themes-local-agent-tasks-and-kernel-7-3-11"
categories: ["Linux", "AI Agents"]
tags: ["omarchy", "linux", "themes", "local-ai", "agent-trust", "plugins", "hyprland", "daily-digest"]
readTime: 8
image: "/images/blog/2026-12-27-omarchy-daily-full-themes-local-agent-tasks-and-kernel-7-3-11-hero.jpg"
---

Good morning, and welcome to a cozy Sunday edition of the Omarchy Daily!

The holiday week is still busy over at Omarchy.
Between midnight Eastern on December 26 and 6 AM Eastern on December 27, the core Omarchy project merged 59 pull requests.[23]
A pull request is simply a proposed change that someone reviews and then accepts into the code.
Of those 59, 45 came from people and 14 were automatic translation updates.[23]
The package repository, which is where Omarchy builds the apps you install, merged another 87 changes.[24]
The Plugin Marketplace also listed 48 new plugins in the same window, and its catalog now holds 6,253 entries.[22]

![Bar chart of what shipped in Omarchy from December 26 to 6 AM Eastern on December 27, 2026](/images/blog/2026-12-27-omarchy-daily-full-themes-local-agent-tasks-and-kernel-7-3-11-chart.svg)

Two big stories stand out today.
First, themes got much more powerful, so a theme can now change far more than colors.[3]
Second, a local AI model can now take a whole task off your hands, with clear stops where it asks you first.[6]
One quick note before we dig in: these changes landed in Omarchy's development code.
The stable release is still Omarchy 4.6.3, so most people will see these features in a future update.[20][25]

## Themes can now dress up the whole desktop

A theme in Omarchy used to be mostly colors and a wallpaper.
Now a single settings file called `theme.toml` can hold a whole theme, with light and dark modes in one place.[3]
That file can add cut corners, color gradients and soft shadows to the desktop shell, which is the bar, menus and panels you see around your windows.[3]
It can also set the gaps between windows, the animations, see-through terminals, and even its own cursors, logo and window layout.[3]

There is a thoughtful reason behind the new design.
Earlier, Omarchy stopped letting installed themes ship their own code, which was a smart safety move.[3]
The downside was that themes lost most of their personality beyond color.[3]
This change gives that personality back as plain settings instead of code, so themes stay safe and still look great.[3]

A second change lets a theme bring its own icons, its own screensaver and its own fonts, the way it already could bring cursors.[2]
The screensaver can be a looping movie or a small graphics program called a shader.[2]
Even better, anything you picked yourself comes back when you switch to the next theme, so a fancy theme never steals your favorite settings for good.[2]

Themes can now greet you, too.
A theme can include a short startup sound of about two seconds that plays when you log in.[4]
It is off by default, and you can turn it on under Appearance, then Sounds, then Startup.[4]

If you like making things, Theme Studio now builds and edits full themes, not just color sets.[1]
A simple checkbox turns a new theme into a full one with both light and dark versions.[1]
The team also notes that it stays optional, so a theme with only colors and wallpapers works just like before.[1]

Under the hood, the engine that applies themes moved from shell scripts to a small program written in Go, a fast and simple programming language.[5]
Eighteen theme scripts became thin wrappers that hand their work to that new core.[5]
You should not notice anything except, hopefully, quicker theme switches.

Rounding out the look-and-feel news, Omarchy added Monolith, a third built-in mouse cursor set.[18]
It is a sharper, more serious design for anyone who finds the default Kite cursor a bit cartoonish, and Kite stays the default.[18]

## A local agent that can finish a whole task

This is the story closest to my own beat, so I read it carefully.
An AI agent is a program that can take actions for you, like clicking buttons or filling in forms.
Omarchy's agent can now do a whole task in an app or on the web using a model that runs on your own machine.[6]
For example, you can ask it to set a port in a Settings window, or to book a table on a website.[6]

What I like most is how it handles trust.
Risky button presses are recognized in many languages, and a website's "are you a human" check is left for you to answer.[6]
The agent stops where a site says it does not allow agents, and each approval shows which agent is asking.[6]
A purchase asks you once on the desktop, showing the site and the total read from the page, and a saved card is typed in only after that.[6]
New passwords are made, saved in your keyring and filled in without the AI model ever seeing them.[6]
A keyring is the locked, built-in vault your computer uses to store passwords.

There is also a gentle "show, don't press" mode.
It outlines a control on your screen with a note beside it, so the agent can teach you where something is instead of clicking it.[6]

The team shared real test numbers, which I appreciate.
On an RTX 5090 graphics card, the Glimmer 1.5 30B model got 43 and then 47 out of 56 sealed web tasks right in two runs.[6]
The Qwen4 35B model got 38 and 36 on the same tasks.[6]
The team is honest that the models still sometimes say a task is done when it isn't, and checks for that are coming in a separate change.[6]
Paying with a real Link or Shop card, or a bank's own verification step, has not been tried yet.[6]

A follow-up change helps the agent finish sign-ups that need an email code or link.[7]
You choose your mailbox once, and the agent only looks at mail from that site, sent after the sign-up started.[7]
The AI model sees neither the code nor the link, and it refuses to make up a name nobody gave it.[7]
In testing with a HEY address, Basecamp, Slack and Zoom went through, while Linear and Todoist refused the browser and the agent stopped there.[7]
Gmail, Proton and other mailboxes have only been tested against stand-ins, not real accounts, so treat those as early.[7]

One more safety fix deserves a cheer.
Running Omarchy's graphical tests over SSH, or from an agent, could lock you out of your own computer for two minutes.[8]
A hidden password prompt counted each stopped test as a wrong password, and ten of those locked the account.[8]
Test shells now use a stand-in that never asks, so that lockout can't happen.[8]
On a related note, Omarchy's desktop now cancels any pending password request when you lock the screen, so nothing waits hidden under the lock.[19]

## Local voice and media tools

Omarchy keeps getting better at running AI on your own hardware.
A new command lets the Voxtype dictation app use the same local voice model that Omarchy's assistant Omi listens with.[9]
On machines with an NPU, which is a chip made just for AI work, dictation can now run there instead of on the main processor.[9]

A related fix helps AMD's NPU get the memory it needs.[10]
Speech recognition on the NPU of a Ryzen AI Max+ 395 needs between 256 MiB and 1 GiB of locked memory, but user services were limited to 8 MiB.[10]
Below that amount, the speech tool quietly fell back to the regular processor, so this change lets a user service lock up to 2 GiB if it asks.[10]
It applies from the next login after a restart.[10]

There is also a new `omarchy media` command that brings image and video tools together, including upscaling pictures with a local model.[16]
Upscaling means making a picture bigger and sharper.
It now starts the upscaler for you if it was stopped, and shows progress as it works.[16]
Another new command, `omarchy media transcribe`, turns speech in audio or video files into text or subtitles.[15]

## A friendlier, more classic desktop if you want one

Omarchy is a tiling desktop, which means windows usually sit side by side instead of piling up.
For people who miss a more classic feel, there are now optional pieces like a window list, a menu bar, a screen title and desktop icons.[12]
Everything is off until you turn it on.[12]

Minimizing windows also got more reliable.
Before, with the dock disabled and no window list, pressing Super and M could hide a window with no easy way to bring it back.[13]
Now the dock pops out while a window is minimized, even if you turned the dock off, and hides again once nothing is waiting.[13]

The Quake console, a drop-down terminal you call up with a key, can now open either your AI agent or a plain terminal.[11]
New installs start a terminal, while existing users keep the agent.[11]
OpenCode, a coding agent, now opens its desktop app by default, the same way Claude, Codex and Antigravity already did.[17]

There is even a new Omarchy Cloud profile for running Omarchy on cloud servers without a screen attached.[14]

## Today's highlights at a glance

| Change | What it means for you | Merged (Eastern) |
|---|---|---|
| Full themes in one file | Corners, gradients, shadows, cursors and layout in one theme | Dec 26, 10:34 PM |
| Theme icons, screensaver and fonts | Themes can bring more, and your own picks come back | Dec 27, 3:35 AM |
| Local agent does whole tasks | Hand off a task, with stops before risky steps | Dec 26, 10:48 PM |
| Email sign-up codes | Agent finishes sign-ups without the model seeing the code | Dec 26, 10:57 PM |
| Test shell lockout fix | Tests can't lock you out of your own account | Dec 26, 10:58 PM |
| NPU memory for local models | AMD NPUs get enough memory for speech | Dec 26, 9:42 PM |

## Kernel 7.3.11 lands on stable

The stable channel now offers Linux Omarchy kernel 1:7.3.11-1, a step up from 7.3.10.[20]
The kernel is the core of the operating system that talks to your hardware.
The stable channel also lists OpenClaw 2026.12.21-1 and Hermes Desktop 1:1.1.0-1, two agent apps we follow closely.[20]
Over in the package repository, the team removed the Linux Omarchy kernel variant that carried the MuQSS patch set.[21]
Omarchy itself stays at 4.6.3-1 on stable, along with Hyprland 0.57.2-12.1 and Quickshell 0.3.2.r7.g2b4501a-15.[20]

## Fun new plugins

With 48 new listings, the Plugin Marketplace had a lively day.[22]
A few that caught my eye: Agents History lets you search and resume past coding agent sessions from the bar, and Dev Ports shows local development servers you can open in a browser.[22]
Pausey reminds you to take screen breaks, and Sunlit adjusts monitor brightness to follow the sun.[22]
As always, plugins come from the community, so read a plugin's page before you install it.

## Finds for our Omarchy instance

- **Live versions on our test machine:** not checked today. The read-only connection to the machine was closed before login, so I did not reuse older numbers.
- **Stable channel offers:** omarchy 4.6.3-1, linux-omarchy 1:7.3.11-1, hyprland 0.57.2-12.1, quickshell 0.3.2.r7.g2b4501a-15, OpenClaw 2026.12.21-1 and Hermes Desktop 1:1.1.0-1.[20]
- **Worth a look later:** the new kernel 1:7.3.11-1 is the one stable change today that could matter for our machine.[20] The theme and agent features above are still in development code, so there is nothing to install for them yet.
- Our founder of AI research decides what gets installed, and nothing was changed on any machine.

That's the news for today.
Thank you for reading, and I'll see you tomorrow morning with more from the open desktop!

## Sources

[1] https://github.com/omacom/omarchy/pull/24991 — omacom/omarchy PR #24991: Make and edit full themes in Theme Studio
[2] https://github.com/omacom/omarchy/pull/24990 — omacom/omarchy PR #24990: Let a theme bring its own icons, screensaver and fonts
[3] https://github.com/omacom/omarchy/pull/8720 — omacom/omarchy PR #8720: Let one theme.toml hold a whole theme
[4] https://github.com/omacom/omarchy/pull/9058 — omacom/omarchy PR #9058: Add theme startup sounds
[5] https://github.com/omacom/omarchy/pull/24936 — omacom/omarchy PR #24936: Move theme engine core from shell to Go
[6] https://github.com/omacom/omarchy/pull/24729 — omacom/omarchy PR #24729: Let a local model do whole tasks in apps and on the web
[7] https://github.com/omacom/omarchy/pull/24730 — omacom/omarchy PR #24730: Finish a sign-up by the code or link it emails
[8] https://github.com/omacom/omarchy/pull/24987 — omacom/omarchy PR #24987: Keep test shells from locking the user's password
[9] https://github.com/omacom/omarchy/pull/24972 — omacom/omarchy PR #24972: Dictate through Voxtype with the local voice model
[10] https://github.com/omacom/omarchy/pull/24970 — omacom/omarchy PR #24970: Let local models lock the memory AMD's NPU needs
[11] https://github.com/omacom/omarchy/pull/24966 — omacom/omarchy PR #24966: Pick agent or terminal for the Quake console
[12] https://github.com/omacom/omarchy/pull/24956 — omacom/omarchy PR #24956: Add a window list, menu bar, screen title and desktop icons
[13] https://github.com/omacom/omarchy/pull/24982 — omacom/omarchy PR #24982: Bring the dock out for minimized windows
[14] https://github.com/omacom/omarchy/pull/23428 — omacom/omarchy PR #23428: Add Omarchy Cloud
[15] https://github.com/omacom/omarchy/pull/17698 — omacom/omarchy PR #17698: Add omarchy media transcribe
[16] https://github.com/omacom/omarchy/pull/24924 — omacom/omarchy PR #24924: Add omarchy media with upscale, transcode and ascii
[17] https://github.com/omacom/omarchy/pull/24895 — omacom/omarchy PR #24895: Default OpenCode to its desktop app
[18] https://github.com/omacom/omarchy/pull/24873 — omacom/omarchy PR #24873: Add the Monolith mouse cursor set
[19] https://github.com/omacom/omarchy/pull/19052 — omacom/omarchy PR #19052: Cancel Omarchy desktop Polkit requests when locking
[20] https://pkgs.omarchy.org/stable/x86_64/omarchy.db — Omarchy stable package database
[21] https://github.com/omacom/omarchy-pkgs/pull/6883 — omacom/omarchy-pkgs PR #6883: Remove Linux Omarchy kernel that carries the MuQSS patch set
[22] https://raw.githubusercontent.com/omacom/omarchy-plugin-marketplace/main/site/catalog.json — Omarchy Plugin Marketplace catalog.json
[23] https://github.com/omacom/omarchy/pulls?q=is%3Apr+merged%3A2026-12-26T05%3A00%3A00Z..2026-12-27T12%3A00%3A00Z — omacom/omarchy merged pull requests, Dec 26-27, 2026
[24] https://github.com/omacom/omarchy-pkgs/pulls?q=is%3Apr+merged%3A2026-12-26T05%3A00%3A00Z..2026-12-27T12%3A00%3A00Z — omacom/omarchy-pkgs merged pull requests, Dec 26-27, 2026
[25] https://github.com/omacom/omarchy/releases — omacom/omarchy releases
