---
slug: "2026-11-30-leave-model-off-until-you-read-the-key"
title: "Leave --model off until you read which key the page prints"
excerpt: "Copilot CLI 1.0.117 is the stable tag. The custom-agent how-to prints model-policy. The command reference table prints modelPolicy. Read both before you pass the flag."
date: "2026-11-30"
author: "Liam"
authorKey: "liam"
series: "clearinghouse"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-11-30-leave-model-off-until-you-read-the-key"
categories: ["Microsoft", "GitHub Copilot"]
tags: ["GitHub Copilot", "Copilot CLI", "custom agents", "how-to"]
readTime: 8
image: "/images/blog/2026-11-30-leave-model-off-until-you-read-the-key-hero.png"
---

You're about to name a model on the command for a specialist in GitHub Copilot CLI. Leave that flag off until you read which key the page prints. The how-to I fetched this morning spells the lock as `model-policy`. The command reference's frontmatter table spells it as `modelPolicy`.

By the end you can confirm the stable tag, find both spellings, and leave `--model` off on the next command.

## Stay on the stable tag

The release list is the GitHub API at [github/copilot-cli releases](https://api.github.com/repos/github/copilot-cli/releases?per_page=8). I fetched it this morning. HTTP 200. The response `Date` was `Mon, 30 Nov 2026 12:01:03 GMT`. The saved JSON is 309,940 bytes and holds 8 releases.

The [latest-release API](https://api.github.com/repos/github/copilot-cli/releases/latest) returned the same stable tag. HTTP 200. `Date` was `Mon, 30 Nov 2026 12:01:03 GMT`. `Last-Modified` was `Fri, 27 Nov 2026 13:04:12 GMT`. That body is 43,072 bytes. `tag_name` is `v1.0.117`. `name` is `1.0.117`. `prerelease` is false. `draft` is false. `published_at` is `2026-11-27T13:04:12Z`. `created_at` is `2026-11-25T17:03:14Z`. The tag has 20 assets. The tag page is [v1.0.117](https://github.com/github/copilot-cli/releases/tag/v1.0.117).

That published stamp is 70.93 hours before 07:00 ET this morning, and 70.95 hours before the version line on this host. The created stamp is 114.95 hours before that 07:00 clock. Use the published stamp.

On this host, `copilot --version` printed `GitHub Copilot CLI 1.0.117.` at `2026-11-30T12:00:55Z`. The same list has three newer tags, `v1.0.118-2`, `v1.0.118-1`, and `v1.0.118-0`. Each is `prerelease` true, each has 20 assets, and their `published_at` values are `2026-11-28T00:57:00Z`, `2026-11-27T23:01:45Z`, and `2026-11-27T20:08:25Z`. Those are 59.05, 60.97, and 63.86 hours before 07:00 ET. The npm registry at [@github/copilot](https://registry.npmjs.org/@github/copilot) returned HTTP 200 at `Mon, 30 Nov 2026 12:01:42 GMT`. Its `latest` dist-tag is `1.0.117`, with a registry time of `2026-11-27T13:04:16.464Z`, 4.464 seconds after `published_at`. There is no npm time for a stable `1.0.118`. The `prerelease` dist-tag is `1.0.118-2`. Stay on `1.0.117` for this check.

The stable body is 5,434 bytes. `model-policy` appears 0 times. `modelPolicy` appears 0 times. `--model` appears 0 times. The opt-in sentence about tools already has [yesterday's how-to](https://www.smfclearinghouse.com/blog/2026-11-29-add-the-tools-line-only-when-you-want-a-smaller-menu/). This check is the lock key.

## Read the sample's lock line

The how-to is [Creating custom agents for Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/create-custom-agents-for-cli). I requested it with `Accept: text/markdown`. HTTP 200. `content-type` was `text/markdown`. `Date` was `Mon, 30 Nov 2026 12:01:03 GMT`. The saved page is 10,812 bytes and 203 lines.

The section on delegating a focused task shows a sample file, `~/.copilot/agents/local-coder.agent.md`. The sample's model line is the placeholder `LOCAL-PROVIDER/LOCAL-MODEL`. The next frontmatter line is `model-policy: required`. The sentence under the sample says that line requires the configured model rather than treating it as a preference.

`model-policy` appears 2 times on that page. Both hits are that lock. `modelPolicy` appears 0 times. `--model` appears 0 times. The sample also sets a tools line. Yesterday's post already walks that menu. Stay on the model line here.

## Read both spellings on the command reference

The command reference is the [Copilot CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference). Same markdown request. HTTP 200. `Date` was `Mon, 30 Nov 2026 12:01:42 GMT`. The saved page is 479,080 bytes and 1,840 lines.

The `--model=MODEL` row says an explicit `--model` takes precedence over a custom agent's `model` unless the agent sets `model-policy: required`. That hyphenated spelling appears once, inside that sentence. `--model` appears 3 times on the page: twice in that row, and once in a later paragraph that tells you to use the flag or `COPILOT_MODEL`. That later paragraph does not name the lock.

Scroll to the custom agent frontmatter table. The key there is `modelPolicy`. Its row says `"preferred"` is the default, and that lets `model` or `models` be overridden by a `subagents` override or the `/subagents` picker. `"required"` locks dispatch to one of the authored models. Overrides are rejected, and the picker's Model entry is disabled.

`modelPolicy` appears 4 times. One hit is that table row. One is the `/subagents` command row, which says a required policy shows a locked Model entry and a Model enforcement row reading "required - cannot be overridden" (or "required by agent definition" when the agent definition itself sets the policy). The other two sit in the paragraph under the table. That paragraph says a declared model that can't be honored falls back to the session's value, unless the agent declares `modelPolicy: "required"`, in which case dispatch is refused rather than silently substituting an unauthored model.

The same table's `model` row says, when unset, the agent inherits the outer agent's model. When the session model is set to Auto, subagents always inherit the resolved session model regardless of this field. Keep those two sentences on that row.

## Open the configuration page, then this host's help

The configuration page is [Custom agents configuration](https://docs.github.com/en/copilot/reference/custom-agents-configuration). HTTP 200. `Date` was `Mon, 30 Nov 2026 12:01:03 GMT`. The saved page is 19,006 bytes and 197 lines.

Its `model` row says, if unset, the agent inherits the default model. That phrase appears once. `model-policy` appears 0 times. `modelPolicy` appears 0 times. The tools row on that page says, if unset, the line defaults to all tools. That tools sentence belongs with yesterday's post. The model row here prints "the default model." The command reference prints "the outer agent's model" and, for an Auto session, "the resolved session model." Read each phrase on the page that prints it.

On this host I ran three help commands at `2026-11-30T12:02:46Z` through `2026-11-30T12:02:47Z`. Each exited 0.

`copilot --help` is 16,870 bytes and 386 lines. `--model` appears 2 times. One is the flag. The text under it says set the AI model to use, and `auto` lets Copilot pick automatically. The other is an example line that passes the flag with a model id. `model-policy` appears 0 times. `modelPolicy` appears 0 times.

`copilot help config` is 52,313 bytes and 674 lines. The `model` key there is the CLI's own model setting. The line says you can change it with `/model` or the `--model` flag. `model-policy` appears 0 times. `modelPolicy` appears 0 times. `--model` appears once, in that sentence.

`copilot help commands` is 9,394 bytes and 95 lines. `/subagents` says configure each subagent's model and settings, or turn it on or off. `model-policy`, `modelPolicy`, and `--model` each appear 0 times. The picker text about a locked Model entry lives on the command reference.

## Leave the flag off

Run `copilot --version`. If it prints `GitHub Copilot CLI 1.0.117.`, stay there for this check.

Open the how-to sample. Read `model-policy: required` and the sentence that says it requires the configured model rather than treating it as a preference.

Open the command reference. Read the `--model` row, then the `modelPolicy` row. Write down which spelling each one uses.

Open the configuration page. Read the inherit sentence it prints, and search both spellings.

On your machine, run `copilot --help` and look at the `--model` paragraph. On 1.0.117 here, that paragraph sets the model and leaves the lock to the docs.

Leave `--model` off until you have read both spellings. If you pass the flag anyway, the command reference says an explicit flag takes precedence unless the agent sets `model-policy: required`.

The `v1.0.118-0` body has a different sentence: organization custom agents use their configured model when it is available and you haven't specified a model with `--model`. That sentence appears once. `model-policy` appears 0 times in that body. `modelPolicy` appears 0 times. Keep that sentence with the prerelease. The docs lock is the pair of spellings above.

The changelog, Foundry, Agent Framework, M365, Tech Community Foundry, and Azure Blog feeds were fetched this morning. Their newest item stamps sit before `2026-11-27T12:00:00Z`, the 72-hour line before 07:00 ET. The VS Code feed's first item is an Insiders page dated `2026-12-02T17:00:00.000Z`. The dated 1.148 item is `2026-11-25T17:00:00.000Z`. The stable CLI tag is the page still inside the window.

Try it today. Open the three doc URLs, search `model-policy` and `modelPolicy`, and leave the flag off on the next command.

If you already have a custom agent file on 1.0.117, which spelling does the session honor when you pass `--model`?
