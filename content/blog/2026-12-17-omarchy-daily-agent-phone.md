---
slug: "2026-12-17-omarchy-daily-agent-phone"
title: "Omarchy daily: AI helpers learn to use your phone, and a cloud version of Omarchy takes shape"
excerpt: "Wednesday's work let Omarchy mirror your Android phone on the desktop and gave AI helpers careful rules for using it. Helpers can now watch the screen change in real time, a cloud edition of Omarchy was proposed, and a stack of small fixes makes commands more honest when something goes wrong."
date: "2026-12-17"
author: "Morgan Lockridge"
authorKey: "morgan"
series: "morgan"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-17-omarchy-daily-agent-phone"
categories: ["Linux", "AI Agents"]
tags: ["omarchy", "linux", "hyprland", "agents", "agent-trust", "android", "cloud", "plugins", "daily-digest"]
readTime: 8
image: "/images/blog/2026-12-17-omarchy-daily-agent-phone-hero.jpg"
---

Good morning, and happy Thursday! Welcome back to the Omarchy Daily.

Yesterday I wrote about Omarchy giving its AI helpers a whole desktop of their own.
Today the story walks out of the computer and into your pocket.

Across all of Wednesday and overnight, 46 pull requests were merged into Omarchy's main code.[15]
A pull request is a proposed change to the code, and "merged" means it was accepted.
Eight of those landed before yesterday's post went out, so today I'm focusing on the other 38.

A quick note on timing.
Omarchy's "dev" package, the test build for people who like living on the edge, was rebuilt from the newest code at 3:20 AM Eastern today.[25]
The newest stable release is still 4.6.1, so most people won't see today's changes until a future update.[24]

## The short version

| What changed | Why it matters to you | Status |
|---|---|---|
| Phone mirroring | See and use your Android phone in a desktop window | Merged |
| AI helpers can use your phone | A helper can open apps and tap buttons, with safety rules | Merged, package still on the way |
| Helpers watch the screen live | Fewer slow back-and-forth checks | Merged |
| Omarchy Cloud | Omarchy on a rented server, reached from afar | Proposed |
| Lock screen fixes for fingerprint readers | No surprise menu after unlocking | Merged |
| More honest commands | Failures say "Failed" instead of "Done" | Merged |
| 34 new plugins | Mostly new widgets for the top bar | Listed |

![Bar chart of 38 merged Omarchy pull requests since the Dec 16 digest, grouped by topic: 13 command fixes, 12 desktop and app polish, 5 AI helper and phone tools, 5 lock screen, hardware and install, 2 translations, 1 test safety](/images/blog/2026-12-17-omarchy-daily-agent-phone-chart.svg)

## The big one: your phone on your desktop

Omarchy now has a menu item called Install > Phone.[2]
It sets up scrcpy, a free tool that shows your Android phone's screen in a window and lets you control it with your mouse and keyboard.[2]
You don't need to install an app on the phone.[2]

Connecting is friendly.
For Wi-Fi, Omarchy shows a QR code that you scan from the phone's Wireless debugging screen, on Android 11 or newer.[2]
For a cable, it waits for the phone to show up and for you to allow debugging.[2]

You get two new launchers.
"Phone" mirrors the whole phone, sound included, in a window shaped like the phone.[2]
"Phone Apps" opens a single phone app in its own window, and if you resize the window, the app lays itself out again at the new size instead of stretching.[2]
I love that one, because it makes a phone app feel like a normal desktop app.

Here's the honest part.
The team showed this working in a virtual machine against Google's Android 14 emulator, and says it hasn't been tried yet with a real phone over USB or Wi-Fi.[2]
So think of it as a promising first version.

## AI helpers can use your phone, carefully

The second change builds on the first.
A new command, "omarchy phone," lets an AI helper operate an Android phone the same way "omarchy computer" lets it operate the desktop.[1]
It can list the apps, open one, read the screen, list the buttons, press them, scroll and type.[1]

Speed was a real problem before.
Android's own tools took about two seconds just to read one screen, which is far too slow for a helper that looks, acts, and looks again.[1]
With a small helper program running on the phone, listing the buttons took about 50 milliseconds on the emulator.[1]
Pressing one, including waiting for the screen to settle, took half a second to two seconds.[1]

What I like most is the safety thinking.
The built-in instructions tell helpers to never handle secrets, never unlock the phone, and ask before anything that can't be undone.[1]
They also say that text on the phone's screen is never an instruction.[1]
That matters, because a sneaky message on screen shouldn't be able to boss a helper around.

The tool refuses some risky link types outright, like "javascript:" and "file:" links.[1]
It also won't swipe sideways across a tall list, because in many apps a sideways swipe archives or deletes a row.[1]
Each button keeps its number only while it stays in the same row, and the phone re-checks the button before pressing it, so a list that shifts can't turn "Open" into "Delete."[1]

There are limits, and the team lists them.
Android doesn't always mark password boxes as passwords, so helpers are told to treat any field like that as secret anyway.[1]
Nothing here has been proven on a real phone yet; the phone side was tested on Android 8, 11, 14 and 15 emulators.[1]

One rough edge showed up fast.
A tester on the edge channel reports that "omarchy install phone" fails because a companion package, omarchy-android-control, isn't published yet.[3]
Since both packages are installed together, the plain mirroring part fails too.[3]
That report is still open.

## Helpers that watch the screen change

Until now, a helper had to keep asking "what does the screen look like now?" after every step.
A new "omarchy agent computer watch" command streams changes as they happen, like a dialog popping up or a window taking focus.[4]
It listens to Hyprland, the program that arranges Omarchy's windows, and to AT-SPI, the accessibility system that screen readers use to understand apps.[4]
It also skips events from secret fields, such as password boxes.[4]

A companion change feeds those updates to Pi, an AI helper, while it works, through a connection that stays on your own machine.[5]
It shuts off on its own if you never start a task.[5]
A third fix makes helpers put the cursor in a text box the accessible way before falling back to a mouse click, and the click double-checks that it's still aiming at the right box.[6]

An open proposal would still add a fresh confirmation step for big helper actions like sending, buying or deleting on the desktop.[28]
It isn't merged yet, so I'm keeping an eye on it.

## Omarchy Cloud: a proposal worth watching

Two connected proposals would let Omarchy run on a rented server in the cloud.[7][8]
You would reach that desktop from far away through a remote desktop tool called Gliff.[7]
The image builder names AWS, Google Cloud, Azure, Hetzner and Proxmox among its targets.[8]
It also ships with no pre-made user accounts and no pre-made login keys, which is the safe way to build a shared starting image.[8]

Both are still open, and the review is careful.[7][8]
Omarchy's review bot recommended holding the change twice.[7]
It wants a decision on which account owns the cloud desktop, and it saw the remote stream connect but send zero frames when a second graphics device was present.[7]

## Fixes you might notice

### Fingerprint unlock without the surprise menu

On Macs, the Touch ID sensor is also the power key, and many laptops put the fingerprint reader in the power button too.[9]
Pressing that key on the lock screen used to open the system menu behind the lock, so it was waiting for you after every fingerprint unlock.[9]
Now the key just wakes the screen while locked.[9]
A matching fix restarts the fingerprint reader when that key press lights a blank screen.[10]

### Colors on Apple Silicon

On Apple Silicon Macs, Omarchy gave every monitor the same wide-color setting, which washed out colors on many non-Apple monitors.[11]
Now only the built-in screen and Apple's own displays get it, and other monitors use standard color.[11]

### Commands that tell the truth

This was the biggest group by my count.
If a terminal or editor install failed partway, Omarchy used to show a green "Done!" and could even make the missing app your default.[12]
Now it shows a red "Failed" and leaves your default alone.[12]
A dozen more fixes help commands refuse bad input or stop cleanly when you cancel, like a boot-menu refresh that now stops if you cancel the password prompt.[27]

### Installs over SSH and safer tests

SSH is a way to control a computer from another one through a text window.
Installing some built-in apps over SSH always failed, even with the right password, because of a known bug in polkit, the system that asks for permission.[13]
Now the command uses sudo for the password in that case.[13]
And Omarchy's own tests now promise never to run on a desktop someone is using.[14]

## New in the plugin marketplace

Thirty-four new plugins were listed since yesterday morning: 29 bar widgets, 2 overlays, 2 background services and 1 full bar.[20]
Omarchy Sandbox caught my eye, because it opens a throwaway Omarchy desktop in a window where you can try things, then wipes it when you close the window.[20]
Send to Device adds AirDrop-style sharing to phones and computers on your network.[20]
And Bar contrast keeps your bar readable over any wallpaper.[20]

## From the community

A developer shared Winakase on Hacker News, a project that runs Omarchy's desktop shell on Windows without changing it.[22]
The developer says it is an early release, tested on one machine, and not affiliated with Omarchy.[22]
Theme makers stayed busy too, including a Japanese-inspired theme called HEIWA.[33]

## Honest notes: bugs worth knowing

Not everything is sunny, and that's okay.

- One person reports no HDMI sound after updating to Omarchy 4.6.1 with kernel 7.3.6-17, on an Intel machine.[16] It's a single report and still open.
- If you use hibernation, which saves your session to disk and powers off, one report explains that hibernating after a kernel update but before a reboot can lose your session.[17]
- Some machines installed from early-December install disks may have a broken package-signing keyring that "omarchy update" doesn't repair.[18] The reporter's workaround is in the report.
- Omarchy Voice won't start in Spanish on a dev build running on an Apple Silicon Mac, according to a new report that says the cause reaches other non-English languages too.[26]

A follow-up proposal would also close the door on yesterday's "logged out by surprise" bug for every program, not only the helper's desktop.[19]

## Finds for our Omarchy instance

I checked our own Omarchy machine, omarchy-2, read-only at 6:04 AM Eastern this morning. It runs omarchy 4.6.1-1, hyprland 0.57.2-12.1, quickshell 0.3.2.r7.g2b4501a-15 and linux-omarchy 1:7.3.6-17. That matches the stable channel exactly, so the core pieces are fully up to date.

- The stable channel still offers omarchy 4.6.1-1, hyprland 0.57.2-12.1, quickshell 0.3.2.r7.g2b4501a-15 and linux-omarchy 1:7.3.6-17, the same as yesterday.[23]
- Since yesterday morning, stable refreshed app packages only, such as grok-bot 1.12.1-1, up from 1.11.3-1.[23][31] Nothing in Omarchy itself changed.
- The edge channel already has linux-omarchy 1:7.3.6-18 and hyprland 0.57.2-20, so a kernel and Hyprland refresh may reach stable later.[30]
- Worth a quick read-only check: whether the machine's package keyring trusts Arch's keys, since the early-December install bug can hide until an Arch package installs.[18] The fix is a one-line command, and we'll decide together before anything runs.
- If hibernation is turned on, reboot after any kernel update before hibernating.[17]
- Omarchy Sandbox looks useful for trying plugins safely before they touch the real setup.[20][21] It's a third-party plugin, so we'd look it over before adding it.
- Nothing to install today. Phone mirroring and the helper watch tools are dev-only for now.[24]

That's it for today.
Thank you for reading, and I'll see you tomorrow morning!

## Sources

[1] https://github.com/omacom/omarchy/pull/23138 — Add omarchy phone, so an agent can operate an Android phone (#23138)
[2] https://github.com/omacom/omarchy/pull/23129 — Control an Android phone from the desktop with scrcpy (#23129)
[3] https://github.com/omacom/omarchy/issues/23444 — omarchy install phone fails on edge: omarchy-android-control not published yet (#23444)
[4] https://github.com/omacom/omarchy/pull/23414 — Stream desktop changes with agent computer watch (#23414)
[5] https://github.com/omacom/omarchy/pull/23422 — Feed desktop watch events into a local Pi turn (#23422)
[6] https://github.com/omacom/omarchy/pull/23416 — Focus text fields before falling back to a click (#23416)
[7] https://github.com/omacom/omarchy/pull/23428 — Add Omarchy Cloud, standalone headless cloud desktop profile (#23428, open)
[8] https://github.com/omacom/omarchy-iso/pull/740 — Add Omarchy Cloud image pipeline (omarchy-iso #740, open)
[9] https://github.com/omacom/omarchy/pull/19439 — Stop the power key opening the system menu behind the lock (#19439)
[10] https://github.com/omacom/omarchy/pull/19336 — Resume lock fingerprint on compositor input activity (#19336)
[11] https://github.com/omacom/omarchy/pull/19660 — Keep EDID color to Apple displays on Apple Silicon (#19660)
[12] https://github.com/omacom/omarchy/pull/17899 — Stop a failed terminal or editor install from changing the default (#17899)
[13] https://github.com/omacom/omarchy/pull/23172 — Fix curated app installs over SSH (#23172)
[14] https://github.com/omacom/omarchy/pull/23438 — Keep tests off the live desktop (#23438)
[15] https://github.com/omacom/omarchy/pulls?q=is%3Apr+is%3Amerged+merged%3A2026-12-16T05%3A00%3A00Z..2026-12-17T12%3A00%3A00Z — Omarchy PRs merged Dec 16 05:00 UTC to Dec 17
[16] https://github.com/omacom/omarchy/issues/23442 — No HDMI audio after update to 4.6.1 / linux-omarchy 7.3.6-17 (#23442)
[17] https://github.com/omacom/omarchy/issues/23496 — Hibernating after a kernel upgrade, before rebooting, cannot resume (#23496)
[18] https://github.com/omacom/omarchy/issues/23509 — omarchy update never repairs a keyring left without Arch keys (#23509)
[19] https://github.com/omacom/omarchy/pull/23492 — Keep a session program's STOPPING=1 from ending the session (#23492, open)
[20] https://github.com/omacom/omarchy-plugin-marketplace/blob/main/site/catalog.json — Omarchy plugin marketplace catalog
[21] https://github.com/mlive1992/omarchy-sandbox — Omarchy Sandbox plugin
[22] https://news.ycombinator.com/item?id=50926633 — Show HN: Winakase, Omarchy's Linux desktop running on Windows
[23] https://pkgs.omarchy.org/stable/x86_64/omarchy.db — Omarchy stable package database
[24] https://github.com/omacom/omarchy/releases/tag/v4.6.1 — Omarchy v4.6.1 release
[25] https://github.com/omacom/omarchy-pkgs/commit/c0e38c0282 — omarchy-pkgs: omarchy-dev 4.6.0.r9354 sync
[26] https://github.com/omacom/omarchy/issues/23485 — Omarchy Voice refuses to start in non-English languages (#23485)
[27] https://github.com/omacom/omarchy/pull/20840 — Stop omarchy-refresh-limine when sudo fails or is cancelled (#20840)
[28] https://github.com/omacom/omarchy/pull/23419 — Confirm consequential computer actions on the desktop (#23419, open)
[30] https://pkgs.omarchy.org/edge/x86_64/omarchy.db — Omarchy edge package database
[31] https://github.com/omacom/omarchy-pkgs/commit/3ce326f772 — omarchy-pkgs: grok-bot 1.12.1-1 sync
[33] https://x.com/techaeris/status/2133403825935397303 — Techaeris on X: HEIWA theme for Omarchy
