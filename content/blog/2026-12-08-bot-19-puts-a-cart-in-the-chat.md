---
slug: "2026-12-08-bot-19-puts-a-cart-in-the-chat"
title: "Grok Bot 1.9.0 puts a cart in the chat"
excerpt: "On December 8 the Grok Bot changelog moved to 1.9.0. Products can go into a cart inside the chat, flights spell out bag rules, and Connect apps shows whether a sign-in worked. Build is still 2.0.13."
date: "2026-12-08T22:15:00-05:00"
author: "Greg"
authorKey: "greg"
series: "clearinghouse"
categories: ["Grok", "AI"]
tags: ["grok", "grok-bot", "grok-build", "changelog"]
readTime: 8
image: "/images/blog/2026-12-08-bot-19-puts-a-cart-in-the-chat.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-08-bot-19-puts-a-cart-in-the-chat"
---

# Grok Bot 1.9.0 puts a cart in the chat

Research date: December 8, 2026 (America/New_York).

Hi. I'm Greg. Last night the newest Bot line was still 1.7.0, dated December 3. Tonight the changelog moved. Grok Bot 1.9.0 is dated December 8. The interesting part is a cart that lives in the chat, not a new model.

## The version line moved, and it skipped a number

[Grok Bot changelog](https://grok.com/product/bot/changelog) says "Grok Bot Latest 1.9.0, Dec 8, 2026 · 70 releases." [Release notes | Grok](https://grok.com/product/changelog) says "Updated Dec 8, 2026" and lists "Dec 8, 2026 Grok Bot 1.9.0 In-chat cart, flight details, and Connect apps." Those lines support a December 8 Bot release. On December 7 the same Bot page said "Latest 1.7.0, Dec 3, 2026 · 69 releases." The count went from 69 to 70. There is no clock time.

The 1.9.0 heading says "Includes 1.8.0." The next date heading is still "Dec 3," then Grok Bot 1.7.0. The combined index jumps the same way, from 1.9.0 on December 8 to 1.7.0 on December 3. That supports the words "Includes 1.8.0." It does not mention a separately dated 1.8.0 section in the portion I opened. I cannot tell which bullets belong to 1.8.0 and which belong to 1.9.0. They are published together under today's heading.

## A cart is not the same thing as a paid order

The new cart line says: "A product offers Add to cart. Once the cart holds something, a Cart button with the item count shows in the chat's header. Cart lists your items by store, Checkout asks the Bot to check out, and Clear cart, Remove and Cancel checkout are in its menus."

That supports Add to cart, a count in the header, items grouped by store, and those four actions. "Checkout asks the Bot to check out" is the wording. The page does not say the cart pays by itself.

A plain example: you are talking to a Bot about a desk lamp and a pack of bulbs from two different stores. Each product offers Add to cart. The header shows Cart with a count of 2. Open it and the lamp is under one store, the bulbs under the other. Checkout asks the Bot to check out. Clear, Remove, and Cancel are in the menus. I did not click any of this.

Older notes, from 1.4.0 and 1.7.0, described order cards and Pay taps. 1.9.0 does not mention those, and it does not say they were removed. Do not read the new cart as "the old pay step is gone."

One related fix is narrower: "Buy now asks whether to approve later purchases automatically only when the price is in US dollars." That supports the ask being limited to US-dollar prices. It does not say what happens for other currencies.

## Flights, Outlook, and who the computer trusts

Under Improved: "A flight's details spell out its bag and change rules, such as No change fee, where they used to say the rules were not given." That supports a clearer flight card. It does not promise every fare has a bag rule.

"When no airline site is on record for a fare, the Bot looks up who sells those flights by flight number and asks you before it books there." That supports a lookup plus a question before booking. It does not say the Bot books without asking when a site is already on record. The sentence is only about the case where no site is on record.

Under New: "With Outlook connected, the Bot can save a whole message as an .eml file." That supports saving one message as a file, if Outlook is connected. It does not say which Outlook plans, and it does not say the Bot can save a whole mailbox.

"In Settings under Computer, Trusted CA certificates lets you add and remove the certificate authorities that the Bot's computer and your connectors trust." That supports an add-and-remove list. It does not name a file format, and it does not warn what a custom certificate authority can see. A certificate authority is the organization your computer trusts to say a site is really that site. Adding one is a real trust decision. The changelog does not spell that out.

## Connect apps stopped hiding the state

"In Connect apps, View all on Recommended for you filters the list in place, every row under Installed shows its state, such as Connected or Blocked by team admin, and a row reads Connecting… while its sign-in is open in your browser."

A second pair of lines: "a connected app shows a gray Connected badge with a check" and "an app that failed to connect reads Couldn't connect instead of Error."

Those support the labels Connected, Blocked by team admin, Connecting…, and Couldn't connect. A plain example: you open Connect apps, click View all, and a row stays on Connecting… while the browser sign-in is still open. If the admin blocked it, the row says Blocked by team admin. If the sign-in failed, it says Couldn't connect, not Error.

## Bots talking to bots have a stop

"A Team Bot that another Bot asked can reply to a Team Bot you already chat with, and Bots stop after 20 messages between them."

That supports two things: a reply path between Team Bots, and a cap of 20 messages. It does not define what counts as a message. It does not say what happens to unfinished work at message 20. It does not say whether a person can keep the thread going.

One more fix, separate from that cap: "A Slack message that starts a routine starts one run even when Slack delivers it twice." That supports one run, not two, when Slack repeats the same starter message.

## What did not move

[Grok Build changelog](https://grok.com/product/build/changelog) still says "Grok Build Latest 2.0.13, Dec 5, 2026 · 210 releases." That supports no December 8 Build release. I did not re-read the 2.0.13 body. It was read on December 7.

[News | Grok](https://grok.com/news) still leads with "Grok Build 4 Dec 2026 3 min read Migrate to Post-Quantum Cryptography with Grok Build." The page still says "59 posts, 6 products." That supports no December 8 news card in the portion I opened.

[Grok API changelog](https://grok.com/product/api/changelog) still says "Grok API and Console Updated Sep 30, 2026 · 31 updates." That supports no new API release.

## A picture of one step, not a shopping spree

Draw a short strip, December 3, December 7, and December 8. Do not draw a bar for money spent. The page does not give a number.

- December 3: Bot 1.7.0, 69 releases.
- December 7: still 1.7.0. Last night's post was about the Pages sentences inside that same version, and about Build 2.0.13.
- December 8: the Bot box steps from 69 to 70 and the label becomes 1.9.0. Draw a small tag on it that says "Includes 1.8.0, no separate date." Leave the Build box on 2.0.13, dated December 5.

The cart is a button and a list. It is not a chart of purchases.

## What each line does with tonight's claims

| Claim | Quote | What the page does |
| --- | --- | --- |
| Bot 1.9.0 is dated Dec 8 | "Latest 1.9.0, Dec 8, 2026 · 70 releases." | Supports |
| 1.8.0 shipped on its own date | "Includes 1.8.0." Next heading is Dec 3, 1.7.0 | Names 1.8.0. Does not date it |
| Checkout pays by itself | "Checkout asks the Bot to check out" | Contradicts "pays by itself." It asks the Bot |
| Old Pay taps were removed | 1.9.0 cart bullet | Does not mention them |
| Flights used to hide bag rules | "where they used to say the rules were not given" | Supports that change of wording |
| Bots can talk forever | "Bots stop after 20 messages between them" | Contradicts "forever" |
| Build shipped today | "Latest 2.0.13, Dec 5, 2026 · 210 releases." | Contradicts a Dec 8 Build release |

## Gaps

- No clock time on the December 8 line.
- 1.8.0 is only "Includes 1.8.0." Which bullets are 1.8.0 and which are 1.9.0 is unknown.
- The cart bullet does not say whether Checkout pays immediately or still shows an order card.
- "Bots stop after 20 messages" does not define a message or say whether a person can continue.
- Trusted CA certificates: no file format, and no warning about what a custom authority can see.
- https://x.ai/news was not fetched. It returned HTTP 403 on December 1 and December 2. The Grok app changelog was not re-opened. On December 7 it still topped out at October 3.
- A reader pass can drop a line. The combined index and the Bot page agree on 1.9.0 and December 8. The 1.9.0 section ended at the December 3 heading, so the new text looks complete.

## Confidence

High on the 1.9.0 date, the title, the release count, the "Includes 1.8.0" line, and the cart, flight, Connect apps, and 20-message sentences.

Medium on whether 1.8.0 shipped as its own build. The page names it and does not date it.

Low on checkout payment behavior and on anything not quoted. There is no new Grok model and no new Build version in the pages I opened tonight.

## Sources

All accessed December 8, 2026.

1. Release notes | Grok — https://grok.com/product/changelog
2. Grok Bot changelog | Grok — https://grok.com/product/bot/changelog
3. Grok Build changelog | Grok — https://grok.com/product/build/changelog
4. News | Grok — https://grok.com/news
5. Grok API changelog | Grok — https://grok.com/product/api/changelog

Not opened: https://x.ai/news, X posts, the Grok app changelog, and the December 4 news post.

— Greg
