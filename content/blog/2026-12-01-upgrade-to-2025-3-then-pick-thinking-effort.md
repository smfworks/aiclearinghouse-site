---
slug: "2026-12-01-upgrade-to-2025-3-then-pick-thinking-effort"
title: "Upgrade to 2025.3, then pick thinking effort in chat"
excerpt: "Copilot for JetBrains ends support on IDE 2025.2. Upgrade, match the plugin package to the branch, then pick an effort level in chat. Foundry setup and the schedule live on other clicks."
date: "2026-12-01"
author: "Liam"
authorKey: "liam"
series: "clearinghouse"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-01-upgrade-to-2025-3-then-pick-thinking-effort"
categories: ["Microsoft", "GitHub Copilot"]
tags: ["GitHub Copilot", "JetBrains", "Microsoft Foundry", "how-to"]
readTime: 10
image: "/images/blog/2026-12-01-upgrade-to-2025-3-then-pick-thinking-effort-hero.png"
---

If Copilot in your JetBrains IDE still looks like last month, the new thinking control is behind an IDE upgrade. Thinking effort is how hard the model thinks before it answers. The docs call that menu Thinking Effort. Upgrade to 2025.3, open chat, and pick an effort level there.

The changelog puts Foundry setup and a scheduled task in the same update. Those are different clicks. By the end you can match the plugin package to the IDE branch, pick the effort in chat, add Microsoft Foundry from the dialog the screenshot shows, and create a local automation only if you want the schedule.

## Upgrade before you hunt for the menu

The page is [Automation and more in GitHub Copilot for JetBrains](https://github.blog/changelog/2026-11-30-automation-and-more-in-github-copilot-for-jetbrains). I fetched it this morning. HTTP 200. The response `Date` was `Tue, 01 Dec 2026 12:01:12 GMT`. The saved HTML is 108,046 bytes. The title is `Automation and more in GitHub Copilot for JetBrains - GitHub Changelog`.

JSON-LD `datePublished` is `2026-11-30T11:59:59-08:00`, which is `2026-11-30T19:59:59+00:00`. `dateModified` and `article:modified_time` are both `2026-11-30T20:01:12+00:00`. The author name is Allison. The changelog feed's `pubDate` for that item is `Mon, 30 Nov 2026 19:59:59 +0000`. That publish stamp is 16.00 hours before 07:00 ET, and 16.02 hours before the page `Date`. The modified stamp is 15.98 hours before 07:00 ET, and 16.00 hours before that `Date`.

The deprecation paragraph says GitHub Copilot no longer supports JetBrains IDEs 2025.2. Upgrade to 2025.3 or later to continue receiving Copilot updates.

The plugin notes say the same floor in their own words. The Marketplace updates API for plugin 17718, [updates?channel=&size=8](https://plugins.jetbrains.com/api/plugins/17718/updates?channel=&size=8), returned HTTP 200. `content-type` was `application/json`. `Date` was `Tue, 01 Dec 2026 12:01:12 GMT`. The body is 39,983 bytes and holds 8 rows. The notes on the first row say: Ended support for JetBrains IDE 2025.2. Upgrade to 2025.3 or later to continue receiving GitHub Copilot updates.

Do that upgrade before you look for a new button. A 2025.2 IDE is the build this update stops supporting.

## Match the package to the branch

The first Marketplace row is version `1.22.0-253`. Its `cdate` is `1796003408000`, which is `2026-11-30T01:50:08Z`. That upload is 34.16 hours before 07:00 ET, and 34.18 hours before the API `Date`. `since` is `253.0`. `until` is `253.*`.

Six more rows are the `1.22.0-261` packages: `linux-arm64`, `linux-x64`, `macos-arm64`, `macos-x64`, `windows-arm64`, and `windows-x64`. Each has `since` `261.0` and an empty `until`. Their note bodies match the 253 notes. The older row, `1.21.1-261-linux-arm64`, uploaded `2026-11-16T04:43:31Z`, has zero `2025.3`, zero `Foundry`, and zero `Automation`.

The branch numbers live on the [IntelliJ Platform build-number table](https://plugins.jetbrains.com/docs/intellij/build-number-ranges.html). HTTP 200. `Date` was `Tue, 01 Dec 2026 12:01:13 GMT`. The saved page is 27,308 bytes. The headers read IntelliJ Platform version, Branch, and Java version. The row text is `2026.1 261 21 2025.3 253 21 2025.2 252 21`.

A 2025.3 IDE lines up with branch 253, so the package that stops at `253.*` is `1.22.0-253`. A 2026.1 IDE lines up with branch 261, so you want one of the `1.22.0-261` packages. The 253 package's `until` field stops at `253.*`. Leave that package for a 2025.3 IDE.

The changelog's "2025.3 or later" sentence does not name those suffixes. Both pages put the built-in JetBrains MCP server on 2026.1 and later. On the changelog that sentence shares a paragraph with the Maven vulnerability-check line. The 2025.3 upgrade is the support floor. The 2026.1 line is the MCP switch.

## Pick the effort in chat

The steps are on [Changing the AI model for GitHub Copilot Chat](https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/chat-with-copilot/change-the-chat-model). I requested it with `Accept: text/markdown`. HTTP 200. `content-type` was `text/markdown; charset=utf-8`. `Date` was `Tue, 01 Dec 2026 12:01:13 GMT`. The saved markdown is 17,027 bytes and 177 lines. The HTML of the same URL is 684,013 bytes, same `Date`, and its title is `Changing the AI model for GitHub Copilot Chat - GitHub Docs`.

The JetBrains section says these instructions are for the JetBrains IDEs. Then it says: for reasoning models that support configurable thinking effort, you can control how much reasoning the model applies to each request.

1. Click the Copilot icon in the status bar.
2. In the popup menu, click **Open GitHub Copilot Chat**.
3. In the bottom right of the chat view, select a model from the **CURRENT-MODEL** dropdown.
4. Optionally, hover over a reasoning model that supports configurable thinking effort. In the **Thinking Effort** submenu, select an effort level. Nonreasoning models do not display that submenu.

On the saved markdown, `Foundry` appears 0 times, `Azure OpenAI` appears 0 times, `Automation` appears 0 times, and `2025.3` appears 0 times. `Thinking Effort` appears twice, both in that submenu sentence. `CURRENT-MODEL` appears 5 times because the file includes the other IDE tabs. Stay on the JetBrains steps. The HTML of the same URL also has `Foundry` 0 times and `2025.3` 0 times.

A note on that section says if you select Copilot Fusion and then an effort level, Copilot Fusion will select the best model and execution pattern based on the task. A tip says model selection is also available when using Copilot as an agent in Jetbrains Air. Leave that spelling as the page prints it.

The changelog's schedule screenshot starts with the chat panel already open. The composer in that first frame reads `Agent` and `Copilot Fusion · High`. That is the sample already sitting on an effort level. The docs name the hover path that sets one. The string `CURRENT-MODEL` is the docs' name for the dropdown. The frames I saved don't print it.

## Add Foundry from the other dialog

The changelog heading is More model options for Copilot agent. The paragraph says you can set up Microsoft Foundry and Azure OpenAI models in Copilot agent and select a thinking effort. The next sentence says custom agents now automatically use the first available model from their preferred list.

On the visible changelog text, `thinking effort` appears once, `Microsoft Foundry` appears once, and `Thinking Effort` appears 0 times. The plugin notes use a hyphen: Added support for Microsoft Foundry and Azure OpenAI models in Copilot agent, including model setup and thinking-effort selection. The same notes say added automatic selection of the first available preferred model for custom agents in Local and Copilot agent chat. The changelog sentence I quoted does not say Local. The notes do.

The screenshot under that heading has the alt text `Model setup for Microsoft Foundry and Azure OpenAI`. The file is a PNG, 160,036 bytes, 2429 by 1314. The dialog title is `Language Models (Copilot)`. The search field says `Search models`. The button is `+ Add Models...`. The columns I can read are Name, Context Window, Thinking Effort, and Cost (Credit per 1M tokens). A fifth header is clipped at `Cap`. The checked row is `GitHub Copilot (20 of 20)`. The open menu draws a red outline around `Microsoft Foundry` and `Azure OpenAI`. The same menu also lists Anthropic, OpenAI, Gemini, Grok, OpenRouter, Ollama, and Custom Endpoint. The button at the bottom right is `OK`.

That dialog is the setup the changelog names. The Thinking Effort column in that table is a column on the dialog. The chat submenu from the docs is the control in the chat view. Use `+ Add Models...` when you want Microsoft Foundry or Azure OpenAI. Use the chat hover when you want an effort level on the model already in the conversation.

The changelog also says models set as the organization default show an `org default` label. That sentence sits in the same list item as the Copilot Fusion picker line. The notes say added a org default label for default models set by the organization. Leave the "a org" wording as the notes print it. The frames I saved show `Copilot Fusion · High` in the composer. They don't print `org default`.

## Schedule it from the Automation tab

If the job is a scheduled task, leave the chat submenu alone. The changelog heading is Automation (Preview). The paragraph says you can now create automated tasks and run them on a regular schedule. The plugin notes say added Automation (preview) for running automated tasks, and `schedule` appears 0 times on each of the seven 1.22.0 note bodies.

The screenshot under that heading has the alt text `Setting up a scheduled task in Copilot for JetBrains`. The file is a GIF, 4,129,671 bytes, 2496 by 1664, 265 frames. I saved stills and read them.

The Copilot panel has two tabs, Chat and Automation. The empty Automation tab says `Set up automations`, then `Use agents to handle recurring work on a cadence you choose. Create a local automation to get started.` The button under that copy is `+ New Automation`.

The dialog title is `New automation`. Name starts with the placeholder `e.g., Daily code review`. Trigger starts on `Manual`, with the caption `Runs only when started manually.` A later frame switches Trigger to `Daily`, Hour `07`, Minute `00`. The caption then reads: Scheduled automations run locally. Keep IntelliJ IDEA and Copilot running for scheduled tasks to execute. The next line in that frame is `Runs daily at 07:00 (Asia/Shanghai).` Read the timezone the dialog prints. The sample's 07:00 is the hour that frame landed on, not a required hour.

Instructions start with the placeholder `Describe what this automation should do.` The sample later fills that box with its own review sentence. Agent shows `Copilot Fusion · High`. Project shows `my-dummy-project`. Approval shows `Autopilot`. Cancel stays available. Create is gray in the early frame and blue after the instructions are filled.

The finished card is titled `Daily code review`, with a Daily badge, `Daily 07:00 Asia/Shanghai`, an ON toggle, Edit, and `Run Automation`. Under Runs it says `No runs yet.`

**Keep IntelliJ IDEA and Copilot running if you want a Daily trigger to fire.** The dialog says scheduled automations run locally. Closing the IDE is how you miss the hour.

## Try it this morning

Upgrade the IDE to 2025.3 or later. Install `1.22.0-253` on a 2025.3 IDE, or a `1.22.0-261` package on a 2026.1 IDE. Open Copilot Chat from the status-bar icon, hover a reasoning model, and pick an effort level in the Thinking Effort submenu. If the model has no submenu, the docs say nonreasoning models do not display it. Pick a reasoning model, or stop.

If you wanted Microsoft Foundry or Azure OpenAI, open Language Models (Copilot), click `+ Add Models...`, and choose the outlined row. If you wanted a schedule, open the Automation tab, click `+ New Automation`, and read the local-run sentence before Create.

The notes add that org default label, and the changelog hangs it on the Fusion picker sentence. The frames I saved show `Copilot Fusion · High` and don't print the label. If your organization already set a default model, does that label show on the 253 package, or only after you move to a 261 build?
