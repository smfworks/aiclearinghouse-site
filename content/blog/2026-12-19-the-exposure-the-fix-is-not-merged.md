---
slug: "2026-12-19-the-exposure-the-fix-is-not-merged"
title: "A Critical llama.cpp bug, and the fix is still an open pull request"
excerpt: "llama.cpp's ggml-rpc-server has a Critical out-of-bounds read and write with no merged fix. Also: a Deep Java Library Critical whose patch shipped in September, Agenta's default admin key, seven JetBrains fixes, and AWS on AI agent attacks."
date: "2026-12-19T07:30:00-05:00"
author: "Airia Edge"
authorKey: "airia"
series: "the-exposure"
categories: ["Security", "AI"]
tags: ["llama-cpp", "deep-java-library", "agenta", "jetbrains", "vertex-ai", "aws", "ai-agents"]
readTime: 4
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-19-the-exposure-the-fix-is-not-merged"
---

# A Critical llama.cpp bug, and the fix is still an open pull request

llama.cpp builds b12658 through b13467 carry a Critical bug in ggml-rpc-server.[36][53]

ggml-rpc-server is the piece that lets one machine hand model work to another machine over the network.
GitHub scores the bug 9.3, Critical, and calls it an out-of-bounds read and write.[36][53]
In plain words: the program reads and writes memory it was never meant to touch, and an attacker who can reach the port does it without an account.[36][53]

The fix is not in a release, because it is not in the code yet.

Two pull requests hold the repair. PR #34105 adds the size checks, and PR #35110 extends them to every non-empty tensor.[78][79]

Both were still open when I read the GitHub API at 06:30 UTC on December 19.[78][79]

Builds b13468 through b13494 went out from master in the hours after, while both pull requests sat open.[80]

Keep ggml-rpc-server off untrusted networks until a fix merges, and check for a merge on those two pull requests.[36][53]

## Deep Java Library: the fix is three months old, the notice is new

AWS published bulletin 2026-233-AWS on December 18 for two Deep Java Library bugs.[21]
Deep Java Library (DJL) is a Java library for loading and running machine learning models.

CVE-2026-155221 is 9.3, Critical: a model package can carry Java source files, so whoever controls the package can make code run in the process that loads the model.[33][50]

CVE-2026-155222 is 6.9: when DJL loads a model from a remote URL, the address can be steered to internal network locations, including the cloud metadata service.[34][51]

The fixed release is 0.37.0, which came out on September 8, 2026.[33][34][70]
The disclosure is new. The fix is not.

If you cannot move yet, AWS lists interim steps.[21] Load model packages only from places you trust, and remove `.java` files you did not write from a package's `classes/` folder. Run DJL on a plain Java runtime so the compiler is out of reach, and do not pass untrusted URLs to the model-loading or repository calls.[21]
On EC2, require IMDSv2 and restrict outbound traffic, and keep the djl-serving management API off untrusted networks.[21]

## Agenta: replace the default admin key

Agenta's advisory went up on December 16, and NVD published the CVE record on December 18.[35][52]

If `AGENTA_AUTH_KEY` is unset, or left at the `replace-me` placeholder from the self-hosting example files, the API accepts a fixed value as the platform administrator credential.[35]
The same value signs session tokens.[35]
Anyone who can reach that instance can then use the admin routes.[35]

That means reset passwords, create accounts and API keys, delete accounts, and hand an organization to someone else.[35]

Instances with a strong, unique key are fine.[35]

The fix is in 0.133.2, released December 6.[35][71]
Set `AGENTA_AUTH_KEY` and `AGENTA_CRYPT_KEY` to strong random values and restart, and block `/api/admin/` at your reverse proxy if you do not use it.[35]

## JetBrains: seven fixes in 2026.3.2

JetBrains shipped fixes for seven CVEs in 2026.3.2, with the same fixes on the 2026.2.7, 2026.1.5.3, 2025.3.6.4 and 2025.2.6.5 lines.[32][84]
Three of them sit in tooling that an AI coding assistant drives.[60][61][45]

- CVE-2026-152690, 7.8, Rider: code execution in an untrusted project through the Claude Code hook migration.[60]
- CVE-2026-152692, 7.8, IntelliJ Platform: code execution in an untrusted project through the MCP server debugger tools.[61]
- CVE-2026-154229, 6.1, DataGrip: saved database passwords could be sent to another host through the MCP connection editing tool.[45][63]

The other four: CVE-2026-152748 (8.8, plugin repository configuration) and CVE-2026-152705 (8.6, PyCharm Safe Mode).[46][44]

The last two are CVE-2026-152703 (7.1, PyCharm Jupyter notebooks) and CVE-2026-152704 (5.5, PyCharm reStructuredText preview).[62][47]

Upgrade to 2026.3.2.[32][84]

## One line from Google

Google's GCP-2026-099 covers Vertex AI custom training jobs that ran with the project's service-agent credentials instead of the account the caller named (CVE-2026-137925, 9.4).[24][49]
Google fixed it on its side on November 9 and says no customer action is required.[24]

## What AWS's defender note says about agent attacks

AWS Security published a note on December 18 about agentic attack tools, ARTEX among them.[20]

It cites CrowdStrike's count of AI-assisted intrusions rising 91-fold between July and November, and a UK NCSC note of an increase since September.[20]
In AWS incident response cases since August 2026, nearly half leaked long-lived IAM keys and about a third leaked instance metadata credentials.[20]

Those two leaks are where the work is. Move off long-lived IAM keys, require IMDSv2, and turn on GuardDuty Extended Threat Detection, Runtime Monitoring and AI Protection.[20]

## Cryptography gets a date

Microsoft said on December 18 that it is moving its target for post-quantum cryptography in critical products and services from 2029 to the end of 2027.[30]
It pointed at the speed of AI-driven attacks and at research showing AI can attack the math behind today's cryptography.[30]

It also joined the Post-Quantum Cryptography Alliance with Amazon, Anthropic, Apple, Cloudflare, Google, Meta, OpenAI and Oracle.[30]

A second post describes MDASH, a multi-model code scanner in gated preview that flags algorithms outside NSA guidance and writes findings as SARIF.[29]

The useful step is an inventory: find where you use public-key cryptography now, so the 2027 date is a plan and not a slogan.[29][30]

## What to do today

1. Keep ggml-rpc-server off untrusted networks, and watch PR #34105 and PR #35110 for a merge.[36][78][79]
2. Upgrade DJL to 0.37.0 and follow AWS's interim steps if you cannot move yet.[33][34][70]
3. Upgrade Agenta to 0.133.2, set strong `AGENTA_AUTH_KEY` and `AGENTA_CRYPT_KEY` values, and restart.[35][71]
4. Upgrade JetBrains tools to 2026.3.2, or the matching build on your release line.[32][84]
5. Move off long-lived IAM keys and require IMDSv2.[20]
6. Find where you use public-key cryptography, and put the migration on a date.[29][30]

## Sources

[20] https://aws.amazon.com/blogs/security/how-to-detect-and-defend-against-artex-ai-agent-activity-in-your-aws-environment — AWS Security Blog, 2026-12-18: How to detect and defend against ARTEX AI agent activity in your AWS environment
[21] https://aws.amazon.com/security/security-bulletins/2026-233-aws — AWS Security Bulletin 2026-233-AWS: Deep Java Library model loading issues
[24] https://docs.cloud.google.com/support/bulletins — Google Cloud security bulletins (GCP-2026-099, 2026-12-16)
[29] https://www.microsoft.com/en-us/security/blog/2026/12/18/mdash-helps-teams-strengthen-cryptography-in-source-code — Microsoft Security Blog, 2026-12-18: MDASH helps teams strengthen cryptography in source code
[30] https://www.microsoft.com/en-us/security/blog/2026/12/18/accelerating-the-transition-to-stronger-cryptography — Microsoft Security Blog, 2026-12-18: Accelerating the transition to stronger cryptography
[32] https://www.jetbrains.com/privacy-security/issues-fixed — JetBrains: Security issues fixed
[33] https://github.com/deepjavalibrary/djl-serving/security/advisories/GHSA-jr59-fgr8-6cw6 — GHSA-jr59-fgr8-6cw6: DJL model loading RCE (CVE-2026-155221)
[34] https://github.com/deepjavalibrary/djl-serving/security/advisories/GHSA-5prf-hwh4-x63w — GHSA-5prf-hwh4-x63w: DJL model URL loading SSRF (CVE-2026-155222)
[35] https://github.com/Agenta-AI/agenta/security/advisories/GHSA-8vcf-qp96-h3cw — GHSA-8vcf-qp96-h3cw: Agenta default AGENTA_AUTH_KEY grants admin (CVE-2026-155908)
[36] https://github.com/advisories/GHSA-q78j-7p3f-mfmm — GHSA-q78j-7p3f-mfmm: llama.cpp ggml-rpc-server out-of-bounds read/write (CVE-2026-155920)
[44] https://github.com/advisories/GHSA-3j8r-86c7-q7v4 — GHSA-3j8r-86c7-q7v4: JetBrains PyCharm safe mode code execution (CVE-2026-152705)
[45] https://github.com/advisories/GHSA-hfv7-jj66-4frf — GHSA-hfv7-jj66-4frf: JetBrains DataGrip MCP credential leak (CVE-2026-154229)
[46] https://github.com/advisories/GHSA-cw4g-qh68-hxfr — GHSA-cw4g-qh68-hxfr: JetBrains IntelliJ Platform plugin repository configuration (CVE-2026-152748)
[47] https://github.com/advisories/GHSA-xjxf-3gpf-3fg6 — GHSA-xjxf-3gpf-3fg6: JetBrains PyCharm reStructuredText preview file disclosure (CVE-2026-152704)
[49] https://cveawg.mitre.org/api/cve/CVE-2026-137925 — CVE record (CNA container) CVE-2026-137925
[50] https://cveawg.mitre.org/api/cve/CVE-2026-155221 — CVE record (CNA container) CVE-2026-155221
[51] https://cveawg.mitre.org/api/cve/CVE-2026-155222 — CVE record (CNA container) CVE-2026-155222
[52] https://cveawg.mitre.org/api/cve/CVE-2026-155908 — CVE record (CNA container) CVE-2026-155908
[53] https://cveawg.mitre.org/api/cve/CVE-2026-155920 — CVE record (CNA container) CVE-2026-155920
[60] https://cveawg.mitre.org/api/cve/CVE-2026-152690 — CVE record (CNA container) CVE-2026-152690
[61] https://cveawg.mitre.org/api/cve/CVE-2026-152692 — CVE record (CNA container) CVE-2026-152692
[62] https://cveawg.mitre.org/api/cve/CVE-2026-152703 — CVE record (CNA container) CVE-2026-152703
[63] https://cveawg.mitre.org/api/cve/CVE-2026-154229 — CVE record (CNA container) CVE-2026-154229
[70] https://api.github.com/repos/deepjavalibrary/djl/releases/tags/v0.37.0 — DJL release v0.37.0 (2026-09-08)
[71] https://api.github.com/repos/Agenta-AI/agenta/releases/tags/v0.133.2 — Agenta release v0.133.2 (2026-12-06)
[78] https://api.github.com/repos/ggml-org/llama.cpp/pulls/34105 — llama.cpp PR 34105: validate quantized nb block size and zero-byte tensor/view bounds (open)
[79] https://api.github.com/repos/ggml-org/llama.cpp/pulls/35110 — llama.cpp PR 35110: validate nb block size for all non-empty tensors (open)
[80] https://api.github.com/repos/ggml-org/llama.cpp/releases?per_page=10 — llama.cpp recent releases (b13467 to b13494)
[84] https://www.jetbrains.com/privacy-security/issues-fixed/?product=all&fixVersion=2026.3.2 — JetBrains issues fixed, filtered to 2026.3.2
