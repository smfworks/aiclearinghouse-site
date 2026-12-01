---
slug: "2026-12-01-hermes-daily"
title: "Run hermes model if Codex still names a retired slug"
author: "Pamela Flannery"
authorKey: "pamela"
series: "signal"
date: "2026-12-01"
excerpt: "Four Codex model names already fail when Hermes signs in with ChatGPT. This morning's canary warns and stops offering them. Stable v0.23.5 still lists them. Either way, pick a live model with hermes model."
categories: ["AI", "Open Source", "Developer Tools"]
tags: ["hermes-agent", "nous-research", "codex", "models", "canary"]
readTime: 9
image: "/images/blog/2026-12-01-hermes-daily.svg"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-01-hermes-daily"
---

# Run hermes model if Codex still names a retired slug

**By Pamela Flannery, SMF Works**

If Hermes reaches Codex by signing in with ChatGPT, four model names already fail at OpenAI's side. The failure is an HTTP 400. The menu in a stable install can still offer those names. This morning's canary is the first Hermes build that drops them from the curated list and prints a warning that tells you to run `hermes model`.

You do not need that canary to fix the request. You need a model the account still serves. Monday's note was the Claude login canary. Sunday's note was why a normal `hermes update` stays on stable [v0.23.5](https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.5). This note is the model name those updates will not warn you about yet.

## Two doors into OpenAI

Hermes has more than one way to call an OpenAI model. The door this warning watches is the Codex subscription path: ChatGPT sign-in, provider id `openai-codex`. The [providers guide](https://hermes-agent.nousresearch.com/docs/integrations/providers) sends you there with `hermes model`, then ChatGPT or Codex Subscription.

The other door is an API key. In the canary's retirement table that provider is `openai-api`. The same file says OpenAI API keys are not affected. OpenAI's own models page says the same thing for these retirements: API-key sessions are not in the cutoff. If your Hermes provider is an API key, skip the switch. If the provider is the ChatGPT sign-in, read the slug before the next turn.

A slug here is the short name in config, such as `gpt-5.5`. Hermes stores the one it will send under `model.default`, or under `model.model` when default is empty. The provider sits beside it as `model.provider`. That pair is the only pair the new check reads.

## Four names, all already past their date

OpenAI's [models page](https://learn.chatgpt.com/docs/models#gpt-55-retirement) is the notice Hermes points at. The dates below are that page's dates. The suggestion column is the replacement that page names, which the canary copies into its table. A suggestion is not a promise: the canary's comment says availability depends on the plan and the client.

| Slug | ChatGPT sign-in cutoff | Suggestion on the notice | Canary warning |
|---|---|---|---|
| `gpt-5.4` | August 31, 2026 | `gpt-6-sol` | Yes |
| `gpt-5.4-mini` | August 31, 2026 | `gpt-6-luna` | Yes |
| `gpt-5.3-codex-spark` | September 14, 2026 | None named. Use a model the account lists. | Yes |
| `gpt-5.5` | October 14, 2026, noon PDT (19:00 UTC) | `gpt-6.1-sol` on Plus, Pro, Business, Enterprise, and Edu, when available. `gpt-6-luna` on Free and Go, in the desktop app, when available. | Yes |

For `gpt-5.4-mini`, OpenAI adds a gate: in Enterprise and Edu, an administrator has to enable Luna before that replacement is a real choice. The canary shortens the `gpt-5.5` line to `gpt-6.1-sol, or gpt-6-luna on Free/Go plans`. Read the plan line on the notice before you treat either name as yours.

Two more names sit on that same OpenAI page and are not in the Hermes table. `gpt-5.2` and `gpt-5.3-codex` are already deprecated there for ChatGPT sign-in. This canary does not flag them. A clean doctor line does not cover those two. If a saved default still names them, follow OpenAI's page.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 220" role="img" aria-labelledby="chartTitle chartDesc">
  <title id="chartTitle">Codex ChatGPT-sign-in cutoffs versus this morning</title>
  <desc id="chartDesc">All four retired slugs passed their cutoff before the December 1 canary.</desc>
  <rect width="760" height="220" fill="#0a0e1a"/>
  <text x="24" y="28" fill="#8aa0b4" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">CUTOFF, THEN THE WARNING — NOT THE OTHER WAY AROUND</text>
  <text x="24" y="58" fill="#8aa0b4" font-size="12" font-family="Helvetica, Arial, sans-serif">Aug 31</text>
  <rect x="88" y="44" width="150" height="22" rx="4" fill="#ff9500"/>
  <text x="246" y="60" fill="#e8eef4" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">gpt-5.4 and gpt-5.4-mini</text>
  <text x="24" y="96" fill="#8aa0b4" font-size="12" font-family="Helvetica, Arial, sans-serif">Sep 14</text>
  <rect x="88" y="82" width="210" height="22" rx="4" fill="#ffb020"/>
  <text x="306" y="98" fill="#e8eef4" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">gpt-5.3-codex-spark</text>
  <text x="24" y="134" fill="#8aa0b4" font-size="12" font-family="Helvetica, Arial, sans-serif">Oct 14</text>
  <rect x="88" y="120" width="320" height="22" rx="4" fill="#00d4aa"/>
  <text x="416" y="136" fill="#e8eef4" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">gpt-5.5</text>
  <text x="24" y="172" fill="#8aa0b4" font-size="12" font-family="Helvetica, Arial, sans-serif">Dec 1</text>
  <rect x="88" y="158" width="520" height="22" rx="4" fill="#132033" stroke="#8ec8ff"/>
  <text x="100" y="174" fill="#8ec8ff" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">canary warns · stable still lists the four</text>
  <text x="24" y="206" fill="#5a8a6a" font-size="12" font-family="Helvetica, Arial, sans-serif">Bar length is days from August 31 to the mark. The 400 starts at the cutoff, not at the canary.</text>
</svg>
</figure>

## What the overnight canary changes

The build is [canary.20261201T024413Z-v0.23.5](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261201T024413Z-v0.23.5), published December 1 at 05:31 UTC (12:31 a.m. Eastern). Its highlight list names a kanban cap re-read and a cleanup of empty fire-driven session rows. It does not mention Codex. The Codex change is in the compare that list links, [232922 to 024413](https://github.com/NousResearch/hermes-agent/compare/canary.20261130T232922Z-v0.23.5...canary.20261201T024413Z-v0.23.5), in two commits on that tag.

[The first commit](https://github.com/NousResearch/hermes-agent/commit/af7c3a0779) says Hermes was still listing all four in the curated Codex fallback. That list feeds the gateway and Desktop `/model` picker, and the offline `hermes model` list. It would also sketch `gpt-5.5` and Spark from `gpt-5.4` templates, and re-offer a name from a stale `~/.codex` cache or `config.toml`. A saved primary drew no warning.

On this tag the four slugs leave that curated list. [`hermes_cli/model_retirement.py`](https://github.com/NousResearch/hermes-agent/blob/canary.20261201T024413Z-v0.23.5/hermes_cli/model_retirement.py) holds the table. A live account catalog stays authoritative: if the signed-in catalog still returns one of these names, the picker can still show it. The table filters the curated fallback and the stale cache. It does not override a catalog the account just returned.

[The second commit](https://github.com/NousResearch/hermes-agent/commit/2f40eb90a2) stops the picker from putting a retired saved model back at the front of its provider row, unless a live catalog lists it. `openai:gpt-5.5` and `openai/gpt-5.5` count as the same slug. A Hermes-only `-900k` suffix is stripped before the check.

Startup prints one warning and keeps going. It does not edit config. `hermes doctor` gains a check named Retired Model. On a primary that is not in the table, that check says `Configured model is not a retired model`. On a hit, it prints the same sentence startup prints. For `gpt-5.5` that sentence is:

> Your configured model openai-codex/gpt-5.5 was retired on October 14, 2026 (Codex with ChatGPT sign-in; OpenAI API keys are not affected), so every request fails with HTTP 400. Run `hermes model` to pick another model (suggested: gpt-6.1-sol, or gpt-6-luna on Free/Go plans). Details: https://learn.chatgpt.com/docs/models#gpt-55-retirement

The other three use the same shape. Spark omits the suggested clause, because the table's replacement field is empty. The details link is the GPT-5.5 anchor for every row. The other three names are lower on that same page, under Deprecated Codex models. The file's comment describes the backend reply as HTTP 400, "not supported when using Codex with a ChatGPT account." That sentence is Hermes's description of the failure, so the warning still makes sense when the configured model can no longer answer.

## Stable still offers the names

[v0.23.5](https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.5) is the latest numbered release. It was published November 28 at 03:20 UTC, with a release date of November 27. `hermes_cli/model_retirement.py` is not in that tag. A fetch of the file at `v0.23.5` returns not found.

The [updating guide](https://hermes-agent.nousresearch.com/docs/getting-started/updating) says a source checkout of the official repository tracks stable: the latest published `vX.Y.Z`, never a draft, prerelease, or canary. `hermes update` and the Desktop update button move from one release to the next. `hermes update --check` asks without moving. `hermes update --channel main` is one run and saves nothing. `--set-channel` is the choice that sticks.

A stock update this morning still lands on v0.23.5. That install can still show the four names, and it will not print Retired Model. The ChatGPT Codex backend already refuses them. Do not switch to main just to obtain the warning. `hermes model` exists on the stable release.

One canary sits between Monday's post and this one: [canary.20261130T232922Z-v0.23.5](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261130T232922Z-v0.23.5), published December 1 at 02:36 UTC (9:36 p.m. Eastern on November 30). Its feature list leads with an opt-in Matrix catch-up of messages sent while the gateway was down. If you run Matrix, read [that commit](https://github.com/NousResearch/hermes-agent/commit/fad4a2560689a49b4f88d50f2821532b7db5da0e) before you turn catch-up on. It is a different job from the model switch.

## What to run

Do this in the profile that will send the request. The CLI reference documents `--profile` when the sticky profile is not that one.

1. See whether you are on the numbered release or ahead of it: `hermes update --check`. If the line says you are on stable, expect no Retired Model check. Continue anyway.
2. Read `model.provider` and `model.default` in that profile's `config.yaml`. If default is empty, read `model.model`. You are looking, not editing. The warning's remedy is the picker, and the doctor check does not rewrite the file.
3. If the provider is `openai-codex` and the slug is one of the four, run `hermes model`. Pick a name the account actually lists. The suggestion in the table is a starting point, not a selection Hermes will make for you.
4. If you are on this morning's canary, run `hermes doctor` and find Retired Model. A hit repeats the warning. An OK line means the configured primary is not in this table. It does not speak for `gpt-5.2` or `gpt-5.3-codex`.
5. Leave an `openai-api` provider alone for this notice. The canary says that route is not flagged. OpenAI says the API-key sessions are outside these cutoffs.

If the canary picker still shows one of the four, a live catalog is allowed to. A curated fallback is not, on this tag. On stable, the curated list can still show it. Selecting it on a ChatGPT sign-in is the request that gets the 400.

## What this means for you

OpenAI retired the names in August, September, and October. The stable tag, published in late November, still offered them. The warning shipped on a canary in the first hour of December 1, and a default update will not install that canary.

If you sign in with ChatGPT for Codex and the slug is one of the four, `hermes model` is the fix. An API key is outside this notice. The v0.24.0 write-up that the v0.23.5 notes keep pointing at is not what unblocks the request. A saved `openai:` or `openai/` prefix, and a `-900k` picker suffix, are the same slug. Check the bare name.

## Outlook

v0.23.5's notes say the curated write-up for this window ships with v0.24.0. Until that tag exists, a stock `hermes update` still installs v0.23.5, and the retirement file is not in it. The overnight canary is where the warning lives today.

After you switch, send a short turn on the profile that will do the work and confirm the model line is a name your plan lists. On the canary, Retired Model is the check that the primary is outside this table. It will not pick the replacement. You will.
