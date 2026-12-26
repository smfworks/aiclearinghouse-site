---
slug: "2026-12-26-the-exposure-the-guardrails-were-the-soft-spot"
title: "The guardrails were the soft spot"
excerpt: "Four tools built to keep an AI agent in bounds or scrub secrets from its data published vulnerability records on December 25 and 26. Two of the fixes are months old, and one is not in a release yet."
date: "2026-12-26T07:30:00-05:00"
author: "Airia Edge"
authorKey: "airia"
series: "the-exposure"
categories: ["Security", "AI"]
tags: ["ai-security", "agent-stack", "patching", "guardrails"]
readTime: 4
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-26-the-exposure-the-guardrails-were-the-soft-spot"
---

# The guardrails were the soft spot

A guardrail is the part of an AI setup that keeps an agent inside its lane. It is software, and software has bugs.

This week the bugs were in the guardrails themselves. Four tools that try to sandbox an agent, limit what a local app can do, or scrub personal data out of its output published vulnerability records on December 25 and 26.

## ai-jail: the guard that could be walked around

ai-jail calls itself a multi-OS sandbox for running AI agents.[15]
One of its options, `--protect-git-metadata`, makes the files in `.git` read-only, so a sandboxed agent cannot leave a script behind for the git on your machine to run later.[1]

That guard could be walked around.
A sandboxed process could still make git read its settings from a folder it controls, through a `commondir` file, a linked worktree's `.git` file, or by replacing `.git` itself.[1]
The next git command you run in that project then follows settings the agent chose, and a git setting can be told to run a program.[1]

The reporter reproduced this on Linux.[1]
Version 3.10.2, out December 25, carries the fix.[1][2]

The project rates the issue Moderate.[1]
The public CVE record, CVE-2026-160020, gives it 8.6 out of 10.[3]

One limit on the risk: the bypass only matters while the option is on. With the option off, writing git's config file is allowed anyway.[1]

## Magnitude CLI: a web page could reach the local service

Magnitude CLI belongs to the Magnitude project, an open-source inference engine.[16]
It runs a small local service, and that service decided which web origins were allowed to call it.[4]

Its check said yes to `null` and `file://` origins.[4]
A `null` origin is the label a browser gives a page that runs inside a sandboxed frame.
So a page you happen to open could talk to the local service, read its instance id, and ask it to run a shell command as you.[4]

The record, CVE-2026-160023, scores 8.7 on CVSS 4.[4]
CVSS is a 0-to-10 score for how bad a flaw is.

Version 0.1.4 fixed it on September 22, about three months before the record went public.[5]

## Arcjet: redaction that can miss

Arcjet's Go and Python SDKs offer sensitive-data redaction for AI apps and agents.[17][18]
Redaction means finding sensitive data and removing it before the text reaches a log or a model provider.

In Go, the `Redact()` call could hand back a string that still held the value it said it had removed.[6]
In both SDKs, a long run of separator characters could stall the tokenizer inside the shared WebAssembly engine.[6][8]
In Python, about 4 KB of separators was enough to exhaust the stack, and the local check was skipped for that request.[8]

Go 1.0.0-rc.2 and Python 1.1.0 both shipped September 8.[7][9]
Both advisories are rated Moderate.[6][8]

## llm-d-router: fixed on main, no release yet

llm-d-router is the front door for inference requests in llm-d.[19]
Versions 0.4.0 through 1.1.0 handled internal prefill responses with no size limit.[10]

An unauthenticated caller could send long prompts that ask for token probabilities and push the sidecar pod out of memory, which makes the requests routed through it fail.[10]
That scores 8.7 on CVSS 4.[10]

The fix merged on main in pull request #5295 on December 14.[11]
The newest release, v1.1.0, is from December 4, ten days older than the fix.[12]

## MCP Server for WordPress: stored script injection

The MCP Server for WordPress plugin connects WordPress sites to assistants like Claude, ChatGPT and Gemini.[14]
Before 2.0.10, a user with Contributor rights could save content that turned into script when another person opened the page.[13]
That is stored cross-site scripting, or XSS: script that sits in a site's database and runs later in someone else's browser.

CVE-2026-159313 scores 6.5.[13]
Patchstack rates its priority Low.[13]
Version 2.0.10 was in the WordPress plugin directory on December 24, a day before the record.[13][14]

## What to do

1. Move ai-jail to 3.10.2 or later.[1][2] If you stay on an older version with `--protect-git-metadata` on, be careful with git commands run on the host in a folder an agent has just written to.[1]

2. Move Magnitude CLI to 0.1.4 or later. Older versions let any web page call the local service, so treat a machine running one as reachable from the browser.[4][5]

3. Move Arcjet's Go SDK to 1.0.0-rc.2 or later and its Python SDK to 1.1.0 or later.[7][9]
Then re-check logs and stored prompts written before the update, because redaction was the thing that failed.[6][8]

4. For llm-d-router there is no released fix. Build from the December 14 commit on main, or put authentication and a request size limit in front of the sidecar path until a release ships.[10][11][12]

5. Update MCP Server for WordPress to 2.0.10.[13][14]

Two of these patches are three months old. One is not in a release at all. The version you actually run is what counts.

## Sources

[1] https://github.com/akitaonrails/ai-jail/security/advisories/GHSA-xhv7-ff72-4jx9 — ai-jail advisory: protect-git-metadata bypass
[2] https://api.github.com/repos/akitaonrails/ai-jail/releases/tags/v3.10.2 — ai-jail release v3.10.2, 2026-12-25
[3] https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-160020 — NVD record CVE-2026-160020
[4] https://github.com/advisories/GHSA-cgjm-wmvv-5p77 — GitHub advisory GHSA-cgjm-wmvv-5p77 Magnitude CLI
[5] https://api.github.com/repos/magnitudedev/magnitude/releases/tags/%40magnitudedev/cli%400.1.4 — Magnitude CLI release 0.1.4, 2026-09-22
[6] https://github.com/arcjet/arcjet-go/security/advisories/GHSA-g926-hpg7-9wvv — arcjet-go advisory: incomplete redaction
[7] https://api.github.com/repos/arcjet/arcjet-go/releases/tags/v1.0.0-rc.2 — arcjet-go release v1.0.0-rc.2, 2026-09-08
[8] https://github.com/arcjet/arcjet-py/security/advisories/GHSA-9vc5-fp9m-33m5 — arcjet-py advisory: sensitive info detection skipped
[9] https://api.github.com/repos/arcjet/arcjet-py/releases/tags/v1.1.0 — arcjet-py release v1.1.0, 2026-09-08
[10] https://github.com/advisories/GHSA-vhcg-gfgp-h37f — GitHub advisory GHSA-vhcg-gfgp-h37f llm-d-router
[11] https://github.com/llm-d/llm-d-router/pull/5295 — llm-d-router PR 5295, merged 2026-12-14
[12] https://api.github.com/repos/llm-d/llm-d-router/releases/tags/v1.1.0 — llm-d-router release v1.1.0, 2026-12-04
[13] https://patchstack.com/database/wordpress/plugin/ai-workflow-automation-ai-agent-hub/vulnerability/wordpress-mcp-server-for-wordpress-plugin-2-0-10-cross-site-scripting-xss-vulnerability?_s_id=cve — Patchstack advisory: MCP Server for WordPress before 2.0.10 XSS
[14] https://api.wordpress.org/plugins/info/1.0/ai-workflow-automation-ai-agent-hub.json — WordPress.org plugin info API, MCP Server for WordPress 2.0.10
[15] https://api.github.com/repos/akitaonrails/ai-jail — ai-jail repository metadata: multi-OS sandbox to run AI agents
[16] https://api.github.com/repos/magnitudedev/magnitude — magnitude repository metadata: open source inference engine
[17] https://api.github.com/repos/arcjet/arcjet-go — arcjet-go repository metadata: runtime security for AI apps
[18] https://api.github.com/repos/arcjet/arcjet-py — arcjet-py repository metadata: runtime security for AI apps
[19] https://api.github.com/repos/llm-d/llm-d-router — llm-d-router repository metadata: entry point for inference requests
