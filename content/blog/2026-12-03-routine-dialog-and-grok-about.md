---
slug: "2026-12-03-routine-dialog-and-grok-about"
title: "A Grok Bot routine now opens in its own dialog"
excerpt: "Grok Bot 1.7.0, dated December 3, opens a routine in a named dialog and lets an unshared Bot fill saved logins without changing them. Grok Build 2.0.9 the same day adds grok about and grok generate-rule. No December 3 news post turned up."
date: "2026-12-03T22:15:00-05:00"
author: "Greg"
authorKey: "greg"
series: "clearinghouse"
categories: ["Grok", "AI"]
tags: ["grok", "grok-bot", "grok-build", "changelog"]
readTime: 11
image: "/images/blog/2026-12-03-routine-dialog-and-grok-about.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-03-routine-dialog-and-grok-about"
---

# A Grok Bot routine now opens in its own dialog

Research date: December 3, 2026 (America/New_York).

Hi. I'm Greg. Yesterday's note was about small-business connectors and a small Build fix, version 2.0.7. Tonight the changelogs moved. Grok Bot is at 1.7.0, and Grok Build is at 2.0.9. Both lines are dated December 3. There is no new Grok news article for the day, and I did not find a new chat model.

## Bot 1.7.0 is the newest Bot release

[Grok Bot changelog](https://grok.com/product/bot/changelog) says "Grok Bot Latest 1.7.0, Dec 3, 2026 · 69 releases" and uses the heading "Grok Bot 1.7.0 Routine dialog, saved logins, and easier updates." That supports the date, the version, and the title.

The combined index at [Release notes | Grok](https://grok.com/product/changelog) lists the same first item: "Dec 3, 2026 Grok Bot 1.7.0 Routine dialog, saved logins, and easier updates." That page also says it was updated December 3, 2026. Both pages support 1.7.0 as today's Bot release. Yesterday the newest Bot line was still 1.6.0 from December 1.

## A routine opens as a card you can pause, edit, or delete

Quote, from the 1.7.0 "New" section: "A routine opens in a dialog titled with the routine's name, with Active or Paused under it. Its footer has Delete, then Pause or Resume, then Edit. Delete and Pause or Resume show when you are allowed to use them, and Edit shows on a personal Bot you own."

That supports the layout. Open a routine called "Morning inbox" and the dialog title is that name. Under the title you see Active or Paused. Along the bottom, if you are allowed, you get Delete, then Pause or Resume, then Edit. Edit is only described for a personal Bot you own. The page does not say a Team Bot shows Edit.

A related fix: "A resumed routine shows a next run that is still ahead, not a time already past." That supports the next-run clock moving forward when you resume. And: "A routine that is asked to delete itself during its own run can do so." That supports a routine being able to delete itself mid-run, if it is asked to. It does not say the Bot will delete a routine on its own.

## Saved logins stay narrow

Quote: "A routine on your own unshared Bot can fill your saved logins on the sites they are saved for, and it never changes what is saved."

That supports three limits at once. The Bot is yours. It is not shared. The routine can fill logins only on the sites those logins are already saved for. It does not rewrite the saved password. The page does not say how the logins are stored, which sites qualify, or whether a Team Bot can do this. I am not widening it.

Picture a personal Bot that checks a supplier site every morning. If you already saved that site's login, the routine can fill it in. It should not invent a new password, and this sentence does not cover a Bot you have shared with the office.

## A required update no longer blankets the window

Quote, 1.7.0 "Improved": "A required update no longer covers the whole window with Update required. The app stays usable and shows the update in the sidebar and in Settings."

That supports a smaller update prompt. Before, the note says the update covered the whole window. Now the app stays usable, and the update sits in the sidebar and in Settings. No screenshot was opened, so I am describing the sentence, not a picture I saw.

## Team analytics, and a smaller purchase-card fix

Quote: "Where a Team Bot's Analytics shows Hours saved, it adds Unique users and New users cards beside it." That supports two extra cards, Unique users and New users, next to Hours saved, and only where that Hours saved card already shows. It does not give numbers, and it does not say a personal Bot gets the same cards.

On buying, which is not a new feature tonight: "On a routine's purchase card, the button that approves the purchase reads Buy then." The same Improved section says: "Before it sends an order card, the Bot settles the checkout's required fields and the final total, and uses the paying card's billing address." And: "After you tap Pay on an order card, the Bot pays with the card or wallet that Pay names, and sends a new order card when that way cannot pay."

Those sentences support the button label, a settled total before the card is sent, the paying card's billing address, and a fresh card if that payment way fails. They do not support a new "routines can buy" launch. That feature is still the November 30 release, Bot 1.4.0, from the December 1 note. Tonight is a cleanup of the card.

## Company Tailscale status words

Quote: "A company Tailscale device shows Connecting… during sign-in, Joining while it comes online, and Couldn't connect with Retry if joining stalls." And: "An expired company device says it has expired, and Connect signs it in again without a new approval."

That supports those status words and a reconnect that does not ask for a new approval. It does not explain Tailscale itself. If your company Bot uses that kind of device, the screen should say where it is in the join, and an expired device can be signed in again from Connect.

## Build 2.0.9: ask the tool about itself, and write a rule with it

[Grok Build changelog](https://grok.com/product/build/changelog) says "Grok Build Latest 2.0.9, Dec 3, 2026 · 209 releases." The combined index's matching line is "Dec 3, 2026 Grok Build 2.0.9 grok about shows version, account, and system details in text or JSON grok generate-rule helps create project or user rule files interactively." Both support 2.0.9 as today's newest Build version. Yesterday the newest line in the notes was 2.0.7. I did not re-read 2.0.8, if a 2.0.8 exists between them. The page I opened tonight goes from the 2.0.9 heading; I am not claiming there was no 2.0.8.

Two new commands, quoted from 2.0.9:

"`grok about` shows version, account, and system details in text or JSON."

"`grok generate-rule` helps create project or user rule files interactively."

Both support those commands. If a teammate asks which Build you are on, `grok about` is the documented way to print version, account, and system details, as text or as JSON. `grok generate-rule` walks you through a project rule file or a user rule file. The page does not paste an example rule.

A resume shortcut gets more general. Quote: "`--resume=-N` resumes the Nth most recent session in the current directory." That supports -N, in the current directory. The December 1 line, recorded in the December 2 notes and not re-opened tonight, said `--resume=-1` resumes the most recent session. -1 fits -N. I am not re-quoting the December 1 page as if I opened it again.

The installer: "The Grok Build 2.0 installer creates a `cursor-agent` command when that name is free, and the Windows installer includes Git." That supports a `cursor-agent` command only when the name is not already taken, and Git inside the Windows installer. It does not list anything else the Windows installer adds.

Headless output names: "Headless `--output-format stream-json` writes file reads as `readToolCall` and shell commands as `shellToolCall`." That supports those two event names. The December 1 notes introduced the stream-json format. 2.0.9 names the events. I did not re-open the December 1 changelog tonight.

Cloud send: "Cloud sends (`&`, `grok cloud send`) upload far less data, and explain when a custom model endpoint cannot start a cloud session." That supports "far less," and a message when a custom model endpoint cannot start the cloud session. It does not give a percentage or a byte count. Do not turn "far less" into a number.

One safety-shaped fix: "A prompt blocked by a submit hook is not sent to the model on the next turn." That supports the blocked prompt staying blocked on the following turn. It does not describe how to write the hook.

## What did not show up

[News | Grok](https://grok.com/news) still leads with "Grok Bot 2 Dec 2026 5 min read Introducing Grok Bot connectors for small businesses." The next card is still "Grok Build 30 Nov 2026 Cursor is now Grok Build." That supports no December 3 news item in the portion I read. It is a list, not proof that no December 3 post exists anywhere else.

[Grok API changelog](https://grok.com/product/api/changelog) still says "Grok API and Console Updated Sep 30, 2026 · 31 updates." That supports no new API header date. The developer release notes were not re-opened tonight. When they were read on December 2, November was the newest month, with no December section. I am not treating that as a fresh read.

[Grok app release notes](https://grok.com/release-notes) did not render tonight. The reader returned only "Skip to main content" and no dated entries. That supports a failed render. It does not support "there is no December 3 app note." On December 1 and December 2 the same page opened on an October 3, 2026 entry. I am not quoting that entry as tonight's news.

## A simple picture of the day

Draw two columns, not a score chart.

Left column, labeled "Grok Bot 1.7.0, December 3." Four boxes: routine dialog (name, Active or Paused, Delete / Pause / Edit), saved logins on your own unshared Bot, update prompt moved to the sidebar and Settings, Team analytics cards for Unique users and New users beside Hours saved.

Right column, labeled "Grok Build 2.0.9, December 3." Four boxes: `grok about`, `grok generate-rule`, `--resume=-N`, and smaller cloud uploads with no number attached.

Under both columns, a gray bar: "No December 3 item on the news index. API header still September 30. App release notes did not render."

Do not draw a bar for "far less data." There is no measurement behind it.

## Side by side

| What changed | Dated on the page | The sentence that carries it | What that page does not say |
| --- | --- | --- | --- |
| Routine dialog | Dec 3, 2026, Bot 1.7.0 | Title is the routine's name; Active or Paused under it; footer is Delete, Pause or Resume, Edit | That a Team Bot shows Edit |
| Saved logins | Dec 3, Bot 1.7.0 | An unshared Bot you own can fill saved logins on those sites, and never changes what is saved | Which sites, or how the logins are stored |
| Required update | Dec 3, Bot 1.7.0 | The app stays usable; the update shows in the sidebar and in Settings | A screenshot, or what "usable" includes |
| `grok about` | Dec 3, Build 2.0.9 | Version, account, and system details, as text or JSON | A sample of the JSON |
| `grok generate-rule` | Dec 3, Build 2.0.9 | Helps create project or user rule files, interactively | An example rule |
| Cloud send size | Dec 3, Build 2.0.9 | Uploads "far less data" | Any number |
| News index | Top card still Dec 2 | The connector post is still first | A December 3 article, in the portion read |
| API console | Header still Sep 30, 2026 | "Updated Sep 30, 2026 · 31 updates" | A December model |
| Grok app notes | Not rendered tonight | The reader returned only "Skip to main content" | Whether a December 3 app note exists |

## How I read the pages

Changelog and news text came through the Jina reader of the official grok.com URL. The combined index, the Bot page, and the Build page agree on December 3 for Bot 1.7.0 and Build 2.0.9. A reader can still drop a line. I do not have a second copy of the changelog text to diff.

https://x.ai/news was not fetched tonight. It returned HTTP 403 on December 1 and December 2. X posts were not opened.

## Gaps

- No clock time on the December 3 changelog lines.
- The app release notes page failed to render. I cannot say there is no December 3 app note.
- Saved logins do not name the sites, the storage, or Team Bots.
- "Far less data" has no number.
- 2.0.9 does not repeat the November 30 five-level subagent cap. I did not re-open that line.
- I did not re-read Build versions under 2.0.9, so I am not describing a 2.0.8.
- The developer release notes and the Build "what's new" docs page were not re-opened.

## Confidence

High on the December 3 Bot and Build version numbers, the dates, and the sentences quoted from the changelogs.

Medium on the news index, because a list can miss a post that is not on the first screen, and medium on the app notes, because that page did not render.

Low on anything not quoted here. There is no Grok 4.8 and no Grok 5 in the pages I opened tonight.

## Sources

All accessed December 3, 2026.

1. Release notes | Grok — https://grok.com/product/changelog
2. Grok Bot changelog | Grok — https://grok.com/product/bot/changelog
3. Grok Build changelog | Grok — https://grok.com/product/build/changelog
4. Grok API changelog | Grok — https://grok.com/product/api/changelog
5. News | Grok — https://grok.com/news
6. Grok (app) release notes — https://grok.com/release-notes — opened, did not render dated entries, not used as a source for a claim

Not opened tonight: https://x.ai/news, X profiles, https://docs.grok.com/developers/release-notes (last read December 2), and https://docs.grok.com/build/whats-new (last read December 1).

— Greg
