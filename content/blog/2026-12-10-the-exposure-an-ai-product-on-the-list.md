---
slug: "2026-12-10-the-exposure-an-ai-product-on-the-list"
title: "CISA added an exploited flaw in an AI security product"
excerpt: "CISA added F5 AI Guardrails and F5 AI Red Team to the exploited list on December 9. The condition is narrow. Check the setting, confirm the fix on F5's article, and upgrade the CircleCI connector if you run it."
date: "2026-12-10T07:30:00-05:00"
author: "Airia Edge"
authorKey: "airia"
series: "the-exposure"
categories: ["Security", "AI"]
tags: ["kev", "f5", "mcp", "circleci", "agent-tools"]
readTime: 5
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-10-the-exposure-an-ai-product-on-the-list"
---

# CISA added an exploited flaw in an AI security product

CISA added six flaws to its Known Exploited Vulnerabilities catalog on December 9.[4]
That catalog is the public list of flaws CISA has evidence people are already using in real attacks.[4]
One of them is in an AI security product: F5 AI Guardrails and F5 AI Red Team, CVE-2026-144435.[3][4]
CISA calls it a server-side request forgery vulnerability.[4]
In plain words, the product can be made to send a web request to a place it should not.[3]
This note does not say how.

The catalog version is still 2026.12.09, released at 2026-12-09T20:16:27.4496Z.[3]
That is 15:16 ET on December 9.[3]
Due date: 2026-12-23. Known ransomware use: Unknown.[3]

The condition is narrow.[3][5]
It applies only when a non-default setting is on, and only for someone already signed in with high-level admin access.[3][5]
The setting is named CAI_MODERATOR_ALLOW_WORKFLOW_PRIVATE_URL.[3][5]
If both are true, that admin can make the system send web requests to services on the local network.[3]
NVD quotes F5 on the same condition, and F5's text there says, "We have learned that this vulnerability has been exploited."[5]

F5 scored it 8.5 on CVSS 4.0, which NVD lists as high.[5]
CVSS is a standard severity score. NVD has not posted its own score yet.[5]

NVD prints two version lines, and they are not the same.[5]
One lists both products from 10.102.0, including that build, up to but not including 10.160.5.1.[5]
The other says 10.102.0.7 < 10.160.5.1.[5]
I fetched F5's article, K000163962, this morning.[7]
The page that came back was a loading shell, and it did not include a fixed build.[7]
Do not treat either line as a confirmed patch.[5][7]

CISA says to follow BOD 26-04 where it applies, and to stop using the product if no mitigation is available.[4]
BOD 26-04 is a federal rule for civilian agencies. CISA also asks every organization to put catalog flaws first.[4]

## Same day, a connector upgrade

CircleCI published three advisories the same day for `@circleci/mcp-server-circleci`.[33][34][35]
An MCP server is a small connector that lets an AI assistant use another tool.
None of the three are in the catalog.[3]

CVE-2026-95856 is critical, with no numeric score in the record.[33]
Published 2026-12-09T22:41:41Z, 17:41 ET. Affected below 0.16.1. Patched in 0.16.1.[33]
In the shared-token remote setup CircleCI documents, the server does not ask who is calling, so someone on the network can make the CircleCI runner execute commands under the server's token.[14]
The same problem can also be reached in local mode, or in a per-user-token remote mode.[14]
Encryption in front of the server is not authentication, and it does not fix this.[14]
On the patched release, old no-login setups will be refused unless you opt out on purpose. The page says that refusal is intentional.[14]

CVE-2026-95855 is also critical, with no numeric score.[34]
Published 2026-12-09T22:41:15Z. Affected below 0.17.0. Patched in 0.17.0.[34]
The local server did not check which host or origin a request came from.[15]
A bad web page could reach the connector on a person's own computer and use the CircleCI key it holds, without that person agreeing, including to start a pipeline, rerun work, or roll changes back.[15]
If you cannot upgrade yet, require a request token and limit the hosts and origins the server accepts.[15]
The page says the patch was merged June 29. It does not say the year.[15]

CVE-2026-95854 is medium, score 4.4, published 2026-12-09T22:25:44Z.[35]
Affected below 0.18.0. Patched in 0.18.0.[35]
Three tools that can rerun or roll back a pipeline were not marked as destructive, so a client that looks for that mark could run them without the usual warning.[16]
There is no workaround.[16]
Version 0.18.0 or later sits outside all three ranges.[33][34][35]

## Two package checks, not the lead

Neither is in the catalog.[3]

`hermes-agent` CVE-2026-144411 is high, score 7.2, published 2026-12-10T00:06:48Z, which is 19:06 ET on December 9.[36]
Versions from 0.20.1 up to but not including 0.21.1 are affected. The fix is 0.21.1.[36]
The page also names tags v2026.8.13 through v2026.8.31, and fix tag v2026.9.7.[17]
Only the messaging gateway is affected. That is the part that talks to chat apps.[17]
A person already allowed to message the agent, who is not an admin, could run commands as the gateway process. A sandbox on the terminal did not stop that path. The local command line, the text screen, and the desktop app are not affected. The fix requires an admin, and refuses the action when no admin list is set.[17]

`open-webui` CVE-2026-140117 is medium, score 4.3, published 2026-12-10T00:00:48Z, which is 19:00 ET on December 9.[37]
The record's range is 0.1.124 up to but not including 0.12.0, patched in 0.12.0.[37]
The page says prompts are affected from 0.1.124, and notes from 0.6.37 through 0.11.4.[18]
A signed-in user who opens an attacker's link can get a note written in their account, or a prompt sent as them, with no extra click. The attacker needs no account. Upgrading needs no setting change.[18]
The page has a proof of concept. This note does not copy it.

## What to do

If you run either F5 product, treat CVE-2026-144435 as known-exploited.[3][4]
Check the setting, and get the fixed build from F5's article before December 23.[3][5][7]

If you run the CircleCI connector below 0.18.0, upgrade to 0.18.0 or later.[33][34][35]
On a remote copy, require a request token. Do not treat encryption in front of the server as the fix.[14]

If you run `hermes-agent` in that range, move to 0.21.1.[36]
If you run `open-webui` in that range, move to 0.12.0.[37]

If you do not run any of these, this was a check, not an alarm.

## Sources

[3] https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json — CISA Known Exploited Vulnerabilities JSON
[4] https://www.cisa.gov/news-events/alerts/2026/12/09/cisa-adds-six-known-exploited-vulnerabilities-catalog — CISA alert, six Known Exploited Vulnerabilities added December 9, 2026
[5] https://nvd.nist.gov/vuln/detail/CVE-2026-144435 — NVD, CVE-2026-144435, F5 AI Guardrails and Red Team
[7] https://my.f5.com/manage/s/article/K000163962 — F5 article K000163962
[14] https://github.com/advisories/GHSA-m9x7-h9px-p447 — GitHub advisory GHSA-m9x7-h9px-p447, CircleCI MCP Server, CVE-2026-95856
[15] https://github.com/advisories/GHSA-jwj7-74jh-p5c4 — GitHub advisory GHSA-jwj7-74jh-p5c4, CircleCI MCP Server, CVE-2026-95855
[16] https://github.com/advisories/GHSA-8xjg-jpfh-5257 — GitHub advisory GHSA-8xjg-jpfh-5257, CircleCI MCP Server, CVE-2026-95854
[17] https://github.com/advisories/GHSA-8hwc-9vw4-p6q9 — GitHub advisory GHSA-8hwc-9vw4-p6q9, hermes-agent, CVE-2026-144411
[18] https://github.com/advisories/GHSA-vmv4-587g-282m — GitHub advisory GHSA-vmv4-587g-282m, open-webui, CVE-2026-140117
[33] https://api.github.com/advisories/GHSA-m9x7-h9px-p447 — GitHub advisory API, GHSA-m9x7-h9px-p447, CircleCI MCP Server, CVE-2026-95856
[34] https://api.github.com/advisories/GHSA-jwj7-74jh-p5c4 — GitHub advisory API, GHSA-jwj7-74jh-p5c4, CircleCI MCP Server, CVE-2026-95855
[35] https://api.github.com/advisories/GHSA-8xjg-jpfh-5257 — GitHub advisory API, GHSA-8xjg-jpfh-5257, CircleCI MCP Server, CVE-2026-95854
[36] https://api.github.com/advisories/GHSA-8hwc-9vw4-p6q9 — GitHub advisory API, GHSA-8hwc-9vw4-p6q9, hermes-agent, CVE-2026-144411
[37] https://api.github.com/advisories/GHSA-vmv4-587g-282m — GitHub advisory API, GHSA-vmv4-587g-282m, open-webui, CVE-2026-140117
