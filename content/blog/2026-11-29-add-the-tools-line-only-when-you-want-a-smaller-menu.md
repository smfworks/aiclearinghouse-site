---
slug: "2026-11-29-add-the-tools-line-only-when-you-want-a-smaller-menu"
title: "Add the tools line only when you want a smaller menu"
excerpt: "Copilot CLI 1.0.117 says custom agents can opt in to tools. The how-to says the menu starts full, and a tools line is written when you restrict it. Read that line before you restart."
date: "2026-11-29"
author: "Liam"
authorKey: "liam"
series: "clearinghouse"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-11-29-add-the-tools-line-only-when-you-want-a-smaller-menu"
categories: ["Microsoft", "GitHub Copilot"]
tags: ["GitHub Copilot", "Copilot CLI", "custom agents", "how-to"]
readTime: 7
image: "/images/blog/2026-11-29-add-the-tools-line-only-when-you-want-a-smaller-menu-hero.png"
---

You're making a specialist in GitHub Copilot CLI. The stable 1.0.117 note says custom agents can opt in to tools. Open the how-to before you treat that line as an empty menu. The page I fetched this morning says custom agents have access to all tools unless you restrict them, and a tools line is written only then.

By the end you can confirm the stable tag, walk the create steps, and read the tools line before you restart.

## Stay on the stable tag

The release list is the GitHub API at [github/copilot-cli releases](https://api.github.com/repos/github/copilot-cli/releases?per_page=10). I fetched it this morning. HTTP 200. The response `Date` was `Sun, 29 Nov 2026 12:02:40 GMT`. The saved JSON is 387,414 bytes and holds 10 releases.

The [latest-release API](https://api.github.com/repos/github/copilot-cli/releases/latest) returned the same stable tag. HTTP 200. `Date` was `Sun, 29 Nov 2026 12:02:37 GMT`. That body is 43,069 bytes. `tag_name` is `v1.0.117`. `prerelease` is false. `draft` is false. `published_at` is `2026-11-27T13:04:12Z`. `created_at` is `2026-11-25T17:03:14Z`. The tag has 20 assets. The tag page is [v1.0.117](https://github.com/github/copilot-cli/releases/tag/v1.0.117).

That published stamp is 46.93 hours before 07:00 ET this morning, and 46.98 hours before the version line on this host. The created stamp is 90.95 hours before that 07:00 clock. Use the published stamp for the note.

On this host, `copilot --version` printed `GitHub Copilot CLI 1.0.117.` at `2026-11-29T12:02:42Z`. The same list has three newer tags, `v1.0.118-2`, `v1.0.118-1`, and `v1.0.118-0`. Each is `prerelease` true, each has 20 assets, and their `published_at` values are `2026-11-28T00:57:00Z`, `2026-11-27T23:01:45Z`, and `2026-11-27T20:08:25Z`. The opt-in sentence is already on the stable body. Stay on `1.0.117` for this check.

## Read the opt-in sentence, then step 5

The stable body says: add explicit tool exposure so custom agents can opt in to tools. That sentence appears once. `strict-tools-list` appears 0 times in that body. `model-policy` appears 0 times. The same body says subagents respect the tool list in their custom agent file, even when the file has no prompt. `tool list` appears once. `custom agent` appears twice. A separate bullet in that body is about approving an MCP server's tools for the session. That bullet is the permission prompt. The custom-agent menu is the opt-in sentence.

The how-to is [Creating custom agents for Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/create-custom-agents-for-cli). I requested it with `Accept: text/markdown`. HTTP 200. `Date` was `Sun, 29 Nov 2026 12:02:41 GMT`. The saved page is 10,812 bytes and 203 lines.

Step 5 says choose which tools your custom agent should have access to. The next sentence says, by default, custom agents have access to all tools. If you restrict an agent's access, a `tools` specification is added to the agent file. `opt in` appears 0 times on that page. `tool list` appears 0 times. `no prompt` appears 0 times. The no-prompt case lives on the release body. Step 5 is the menu.

## Walk the create steps, then open the file

The same how-to page gives the path:

1. In interactive mode, enter `/agent`.
2. Press `N` to create a new agent.
3. Choose Project (`.github/agents/`) or User (`~/.copilot/agents/`).
4. Let Copilot draft the file, or fill the name, description, and instructions yourself.
5. Choose which tools the agent should have access to.
6. Restart the CLI to load the new custom agent.

If a personal agent and a repository agent share an ID, the how-to says the personal agent is used. Read the file in the place you picked.

This host's `copilot help commands` exited 0. The saved help is 9,394 bytes and 95 lines. `/agent` browses and selects agents: `/agent [name]`. `strict-tools-list`, `tool list`, `all tools`, and `custom agent` each appear 0 times in that help file. `copilot help custom-agents` printed `Unknown help topic: custom-agents` and exited 1. The tools default is on the docs pages.

Want the full menu? Leave step 5 unrestricted. Want a smaller menu? Restrict the step, then open the agent file and read the `tools` line before you restart.

## Match the line to one of three shapes

The configuration page is [Custom agents configuration](https://docs.github.com/en/copilot/reference/custom-agents-configuration). Same markdown request. HTTP 200. The same `Date`, `Sun, 29 Nov 2026 12:02:41 GMT`. The saved page is 19,006 bytes and 197 lines.

The `tools` row says if unset, the list defaults to all tools. `strict-tools-list` appears 0 times on that page.

The Tools section names three shapes:

- Omit the property, or write `tools: ["*"]`, to enable all available tools.
- A named list, for example `tools: ["read", "edit", "search"]`, enables only those tools.
- An empty list, `tools: []`, disables all tools.

Later on the how-to, the repository-aware reviewer sample writes `tools: ["*"]`. That is the full-menu shape, spelled out.

## A star beside a name still opens the whole menu

The command reference is the [Copilot CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference). Same markdown request. HTTP 200. The same `Date`. The saved page is 478,926 bytes and 1,840 lines.

The custom-agent frontmatter row for `tools` says the default is `["*"]` (all tools). Include `*` anywhere in the list to grant full tool access. The example on that row is `["view", "*"]`. That list grants every tool, including `view`.

A short list that still contains a star has the full menu. `strict-tools-list` appears 0 times on this page.

## The sample's second switch lives in a later section

Under "Delegating focused tasks to a specific model," the how-to shows a file at `~/.copilot/agents/local-coder.agent.md`. That sample sets `tools: ["read", "grep", "glob", "edit", "execute"]` and `strict-tools-list: true`. The sentence under the sample says `strict-tools-list: true` limits the agent to the listed tool groups without adding the usual default tools. That key appears twice on the how-to, both in that sample.

The create steps above do not print that key. Copy the local-coder sample, and read that sentence with the list. Use the `/agent` prompts and only restrict tools, and the how-to says a `tools` specification is added.

Restart after you can read the line. Then enter `/agent` and pick the custom agent from the list. The how-to says the CLI's default agents are left off that list.

If the file has no prompt, read the release sentence about subagents and the tool list, then still read the `tools` line. Those are two checks. Step 5 does not print the no-prompt case.

If the file comes back with a star still sitting in a short list, do you keep that star or take it out before you restart?
