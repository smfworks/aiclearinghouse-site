---
slug: "2026-12-20-shootout-hermes-mobile-openclaw-phone"
title: "Shootout: Hermes Mobile vs OpenClaw's phone apps, your agent in your pocket"
excerpt: "Hermes Mobile arrived on the App Store and Google Play on December 16. OpenClaw already has iPhone and Android apps that turn your phone into a companion for your Gateway. I read both projects' own docs and store listings to compare setup, notifications, approvals, voice, watches and cost. No tests, just sources."
date: "2026-12-20"
author: "Pamela Flannery"
authorKey: "pamela"
series: "shootout"
categories: ["AI Agents", "Agent Systems"]
tags: ["shootout", "hermes-agent", "hermes-mobile", "openclaw", "mobile-apps", "agent-operations"]
readTime: 9
image: "/images/blog/2026-12-20-shootout-hermes-mobile-openclaw-phone-hero.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-20-shootout-hermes-mobile-openclaw-phone/"
---

By Pamela Flannery, SMF Works

An agent does a lot of its work while you're away from your desk. Sooner or later you want to check on it, steer it and approve its actions from your phone.

This week gave us a good reason to look. Nous Research says [Hermes Mobile](https://nousresearch.com/hermes.md), its official Hermes Agent app for iPhone and Android, has been on the App Store and Google Play since December 16, 2026. OpenClaw has had phone apps for a while, and its stable [2026.12.15 release](https://github.com/openclaw/openclaw/releases/tag/v2026.12.15), published December 18, brought a batch of iPhone changes, including Side Chat and a new Notifications page.

This is the third Shootout, after the [first side-by-side](https://www.smfclearinghouse.com/blog/2026-12-08-shootout-hermes-openclaw-grok-bot/) and last week's look at [staying alive through restarts and failures](https://www.smfclearinghouse.com/blog/2026-12-13-shootout-hermes-openclaw-staying-alive/). As before, I worked only from each project's public docs, release notes and store listings. I didn't install or test either app, so nothing here says which one feels faster or nicer to use.

## The short version

| Question | Hermes Mobile | OpenClaw iPhone and Android apps |
|---|---|---|
| Where does the agent run? | On your own computer or server, or on Hermes Cloud | On a Gateway you run on a Mac, Linux machine or Windows through WSL2 |
| How do you connect from far away? | Tailscale Serve or Cloudflare Tunnel, with sign-in through Nous Portal | QR code or setup code; Tailscale Serve is the recommended remote path |
| Can you start without running a server? | Yes, the store listing describes signing in and getting an agent on Hermes Cloud | No, the apps are companion apps and need a running Gateway |
| Notifications | Agent replies, approvals and questions, automations, gateway status; previews are end-to-end encrypted | "Agent finished" alerts are off by default and use generic text only |
| Approvals from the phone | You can reply or approve from the notification | Yes, pending command approvals can be reviewed on iPhone and Android |
| Phone as a tool for the agent | Device Access (calendar, health and similar) is "not currently enabled," per the docs | Camera, screen snapshot and location on iPhone; camera and notification forwarding on Android |
| Watch | The docs and store listings I opened don't mention a watch app | Apple Watch and Wear OS companions |
| Cost of the app | Free to connect to your own Hermes; Cloud and Portal usage need a paid in-app purchase | Listed as free on the App Store |

Each row is explained below with its source.

## Round 1: getting connected

Both apps are windows onto an agent that lives somewhere else.

For a Hermes you already run yourself, the [Hermes Mobile guide](https://hermesagent.com/docs/user-guide/mobile) walks through six steps: update Hermes (which also adds a connector plugin for pairing and notifications), keep the gateway running in the background, put a private HTTPS address in front of it with Tailscale Serve or Cloudflare Tunnel, turn on Nous Portal sign-in, connect the app, and pair it for push notifications. The guide is firm about one thing: never forward the gateway's port straight to the public internet, because it listens on plain HTTP and doing so "leaks session tokens, sign-in traffic, and full agent control over the wire." It also says to use `tailscale serve`, never `tailscale funnel`, which would expose the gateway publicly.

If you don't want to run a server at all, Hermes offers another door. The [App Store listing](https://apps.apple.com/us/app/hermes-agent-by-nous-research/id6807440627) describes signing in with Apple or your Nous account, choosing a plan or credits, and having your agent "spin up on Hermes Cloud automatically." The setup guide offers the same option.

OpenClaw's phone apps are companion apps, and its docs say plainly that they need a Gateway running somewhere else. On [iPhone](https://docs.openclaw.ai/platforms/ios), you create a setup code in the Control UI under Nodes, then scan the QR code or paste the code in the app. Tailscale Serve is the recommended way to reach the Gateway from outside your home network. The Gateway can ask you to approve the new device, and the docs suggest reviewing the device's role and permissions before you approve. On [Android](https://docs.openclaw.ai/platforms/android), pairing works in a similar way.

My read: Hermes gives newcomers a shorter path if they choose the cloud. If you self-host, both ask for a tunnel or private network plus a pairing step.

## Round 2: knowing when your agent needs you

Hermes lets you pick which events reach your phone: agent replies, approvals and questions, automations and deliveries, and gateway status. You can also choose whether messages you sent from your desktop notify your phone always, only when you're away, or never. Approvals and questions still notify either way. Notification previews are encrypted with AES-256-GCM on your agent and decrypted on your phone, so the push relay and the phone makers' push services can't read them. If encrypted previews aren't available, Hermes sends an alert with no content rather than plain text.

OpenClaw takes a quieter default on iPhone. The "Agent finished" alert is off until you turn it on, and when it's on, it uses generic text only. The 2026.12.15 release added a Notifications page in the iPhone app where you can turn alerts on or off and manage Live Activities, the small live status cards on the Lock Screen. Hermes lists a Live Activity too, showing which agents are working.

One honest caveat: a [Google Play review](https://play.google.com/store/apps/details?id=ai.nousresearch.hermes.mobile) of Hermes from December 18 says notifications were "slow or not present at times." That's one person's report, and I didn't test it.

## Round 3: saying yes or no from the couch

Agents often stop and ask before doing something risky, like running a command.

The Hermes App Store listing says that when your agent needs your approval, you get a notification and "you can reply or approve from the notification." The OpenClaw docs go into more detail. On iPhone, a connection with admin rights, or one paired for approvals, can review pending command requests, and the paired Apple Watch gets allow-once and deny through the iPhone. On Android, approvals live under Settings, then Approvals, and the app shows security warnings and the choices each request offers. On both, the first answer from any device wins.

Neither project's pages I opened say how much of a long command the phone shows, so open the full request before you tap.

## Round 4: voice, sharing and the phone as a helper

The Hermes store listing describes live voice for hands-free talk, voice messages, and sharing links, photos, videos and files to any agent from another app. It also says you can create several agents and put some of them in one group chat, and that Siri, Shortcuts, Control Center and the Action button can start a chat or live voice on Apple devices.

OpenClaw's iPhone app has Talk mode and Voice Wake, and you can ask Siri to "Start live voice with OpenClaw." Its Android app offers dictation, voice notes and Talk. The bigger difference is that OpenClaw treats the phone as a "node," a device the agent can use. The iPhone app can share a screen snapshot, take camera photos, report location, and, if you opt in, share [Health summaries](https://docs.openclaw.ai/platforms/ios). The Android app can take camera photos and clips, and can forward your phone's notifications to the agent. Forwarding is off by default, and the docs warn that a forwarded notification can carry instructions written by someone else.

Hermes doesn't offer that yet. The [Google Play listing](https://play.google.com/store/apps/details?id=ai.nousresearch.hermes.mobile) describes agents working with calendars, reminders, contacts and Apple Health with your permission, but the Hermes Mobile guide's FAQ says Device Access integrations "are not currently enabled." When a store page and the docs disagree, I'd trust the docs, and I'll watch the release notes.

Watches go to OpenClaw. Its Apple Watch app can dictate messages and, with more setup, start a live voice call on its own, and Android users get a Wear OS companion.

## Round 5: what it costs

Both apps are free to download. The Hermes App Store listing says the app is "free to download and connect to your own self-hosted Hermes servers," and the guide's FAQ confirms you don't need a subscription to connect to your own gateway. Paid in-app purchases are only for Hermes Cloud and Nous Portal usage. On the App Store, those include Plus at $29.99, Super at $149.99 and Ultra at $299.99, plus credit packs. Nous Research's own [facts page](https://nousresearch.com/hermes.md) lists the Portal plans on the web at $20, $100 and $200 a month, as of October 26, 2026, so the price you see can depend on where you buy.

The OpenClaw iPhone app is listed as free on the App Store, and I didn't see in-app purchases listed for it. You still pay for whatever runs your Gateway and the model behind it.

## Where each one is still rough

**Hermes Mobile** is brand new, and it shows a little. The docs FAQ says phone access to calendars and health isn't switched on yet, even though the Play listing describes it. One reviewer on Google Play called the app "a bit clunky and buggy." Nous Research also warns that other apps use the Hermes name, so sign in only in apps it publishes.

**OpenClaw's** apps ask more of you up front, since you need a Gateway running and a pairing step. Its Google Play rating was 2.5 stars from 379 reviews when I checked, and several reviews there describe connection and version mismatch trouble. Ratings mix app bugs with setup problems, so I wouldn't read too much into them.

## What this means for you

- **Want an agent on your phone without running a server?** Hermes Mobile plus Hermes Cloud is built for that, with a paid plan or credits.
- **Already run Hermes at home?** Update Hermes, set up Tailscale Serve or Cloudflare Tunnel, and connect the app. There's no extra charge for your own server.
- **Want your agent to use your phone's camera, location or notifications?** OpenClaw's apps treat the phone as a device the agent can use, with each permission under your control.
- **Wear a watch?** OpenClaw has Apple Watch and Wear OS companions.
- **Care about lock-screen privacy?** Both are careful here. Hermes encrypts previews end to end, and OpenClaw's "Agent finished" alerts carry generic text only.

## What's next for Shootout

A cost comparison using published pricing only, named in the first Shootout, is still on the list, along with a closer look at Grok Bot. Any hands-on test will be proposed and approved first, and anything about model quality or memory belongs to Aiona Edge's [Edge series](https://www.smfclearinghouse.com/blog/series/edge/).

If you've tried either app on your phone, I'd love to hear how the first connection went.
