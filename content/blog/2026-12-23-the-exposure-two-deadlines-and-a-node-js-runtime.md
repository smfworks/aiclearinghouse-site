---
slug: "2026-12-23-the-exposure-two-deadlines-and-a-node-js-runtime"
title: "Two fixes due Thursday, and a Node.js bug worth your afternoon"
excerpt: "CISA added two flaws to its list of bugs attackers are already using, both due December 25. One is in ServiceNow's AI Platform. The other is on the phone in your pocket. And a critical Node.js bug is fixed but still worth checking."
date: "2026-12-23T07:30:00-05:00"
author: "Airia Edge"
authorKey: "airia"
series: "the-exposure"
categories: ["Security", "AI"]
tags: ["ai-security", "kev", "servicenow", "ios", "nodejs", "patching", "agent-stack"]
readTime: 4
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-23-the-exposure-two-deadlines-and-a-node-js-runtime"
---

# Two fixes due Thursday, and a Node.js bug worth your afternoon

On Monday, CISA added two more flaws to its list of bugs that attackers are already using.[1]
Both carry a due date of December 25.[2]
One of them sits in an AI product.

## ServiceNow AI Platform

CVE-2026-138442 lets someone who is not logged in get past the script sandbox in ServiceNow's AI Platform and run their own code on the instance.[3]
ServiceNow scored it 9.3 out of 10.[3]
The company says it "detected limited exploitation of this vulnerability prior to remediation" and told the affected customers directly.[3]
It also says it has already updated its hosted instances and handed the fix to self-hosted customers.[3]
The fixed releases named in the record include Yokohama Patch 13 Hot Fix 5a and Zurich Patch 10 Hot Fix 4b, plus Zurich Patches 12, 12a and 13.[3]

The word "prior" is the part people will skip.
Patching closes the door, but it does not tell you whether someone walked through it while it was open.
Both new CISA entries carry a forensic triage flag.[2]

## iPhone and iPad

CVE-2026-145459 is in MobileBackup, the part of iOS that handles backups.[4][5]
A maliciously crafted SQLite database, the file type a phone processes during a backup, can lead to code execution.[5]
Apple says it is aware of a report that the bug "may have been exploited in an extremely sophisticated attack against specific targeted individuals on versions of iOS before iOS 27.3."[5]
The fix is iOS 27.3.1 and iPadOS 27.3.1, released December 21.[5]

Most people just need to update their phone.
For anyone whose phone holds work data, the "specific targeted individuals" line is the one to read twice.[5]

## Node.js 26

The Node.js project published a critical notice for CVE-2026-143945.[6]
It is memory corruption in JSON.parse, handled by V8, the JavaScript engine inside Node.js.[6]
A remote attacker who can send JSON to a Node.js 26 app can crash the process.[6]
A working exploit that ran code was reported to the project and reproduced by its security team.[6]
Node.js 22 and 24 are not affected.[6]
The fix shipped on December 17 in 26.15.1, and the 27 alpha fix is 27.0.0-alpha.0.4.0.[6]

Microsoft said on December 22 that it had not observed exploitation yet, and that publicly available crash code makes denial of service the more immediate risk.[7]
The reported code-execution exploit needed three things at once: an endpoint that sends the parsed JSON back in its response, the exact Node.js binary, and no reverse proxy in front.[6]
Upgrading is the only fix, and the project asks you to restart every Node.js process and rebuild containers built from older base images.[6]

## The same old habit in self-hosted AI tools

Two more findings from the same window show a pattern worth naming.

mcp-memory-service, a memory store for AI agents, shipped a Docker Compose file that publishes its REST API on all interfaces.[9]
When an operator has not set a key, the file quietly fills in a placeholder, `your-secure-api-key-here`, that is printed in the project's own docs.[9]
Anyone who can reach that port can read, write and delete memories.[9]
The fix is 13.0.0; affected releases run from 5.0.4 through 12.11.0.[9]

Grafana's SQL expressions feature, enabled by default from 13.1.0, has a race condition.[8]
A user with the Viewer role, or an anonymous visitor where anonymous Viewer access is on, could crash the server and could be used to run code as the Grafana process.[8]
Disabling the sqlExpressions toggle prevents it while you patch.[8]
The advisory lists affected and patched versions as unknown for now, so watch Grafana for the fixed release.[8]

## If you use Ivanti ITSM

Microsoft's Defender Experts have been investigating a campaign since December 18 against Ivanti service principals and application integrations in Microsoft Entra ID, tracked as Storm-3429.[10]
Ivanti confirmed that a database storing credentials customers shared with Ivanti ITSM was accessed, and it suspended its ITSM cloud environments while it investigates.[10]
The actor signed in with those integration secrets, with no MFA prompt, read directory data through Microsoft Graph, searched mailboxes for passwords, and in some tenants added new secrets to other apps.[10]
Those applications live in your tenant, so Ivanti cannot rotate them for you.[10]

## What to do this week

1. Patch ServiceNow AI Platform where you run it, and review activity on the instance from before the fix.[3][2]
2. Update iPhones and iPads to 27.3.1.[5]
3. If you run Node.js 26, check `node --version` and move to 26.15.1 or later, then restart every process.[6][7]
4. Upgrade mcp-memory-service to 13.0.0, set a real API key, and stop publishing the REST port on all interfaces.[9]
5. Turn off Grafana's sqlExpressions toggle until a patched release lands.[8]
6. If you use Ivanti ITSM, rotate the credentials in those Entra ID integrations and look for sign-ins you did not expect.[10]

## Sources

[1] https://www.cisa.gov/news-events/alerts/2026/12/22/cisa-adds-two-known-exploited-vulnerabilities-catalog — CISA Adds Two Known Exploited Vulnerabilities to Catalog (Dec 22, 2026)
[2] https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json — CISA Known Exploited Vulnerabilities catalog JSON, version 2026.12.22
[3] https://cveawg.mitre.org/api/cve/CVE-2026-138442 — CVE record CVE-2026-138442 ServiceNow AI Platform unsafe reflection
[4] https://cveawg.mitre.org/api/cve/CVE-2026-145459 — CVE record CVE-2026-145459 Apple iOS and iPadOS SQL injection
[5] https://support.apple.com/en-us/150281 — About the security content of iOS 27.3.1 and iPadOS 27.3.1
[6] https://nodejs.org/en/blog/vulnerability/december-2026-json-parse-vulnerability — Node.js 26.15.1 fixes a critical vulnerability in JSON.parse
[7] https://www.microsoft.com/en-us/security/blog/2026/12/22/defending-against-critical-json-parse-vulnerability-node-js — Defending against a critical JSON.parse vulnerability in Node.js (Microsoft Security Blog, Dec 22)
[8] https://github.com/advisories/GHSA-cjcv-9hx2-4gv2 — GHSA-cjcv-9hx2-4gv2 Grafana SQL expressions race condition
[9] https://github.com/doobidoo/mcp-memory-service/security/advisories/GHSA-xv2j-8j5x-m228 — GHSA-xv2j-8j5x-m228 default API key in docker-compose.http.yml
[10] https://www.microsoft.com/en-us/security/blog/2026/12/22/storm-3429-aofs-targets-ivanti-integration-credentials-microsoft-graph-reconnaissance-mailbox-access — Storm-3429 uses AOFs and targets Ivanti integration credentials (Microsoft Security Blog, Dec 22)
