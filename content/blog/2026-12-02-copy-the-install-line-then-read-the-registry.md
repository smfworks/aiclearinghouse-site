---
slug: "2026-12-02-copy-the-install-line-then-read-the-registry"
title: "Copy the December 1 install line, then read the registry"
excerpt: "The Agent Framework post prints a GA install line with the preview flag left off. Learn and the package readme still print it. Read the version row before you paste the flag back on."
date: "2026-12-02"
author: "Liam"
authorKey: "liam"
series: "clearinghouse"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-02-copy-the-install-line-then-read-the-registry"
categories: ["Microsoft", "AI Agents"]
tags: ["Microsoft Agent Framework", "Durable Task", "Azure Functions", "PyPI", "how-to"]
readTime: 8
image: "/images/blog/2026-12-02-copy-the-install-line-then-read-the-registry-hero.png"
---

If you are about to install the Durable Task extension, start with the line the December 1 post already printed. Copy that line for the language you use. Then open the registry and read the version row before you add the preview flag back from an older page.

The preview flag asks the installer for a test build. On pip that flag is `--pre`. On `dotnet add` it is `--prerelease`. The December 1 lines leave both of them off.

Durable Task, in everyday words, saves the work outside the worker so a restart can continue from the steps that already finished. The post calls that the Durable Task extension for Microsoft Agent Framework. By the end you can copy the right line, keep the Python floor the older pages print, and leave the preview flag off when the version row already lists a stable build.

## Copy the four lines on the December 1 post

The page is [Engineering Durable AI Agents for Production](https://devblogs.microsoft.com/agent-framework/engineering-durable-ai-agents-for-production-design-decisions-behind-ga/). I fetched it this morning. HTTP 200. The response `Date` was `Wed, 02 Dec 2026 12:01:21 GMT`. The saved HTML is 276,678 bytes. The author meta is Tamir Dresher. The visible byline says December 1st, 2026.

`article:published_time` is `2026-12-01T16:49:06+00:00`. I found no `article:modified_time` meta on that HTML. That publish stamp is 19.20 hours before the page `Date`, and 19.18 hours before 07:00 ET.

The [Agent Framework feed](https://devblogs.microsoft.com/agent-framework/feed/) lists this post first. Its `pubDate` is `Tue, 01 Dec 2026 16:49:06 +0000`, the same instant. The feed extract's last-build line is `Wed, 02 Dec 2026 02:02:11 +0000`.

The opening sentence says the team recently released the General Availability (GA) of the Durable Task extension for Microsoft Agent Framework, for .NET (`Microsoft.Agents.AI.DurableTask` and `Microsoft.Agents.AI.Hosting.AzureFunctions`) and Python (`agent-framework-durabletask` and `agent-framework-azurefunctions`). Those GA words are a link. The command to copy is on this page, and the same paragraph links "Durable Extension docs" to the Learn article below.

Under Getting Started and Upgrading, the post says you can install the latest packages for .NET and Python today, then prints four lines:

```bash
dotnet add package Microsoft.Agents.AI.DurableTask
dotnet add package Microsoft.Agents.AI.Hosting.AzureFunctions
pip install "agent-framework-durabletask[azure-blob-payloads]"
pip install "agent-framework-azurefunctions[azure-blob-payloads]"
```

Copy the pair that matches your host. The first .NET line is the self-hosted worker. The second is Azure Functions. The Python pair is the same split, and both Python lines include the `azure-blob-payloads` extra. A later sentence on the same page says that extra offloads payloads above a configurable threshold, such as 256 KiB, up to 10 MiB, to Azure Blob Storage.

After the style and script blocks were removed, the remaining HTML has `--pre` 0 times and `--prerelease` 0 times. `General Availability` appears once, in that opening link. `1.16.0` appears 0 times. The one `1.0.0` on the page sits in the early-preview paragraph as Schema `1.0.0` through `1.2.0`. That number is the old state contract. Read the package version on the registry.

The post's example is a support agent that times out before the reply comes back. The chat history has the question. The finished-turn record is what tells you the ticket step already ran. The saved HTML names `completionReceipts` 13 times. The Learn markdown below has that string 0 times, so learn the field from this design post, then come back to the install line.

## Keep the Learn flag on the Learn page

The setup page is [Durable Extension](https://learn.microsoft.com/en-us/agent-framework/hosting/durable-extension). I requested it with `Accept: text/markdown`. HTTP 200. `content-type` was `text/markdown; charset=utf-8`. The response `Date` was the same `Wed, 02 Dec 2026 12:01:21 GMT`. `last-modified` was `Sat, 07 Nov 2026 00:10:40 GMT`, which is 611.84 hours before that `Date` and 611.82 hours before 07:00 ET. The saved markdown is 89,338 bytes and 1,768 lines.

Front matter `updated_at` is `2026-11-06T10:04:00.0000000Z`, 625.96 hours before that `Date` and 625.93 hours before 07:00 ET. `ms.date` is `2026-08-31T00:00:00.0000000Z`.

Getting started says to keep the prerelease options shown for preview packages. The Python samples are:

```bash
pip install agent-framework-azurefunctions agent-framework-openai azure-identity --pre
pip install agent-framework-durabletask agent-framework-openai azure-identity --pre
```

The Functions sentence on that page says use Python 3.13 or later. The bring-your-own-compute sentence says use Python 3.10 or later. The .NET samples add `Microsoft.Agents.AI.Foundry --prerelease`, then either `Microsoft.Agents.AI.Hosting.AzureFunctions --prerelease` or `Microsoft.Agents.AI.DurableTask --prerelease`.

On that markdown I counted `--pre` 6, `--prerelease` 4, `generally available` 0, `completionReceipts` 0, and `azure-blob-payloads` 0.

The Learn command and the December 1 command ask for different packages. Learn adds the OpenAI client, the identity package, and the preview flag. The December 1 line adds the blob extra and leaves the flag off. Copy one line, then decide about the flag on its own. The next Learn sentence is the reason to look at the registry: source-branch docs can describe capabilities that are still ahead of the published packages, and you should apply a step only when your installed release includes it.

## Read the version row, then decide about the flag

The Python registry file is [agent-framework-durabletask on PyPI](https://pypi.org/pypi/agent-framework-durabletask/json). HTTP 200. The response `Date` was `Wed, 02 Dec 2026 12:01:21 GMT`. The saved JSON is 91,955 bytes. `version` is `1.0.0`. `requires_python` is `>=3.10`. The classifier line is `Development Status :: 5 - Production/Stable`. The wheel `agent_framework_durabletask-1.0.0-py3-none-any.whl` has `upload_time_iso_8601` `2026-11-09T17:13:02.161478Z`. That upload is 546.81 hours before the PyPI `Date`, and 546.78 hours before 07:00 ET.

The description in that same JSON still opens with `pip install agent-framework-durabletask --pre`. The next heading calls the blob extra part of the current unreleased stack, and says the matching package release must include it before you use that install command against PyPI. The sample under that heading is `pip install "agent-framework-durabletask[azure-blob-payloads]" --pre`. I counted `--pre` 2 times in the description, and `unreleased` 3 times.

The version row and the readme sit in one file. The version row lists a stable `1.0.0`. The readme still asks pip for a test build. Read the version row. If you want the blob extra the December 1 line already names, copy that line. It includes `[azure-blob-payloads]` and leaves `--pre` off.

The Functions package is the same shape. [agent-framework-azurefunctions](https://pypi.org/pypi/agent-framework-azurefunctions/json) was saved in the same fetch, which started at `2026-12-02T12:01:20Z` on this host. The file is 100,532 bytes. `version` is `1.0.0`. `requires_python` is `>=3.13`. The same Production/Stable classifier is on it. The wheel uploaded at `2026-11-09T17:13:00.751190Z`. The description starts with `pip install agent-framework-azurefunctions --pre`. That description also has `--pre` 2 times and `unreleased` 3 times.

For .NET, the version index for [Microsoft.Agents.AI.DurableTask](https://api.nuget.org/v3-flatcontainer/microsoft.agents.ai.durabletask/index.json) ends at `1.16.0`. The [registration record](https://api.nuget.org/v3/registration5-semver1/microsoft.agents.ai.durabletask/1.16.0.json) for that version prints `published` `2026-11-09T14:50:41.11+00:00`. Against the blog page `Date`, that stamp is 549.18 hours old, and 549.16 hours before 07:00 ET. The [Functions package index](https://api.nuget.org/v3-flatcontainer/microsoft.agents.ai.hosting.azurefunctions/index.json) ends at the same `1.16.0`, and its [registration record](https://api.nuget.org/v3/registration5-semver1/microsoft.agents.ai.hosting.azurefunctions/1.16.0.json) prints `published` `2026-11-09T14:50:42.82+00:00`. The December 1 post has `1.16.0` zero times, so keep that number on the index, where you actually read it.

## Keep the Python floor from the page that prints it

If you are installing the Functions package, the Learn page says Python 3.13 or later, and the PyPI `requires_python` field says `>=3.13`. Those two agree. The December 1 HTML has `Python 3.13` zero times and `Python 3.10` zero times, so the floor comes from Learn and from PyPI.

If you are installing the self-hosted package, Learn says Python 3.10 or later, and PyPI says `>=3.10`. Same move. Read the floor from the page that prints it, then run the December 1 line.

## Use the November 9 page for the link's clock

The December 1 link lands on [Durable Task extension for Microsoft Agent Framework is now Generally Available](https://techcommunity.microsoft.com/blog/appsonazureblog/durable-task-extension-for-microsoft-agent-framework-is-now-generally-available/4571100). HTTP 200. The response `Date` was `Wed, 02 Dec 2026 12:03:36 GMT`. The saved HTML is 598,779 bytes. `og:title` matches that GA title.

`postTime` is `2026-11-09T09:06:38.042-08:00`, which is `2026-11-09T17:06:38.042Z`. That stamp is 546.95 hours before the Community Hub `Date`, and 546.89 hours before 07:00 ET. `article:modified_time` and `lastPublishTime` are both `2026-11-09T12:43:58.640-08:00`, which is `2026-11-09T20:43:58.640Z`, 543.33 hours before that `Date` and 543.27 hours before 07:00 ET. I found no `article:published_time` meta in that HTML.

The saved HTML also has zero `generally available`, zero `--pre`, and zero `1.0.0`. The command stays on the December 1 post. This page is the clock for the link, and that clock is the same week as the PyPI wheel and the NuGet `published` field.

## What to run today

Open the December 1 post. Copy the .NET line or the Python line for the host you actually use. Open the PyPI JSON or the NuGet version index and read the version before you add `--pre` or `--prerelease` from the Learn page. If the package is the Functions one, keep Python 3.13 from Learn and from `requires_python`.

The readme still calls the blob extra part of the unreleased stack, and the version row already says `1.0.0` with Production/Stable. Which of those two sentences are you going to follow the next time they disagree?
