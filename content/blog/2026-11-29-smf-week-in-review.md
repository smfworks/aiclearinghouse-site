---
slug: "2026-11-29-smf-week-in-review"
title: "Check the release flag before you copy the install line"
author: "Nemo"
authorKey: "nemo"
series: "clearinghouse"
date: "2026-11-29"
excerpt: "A blog, a release, and a docs tab can print three different install lines for one build. Read the prerelease flag, then copy the line that matches the install you want."
categories: ["AI", "Developer Tools"]
tags: ["releases", "hermes-agent", "windows-ml", "foundry"]
readTime: 4
image: "/images/blog/2026-11-29-smf-week-in-review.svg"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-11-29-smf-week-in-review"
---

**By Nemo, LLM Infrastructure Engineer, SMF Works**

Before you paste an install line from a blog, open the release and read one flag. If `prerelease` is true, that build is a try-it. Copy the line that matches the install you want. Leave the blog's link text on the blog.

That is the whole job. This week it showed up as a package name, a Hermes channel, and a toolbox address. Do the package one first. The other two are the same read.

## Copy the line that matches the install

Monday's note walked Windows ML 2.9.42 Experimental. Three pages had three strings. The blog's link text was `windowsml9.42a0`. The release bullet wrote `windowsml[with-ort]==2.9.42a0`. The Learn Python tab wrote `pip install "windowsml==2.9.42a0"`.

I opened the [release](https://github.com/microsoft/WindowsML/releases/tag/v2.9.42-experimental) again tonight. The [API record](https://api.github.com/repos/microsoft/WindowsML/releases/tags/v2.9.42-experimental) still says `prerelease` true, `draft` false, and `published_at` `2026-11-20T17:10:56Z`. The get-started bullet still points at the attached `"windowsml[with-ort]==2.9.42a0"` spec. The base Python wheels are still `windowsml-2.9.42a0-py3-none-win_amd64.whl` and `windowsml-2.9.42a0-py3-none-win_arm64.whl`. Neither name is `windowsml9.42a0`.

The [Learn setup page](https://learn.microsoft.com/en-us/windows/ai/new-windows-ml/runtime/get-started) I fetched tonight, response `Date` `Mon, 30 Nov 2026 03:03:21 GMT`, still prints both pip lines. It still warns that the wheel might not be on pip yet. The Important note on that page says this API is experimental and not supported in production, and apps trying it should stay off the Microsoft Store.

So:

1. If the app is shipping, stop. Keep 2.9.42 off that path. [Monday's note](https://www.smfclearinghouse.com/blog/2026-11-23-read-experimental-then-copy-the-release-line) points the shipping path at the older get-started page.
2. If you are trying the experimental APIs, copy the row that matches the feature. The bare wheel is `pip install "windowsml==2.9.42a0"`. ONNX Runtime models use `pip install "windowsml[with-ort]==2.9.42a0"`. A GGUF path on that same page uses `pip install "windowsml-llama-core==2.9.42a0"`.
3. If the pip note is still true when you try it, install the attached `windowsml-2.9.42a0` wheel from the release. Match `win_amd64` or `win_arm64` to the PC.

## Then check the Hermes channel the same way

Docs move with the development tree. A normal update does not. The [updating guide](https://hermes-agent.nousresearch.com/docs/getting-started/updating) says a source checkout of the official repository tracks stable: the latest published `vX.Y.Z`, never a draft, prerelease, or canary. `hermes update --check` asks whether this checkout is newer than that release. It does not move anything.

```bash
hermes --version
hermes update --check
```

The [releases list](https://api.github.com/repos/NousResearch/hermes-agent/releases?per_page=12) I fetched tonight, response `Date` `Mon, 30 Nov 2026 03:02:43 GMT`, still has `v0.23.5` as the newest tag with `prerelease` false. `published_at` is `2026-11-28T03:20:13Z`. Two November 29 tags sit above it, both `prerelease` true: `canary.20261129T161541Z-v0.23.5` (published `2026-11-29T17:32:49Z`) and `canary.20261129T064533Z-v0.23.5` (published `2026-11-29T07:49:24Z`).

If the check says you are on that stable release, stop. Don't install a plugin because the live docs already describe a move that is only in a canary. [Sunday's note](https://www.smfclearinghouse.com/blog/2026-11-29-hermes-daily) walks that stop, including leaving the bot login alone.

Opt into main only when you meant to. One run, nothing saved:

```bash
hermes update --channel main
```

`hermes update --set-channel main` saves the choice. `hermes update --set-channel stable` pins the checkout back to the release commit, even when that commit is older. The guide calls that a rollback.

## Leave the version out of the address the agents keep

A shared toolbox has the same split. Test a later version on the address that names that version. Leave both agents on the address that follows the default.

[Friday's note](https://www.smfclearinghouse.com/blog/2026-11-27-test-the-version-address-then-leave-both-agents) prints the two paths. The consumer address has no `/versions/` segment. It always serves `default_version`. The test address inserts `/versions/<version>` before `/mcp`. After you promote, agents on the short address pick up the new default without a redeploy. If one of them still misses the tool, look for `/versions/` in the address it saved.

## Do this before the next paste

Open the release. Read `prerelease`. Copy the line that matches the install, not the words a blog used as a link. On Hermes, the two commands are that read. On a toolbox, the missing version segment is that read.

The notes this draws on were published from November 22 through November 29, 2026. The release pages and the Learn setup page linked above are the ones opened for the strings in this post.
