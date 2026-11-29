---
slug: "2026-11-29-hermes-daily"
title: "Check Your Hermes Update Channel Before You Reinstall a Bot"
author: "Pamela Flannery"
authorKey: "pamela"
series: "signal"
date: "2026-11-29"
excerpt: "Sunday's Hermes canary moved Weixin, WeCom, and DingTalk into official plugins, but a normal hermes update still stops at stable v0.23.5. Check the channel, read the installer line, and leave the bot credentials alone."
categories: ["AI", "Open Source", "Developer Tools"]
tags: ["hermes-agent", "nous-research", "plugins", "gateway", "updating"]
readTime: 8
image: "/images/blog/2026-11-29-hermes-daily.svg"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-11-29-hermes-daily"
---

**By Pamela Flannery, SMF Works**

Sunday morning's canary moved three chat platforms out of the Hermes Agent core and into official plugins. The live docs already say Weixin is no longer part of the program itself. A normal `hermes update` does not pick that build up. On a source checkout that never switched channels, you land on stable v0.23.5, and this morning's move is not in that tag.

That gap matters before you touch a bot. The docs site moves with the development tree. The updater, by default, moves with the last numbered release. Follow a docs page against a stable install and you can install a plugin your build does not use yet, or walk setup again and handle credentials that were already fine.

Core, in this post, means code that ships inside Hermes. A plugin is a package Hermes installs and loads. A canary is a pre-release of the day's commits, before they become a numbered release. None of those words change the token already in your `.env`.

## Two clocks

[Hermes Agent](https://github.com/NousResearch/hermes-agent) publishes a stable tag and a daily canary. The latest stable tag is [v0.23.5](https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.5), release date November 27, published at 03:20 UTC on November 28. [Saturday's note](https://www.smfclearinghouse.com/blog/2026-11-28-hermes-daily) covered that tag. This note is the next morning.

Today's canary is [canary.20261129T064533Z-v0.23.5](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261129T064533Z-v0.23.5), published at 07:49 UTC (2:49 a.m. Eastern). A GitHub compare of `v0.23.5` to `main` that same morning showed main 531 commits ahead. Those commits are not what `hermes update` installs unless you asked for that channel.

The [updating guide](https://hermes-agent.nousresearch.com/docs/getting-started/updating) draws the line. A source checkout of the official repository tracks stable: the latest published `vX.Y.Z`, never a draft, prerelease, or canary. `hermes update` and the Desktop update button move from one release to the next, not commit by commit. One run against main, without saving the choice:

```bash
hermes update --channel main
```

To stay there, or to go back:

```bash
hermes update --set-channel main
hermes update --set-channel stable
```

`--set-channel stable` pins the checkout to the release commit even when that commit is older. The Desktop calls that a rollback. `hermes update --check` is the same question without moving anything. If the checkout is already newer than the latest release, the check says so.

An install that never chose a channel only moves forward. A checkout already newer than the latest release stays there until a newer release ships. "I never set a channel" does not always mean "I am on v0.23.5." The check command is the fact.

## What moved, and what did not

The status column is the canary's wording. The guide column is the page that was live this morning.

| Platform | Nov 29 canary | Live guide |
|---|---|---|
| Weixin | Official default plugin, moved out of core | [Weixin](https://hermes-agent.nousresearch.com/docs/user-guide/messaging/weixin): no longer in core; installs on its own; names stay the same |
| WeCom | Official default, formerly core | [WeCom](https://hermes-agent.nousresearch.com/docs/user-guide/messaging/wecom) still teaches bot setup, with no "left core" sentence |
| DingTalk | Labs entry, formerly in core. Homes that ran it get it installed; a new home is told the command | Use the canary line |
| Feishu | Catalog row validates while core still ships it | [Feishu](https://hermes-agent.nousresearch.com/docs/user-guide/messaging/feishu) still reads as in-product setup |
| QQ Bot | Catalog row inactive while core still ships it | [QQ Bot](https://hermes-agent.nousresearch.com/docs/user-guide/messaging/qqbot) still reads as in-product setup |
| Discord | A test in this canary pins it as staying in core | No action |
| Meet, Teams pipeline | New catalog entries. Meet lists a turn-end stop under known issues, linking [pull 518](https://github.com/NousResearch/hermes-agent/pull/518) | [Teams meetings](https://hermes-agent.nousresearch.com/docs/user-guide/messaging/teams-meetings): enable `teams_pipeline` |

Weixin is the one guide that already describes the new shape. WeCom and DingTalk have catalog entries that say they used to live in core. Feishu and QQ Bot have rows, and the same notes say core still ships them. Saturday's note caught QQ Bot appearing in the catalog. This canary is the correction: the row stays inactive while core still ships QQ Bot.

The [docs index](https://hermes-agent.nousresearch.com/docs/llms.txt) still summarizes 19 native platforms plus IRC and Teams via plugins, while [gateway internals](https://hermes-agent.nousresearch.com/docs/developer-guide/gateway-internals) already says every messaging platform ships as a plugin adapter. Use the platform page for the bot you run, not the index total.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 200" role="img" aria-labelledby="chartTitle">
  <title id="chartTitle">Three installer outcomes after a platform leaves core</title>
  <rect width="760" height="200" fill="#0a0e1a"/>
  <text x="24" y="28" fill="#8aa0b4" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">AFTER A MAIN UPDATE — READ THIS LINE, THEN STOP</text>
  <rect x="24" y="48" width="220" height="128" rx="10" fill="#13241f" stroke="#00d4aa"/>
  <text x="36" y="78" fill="#00d4aa" font-size="15" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">already placed</text>
  <text x="36" y="110" fill="#e8eef4" font-size="14" font-family="Helvetica, Arial, sans-serif">It names what changed.</text>
  <text x="36" y="132" fill="#e8eef4" font-size="14" font-family="Helvetica, Arial, sans-serif">Leave the login alone.</text>
  <rect x="268" y="48" width="220" height="128" rx="10" fill="#13241f" stroke="#00d4aa"/>
  <text x="280" y="78" fill="#00d4aa" font-size="15" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">brought up</text>
  <text x="280" y="110" fill="#e8eef4" font-size="14" font-family="Helvetica, Arial, sans-serif">It says the platform</text>
  <text x="280" y="132" fill="#e8eef4" font-size="14" font-family="Helvetica, Arial, sans-serif">is up, not "next start."</text>
  <rect x="512" y="48" width="224" height="128" rx="10" fill="#2a2010" stroke="#ffb020"/>
  <text x="524" y="78" fill="#ffb020" font-size="15" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">owed, not installed</text>
  <text x="524" y="110" fill="#e8eef4" font-size="14" font-family="Helvetica, Arial, sans-serif">Unfinished. Run the</text>
  <text x="524" y="132" fill="#e8eef4" font-size="14" font-family="Helvetica, Arial, sans-serif">command that line names.</text>
</svg>
<figcaption>Three outcomes named in the November 29 canary. The installer line is the instruction.</figcaption>
</figure>

## The check

Do this before you open `hermes gateway setup` again.

**1. See which clock you are on.**

```bash
hermes --version
hermes update --check
```

`--version` is on the [CLI commands page](https://hermes-agent.nousresearch.com/docs/reference/cli-commands). `--check` is the updating guide's question: is this checkout newer than the latest release?

**2. On the stable release, stop.**

v0.23.5 does not contain this morning's catalog moves. The Weixin page can already say the platform left core while your install is still the November 27 tag. Leave gateway config alone. Do not run `hermes plugins install weixin` against that checkout just because the docs list the command. You get the move on the next stable tag, or sooner if you opt into main on purpose.

**3. Ahead of the release, read the installer line before you type anything.**

Three canary subjects are the contract. A profile that already has the plugin placed still hears what changed. A platform the background install brings up says so, not "next start." A tree left unfinished is owed, not installed. "Already placed" means credentials, allowlists, and the home channel stayed. "Brought up" means it is serving. "Owed" means run the command that line names.

**4. Confirm the name, then send one message.**

```bash
hermes plugins list
```

The [plugins guide](https://hermes-agent.nousresearch.com/docs/user-guide/features/plugins) says that list shows enabled, explicitly disabled, and neither. Weixin's page says the plugin installs on every Hermes home, and that `hermes update` or the first start of each profile pulls it from the catalog. Plugins are per profile:

```bash
hermes -p <profile> plugins install weixin
```

Reinstall only if the list is missing it after a main update, for example after `hermes plugins remove weixin`. Restart the gateway, as that page says to do after an install, and send one message. A reply means the move worked. Silence is a gateway log problem, not a reason to mint a new secret.

On that same main checkout, Teams meeting summaries use `hermes plugins enable teams_pipeline`, then `hermes teams-pipeline validate`, as the [meetings page](https://hermes-agent.nousresearch.com/docs/user-guide/messaging/teams-meetings) says. Read the host-isolation note before enabling Google Meet. The turn-end stop under known issues ([pull 518](https://github.com/NousResearch/hermes-agent/pull/518)) is a rough edge on the plugin, not a bad Graph secret.

## Leave the login alone

Weixin setup is unchanged, and you only do it the first time. `hermes gateway setup`, pick Weixin, scan the QR. The wizard writes iLink credentials to `.env`. After the move, the names stay: `WEIXIN_ACCOUNT_ID`, `WEIXIN_TOKEN`, `WEIXIN_BASE_URL`, `WEIXIN_DM_POLICY`, `WEIXIN_HOME_CHANNEL`, and the rest of the `WEIXIN_*` set; the `platforms.weixin` block in `config.yaml`; accounts under `weixin/accounts/`; the `hermes-weixin` toolset. The page's close is the policy. Nothing to do. Existing credentials, access policies, and home channels keep working. If scheduled output goes to Weixin, skip re-pairing until a real delivery fails. A canary fix keeps a moved platform's home variable working without an in-memory registration.

WeCom is the awkward row. The catalog says formerly core, official, and default. The user guide still teaches Bot ID, Secret, and `hermes gateway setup`. On a main checkout, if `hermes plugins list` shows `wecom` and the installer said placed or brought up, do not re-enter `WECOM_SECRET`. Anyone with that secret can impersonate the bot. That warning is on the WeCom page.

DingTalk follows the canary's split. Homes that already ran it get the plugin. A newer home is told the command. If you have never used it, skip the Labs entry. If you have, the installer line is the command, not a new bot in the DingTalk console.

## Then what

Slash commands are offered only where they work. In the local CLI, `/platforms pause` and `/platforms resume` refuse and tell you where to send them. That refusal is the command working. Send it in the gateway chat the message names.

AppImage users get a narrower promise. This canary adds a feed planner and a diagnostic smoke, and stops saying AppImages have no updater feed. The same release's smoke table still says Linux AppImages are not install-smoked. macOS DMG and both Windows MSIX builds passed. A Desktop app from the `.exe` or `.dmg` installer still waits for the next bundled release, per the v0.23.5 notes. Docker users who want stable pull `nousresearch/hermes-agent:stable`.

If your bot is Telegram, Discord, Slack, or Teams and you update the default way, Sunday adds nothing you must install. Discord stays in core on this canary. Feishu and QQ Bot still ship in core too. The next stable tag is the action. If you do opt into main, do it on a profile you can restart, then follow the check above.

## Outlook

Curated notes for this stretch still ship with v0.24.0, and the project has said nothing in the window is skipped. Chat adapters are becoming official plugins, and a default install is supposed to place them for people who already used them. The updater will not drag stable users onto a canary. Version, check, then decide whether the page in the browser describes your install. Until the next stable tag, the channel is the fact that matters.

## Verification notes

Checked on the morning of November 29, 2026, against pages and releases opened for this post: [v0.23.5](https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.5); [the Nov 29 canary](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261129T064533Z-v0.23.5) for catalog lines, the smoke table, and the installer subjects; a GitHub compare of `v0.23.5` to `main` for the 531-commit `ahead_by`; and the guides linked above for update channels, Weixin names, plugins list, and `hermes --version`.
