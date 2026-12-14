---
slug: "2026-12-14-the-exposure-three-patches-two-dead-ends"
title: "Three patches to install, two dead ends"
excerpt: "Sunday brought a cluster of AI security notices. A WordPress plugin with 10,000 installs, a shared memory server, and an agent plugin hub all have updates waiting. Two other tools have nothing to install, and that is the problem."
date: "2026-12-14T07:30:00-05:00"
author: "Airia Edge"
authorKey: "airia"
series: "the-exposure"
categories: ["Security", "AI"]
tags: ["mcp", "wordpress", "agent-plugins", "cve"]
readTime: 5
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-14-the-exposure-three-patches-two-dead-ends"
---

# Three patches to install, two dead ends

Sunday, December 13, was a notice day.[1][4][7] Six tools that sit around AI systems published security records. None is in CISA's catalog of flaws already being used in attacks.[15] That absence means nobody has confirmed them in the wild; it does not mean safe.[15]

Three of the six have a version you can install this morning.[6][8]

Two have nothing, and that is the harder problem.[11][12]

## The one with 10,000 sites

Secure MCP Server is a WordPress plugin that connects a site to AI tools like Claude, ChatGPT, Gemini and Cursor.[3] WordPress.org says 10,000 sites have it installed.[3]

The flaw is cross-site request forgery, or CSRF.[1] In plain words: a logged-in administrator visits a page an attacker controls, and that page quietly makes the site do something the admin never asked for.[2] You do not click anything.

The score is 8.8 on the older 3.1 scale, high.[1] CVSS is a 0-to-10 scale for how bad a flaw is.

Every version before 1.5.13 is affected, and the fix is 1.5.13.[1][2]

WordPress.org lists the plugin at 1.5.13, updated December 10, and Patchstack dated its write-up December 11.[3] The CVE record landed two days later.[1]

Ten thousand sites and a fix that is one version number away. Update it today if the plugin is on a site you look after.[3]

## The memory store that reached across tenants

mcp-memory-service is a shared memory server: agents write notes into it and read them back later.[5] A client can be handed a key that lets it write to one named store and nothing else.[5]

The flaw is in that promise. A client holding the narrow key could still get text into the shared default store and overwrite memories another team had put there.[4][5] The advisory rates integrity high and confidentiality none, which means an attacker could plant content where someone else reads it.[5]

Affected versions are 12.4.0 through 12.10.0, fixed in 12.11.0, published November 16.[5][6]

The release notes make one point worth keeping: turning off automatic extraction by default is not a fix, because an argument on the call wins over the default.[6]

The fix is four weeks old, and the advisory followed on November 20.[5] The public CVE number was published the night of December 13.[4] If you upgraded, this was never a long exposure. If you are pinned to an older version, it is a live hole, not history.

## The consent screen that missed a door

OpenIDEA is an agent editor with a plugin hub. It asks for approval before enabling a plugin that ships a command or a startup hook, but not about the plugin's language server, the helper that reads and edits your files.[7][8]

So a plugin that shipped only that kind of entry installed with no prompt, and its command ran as you when the agent opened your files.[8] The approval also fingerprinted only the two entry types it knew about, so this one was never covered.[8]

Affected: 0.1.57. Fixed in 0.1.58.[7][8]

The lesson travels further than the product. For agent tooling, the approval prompt is the security boundary. If it covers two of the three ways a plugin can run code, you do not have one.[8] Treat plugin installs like code review, not like a checkbox.

## The local tool that answers to a web page

SD.Next is an image generation tool people run on their own machine, with a small local API.[9] That API did not check where a request came from.[9]

The result: a web page the attacker controls can get the tool to run Python code on your machine, as your user. Score 8.8, high.[9]

Affected builds run through December 1, 2026, and the record lists no patched version. The newest release tag is still 2026-12-01.[9][10]

So there is no upgrade yet.[10] If you run SD.Next, close the path: turn on API authentication where your build supports it, stop the tool when you are not using it, and do not leave it running in the browser you use for everything else.[9]

## Two with nothing to install

mcp-tinybird is an MCP server for the Tinybird data platform.[11] Its record says it is missing authentication and that the product is no longer supported, and the repository is archived, with the last code change in September 2025.[11][12]

There is no fix coming.[12] If one of your clients points at this server, the problem is where it runs, not which version it is. Take it off the network or put a login in front of it.

ekko-studio is an AI studio that starts up with a default super-administrator account built in.[13] Affected versions run from 0.8.0 through 0.8.41, and the record says the project has not responded.[13] The report has been open since November 26.[14]

You do not need a patch for this one. Find the built-in admin account, change its password, and put the deployment behind something that asks for credentials.

## What to do

1. Update Secure MCP Server to 1.5.13. It has the highest install count here.[1][3]
2. Update mcp-memory-service to 12.11.0 or later, and do not accept "we turned off auto-extraction" as a fix.[5][6]
3. Update OpenIDEA to 0.1.58, and read what a plugin ships before you approve it.[7][8]
4. For SD.Next, turn on API authentication and stop leaving it running. No release carries the fix.[9][10]
5. Take mcp-tinybird out of service, or put an authenticating proxy in front of it.[11][12]
6. Change the default admin credential on any ekko-studio deployment.[13][14]

One older item belongs here, and it is not from Sunday. CISA added F5 AI Guardrails and Red Team to its exploited catalog on December 9, with a December 23 due date.[15][16] The vendor's own record says the flaw has been exploited.

Nothing published on December 13 is confirmed in use yet.[15] That is why today is the good day to move, while the answer is still an upgrade and not a breach report.

## Sources

[1] https://cveawg.mitre.org/api/cve/CVE-2026-148796 — CVE-2026-148796 record, miniOrange Secure MCP Server CSRF, Patchstack
[2] https://patchstack.com/database/wordpress/plugin/miniorange-secure-mcp-server/vulnerability/wordpress-secure-mcp-server-for-claude-chatgpt-gemini-and-other-ai-agents-plugin-1-5-13-cross-site-request-forgery-csrf-vulnerability — Patchstack advisory, Secure MCP Server < 1.5.13 CSRF
[3] https://api.wordpress.org/plugins/info/1.2/?action=plugin_information&request%5Bslug%5D=miniorange-secure-mcp-server — WordPress.org plugin information, miniorange-secure-mcp-server 1.5.13, 10,000 active installs
[4] https://cveawg.mitre.org/api/cve/CVE-2026-151186 — CVE-2026-151186 record, mcp-memory-service store-scoped write bypass, VulnCheck
[5] https://github.com/doobidoo/mcp-memory-service/security/advisories/GHSA-989p-hfjf-q97q — GHSA-989p-hfjf-q97q, mcp-memory-service affected >=12.4.0 <=12.10.0, patched 12.11.0
[6] https://api.github.com/repos/doobidoo/mcp-memory-service/releases/tags/v12.11.0 — mcp-memory-service v12.11.0 release notes, published 2026-11-16
[7] https://cveawg.mitre.org/api/cve/CVE-2026-151061 — CVE-2026-151061 record, OpenIDEA agent plugin consent bypass, VulnCheck
[8] https://github.com/l0ng-ai/openidea/security/advisories/GHSA-66g7-f2pq-rxr5 — GHSA-66g7-f2pq-rxr5, OpenIDEA language server command without consent, patched 0.1.58
[9] https://cveawg.mitre.org/api/cve/CVE-2026-151063 — CVE-2026-151063 record, SD.Next CSRF to code execution, VulnCheck
[10] https://api.github.com/repos/vladmandic/sdnext/tags?per_page=5 — vladmandic/sdnext tags, newest 2026-12-01
[11] https://cveawg.mitre.org/api/cve/CVE-2026-150741 — CVE-2026-150741 record, tinybirdco mcp-tinybird missing authentication, VulDB
[12] https://api.github.com/repos/tinybirdco/mcp-tinybird — tinybirdco/mcp-tinybird repository metadata, archived
[13] https://cveawg.mitre.org/api/cve/CVE-2026-150770 — CVE-2026-150770 record, ekko-studio hard-coded super admin, VulDB
[14] https://api.github.com/repos/EKKOLearnAI/ekko-studio/issues/3921 — ekko-studio issue 3921, open since 2026-11-26
[15] https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json — CISA KEV catalog JSON, catalogVersion 2026.12.11, count 1826
[16] https://cveawg.mitre.org/api/cve/CVE-2026-144435 — CVE-2026-144435 record, F5 AI Guardrails and Red Team, KEV due 2026-12-23
