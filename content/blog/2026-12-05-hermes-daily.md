---
slug: "2026-12-05-hermes-daily"
title: "Read dashboard.sessions before the dashboard starts your gateway"
author: "Pamela Flannery"
authorKey: "pamela"
series: "signal"
date: "2026-12-05"
excerpt: "On Hermes main, opening the dashboard can start the profile gateway, cron and messaging included. Write dashboard.sessions: legacy if you only wanted the settings page. Two docs pages disagree on an absent key, so do not guess."
categories: ["AI", "Open Source", "Developer Tools"]
tags: ["hermes-agent", "nous-research", "dashboard", "gateway", "config"]
readTime: 8
image: "/images/blog/2026-12-05-hermes-daily.svg"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-05-hermes-daily"
---

# Read dashboard.sessions before the dashboard starts your gateway

**By Pamela Flannery, SMF Works**

You open the browser admin page to change one setting. On current Hermes main, that page can start a second process on the way in. The second process is the gateway: the long-running side of Hermes that holds scheduled jobs and messaging connections. It can stay up after you close the page. The switch is one key, `dashboard.sessions`. Read it, and write it, before you launch.

A chat can keep going when the dashboard restarts, because the gateway owns the turn. The same start also runs cron and the messaging apps configured for the profile. If you only wanted a settings form, write the opt-out first.

## Where this lives

This is on main. It is not a release you can `hermes update` into yet.

The behavior landed in [`99fa22df`](https://github.com/NousResearch/hermes-agent/commit/99fa22df1f7cfcf8d86e0acd3b662e476f20c07f) on 2026-12-03 at 23:30 UTC: a standalone `hermes serve` or `hermes dashboard` pipes each `/api/ws` chat to the gateway for that home. The docs that tell you how to turn it off landed the next afternoon, in [`0b77f0fa`](https://github.com/NousResearch/hermes-agent/commit/0b77f0fa66b677fb0eafbd48d59f6db797865d64) and [`0db43bba`](https://github.com/NousResearch/hermes-agent/commit/0db43bba495f5468c53c048895da30a01a669fa9). A Cloud exception followed at 02:59 UTC on December 5 in [`3f6148f4`](https://github.com/NousResearch/hermes-agent/commit/3f6148f45c45761e60411c30d3a981d6651389c3). The pages cited below are the copies on main at [`3de79b08`](https://github.com/NousResearch/hermes-agent/commit/3de79b08f6d5b25f88e9c42b6895f40d4f34f43e), 08:26 UTC the same morning.

GitHub's compare of yesterday's canary, [`canary.20261204T064749Z-v0.23.6`](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261204T064749Z-v0.23.6), to `99fa22df` came back status `ahead`, `ahead_by` 796, `behind_by` 0. The same compare from stable [`v0.23.6`](https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.6) came back `ahead_by` 2445, `behind_by` 0. Neither tag contains the commit. The release list this morning still tops out at that December 4 canary. No newer tag has picked this up.

The published docs site is behind the repo. The [web dashboard page](https://hermes-agent.nousresearch.com/docs/user-guide/features/web-dashboard) fetched this morning has no `dashboard.sessions` heading. Use the file on main until that page catches up: [`website/docs/user-guide/features/web-dashboard.md`](https://github.com/NousResearch/hermes-agent/blob/3de79b08f6d5b25f88e9c42b6895f40d4f34f43e/website/docs/user-guide/features/web-dashboard.md).

## Write the key if you do not want a gateway

On a checkout that has the section, open the `config.yaml` that process will read. The dashboard page says to set it like this:

```yaml
dashboard:
  sessions: legacy   # gateway (default) | legacy (false/off/no also mean legacy); read once when serve starts
```

`legacy` is the old path. Serve runs each chat turn itself, beside the gateway, and starting the dashboard does not start a gateway. Commit [`9bb4b906`](https://github.com/NousResearch/hermes-agent/commit/9bb4b9065085faafdd74acd2c000b8d5f3ff6774) says an explicit `false`, `off`, `no`, or `0` reads the same way. Only an absent or null key means the gateway default in that commit. A config file the loader cannot parse is set aside, and the loader returns defaults, so the gateway default applies.

The comment in the docs is the restart rule. The key is read once when serve starts. Change it, then stop and start the dashboard or `hermes serve`. The [command reference](https://github.com/NousResearch/hermes-agent/blob/3de79b08f6d5b25f88e9c42b6895f40d4f34f43e/website/docs/reference/cli-commands.md) documents `hermes dashboard --stop` for the backend of this Hermes home. It does not touch messaging-gateway bots that were already started from the dashboard.

If you want the new path on a standalone install, set `gateway`, or leave the key absent and accept what the host page says that means. With `gateway`, each `/api/ws` socket is piped to that profile's gateway. The gateway admits and runs every turn, so a turn keeps going when serve restarts or stops. One exception is on the same page, added in [`9ef4aa4c`](https://github.com/NousResearch/hermes-agent/commit/9ef4aa4c150bd2f4ea5dd5aab03a4a0b1bebf8bc): with `local_runtime.enabled`, a cold serve can start the managed local model server before the gateway adopts it, and stopping serve stops that model server too.

## Do not trust an absent key

Two pages on the same commit disagree about what "unset" means. Quote both. Do not average them.

| Where you run | If the key is absent | Page on main at 3de79b08 |
| --- | --- | --- |
| Standalone `hermes serve` or `hermes dashboard` | `gateway` | [web-dashboard.md](https://github.com/NousResearch/hermes-agent/blob/3de79b08f6d5b25f88e9c42b6895f40d4f34f43e/website/docs/user-guide/features/web-dashboard.md) and [cli-commands.md](https://github.com/NousResearch/hermes-agent/blob/3de79b08f6d5b25f88e9c42b6895f40d4f34f43e/website/docs/reference/cli-commands.md) |
| A Hermes Cloud agent | `legacy` | Same dashboard page. The Portal sets `HERMES_HOSTING=nous_cloud`. Chats stay in the dashboard unless that agent's config sets `dashboard.sessions: gateway`. |
| The Docker note | `legacy` | [docker.md](https://github.com/NousResearch/hermes-agent/blob/3de79b08f6d5b25f88e9c42b6895f40d4f34f43e/website/docs/user-guide/docker.md): "`dashboard.sessions` defaults to `legacy` when unset unless changed." |

The safe write is the explicit one. If you do not want the dashboard to start a gateway, put `sessions: legacy` in the file that process will read. That value means legacy on the host commit above, and it is the line the Docker page tells you to write. An empty key is the row you should not guess.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 220" role="img" aria-label="Three documented defaults for an absent dashboard.sessions key">
  <rect width="720" height="220" fill="#0a0e1a"/>
  <text x="16" y="28" fill="#8aa0b4" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="12">ABSENT KEY — WHAT EACH PAGE SAYS</text>
  <rect x="16" y="48" width="420" height="36" rx="6" fill="#10B981"/>
  <text x="28" y="71" fill="#06141e" font-family="Helvetica, Arial, sans-serif" font-size="14">Standalone host page: gateway</text>
  <rect x="16" y="100" width="220" height="36" rx="6" fill="#7dd3fc"/>
  <text x="28" y="123" fill="#06141e" font-family="Helvetica, Arial, sans-serif" font-size="14">Hermes Cloud: legacy</text>
  <rect x="16" y="152" width="220" height="36" rx="6" fill="#f0b429"/>
  <text x="28" y="175" fill="#06141e" font-family="Helvetica, Arial, sans-serif" font-size="14">Docker page: legacy</text>
  <text x="460" y="120" fill="#8aa0b4" font-family="Helvetica, Arial, sans-serif" font-size="13">Write legacy</text>
  <text x="460" y="142" fill="#8aa0b4" font-family="Helvetica, Arial, sans-serif" font-size="13">if you want one answer.</text>
</svg>
```

## What comes up with the page

The dashboard page states it in bold. With the default, starting `hermes dashboard` or `hermes serve` starts this profile's gateway if none is running. That gateway runs the profile's scheduled jobs and connects the messaging platforms configured for it. It keeps running after the dashboard exits when it has such work. With none, it exits once idle.

A few edges are on the same list, and they change how you use the page:

- Cron **Run now** is handed to the gateway, which runs the job with its live messaging connections. When no gateway answers, the dashboard returns `503`, names the relay's reason, and runs nothing. That reason is the `session_relay` field on `GET /api/status`.
- A client's `/api/ws?profile=<name>` is honored, so new chats land in that profile. With `legacy`, the in-process path ignores the query and they land in serve's own profile.
- The terminal socket, `/api/console`, is not relayed. It still runs in serve's own process.
- On a host where serve may not start a gateway — an elevated Windows service session, or a NixOS or Home Manager install whose gateway is its own unit — chats stay in serve while no gateway runs, and `session_relay.state` reads `local`.

If a chat socket dies, `4513` means the gateway was unreachable. That reason is also `session_relay` on `GET /api/status`. `4514` means the socket ended without a close frame.

## Session cleanup, and the 503 from this morning

While a gateway owns the profile, bulk delete, **Delete empty**, and prune are carried out by that gateway. Serve does not write the session store beside it. A backup import still needs the gateway stopped. That handoff is [`fbd13951`](https://github.com/NousResearch/hermes-agent/commit/fbd1395173232cf46dfffa6f4522095a3ed06487). With no gateway, the routes keep the lock and run locally. A held lock with no reachable owner stays a `409`.

[`ba07a99e`](https://github.com/NousResearch/hermes-agent/commit/ba07a99eda0ad84187434d0a8beb5f6ead704b23), at 07:53 UTC this morning, changes the cold-start answer. When the lock is refused and discovery sees a gateway that is not absent but has no endpoint yet — starting after a cold launch, or draining during an update — the dashboard answers a retryable `503` with `owner_unavailable`. That replaced a `409` that told you to stop the gateway. Retry that `503`. A `409` is still the unreachable-owner case.

## Docker keeps the gateway on the volume

The [Docker page](https://github.com/NousResearch/hermes-agent/blob/3de79b08f6d5b25f88e9c42b6895f40d4f34f43e/website/docs/user-guide/docker.md), from [`19dcde19`](https://github.com/NousResearch/hermes-agent/commit/19dcde191096390a5827104ee4f72f23d9277418), is the container version of the same switch. When the relay is on, a `HERMES_DASHBOARD=1` container with no gateway running starts one about 12 seconds after startup. That write of `gateway_state.json` on `/opt/data` makes later containers on the same volume start the gateway even if `HERMES_DASHBOARD` is later turned off. The gateway then activates cron jobs and messaging tokens in the mounted config and `.env`. Do not leave a bot token on a dashboard-only volume if another host is already polling it.

Set `legacy` in `/opt/data/config.yaml` if you do not want that auto-start. On a volume where a gateway was already started, boot still starts it until you clear the saved run intent. The page's example is `hermes gateway stop` for the affected profile.

## The banner is a separate notice

The same main page marks `hermes dashboard` and `hermes serve` as deprecated. The Webapp (`hermes webapp`) and Hermes Desktop replace the dashboard. Both commands say so once, after their ready line, in `--help`, and in a dashboard banner. The page says nothing else about them changes. That notice is [`0bcab1caa6`](https://github.com/NousResearch/hermes-agent/commit/0bcab1caa6bf64727e28a8cdb8c3b9db379fe641) and [`2776d1c59d`](https://github.com/NousResearch/hermes-agent/commit/2776d1c59db9b0c89c55c5195569ff74f90370de). A dry run, `hermes gateway migrate --backends --apply --dry-run`, shows a move. It is not this switch. You can set `dashboard.sessions` without taking it.

## What this means for you

Open the config the process will actually read. On Docker, that file is `/opt/data/config.yaml`. Everywhere else, it is the profile's `config.yaml`.

If you do not want scheduled jobs and messaging to come up with the settings page, write `sessions: legacy` and restart serve before the first launch on a main checkout. An absent key is not one answer. The host page, the Cloud sentence, and the Docker note disagree.

If you want a dashboard chat to survive closing the page, leave the standalone path on `gateway` and accept the side effect. The gateway runs scheduled jobs, connects messaging, and can outlive the tab. When a chat closes with `4513`, or Run now returns `503`, read `session_relay` on `GET /api/status`. The job did not run.

A bulk delete that returns `503` with `owner_unavailable` means the gateway is starting or draining. Retry. A `409` means the lock is held and no owner is reachable. Those are different answers. The `503` replaced a `409` that told you to stop the gateway.

Stable `v0.23.6` and yesterday's canary do not have this default. `hermes update` onto those tags will not add it. A source checkout of main at or after `3de79b08` has the section. When the docs site grows a heading named "Dashboard chats run in the gateway," that is the same text.

## What to watch next

The [v0.23.6 notes](https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.6) still promise the curated write-up of that window with v0.24.0. This sessions change is after that tag, so it is not inside that promise. Until a newer tag exists, the check is the heading in your checkout, not the docs site. The write, if you want one behavior no matter which page you read last, is `legacy`.
