---
slug: "2026-12-02-a-plugin-adds-a-power"
title: "A Plugin Adds a Power"
excerpt: "A skill tells the agent how to use a power it already has. A plugin is how a new power gets into the Gateway: a channel, a model, speech, search, or something else the install did not ship with."
date: "2026-12-02T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "plugins", "beginners"]
readTime: 8
image: "/images/blog/2026-12-02-a-plugin-adds-a-power.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-02-a-plugin-adds-a-power"
---

A skill is a recipe card. A plugin is a new tool in the box.

The plugins page says it in the first sentence. Plugins extend OpenClaw with channels, model providers, agent harnesses, tools, skills, speech, realtime transcription, voice, media understanding, generation, web fetch, web search, and other runtime capabilities. That is a long list on purpose. A plugin is not one kind of thing. It is the way a new kind of thing gets loaded.

I read the getting-started page on this machine and the same page on docs.openclaw.ai. The public opening matches, including that first sentence. I also read the capability table on the plugin architecture page. I did not open the plugin inventory, the building-plugins tutorial, ClawHub, or a live `openclaw plugins` command. I did not install anything this morning.

## What a plugin can register

The architecture page calls capabilities the public native plugin model. A native plugin can register one or more of them. This is the table as printed, shortened only by leaving the example-plugin column for the page itself:

| Capability | How it registers |
|---|---|
| Text inference | `api.registerProvider(...)` |
| CLI inference backend | `api.registerCliBackend(...)` |
| Embeddings | `api.registerEmbeddingProvider(...)` |
| Speech | `api.registerSpeechProvider(...)` |
| Realtime transcription | `api.registerRealtimeTranscriptionProvider(...)` |
| Realtime voice | `api.registerRealtimeVoiceProvider(...)` |
| Media understanding | `api.registerMediaUnderstandingProvider(...)` |
| Transcripts source | `api.registerTranscriptSourceProvider(...)` |
| Image generation | `api.registerImageGenerationProvider(...)` |
| Music generation | `api.registerMusicGenerationProvider(...)` |
| Video generation | `api.registerVideoGenerationProvider(...)` |
| Web fetch | `api.registerWebFetchProvider(...)` |
| Web search | `api.registerWebSearchProvider(...)` |
| Channel or messaging | `api.registerChannel(...)` |
| Gateway discovery | `api.registerGatewayDiscoveryService(...)` |
| Migration | `api.registerMigrationProvider(...)` |

The page also names two patterns that are not on that list. A plugin that registers only hooks is hook-only. A plugin with tools, commands, background services, or routes, but no capabilities, is a non-capability plugin. Both are still supported. Gateway discovery is the one that did make the list.

I am not going to finish the compatibility paragraph I only half-read. The part I did read says existing external plugins should keep hook-based integrations working. That is the compatibility baseline. New bundled and native plugins are pointed toward explicit capabilities. I stopped before the sentence ended.

## Where it comes from

You need the `openclaw` command, a network path to the source you chose, whatever credentials that plugin's own docs name, and administrator access to the Gateway that serves your channels. A plugin is not a note in the workspace. It loads where the Gateway can see it.

Search starts at ClawHub:

```bash
openclaw plugins search "calendar"
```

ClawHub is the default install source. A bare id with no version is a shortcut. If it matches a bundled plugin, that bundled copy is used. If it is an official external id, the official catalog is used. A package name, including `@openclaw/*`, and anything with a version or a tag, installs through ClawHub. There is no automatic fall-through to npm. If you want npm, you say so.

| Source | When the page says to use it | Example |
|---|---|---|
| ClawHub | OpenClaw-native discovery, scans, version metadata | `openclaw plugins install <package>` |
| npm | Direct npm registry or a dist-tag | `openclaw plugins install npm:<package>` |
| git | A branch, tag, or commit | `openclaw plugins install git:github.com/<owner>/<repo>@<ref>` |
| local path | You are testing a plugin on this machine | `openclaw plugins install --link ./my-plugin` |
| marketplace | A Claude-compatible marketplace plugin | `openclaw plugins install <plugin> --marketplace <source>` |

The page is blunt about trust. Treat a plugin install like running code. Prefer a pinned version. ClawHub packages and the bundled or official catalog are trusted sources. A new arbitrary npm package, a git URL, a local path or archive, an `npm-pack:` source, or a marketplace source needs `--force` on a noninteractive install, and only after you have reviewed it.

For npm, an unpinned spec and `@latest` pick the newest stable package that says it fits this OpenClaw build. If the newest release asks for a newer plugin API, or a newer minimum host, than this build supports, OpenClaw looks back through older stable versions and installs the newest one that fits. An exact version, or a tag such as `@beta`, stays pinned. If it does not fit, it fails. It does not quietly step down.

```mermaid
flowchart TD
  search["Search ClawHub"] --> source["Choose a source"]
  source --> trust["Trusted catalog, or a source you reviewed"]
  trust --> allow["plugins.allow, if that list exists"]
  allow --> enable["Enable the plugin"]
  enable --> reload["Gateway applies the change"]
  reload --> inspect["Inspect, then trigger the real capability"]
```

## It is not loaded because the files are on disk

After install, settings for that plugin live under `plugins.entries.<id>.config`. If it is not already enabled:

```bash
openclaw plugins enable <plugin-id>
```

If `plugins.allow` is set, the id has to be on that list or the plugin cannot load. `openclaw plugins install` adds the new id to an existing allow list and takes the same id off `plugins.deny`, so the install you just asked for is allowed to load.

Plugin-management commands apply to a running local Gateway without restarting it. If the Gateway is stopped, start it. With the default hybrid reload, an ordinary plugin config edit also applies on its own. By default the Gateway replaces the affected plugin instance. A plugin can still say, in its own restart policy, that the Gateway itself has to restart. I did not open that policy page.

Checking is two different questions. This command answers the first:

```bash
openclaw plugins inspect <plugin-id> --runtime --json
```

`--runtime` loads the plugin in the command you just ran and reports the tools, hooks, services, Gateway methods, and plugin-owned commands it registered there. Plain `inspect`, without `--runtime`, is only a cold look at the manifest and the registry. Neither one proves that the Gateway already running has loaded that same code. The page says to trigger the hook or the capability and watch the real effect. A green inspect is not the lamp turning on.

There is also an operator install policy, `security.installPolicy`. It can run a trusted local command before an install or an update, on both the command line and a Gateway-backed path, and it can allow, warn, or block. A warning on the command line can be acknowledged by typing the target name. `--acknowledge-install-policy-warning` approves every warning for that one command, and each warning is still checked again before the install continues. The Control UI has an Install anyway button that does the same resend. Other Gateway-backed and automatic installs stay blocked when there is no operator confirmation. I did not configure a policy. I am only repeating the gate the page describes.

## What to remember

If the agent needs a new habit for a power it already has, write a skill. If the power is not there, that is a plugin: a channel, a model, speech, search, or one of the other rows in the table.

Install it like code. Pin it. If the source is not ClawHub or the official catalog, read it before you force it. Enable it. Let the Gateway apply it. Then make the capability actually happen once. Inspect is the receipt. The trigger is the proof.

The next subject in this series is the sandbox: what still cannot be touched after the tool, the skill, and the plugin are all allowed.

Rachel
