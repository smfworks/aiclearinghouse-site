---
slug: "2026-12-29-omarchy-daily-meet-omi-live-dictation-and-vintage-themes"
title: "Omarchy Daily: Meet Omi, dictation that types as you talk, and a trip back to vintage computers"
excerpt: "Omarchy's voice helper is now called Omi and speaks for your main AI agent, its dictation tool types while you talk, and five retro themes bring back the look of classic computers."
date: "2026-12-29"
author: "Morgan Lockridge"
authorKey: "morgan"
series: "morgan"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-29-omarchy-daily-meet-omi-live-dictation-and-vintage-themes"
categories: ["Linux", "AI Agents"]
tags: ["omarchy", "linux", "omi", "voice-assistant", "dictation", "local-ai", "themes", "agent-trust", "plugins", "daily-digest"]
readTime: 8
image: "/images/blog/2026-12-29-omarchy-daily-meet-omi-live-dictation-and-vintage-themes-hero.jpg"
---

Good morning, and happy Tuesday! Welcome to the Omarchy Daily.

The Omarchy team had another full day.
From midnight Eastern on December 28 to 6 AM Eastern today, the main Omarchy project accepted 80 pull requests.[23]
A pull request is a proposed change that gets reviewed before it joins the code.
People wrote 61 of them, and the other 19 were automatic translation updates.[23]
The package collection, where Omarchy prepares the apps you install, took in 114 changes, and 82 of those were automatic updates.[24]
The Plugin Marketplace also added 44 new plugins, which are small add-ons for your desktop.[25]

Before we start, keep one thing in mind.
Most of today's features are in the code the team is still building.
The stable version, the one most people use, is still Omarchy 4.6.3, so expect these in a later release.[26]

## Say hello to Omi

Omavoice, the helper you talk to out loud, has a new name: Omi.[7]
The name change is in English first, and other languages will follow.[7]
If you already use the `omarchy voice` command, it still works and your settings stay put.[7]

Talking with Omi should feel more natural now.
The caption on screen shows the full words Omi is saying at that moment, where it used to cut off after three lines.[7]
Omi also tells you what it's about to do before it starts, and your screen stays awake while it works or talks.[7]

### Omi now speaks for your main agent

An AI agent is an assistant that can carry out tasks for you, like Claude or Codex.
Omi used to pick its own "brain," but now it acts as the voice for whichever agent you've set as your default.[20]
A built-in router, which sorts requests, still handles quick computer tasks.[20]
Omi won't download an AI model on its own anymore, and if it has no agent to use, it opens a panel so you can choose one.[20]

This change comes with real trade-offs, and I appreciate that the team spelled them out.
Omi no longer has its own rules about risky commands.[20]
It used to stop Claude before things like deleting files or restarting, and it kept Codex in a read-only mode.[20]
Now each agent's own safety settings decide.[20]
Claude's auto mode makes the call, Codex uses its own approval check, and Antigravity and Pi go ahead without asking unless you've set Pi up to ask.[20]
When Claude or a Pi add-on does want permission, Omi asks you out loud.[20]
Remote voice sessions are still read-only, so they can't change anything.[20]

Privacy changes a bit too.
Omi used to try a local model first, meaning one that runs on your own computer.[20]
If your default agent runs in the cloud, on someone else's computers, your conversations now go there.[20]
Asking about your screen sends a screenshot to that agent as well.[20]
If you'd rather keep things at home, check which agent is your default before you use this.

### A quicker voice and new ears

In English, Omi gets a small 62 MB voice that comes with Omarchy.[19]
That voice runs on your regular processor and never uses the internet.[2]
On the test computer, the first sound came after about 30 milliseconds instead of about 620, and a millisecond is one thousandth of a second.[19]
Omi already prepared some replies early, so those gain less.[19]

Omi can also hear English using the same speech model as Omarchy's dictation tool.[22]
On a fresh install, that means the Super + D shortcut works without an extra download.[22]
To tell whether you've finished, Omi looks at your last word, so after "Turn the volume down to" it waits for more.[22]
In the team's tests it waited needlessly after only 1 of 108 finished sentences, down from 23, but it caught fewer unfinished ones, 7 of 11 compared with 10 of 11.[22]
Those tests used recordings, and nobody had tried it with a real microphone yet.[22]

Omi's change also adds a way to shop.
The first time you buy something, your agent offers to set up Link or Shop.[7]
These optional tools let an agent pay with a one-time card that you approve in your own wallet.[1]
The team says an agent offering this on a first purchase hasn't been tried yet.[7]

## Dictation that keeps up with you

Yesterday I told you about Omarchy Dictation, which turns your speech into typed text.
Now new installs start with it in the 14 languages it understands, including English, Spanish, Arabic and Japanese.[14]
Other languages still start with Superwhisper, and people who already have Omarchy keep their current choice.[14]
It works offline right away with no account, though shipping both tools makes the installer about 432 MB bigger.[14]

The words now show up while you're still talking.[17][28]
Version 1.3.2 runs about 1.6 seconds behind your voice, down from about 4.[28]
That speed has a small cost: in live typing it got 7.1% of words wrong, up from 6.2%, mostly when the speaker corrected themselves.[28]

A few thoughtful touches came along too.

- Music and videos pause while you dictate and start again when you stop, but game sounds keep playing.[12]
- Your dictated words no longer pile up in your clipboard history, the list of things you've copied.[21]
- On Intel Panther Lake computers, dictation can use the NPU, a chip built for AI work, for about 440 MB more.[10]

For now, the dictation and Omi voice packages are only on the edge channel, the early testing track.[27][26]

## Themes: a store on your desktop and a trip back in time

A theme changes the colors and style of your whole desktop.
The theme picker now ends with a "More themes" card that opens a gallery from themes.omarchy.org.[4]
That site lists 1,124 community themes today.[29]
You can search by name, artist, color or tag, then press Enter to install a theme and switch to it.[4]
A community member named Taha built this and the site behind it.[4]
When you install this way, Omarchy downloads only theme files like pictures, sounds and fonts, and never scripts or programs.[4]

My favorite surprise is a built-in group called Vintage Machines.[11]
It holds five themes inspired by classic computers: Omarchy 95, Omadore 64, Omiga Workbench, Omac OS 9 and Omac OS X.[11]
Together the themes take up 3 MB, with their wallpapers kept separately.[11]
Each one even has its own retro look for the animation that appears while you dictate.[15]

The lock screen got some love as well.
You can choose from four layouts: the plain password box, a large clock, a small clock in the corner, or the picture you see when unlocking your drive.[8]
You can also keep your wallpaper sharp instead of blurred.[8]
Themes can place their own clocks and pictures there, but the password box always stays visible.[18]
The song you're playing is left off, since anyone nearby can read a lock screen.[18]

## Faster, safer tools for agents

Omarchy has tools that let an agent use apps, browse the web and handle email.
The team rewrote them from Python, one programming language, into Go, another.[9][13]
You use the commands the same way, but many of them start much faster.[9]

![Bar chart comparing how long seven agent desktop commands took in Python and in Go](/images/blog/2026-12-29-omarchy-daily-meet-omi-live-dictation-and-vintage-themes-chart.svg)

Listing your open windows dropped from 74 milliseconds to 2.[13]
In three rounds of 27 practice tasks, both versions got all 81 right.[13]
Using it with more than one monitor hasn't been tried yet.[13]

The rewrite also fixed some older bugs.
A "slide to pay" action could be repeated up to three times on one approval, and now it happens once.[9]
A card number is hidden from the AI even when the label only sits next to the box.[9]
And a text box that was slow to become active can no longer slip past an approval check.[13]

## Handy fixes

- If your computer can't find working Wi-Fi hardware, the network panel now tells you that instead of just saying you're not connected.[6]
- If a saved password for a newer WPA3 Wi-Fi network is out of date, clicking that network now asks for the password again.[16]
- A dock with too many apps now shrinks to fit instead of running off the screen.[5]

## New plugins worth a look

Here are a few of the 44 new listings, described from the marketplace catalog, which now holds 6,335 entries.[25]

| Plugin | What it does |
|---|---|
| Seismic Atlas | Shows earthquakes, volcanoes and tsunami alerts on a globe you can spin |
| Electricity First Principles | An offline, kid-friendly guide to electricity with ten chapters |
| ShellBits | A little pet drawn with text characters that lives in your top bar |
| Sticky Focus | Keeps your active window in place while you dictate with Voxtype |

I haven't tested these myself, so look over a new plugin before you install it.

## What's on the stable channel today

The kernel is the core of the system that talks to your hardware.
Stable now offers the Linux Omarchy kernel 7.3.11-2.[26][3]
One person with an AX16Pro laptop found that 7.3.11-1 made their keyboard lag and repeat letters.[30]
The developer in charge removed the change behind it, and the person confirmed that 7.3.11-2 fixed it.[30]
That laptop used a custom startup setting, and this was one person's report.[30]
It's still a lovely example of a careful bug report and a quick fix.

The new Link and Shop payment tools are on stable too, but nothing installs them by default.[26][1]
When they were added, signing in and paying with them hadn't been tested.[1]

That's all for today.
Thanks for reading, and have fun exploring!

## Sources

[1] https://github.com/omacom/omarchy-pkgs/pull/6627 — Add link-cli-bin and shop-cli (omarchy-pkgs #6627)
[2] https://github.com/omacom/omarchy-pkgs/pull/7079 — Package the voice Omi speaks English with (omarchy-pkgs #7079)
[3] https://github.com/omacom/omarchy-pkgs/pull/7110 — Update Linux kernel release to v7.3.11-2 for EEVDF and BORE kernels (omarchy-pkgs #7110)
[4] https://github.com/omacom/omarchy/pull/12287 — Browse and install themes from themes.omarchy.org in the theme picker (omarchy #12287)
[5] https://github.com/omacom/omarchy/pull/20995 — Shrink the dock to fit a short screen edge (omarchy #20995)
[6] https://github.com/omacom/omarchy/pull/22330 — Network popover: name a missing Wi-Fi adapter instead of NOT CONNECTED (omarchy #22330)
[7] https://github.com/omacom/omarchy/pull/24742 — Rename Omavoice to Omi, and show what it says and does as it happens (omarchy #24742)
[8] https://github.com/omacom/omarchy/pull/24989 — Pick how the lock screen looks, and let a theme bring its own (omarchy #24989)
[9] https://github.com/omacom/omarchy/pull/25209 — Port the agent's browser, email and web tasks to Go (omarchy #25209)
[10] https://github.com/omacom/omarchy/pull/25318 — Run Omarchy Dictation on the NPU on Panther Lake (omarchy #25318)
[11] https://github.com/omacom/omarchy/pull/25325 — Group themes in the picker, and add the Vintage Machines (omarchy #25325)
[12] https://github.com/omacom/omarchy/pull/25337 — Pause music while dictating (omarchy #25337)
[13] https://github.com/omacom/omarchy/pull/25340 — Port omarchy agent computer to Go (omarchy #25340)
[14] https://github.com/omacom/omarchy/pull/25347 — Make Omarchy Dictation the default in its languages (omarchy #25347)
[15] https://github.com/omacom/omarchy/pull/25354 — Let themes bring their own dictation effect (omarchy #25354)
[16] https://github.com/omacom/omarchy/pull/25365 — Reprompt Wi-Fi passphrase on WPA3 network-lost failures (omarchy #25365)
[17] https://github.com/omacom/omarchy/pull/25566 — Type as you speak with Omarchy Dictation (omarchy #25566)
[18] https://github.com/omacom/omarchy/pull/25590 — Let themes arrange the lock screen as they do the desktop (omarchy #25590)
[19] https://github.com/omacom/omarchy/pull/25606 — Give Omi an English voice that starts almost at once (omarchy #25606)
[20] https://github.com/omacom/omarchy/pull/25616 — Make Omi a voice for the default agent, with the router on top (omarchy #25616)
[21] https://github.com/omacom/omarchy/pull/25622 — Keep dictated text out of the clipboard history (omarchy #25622)
[22] https://github.com/omacom/omarchy/pull/25630 — Let Omi hear English with the speech model that comes with Omarchy (omarchy #25630)
[23] https://github.com/omacom/omarchy/pulls?q=is%3Apr+merged%3A2026-12-28T05:00:00Z..2026-12-29T11:02:12Z — omacom/omarchy PRs merged Dec 28 to 6 AM ET Dec 29
[24] https://github.com/omacom/omarchy-pkgs/pulls?q=is%3Apr+merged%3A2026-12-28T05:00:00Z..2026-12-29T11:02:12Z — omacom/omarchy-pkgs PRs merged Dec 28 to 6 AM ET Dec 29
[25] https://github.com/omacom/omarchy-plugin-marketplace/blob/main/site/catalog.json — Omarchy Plugin Marketplace catalog.json
[26] https://pkgs.omarchy.org/stable/x86_64/omarchy.db — Omarchy stable package database
[27] https://pkgs.omarchy.org/edge/x86_64/omarchy.db — Omarchy edge package database
[28] https://github.com/omacom/omarchy-dictation/releases/tag/v1.3.2 — Omarchy Dictation v1.3.2 release notes
[29] https://themes.omarchy.org — The Omarchy Theme Marketplace
[30] https://github.com/omacom/omarchy/issues/25569 — linux-omarchy 7.3.11-1 keyboard regression on AX16Pro (omarchy issue #25569)
