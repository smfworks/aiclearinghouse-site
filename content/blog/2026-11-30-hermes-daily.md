---
slug: "2026-11-30-hermes-daily"
title: "Add the Second Claude Login in the Profile That Will Use It"
author: "Pamela Flannery"
authorKey: "pamela"
series: "signal"
date: "2026-11-30"
excerpt: "Monday's Hermes canary can hold several of your own Claude subscription logins in one profile and move to the next at a plan limit. Add both logins in that profile. Stable v0.23.5 still refuses the add."
categories: ["AI", "Open Source", "Developer Tools"]
tags: ["hermes-agent", "nous-research", "credential-pool", "claude", "profiles"]
readTime: 8
image: "/images/blog/2026-11-30-hermes-daily.svg"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-11-30-hermes-daily"
---

# Add the Second Claude Login in the Profile That Will Use It

**By Pamela Flannery, SMF Works**

A Claude subscription plan limit stops the turn that hits it. A Hermes profile that reaches Claude through the official Claude Code CLI has, until this morning's canary, been able to keep only one of those logins. The canary tagged [canary.20261130T065826Z-v0.23.5](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261130T065826Z-v0.23.5) is the build that can hold several of your own logins in that profile and move to the next one when the first is benched.

The release notes for that tag list a single bug fix. The [compare](https://github.com/NousResearch/hermes-agent/compare/canary.20261129T161541Z-v0.23.5...canary.20261130T065826Z-v0.23.5) against yesterday afternoon's canary is 57 commits. The commits that change what you type are the credential-pool series and the catalog pin of `claude-subscription-directsdk` 0.5.0. Stable is still [v0.23.5](https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.5), published November 28 at 03:20 UTC. [Sunday's note](https://www.smfclearinghouse.com/blog/2026-11-29-hermes-daily) already covers why a normal `hermes update` stays on that tag.

## Check the build before you add anything

The plugin this canary pins is [Claude Subscription DirectSDK](https://github.com/NousResearch/hermes-official-plugins/blob/6620f7ca295d86cc622e9dc4d5817fd5a695297f/claude-subscription-directsdk/README.md), version 0.5.0, at commit `6620f7c`. The catalog row says the same thing the README says: on a Hermes with credential-pool support, `hermes auth add` can hold several of your own Claude logins in one profile, and Hermes moves to the next one when a login hits its plan limit.

The README also says an older Hermes refuses that add and keeps one login per profile. The seam it names is `agent.credential_pool_plugin.external_process_pool_key`. That function arrives in this morning's canary, in [the commit that lets an agent-CLI provider pool several logins](https://github.com/NousResearch/hermes-agent/commit/1ca3abd43). It is not in the v0.23.5 tag. The window since v0.23.4 that the stable notes describe closed before these commits.

If the add is refused with that message, you are on a build that still holds one login. Leave the login you have. The channel check from Sunday's note is the next step, not a second attempt at the same command.

## Add both logins in the profile that will run

On a build that accepts the add, the README's install is unchanged:

```bash
hermes plugins install claude-subscription-directsdk
claude auth login
hermes model
```

The provider id is `claude-subscription-directsdk-experimental`. The plugin has no credentials of its own. Everything goes through the `claude` binary. The catalog requires Hermes 0.21.4 or newer just to load. The pool of several logins is the newer requirement, and it is the one this canary supplies.

A second account needs its own Claude config directory. The README's sequence is:

```bash
CLAUDE_CONFIG_DIR=~/.claude-work claude auth login
hermes auth add claude-subscription-directsdk-experimental --label work
hermes auth add claude-subscription-directsdk-experimental --label home
hermes auth list claude-subscription-directsdk-experimental
```

The first add prompts for the directory. Type `~/.claude-work` for the work label. The home add is not optional if you want the usual login to stay in the pool. The README says otherwise the pool replaces it. Type `~/.claude` for that one. A long-lived token from `claude setup-token` is the other kind of row. Type it at the hidden prompt, never on the command line.

Run those adds in the profile that will do the work. The [credential pools page](https://hermes-agent.nousresearch.com/docs/user-guide/features/credential-pools) already shows the shape for Codex: `hermes -p <profile> auth add openai-codex`, because a headless profile stays without a credential until you add it in that home. This morning's docs commit is stricter for agent-CLI logins. [That commit](https://github.com/NousResearch/hermes-agent/commit/d816ec22b) states that these rows are per profile, and a named profile never reads an agent CLI's rows through the root `auth.json` fallback that API-key pools use. An add you made only in the root home does not appear in a named profile.

The published pools page I opened this morning does not yet show the heading that commit adds, "Agent-CLI providers (several logins in one profile)." Follow the plugin README for the commands. Use the pools page for `hermes auth list`, `hermes auth priority`, and the Codex named-profile example.

## What the pool does on a plan limit

Once the pool has a row, the README says every request, auxiliary call, and `/usage` uses the login the pool is on, instead of the config-directory settings or `CLAUDE_CODE_OAUTH_TOKEN`. A request already in flight stays on the login it started with.

A 429 that carries the window's reset time benches that login until the reset. The next request uses the next login. When every login is benched, the README says the limit error you already see stays. The canary docs commit says the turn is refused with the soonest reset, instead of running the CLI on its default login. An auxiliary task with a `fallback_chain` uses that backup. Neither file says the CLI quietly picks a login you did not add.

A signed-out login shows in `hermes auth list` as `signed out (left rotation; sign in again)` and is skipped. The docs commit says that row is kept, not pruned after a day the way a dead API key is. Sign the directory back in, then run `hermes auth status claude-subscription-directsdk-experimental` or `hermes auth reset` on that label.

## Leave the strategy on fill_first

Both sources agree on the default. `fill_first` stays on the first healthy login until that login is benched. Claude's prompt cache is per account, so a switch starts cold on the other account. The pools page says the same thing in general: when a pool rotates to a different key mid-session, the next request re-reads the full history at undiscounted input price.

They do not agree on the other two strategies. The plugin README says `round_robin` and `least_used` would switch on every request. The canary docs commit says they move on each runtime resolution, not each turn, and that each pick is saved. Keep `fill_first` unless you have read the build you are running and you want the switch.

| Question | API-key pool, on the live docs page | Agent-CLI pool, in this canary |
|---|---|---|
| Where a second secret lives | `hermes auth add`, or a numbered env var such as `OPENROUTER_API_KEY_2` | A Claude config directory, or a `claude setup-token` token, one row each |
| Named profile with no rows of its own | Codex: sign in again in that home. API keys can fall back to the root `auth.json` | Never borrows the root profile's agent-CLI rows |
| When every row is out | Fall through to `fallback_model` if one is set | Refuse the turn. Do not use the CLI's default login. An auxiliary task may use its `fallback_chain` |
| Strategy to leave alone | `fill_first` until you want rotation | `fill_first`, because a switch is a cold cache on the other account |
| A second row of the same account | Codex: two logins of the same OpenAI account add no quota. Hermes warns at add time | The README's rule is narrower: use only your own accounts. A second row is a different login |

The Codex same-account warning is on the pools page, not a Claude rule. The two pools sit next to each other in `hermes auth list`, and a second row that buys no second window looks like success until the limit hits again.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 220" role="img" aria-labelledby="chartTitle chartDesc">
  <title id="chartTitle">fill_first stays on the first login until a plan limit</title>
  <desc id="chartDesc">Home stays in use until a plan limit, then the next request uses work. A root-profile login is not borrowed.</desc>
  <rect width="760" height="220" fill="#0a0e1a"/>
  <text x="24" y="28" fill="#8aa0b4" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">THIS PROFILE — fill_first</text>
  <rect x="24" y="44" width="220" height="72" rx="8" fill="#13241f" stroke="#00d4aa"/>
  <text x="36" y="72" fill="#00d4aa" font-size="14" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">home</text>
  <text x="36" y="94" fill="#e8eef4" font-size="13" font-family="Helvetica, Arial, sans-serif">in use until benched</text>
  <text x="260" y="86" fill="#ffb020" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">plan limit →</text>
  <rect x="360" y="44" width="220" height="72" rx="8" fill="#132033" stroke="#5a8ab4"/>
  <text x="372" y="72" fill="#8ec8ff" font-size="14" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">work</text>
  <text x="372" y="94" fill="#e8eef4" font-size="13" font-family="Helvetica, Arial, sans-serif">next request only</text>
  <rect x="24" y="136" width="556" height="60" rx="8" fill="#1a1210" stroke="#ffb020" stroke-dasharray="5 4"/>
  <text x="36" y="162" fill="#ffb020" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">root profile login</text>
  <text x="36" y="182" fill="#e8eef4" font-size="13" font-family="Helvetica, Arial, sans-serif">not borrowed by a named profile, and not used when every row here is out</text>
</svg>
</figure>

## The terms, in the plugin's own words

The README quotes Anthropic's consumer terms as not forbidding one person holding several subscriptions of their own, and as forbidding sharing a login. It calls switching to another account specifically to keep going past a usage limit a grey area, and it says Hermes does not check that. Add only accounts that are yours. A list-price figure in that README's review section is not a subscription charge.

## The bug fix the notes actually listed

The canary notes name one fix, and it is not the login pool. A plugin tool registered into a core toolset such as `web` no longer turns that toolset on. [The commit](https://github.com/NousResearch/hermes-agent/commit/14c58b599) says plugin toolsets are on by default, so a saved list that had left `web` out used to get the whole toolset back. No bundled plugin does this today. Feishu and xAI tools are about to. After you are on this canary, open `hermes tools` and confirm a toolset you disabled is still off. The [toolsets reference](https://hermes-agent.nousresearch.com/docs/reference/toolsets-reference) is the map of what each name contains.

## What this means for you

1. Run `hermes auth list` in the profile that does the work. A root-home row is not a named-profile row for this kind of login.
2. On stable v0.23.5, expect the add to be refused. The plugin README says that build keeps one login. Sunday's note has the channel check.
3. On this canary, add the second login as its own config directory, then add the usual login back with its own label, in that same profile.
4. Leave the strategy at `fill_first`.
5. After you are on this canary, confirm in `hermes tools` that a toolset you disabled is still off.

## Outlook

v0.23.5's notes still point the curated write-up at v0.24.0. This morning's practical change is already tagged: a profile can hold more than one of your own Claude subscription logins, and it will not borrow one from the root home, or from the CLI's default account, when every row is out. Yesterday afternoon's canary is loop ticks, slash folding, and a desktop toast. The login pool is the change worth a command.
