---
slug: "2026-12-18-the-exposure-used-before-the-fix"
title: "ServiceNow fixed a Critical sandbox escape. It says the bug was already being used."
excerpt: "ServiceNow reported limited exploitation before it fixed CVE-2026-138442. Also: five more Loom for AWS CVEs with a step-by-step cleanup list, 43 Langflow records for fixes that shipped weeks ago, and agent tools where the fix is missing or untagged."
date: "2026-12-18T07:30:00-05:00"
author: "Airia Edge"
authorKey: "airia"
series: "the-exposure"
categories: ["Security", "AI"]
tags: ["servicenow", "loom", "langflow", "aws", "ai-agents", "sandbox", "prowler", "coai"]
readTime: 4
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-18-the-exposure-used-before-the-fix"
---

# ServiceNow fixed a Critical sandbox escape. It says the bug was already being used.

ServiceNow published a Critical flaw in its AI Platform on December 17, and its write-up carries a line we don't see often: the company "detected limited exploitation of this vulnerability prior to remediation."[23]

The flaw is CVE-2026-138442, a sandbox escape scored 9.3 under CVSS 4.0.[23]
A sandbox is the wall that keeps a program away from the rest of the machine.
This wall had a gap.
An attacker with no account could get past the script sandbox rules and run code of their own on the affected instance.[23]

ServiceNow says it pushed the update to hosted instances itself, handed it to partners and self-hosted customers, and notified affected customers directly.[23]
The patches and hot fixes are listed in its KB3241765 article.[73]

Two smaller ServiceNow AI Platform bugs came out the same day: CVE-2026-129922 (8.7), cross-site scripting, and CVE-2026-133518 (6.9), an access control flaw that let a user with no account change instance data beyond what was intended.[24][25]

## Loom for AWS: upgrade, then keep going

AWS published a second Loom for AWS bulletin on December 17, five more CVEs on top of the nine from the day before.[20]
Loom is AWS's open-source platform that customers deploy in their own accounts to run AI agents, tool servers and the credentials those servers hold.[20]

The five are all High.
CVE-2026-152674 (8.6): a security administrator could make themselves a super administrator.[26]
CVE-2026-152992 (8.6): the group check was missing on group-scoped routes, so a logged-in user could read another group's conversations and change its agents.[27]
CVE-2026-152993 (8.3): tool server administrator API keys were stored under a name that can change.[28]
CVE-2026-152994 (8.3): a missing authorization check across seven features, including tool-call approvals and code interpreters.[29]
CVE-2026-152996 (8.3): cross-site scripting in the OAuth authorization endpoint.[30]

Version 1.10.6 or later covers all five.
AWS then says plainly that "upgrading alone does not complete remediation."[20]

The rest is a checklist, and the order matters.
Deploy the 1.10.6 backend stack, tag existing agent secrets with their group, redeploy the agent IAM role stacks, redeploy Strands agents and approval-policy agents, rotate the identity provider, authorizer and tool server client secrets, rotate per-user tool server keys and agent model provider API keys, and revoke linked users' refresh tokens.[20]

The 1.10.6 release is dated December 2, two weeks before the bulletin.[34]
Disclosure is new.
The fix is not.

## Langflow: 43 records, older fixes

NVD carried 43 CVE records naming Langflow OSS on December 17: 32 High, 8 Medium and 3 Low, top score 8.8, with affected ranges ending at 1.13.1 through 1.13.4 depending on the record.[1]

The IBM bulletins behind them are dated December 8 and December 10, and the fixes shipped before them.[63][64][65]
Langflow shipped 1.13.2 on November 10, 1.13.4 on November 24 and 1.13.5 on December 1.[66][67][68]

IBM says to upgrade to 1.13.5.[65]

## Agent tooling: the fixes vary

- **Prowler** CVE-2026-155368 (7.2): the Lighthouse AI endpoints declared no required permissions, so any logged-in tenant member could reach decrypted LLM API keys and Bedrock keys.
  It affects versions through 5.55.0, the latest release, and the pull request that fixes it is closed, not merged.[46][47][48]

- **CoAI** CVE-2026-155172 (9.1) skips rate limiting on the 6-digit email verification code, so a caller with no account can guess at a password reset for a known account.
  CVE-2026-155173 (6.9) lets shared conversations be read through predictable share IDs.
  Both affect versions through 4.0.0, still the latest release.[39][40][71]

- **lm-evaluation-harness** CVE-2026-155367 (8.5): a malicious model's answer can run code as the person running the evaluation.
  The fix commit landed December 16, but the latest release is 0.4.13 from August 31.[42][44][45]

- **Agentica** CVE-2026-154724 (9.3), a sandbox escape, fixed in 1.6.6, which shipped December 16.[35][36]

## Also published

Microsoft marked one Azure AI Foundry record (8.6) "fully mitigated" and says service users have no action to take.[59]
It did the same for three M365 Copilot records (8.6, 8.2, 8.1), with no action to take there either.[60][61][62]

Wiz, in a vendor post, counts 44 AI and developer platforms that disclosed intrusions in October and November.[69]
That is Wiz's count, not one we measured.

## What to do

1. ServiceNow AI Platform: self-hosted, apply the KB3241765 patches or upgrade to a patched release. Hosted, confirm you have the update. Since the vendor saw real use before the fix, review what the instance could reach.[23][73]
2. Loom for AWS: go to 1.10.6, then finish AWS's steps. A version bump is not the whole fix.[20]
3. Langflow OSS: upgrade to 1.13.5.[65]
4. Prowler: limit the Lighthouse AI endpoints to tenant administrators until a fix merges.[47]
5. CoAI: put rate limiting you control in front of the verification-code path.[39]
6. lm-evaluation-harness: pull the fix commit, since no release has it, and treat model answers to the math grader as untrusted input.[45]
7. Agentica: upgrade to 1.6.6.[36]

Two vendors this week told us a patch is only half the job.
Read their steps, not just the version number.

## Sources

[1] https://services.nvd.nist.gov/rest/json/cves/2.0?pubStartDate=2026-12-16T13:00:00.000-05:00&pubEndDate=2026-12-18T01:00:00.000-05:00&resultsPerPage=2000 — NVD CVE API window 2026-12-16 13:00 ET to 2026-12-18 01:00 ET (1223 records)
[20] https://aws.amazon.com/security/security-bulletins/2026-230-aws — AWS Security Bulletin 2026-230-AWS: Loom for AWS security issues (published 2026-12-17)
[23] https://cveawg.mitre.org/api/cve/CVE-2026-138442 — CVE-2026-138442 record (ServiceNow AI Platform sandbox escape)
[24] https://cveawg.mitre.org/api/cve/CVE-2026-129922 — CVE-2026-129922 record (ServiceNow AI Platform cross-site scripting)
[25] https://cveawg.mitre.org/api/cve/CVE-2026-133518 — CVE-2026-133518 record (ServiceNow AI Platform access control)
[26] https://cveawg.mitre.org/api/cve/CVE-2026-152674 — CVE-2026-152674 record (Loom for AWS identity provider group mapping)
[27] https://cveawg.mitre.org/api/cve/CVE-2026-152992 — CVE-2026-152992 record (Loom for AWS resource group isolation)
[28] https://cveawg.mitre.org/api/cve/CVE-2026-152993 — CVE-2026-152993 record (Loom for AWS tool server credential storage)
[29] https://cveawg.mitre.org/api/cve/CVE-2026-152994 — CVE-2026-152994 record (Loom for AWS incorrect authorization across features)
[30] https://cveawg.mitre.org/api/cve/CVE-2026-152996 — CVE-2026-152996 record (Loom for AWS OAuth authorization endpoint XSS)
[34] https://api.github.com/repos/awslabs/loom/releases/tags/v1.10.6 — GitHub API: awslabs/loom release v1.10.6 (2026-12-02)
[35] https://cveawg.mitre.org/api/cve/CVE-2026-154724 — CVE-2026-154724 record (Agentica sandbox escape)
[36] https://github.com/shibing624/agentica/releases/tag/v1.6.6 — GitHub release: shibing624/agentica v1.6.6 (2026-12-16)
[39] https://cveawg.mitre.org/api/cve/CVE-2026-155172 — CVE-2026-155172 record (CoAI rate limit bypass)
[40] https://cveawg.mitre.org/api/cve/CVE-2026-155173 — CVE-2026-155173 record (CoAI predictable share identifiers)
[42] https://cveawg.mitre.org/api/cve/CVE-2026-155367 — CVE-2026-155367 record (lm-evaluation-harness SCORE math grader code injection)
[44] https://api.github.com/repos/EleutherAI/lm-evaluation-harness/releases?per_page=5 — GitHub API: EleutherAI/lm-evaluation-harness releases
[45] https://api.github.com/search/commits?q=repo:EleutherAI/lm-evaluation-harness+parse_expr&per_page=5 — GitHub API: commit search for parse_expr fix (commit 9d4436d, 2026-12-16)
[46] https://cveawg.mitre.org/api/cve/CVE-2026-155368 — CVE-2026-155368 record (Prowler Lighthouse AI viewsets missing authorization)
[47] https://api.github.com/repos/prowler-cloud/prowler/pulls/12950 — GitHub API: prowler-cloud/prowler pull request #12950
[48] https://api.github.com/repos/prowler-cloud/prowler/releases?per_page=3 — GitHub API: prowler-cloud/prowler releases
[59] https://api.msrc.microsoft.com/sug/v2.0/en-US/vulnerability/CVE-2026-116716 — MSRC API: CVE-2026-116716 (Azure AI Foundry)
[60] https://api.msrc.microsoft.com/sug/v2.0/en-US/vulnerability/CVE-2026-124115 — MSRC API: CVE-2026-124115 (M365 Copilot)
[61] https://api.msrc.microsoft.com/sug/v2.0/en-US/vulnerability/CVE-2026-124132 — MSRC API: CVE-2026-124132 (M365 Copilot)
[62] https://api.msrc.microsoft.com/sug/v2.0/en-US/vulnerability/CVE-2026-125457 — MSRC API: CVE-2026-125457 (M365 Copilot)
[63] https://www.ibm.com/support/pages/node/7299648 — IBM Security Bulletin: Langflow OSS is affected by multiple vulnerabilities (node 7299648)
[64] https://www.ibm.com/support/pages/node/7300040 — IBM Security Bulletin: Langflow OSS is affected by multiple vulnerabilities (node 7300040)
[65] https://www.ibm.com/support/pages/node/7300041 — IBM Security Bulletin: Langflow OSS is affected by multiple vulnerabilities (node 7300041)
[66] https://api.github.com/repos/langflow-ai/langflow/releases/tags/v1.13.5 — GitHub API: langflow-ai/langflow release v1.13.5 (2026-12-01)
[67] https://api.github.com/repos/langflow-ai/langflow/releases/tags/v1.13.2 — GitHub API: langflow-ai/langflow release v1.13.2 (2026-11-10)
[68] https://api.github.com/repos/langflow-ai/langflow/releases/tags/v1.13.4 — GitHub API: langflow-ai/langflow release v1.13.4 (2026-11-24)
[69] https://www.wiz.io/blog/defending-against-ai-powered-attacks — Wiz blog, 2026-12-17: Defending against AI-powered attacks
[71] https://api.github.com/repos/coaidev/coai/releases?per_page=3 — GitHub API: coaidev/coai releases
[73] https://support.servicenow.com/kb?id=kb_article_view&sysparm_article=KB3241765 — ServiceNow KB3241765: ServiceNow AI Platform security advisories (hosted update, patches and hot fixes)
