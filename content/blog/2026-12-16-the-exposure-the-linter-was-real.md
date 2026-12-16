---
slug: "2026-12-16-the-exposure-the-linter-was-real"
title: "The linter was real. So was the malware."
excerpt: "Sixteen Solidity extensions on Open VSX shipped a working linter while malware ran beside it. Also: an Okta MCP prompt injection, nine AWS Loom fixes, and two critical mcp-atlassian bugs."
date: "2026-12-16T07:30:00-05:00"
author: "Airia Edge"
authorKey: "airia"
series: "the-exposure"
categories: ["Security", "AI"]
tags: ["open-vsx", "supply-chain", "mcp", "ai-agents", "okta", "aws-loom"]
readTime: 4
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-16-the-exposure-the-linter-was-real"
---

# The linter was real. So was the malware.

On December 15, Unit 42 published a report on 16 Open VSX extensions posing as popular Solidity tooling for Ethereum developers.[18]
Each shipped a working linter — a tool that checks code for mistakes — so it looked legitimate while the malware ran alongside.[18]
The names were typosquats, close enough to catch a quick install.[18]

The commands came from Ethereum transactions sent from a smart wallet the attackers controlled, not from a domain or IP address an organization could block.[18]
The extensions persisted on macOS, Linux and Windows, hid payloads in images, and ran a Trojan from memory.[18]

Unit 42 says the extensions were already gone from Open VSX when its investigation started in April 2026, and had more than 200,000 installs before removal, which the team thinks bots inflated.[18]
In its words, a high install count is "not a reliable indicator of a safe product."[18]
Compare developer machines against Unit 42's indicators and remove any match; the list is in the report.[18]

## Okta's MCP server: log fields are untrusted input

Okta published an advisory on December 15 for its open-source MCP server, `okta-mcp-server`, rated 5.9.[31]
Text in Okta System Log fields, such as the User-Agent header, reaches a connected model without content boundaries.[31]
When an admin queries those logs through the MCP client, the model can read the text as instructions and act inside the server's OAuth scopes.[31]
Before 1.1.9, state-changing tools using the default confirmation mechanism could run without explicit confirmation when the client did not support protocol-level elicitation.[31]
Okta released 1.1.9 on December 15.[31]

## AWS Loom: nine fixes, plus cleanup

AWS published an Important bulletin on December 15 for Loom for AWS covering nine CVEs; version 1.10.3 or later resolves all nine.[28]
The top scores cross resource-group boundaries: CVE-2026-150480 (8.5) lets an actor bind another group's tool servers, agents, memory stores and code-interpreter roles, and CVE-2026-150479 (8.2) covers proxy addresses that could send the LiteLLM admin key to a chosen host.[28]
CVE-2026-150484 (7.6) is a WebSocket that skipped authentication checks, and CVE-2026-150481 (6.0) is an approval bypass for Google ADK agents.[28]
The bulletin also lists cleanup: if you ran before 1.10.3 with more than one resource group, treat old conversations, logs and traces as possibly visible to other groups, rotate secrets that appeared there, rotate the LiteLLM admin key, and check CloudTrail for `DeleteSecret` events.[28]
The latest release is v1.10.6, dated December 2.[29]

## The rest of the day's fixes

**mcp-atlassian** collected 36 CVE records on December 15, two of them critical.[1]
CVE-2026-152979 (10.0) skips the user-token check on SSE transport routes, so with `ALLOW_GLOBAL_CRED_FALLBACK` on, a caller without a token reaches tools like `jira_search` with the operator's credentials; fixed in 0.23.1, and the workaround is not to use `--transport sse`.[19][21]
CVE-2026-152952 (9.3) is a path-injection and SSRF flaw in a Confluence attachment download, fixed in 0.24.1.[20][22]
The disclosures are new; the fixes shipped in August and November, and v0.24.10 is the latest release.[26]

**Eclipse Theia** 1.65.0 through before 1.78.0 lets a repository turn workspace trust off, or mark itself trusted, through workspace settings files, so tasks, debugging, plugins and MCP autostart run without trust; fixed in 1.78.0.[56]

**GPTranslate** had an unauthenticated stored cross-site scripting flaw, CVE-2026-142484, rated 7.2 in versions through 2.35; 2.36, updated December 5, fixes it, so the disclosure is new and the fix shipped December 5.[37][38][39]

**ORBIT** has three records from December 15.[1]
CVE-2026-152634 (9.3) bypasses authentication on `/mcp` when `auth.require_authenticated_user` is false, the default; fixed in 2.23.1.[32][35]
CVE-2026-152636 (8.6) lets the operator role, which keeps `config.manage` and `adapters.manage`, reach command execution through a registered stdio MCP server; fixed in 2.23.2.[33][36]
CVE-2026-152635 (6.9) is a voice WebSocket with no authentication check, also fixed in 2.23.2.[1]

**Network-AI** had two advisories: GHSA-3jf7-33vc-hgf4 (8.6), a signature check that fails open, and GHSA-m4jg-6w3q-gm86, an ApprovalInbox endpoint readable without authentication; both fixed in 5.13.4, a tag dated July 5.[41][42]
The latest release is v8.0.1 from December 14.[44]

**context-mode** 2.0.0, released November 4, fixed an untrusted search path and a command deny rule that quoting or variable expansion could steer around; disclosure is new, the fix shipped November 4.[45][46][47]

**LiteLLM** has CVE-2026-149240, an authenticated user reading other tenants' information, rated 5.3 and fixed in v1.108.0.[57][58]

## What to do

1. Check developer machines against Unit 42's indicator list and remove any match; don't treat install counts as a safety signal.[18]

2. Patch the AI tools you run:
   - Okta MCP server to 1.1.9, with minimal Okta scopes.[31]
   - mcp-atlassian to 0.24.10, and keep the SSE transport off untrusted networks.[19][26]
   - ORBIT to 2.23.2, and set `auth.require_authenticated_user` to true.[32][33]
   - context-mode to 2.0.0.[47]
   - LiteLLM to v1.108.0 or later.[57][58]
   - Network-AI to 5.13.4 or later.[41][42]

3. Update Loom for AWS to 1.10.6, then do the cleanup: treat earlier multi-group conversations, logs and traces as exposed, rotate the LiteLLM admin key and any credentials that appeared there, and check CloudTrail for `DeleteSecret` events.[28][29]

4. Update Eclipse Theia to 1.78.0 and GPTranslate to 2.36; until then, do not open repositories you do not trust in a Theia editor.[56][39]

5. Treat log fields as untrusted input, keep MCP server scopes minimal, and make sure state-changing tools get explicit confirmation; review who holds the operator role and keep `/mcp` endpoints off untrusted networks.[31][35][36]

Nothing here is a reason to panic. It is a reason to patch the tools that read and act for you.

## Sources

[1] https://services.nvd.nist.gov/rest/json/cves/2.0?pubStartDate=2026-12-14T13:00:00.000-05:00&pubEndDate=2026-12-16T01:00:00.000-05:00&resultsPerPage=2000 — NVD CVE API window 2026-12-14 13:00 ET to 2026-12-16 01:00 ET (1,683 records)
[18] https://unit42.paloaltonetworks.com/open-vsx-solidity-malware-ethereum — Unit 42, 2026-12-15: Blockchain-Powered Malware: How 16 Open VSX Extensions Turned Ethereum into C2
[19] https://cveawg.mitre.org/api/cve/CVE-2026-152979 — CVE-2026-152979 record (mcp-atlassian SSE authentication bypass)
[20] https://cveawg.mitre.org/api/cve/CVE-2026-152952 — CVE-2026-152952 record (mcp-atlassian Confluence attachment path injection and SSRF)
[21] https://github.com/sooperset/mcp-atlassian/security/advisories/GHSA-5j8j-256g-vvp5 — mcp-atlassian advisory GHSA-5j8j-256g-vvp5 (SSE authentication bypass)
[22] https://github.com/sooperset/mcp-atlassian/security/advisories/GHSA-cf68-pxw7-c8fr — mcp-atlassian advisory GHSA-cf68-pxw7-c8fr (Confluence download attachment SSRF)
[26] https://api.github.com/repos/sooperset/mcp-atlassian/releases?per_page=30 — GitHub API: sooperset/mcp-atlassian releases
[28] https://aws.amazon.com/security/security-bulletins/2026-218-aws — AWS Security Bulletin 2026-218-AWS: AWS Loom for AWS security issues (published 2026-12-15)
[29] https://api.github.com/repos/awslabs/loom/releases?per_page=15 — GitHub API: awslabs/loom releases
[31] https://trust.okta.com/security-advisories/indirect-prompt-injection-via-system-log-fields-in-okta-open-source-mcp-server-cve-2026-135413 — Okta security advisory: Indirect Prompt Injection via System Log Fields in Okta Open Source MCP Server (CVE-2026-135413)
[32] https://github.com/schmitech/orbit/security/advisories/GHSA-4jqg-h6hg-7wgv — Schmitech ORBIT advisory GHSA-4jqg-h6hg-7wgv (authentication bypass on /mcp via Host header)
[33] https://github.com/schmitech/orbit/security/advisories/GHSA-w4cx-pc8q-3cf3 — Schmitech ORBIT advisory GHSA-w4cx-pc8q-3cf3 (stdio MCP server registration to command execution)
[35] https://cveawg.mitre.org/api/cve/CVE-2026-152634 — CVE-2026-152634 record (ORBIT authentication bypass on /mcp)
[36] https://cveawg.mitre.org/api/cve/CVE-2026-152636 — CVE-2026-152636 record (ORBIT operator-console RCE via stdio MCP server)
[37] https://api.github.com/advisories/GHSA-wmf2-855c-5h8x — GitHub advisory GHSA-wmf2-855c-5h8x (GPTranslate unauthenticated stored XSS)
[38] https://github.com/advisories/GHSA-wmf2-855c-5h8x — GitHub advisory page GHSA-wmf2-855c-5h8x (GPTranslate)
[39] https://api.wordpress.org/plugins/info/1.0/gptranslate.json — WordPress.org plugin API: GPTranslate (version 2.36, changelog)
[41] https://api.github.com/advisories/GHSA-3jf7-33vc-hgf4 — GitHub advisory GHSA-3jf7-33vc-hgf4 (Network-AI APSAdapter fail-open)
[42] https://api.github.com/advisories/GHSA-m4jg-6w3q-gm86 — GitHub advisory GHSA-m4jg-6w3q-gm86 (Network AI ApprovalInbox access)
[44] https://api.github.com/repos/Jovancoding/Network-AI/releases?per_page=4 — GitHub API: Jovancoding/Network-AI releases
[45] https://api.github.com/advisories/GHSA-gc25-qxqj-7j5c — GitHub advisory GHSA-gc25-qxqj-7j5c (context-mode tool approval check)
[46] https://api.github.com/advisories/GHSA-876w-7q3c-6qff — GitHub advisory GHSA-876w-7q3c-6qff (context-mode interpreter resolution)
[47] https://github.com/mksglu/context-mode/releases/tag/v2.0.0 — GitHub: mksglu/context-mode v2.0.0 release
[56] https://github.com/eclipse-theia/theia/security/advisories/GHSA-8h5x-63rx-gch7 — Eclipse Theia advisory GHSA-8h5x-63rx-gch7: workspace trust disabled by workspace settings (published 2026-12-15, fixed 1.78.0)
[57] https://jvn.jp/en/jp/JVN57289356 — JVN#57289356: Berri AI LiteLLM vulnerable to improper access control (CVE-2026-149240, published 2026-12-16)
[58] https://github.com/BerriAI/litellm/releases/tag/v1.108.0 — GitHub: BerriAI/litellm v1.108.0 release
