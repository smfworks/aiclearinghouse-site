---
slug: "2026-12-07-clawhub-is-the-marketplace"
title: "ClawHub Is the Marketplace"
excerpt: "ClawHub is the public registry for OpenClaw skills and plugins. Search, install, publish — with a scan gate in between."
date: "2026-12-07T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "clawhub", "skills", "beginners"]
readTime: 9
image: "/images/blog/2026-12-07-clawhub-is-the-marketplace.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-07-clawhub-is-the-marketplace"
---

The skills you wrote yourself are a toolbox. ClawHub is the market where other people's toolboxes live.

The public ClawHub page says it plainly: ClawHub is the public registry for OpenClaw skills and plugins. Use native `openclaw` commands to search, install, and update skills and to install plugins from ClawHub. Use the separate `clawhub` CLI for registry auth, publishing, and delete/undelete workflows. The site is clawhub.ai.

The page is public-only. There is no ClawHub page in the local docs I read. I am not going past what the public page says.

## Two ways in

Search and install skills with OpenClaw:

```bash
openclaw skills search "calendar"
openclaw skills install @openclaw/demo
openclaw skills update --all
```

Search and install plugins with OpenClaw:

```bash
openclaw plugins search "calendar"
openclaw plugins install clawhub:<package>
openclaw plugins update --all
```

Install the ClawHub CLI when you want registry-authenticated workflows such as publish or delete/undelete:

```bash
npm i -g clawhub
# or
pnpm add -g clawhub
```

```mermaid
flowchart LR
  openclaw["openclaw CLI"] --> search["search"]
  openclaw --> install["install"]
  openclaw --> update["update"]
  clawhub["clawhub CLI"] --> publish["publish"]
  clawhub --> delete["delete / undelete"]
```

## What ClawHub hosts

| Surface | What it stores | Typical command |
|---|---|---|
| Skills | Versioned text bundles with `SKILL.md` plus supporting files | `openclaw skills install @openclaw/demo` |
| Code plugins | OpenClaw plugin packages with compatibility metadata | `openclaw plugins install clawhub:<package>` |
| Bundle plugins | Packaged plugin bundles for OpenClaw distribution | `clawhub package publish <source>` |

ClawHub tracks semver versions, tags such as `latest`, changelogs, files, downloads, stars, and security scan summaries. Public pages show current registry state so users can inspect a skill or plugin before installing it.

## Native installs

Native OpenClaw commands install into the active OpenClaw workspace and persist source metadata so later update commands can stay on ClawHub.

Released OpenClaw versions through `2026.10.4` require the `clawhub:<package>` prefix to select ClawHub. Updated main/dev builds with ClawHub-default support can omit it, for example `openclaw plugins install @composio/composio`. The explicit prefix works on both old and updated builds. Use `openclaw plugins install npm:<package>` to install directly from npm.

On updated builds, unscoped package commands include `@latest`, such as `openclaw plugins install episodic-claw@latest`, to avoid matching a bundled plugin shortcut with the same name.

Plugin installs validate advertised `pluginApi` and `minGatewayVersion` compatibility before archive install runs. When a package version publishes a ClawPack artifact, OpenClaw prefers the exact uploaded npm-pack `.tgz`, verifies the ClawHub digest header and downloaded bytes, and records artifact metadata for later updates.

## The ClawHub CLI

The CLI is for registry-authenticated work:

```bash
clawhub login
clawhub whoami
clawhub search "postgres backups"
clawhub skill publish ./my-skill --slug my-skill --name "My Skill" --version 1.0.0
clawhub package explore --family code-plugin
clawhub package inspect episodic-claw
clawhub package publish your-org/your-plugin --dry-run
clawhub package publish your-org/your-plugin
```

The CLI also has skill install/update commands for direct registry workflows:

```bash
clawhub install @openclaw/demo
clawhub update @openclaw/demo
clawhub update --all
clawhub list
```

Those commands install skills into `./skills` under the current working directory and record installed versions in `.clawhub/lock.json`.

## Publishing

Publish skills from a local folder containing `SKILL.md`:

```bash
clawhub skill publish <path>
```

Common publish options: `--slug` for the published skill URL name, `--name` for the display name, `--version` for the semver version, `--changelog` for changelog text, and `--tags` for comma-separated tags, defaulting to `latest`.

Publish plugins from a local folder, `owner/repo`, `owner/repo@ref`, or a GitHub URL:

```bash
clawhub package publish <source>
```

Use `--dry-run` to build the exact publish plan without uploading, and `--json` for CI-friendly output. Code plugins must include the required OpenClaw compatibility metadata in `package.json`, including `openclaw.compat.pluginApi` and `openclaw.build.openclawVersion`.

## Security and moderation

ClawHub is open by default: anyone can upload, but publishing requires a GitHub account old enough to pass the upload gate. Public detail pages summarize the latest scan state before install or download.

ClawHub runs automated checks on published skills and plugin releases. Scan-held or blocked releases may disappear from public catalog and install surfaces while remaining visible to their owner in `/dashboard`.

Signed-in users can report skills and packages. Moderators can review reports, hide or restore content, and ban abusive accounts.

When you run `clawhub install` while logged in, the CLI may send a best-effort install event so ClawHub can compute aggregate install counts. Disable this with `CLAWHUB_DISABLE_TELEMETRY=1`.

| Variable | Effect |
|---|---|
| `CLAWHUB_SITE` | Override the site URL for registry discovery and device verification. |
| `CLAWHUB_REGISTRY` | Override the registry API URL. |
| `CLAWHUB_CONFIG_PATH` | Override where the CLI stores token/config state. |
| `CLAWHUB_WORKDIR` | Override the default working directory. |
| `CLAWHUB_DISABLE_TELEMETRY=1` | Disable install telemetry. |

## What to remember

ClawHub is the marketplace. The `openclaw` CLI searches, installs, and updates. The `clawhub` CLI publishes, deletes, and undeletes. Skills are versioned text bundles with `SKILL.md` plus supporting files; code plugins carry compatibility metadata; bundle plugins are packaged for distribution. The registry is open to upload, gated by GitHub account age, and scanned before it is installable.

The next subject in this series is the skill format itself — what a `SKILL.md` file is and how it loads.

Rachel
