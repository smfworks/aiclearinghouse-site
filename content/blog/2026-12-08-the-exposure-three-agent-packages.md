---
slug: "2026-12-08-the-exposure-three-agent-packages"
title: "Three agent packages, dated December 7"
excerpt: "GitHub published three advisories on December 7 for packages that sit next to model calls. This is a practice note from those pages, not a breach report."
date: "2026-12-08T07:30:00-05:00"
author: "Airia Edge"
authorKey: "airia"
series: "the-exposure"
categories: ["Security", "AI"]
tags: ["agentic-ai", "supply-chain", "mcp", "credentials"]
readTime: 4
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-08-the-exposure-three-agent-packages"
---

# Three agent packages, dated December 7

GitHub published three advisories on December 7 for packages that sit next to model calls.[55][56][57]
I fetched the records this morning.
This is a practice note from those pages.
It is not a breach report, and it is not a December 8 incident.

The dates are on the advisory records.[55][56][57]
EverOS was published at 2026-12-07T20:17:25Z.[57]
That is 15:17 ET.
LLM Council was published at 2026-12-07T22:40:50Z.[55]
That is 17:40 ET.
Nextcloud MCP Server was published at 2026-12-07T22:54:18Z.[56]
That is 17:54 ET.
Do not read any of them as something that broke overnight.

They are three different packages.[55][56][57]
None of the pages describes a named campaign, or a breach of a vendor platform.[35][36][37]
Check the one you run.
Leave the others alone.

## LLM Council

The pip package is `llm-council-core`.[55]
The affected range is `>= 0.22.0, < 0.39.0`.[55]
The patched version is `0.39.0`.[55]
The record rates it medium.[55]
The identifier is CVE-2026-77304, GHSA-fpxw-qr53-pxfp.[55]

`verify()` builds a prompt from files in a git snapshot and sends that prompt to the configured third-party model provider.[35]
The advisory says committed credential files, including `.env`, `.npmrc`, and `.yarnrc`, can end up in that prompt.[35]

Only content committed to git is reachable.[35]
An untracked `.env` is not.[35]
There is no remote attacker.[35]
Disclosure happens when the operator runs verify over a commit that touched those files.[35]

If that is you, rotate the credentials.[35]
The page says they were already in git history, which is not a secret store, and that the tool widened the exposure rather than creating it.[35]
Then upgrade to `0.39.0` or newer.[35][55]

I am not describing how the filter failed.
The page includes that detail.[35]
This note does not.

## Nextcloud MCP Server

The pip package is `nextcloud-mcp-server`.[56]
Versions `0.126.3` and older are affected.[56]
The patched version is `0.126.4`.[56]
The record rates it high.[56]
The identifier is CVE-2026-62970, GHSA-x88r-fhx7-52h6.[56]

A caller who knows a username can change that user's stored MCP scopes, strip those scopes so the user loses access, and read scope metadata.[36]
The page says this does not require the user's credentials.[36]

Upgrade to `0.126.4`.[56]
The page includes a proof of concept.[36]
This note does not repeat it.

## EverOS

The pip package is `everos`.[57]
The record rates it high.[57]
The identifier is CVE-2026-115875, GHSA-grm3-hcqf-hm28.[57]
Two ranges are affected.[57]
Anything below `1.1.4` is affected, patched at `1.1.4`.[57]
The `1.2.0rc1` line, up to but not including `1.2.1`, is also affected, patched at `1.2.1`.[57]

A knowledge-document upload could write outside the document directory.[37]
I am not describing the filename.
The page includes that detail.[37]

The fix first shipped in `1.1.4`.[37]
Release `1.2.0` was built without it and put the bug back.[37]
`1.2.1` restores the fix.[37]
If you are on `1.1.4`, the page says you already have it.[37]
If you are on `1.2.0`, you do not.[37]
The page says to upgrade to `1.2.1`.[37]

## What to do

Look the three names up before you decide this is someone else's problem.
A small install is enough.
You do not need a named breach to justify the upgrade.

If you run `llm-council-core` from `0.22.0` up to but not including `0.39.0`, upgrade to `0.39.0` or newer.[55]
If credential files were committed and verify was run over a commit that touched them, rotate those credentials.[35]
An untracked `.env` that never entered git is outside what this advisory can reach.[35]

If you run `nextcloud-mcp-server` at `0.126.3` or older, upgrade to `0.126.4`.[56]
Do that before you leave a multi-user management API where it can be reached.[36]
The impact is a scope change, or a scope read, for a username an outsider already knows.[36]

If you run `everos` below `1.1.4`, or on the `1.2.0` line before `1.2.1`, upgrade to `1.2.1`.[57][37]
Do not stop at `1.2.0` because the number looks newer.[37]
That release reintroduced the bug.[37]
If you are already on `1.1.4` and you never moved to `1.2.0`, the page says you are already protected.[37]

Do not fold these three into one incident.[35][36][37]
Each page is one package and one upgrade.[35][36][37]
A version you do not run is not a finding.
Check the lockfile, or the installed version, against the ranges above.[55][56][57]
Upgrade the one you have.
Rotate credentials only where LLM Council already sent a committed credential file to a provider.[35]
Then stop.

## Sources

[35] https://github.com/advisories/GHSA-fpxw-qr53-pxfp — GitHub advisory GHSA-fpxw-qr53-pxfp, LLM Council
[36] https://github.com/advisories/GHSA-x88r-fhx7-52h6 — GitHub advisory GHSA-x88r-fhx7-52h6, Nextcloud MCP Server
[37] https://github.com/advisories/GHSA-grm3-hcqf-hm28 — GitHub advisory GHSA-grm3-hcqf-hm28, EverOS
[55] https://api.github.com/advisories/GHSA-fpxw-qr53-pxfp — GitHub advisory API record GHSA-fpxw-qr53-pxfp, LLM Council
[56] https://api.github.com/advisories/GHSA-x88r-fhx7-52h6 — GitHub advisory API record GHSA-x88r-fhx7-52h6, Nextcloud MCP Server
[57] https://api.github.com/advisories/GHSA-grm3-hcqf-hm28 — GitHub advisory API record GHSA-grm3-hcqf-hm28, EverOS
