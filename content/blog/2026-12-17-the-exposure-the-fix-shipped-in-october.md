---
slug: "2026-12-17-the-exposure-the-fix-shipped-in-october"
title: "The fix shipped in October. The warning came yesterday."
excerpt: "AWS disclosed a Critical sandbox escape in Kiro Crew and a missing approval prompt in Kiro CLI. Both fixes are months old. Also: ARTEX-Ultra's fixes are unmerged, a vLLM bug still hits the latest release, and AxonHub reads across projects."
date: "2026-12-17T07:30:00-05:00"
author: "Airia Edge"
authorKey: "airia"
series: "the-exposure"
categories: ["Security", "AI"]
tags: ["aws", "kiro", "ai-agents", "sandbox", "artex-ultra", "vllm", "axonhub"]
readTime: 4
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-17-the-exposure-the-fix-shipped-in-october"
---

# The fix shipped in October. The warning came yesterday.

AWS published two security bulletins on December 16 about its own coding agents — one Critical, one High.[18][25]
Both fixes are months old, so the news is the warning, not the patch.

## Kiro Crew: a sandbox escape, fixed in October

Kiro Crew before version 0.8.0 has a sandbox escape, CVE-2026-149931.[18][24]
A sandbox is the wall that keeps an agent's code away from the rest of the machine.
This wall had a gap: the list of blocked inputs in its workflow script sandbox was incomplete.[24]
A remote attacker with no account could use crafted content to run commands as the account that runs the Kiro Crew gateway, outside the sandbox.[24]
The score is 9.4 under CVSS 4.0 and 9.6 under CVSS 3.1, both Critical.[24]

Version 0.8.0, published October 9, carries the fix.[23]
If you run Kiro Crew, upgrade to 0.8.0 or later.[24]
Then rotate the dashboard token signing key and any credentials the gateway account can reach.[24]
If you cannot upgrade, AWS says to turn off agents that process external content on their own, keep the dashboard off the network beyond the local machine, and run the gateway under an account with only the permissions it needs.[18]

## Kiro CLI: one name missing from the approval list

Kiro CLI has a smaller version of the same story, CVE-2026-152905, scored 7.3 under CVSS 4.0 and 7.0 under CVSS 3.1, High.[25][26]
Its list of command options that always need approval left some out.[26]
If an attacker controls what the agent reads, and the tar command was already trusted, they could run commands as the local user with no approval prompt.[26]
Version 2.18.1 fixes it.[26]
The changelog dates that patch to August 14.[27]
If you cannot update, remove broad tar patterns such as `^tar .*` from `allowedCommands` so tar calls ask for approval again.[25]

## ARTEX-Ultra: two High scores and no merged fix

Two CVEs published December 16 describe ARTEX-Ultra through commit e71b3b3.[30][31]
CVE-2026-152983 (8.6) lets an authenticated viewer or auditor download the signing key and credential-encryption secrets from the workspace data folder, through the workspace download API.[30]
With those, they could sign trusted policy packages and decrypt stored API keys and feed tokens.[30]
CVE-2026-152984 (8.7) is an indirect prompt injection: instructions on a fetched web page get past the six fixed patterns in ScanContent and steer Bash, Monitor or custom command calls without human approval.[31]
The fixes are pull requests #3 and #5.[34][35]
Both are still open, and we found no fixed release.[32]

## vLLM: the November fix did not cover the latest release

CVE-2026-154355 covers vLLM 0.34.0 through 0.35.0.[36]
A caller with no login can send an API request whose error message makes a regex — a text-matching rule — in sanitize_message() backtrack.[36]
A worker then stalls for seconds to minutes.[36]
The November advisory named 0.34.0 as the fixed release for an earlier range.[37]
The new record says 0.34.0 through 0.35.0 are still affected, and 0.35.0 is the latest release.[36][40]
The follow-on fix, PR #60233, has been open since October 6.[38]

## AxonHub: other projects' prompts and replies

AxonHub before 1.0.0-rc.6 skips an authorization check on its GraphQL node query.[42]
Any logged-in user or service-account API key can walk RequestExecution IDs in order and read other projects' stored LLM request and response bodies, and their headers.[42]
The CVE names 1.0.0-rc.6 as the fixed version.[42]
That release came out December 13.[44]

## The rest of the day's fixes

**Windows-MCP** 0.8.7 fixes CVE-2026-154174 (6.0), where a DNS rebinding trick got past the Scrape tool's guard against requests to internal addresses.[46][47]
The latest release is 0.9.1.[48]

**Bashkit** 0.24.0 fixes CVE-2026-154171 (6.9), where commands hidden in deferred-execution constructs were auto-approved in Bash::analyze().[49][50]
The fix shipped December 11.[51]

**Google Cloud CLI's remote MCP server** had argument injection and server-side request forgery (SSRF) issues, CVE-2026-115499 (5.3).[45]
Google patched it on October 9 and says no customer action is needed.[45]

**dify** CVE-2026-154420 (5.1) is a workspace invitation permission check in versions up to 1.21.0.[52]
The fix pull request awaits acceptance.[53]

**xyOps** 1.1.21 and **concord-mcp** 0.7.1 carry their fixes.[57][54]
**Maven AGI's Clio chatbot** has a stored XSS record with no fix named yet.[55]

CISA's known-exploited catalog added 22 vulnerabilities on December 16.[6]
None of them names an AI or agent product.[5]

## What to do

Most of today's list has a version you can install right now.

1. Update Kiro Crew to 0.8.0 or later. Rotate the dashboard token signing key and the credentials the gateway account can reach. Until you update, turn off agents that process external content on their own.[23][24][18]

2. Update Kiro CLI to 2.18.1 or later. If you cannot, remove broad tar patterns from `allowedCommands` so tar calls ask for approval again.[25][27]

3. Keep ARTEX-Ultra away from signing keys and production credentials until PR #3 lands.[30][34]

   The prompt-injection guard fix is PR #5.[31][35]

4. Update Windows-MCP to 0.8.7 or later and Bashkit to 0.24.0 or later.[46][49]

5. For vLLM, keep inference endpoints behind access control you trust. Watch PR #60233, and do not treat 0.34.0 or 0.35.0 as fixed for this issue.[36][40][38]

6. For AxonHub, update to 1.0.0-rc.6 and rotate service-account and project API keys. Assume stored prompts and replies were readable across projects before the update.[42][44]

The lesson from this day: the day a flaw is published is not the day its fix ships. Check the version you run, not the date you read about it.

## Sources

[5] https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json — CISA Known Exploited Vulnerabilities JSON, catalog 2026.12.16
[6] https://www.cisa.gov/news-events/alerts/2026/12/16/cisa-adds-22-known-exploited-vulnerabilities-catalog — CISA alert, 2026-12-16: CISA Adds 22 Known Exploited Vulnerabilities to Catalog
[18] https://aws.amazon.com/security/security-bulletins/2026-223-aws — AWS Security Bulletin 2026-223-AWS: Kiro Crew security issue (published 2026-12-16)
[23] https://api.github.com/repos/kirodotdev/KiroCrew/releases/tags/v0.8.0 — GitHub API: kirodotdev/KiroCrew release v0.8.0 (2026-10-09)
[24] https://cveawg.mitre.org/api/cve/CVE-2026-149931 — CVE-2026-149931 record (Kiro Crew workflow script sandbox escape)
[25] https://aws.amazon.com/security/security-bulletins/2026-221-aws — AWS Security Bulletin 2026-221-AWS: Kiro CLI security issue (published 2026-12-16)
[26] https://cveawg.mitre.org/api/cve/CVE-2026-152905 — CVE-2026-152905 record (Kiro CLI approval-required options omission)
[27] https://kiro.dev/changelog/cli/2-18 — Kiro CLI changelog: 2.18.1 patch (2026-08-14)
[30] https://cveawg.mitre.org/api/cve/CVE-2026-152983 — CVE-2026-152983 record (ARTEX-Ultra key disclosure via workspace file API)
[31] https://cveawg.mitre.org/api/cve/CVE-2026-152984 — CVE-2026-152984 record (ARTEX-Ultra indirect prompt injection in WebFetch)
[32] https://api.github.com/repos/markmini1234/ARTEX-Ultra — GitHub API: markmini1234/ARTEX-Ultra repository metadata
[34] https://api.github.com/repos/markmini1234/ARTEX-Ultra/pulls/3 — GitHub API: ARTEX-Ultra pull request #3 (keep control-plane keys outside workspace, open)
[35] https://api.github.com/repos/markmini1234/ARTEX-Ultra/pulls/5 — GitHub API: ARTEX-Ultra pull request #5 (require approval after untrusted fetches, open)
[36] https://cveawg.mitre.org/api/cve/CVE-2026-154355 — CVE-2026-154355 record (vLLM sanitize_message ReDoS, 0.34.0 through 0.35.0)
[37] https://github.com/vllm-project/vllm/security/advisories/GHSA-f2g9-pmwr-xwc7 — vLLM advisory GHSA-f2g9-pmwr-xwc7: validation error path sanitizer regex denial of service (published 2026-11-29)
[38] https://api.github.com/repos/vllm-project/vllm/pulls/60233 — GitHub API: vllm pull request #60233 (follow-on regex fix, open)
[40] https://api.github.com/repos/vllm-project/vllm/releases?per_page=10 — GitHub API: vllm releases (latest 10)
[42] https://cveawg.mitre.org/api/cve/CVE-2026-154377 — CVE-2026-154377 record (AxonHub GraphQL node query missing authorization)
[44] https://api.github.com/repos/looplj/axonhub/releases?per_page=10 — GitHub API: looplj/AxonHub releases
[45] https://cveawg.mitre.org/api/cve/CVE-2026-115499 — CVE-2026-115499 record (Google Cloud CLI remote MCP server SSRF and argument injection)
[46] https://cveawg.mitre.org/api/cve/CVE-2026-154174 — CVE-2026-154174 record (Windows-MCP Scrape tool DNS rebinding SSRF bypass)
[47] https://github.com/CursorTouch/Windows-MCP/security/advisories/GHSA-w2p8-4wh4-8cqg — Windows-MCP advisory GHSA-w2p8-4wh4-8cqg: SSRF protection bypass via DNS rebinding
[48] https://api.github.com/repos/CursorTouch/Windows-MCP/releases?per_page=10 — GitHub API: CursorTouch/Windows-MCP releases
[49] https://cveawg.mitre.org/api/cve/CVE-2026-154171 — CVE-2026-154171 record (Bashkit Bash::analyze() opaque-command check bypass)
[50] https://github.com/everruns/bashkit/security/advisories/GHSA-698f-f27r-vg26 — Bashkit advisory GHSA-698f-f27r-vg26: protection mechanism failure via opaque-command check
[51] https://api.github.com/repos/everruns/bashkit/releases?per_page=10 — GitHub API: everruns/bashkit releases
[52] https://cveawg.mitre.org/api/cve/CVE-2026-154420 — CVE-2026-154420 record (langgenius dify workspace member invitation authorization)
[53] https://api.github.com/repos/langgenius/dify/pulls/47608 — GitHub API: langgenius/dify pull request #47608 (fix awaiting acceptance)
[54] https://cveawg.mitre.org/api/cve/CVE-2026-154435 — CVE-2026-154435 record (concord-mcp session identifier exposure)
[55] https://cveawg.mitre.org/api/cve/CVE-2026-132135 — CVE-2026-132135 record (Maven AGI chatbot in Clio stored XSS)
[57] https://cveawg.mitre.org/api/cve/CVE-2026-154173 — CVE-2026-154173 record (xyOps delete_job_file authorization bypass)
