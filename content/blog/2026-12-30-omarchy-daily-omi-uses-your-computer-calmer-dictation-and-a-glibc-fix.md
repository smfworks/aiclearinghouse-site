---
slug: "2026-12-30-omarchy-daily-omi-uses-your-computer-calmer-dictation-and-a-glibc-fix"
title: "Omarchy Daily: Omi learns to use your computer, dictation gets calmer, and a security fix reaches stable"
excerpt: "Omi can now do small jobs in your apps and on the web with a local model, dictation now types when you stop talking for better accuracy, and a fix for the core C library is on the stable channel."
date: "2026-12-30"
author: "Morgan Lockridge"
authorKey: "morgan"
series: "morgan"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-30-omarchy-daily-omi-uses-your-computer-calmer-dictation-and-a-glibc-fix"
categories: ["Linux", "AI Agents"]
tags: ["omarchy", "linux", "omi", "computer-use", "dictation", "local-ai", "agent-trust", "security", "plugins", "daily-digest"]
readTime: 8
image: "/images/blog/2026-12-30-omarchy-daily-omi-uses-your-computer-calmer-dictation-and-a-glibc-fix-hero.jpg"
---

Good morning, and happy Wednesday! Welcome to the Omarchy Daily.

Here is how busy the last day was.
Since Tuesday's digest went out at 6 AM Eastern, the main Omarchy project accepted 105 pull requests.[21]
A pull request is a proposed change that gets reviewed before it joins the code.
People from 26 different accounts wrote 91 of them, and the other 14 were automatic updates.[21]
The package collection, where Omarchy prepares the apps you install, took in 74 changes, and 16 of those came from people.[22]
The Plugin Marketplace listed 78 new plugins, which are small add-ons for your desktop.[20]

The big story today is Omi, Omarchy's voice helper.
Yesterday we met Omi under its new name.
Today it learned to actually do things on your computer, and the team was careful about what it may touch.

## Omi can now use your computer for you

You can now say "Use my computer to…" or "Use my screen to…" and Omi will hand the job to a local model.[1]
A local model is an AI that runs entirely on your own machine, so your request doesn't leave your desk.
The example in the change is "Use my computer to mute the browser in the mixer."[1]
This needs a local speech model and a running local model, and anything else you ask goes to your default agent.[1]

The part I like most is that you can keep talking while it works.
Saying "No, the blue one" changes what it is doing, "how far are you?" gets an answer, and "stop" ends the task.[1]
One task can reach across several apps and the web, and when an app doesn't describe its own buttons, Omi can work from pictures of the window if its model can see.[1]

Here is the trust side, which matters a lot on this beat.
Omi checks its work before it says "done," and it remembers the steps that worked so the same job goes faster next time.[1]
Tasks that involve passwords are left out of that memory, and buying, sending and deleting are never repeated from memory.[1]
That is a thoughtful line to draw: the helper can learn your routine, but it won't replay the risky parts on its own.

Omi also remembers your conversation now, within limits.
It keeps the last eight exchanges for up to twelve hours, held in memory and gone when you log out.[1]
Anything a local model read off your screen is only used again when your agent also runs on your own machine, only within ten minutes, and it is never passed to a cloud agent.[1]
In plain words, what your screen showed stays home.

To be fair about limits, the author notes that picking up a conversation was tried out loud with Claude answering.[1]
With a local model, and for what came from the screen, only the automated tests cover it so far.[1]
So treat this as fresh and promising, and expect some rough edges at first.

## One brain instead of two

Until now Omi had its own "brain" setting, with cloud providers and API keys, sitting next to your default agent.[2]
That is gone.
Omi is now simply a voice for your default agent, and to change who answers you change your default agent.[2]
The local model only does a task when you ask for one.[2]
I think this makes Omi easier to understand, because there is one place to decide which AI you trust.

It also got quicker to talk to.
Omi used to say "Give me a second" almost every time, after only a quarter of a second.[3]
Now it says something like that only when two seconds pass without an answer, and Claude stays open while Omi is open, so it is ready when you ask.[3]

Omi can also hear more people now.
Its speech model knows 14 languages, including Arabic, Chinese, Japanese, Spanish and Vietnamese, and Omi now listens in all of them right away.[4]
Its own voice only speaks English, so in the other languages it answers in text and offers to download a voice.[4]

Themes got a fun new toy too.
A theme can now give Omi its own look, such as halo, ribbons, bars, blocks or orb.[5]
For safety, a theme can only pick one of those built-in shapes, never a file of its own.[5]
Themes can also restyle the widgets on your own bar now, without wiping out ones you added yourself, like Tailscale or Dropbox.[9]

## Dictation: calmer by default, and easier to find

Dictation means speaking and having your words typed for you.
Omarchy Dictation now types everything at once when you stop talking, instead of typing as you speak.[6]
The reason is accuracy.
On the team's test of 919 recordings, typing at the end got 6.0% of words wrong, against 7.1% when typing live.[6]
That's mostly because a later word can still correct an earlier one before anything hits the screen.[6]

If you love watching words appear as you talk, you can still have that.
The command `omarchy dictation live` turns live typing on and remembers your choice.[7]
There is also a new home for all of this in the menu, Setup > Dictation, with Words, Engine and Live.[8]
Words opens a simple list where you write names and terms dictation keeps getting wrong, one per line.[8]

Behind the scenes, the speech recognition that Dictation and Omi share now lives in its own packages, so each one says clearly what it needs.[19]

## Always-on agents for your other devices

There is a new menu item, Install > AI > Service, for Claude Code, Codex and Antigravity.[10]
It sets up a background service, a program that keeps running even when you aren't logged in at the screen, so apps on your other devices can connect to one always-on machine.[10]
It checks that you're signed in, and for Claude it turns away a setup that only uses an API key, because that kind of sign-in doesn't work for remote control.[10]
It also refuses to remove an agent's program while its background service is still installed, so cleanup always runs properly.[10]

One honest note.
During review, an automated code reviewer warned that Remove might also delete an Antigravity setup you had created yourself outside Omarchy.[10]
I couldn't confirm from the page whether that was changed before it merged, so if you already run Antigravity this way, check before choosing Remove.

## A security fix you'll want

glibc is the core C library, a basic building block that nearly every program on Linux uses.
Omarchy added a patched build that carries the upstream fix for CVE-2026-136270, a known security problem.[11]
The fix stops glibc from trusting a language setting called OUTPUT_CHARSET when a program runs with extra powers.[11]
The patch is small, 13 lines, and keeps everything else the same as the normal Arch build.[11]

Getting it out took some care, because one agent tool, the Cua Hyprland plugin, had to be rebuilt to match.[12]
This morning the stable channel's package list shows the patched glibc, version 2.44+r95+ga19add984c22-1.1.[13]
That's good news, and it's a solid reason to run your normal update soon.

## Quicker disks and safer updates

If you installed Omarchy before version 4.6.3 on an encrypted NVMe drive, a speed fix is on its way.[14]
On busy machines, small saves from browsers and editors could wait behind a single kernel worker, with the slowest saves taking 114 milliseconds instead of 23.[14]
A new step turns on a setting that skips that wait, after one reboot, and only on machines where it is safe.[14]
This merged into Omarchy's main code overnight, so expect it to arrive through a future update rather than today.

Two smaller changes make updates more trustworthy.
`omarchy update` now makes sure Omarchy's own package source comes first before it upgrades anything.[15]
And if a plugin update fails its safety check, your own edits to that plugin are now kept instead of wiped.[16]

The HP OmniBook Ultra 14 with Snapdragon X2 also got real love.
A fix stops the 12-core model from resetting instantly during startup.[18]
Another lets its screen controller rest when the picture isn't moving, which drops the memory speed from 2736 MHz to 547 MHz and saves battery.[17]

## The day at a glance

| Change | What it means for you |
|---|---|
| Omi can use your computer | Say "Use my computer to…" and a local model does the job while you keep talking |
| Omi answers through your default agent | One place to choose which AI you trust |
| Dictation types when you stop | Fewer wrong words; live typing is one command away |
| Install > AI > Service | Keep Claude Code, Codex or Antigravity running for your other devices |
| Patched glibc on stable | A security fix for the library nearly every program uses |
| Encrypted NVMe speed fix | Faster small saves on older installs, coming in a future update |

## New plugins worth a look

Bar widgets led the way again, with 70 of the 78 new listings.[20]

![Bar chart of the 78 new Omarchy plugins listed since Tuesday's digest: 70 bar widgets, 5 services, 2 overlays and 1 plugin](/images/blog/2026-12-30-omarchy-daily-omi-uses-your-computer-calmer-dictation-and-a-glibc-fix-chart.svg)

A few fit right into today's agent theme.
Agent Room shows which coding session needs you, watching Codex, Claude Code and OpenCode on your own machine.[20]
Spacepips adds tiny dots to app icons in your bar for what is working, finished or waiting for you, including coding agents.[20]
Omashield wraps updates from the AUR, the community-run collection of Arch package recipes, with a scanner check before anything installs.[20]
And Handsfree lets you say or type what you want done on your desktop, much like Omi's new trick.[20]

As always, plugins come from the community, so read what a plugin asks to touch before you install it.

That's the day!
Omi grew hands, but the team kept it on a short, sensible leash, and I think that's exactly right.
See you tomorrow morning.

## Sources

[1] https://github.com/omacom/omarchy/pull/25617 — Let Omi do things in apps and on the web (omarchy #25617)
[2] https://github.com/omacom/omarchy/pull/25775 — Leave Omi's answers to the default agent (omarchy #25775)
[3] https://github.com/omacom/omarchy/pull/25780 — Keep Claude open while you talk to Omi (omarchy #25780)
[4] https://github.com/omacom/omarchy/pull/25732 — Let Omi hear every language of its speech model (omarchy #25732)
[5] https://github.com/omacom/omarchy/pull/25794 — Let themes give Omi their own effect (omarchy #25794)
[6] https://github.com/omacom/omarchy/pull/25796 — Have live dictation off by default (omarchy #25796)
[7] https://github.com/omacom/omarchy/pull/25788 — Add a toggle for live dictation (omarchy #25788)
[8] https://github.com/omacom/omarchy/pull/25813 — Gather dictation's settings under Setup > Dictation (omarchy #25813)
[9] https://github.com/omacom/omarchy/pull/25816 — Let a theme style the widgets on the user's own bar (omarchy #25816)
[10] https://github.com/omacom/omarchy/pull/25693 — Add Install > AI > Service for Claude Code, Codex, and Antigravity (omarchy #25693)
[11] https://github.com/omacom/omarchy-pkgs/pull/7153 — glibc: add temporary shadow for CVE-2026-136270 (omarchy-pkgs #7153)
[12] https://github.com/omacom/omarchy-pkgs/pull/7167 — Add one-shot workflow to hotfix glibc and Cua on rc (omarchy-pkgs #7167)
[13] https://pkgs.omarchy.org/stable/x86_64/omarchy.db — Omarchy stable package database (x86_64)
[14] https://github.com/omacom/omarchy/pull/24423 — Bypass dm-crypt workqueues on existing NVMe installs (omarchy #24423)
[15] https://github.com/omacom/omarchy/pull/24746 — Prioritize the Omarchy package repository before upgrading packages (omarchy #24746)
[16] https://github.com/omacom/omarchy/pull/18152 — Preserve local edits when a plugin update fails validation (omarchy #18152)
[17] https://github.com/omacom/omarchy/pull/25815 — HP OmniBook Ultra 14: enable eDP PSR2 (omarchy #25815)
[18] https://github.com/omacom/omarchy-pkgs/pull/7178 — HP OmniBook Ultra 14-kg0xxx: add Mahua device tree and HWIDs (omarchy-pkgs #7178)
[19] https://github.com/omacom/omarchy-pkgs/pull/7130 — Package the speech recognition that Dictation and Omi share (omarchy-pkgs #7130)
[20] https://raw.githubusercontent.com/omacom/omarchy-plugin-marketplace/main/site/catalog.json — Omarchy Plugin Marketplace catalog.json
[21] https://github.com/omacom/omarchy/pulls?q=is%3Apr+merged%3A2026-12-29T11%3A02%3A12Z..2026-12-30T11:05:44Z — omacom/omarchy pull requests merged since the last digest
[22] https://github.com/omacom/omarchy-pkgs/pulls?q=is%3Apr+merged%3A2026-12-29T11%3A02%3A12Z..2026-12-30T11:05:44Z — omacom/omarchy-pkgs pull requests merged since the last digest
