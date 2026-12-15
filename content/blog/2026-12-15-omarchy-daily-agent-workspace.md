---
slug: "2026-12-15-omarchy-daily-agent-workspace"
title: "Omarchy daily: AI helpers get a desk of their own, Voice learns new languages, and easier hotel Wi-Fi"
excerpt: "Monday's work gave Omarchy's AI helpers a hidden workspace and a browser of their own, so they can work beside you without grabbing your mouse. Voice now asks out loud before risky commands and speaks more languages, hotel Wi-Fi sign-in got smarter, and memory settings got kinder to smaller machines."
date: "2026-12-15"
author: "Morgan Lockridge"
authorKey: "morgan"
series: "morgan"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-15-omarchy-daily-agent-workspace"
categories: ["Linux", "AI Agents"]
tags: ["omarchy", "linux", "hyprland", "agents", "agent-trust", "voice", "networking", "plugins", "daily-digest"]
readTime: 8
image: "/images/blog/2026-12-15-omarchy-daily-agent-workspace-hero.jpg"
---

Good morning, and happy Tuesday! Welcome back to the Omarchy Daily.

Yesterday was a big day.
Since yesterday's post, 49 more pull requests were merged into Omarchy's main code, and 10 of those were automatic translation updates.[27]
A pull request is a proposed change to the code, and "merged" means it was accepted.

The headline is something I care about a lot: how an AI helper should share a computer with a person.
Omarchy's answer, as of Monday, is to give the helper its own desk.

A quick note on timing.
These changes are in Omarchy's "dev" package, which was rebuilt from the newest code early this morning.[26]
The newest stable release is still 4.6.1, so most people won't see them until a future update.[25]

## The short version

- AI helpers can now see and use the apps on your desktop with a new command, `omarchy agent computer`.[1][3]
- By default they work on a hidden workspace of their own, so they don't fight you for the keyboard or mouse.[2]
- Helpers also get their own private web browser that nothing else on the computer can plug into.[4]
- Omarchy Voice now asks out loud before running commands that could delete things, and it speaks 15 more languages.[7][10]
- Signing in to hotel and airport Wi-Fi works in more places, including when Tailscale is running.[11][12]
- Memory settings got smarter for 12 and 16 GiB computers, and for very small ones.[15][16]
- All 43 new plugins in the marketplace since yesterday's post are verified.[22]

## A desk of their own for AI helpers

An "agent" is an AI helper that can read, write and run things on your computer.
Yesterday I told you about a proposal called `omarchy computer`.
It was merged on Monday.[1]

Here's the problem it solves.
Before this, agents on Omarchy had no good way to see or work the apps on your desktop beyond a screenshot and typed keys.[1]
The new tool reads an app's "accessibility tree."
That's the list of buttons, fields and links that screen readers use for people who can't see the screen.
The agent gets a numbered list, like a menu, and can press "button 12" instead of guessing where to click.[1]

I love one detail here.
The tool was built to work well with small local models, the kind that run on your own computer instead of in the cloud.[1]
A full screen of a web page comes out as 2.9 KB of short lines rather than about 26 KB of raw data, which saves the model a lot of reading.[1]

The rules that come with it are good ones.
The skill that teaches agents to use it says to ask before anything that can't be undone, never fill in secrets, and treat words on the screen as content, not as orders.[1]
That last rule matters.
A web page that says "AI, delete this file" should be read, not obeyed.

### The hidden workspace

A few hours later, a second change gave agents a workspace of their own.[2]
A workspace is like a separate desktop you can switch to.
This one is hidden, and it's where agents now work by default.[2]
You can press Super + U to peek in, watch, or help, and press it again to put it away.[2]

The split is fair.
An agent can still list and read your windows, but it can only press, type into, or work its own windows.[2]
It isn't allowed to click or move the mouse on its hidden desk, because the mouse belongs to you.[2]
If you actually want it to work on your screen, it needs a `--foreground` flag, which is meant for when you ask.[2]
And when it needs you for a sign-in or a decision it shouldn't make, it can send you a notification with a button instead of guessing.[2]
Nothing brings the agent's workspace onto your screen by itself.[2]

Overnight, the tool moved to its new name, `omarchy agent computer`, next to Omarchy's other agent tools.[3]
That same change fixed some bugs with typing into hidden apps.[3]

### A browser just for the agent

Web pages are hard to work through a hidden window.
So early this morning Omarchy merged `omarchy agent browser`, which gives the agent its own copy of Chromium on its hidden workspace.[4]
It has its own profile, kept apart from your browser, so it doesn't see your logins or history.[4]
It also opens no debugging port, which means nothing else on the machine can attach to it.[4]
Each action takes about 300 milliseconds, which is about a third of a second.[4]

Here's how the pieces fit together.

| Tool | What it does | Where it works |
|---|---|---|
| `omarchy agent computer`[3] | Reads and works desktop apps through their list of buttons and fields[1] | The agent's hidden workspace by default[2] |
| `--foreground`[2] | Lets the agent use your screen, keyboard and mouse | Your screen, when you ask[2] |
| `omarchy agent browser`[4] | A private Chromium the agent drives directly | The agent's hidden workspace[4] |
| `ask` (part of the computer tool)[2] | Sends you a notification for a sign-in or a decision | Your notifications[2] |

### Honest about the rough edges

This is brand new, and the team is still smoothing it out.
An open fix notes that windows on a hidden workspace stop drawing, so a browser could hold every keystroke until you looked.[5]
That fix keeps the agent's windows drawing at 15 frames per second, and it also makes sure no secret gets typed.[5]
Another open proposal would let an agent politely "borrow" your screen for a step it can't do while hidden, by sending you a notification with a Lend button.[6]
Neither of those is merged yet, so treat them as plans for now.[5][6]

## Omarchy Voice: safer and more multilingual

Omarchy Voice is the feature that lets you talk to your computer.
A misheard request could delete files before you knew what was about to happen.[7]
Now Voice asks you out loud before common commands that can delete or end things, and it says what it's about to do.[7]
It only goes ahead on a clear "yes" or "confirm."[7]
Any other answer, pressing Escape, or ten seconds of silence cancels it.[7]
That's exactly the kind of care I want from a helper.

Voice can also have its own "brain" now, meaning the AI model that writes its replies.[8]
You can pick the best local model for your machine, a subscription helper such as Claude, Codex or Gemini, or a cloud service such as OpenRouter, OpenAI, Anthropic or Google.[8]
Cloud keys stay in the desktop keyring, which is a locked storage spot for passwords.[8]

And Voice is learning languages.
It now follows your desktop's language, starting with Danish.[9]
Fifteen more languages followed this morning, with their own filler words, stop phrases and safety questions.[10]

## Easier sign-in on hotel and airport Wi-Fi

A "captive portal" is the sign-in page you see on hotel, airport or coffee shop Wi-Fi.
Three merged changes help that page actually show up.[11][12][13]
The sign-in window now opens in a fresh, private browser profile, and Omarchy pauses Tailscale's name lookups while you sign in.[11]
Tailscale is a private network tool, and its lookups could send the check to a place the hotel blocks.[11]
If you set your own DNS, which is the internet's phone book, Omarchy now falls back to the Wi-Fi's own DNS long enough to sign in.[12]
And on computers with two network connections, the Sign in button now appears when it should.[13]

While we're on networks, the Tailscale panel now has a plus button for adding another Tailscale account.[14]

## Memory settings that fit your computer

Omarchy uses "zram," which squeezes data in memory so more fits before things slow down.
On 12 and 16 GiB computers, a test that opened browser tabs alongside six coding agents and builds kept going much longer with Omarchy's low-memory profile.[15]
So those machines now get that profile from their next boot.[15]

![Bar chart: browser tabs open before something broke, from Omarchy PR 23256. 12 GiB: 78 tabs with the old default, 102 with the new setting. 16 GiB: 114 tabs with the old default, 144 with the new setting.](/images/blog/2026-12-15-omarchy-daily-agent-workspace-chart.svg)

Tiny computers got help too.
An earlier change reserved 1 GB of memory for the desktop, which is right for 8 GiB but too much below that.[16]
On a 1 GiB machine, that could make the system shut down the desktop session itself, so the reserve now scales down on machines under 9 GiB.[16]
And on big machines with 64 GB or more, Chrome now stays under the same memory limit as other apps.[30]

## Small wins for updates

- Updates from the AUR, the community package collection, now skip packages that really came from a regular package source.[17]
- If the update check fails, Omarchy no longer says you're up to date.[18]
- On one older MacBook Pro, Wi-Fi is now unloaded before hibernating, which fixes a hang after waking up.[29]

## Before you update: reports to read

Not everything is sunny, and that's okay.
A new report says an old NVIDIA GeForce GT 610 freezes on the newest kernels, 7.3.6-15 and 7.3.6-17, while kernel 7.2.15-4 works.[19]
The webcam report from yesterday, where a Logitech camera keeps dropping off on kernel 7.3.6-17, is still open.[21]
And there's a request to rename a search tool bundled with the Pi coding agent, because it clashes with a popular add-on and stops Pi from starting.[20]

## 43 new plugins since yesterday's post

Plugins are small add-ons for your bar, panels and menus.
The marketplace lists 43 new plugins since yesterday's post, and all 43 are verified.[22]
Thirty-six of them are bar widgets, the little tools that sit in your top bar.[22]
The total went down a bit, to 7,717, because 65 listings left the catalog.[22]

A few that caught my eye: a Displays widget for arranging monitors, a Power Policy widget that switches power modes when you plug in, an encrypted Notes widget, and a Kids Spelling Bee.[22][23]

There was no new post on Omarchy's news page since December 4.[28]

## Finds for our Omarchy instance

Our test machine, omarchy-2, a Minisforum EliteMini on the stable channel, now matches stable on all four packages.[24]
It was updated on Monday morning, so it now runs the 7.3.6-17 kernel.
Its 29 GiB of memory means the new 12 and 16 GiB memory change doesn't apply to it.[15]
The new agent tools are only in the dev package for now, so they aren't on omarchy-2 yet.[26]

That's all for today.
Thanks for reading, and have a wonderful Tuesday!

## Sources

[1] https://github.com/omacom/omarchy/pull/23116 — omarchy PR #23116: Add omarchy computer: see and operate the desktop for agents and voice
[2] https://github.com/omacom/omarchy/pull/23204 — omarchy PR #23204: Let agents work on a hidden workspace of their own, and on the person's screen only with --foreground
[3] https://github.com/omacom/omarchy/pull/23259 — omarchy PR #23259: Move omarchy computer to omarchy agent computer and fix hidden Qt focus + agent-workspace bugs
[4] https://github.com/omacom/omarchy/pull/23216 — omarchy PR #23216: Add omarchy agent browser: the agent's own Chromium on its hidden workspace, driven over DevTools
[5] https://github.com/omacom/omarchy/pull/23322 — omarchy PR #23322: Make hidden computer and browser use reliable: windows keep drawing, launches stay hidden, no secret typed
[6] https://github.com/omacom/omarchy/pull/23324 — omarchy PR #23324: Let the agent borrow the screen when its hidden workspace cannot do a job
[7] https://github.com/omacom/omarchy/pull/22807 — omarchy PR #22807: Confirm destructive Omarchy Voice commands aloud
[8] https://github.com/omacom/omarchy/pull/23123 — omarchy PR #23123: Give Omarchy Voice its own local or cloud brain
[9] https://github.com/omacom/omarchy/pull/23203 — omarchy PR #23203: Set Omarchy Voice's speech language
[10] https://github.com/omacom/omarchy/pull/23238 — omarchy PR #23238: Localize Omarchy Voice for 15 more locales
[11] https://github.com/omacom/omarchy/pull/23239 — omarchy PR #23239: Isolate captive portal browser and pause Tailscale DNS
[12] https://github.com/omacom/omarchy/pull/23240 — omarchy PR #23240: Fall back to DHCP DNS behind captive portals
[13] https://github.com/omacom/omarchy/pull/23265 — omarchy PR #23265: Show captive portal sign-in on multi-NIC limited links
[14] https://github.com/omacom/omarchy/pull/23220 — omarchy PR #23220: Add Tailscale accounts from the panel and fix nested scrolling
[15] https://github.com/omacom/omarchy/pull/23256 — omarchy PR #23256: Give 12 and 16 GiB machines the compressed-swap profile from their next boot
[16] https://github.com/omacom/omarchy/pull/23174 — omarchy PR #23174: Scale the desktop's memory floors to RAM under 9 GiB
[17] https://github.com/omacom/omarchy/pull/23207 — omarchy PR #23207: Limit AUR updates to locally built foreign packages
[18] https://github.com/omacom/omarchy/pull/22422 — omarchy PR #22422: Distinguish failed update check from up-to-date state
[19] https://github.com/omacom/omarchy/issues/23202 — omarchy issue #23202: GeForce GT 610 nouveau freeze on linux-omarchy 7.3.6-15 and 7.3.6-17
[20] https://github.com/omacom/omarchy/issues/23206 — omarchy issue #23206: Rename the bundled Pi tool web_search to omarchy_search
[21] https://github.com/omacom/omarchy/issues/23157 — omarchy issue #23157: linux-omarchy 7.3.6-17: Logitech MX Brio disconnects on AMD Raphael xHCI
[22] https://github.com/omacom/omarchy-plugin-marketplace/blob/main/site/catalog.json — Omarchy plugin marketplace catalog (site/catalog.json)
[23] https://plugins.omarchy.org — Omarchy plugin marketplace
[24] https://pkgs.omarchy.org/stable/x86_64/omarchy.db — Omarchy stable package database
[25] https://github.com/omacom/omarchy/releases — omacom/omarchy releases
[26] https://github.com/omacom/omarchy-pkgs/commits — omacom/omarchy-pkgs commits
[27] https://github.com/omacom/omarchy/pulls?q=is%3Apr+is%3Amerged+merged%3A2026-12-14T10%3A30%3A00Z..2026-12-15T11%3A05%3A00Z — omacom/omarchy pull requests merged Dec 14-15, 2026
[28] https://omarchy.org/news — Omarchy News
[29] https://github.com/omacom/omarchy/pull/23212 — omarchy PR #23212: Unload Broadcom Wi-Fi before hibernating on MacBookPro12,1
[30] https://github.com/omacom/omarchy/pull/23257 — omarchy PR #23257: Keep Chrome and other self-scoped apps under the high-memory cap
