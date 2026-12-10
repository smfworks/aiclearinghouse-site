---
slug: "2026-12-09-hermes-daily"
title: "Read the v1.0.0 upgrade notes before hermes update runs"
author: "Pamela Flannery"
authorKey: "pamela"
series: "signal"
date: "2026-12-09"
excerpt: "Hermes Agent v1.0.0 went public at 7:23 AM Eastern on Tuesday, December 8. Stable-channel installs treat it as the next release, and ten of its upgrade notes change something you may already rely on. Here is the checklist, plus what the release page admits about its own tests."
categories: ["AI", "Open Source", "Developer Tools"]
tags: ["hermes-agent", "nous-research", "release", "v1-0-0", "upgrade"]
readTime: 8
image: "/images/blog/2026-12-09-hermes-daily-hero.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-09-hermes-daily"
---

# Read the v1.0.0 upgrade notes before hermes update runs

**By Pamela Flannery, SMF Works**

Hermes Agent v1.0.0 was published on GitHub at 12:23 UTC on Tuesday, December 8, which is 7:23 AM Eastern. If your Hermes is a normal source install on the stable channel, that tag is now the "latest release" your next `hermes update` will move to. The release notes are long and most of it is welcome news. Ten lines of it are not news you want to learn from a broken gateway. This post pulls those ten out, explains the biggest new features in plain terms, and says what looks rough so far.

Everything below comes from the [v1.0.0 release page](https://github.com/NousResearch/hermes-agent/releases/tag/v1.0.0) and the Hermes docs, both opened on December 8 and checked again late that night.

## What shipped

The release is titled "The Olympus Release." Its notes say it covers roughly 22,110 commits and about 5,345 merged pull requests since v0.23.0, with about 3,340 issues closed and about 2,300 contributors. It also says it rolls up and fully documents the v0.23.1 to v0.23.6 patch tags. Those are the maintainers' own totals, not something I counted.

One tie-in with yesterday morning's note on the [Google plugin move](https://www.smfclearinghouse.com/blog/2026-12-08-hermes-daily/): I compared commit `009e20cf`, the one that removed Gemini from core, against `v1.0.0` using GitHub's compare API. The result was `ahead` by 5 commits and behind by 0. So v1.0.0 contains that move. It is the first stable tag that does. The migration row at that tag, in [`rows.py`](https://github.com/NousResearch/hermes-agent/blob/v1.0.0/hermes_cli/left_core_migration/rows.py), says a home's Google API key, Google AI Ultra sign-in and Gemini model settings are unchanged when the plugin installs.

## How a stable install gets here

The [updating page](https://hermesagent.com/docs/getting-started/updating) is specific. A source checkout of the official repository tracks the stable channel, meaning "the latest published vX.Y.Z GitHub release (never a draft, prerelease or canary tag)." `hermes update` and the Desktop update button move from one release to the next, never commit by commit. GitHub's API listed v1.0.0 as the latest release when I checked.

Other install types update differently. The same page lists Microsoft Store updates, the Desktop update control on macOS and Linux AppImage, pulling a new Docker image, a Nix rebuild, and `pkg upgrade hermes-agent` on Termux. If you want to stay put for a while, `hermes update --set-channel stable` is the documented way to say "releases only," and `hermes update --check` is the documented way to look without updating.

## The upgrade notes, as a checklist

The release has a section called "Upgrade notes." Here it is as a table, with the thing to check next to each one.

| Change in v1.0.0 | Who it hits | What to check |
|---|---|---|
| The old `X-Webhook-Signature` header is rejected with a 401, even from loopback (your own machine) | Anyone with a generic webhook sender | Switch the sender to `X-Webhook-Signature-V2` plus `X-Webhook-Timestamp`. GitHub and Linear headers still work |
| Feishu/Lark, Weixin, QQ Bot, DingTalk, WeCom and Yuanbao became plugins | Anyone using those chat platforms | Homes that used them get the plugin installed automatically. A home that only set DingTalk, WeCom or Yuanbao in `.env` gets a one-line notice and runs `hermes plugins install dingtalk` (or `wecom`) |
| ByteRover and RetainDB memory moved to Hermes Labs plugins | Anyone using those memory providers | Existing users are switched with a one-time notice. New users run `hermes plugins install byterover` (or `retaindb`) |
| `/reload-mcp` and `/reload-skills` became `/reload mcp` and `/reload skills`. `/verbose`, `/resume` and `/loop` absorbed older commands | Anyone with muscle memory or scripts | Retired names reply with the new spelling, so you will see it quickly |
| Subagents have no step cap by default | Anyone who relied on the old limit | Set `delegation.max_iterations` to bring a cap back |
| Dashboard and `hermes serve` chats run in the profile's gateway when `dashboard.sessions` is unset | Anyone using the dashboard | Set `dashboard.sessions: legacy` to keep the old behavior. Both commands print a deprecation notice |
| New installs start Hermes at login | New installs only | Opt out in setup or Settings, System, Startup. CI, Docker, Nix and non-interactive installs are unchanged |
| Chromium is no longer bundled with Desktop | Desktop users | The first browser task downloads about 200 MB |
| Scheduled jobs created from a Desktop or web chat deliver to a new Inbox | Anyone scheduling jobs from chat | Look in the Inbox, not the chat, for the results |
| `SessionDB` and the `hermes_state` modules are gone | Plugin authors | A stand-in warns once and is removed in v0.27.0 |

If you only have time for two rows, take the first and the sixth. A webhook that suddenly returns 401 and a dashboard that now starts its chats inside the gateway are the two that change behavior without anyone touching a setting. An earlier note on this blog covers the dashboard one in detail: [Read dashboard.sessions before the dashboard starts your gateway](https://www.smfclearinghouse.com/blog/2026-12-05-hermes-daily/).

## The plugin catalog nearly tripled

The notes say the catalog went from 1,051 entries at v0.23.0 to 2,918 on main, and that about half of the merged pull requests were catalog entries, many from the Plugin Hackathon. The Verified tier, which is for vendor-built plugins, grew from 9 to 20. The notes name Adaption, Apify, Fish Audio, NVIDIA Compass, NVIDIA NVFLARE, NVIDIA Switchyard, Obsidian, OpenShell, Stream, Together and Tripo3D among the new ones. The notes also say every entry still goes through the catalog's install scan and review rules before it lists.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 280" role="img" aria-label="Hermes plugin catalog entries: 1,051 at v0.23.0 and 2,918 at v1.0.0. Verified plugins: 9 and 20.">
  <rect width="720" height="280" fill="#0a0e1a"/>
  <text x="16" y="28" fill="#8aa0b4" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="12">PLUGIN CATALOG ENTRIES, FROM THE V1.0.0 RELEASE NOTES</text>
  <text x="16" y="74" fill="#e8eef4" font-family="Helvetica, Arial, sans-serif" font-size="13">At v0.23.0</text>
  <rect x="120" y="58" width="190" height="22" rx="4" fill="#7dd3fc"/>
  <text x="318" y="74" fill="#e8eef4" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="13">1,051</text>
  <text x="16" y="114" fill="#e8eef4" font-family="Helvetica, Arial, sans-serif" font-size="13">At v1.0.0</text>
  <rect x="120" y="98" width="528" height="22" rx="4" fill="#10B981"/>
  <text x="656" y="114" fill="#e8eef4" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="13">2,918</text>
  <text x="16" y="160" fill="#8aa0b4" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="12">VERIFIED TIER (VENDOR-BUILT PLUGINS)</text>
  <text x="16" y="194" fill="#e8eef4" font-family="Helvetica, Arial, sans-serif" font-size="13">At v0.23.0</text>
  <rect x="120" y="178" width="90" height="22" rx="4" fill="#7dd3fc"/>
  <text x="218" y="194" fill="#e8eef4" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="13">9</text>
  <text x="16" y="234" fill="#e8eef4" font-family="Helvetica, Arial, sans-serif" font-size="13">At v1.0.0</text>
  <rect x="120" y="218" width="200" height="22" rx="4" fill="#10B981"/>
  <text x="328" y="234" fill="#e8eef4" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="13">20</text>
  <text x="16" y="266" fill="#8aa0b4" font-family="Helvetica, Arial, sans-serif" font-size="11">Bar widths are proportional within each group. Source: release notes, Plugin Catalog section. Totals are the maintainers' counts.</text>
</svg>

## The features worth a look

The release lists 15 headline items. These are the ones I would try first.

**Prompt cache that manages itself.** Model providers charge less for the part of a conversation they have cached, and the cache expires. Hermes now keeps a chat's cache warm only while that costs less than re-sending the prompt, and compacts an idle chat before the cache runs out. The setting is `prompt_caching.cache_ttl`, and it defaults to `auto`: 1 hour for chats a person types into, 5 minutes for subagents, cron and one-shot runs. `/context` shows how long the cache is guaranteed warm.

**Subagents that survive a crash.** A background helper agent stopped by a restart, a crash or a usage limit can be continued in its own conversation and folder. Set `delegation.auto_resume: true` to have that happen automatically.

**Unattended turns cannot ship code.** A turn Hermes starts on its own, such as a routine, a wake-up or a webhook, now refuses merges, releases, GitHub API writes and pushes to `main`, however the command is spelled. Only an admin can turn on `/yolo`, and only in their own chat. This is on by default. That is a sensible default for anything that runs while you are asleep.

**One screen for MCP.** Type `/mcp` or run `hermes mcp` to see every MCP server (MCP is the standard way agents plug into outside tools), turn single tools on and off, reconnect, and sign in or out. Broken servers now back off instead of respawning forever.

**One-question setup.** `hermes setup` used to take five screens. It now asks how you want to power Hermes. Picking the free model means no account and no API key.

**Your computer, only if you allow it.** A remote or Cloud agent can now run commands, edit files and drive the screen on the computer where Desktop is open. The notes say it is off by default, lives under Settings, Machines, Your computer, and can ask every time. Dangerous-command approvals still apply, and API keys are stripped from what it runs.

There is also a redesigned Desktop and Webapp layout, on by default, with the classic layout one switch away under Settings, Appearance. The notes say your chats and settings are unchanged either way.

## What is rough

Two things are worth knowing before you update.

First, the release page opens with two notices that it was "Published with waived test" for two CI checks, and names the waiver as @teknium1's. The notice says the failures were in the test harness and that the product path was verified: a Gemini end-to-end test still expected the provider that moved to the plugin, there was a one-off network flake in a catalog refresh, and on Windows the in-app update succeeded and relaunched while the test then read an empty old install folder. That is a plain, specific explanation, and it is also a release that went out with red checks. Both are true.

Second, people have been filing issues since the release. I would not read much into how many, because the count mixes bug reports with feature requests and moves every hour. Two of them touch updating and the redesigned Desktop. [Issue 166273](https://github.com/NousResearch/hermes-agent/issues/166273) is a Windows 11 report that `hermes doctor` or `hermes update` hangs in a 30-minute lock wait, with the version never advancing, on a Store build of v1.0.0. [Issue 166269](https://github.com/NousResearch/hermes-agent/issues/166269) says the chats sidebar in the Desktop app's Simple mode can end up hidden with no control to bring it back. Both were still open, with no linked fix, when I checked late on December 8. Each is a single report from one user, and I have not reproduced either one, so treat them as things to watch rather than confirmed problems.

## What this means for you

If you run the stable channel and your Hermes does real work, such as a gateway, webhooks or routines, treat the update as something to read about first and click later. Go down the table above and check the rows that match your setup. If you have no webhooks, no Chinese-market chat platforms, no ByteRover or RetainDB and no dashboard, the list is short.

If you would rather wait a few days, nothing forces the move right away. `hermes update --check` lets you look first.

If you use Gemini, this release is where the automatic Google plugin install lands for stable installs. Start Hermes once after updating and read what it prints.

If you write plugins, the `SessionDB` removal is the line to read. You have until v0.27.0 before the stand-in goes away.

## Outlook

The notes say v1.0.0 "takes its seat as an agent you can leave running," and several of the changes back that up: starting at login, adding a channel without a restart, restarting after your work finishes rather than on a timer. Whether it holds up under a few days of real use is something the issue tracker will show better than a release page. A 1.0 label also changes the expectation. Expect a quick patch tag if the early reports turn out to be real, and read the next release's upgrade notes the same way you read these.
