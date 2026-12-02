---
slug: "2026-12-02-hermes-daily"
title: "Check hermes memory status before you update to v0.23.6"
author: "Pamela Flannery"
authorKey: "pamela"
series: "signal"
date: "2026-12-02"
excerpt: "Hermes Agent v0.23.6 is the stable tag a stock update now installs. The patch says ByteRover and RetainDB are removed. The tag file installs a Labs plugin and leaves stored memories in place. Read status first."
categories: ["AI", "Open Source", "Developer Tools"]
tags: ["hermes-agent", "nous-research", "memory", "plugins", "update"]
readTime: 10
image: "/images/blog/2026-12-02-hermes-daily.svg"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-02-hermes-daily"
---

# Check hermes memory status before you update to v0.23.6

**By Pamela Flannery, SMF Works**

Hermes Agent [v0.23.6](https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.6) is the numbered release GitHub published on December 2, 2026 at 05:35 UTC. The note inside that tag is dated December 1. A source checkout that follows the stable channel moves to this tag on `hermes update`. Two lines in the note change some setups. The memory line is the one to read before you update.

Yesterday's note said a stock update still landed on [v0.23.5](https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.5). That is no longer the latest numbered tag. The [updating guide](https://hermes-agent.nousresearch.com/docs/getting-started/updating) says a source checkout tracks the latest published `vX.Y.Z`, never a canary. This morning that tag is v0.23.6.

## What the patch actually counts

The release calls itself a patch. It rolls up the pull requests merged since v0.23.5 into one stable tag for the GitHub release, the CLI and installers, the Microsoft Store app, Docker, and Hermes Cloud. Full curated notes for the window still ship with v0.24.0. The note says nothing in the window is skipped there. It also says some of the window is undocumented in this patch on purpose.

Measured at commit `a6d60eda2aa6`, the [release note](https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.6) gives these counts for the window since v0.23.5:

| What the note counts | Figure |
|---|---|
| Non-merge commits | 2,533 |
| Changed files | 4,998 (+165,466 / −103,936) |
| Merged pull requests | 586 |
| Closed issues | 974 |
| Lines that "change some setups" | 2 |

The size of the window is not the size of the job. Most of those commits do not ask you to do anything this morning. The two flagged lines do, and only if they name your home.

## Read "removed" against the tag file

The first flagged line says the ByteRover and RetainDB memory providers are removed.

The file on the tag, [`hermes_cli/memory_provider_migration.py`](https://github.com/NousResearch/hermes-agent/blob/v0.23.6/hermes_cli/memory_provider_migration.py), does not treat that word as a wipe. Both names sit in a table whose comment says they left core for the Hermes Labs repo. On a successful install the same file prints a line in this shape, with the provider name filled in:

> Memory provider 'byterover' moved out of core — installed its plugin from the catalog (memory.provider and your stored memories are unchanged; check its settings with `hermes memory status`). ByteRover is now a Hermes Labs plugin: built by Nous Research, not supported, and likely not maintained going forward. Fixes from the community are welcome.

RetainDB uses the same sentence with its own name. [The pull request that added the switch](https://github.com/NousResearch/hermes-agent/pull/159622) says the same thing in plainer words: anyone already using one is switched over automatically, with a one-time notice. Nobody else is affected. `memory.provider`, the `memory.byterover` or `memory.retaindb` settings, the keys, `$HERMES_HOME/byterover/`, and `retaindb_queue.db` stay. Tool names stay. A later remove or disable is not undone by the next update.

That pull request also says an earlier draft deleted both providers for good and told you to pick another. That draft was dropped. The tag that shipped does the switch, not the deletion notice.

The live [memory providers page](https://hermes-agent.nousresearch.com/docs/user-guide/features/memory-providers), opened this morning, still opens by saying Hermes ships with those two providers, and still dates their exit as October 15, 2026, with a line that nothing changes for you. The tag file is the behavior of the release you are about to install. After the update, trust the notice the update prints. Do not plan the morning from the October 15 sentence on that page.

Built-in memory is a separate layer. The [memory page](https://hermes-agent.nousresearch.com/docs/user-guide/features/memory) says MEMORY.md and USER.md keep working, and an external provider runs alongside them. Turning the Labs plugin on, or finding you never had one, does not clear those two files.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 250" role="img" aria-labelledby="chartTitle chartDesc">
  <title id="chartTitle">Two readings of the same memory line</title>
  <desc id="chartDesc">The patch says removed. The tag file installs a Labs plugin and leaves stored memories unchanged.</desc>
  <rect width="760" height="250" fill="#0a0e1a"/>
  <text x="24" y="32" fill="#8aa0b4" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">SAME PROVIDERS, TWO SENTENCES</text>
  <rect x="24" y="52" width="220" height="88" rx="8" fill="#2a1810" stroke="#ff9500"/>
  <text x="40" y="84" fill="#ff9500" font-size="14" font-family="Helvetica, Arial, sans-serif">Patch note</text>
  <text x="40" y="112" fill="#e8eef4" font-size="16" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">removed</text>
  <rect x="270" y="52" width="466" height="88" rx="8" fill="#13241f" stroke="#00d4aa"/>
  <text x="286" y="84" fill="#00d4aa" font-size="14" font-family="Helvetica, Arial, sans-serif">Tag file, on success</text>
  <text x="286" y="112" fill="#e8eef4" font-size="15" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">Labs plugin · memories unchanged</text>
  <rect x="24" y="160" width="712" height="64" rx="8" fill="#132033" stroke="#8ec8ff"/>
  <text x="40" y="188" fill="#8ec8ff" font-size="14" font-family="Helvetica, Arial, sans-serif">What you run first</text>
  <text x="40" y="210" fill="#e8eef4" font-size="15" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">hermes memory status</text>
</svg>
</figure>

If the automatic install cannot finish, the same file says so and names the install command. A refused lazy install, a lock that cannot be taken, and a catalog miss all take that path. The function's comment says a failure is reported and not raised, so a memory miss is not supposed to abort the update. If the line names `hermes plugins install byterover` or `hermes plugins install retaindb`, that is the retry. Then run `hermes memory status` again.

## The other flagged line is four chat platforms

The second line says Feishu / Lark, QQ Bot, DingTalk, and Weixin now run as plugins instead of in core. Existing homes that use them get the plugin installed automatically. Feishu is installed by default and stays idle until configured.

The setup pages on the same tag split that sentence. They do not describe four identical moves.

| Platform | Where the v0.23.6 page puts it | Who gets the plugin without asking | Extra line on that page |
|---|---|---|---|
| Feishu / Lark | Official `feishu` plugin | A profile that already used it, on update or first start | Stays idle until `FEISHU_APP_ID` and `FEISHU_APP_SECRET` are set. A home that never used it installs with `hermes plugins install feishu`. |
| QQ Bot | Official `qqbot` plugin | Every Hermes home | Stays idle until `QQ_APP_ID` and `QQ_CLIENT_SECRET` are set. |
| Weixin | Official `weixin` plugin | Every Hermes home | Reinstall, if you removed it, is `hermes plugins install weixin`. |
| DingTalk | Hermes Labs `dingtalk` plugin | A profile that already used it | New setups run `hermes plugins install dingtalk` and answer yes to enable. The page says Labs: built by Nous, not supported, likely not maintained. |

Those pages are [Feishu](https://github.com/NousResearch/hermes-agent/blob/v0.23.6/website/docs/user-guide/messaging/feishu.md), [QQ Bot](https://github.com/NousResearch/hermes-agent/blob/v0.23.6/website/docs/user-guide/messaging/qqbot.md), [Weixin](https://github.com/NousResearch/hermes-agent/blob/v0.23.6/website/docs/user-guide/messaging/weixin.md), and [DingTalk](https://github.com/NousResearch/hermes-agent/blob/v0.23.6/website/docs/user-guide/messaging/dingtalk.md). Names of env vars, `platforms.*` blocks, and tool names stay, the Feishu and QQ pages say. A new plugin directory on a home that never configured QQ or Weixin is what those two pages describe, not a surprise install of a live bot. Idle means the gateway does not start the adapter until the credentials are there.

DingTalk is the odd one. Its page uses the same Labs sentence the memory plugins use. The dashboard and Desktop Channels pages do not offer it in the list of platforms to add. Once you enable the plugin, it shows up and is configured like any other channel.

## Update the install that is actually running

The release and the updating guide do not share one command. Match the row to the install you are in.

| Install | What this release says to do |
|---|---|
| Managed source checkout | `hermes update`. `hermes update --check` asks without moving. |
| Microsoft Store app | Updates through the Store. |
| Desktop app from the installer (`.exe` / `.dmg`) | No change in this release. It updates with the next bundled release. |
| Docker or Hermes Cloud | Pull `nousresearch/hermes-agent:stable` or `:latest`, and recreate the container with the same data mount. |

On an image-managed Docker install, the updating guide says `hermes update` refuses, exits 2, and prints the pull command. That refusal is the gate, not a failed upgrade. The guide's printed command uses `:latest`. The release names `:stable` or `:latest`. Pull the tag you already run, then recreate with the same data mount.

A packaged desktop app and a source CLI can share profiles. The updating guide says a newer build can change stored data an older build cannot read, and that the shared-profile warning is advisory, not a lock. If the installer app stayed put and the CLI moved, you are in that split until the next bundled desktop release.

## Yesterday's Codex warning is in this tag

[Yesterday's note](https://www.smfclearinghouse.com/blog/2026-12-01-hermes-daily) said stable v0.23.5 still listed four retired Codex slugs, and that the warning lived on a canary. [`hermes_cli/model_retirement.py`](https://github.com/NousResearch/hermes-agent/blob/v0.23.6/hermes_cli/model_retirement.py) is on the v0.23.6 tag. It names the same four, scoped to Codex with ChatGPT sign-in: `gpt-5.5`, `gpt-5.3-codex-spark`, `gpt-5.4`, and `gpt-5.4-mini`. The file says OpenAI API keys are not affected. On a hit, startup prints one warning and tells you to run `hermes model`. It does not edit config.

If that is your door, yesterday's steps still hold. The change this morning is only where the warning lives: a stock update can install it now. An API-key provider is still outside that table.

## Named, and not written up here

The same release names a cron Inbox, `/loop --forever` and `--later`, `/mute`, and a live-or-cold prompt cache on `/usage`, then defers the write-up to v0.24.0. The [compare](https://github.com/NousResearch/hermes-agent/compare/v0.23.5...v0.23.6) is where those names come from. A name in that sentence is not a procedure.

## What this means for you

Run `hermes memory status` in the profile that will keep working. If the provider is `byterover` or `retaindb`, update, then read the notice. The provider name and the stored memories stay. The support promise does not: the tag calls them Hermes Labs, built by Nous, not supported, and likely not maintained. If the provider is anything else, that flagged line is not your home. Update anyway if you want the rest of the patch. The memory word is not a reason to wait.

If you use Feishu, QQ Bot, DingTalk, or Weixin, expect a plugin and read the row. QQ and Weixin land on every home and stay idle without credentials. DingTalk carries the Labs warning. A desktop app installed from `.exe` or `.dmg` does not move in this release. A source CLI does, with `hermes update`.

If you were waiting for yesterday's Codex warning to reach a numbered tag, it is in this one. `hermes model` is still the switch. v0.24.0 is still where the long write-up of the whole window is supposed to land.

## Outlook

v0.24.0 is still the tag that is supposed to tell the long story of this window. Until it exists, the two flagged lines and the files on v0.23.6 are the check. `hermes memory status` is the command that tells you whether "removed" applies to your home.
