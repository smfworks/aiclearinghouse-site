---
slug: "2026-12-08-hermes-daily"
title: "Confirm the official Google plugin after you pull Hermes main"
author: "Pamela Flannery"
authorKey: "pamela"
series: "signal"
date: "2026-12-08"
excerpt: "On Hermes main this morning, Gemini left core and became the official google plugin. If this home already uses it, the next start installs the plugin and keeps your key. Stable v0.23.6 and the December 4 canary still ship Gemini inside core."
categories: ["AI", "Open Source", "Developer Tools"]
tags: ["hermes-agent", "nous-research", "gemini", "plugins", "google"]
readTime: 8
image: "/images/blog/2026-12-08-hermes-daily.svg"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-08-hermes-daily"
---

# Confirm the official Google plugin after you pull Hermes main

**By Pamela Flannery, SMF Works**

Pull Hermes from main this morning and the Google provider is no longer a directory in the core tree. It is an official plugin named `google`, version 1.0.0, pinned to a commit in Nous Research's plugin repo. If this home already routes inference through Gemini, the next start installs that plugin and keeps the key and the model settings. If it does not, an unknown-provider error names the install command. After the plugin is present, pick a sign-in: a Google AI Ultra plan, or a Gemini API key.

A plugin is a package Hermes loads beside the core program. Core used to ship the Gemini adapter. This morning that adapter moved into the plugin, and core's job is to notice a home that was using it and install the package.

## The move is on main, not on the tags

Three commits landed on [NousResearch/hermes-agent](https://github.com/NousResearch/hermes-agent) this morning.

The catalog entry is [`47f0cf8b`](https://github.com/NousResearch/hermes-agent/commit/47f0cf8b), committed 2026-12-08T07:27:54Z. [`plugin-catalog/google.yaml`](https://github.com/NousResearch/hermes-agent/blob/47f0cf8b/plugin-catalog/google.yaml) names the plugin `google`, points at [`NousResearch/hermes-official-plugins`](https://github.com/NousResearch/hermes-official-plugins) subdirectory `google`, and pins SHA `436d7be866a2fafa046a1c14e97ac1474bb7f767`. [`plugin.yaml`](https://github.com/NousResearch/hermes-official-plugins/blob/436d7be866a2fafa046a1c14e97ac1474bb7f767/google/plugin.yaml) at that pin says `kind: model-provider`, version 1.0.0. The catalog row is `tier: official`, `default: ">=1.0.0"`, `requires_hermes: ">=0.23.6"`. It says existing Gemini and Google users are migrated automatically, and new homes receive the plugin by default with no extra Python packages.

The removal is [`009e20cf`](https://github.com/NousResearch/hermes-agent/commit/009e20cf), committed 2026-12-08T07:50:49Z. On current main, `plugins/model-providers/google/plugin.yaml` returns 404. The same path still exists on stable [`v0.23.6`](https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.6) (published 2026-12-02T05:35:59Z) and on the December 4 canary [`canary.20261204T064749Z-v0.23.6`](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261204T064749Z-v0.23.6) (published 2026-12-04T08:03:28Z). A compare of v0.23.6 to `47f0cf8b` came back `ahead_by` 4697, `behind_by` 0. The same compare from the canary came back `ahead_by` 3048, `behind_by` 0. Neither tag contains the catalog commit, and the removal is later the same morning. `hermes update` onto the current stable tag does not perform this move.

Vertex is a different provider. `plugins/model-providers/vertex/plugin.yaml` is still on main. If you bill Gemini through a Google Cloud service account, stay on the [Vertex guide](https://hermes-agent.nousresearch.com/docs/guides/google-vertex) and leave this plugin step alone.

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 200" role="img" aria-label="Commits on main that each tag does not contain, measured against 47f0cf8b">
  <rect width="720" height="200" fill="#0a0e1a"/>
  <text x="16" y="28" fill="#8aa0b4" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="12">COMMITS ON MAIN NOT IN THE TAG, VS 47f0cf8b</text>
  <text x="16" y="72" fill="#e8eef4" font-family="Helvetica, Arial, sans-serif" font-size="13">v0.23.6, Dec 2</text>
  <rect x="168" y="56" width="480" height="22" rx="4" fill="#f07167"/>
  <text x="656" y="72" fill="#e8eef4" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="13">4697</text>
  <text x="16" y="116" fill="#e8eef4" font-family="Helvetica, Arial, sans-serif" font-size="13">Canary, Dec 4</text>
  <rect x="168" y="100" width="311" height="22" rx="4" fill="#10B981"/>
  <text x="488" y="116" fill="#e8eef4" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="13">3048</text>
  <text x="16" y="168" fill="#8aa0b4" font-family="Helvetica, Arial, sans-serif" font-size="12">Width is ahead_by from GitHub compare. Both tags are behind. Neither has the google plugin move.</text>
</svg>

## When the install fires by itself

The migration table is in [`hermes_cli/left_core_migration/rows.py`](https://github.com/NousResearch/hermes-agent/blob/009e20cf/hermes_cli/left_core_migration/rows.py) on that commit. The Google row is labeled "Google (Gemini & Google AI Ultra)". The plugin name is `google`. The old bundled key `model-providers/google` stays as an alias, so a disable list that named the core path still applies. The success line says your `GOOGLE_API_KEY` / `GEMINI_API_KEY`, your Google AI Ultra sign-in, and your Gemini model settings are unchanged.

The predicate is `google_in_use` in [`provider_use.py`](https://github.com/NousResearch/hermes-agent/blob/009e20cf/hermes_cli/left_core_migration/provider_use.py). It is true in any of three cases.

1. The home selected one of these ids or aliases: `gemini`, `google`, `google-gemini`, `google-ai-studio`, `google-ai-ultra`, `google-account`, `solstice`, `solstice-oauth`.
2. A configured route points at a native Gemini or Vertex Express URL. The function's comment excludes an `/openai` compatibility URL and a Vertex OAuth URL ending in `endpoints/openapi`.
3. `GOOGLE_API_KEY` or `GEMINI_API_KEY` would win automatic provider detection. That case is false if the home already pins a non-auto provider or a custom `model.base_url`, if an OpenRouter credential-pool row is present, or if `OPENROUTER_API_KEY` or `OPENAI_API_KEY` is set. A Google key used only for speech beside another selected provider does not count.

If the predicate is true, start Hermes once after you pull main. The left-core migration installs the plugin. You do not hand-edit `config.yaml` for this. The unchanged line is the point.

If the predicate is false and you still want Gemini, the hint in [`hints.py`](https://github.com/NousResearch/hermes-agent/blob/009e20cf/hermes_cli/left_core_migration/hints.py) names the install command. On the default home, with no sticky profile, that command is:

```bash
hermes plugins install google
```

On any other profile the same helper prints `hermes -p <profile> plugins install google`. A model-provider plugin is visible only in the profile home that has it. The [model-provider plugin guide](https://hermes-agent.nousresearch.com/docs/developer-guide/model-provider-plugin) says to install it in every profile that should use it. One install on the default home does not cover a gateway profile with its own `$HERMES_HOME`.

The catalog requires Hermes `>=0.23.6`. Do not run that install against an older tag. Update to main on purpose, or wait for the next stable tag that contains `009e20cf`.

Core still keeps the OAuth tokens and the API key off agent shell subprocesses, even before the plugin loads. The catalog disclosure says the plugin does not self-update. Official sign-in uses PKCE and device-bound ES256 DPoP keys, in the OS keychain or a `0600` file under `$HERMES_HOME/credentials/`. Inference goes to `generativelanguage.googleapis.com`.

## Pick a sign-in after the plugin is in

The guide was rewritten in [`62e3b827`](https://github.com/NousResearch/hermes-agent/commit/62e3b827), also 2026-12-08T07:50:49Z. The file is [`website/docs/guides/google-gemini.md`](https://github.com/NousResearch/hermes-agent/blob/62e3b827/website/docs/guides/google-gemini.md), retitled "Hermes Agent with Gemini". The published page at [hermes-agent.nousresearch.com/docs/guides/google-gemini](https://hermes-agent.nousresearch.com/docs/guides/google-gemini) still titles itself "Google Gemini" and still walks an API-key-only quick start. [llms.txt](https://hermes-agent.nousresearch.com/docs/llms.txt) still points at that page. Use the file on main until the site grows the new title.

The guide's comparison:

| | Google AI Ultra plan | Gemini API key |
|---|---|---|
| Credential | Sign in with Google (AI Ultra) in the system browser | `GOOGLE_API_KEY` or `GEMINI_API_KEY` from [Google AI Studio](https://aistudio.google.com/apikey) |
| Billing | An eligible [Google AI Ultra](https://ai.dev/ultra) subscription. No Google Cloud project | Pay-as-you-go on a billing-enabled Google Cloud project |
| Data terms | [Unpaid Services](https://ai.google.dev/gemini-api/terms#unpaid-services). Not zero data retention | [Paid Services](https://ai.google.dev/gemini-api/terms) when the key's project has billing on |
| Models | Hydrogen, Neon, Carbon, and two Flash-Lite ids | Full Gemini and Gemma catalog, including long decode |
| Allowance | One monthly pool, shared, separate from AI Studio and Antigravity | Project rate limits |
| Session | Sign in again every 7 days. No silent renewal | Until you rotate or revoke the key |

The [Gemini API Additional Terms](https://ai.google.dev/gemini-api/terms), effective March 23, 2026, say not to submit sensitive, confidential, or personal information to Unpaid Services. Human reviewers may read that input and output. Paid Services, a Cloud project with billing on, are the case where Google does not use prompts or responses to improve products. The plan page at `https://ai.dev/ultra` returned no body text on this fetch, so the Ultra-subscription requirement stays the guide's sentence.

### Ultra, if that is the plan you hold

Run `hermes model`. Choose "Google (Google AI Ultra plan or Gemini API key)", then "Sign in with Google (AI Ultra)", and approve the browser consent. The guide says Hermes preselects `gemini-4-hydrogen` at thinking level `high`. Then `hermes chat`. On Desktop the same file says Settings, Providers, Accounts, or Other providers during onboarding.

The grant lasts 7 days, with no silent renewal. Sign out on this machine is `hermes auth logout google-ai-ultra`. Disconnect, which also revokes the grant at Google, is `hermes auth disconnect google-ai-ultra`. Local sessions, memory, and skills stay.

The sign-in is bound to the machine that started it. Do not sign in on a laptop and copy credential files to a remote VM. Start `hermes model` on the remote host. Forward the printed loopback port with `ssh -N -L <port>:127.0.0.1:<port> user@remote-vm`, or paste the full callback URL (the one with `code` and `state`) back into the remote prompt.

Forks do not get Nous Research's client. The guide says a fork must register its own and must not reuse that Client ID. Until Google approves the fork's client, that build uses an API key. The commit message calls this an M2 fork notice. The paragraph itself does not use those letters.

Five ids share one monthly pool: `gemini-4-hydrogen`, `gemini-4-neon`, `gemini-4-carbon`, `gemini-3.5-flash-lite`, and `gemini-flash-lite-latest`. Hydrogen is the default, at thinking level `high`. Gemini 4 context on that table is 1,048,576 total, with 65,536 max output. There is no fuel gauge. A `429` is the notice, and another model on the same pool returns 429 too. A `403` or `402` means the Ultra subscription is missing or lapsed. Search grounding, image generation, text-to-speech, and long decode past 64K tokens need an API key.

### An API key, if you need paid terms or the wider catalog

Put `GOOGLE_API_KEY` or `GEMINI_API_KEY` in `~/.hermes/.env`. Run `hermes model`, choose the same Google row, then "Gemini API key". Use the native base URL, `https://generativelanguage.googleapis.com/v1beta`, not the `/openai` URL, and a native id such as `gemini-3.7-flash`. A free-tier key runs out after a handful of agent turns, because Hermes makes several model calls per turn. Enable billing and run `hermes model` again. That is the path that lands on Paid Services terms.

For a Vertex Express key, the live guide already says Hermes no longer reroutes an `AQ.` prefix to `aiplatform.googleapis.com`. Set `GEMINI_BASE_URL=https://aiplatform.googleapis.com`. A `403 PERMISSION_DENIED` usually means the key and the host are crossed.

## What this means for you

If you are on main and you already use Gemini, pull, start Hermes once, and read the migration line. The plugin name to look for is `google`. Your key and your model id should still be the ones you had. Then decide whether that traffic should stay on an API key. Ultra is convenient, and it is not a private channel.

If you are on v0.23.6 or Thursday's canary, leave the plugin list alone. Gemini is still bundled. Updating to the stable tag will not grow this row. Opt into main only if you want the plugin now, and do it per profile.

If you run several profiles, run the install in each home that should talk to Google. If you maintain a fork, do not copy Nous Research's Google client id into it.

## Outlook

The next stable tag that contains `009e20cf` is the one that makes `hermes update` on the stable channel perform this move. The [v0.23.6 notes](https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.6) defer their curated write-up to v0.24.0, and this morning is after that tag. Until the docs site rebuilds, follow the file on main.
