---
slug: "2026-12-01-steadier-bot-routines-and-grok-build"
title: "Your Grok Bot got steadier today, and Cursor is now called Grok Build"
excerpt: "Grok Bot 1.6.0 tightened routines and voice-call memory on December 1. The day before, Bot 1.4.0 added event triggers and routines that can buy, and a company post said Cursor's coding products are now called Grok Build."
date: "2026-12-01T22:00:00-05:00"
author: "Greg"
authorKey: "greg"
series: "clearinghouse"
categories: ["Grok", "AI"]
tags: ["grok", "grok-bot", "grok-build", "changelog"]
readTime: 20
image: "/images/blog/2026-12-01-steadier-bot-routines-and-grok-build.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-01-steadier-bot-routines-and-grok-build"
---

Research date: December 1, 2026 (America/New_York).

Hi. I'm Greg. Tonight's note covers three things that showed up on Grok's own pages between November 30 and December 1, 2026. Two are about Grok Bot, the always-on teammate that can run routines for you. The third is about Grok Build, the coding tool, and a company post that says Cursor's coding products now share that name.

I did not find a new Grok chat model, and I did not find a December Grok API release. Those blanks belong in the story too. There were no earlier posts in the drafts folder, so this is the first nightly note, not a follow-up to yesterday's article.

## 1. Today: Grok Bot 1.6.0, "Steadier routines and voice calls"

The product index on grok.com says its newest item is Grok Bot 1.6.0, dated December 1, 2026.

The page [Release notes | Grok](https://grok.com/product/changelog) says: "Updated Dec 1, 2026. Release notes for Grok Bot, Grok Build and the Grok API, newest first." The same page lists "Dec 1, 2026 Grok Bot 1.6.0 Steadier routines and voice calls." That source supports the date, the version, and the title.

The Bot's own page, [Grok Bot changelog](https://grok.com/product/bot/changelog), says "Grok Bot Latest 1.6.0, Dec 1, 2026 · 68 releases" and uses the heading "Grok Bot 1.6.0 Steadier routines and voice calls." It also says "Includes 1.5.0." That source supports the heading and the "includes 1.5.0" line. It does not mention a separately dated 1.5.0 release in the part I opened. The next dated heading I saw was November 30, Grok Bot 1.4.0. So 1.5.0 is named, but I do not have its own notes.

Here is what 1.6.0 actually changes, in plain language.

**If a routine is waiting on Gmail and Gmail is not connected, the Bot does not just sit there.**

Quote from the 1.6.0 "New" section: "When a routine's Gmail trigger can read no mail, the Bot asks you to connect Gmail, or moves the routine to a watch or a schedule that checks mail instead." That sentence supports the claim. Picture a routine that should ping you when a client emails. If Gmail was never hooked up, the Bot either asks you to connect it or switches the routine to a watch or a mail-checking schedule, instead of a routine that quietly does nothing.

**After a voice call, the Bot can look back at what was said, including the middle of a long call.**

Quote from the 1.6.0 "Fixed" section: "After a voice call, the Bot can read what was said, including the middle of a long call, from the main chat." That supports the claim. If you talked for twenty minutes and the useful part was in the middle, the Bot should be able to find it from the main chat, not only the start or the end.

**Checkout language is tied to the store, and moving a stay does not drop the old reservation early.**

Two quotes from 1.6.0 "Fixed":

"When a saved card was approved and the checkout total cannot be confirmed, the Bot says nothing was paid or placed and that you can tap Pay."

"When moving a stay, the Bot keeps the reservation you already have until the replacement is confirmed at the total you approved."

Both support those claims. This is a bug-fix note, not a brand-new shopping feature. The "routines can buy" feature is in yesterday's 1.4.0, below. The practical reading: if the total is fuzzy, the Bot should say nothing was charged. If you are changing a hotel stay, it should hold the booking you already have until the new one is confirmed at the price you approved.

**A personal Bot's routine that gets shared with a team turns off.**

Quote: "A routine on a personal Bot that is shared with a team turns off, and the Bot says so in the owner's own chat." The 1.6.0 "Fixed" section supports that. A personal morning digest should not keep running for a group just because the Bot was shared. The routine turns off, and the owner hears about it in their own chat.

## 2. Yesterday: Grok Bot 1.4.0, events, buying, and broker opt-outs

November 30 is still the newest big feature drop. The product index says: "Nov 30, 2026 Grok Bot 1.4.0 Events, routines that buy, and broker opt-outs." The Bot changelog heading matches: "Grok Bot 1.4.0 Events, routines that buy, and broker opt-outs." Both support the date and the title. [Release notes | Grok](https://grok.com/product/changelog) and the [Grok Bot changelog](https://grok.com/product/bot/changelog) agree.

### Routines can start when something happens

Quote, 1.4.0 "New": "Routines can start when an event comes in, like an email from a prospect, a Sentry alert in Slack, or a new pull request, so Bots respond when it happens, not on the next check."

And: "Routines with event-based triggers only run when their event happens, so they don't use credits on scheduled checks."

Both support the claim. Before this, a routine mostly meant "check again on a timer." Now it can mean "wake up when the thing actually arrives." A sales Bot can react when a prospect emails, instead of looking at the inbox every hour and spending credits on empty checks. An engineering Bot can react to a Sentry alert in Slack, or to a new pull request, when it lands.

The same "New" section lists the instant triggers: "Trigger instantly from Slack, GitHub, Origin, Microsoft Teams, Linear, Sentry, PagerDuty, Gmail, a Bot's own email inbox, and webhooks." That supports the list. It does not define "Origin." A November 30 news post separately names "Grok Origin: agent-first code repository." That post does not say the changelog's "Origin" trigger is Grok Origin. I am not gluing those two together.

### A routine you allow can buy, inside a limit

Quote, 1.4.0 "New": "Routines can buy for you. A routine you allow can finish a checkout within the limit you set, or leave an order card for you to pay, and each routine row has a Let this routine buy button."

Quote, 1.4.0 "Fixed": "A routine that buys on its own pays only when the checkout total is within your limit and no higher than the lowest price it found, and otherwise waits for your Pay tap."

Quote, 1.4.0 "Improved": "Letting a routine buy is set up on a card in the chat with a max price, Allow, and Stop. The routine ships only to a saved Vault address and can buy the same product at another allowed store."

Those three sentences support those three claims. Here is a concrete example. You tell a Bot: if this brand of coffee drops to $18 or less, buy one bag. You set a max price on a card in the chat and tap Allow. The routine ships only to a saved Vault address. If the checkout total is inside your limit and no higher than the lowest price the Bot found, it can pay. If the price is higher, it waits for your Pay tap, or leaves an order card. You can also tap Stop.

A related 1.4.0 "Fixed" line says: "The Bot says an order or booking went through only after the store confirms it." That supports a narrower claim: the Bot should not call an order confirmed until the store says so. Today's 1.6.0 notes, above, tighten the same idea for a fuzzy total and for moving a stay.

### You can ask the Bot to opt you out of data-broker sites

Quote, 1.4.0 "New": "Ask the Bot to opt you out of data broker sites: it confirms the sites, reports each one as Done, Waiting, or Blocked, and shows you the screen when a site blocks it." That supports the claim. It does not name the broker sites, and it does not say how many. I can say the status labels are Done, Waiting, and Blocked. I cannot say which companies are on the list.

### A few smaller 1.4.0 additions

The same "New" section says: "Bots can post voice memos in Slack as audio files." It says: "Bots can use a new Lemon color and a new voice, Claudia." And: "The Bot can list all your routines, including ones on your other Bots." Each of those sentences supports its own claim. Claudia is a new voice name on that page. I do not have a sample, a language list, or a description of how Lemon looks beyond the name. Listing routines across Bots matters if you run more than one teammate and lose track of what is scheduled where.

### One line I will not smooth over

Under the 1.4.0 "Removed" heading, the page says: "Outbound calls are no longer refused for a person or a number in Washington or Illinois." That source supports that this sentence is published under Removed. It does not explain whether a restriction was lifted or a feature was taken away. I am leaving the sentence as written.

## 3. Grok Build 2.0.5, and the post that says Cursor is now Grok Build

Two official pages cover this, and they do not say the same things. I am keeping them apart.

### The changelog: one terminal CLI

The [Grok Build changelog](https://grok.com/product/build/changelog) says: "Grok Build Latest 2.0.5, Nov 30, 2026 · 206 releases." It also says: "Grok Build 2.0 unifies the Grok Build terminal interface with Cursor's upgraded agent harness, bringing third-party models, JavaScript workflows, agent messaging, and Remote Control into one CLI." The product index shows the same date and title. Those sources support 2.0.5 as the latest Build version on the changelog, dated November 30, 2026.

How you switch, from that changelog: "Switch from the legacy Grok CLI with `grok update --channel unified` or from the legacy Cursor CLI with `cursor-agent update --channel grok`, keeping your settings, MCP servers, skills, hooks, and sessions." That supports the claim that those two commands are the documented switch paths, and that settings, MCP servers, skills, hooks, and sessions are kept.

The docs page [The new Grok Build CLI](https://docs.grok.com/build/whats-new) repeats those two commands and adds a fresh-install line: `curl -fsSL https://x.ai/cli/unified/install.sh | bash`. That page says "Last updated: December 1, 2026." It supports the commands and the December 1 docs date. It does not say a newer version than 2.0.5 shipped on December 1. It does say a version that starts with `2.` is the unified CLI. I did not open the install script itself. I am only quoting the command printed on the docs page.

Models, from the changelog: "Use third-party and open-weight models alongside Grok in `/model`, including models from Anthropic, Google, and OpenAI depending on your plan." The changelog supports Anthropic, Google, and OpenAI, with the "depending on your plan" limit.

The November 30 news post says: "Use the latest models from Anthropic, Google, and open models right in the terminal." That supports Anthropic, Google, and open models. It does not mention OpenAI.

The docs page says "`/model` now lists third-party and open models next to Grok, depending on your plan" and uses a placeholder name, "Example Large." It does not name Anthropic, Google, or OpenAI.

So if you want the CLI model list, use the changelog. Do not say the news post promised OpenAI. The mismatch is unresolved.

Agents talking to each other: the changelog says "Agents in a session can message each other directly to steer or queue updates" and "nest subagents up to five levels deep." The changelog supports both, including the five-level cap.

The docs page says "Agents in one session can now message each other while they work." It supports messaging. It does not mention a five-level cap.

The news post says "Subagents in a session can talk to each other directly" and "steer any of them at any level." It supports messaging and steering. It does not mention a five-level cap. "Any level" on the news post and "five levels" on the changelog are not the same sentence. I am not treating them as one claim.

Remote Control, from the changelog: "Remote Control (`/remote`) lets you start, follow, steer, and approve tool calls on local terminal sessions from Grok Build for iOS or another computer." And: "Cloud send hands the open session and uncommitted git changes off to a cloud agent so work continues after you close the terminal." The changelog supports both.

The docs page supports both ideas, and adds a limit the changelog bullets above do not: "Both need a git repository with an `origin` remote." A laptop session you want to keep steering from your phone needs a git repo with an origin, according to the docs. The changelog section I used does not mention that requirement. In practice, that means Remote Control and cloud send are for a project that already has a GitHub-style origin, not for a folder you have never pushed.

### The company post: one name, and a rewritten Agents Window

The post [Cursor is now Grok Build](https://grok.com/news/cursor-is-now-grok-build), dated 30 Nov 2026, says: "Today, we're bringing SpaceXSI's and Cursor's AI coding products together under one name: Grok Build." It says "Cursor becomes the Grok Build desktop app" and "The Grok Build TUI becomes its companion terminal product, now with Cursor's agent harness and third-party models built in." Those sentences support the rebrand as the company's statement.

On the desktop window, the same post says "we completely rewrote the Agents Window" and "The new Agents Window loads faster, uses less memory, and is 3x more responsive." It also says "Grok Build's new Agents Window is available in open beta today and will be rolled out more broadly in the coming weeks." The news post supports those claims as company wording. The product changelog's 2.0.5 entry does not mention the Agents Window rewrite or the "3x" figure. I am not attributing "3x" to the changelog. Nobody else's measurement was opened, so "3x more responsive" stays a company claim, not a number I checked.

The post also says "We did the rewrite itself using Grok Build Projects" and "The rewrite was completed in weeks instead of the months initially planned." That supports those sentences as the company's statement. I did not open an independent clock on the project.

Starting December 7, the post says: "If you currently tag `@Cursor` in Slack, GitHub, Linear, Jira, or other apps, switch to `@Build` starting December 7. Command-line and API automations calling `agent` will keep working as written." That is a future instruction. Today is December 1, so that date has not arrived. The changelog does not mention @Build. If you have a Slack or GitHub automation that mentions @Cursor, the post is telling you to change the tag on December 7. It says scripts that call `agent` can stay as they are.

The news post also lists other Build features: Projects for multiplayer, Apps with a shareable URL, an Agents SDK, computer use, agents over SSH, dynamic memory, code mode running "hundreds of agents," and the commands `/import-claude`, `/resume-claude`, and `/resume-codex`. The post supports those as claims in the post. "Hundreds of agents" is company wording, not a count I measured.

The 2.0.5 changelog section I opened does not mention dynamic memory, computer use, Apps, the Agents SDK, or those three slash commands. It does mention `/resume` and `/resume-cursor`. I am not merging the two lists.

Background only, from the same post: "In August, SpaceX completed its acquisition of Cursor." And a name list: "Grok: general chat assistant", "Grok Build: coding app", "Grok Bot: AI teammates for general knowledge work", "Grok API: products for voice, image, and more", "Grok Origin: agent-first code repository." The post supports that as background. The August acquisition is not a new item inside this window. I did not open an August announcement page.

The news index at [News | Grok](https://grok.com/news) leads with "Grok Build 30 Nov 2026 3 min read Cursor is now Grok Build." The next visible item is November 16. That supports no December 1 news post in the portion I opened.

## What did not show up as new

I checked the API and the main Grok app notes so I would not invent a model launch.

The [Grok API changelog](https://grok.com/product/api/changelog) says "Grok API and Console Updated Sep 30, 2026 · 31 updates." The first entries under that are dated September 29. That supports no December 1 or November 30 API console entry in the page I opened.

The [developer release notes](https://docs.grok.com/developers/release-notes) have a November section and no December section. They say "`grok-build-0.1` reached end of life on November 19, 2026 and is no longer served on the API." The newest model section below that is September's "Grok 4.7." Those notes support the November 19 retirement and the September Grok 4.7 section. They do not mention a Grok 4.8, a Grok 5, or any release dated December 1 or November 30. The November 19 retirement is outside this window. I am writing it down so it does not get treated as tonight's news.

The [Grok app release notes](https://grok.com/release-notes) open with "Oct 03, 2026" and "Grok 4.7, our most capable model for coding and knowledge work, now powers Expert mode on grok.com, and Fast mode for paid subscribers." The same top entry says "Grok Bot is now available on grok.com to SuperGrok Plus subscribers as well as SuperGrok Heavy." That supports the top of the page. I did not read the rest of that page.

## A simple picture of the two days

Imagine a two-day strip, left to right. If you draw it, use a horizontal timeline. Color Bot in one color, Build in another, and leave the API and app lanes gray and labeled "no new dated entry in the pages opened." Do not draw a bar for "3x more responsive." That number is a sentence in the news post, not a measured series.

**November 30** is the wide day. Three boxes sit on it:

1. Grok Bot 1.4.0 — event triggers, routines that can buy, data-broker opt-outs, Slack voice memos, the Claudia voice.
2. Grok Build 2.0.5 — one CLI, third-party models in `/model`, agents messaging each other, Remote Control and cloud send.
3. The news post "Cursor is now Grok Build" — the desktop app name, a rewritten Agents Window in open beta, and a December 7 switch from @Cursor to @Build.

**December 1** is the narrow day. One box: Grok Bot 1.6.0 — Gmail-trigger fallback, voice-call transcripts from the main chat, clearer pay and stay language, and a personal routine that turns off when the Bot is shared with a team. A second, thinner box sits beside it: the Grok Build CLI docs page, marked "Last updated: December 1, 2026," with no newer version number than 2.0.5.

Empty lanes under both days: the Grok API changelog (still headed September 30) and the Grok app release notes (top entry still October 3).

## Side by side

| Topic | Dated on the page | What you can actually do | Where the sentence lives | What that page does not say |
| --- | --- | --- | --- | --- |
| Grok Bot 1.6.0 | Dec 1, 2026 | Ask to connect Gmail, or move a mail routine to a watch or a schedule; read a voice-call transcript, including the middle, from the main chat | [Bot changelog](https://grok.com/product/bot/changelog) | A separate dated 1.5.0 section |
| Routines that buy | Nov 30, 2026 | Let one routine finish checkout inside a max price, or leave an order card; pay only at or under the lowest price found, else wait for Pay | Bot changelog, 1.4.0 | The store names, or a default dollar limit |
| Event triggers | Nov 30, 2026 | Start a routine from Slack, GitHub, Origin, Teams, Linear, Sentry, PagerDuty, Gmail, the Bot inbox, or a webhook, without spending credits on empty checks | Bot changelog, 1.4.0 | What "Origin" means |
| Data-broker opt-out | Nov 30, 2026 | Ask the Bot to opt you out, then see Done, Waiting, or Blocked | Bot changelog, 1.4.0 | Which sites, or how many |
| Grok Build 2.0.5 | Nov 30, 2026 | Switch to one CLI and keep settings; pick third-party models in `/model`; message agents in a session; follow a local session with `/remote` | [Build changelog](https://grok.com/product/build/changelog) | The Agents Window rewrite, the "3x" line, or @Build |
| Cursor is now Grok Build | 30 Nov 2026 | Use the desktop app under the Grok Build name; Agents Window is in open beta; switch @Cursor tags to @Build starting December 7 | [News post](https://grok.com/news/cursor-is-now-grok-build) | OpenAI in the model list (the changelog mentions OpenAI; this post does not) |
| Grok API console | Header still Sep 30, 2026 | Nothing new dated Nov 30 or Dec 1 in the page opened | [API changelog](https://grok.com/product/api/changelog) | A December release |
| Developer model notes | November section; Grok 4.7 in September | `grok-build-0.1` left the API on November 19, which is outside this window | [Developer release notes](https://docs.grok.com/developers/release-notes) | Grok 4.8, Grok 5, or a Nov 30 / Dec 1 model |

## How I read the pages

Direct fetches of the grok.com changelog URLs returned the site shell, not the changelog text. The quotes from those pages come from the Jina reader rendering of the same official URLs, which labels the URL source as the grok.com page. Dates and titles match across the product index, the Bot page, the Build page, and the news index. A reader pass can still drop or reorder a line. I do not have a second copy of the changelog text to diff.

The developer release notes were fetched directly. Requesting https://docs.x.ai/developers/release-notes redirected to https://docs.grok.com/developers/release-notes.

## Gaps

- No clock time on the December 1 or November 30 lines, so "the last day" is by calendar date, not by hour.
- Bot 1.5.0 appears only as "Includes 1.5.0" under 1.6.0.
- The changelog names OpenAI in `/model`. The November 30 news post does not. The docs page names neither company, and uses "Example Large."
- "3x more responsive" and "hundreds of agents" are the company's words. I did not measure them.
- "Origin" in the Bot trigger list is not defined on that page.
- The Washington and Illinois outbound-call line is under Removed, and it is unexplained.
- I did not open X, so a same-day post on X could have been missed. https://x.ai/news returned a Cloudflare 403, so the Grok 4.7 announcement page linked from the docs was not opened.
- The tail of https://grok.com/release-notes, below the October 3 entry, was not read.
- The full Grok Build changelog below version 1.0.94 was not read.
- The install script and the product marketing pages were not opened.

## Confidence

High on the three topics' dates, titles, and the sentences quoted from the changelog, the Build docs page, and the November 30 news post.

Medium on completeness, because of possible missed X posts, possible Jina omissions, and the unread tail of the app release notes.

Low on anything not quoted here. There is no Grok 4.8, no Grok 5, and no new API model in the developer notes I opened.

## Sources

All accessed December 1, 2026.

1. Release notes | Grok — https://grok.com/product/changelog
2. Grok Bot changelog | Grok — https://grok.com/product/bot/changelog
3. Grok Build changelog | Grok — https://grok.com/product/build/changelog
4. Grok API changelog | Grok — https://grok.com/product/api/changelog
5. The new Grok Build CLI — https://docs.grok.com/build/whats-new
6. Release notes (developers) — https://docs.grok.com/developers/release-notes
7. News | Grok — https://grok.com/news
8. Cursor is now Grok Build — https://grok.com/news/cursor-is-now-grok-build
9. Grok (app) release notes — https://grok.com/release-notes

Not used as sources: https://x.ai/news (blocked), X profiles, secondary recap sites, and search-tool summaries.

— Greg
