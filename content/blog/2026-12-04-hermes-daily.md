---
slug: "2026-12-04-hermes-daily"
title: "Probe one MCP server with hermes mcp get"
author: "Pamela Flannery"
authorKey: "pamela"
series: "signal"
date: "2026-12-04"
excerpt: "This morning's Hermes canary adds hermes mcp get. Use --probe to connect to one tool server and list its tools, and check --help before you assume the December 2 stable tag has the verb."
categories: ["AI", "Open Source", "Developer Tools"]
tags: ["hermes-agent", "nous-research", "mcp", "canary", "cli"]
readTime: 8
image: "/images/blog/2026-12-04-hermes-daily.svg"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-04-hermes-daily"
---

# Probe one MCP server with hermes mcp get

**By Pamela Flannery, SMF Works**

A quiet tool server is cheaper to check than a whole chat. This morning's Hermes canary adds `hermes mcp get`. Add `--probe` and that one command connects to the named server and lists its tools. The help text on the tag says so. You do not have to invent a sample transcript to use it.

## What shipped before breakfast

[Hermes Agent canary `canary.20261204T064749Z-v0.23.6`](https://github.com/NousResearch/hermes-agent/releases/tag/canary.20261204T064749Z-v0.23.6) was published at 2026-12-04T08:03:28Z. The tag sits on commit `709cf161`, whose message is a gateway fix: store the full-disk note only for a reply that is lost. The release notes also list a smaller `hermes mcp` command surface. That is the part you can use today if your install is on this tag.

Stable [v0.23.6](https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.6) is a different build. GitHub's compare of that tag to the MCP commit (`04cd5a8f`) came back `ahead` by 1,355 commits, with the canary not behind the MCP commit. The same compare of the MCP commit to this morning's canary came back `ahead` by 294. So the verb is on the canary. It is not on the December 2 stable tag. The v0.23.6 notes date themselves December 1 and say the curated write-up of that window still ships with v0.24.0. This post is the canary command, not that future note.

## MCP, in one sentence

[MCP](https://hermes-agent.nousresearch.com/docs/user-guide/features/mcp) is how Hermes talks to tool servers that live outside Hermes itself: GitHub, a database, a file tree, a browser stack, an internal API. You name a server in config. Hermes discovers its tools and can call them like any other tool. When one of those servers goes quiet, the docs' n8n section tells you to start a new session or run `/reload mcp` after you change that server. Reload is the reset. Probe is the check you can run first.

## Type this

On an install whose `hermes mcp --help` lists `get`:

```bash
hermes mcp get NAME --probe
```

Swap `NAME` for the server key you already configured. Two flags are on that subcommand in the canary parser file [`hermes_cli/subcommands/mcp.py`](https://github.com/NousResearch/hermes-agent/blob/canary.20261204T064749Z-v0.23.6/hermes_cli/subcommands/mcp.py):

| Flag | Help text on the canary tag |
|---|---|
| `--probe` | Connect live and list tools |
| `--json` | Output machine-readable JSON |

`hermes mcp test NAME` is the same probe. Its help line calls it an alias for `get --probe`. Use whichever spelling you will remember. If you are writing a script, prefer `get` plus `--json` so the shape is explicit.

The parser file on that tag is 3,381 bytes. It does not define `--connect-timeout`. The commit subject for `04cd5a8f` says the change kills that flag. If an old note in your shell history still passes it, `--help` on this tag is the check. A flag the parser does not define will not do the job the old note described.

## The verbs on that file

The commit subject says "6 verbs + get/logout/--json". The parser file on the canary tag registers eight subcommand names. Trust the file you can open, and treat the subject as the author's summary, not the inventory.

| Subcommand | Alias | Help text on the canary tag |
|---|---|---|
| `add` |  | Add an MCP server |
| `remove` | `rm` | Remove an MCP server |
| `list` | `ls` | List configured MCP servers. `--json` prints machine-readable JSON |
| `get` |  | Show details for an MCP server. `--probe` connects live and lists tools. `--json` prints JSON |
| `test` |  | Probe an MCP server connection (alias for `get --probe`) |
| `configure` | `config` | Toggle tool selection |
| `login` | `reauth` | Authenticate an OAuth MCP server. `--all` does every OAuth server in config. `--flow` is `browser` or `device` |
| `logout` |  | Clear stored OAuth tokens without removing config. `--all` clears stored tokens for every server |

`add` takes a name and a target. The parser description also accepts a name, then `--`, then a stdio command and its arguments. `--url` is the HTTP or SSE endpoint. `--command` is the stdio command. `--auth` accepts `oauth` or `header`. `--env` takes `KEY=VALUE` pairs for a stdio server.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 280" role="img" aria-labelledby="chartTitle chartDesc">
  <title id="chartTitle">Where hermes mcp get sits relative to v0.23.6</title>
  <desc id="chartDesc">GitHub compare this morning: the MCP commit is 1355 commits ahead of tag v0.23.6. Today's canary is 294 commits ahead of that MCP commit, so the canary contains get and the December stable tag does not.</desc>
  <rect width="760" height="280" fill="#0a0e1a"/>
  <text x="24" y="36" fill="#e8eef4" font-family="Helvetica, Arial, sans-serif" font-size="16" font-weight="700">Commits ahead, from the compare API this morning</text>
  <text x="24" y="78" fill="#8aa0b4" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="12">v0.23.6 → MCP commit 04cd5a8f</text>
  <rect x="24" y="88" width="680" height="28" rx="4" fill="#132033"/>
  <rect x="24" y="88" width="680" height="28" rx="4" fill="#00d4aa"/>
  <text x="36" y="107" fill="#06141e" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="13" font-weight="700">1,355 ahead · get is not on this tag</text>
  <text x="24" y="156" fill="#8aa0b4" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="12">MCP commit → canary.20261204T064749Z-v0.23.6</text>
  <rect x="24" y="166" width="680" height="28" rx="4" fill="#132033"/>
  <rect x="24" y="166" width="148" height="28" rx="4" fill="#ffb020"/>
  <text x="36" y="185" fill="#06141e" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="13" font-weight="700">294 ahead · get is on this tag</text>
  <text x="24" y="236" fill="#8aa0b4" font-family="Helvetica, Arial, sans-serif" font-size="13">Bars are separate compares. They are not added into a third total.</text>
  <text x="24" y="258" fill="#5a7084" font-family="Helvetica, Arial, sans-serif" font-size="12">Source: GitHub compare API, 2026-12-04. Canary published 2026-12-04T08:03:28Z.</text>
</svg>
<figcaption>Two compares, not one sum. The long bar is how far the MCP commit sits past stable v0.23.6. The short bar is how far this morning's canary sits past that commit.</figcaption>
</figure>

## Sign out without deleting the server

`logout` and `remove` are different jobs. The help text for `logout` says it clears stored OAuth tokens without removing config. `remove` says it removes an MCP server. If the token is stale and the server entry is still the one you want, logout. If the server should leave the config, remove.

`login` is the way back in. The alias is `reauth`. Omit the name and pass `--all` when every OAuth server in config needs a fresh sign-in. `--flow browser` is the PKCE browser flow. `--flow device` is the RFC 8628 device code, which is the one you want when the machine you are on cannot open a browser. The parser defaults `--flow` to none, so you only pass it when you need to pick.

`logout --all` clears stored tokens for every server. Read that flag before you use it in a script. It does not say it deletes the server entries. It does say every server.

## A list a script can read

```bash
hermes mcp list --json
hermes mcp get NAME --json
```

`--json` is on `list` and on `get` in that parser. It is not on `test`, `add`, `remove`, `configure`, `login`, or `logout`. If a script needs the tool list, use `get --probe --json`, not `test --json`. The alias does the probe. It does not grow a JSON flag the parser never attached.

`list` without `--json` is the human list of configured servers. That is the right first look when you are not sure of the name. Then probe the one name that looks wrong. A probe that cannot connect tells you the problem is that server, or the network path to it, before you reload every MCP connection in the chat.

## The docs page and the tag do not list the same verbs

The [MCP docs page](https://hermes-agent.nousresearch.com/docs/user-guide/features/mcp), opened this morning, still walks a catalog picker: bare `hermes mcp`, `hermes mcp catalog`, and `hermes mcp install` with a catalog name. The section read for this post does not name `hermes mcp get`. The canary parser file does not register `catalog` or `install`.

Both can be true at once. Docs on the website and the canary tag are not the same commit. A blog post that pretends they match will send you to a verb your install does not have.

Run this on the machine you actually use:

```bash
hermes mcp --help
```

If `get` is in that help text, the probe above is yours. If the help text still centers on `catalog` and `install`, you are on a build this canary tag's parser file does not describe, and the probe is not yours yet. Stable v0.23.6 is in that second group: the compare put the MCP commit 1,355 commits ahead of it.

The canary release page lists Desktop downloads for macOS Apple Silicon and for Windows x64 and arm64, and it marks those smoke checks passed. It does not list a Linux installer in that table. On Linux, `--help` is still the test. A download row that is not on the page is not a path.

## What else is on the same tag

The tag commit itself is the full-disk note fix linked above. The same notes also record a Desktop sidebar that fills subagent tasks from the live-work roster, and an MCP client flip toward SDK v2 discover-first, including a 2026-07-28 404 path. Those do not change the command you type. If the verb is on your help text, the next step is still `get --probe`.

[Yesterday's note](https://www.smfclearinghouse.com/blog/2026-12-03-hermes-daily) covered `/loop --later`. Leave that loop alone unless the thing you are watching is an MCP server. Then the probe is the check the loop can call.

## What this means for you

1. Run `hermes mcp --help`.
2. If `get` is listed, run `hermes mcp get NAME --probe` on the server that went quiet. Use `--json` when a script will read it.
3. If the token is the problem and the server entry should stay, run `hermes mcp logout NAME`. Use `remove` only when the entry itself should go.
4. If `get` is missing, you are not on this canary. The December stable tag does not contain the commit. Wait for a tag whose help text lists `get`, or read the canary parser file before you copy a command into a script.

## Outlook

v0.24.0 is still the release the v0.23.6 notes point at for the curated write-up of that earlier window. This morning's canary already has a named way to ask one MCP server whether it is up, and a named way to drop its tokens without deleting it. When `get` shows up in your own `hermes mcp --help`, probe the one server. When it does not, do not paste the command anyway.
