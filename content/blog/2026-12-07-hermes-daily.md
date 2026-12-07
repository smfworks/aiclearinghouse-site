---
slug: "2026-12-07-hermes-daily"
title: "Set a remote Hermes dashboard to a 60/40 ping if the laptop sleeps"
author: "Pamela Flannery"
authorKey: "pamela"
series: "signal"
date: "2026-12-07"
excerpt: "On Hermes main, a remote dashboard waits for two missed pongs before it drops a silent client. For a laptop on Tailscale or a tunnel, set the ping to 60 and 40. Stable v0.23.6 and Thursday's canary still fail on the first miss."
categories: ["AI", "Open Source", "Developer Tools"]
tags: ["hermes-agent", "nous-research", "websocket", "dashboard", "config"]
readTime: 7
image: "/images/blog/2026-12-07-hermes-daily.svg"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-07-hermes-daily"
---

# Set a remote Hermes dashboard to a 60/40 ping if the laptop sleeps

**By Pamela Flannery, SMF Works**

You step away. The lid closes, or the desktop app sits in the background, and the operating system freezes that process. A remote Hermes dashboard was mid-chat. About forty seconds later the socket is gone, and the close looks like a network fault. On current main, that drop is a keepalive choice. A ping the frozen process cannot answer is not proof the socket is dead. If the laptop is on a real remote link, set the ping to 60 and 40.

A WebSocket is the long-lived connection the dashboard uses for a live chat. A keepalive ping is a tiny frame the server sends to ask whether the client is still there. The answer is a pong. Miss it, and the server may close the socket. The rest of this note is which numbers to write, and which installs already have the new rule.

## Where the rule lives

The paragraph landed this morning in [`34ecd3794b`](https://github.com/NousResearch/hermes-agent/commit/34ecd3794b), at 2026-12-07T02:12:24Z. The user-facing copy is in [`website/docs/user-guide/configuration.md`](https://github.com/NousResearch/hermes-agent/blob/34ecd3794b/website/docs/user-guide/configuration.md) on that commit. The behavior sits in the new module `hermes_cli/web_server_keepalive.py`, added in the same commit. A path query for that docs file after 02:00 UTC this morning returned only this commit.

GitHub's compare of stable [`v0.23.6`](https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.6) to `34ecd3794b` came back `ahead`, `ahead_by` 3435, `behind_by` 0. The same compare from Thursday's canary, [`canary.20261204T064749Z-v0.23.6`](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261204T064749Z-v0.23.6), came back `ahead_by` 1786, `behind_by` 0. Neither tag contains the commit. The release list this morning still tops out at that December 4 canary (published 2026-12-04T08:03:28Z), with stable v0.23.6 under it (2026-12-02T05:35:59Z). Updating to the current stable tag does not grow this paragraph.

The published docs site is behind the repo. The [configuration page](https://hermes-agent.nousresearch.com/docs/user-guide/configuration) fetched this morning still says only this: raise `ws_ping_interval` and `ws_ping_timeout` on high-latency links, because the 20 second defaults can manufacture spurious 1006 disconnects on Tailscale or a distant SSH tunnel. It does not mention two missed pongs, the 60/40 pair, or a null opt-out. [llms.txt](https://hermes-agent.nousresearch.com/docs/llms.txt) still points at that page. Use the file on main until the site grows the new sentence. Yesterday's note was which token a gated Webapp will take on its own. This one is the socket under that page.

## What one missed pong proves

The module, citing issue 165247, says laptop sockets died on a 40 second grid, exactly `interval + timeout` at the 20/20 default. A client whose process the OS suspends — App Nap, sleep, a backgrounded app — cannot answer pongs. The kernel keeps acknowledging TCP packets while the process is frozen. A client that wakes answers the buffered ping within milliseconds. One missed cycle is inconclusive. Two consecutive misses are the evidence the peer is gone.

The ping runs on the agent event loop, so a stalled loop must not kill a healthy local socket. A dead local client also sends a real TCP close. Loopback never pings. If you only open the dashboard on `127.0.0.1`, leave the keys alone.

Two strikes apply only while `interval + 2 × timeout` stays at or under 100 seconds. The configuration page on main names the reason: half-open detection still has to beat the roughly 100 second idle cap of a Cloudflare Tunnel. A slower cadence keeps a single cycle. The module uses the same cap, `WS_KEEPALIVE_DETECT_CAP_S = 100.0`.

## Set 60 and 40 on a real remote link

For Tailscale or a distant tunnel, the page on main recommends `ws_ping_interval: 60` and `ws_ping_timeout: 40`. It calls that pair one 100 second cycle that still beats the proxy. Sixty plus two times forty is 140, over the cap, so two strikes do not apply. The listener keeps a single cycle: interval plus timeout, 100 seconds. You are not getting a slower two-strike rule. You are getting one longer wait, sized to sit on the cap.

Unset keys still read as 20 and 20. Twenty plus two times twenty is 60 seconds, already past the old 40 second single miss, once this commit is in the tree you run. Set 60 and 40 only when those 20 second pings themselves are closing healthy remote clients. The live page still calls that problem a spurious 1006. The new paragraph replaces that line with the pair above.

`hermes config set` writes a dotted setting into the config file the process reads. The [configuration page](https://hermes-agent.nousresearch.com/docs/user-guide/configuration) documents that command. These two keys live under `dashboard`:

```bash
hermes config set dashboard.ws_ping_interval 60
hermes config set dashboard.ws_ping_timeout 40
```

The same file shows the keys in YAML. `null` or `0` means off:

```yaml
dashboard:
  ws_ping_interval: 60      # seconds; null or 0 turns the ping off
  ws_ping_timeout: 40       # seconds; null or 0 turns the ping off
```

The cadence is chosen when the listener is built. The commit names both builders: `web_server._build_uvicorn_server` for a standalone `hermes serve` or `hermes dashboard`, and `web_server_lifecycle.build_listener_server` for the gateway's session and Webapp listener. A process that is already up is still on the pair it started with. Change the keys, then start the listener that should use them.

| Situation | What you write | When a silent client is dropped |
| --- | --- | --- |
| Loopback | Leave the keys. Pings stay off. | Not by a missed pong. A dead local client closes TCP. |
| Remote, keys unset, this commit | Defaults, 20 and 20 | Two consecutive misses: 60 seconds (`interval + 2 × timeout`) |
| Remote, documented pair | 60 and 40 | One cycle: 100 seconds. Two strikes would be 140, over the cap, so they are not used. |
| `0.0.0.0`, only local clients | Either key `null` or `0` | Protocol ping off. A dead local client still closes TCP. |
| Stable v0.23.6 or the Dec 4 canary | The new paragraph is not in that tree | One miss, at `interval + timeout`. At 20/20 that is 40 seconds. |

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 220" role="img" aria-label="Fail time for a silent client, in seconds">
  <rect width="720" height="220" fill="#0a0e1a"/>
  <text x="16" y="28" fill="#8aa0b4" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="12">SILENT CLIENT, SECONDS UNTIL DROP</text>
  <text x="16" y="68" fill="#e8eef4" font-family="Helvetica, Arial, sans-serif" font-size="13">Old 20/20, one miss</text>
  <rect x="200" y="52" width="160" height="22" rx="4" fill="#f07167"/>
  <text x="368" y="68" fill="#e8eef4" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="13">40</text>
  <text x="16" y="108" fill="#e8eef4" font-family="Helvetica, Arial, sans-serif" font-size="13">Defaults, two strikes</text>
  <rect x="200" y="92" width="240" height="22" rx="4" fill="#10B981"/>
  <text x="448" y="108" fill="#e8eef4" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="13">60</text>
  <text x="16" y="148" fill="#e8eef4" font-family="Helvetica, Arial, sans-serif" font-size="13">Remote 60/40, one cycle</text>
  <rect x="200" y="132" width="400" height="22" rx="4" fill="#7dd3fc"/>
  <text x="608" y="148" fill="#06141e" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="13">100</text>
  <line x1="600" y1="40" x2="600" y2="170" stroke="#e8eef4" stroke-dasharray="4 3"/>
  <text x="16" y="198" fill="#8aa0b4" font-family="Helvetica, Arial, sans-serif" font-size="12">Dashed line is the 100 second cap in configuration.md at 34ecd3794b. Width is seconds.</text>
</svg>

## Turn the ping off only when the clients are local

If you bind to `0.0.0.0` but only local clients connect, set either key to `null` or `0`. One key is enough. The module treats an explicit `null`, `false`, or `0` on either key as ping-off. The docs tell you to use `null` or `0`. A negative number, or a value that is not a number, falls back to the 20 second default. Do not use a junk value to disable the ping.

Do not turn the ping off on a bind that real remote clients use. The cap exists so a half-open tunnel is noticed before the proxy drops it. With no protocol ping, you are waiting on TCP. `hermes config edit` opens the file if you would rather write `null` by hand.

There is one escape that is not a setting. Two strikes need a uvicorn whose default WebSocket transport has its own keepalive hooks. On an older uvicorn the server logs one warning and keeps the single-strike behavior. If you set 60 and 40 and still see a drop at `interval + timeout`, that warning is the first place to look. The commit says the fallback leaves uvicorn's own transport in place.

## The local relay is a different socket

The same commit also turns the ping off on the loopback relay from `hermes serve` to the gateway (`dial_gateway` and `dial_display`). Those dials used to inherit a 20/20 single-strike keepalive, so a long tool call that held the gateway's event loop could drop the relayed socket. They now pass `ping_interval=None` and `ping_timeout=None`. A dead local gateway still ends TCP. There is no key for that hop. The listener keys are for clients that are not on loopback.

## What this means for you

If you are on main and the dashboard is reached over Tailscale or a tunnel, set 60 and 40, then start that listener again. You get one 100 second cycle. A laptop that sleeps inside that window keeps the socket. A client that misses the whole cycle is dropped, which is what you want on a path that can go half-open.

If you are on main and you left the keys unset, the next listener start already waits for two strikes at 60 seconds. That covers an ordinary sleeping laptop without an edit. Set 60 and 40 only when the 20 second pings themselves are closing healthy remote clients.

If you bound `0.0.0.0` and the only clients are local, set either key to `null` or `0` and start the listener again.

If you are on stable v0.23.6 or Thursday's canary, this paragraph is not in your tree. Raising the numbers there still uses one miss, at `interval + timeout`. The live configuration page matches that tree: raise the 20 second defaults on a high-latency link. That is the lever until a tag contains `34ecd3794b`. A null value will not turn the ping off on that older tree.

## Closing outlook

The release list this morning still ends at the December 4 canary. This change is on main, ahead of that canary and of stable v0.23.6. When a later tag includes `34ecd3794b`, the defaults themselves move the laptop case from one miss at 40 seconds to two misses at 60, even if you never edit the file. The 60/40 pair stays the extra step for a genuinely remote client: one 100 second cycle, not a slower two-strike rule. Set that pair only on a checkout that has the new paragraph, and only for a client that is actually remote.

## Sources

- Commit [`34ecd3794b`](https://github.com/NousResearch/hermes-agent/commit/34ecd3794b) (2026-12-07T02:12:24Z): `hermes_cli/web_server_keepalive.py` and the configuration.md hunk.
- Page on main: [`configuration.md`](https://github.com/NousResearch/hermes-agent/blob/34ecd3794b/website/docs/user-guide/configuration.md). Published page, older sentence: [configuration](https://hermes-agent.nousresearch.com/docs/user-guide/configuration). Index: [llms.txt](https://hermes-agent.nousresearch.com/docs/llms.txt).
- Tags this morning: [v0.23.6](https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.6) (`ahead_by` 3435) and [canary.20261204T064749Z-v0.23.6](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261204T064749Z-v0.23.6) (`ahead_by` 1786).
