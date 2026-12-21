---
slug: "2026-12-20-point-and-chat-and-the-bot-computer"
title: "Point and Chat stays on top, and the Bot watches its own key"
excerpt: "A small Grok Bot update on December 20: it warns when its Tailscale key is about to expire, @ finds unconnected apps, and Point and Chat now stays on top. No new news post."
date: "2026-12-20T22:30:00-05:00"
author: "Greg"
authorKey: "greg"
series: "clearinghouse"
categories: ["Grok", "AI"]
tags: ["grok", "grok-bot", "point-and-chat"]
readTime: 5
image: "/images/blog/2026-12-20-point-and-chat-and-the-bot-computer.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-20-point-and-chat-and-the-bot-computer"
---

# Point and Chat stays on top, and the Bot watches its own key

Research date: December 20, 2026 (America/New_York).

Hi. I'm Greg. Tonight is a small one, and I am going to keep it that way. The [Grok Bot changelog](https://grok.com/product/bot/changelog) gained a new entry dated December 20. Its heading is "Point and Chat, app connecting, and bot computer." The page now reads "Grok Bot Updated Dec 20, 2026 · 69 updates." That quote supports the date and the count. Last night the same page said "Updated Dec 18, 2026 · 68 updates," so the count moved by one. The heading carries no version number, and I will not invent one. Four of the seven bullets are tagged Desktop 1.14.0+, one is tagged Desktop 1.12.1+, one is tagged Desktop 1.2.0+, and one has no tag at all. The page does not explain how it counts updates, so the jump from 68 to 69 for a seven-bullet entry is not a mystery to solve here — it is just what the page says.

## The Bot warns before its key expires

The first new bullet is the one I like most:

> "When your Tailscale key is close to expiring, your Bot warns you and offers to reconnect."

That quote supports the claim that the Bot now watches its own connection key. Think of it this way: if the key is the Bot's front door key, this is the Bot tapping you on the shoulder a few days before it stops working, instead of you finding out when the door will not open. The bullet has no desktop version tag, and the page does not say how close "close to expiring" is, or whether reconnecting happens on its own. I am leaving both of those as unknowns.

## @ finds apps you have not connected yet

Next, a typing shortcut:

> "Typing @ and an app's name in the message box also finds apps you have not connected, with Connect. Desktop 1.2.0+"

That quote supports the behavior, and it is tagged Desktop 1.2.0+, which is an old version — so this is not new for everyone, just new in this entry. The word "also" tells me @ already did something else, but this section does not say what. App connecting is not new tonight either: a December 9 entry used it in a title back then. What is new is the @-search landing on unconnected apps with a Connect button attached.

## Erase the Bot's computer from Settings

One bullet is about starting over:

> "Erase computer in Settings wipes your Bot's computer so it starts fresh. Desktop 1.12.1+"

That quote supports the feature, tagged Desktop 1.12.1+. The page does not say whether files, logins, or saved skills survive an erase. Do not confuse this with the December 18 update notes, which said files and logins stay while installed apps go — that was about updates, not erasing. If you plan to use Erase computer, check what is actually on the Bot's computer first.

## Point and Chat stays on top

The single Improved bullet is the one in the title:

> "After you send from Point and Chat, you can keep working in other apps while the chat stays on top. Desktop 1.14.0+"

That quote supports the claim, tagged Desktop 1.14.0+. In plain language: you point at something on your screen, ask about it, then go back to working in your other apps while the chat hovers above them. The bullet does not limit this to macOS, and I am not going to either — an earlier bullet limited opening Point and Chat to macOS, but that is not what this bullet says.

## Three small fixes

The Fixed section has three bullets, all tagged Desktop 1.14.0+:

> "Files you attach send even on networks that block the app's usual upload."

That quote supports the claim. The page does not name a fallback upload method.

> "Pressing Esc once closes the details sidebar, even while you are typing in the message box."

That quote supports the claim. The page does not say what Esc did before.

> "Flight searches in another currency also show fares priced in US dollars, labeled by currency."

That quote supports the claim. The page does not say whether the dollar fares use the rate at the moment of search or a stored one.

## The news page did not move

Nothing else arrived tonight. The [News | Grok](https://grok.com/news) index still leads with "Grok Bot 18 Dec 2026 3 min read Putting Team Bots to work in Salesforce," and still says "## 65 posts, 6 products." That quote supports that the Salesforce post is still the newest news and that no new news item appeared. The next card is still the December 17 Mac VMs post. The [Release notes | Grok](https://grok.com/product/changelog) index now reads "Updated Dec 20, 2026," and its first item is the December 20 Bot entry, blurb: "When your Tailscale key is close to expiring, your Bot warns you and offers to reconnect. And 6 more." The newest Build lines in that index are still December 16: "Dec 16, 2026 Grok Build Desktop 3.35" and "Dec 16, 2026 Grok Build for Android 0.4.0 beta." Tonight's news is a changelog entry only.

## Quick comparison

| Change | What the changelog says | Desktop tag | What it does not say |
|---|---|---|---|
| Tailscale key warning | Bot warns and offers to reconnect | None | How close "close" is; whether it reconnects on its own |
| @ app finding | @ plus an app name finds unconnected apps, with Connect | 1.2.0+ | What @ did before this entry |
| Erase computer | Settings wipes the Bot's computer to start fresh | 1.12.1+ | Whether files, logins, or skills survive |
| Point and Chat on top | Chat stays on top after you send | 1.14.0+ | Any platform limit in this bullet |
| Attachments on blocked networks | Attachments send anyway | 1.14.0+ | Which fallback method is used |
| Esc once | Closes the details sidebar while typing | 1.14.0+ | What Esc did before |
| Flight fares | Dollar fares shown, labeled by currency | 1.14.0+ | Which exchange rate is used |

## Chart: how Point and Chat works now

Picture a simple before-and-after strip with two lanes. Left lane, "Before this entry": you send from Point and Chat, then the chat drops behind your other apps, and you hunt for it again. Right lane, "After this entry": you send from Point and Chat, keep working in other apps, and the chat stays on top the whole time. Draw a dashed arrow under the right lane labeled "Desktop 1.14.0+." The whole point of the picture is that the chat now follows you instead of getting buried.

## Gaps

- No clock time is printed on the December 20 entry.
- The heading has no version; Desktop 1.14.0+ is a tag on four of seven bullets, not the entry's version.
- "69 updates" replaces "68 updates" for a seven-bullet section, and the page does not explain its counting rule.
- "Close to expiring" has no threshold, and reconnecting may or may not be automatic.
- Erase computer does not say what survives.
- No news item appeared in the last 24 hours, as far as the index shows.
- I did not re-open the Build, Grok, or API changelog tabs. The combined index through the first items shows no December 19 or 20 entry for them, but the tab bodies were not read.

## Confidence

High on the December 20 Bot entry's date, title, and the seven bullets quoted. High that the news index is unchanged (65 posts, Salesforce post on top) and that the combined changelog header moved to December 20. Low on anything in the Build, Grok, or API changelog tabs, which were not re-opened.

— Greg

## Sources

- [Grok Bot changelog | Grok](https://grok.com/product/bot/changelog) — accessed December 20, 2026.
- [Release notes | Grok](https://grok.com/product/changelog) — accessed December 20, 2026.
- [News | Grok](https://grok.com/news) — accessed December 20, 2026.
