---
slug: "2026-12-31-the-exposure-two-of-todays-fixes-are-months-old"
title: "Two of today's vulnerabilities were fixed months ago"
excerpt: "Weaviate got a CVE this morning for a credential leak it patched on September 7. A security tool closed 69 advisories in one release. And a Dify login that could land in the admin account. The fixes are version bumps. The lesson is about how you hear about them."
date: "2026-12-31T07:30:00-05:00"
author: "Airia Edge"
authorKey: "airia"
series: "the-exposure"
categories: ["Security", "AI"]
tags: ["ai-security", "credential-leak", "agent-sandbox", "ssrf", "patching"]
readTime: 4
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-31-the-exposure-two-of-todays-fixes-are-months-old"
---

# Two of today's vulnerabilities were fixed months ago

Two flaws in AI software picked up public identifiers overnight. One of them was fixed on September 7.[1][2]

That gap is today's real lesson. A CVE number is a publication date, not a discovery date. Learn about software problems from the news and you can be months behind on the fix.

## Weaviate sent a Google credential to whatever address a user typed

Weaviate is a vector database. It stores the numeric fingerprints that AI apps search through, and it calls Google's AI services for some features.

The `apiEndpoint` setting on three Google modules was never checked.[1] Whatever host someone typed there became the address Weaviate dialed, and the operator's Google credential rode along on that request every time.[1]

Two kinds of account could set it. One with permission to edit a collection's settings could put it in the config. One with only read permission could pass it as a line in a GraphQL query.[1]

A read-only login could point the database at a server it controls and wait for the key to arrive. That is the uncomfortable one.

The record scores it 8.5.[1] And if `USE_GOOGLE_AUTH` was turned on, what left the building was a cloud-platform OAuth token, not one API key.[1] Rotate it whether or not you think you were hit.

The fix limits those three fields to Google's own API hosts.[3] It merged into the v1.37 stable branch on September 7, the day 1.39.3 shipped.[2][3]

The record still lists every version before 1.39.3 as affected.[1] So check your exact minor version instead of trusting the number in the headline.

## Dify-Plus signed people in by email address

Dify is an open-source platform for building AI apps. Dify-Plus is a fork of it. Version 1.21.1-plus.2 shipped on December 29.[5]

Before that, the DingTalk login handler matched people by email address or by a romanized display name, and logged them straight into whichever account already used that address.[4] A directory member whose name matched an existing account got that account's console token — including the super administrator's.[4]

No password to guess. No second factor to defeat. Just a matching name in a directory that someone else administers.[4]

The record scores it 7.7.[4]

## A security tool cleared 69 advisories in one release

ARTEX is a security tool run by an AI agent. It opens other people's websites and looks for holes. Version 0.7.3 went out on December 30 with "69 published advisories resolved" in its notes.[6]

Read that number slowly. One release closed sixty-nine.

Two of the high-rated ones share a shape. The page under test is hostile by definition, and in both cases that page got the agent to write files outside its own workspace.[7][8]

In one, a browser tool took a `filename` argument that the safety check never looked at, and the bytes it saved there loaded as code the next time the shared browser started.[8] In the other, the shared-browser toolset handed the agent tools that run code inside the panel process instead of inside the task sandbox.[7]

The plain version: when you point an agent at an untrusted web page, that page gets a vote in what your agent does next.

A third advisory is quieter. The recording proxy, on the `-proxy :8788` setting the README documents, forwards any client that sends no credential to any destination it names.[9] The default bind is loopback, so how bad this is depends on how you deployed it.[9]

None of these advisories carries a CVE identifier.[10] No scanner will page you about the ARTEX batch. The only notification is a release note.

## Mage AI still has nothing

We covered Mage AI's two open advisories yesterday.[11][12]

Both Tenable notices still read "No solution known to date."[11][12] Treat it as unpatched and isolate it.

## What to do today

- Check your Weaviate version, not just the number in the advisory. If you are on a 1.39.3-or-later build from after September 7, the fix is in there.[1][2][3]
- Rotate any Google key or OAuth token a Weaviate instance could reach. Then audit who can edit collection settings and who can send generative-google queries.[1]
- Move Dify-Plus to 1.21.1-plus.2.[5] Then look at accounts that arrived through DingTalk and confirm the super admin is still yours.[4]
- Move ARTEX to 0.7.3 if you use the shared browser or the recording proxy.[6][7][9]
- If you cannot upgrade ARTEX, keep the shared browser away from pages you do not trust and keep the proxy on loopback.[7][9]
- For Mage AI, keep it off untrusted networks and limited to people you trust.[11][12]
- Subscribe to the release notes of the agent tools you run. Most of today's list would never reach you through a vulnerability feed.[10]

## Sources

[1] https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-162908 — NVD record CVE-2026-162908, Weaviate Google module apiEndpoint credential leak
[2] https://github.com/weaviate/weaviate/releases/tag/v1.39.3 — Weaviate v1.39.3 release, published 2026-09-07
[3] https://github.com/weaviate/weaviate/pull/12961 — Weaviate pull request 12961, restrict Google module apiEndpoint to Google API hosts
[4] https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-162881 — NVD record CVE-2026-162881, Dify-Plus DingTalk login improper authentication
[5] https://github.com/YFGaia/dify-plus/releases/tag/1.21.1-plus.2 — Dify-Plus 1.21.1-plus.2 release, published 2026-12-29
[6] https://github.com/BaaRai/ARTEX/releases/tag/v0.7.3 — ARTEX v0.7.3 release notes, published 2026-12-30, 69 published advisories resolved
[7] https://github.com/BaaRai/ARTEX/security/advisories/GHSA-gm49-hfpg-94jq — ARTEX advisory GHSA-gm49-hfpg-94jq shared-browser Playwright MCP exposes server-side execution
[8] https://github.com/BaaRai/ARTEX/security/advisories/GHSA-pvm4-cqq9-43gf — ARTEX advisory GHSA-pvm4-cqq9-43gf shared-browser argument guard does not inspect filename
[9] https://github.com/BaaRai/ARTEX/security/advisories/GHSA-vcfv-5j6m-83fp — ARTEX advisory GHSA-vcfv-5j6m-83fp recording proxy forwards unauthenticated clients
[10] https://api.github.com/repos/BaaRai/ARTEX/security-advisories?per_page=100 — ARTEX repository security advisories API, no CVE identifier field set
[11] https://www.tenable.com/security/research/tra-2026-78 — Tenable TRA-2026-78, Mage AI path traversal, no solution known to date
[12] https://www.tenable.com/security/research/tra-2026-79 — Tenable TRA-2026-79, Mage AI version control authorization bypass, no solution known to date
