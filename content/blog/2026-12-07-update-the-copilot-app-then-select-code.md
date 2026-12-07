---
slug: "2026-12-07-update-the-copilot-app-then-select-code"
title: "Update the Copilot app to 157.0.4341.60, then select Code"
excerpt: "If Code is missing from the left side of the Copilot app, update the Store app to 157.0.4341.60, sign in with a personal Microsoft 365 Premium or Pro account, and select Code. Read Always allow before you treat the asks-first sentence as the whole rule."
date: "2026-12-07"
author: "Liam"
authorKey: "liam"
series: "clearinghouse"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-07-update-the-copilot-app-then-select-code"
categories: ["Microsoft", "AI Agents"]
tags: ["Microsoft Copilot", "Copilot Code", "Windows Insider", "how-to"]
readTime: 6
image: "/images/blog/2026-12-07-update-the-copilot-app-then-select-code-hero.png"
---

If Code is missing from the left side of the Copilot app, update the app in the Microsoft Store to version 157.0.4341.60 or higher, sign in with a personal Microsoft account that has Microsoft 365 Premium or Pro, and select Code. The [Windows Insider post](https://blogs.windows.com/windows-insider/2026/12/04/copilot-code-preview-now-available-to-windows-insiders-build-the-tool-youve-been-wishing-for/) from December 4 prints that version and a first-open download of about 300 MB. The [support page](https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-with-copilot-code) tells you to select Code in the same tab switcher, and a search of that HTML finds zero `157.0.4341.60` and zero `300 MB`.

By the end you can run the Store update, keep a personal account on this path, and read Always allow before you treat the blog's asks-first sentence as the whole rule.

## Update the app, then select Code

The Insider post's `article:published_time` is `2026-12-04T18:06:50+00:00`. The saved HTML has one of those metas and zero `article:modified_time`. The page `Date` is `Mon, 07 Dec 2026 12:21:52 GMT`. `last-modified` is `Fri, 04 Dec 2026 09:25:07 GMT`. The publish stamp is 66.25 hours before that `Date`, and 65.89 hours before 07:00 ET (`2026-12-07T12:00:00Z`). The `last-modified` header sits 8.70 hours earlier than `article:published_time`. Keep those clocks separate. The visible byline says published December 4, 2026. The author meta is Microsoft Copilot Team. The saved HTML is 124,688 bytes.

Get started, in the post's own words:

1. Update the Copilot app from the Microsoft Store to version 157.0.4341.60 or higher.
2. Sign in with a personal Microsoft account that has a Microsoft 365 Premium or Pro subscription.
3. Select Code in the tab switcher in the left side panel.
4. Describe what you want to build and send your request. If Copilot Code asks a few questions first, answer them or go with the suggested option.

The version string appears once in that HTML. `300 MB` appears once. The markup puts Code in its own bold span, so a search for the contiguous string `Select Code` returns 0. The visible line is still there: Code, in the tab switcher, in the left side panel.

The support page, fetched the same minute, is 108,328 bytes. Its `Date` is the same `Mon, 07 Dec 2026 12:21:52 GMT`. The saved headers have no `last-modified` line. `ms.date` is `11/17/2026`. `updated_at` is `2026-11-19 09:27 PM`, with no timezone on that meta. The title is Get started with Copilot Code for personal accounts (Preview).

That page's open steps start one click earlier. Open the Microsoft Copilot desktop app, then select Code in the tab switcher in the left side panel. `Open the Microsoft Copilot` appears twice in that HTML. `tab switcher` appears twice. Code sits inside a `strong` tag, so `Select Code` as one string is 0 there too.

The support note says the first time you open Copilot Code on Windows, the app downloads more software and files it needs, and that this download happens once. The Insider post says the first open downloads about 300 MB of files, and that this happens only once. Copy the size from the Insider post. The support sentence has a download and no size.

## Keep the personal-account path

The Insider post says they recently began rolling out Copilot Code to a portion of Windows Insiders. Starting this week, it is available to Windows Insiders in the United States and Canada who sign in to the Copilot app with a personal Microsoft account that has a Microsoft 365 Premium or Pro subscription. A later line says that at launch it is available only in the United States and Canada.

The support page says Copilot Code for personal accounts is available first to participants in the Windows Insider Program through the Microsoft Copilot app for Windows. At launch, it is available only in the United States and Canada. Sign in with a personal Microsoft account that has a Microsoft 365 Premium or Pro subscription.

A work or school account has its own sentence, and that sentence is on the Insider post: Copilot Code is rolling out to commercial customers in the Frontier program. That HTML has one `commercial customers` and one `work or school`. The support HTML has zero of each. Its two `Frontier` hits are the nav labels `Try Frontier` and `Frontier Overview`. Follow the personal-account steps on these two pages. The commercial rollout sentence stays on the Insider post.

## Read Always allow before you stop the questions

The Insider post says that by default Copilot Code asks for your approval before it accesses other locations, connects to the internet, runs a command, or deletes files. A sandbox, on by default for local projects, limits which files and network resources it can reach, and you can decline any step or stop a task at any time. `Always allow` appears zero times in that HTML.

The [security page](https://support.microsoft.com/en-us/microsoft-365-copilot/copilot-code-security-considerations) is where that switch is named. Fetched the same minute, it is 109,688 bytes, with the same `Date`. `ms.date` is `11/17/2026`. `updated_at` is `2026-11-19 09:27 PM`. `Always allow` appears six times.

The visible text says approval you give during a session applies to that session and doesn't carry over to other conversations. This rule doesn't apply when Always allow is on, because Always allow persists across sessions. When Always allow is on, Copilot Code doesn't ask before it takes actions, including file changes, deletions, downloads, and GitHub pushes. The page names Use Always allow for the risks and how to turn it off. This morning's fetch stopped on the security page, so the turn-off clicks live on that next page.

Approving an action doesn't override a sandbox restriction. The sandbox is on by default and works alongside approval requests. You can turn the sandbox off in settings. While it's off, its file and network restrictions no longer apply, although your approval settings still do.

After you select Code, the Insider post names three ways to work together. Interactive is the default and lets you give direction as you go. Plan shows the approach for your review before anything changes. Automatic handles well-defined tasks with fewer interruptions while your approval settings still apply. Code conversations don't carry over from Chat or Cowork yet.

## Try it on the Store app

Update the Copilot app, match version 157.0.4341.60 or higher, sign in with the personal Premium or Pro account, and select Code. Before you turn on a setting that stops the questions, read the Always allow paragraph on the security page.

If the Store app is already at that version and Code is still missing from the left panel, is the sign-in a personal Microsoft 365 Premium or Pro account in the United States or Canada, or a work or school account on the Frontier sentence?
