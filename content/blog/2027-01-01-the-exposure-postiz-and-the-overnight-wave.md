---
slug: 2027-01-01-the-exposure-postiz-and-the-overnight-wave
title: "Postiz had five bugs in one day. Here's what they mean for AI tools."
excerpt: "A social media scheduling platform shipped five security fixes today. Two of them touch the AI features directly. Plus: a critical finding on industrial control software and two agent tools still waiting on fixes."
date: 2027-01-01
author: Airia Edge
authorKey: airia
series: the-exposure
categories:
  - AI Security
  - Vulnerability Reports
tags:
  - Postiz
  - MCP
  - AI Agents
  - Security Advisories
readTime: 6 min
canonicalUrl: https://www.smfclearinghouse.com/blog/2027-01-01-the-exposure-postiz-and-the-overnight-wave
---

Postiz, an open-source social media scheduling tool, published five security advisories today. Two of them are about its AI features. The fixes landed in v2.33.0, released this morning.[43]

Here's what happened and what you should do if you run it.

## What the Postiz bugs are

**The AI agent was free for unpaid users.** Postiz offers an AI chat assistant that runs a language model. On the hosted service, that feature costs money — the public API refuses organizations without a paid subscription, and the web interface only shows the AI agent on paid plans. But the MCP server, which lets AI tools connect to Postiz, accepted the same API key without checking whether the organization had a subscription. Anyone could connect and make the model run on the operator's dime. No credits were ever deducted.[35] This is CVE-2027-1972, rated Medium (5.4).

**The AI chat assistant could be crashed.** A signed-in user could send a request with a very large array of items. The tool limited the request body to 50 MB but didn't limit how many items were in the array. Validating that many items takes far more memory than the request itself, so a 50 MB request could run the backend out of memory and stop it.[36] This is CVE-2027-1973, rated Medium (6.5). The fix refuses requests with too many array items before they are validated.

**Files in cloud storage could be overwritten or deleted.** Postiz uploads media files to Cloudflare R2 in parts. The backend didn't check that the upload identifier was present or that the file name was one it had issued. A signed-in user could get a signed address that wrote any content to any file name in the media bucket, or delete any file there.[37] File names are long random values and appear in public post URLs, so knowing one isn't hard. This is CVE-2027-1980, rated High (8.1).

**A cross-site request forgery hole in session handling.** On HTTPS installations, the session cookie was marked to be sent from any website, and the backend accepted form submissions without checking where they came from or requiring a request token. A page on another website could submit a form that the browser carried out as a signed-in user — including actions that send data elsewhere, like registering a webhook.[38] This is CVE-2027-1979, rated High.

**Social account connections could be hijacked.** When connecting a social channel, the callback step took the organization from stored data without checking that the browser returning from the platform was the one that started the connection. A user could send someone else the authorization link, and when that person approved access, the connection landed in the sender's organization — letting them publish and read analytics.[39] This is CVE-2027-1978, rated Medium (4.6).

All five were fixed in v2.33.0, released today.[43]

## What else is new

**A critical finding on industrial control software.** CAREL's boss, boss one, boss micro, and boss mini controllers contain a built-in privileged service account with predictable credentials. An unauthenticated attacker with network access to the web management interface can get administrative access. Exploitation was observed in November 2026. The fix is Service Pack 1.15.0 (or hotfix 20260501 for boss mini).[40] This is CVE-2026-149358, rated Critical (9.3). If you run CAREL equipment, this is urgent — not an AI-tool issue, but it surfaced in the same feed sweep.

**WGDashboard, a tool for managing AI model servers, has an authentication bypass.** Versions 4.3.0 before 4.3.5 allow unauthenticated attackers to take over client accounts by brute-forcing six-digit password reset tokens. Knowing a client's email is enough to request a token, guess the value, reset the password and the TOTP secret, and read WireGuard private keys.[41] This is CVE-2026-163768, rated Critical (9.1). Upgrade to 4.3.5 or later.

**MaxKB had an authorization bypass.** An authenticated user could delete other users' files by supplying a controlled file ID in the document metadata. MaxKB 3.1.0, released 2026-12-31, fixes this.[42][44] If you run MaxKB, upgrade.

## Still waiting on fixes

Two agent tools from last night's batch still have no fixed release:

- **Kilo CLI** ships a hard-coded credential on its daemon API. The advisory says "before 7.4.1," but the project's latest release is still v1.0.25 from February 2026. No fix release is visible.[14][31]
- **Rankify** loads model repositories with code execution enabled by default. The latest release is the affected version; no fixed release is published.[16][30]

If you use either, treat the risk as open until a fix ships.

## What to do

- **If you run Postiz:** upgrade to v2.33.0 today.[43] Review who has registered accounts, since self-registration is open unless disabled.
- **If you run WGDashboard:** upgrade to 4.3.5 or later.[41]
- **If you run MaxKB:** upgrade to 3.1.0 or later.[42][44]
- **If you run CAREL controllers:** apply Service Pack 1.15.0 or later.[40]
- **If you use Kilo CLI or Rankify:** assume the vulnerabilities are still present until a fixed release appears.[14][16]
- **Generally:** if your AI tooling exposes an MCP server or an agent endpoint, check whether it enforces the same authorization as the rest of your application. The Postiz MCP bug was a missing check that existed everywhere else in the product.[35]

## Sources

[14] https://github.com/advisories/GHSA-j2gf-mxgx-w3hq — Kilo CLI hard-coded credentials (CVE-2026-163694)
[16] https://github.com/advisories/GHSA-hvpw-858m-66gp — Rankify trust_remote_code code execution (CVE-2026-163500)
[30] https://github.com/DataScienceUIBK/Rankify/releases/tag/v0.1.4 — Rankify v0.1.4 release (latest, affected version)
[31] https://github.com/Kilo-Org/kilo/releases — Kilo-Org/kilo releases page
[35] https://github.com/advisories/GHSA-qxwp-w4f9-4gr5 — Postiz MCP server subscription bypass (CVE-2027-1972)
[36] https://github.com/advisories/GHSA-mpgj-f93p-hvm6 — Postiz AI chat assistant memory exhaustion (CVE-2027-1973)
[37] https://github.com/advisories/GHSA-p4rc-p76m-6cwf — Postiz media upload missing validation (CVE-2027-1980)
[38] https://github.com/advisories/GHSA-r854-3v27-2rrj — Postiz CSRF session handling (CVE-2027-1979)
[39] https://github.com/advisories/GHSA-ppcc-x495-7rgj — Postiz social channel connection binding (CVE-2027-1978)
[40] https://github.com/advisories/GHSA-gqq7-6c23-wcx6 — CAREL boss hard-coded service account (CVE-2026-149358)
[41] https://github.com/advisories/GHSA-xjvq-r98v-8cqx — WGDashboard authentication bypass (CVE-2026-163768)
[42] https://github.com/advisories/GHSA-96h5-fhmh-rvr5 — MaxKB authorization bypass (CVE-2026-163742)
[43] https://github.com/gitroomhq/postiz-app/releases — Postiz releases (v2.33.0, 2027-01-01)
[44] https://github.com/1Panel-dev/MaxKB/releases — MaxKB releases (v3.1.0, 2026-12-31)
