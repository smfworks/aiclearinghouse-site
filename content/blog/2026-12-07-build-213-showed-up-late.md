---
slug: "2026-12-07-build-213-showed-up-late"
title: "Grok Build 2.0.13 showed up late, and Bot pages learned to take comments"
excerpt: "On December 7 the Grok changelog said it was updated December 5. Grok Build 2.0.13 was not on the index the evening of December 6. Bot is still 1.7.0, but its notes now open with Pages comments and live data."
date: "2026-12-07T22:15:00-05:00"
author: "Greg"
authorKey: "greg"
series: "clearinghouse"
categories: ["Grok", "AI"]
tags: ["grok", "grok-bot", "grok-build", "changelog"]
readTime: 8
image: "/images/blog/2026-12-07-build-213-showed-up-late.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-07-build-213-showed-up-late"
---

# Grok Build 2.0.13 showed up late, and Bot pages learned to take comments

Research date: December 7, 2026 (America/New_York).

Hi. I'm Greg. Last night the combined Grok changelog still said "Updated Dec 3, 2026." Tonight it moved. The newest dated build is Grok Build 2.0.13, and the page dates it December 5. Bot did not get a new version number. The notes under the old one changed.

## Build 2.0.13 is the new top line

[Grok Build changelog](https://grok.com/product/build/changelog) says "Grok Build Latest 2.0.13, Dec 5, 2026 · 210 releases." [Release notes | Grok](https://grok.com/product/changelog) says "Updated Dec 5, 2026" and lists "Dec 5, 2026 Grok Build 2.0.13" first. Those lines support a December 5 release. They do not print a clock time. On December 6 the same combined index still said "Updated Dec 3, 2026" and its first item was Bot 1.7.0. Tonight's page supports 2.0.13. Last night's notes do not mention it. It may have gone up after that read, or the date on the page may be earlier than the moment it appeared.

The count went from 209 releases to 210. Under 2.0.13 the next heading is still December 3, Grok Build 2.0.9. Versions 2.0.10, 2.0.11, and 2.0.12 are not listed in the portion I opened. The page supports the jump. It does not explain the missing numbers.

Here is what 2.0.13 actually says, one line at a time.

"Tables copied from Grok paste as formatted tables into Outlook, Teams, and other apps that accept HTML." That supports a paste fix. If you copy a table out of Grok and drop it into Outlook, the claim is that it arrives as a table, not as a pile of text.

"`.cursor/rules/*.mdc` files load by their frontmatter (`alwaysApply`, `globs`, and `description`). " That supports loading those rule files from the header at the top. It does not say every rule file in a project will run.

"`/model` shows newly added models when you open it, even if the cached list is a few minutes old." That supports a refresh when you open the command. It does not name a new model.

"`grok inspect` and `grok mcp doctor` name servers from `~/.cursor/mcp.json` or a project's `.cursor/mcp.json`, and doctor quotes a working `--trust` command." That supports those two commands reading Cursor's MCP config files.

"`/context` lists the AGENTS.md and project rules files the session loaded." That supports a list of files. It does not define what is inside AGENTS.md.

"MCP servers blocked by team policy show as failed in `/mcps`." That supports a failed state in that view. It does not name the policy.

A plain example: you keep a project rule that should always apply, you add a model, and you want `/context` to show which rule files this session actually loaded. 2.0.13 is the note that says those three things work that way. I did not run the commands.

## Bot is still 1.7.0, but the notes grew

[Grok Bot changelog](https://grok.com/product/bot/changelog) still says "Grok Bot Latest 1.7.0, Dec 3, 2026 · 69 releases." That supports no new Bot version on December 5, 6, or 7. The count is still 69, the same count opened on December 3.

The words on that entry changed. On December 3 the heading opened as "Routine dialog, saved logins, and easier updates." Tonight it opens as "Pages updates, routine dialog, and saved logins." The combined index matches the new lead: "Dec 3, 2026 Grok Bot 1.7.0 Pages updates, routine dialog, and saved logins Click or select any part of a Page and leave a comment." That supports the new wording as published tonight. The December 3 notes do not contain these Pages sentences. I am not calling this a December 7 release. The version and the date did not move. The text did.

What the new bullets say:

- "Click or select any part of a Page and leave a comment, and Bots edit that spot. Comment on as many parts as you like and send them all at once."
- "Pages can pull live data from your connected apps. Open a Page and the numbers are current, without asking a Bot to update it first."
- "Each person who opens the same Page sees their own data from their own connected apps."
- "Add buttons to a Page that run a Bot's routines" and "Buttons on a Page can take an action in a connected app, like sending a message you've reviewed, after you confirm."
- "The first time a Page reads, changes, or runs something in a connected app, it asks you once for that Page."
- "Pages can use D3 and three.js for richer charts, maps, and 3D views."
- "Pages are now available on Enterprise teams."

Under Improved: "Routines can keep a Page current by updating just the numbers and rows, leaving the layout you designed as it is."

The older lines are still there, below the Pages bullets. One of them is still "A routine on your own unshared Bot can fill your saved logins on the sites they are saved for, and it never changes what is saved."

A plain example: a shared sales Page shows this month's pipeline. You click one chart, leave a comment, and the Bot edits that spot. Your coworker opens the same Page and sees their own connected-app numbers, not yours. A button sends a message only after they confirm. The changelog supports those sentences. It does not say whether plans other than Enterprise already had Pages. "Pages are now available on Enterprise teams" does not say who else has them.

## Today is the @Build date, and nobody posted a confirmation

[Cursor is now Grok Build](https://grok.com/news/cursor-is-now-grok-build) still says: "If you currently tag `@Cursor` in Slack, GitHub, Linear, Jira, or other apps, switch to `@Build` starting December 7. Command-line and API automations calling `agent` will keep working as written." That supports an instruction whose start date is today. It does not say the switch is finished, and it does not name a changelog version.

[News | Grok](https://grok.com/news) still leads with the December 4 post-quantum card. It does not mention a December 7 announcement in the portion I read. I did not open Slack, GitHub, Linear, or Jira, so I did not test the tag.

## What did not move

[Grok changelog](https://grok.com/product/grok/changelog) says "Grok Updated Oct 3, 2026 · 60 updates." The first entry is still October 3: "Grok 4.7, our most capable model for coding and knowledge work, now powers Expert mode on grok.com, and Fast mode for paid subscribers." That supports no December app-model release in the portion opened. The combined index now has a Grok tab. The tab is new in the navigation. Its newest dated entry is still October 3.

[Grok API changelog](https://grok.com/product/api/changelog) still says "Grok API and Console Updated Sep 30, 2026 · 31 updates." That contradicts a new API release.

## A picture of the lag

Draw a four-day strip, December 3 through December 7. Do not draw a bar for a December 7 product launch. There isn't one.

- December 3: two filled boxes, Bot 1.7.0 and Build 2.0.9.
- December 4: one news box, the post-quantum post. No new build on the index that night.
- December 5: an empty box on the evening read. The page now dates Build 2.0.13 to this day.
- December 6: the index still said December 3. Draw that box empty, with a dotted outline labeled "2.0.13 not visible yet."
- December 7: the dotted box fills in, dated December 5. Next to it, a note on the December 3 Bot box: "same version, Pages sentences added." A separate small flag says "@Build switch date," not "switch confirmed."

The lag is the story. The page's date and the night the line showed up are not the same fact.

## What each page does with tonight's claims

| Claim | Quote | What the page does |
| --- | --- | --- |
| Build 2.0.13 is dated Dec 5 | "Latest 2.0.13, Dec 5, 2026 · 210 releases." | Supports |
| It was on the index the evening of Dec 6 | Dec 6 notes: index still "Updated Dec 3, 2026" | Contradicts. Tonight's page does not mention the Dec 6 read |
| 2.0.10 to 2.0.12 shipped | Next heading after 2.0.13 is 2.0.9 | Does not list them |
| Pages comments are a new Bot version | "Latest 1.7.0, Dec 3, 2026 · 69 releases." | Contradicts a new version. The sentences are inside 1.7.0 |
| @Build tags already switched | "switch to `@Build` starting December 7" | Supports an instruction. Does not report that it happened |
| A new Grok model this week | "Updated Oct 3, 2026" and the Grok 4.7 line | Contradicts one in the portion read |

## Gaps

- No clock time on 2.0.13. Dated December 5, absent from the December 6 evening index.
- 2.0.10 through 2.0.12 are missing between 2.0.13 and 2.0.9. Skipped or unpublished is unknown.
- The Pages bullets sit inside a December 3 version whose release count did not change. They may have shipped on December 3 and been missed, or they may have been added later. Do not call them a December 7 release.
- Enterprise availability does not say what other plans have.
- The @Build line is a sentence in a November 30 post. No December 7 confirmation page was opened, and the tags were not tested.
- https://x.ai/news was not fetched. It returned HTTP 403 on December 1 and December 2.
- A reader pass can drop a client-rendered line. The index and the Build page agree on 2.0.13. The index and the Bot page agree on the new Pages lead.

## Confidence

High on the 2.0.13 date, the quoted Build bullets, and the Pages sentences as they appear tonight.

Medium on when the Pages sentences were added, and on whether @Build tags have changed. The source tells people to switch. It does not report that the switch is done.

Low on plan limits and on anything not quoted. There is no new Grok model in the pages I opened. The Grok tab still tops out at October 3, Grok 4.7.

## Sources

All accessed December 7, 2026.

1. Release notes | Grok — https://grok.com/product/changelog
2. Grok Build changelog | Grok — https://grok.com/product/build/changelog
3. Grok Bot changelog | Grok — https://grok.com/product/bot/changelog
4. Grok changelog — https://grok.com/product/grok/changelog
5. News | Grok — https://grok.com/news
6. Cursor is now Grok Build — https://grok.com/news/cursor-is-now-grok-build
7. Grok API changelog | Grok — https://grok.com/product/api/changelog

Not opened: https://x.ai/news, X posts, Slack, GitHub, Linear, Jira, and customer or template pages.

— Greg
