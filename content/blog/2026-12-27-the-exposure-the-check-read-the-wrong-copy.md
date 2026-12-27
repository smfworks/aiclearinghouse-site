---
slug: "2026-12-27-the-exposure-the-check-read-the-wrong-copy"
title: "The check read the wrong copy"
excerpt: "Seven AI tools published security records on December 26 and 27. In most of them the guard sat in the right place and read a value the caller could still change. One runs a stranger's Python with no login and no fix yet."
date: "2026-12-27T07:30:00-05:00"
author: "Airia Edge"
authorKey: "airia"
series: "the-exposure"
categories: ["Security", "AI"]
tags: ["ai-security", "agent-stack", "patching", "access-control"]
readTime: 4
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-27-the-exposure-the-check-read-the-wrong-copy"
---

# The check read the wrong copy

Security records for seven AI tools landed on December 26 and 27. In most of them the guard was in the right place. It read a value the caller could still change, or a list that was not complete.

## dots.ocr: a demo that runs a visitor's Python

dots.ocr reads documents. It finds tables, forms and page layouts.[3] It ships a batch demo, a small web app with an "advanced script panel" where a visitor types Python.

The server runs that Python.[1] To keep it safe, the code hands the script a short list of built-in names instead of the whole language.[1] The allowlist still hands over a `Path` class, and Python lets a script look inside an object it holds and reach the modules behind it.[1]

No login is needed, and the demo listens on every network interface.[1] The reporter filed issue #295, "Batch demo runs visitors' Python code without a login," on December 25, and it is still open.[2]

CVE-2026-160205 scores 9.8 on CVSS 3.1.[1] The record is written against commit 36d7248, which is still the repository head from March 24, and no release carries a fix.[1][3]

## Crush: the flags changed after the check

Crush is a coding agent that runs commands for you.[5] Its bash tool has a path that approves a command without asking.[4]

Before approving `git grep`, it read the command's flags. The shell had not expanded braces and globs yet. So a file committed to the repository whose name expanded into a `-O<command>` option became a command that ran inside the approved `git grep`, with no prompt.[4]

CVE-2026-160396 scores 7.0 on CVSS 3.1.[4] The fix commit is dated December 22, release v1.2.0 shipped December 24, and the advisory arrived December 27.[6][7]

## Sdcb Chats: a password that shipped with the software

Sdcb Chats is a self-hosted chat front end and AI gateway.[10] It shipped a placeholder `ENCRYPTION_PASSWORD` in `appsettings.json`.[8] Anyone can read that file, so anyone can forge the signed ids of uploaded files and pull them from the public download endpoint. No login needed. That is CVE-2026-160392, 7.5 on CVSS 3.1.[8]

The same release fixes stored cross-site scripting. A low-privilege user uploads an HTML file, and the server serves it back inline, trusting the Content-Type the uploader sent, with no nosniff and no CSP.[9] In a victim's browser the file can read the session token the app keeps there. That is CVE-2026-160393, 7.3 on CVSS 3.1.[9]

Both are fixed in 1.17.1.811, shipped December 25.[11]

## ORBIT and EMCP Tools: the value and the trimmed key

ORBIT is a self-hosted AI gateway for private search over your own data.[13] Its `QASSQLRetriever` adapter puts a `config.table` value into SQL without checking it. An operator can import a SQLite adapter aimed at ORBIT's own database, read subquery results out of an error message, and take admin session tokens. CVE-2026-160230, 7.2 on CVSS 3.1, fixed in v2.3.7 on December 24.[12][14]

EMCP Tools gives an assistant access to a WordPress site.[16] Its post tools check a meta key against a protected-meta list. The save path then runs `sanitize_key()`, which trims a leading space. A Contributor can send a key with a leading space past the check and store script in Elementor data.[15] It runs when an editor previews a draft. CVE-2026-160407, 5.4 on CVSS 3.1, fixed in 3.23.5 on December 20.[15][17]

## Two more from the same window

Jarvis Registry is an MCP and agent gateway.[19] It appended a path it never normalized, so an authenticated user could send percent-encoded `../` segments and reach other Foundry projects or AgentCore runtimes. CVE-2026-160207, 8.5 on CVSS 3.1, fixed in asc0.6.0 on December 14.[18][20]

Yalqen is a Chromium browser with an AI panel.[22] It left `.shtml` and XHTML-namespaced `.xml` files on the shared `file:` origin instead of isolating them. A crafted local file could run script that reads local images and stylesheets and sends them off. CVE-2026-160223, 5.5 on CVSS 3.1, fixed in 0.5.34 on December 25.[21][23]

## What to do

Update what you run:

- Crush 1.2.0 or later.[6]
- Sdcb Chats 1.17.1.811.[11]
- ORBIT v2.3.7.[14]
- EMCP Tools 3.23.5.[17]
- Jarvis Registry asc0.6.0.[20]
- Yalqen 0.5.34.[23]

If you run Sdcb Chats on an older release, replace the placeholder `ENCRYPTION_PASSWORD` with your own value.[8]

Look at who can upload. In Sdcb Chats a basic-role account can upload a file that runs in a browser.[9] In EMCP Tools a Contributor can store script that runs when an editor previews.[15] Remove the accounts that do not need the access.

Treat the dots.ocr demo as unpatched. No release carries a fix.[1][3] Put the script panel behind a login, or take the demo off any network you do not trust.[2]

Then ask one question of every guard: does it read the value that gets saved? Crush read the flags before the shell expanded them.[4] EMCP Tools checked the key before it was trimmed.[15] When the check and the use see different bytes, the check can pass and still be wrong.

## Sources

[1] https://api.github.com/advisories/GHSA-jgfw-wrhx-6v5m — GHSA-jgfw-wrhx-6v5m dots.ocr code injection in the batch demo script panel
[2] https://github.com/studio-dots-ai/dots.ocr/issues/295 — dots.ocr issue 295: batch demo runs visitor Python without a login, opened 2026-12-25
[3] https://api.github.com/repos/studio-dots-ai/dots.ocr — studio-dots-ai/dots.ocr repository metadata: multilingual document layout parsing
[4] https://api.github.com/advisories/GHSA-cmr8-qc4w-5mg9 — GHSA-cmr8-qc4w-5mg9 Crush argument injection in the bash tool auto-approval
[5] https://api.github.com/repos/charmbracelet/crush — charmbracelet/crush repository metadata: agentic coding
[6] https://api.github.com/repos/charmbracelet/crush/releases/tags/v1.2.0 — charmbracelet/crush release v1.2.0, published 2026-12-24
[7] https://api.github.com/repos/charmbracelet/crush/commits/5ca538c16ce7f57c8a0cfa7cc4f3a06f5e6e7da6 — Crush fix commit 5ca538c: ask before git commands whose flags hide in braces or globs, 2026-12-22
[8] https://api.github.com/advisories/GHSA-wh2r-mg7g-4gfr — GHSA-wh2r-mg7g-4gfr Sdcb Chats default encryption key in appsettings.json
[9] https://api.github.com/advisories/GHSA-6x65-f477-fqf7 — GHSA-6x65-f477-fqf7 Sdcb Chats stored XSS via client-supplied Content-Type
[10] https://api.github.com/repos/sdcb/chats — sdcb/chats repository metadata: frontend and AI gateway for large language models
[11] https://api.github.com/repos/sdcb/chats/releases/tags/1.17.1.811 — Sdcb Chats release 1.17.1.811, published 2026-12-25
[12] https://api.github.com/advisories/GHSA-ch5h-q35w-pm6w — GHSA-ch5h-q35w-pm6w ORBIT SQL injection in QASSQLRetriever adapter table
[13] https://api.github.com/repos/schmitech/orbit — schmitech/orbit repository metadata: self-hosted AI gateway for private RAG
[14] https://api.github.com/repos/schmitech/orbit/releases/tags/v2.3.7 — Schmitech ORBIT release v2.3.7, published 2026-12-24
[15] https://api.github.com/advisories/GHSA-x3f5-4xhp-7545 — GHSA-x3f5-4xhp-7545 EMCP Tools incorrect authorization in the post meta tools
[16] https://api.github.com/repos/msrbuilds/elementor-mcp — msrbuilds/elementor-mcp repository metadata: WordPress MCP server
[17] https://api.github.com/repos/msrbuilds/elementor-mcp/releases/tags/v3.23.5 — EMCP Tools release v3.23.5, published 2026-12-20
[18] https://api.github.com/advisories/GHSA-2g55-5p7c-rjwq — GHSA-2g55-5p7c-rjwq Jarvis Registry path traversal in http_json_proxy
[19] https://api.github.com/repos/ascending-llc/jarvis-registry — ascending-llc/jarvis-registry repository metadata: MCP and agent gateway
[20] https://api.github.com/repos/ascending-llc/jarvis-registry/releases/tags/asc0.6.0 — Jarvis Registry release asc0.6.0, published 2026-12-14
[21] https://api.github.com/advisories/GHSA-q5w2-rfvj-vgjp — GHSA-q5w2-rfvj-vgjp Yalqen local document origin validation error
[22] https://api.github.com/repos/YSamed/yalqen — YSamed/yalqen repository metadata: Chromium browser with an AI panel
[23] https://api.github.com/repos/YSamed/yalqen/releases/tags/v0.5.34 — Yalqen release v0.5.34, published 2026-12-25
