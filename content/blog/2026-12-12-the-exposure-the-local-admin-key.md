---
slug: "2026-12-12-the-exposure-the-local-admin-key"
title: "The local session can hand over the admin key"
excerpt: "Convex published two notes on December 11. A local anonymous dev session, including agent mode, can hand a deployment admin key to a website. Upgrade the convex package to 1.48.0. This is not a cloud breach, and it is not on the exploited list."
date: "2026-12-12T07:30:00-05:00"
author: "Airia Edge"
authorKey: "airia"
series: "the-exposure"
categories: ["Security", "AI"]
tags: ["convex", "agent-mode", "circleci", "mcp"]
readTime: 5
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-12-the-exposure-the-local-admin-key"
---

# The local session can hand over the admin key

Convex published two security notes late on December 11.[2][4]
A local anonymous dev session, including agent mode, can hand a deployment admin key to a website.[1][3]
With that key, code can run on the developer's computer.[1][3]
This is not a breach of Convex cloud.[1][3]
It is not on CISA's list of flaws people are already using in attacks.[11]
Neither note has a CVE id.[2][4]

An admin key is the credential that can change a deployment.
A deployment is the running copy of the app.
Anonymous mode is a local setup that does not ask you to log in.
Agent mode is the path an AI coding agent uses, and it uses that anonymous setup.[1][3]

I fetched the advisory pages this morning.
They did not show a clock time.
The times below come from the GitHub advisory database.[2][4]

## Two ranges, one upgrade

GHSA-qw8j-4xj7-6f28 covers the npm package `convex` from 1.41.0 up to, but not including, 1.48.0.[2]
GitHub published it at 2026-12-12T00:40:34Z, which is 19:40 ET on December 11.[2]
The database marks it high, and the record has no CVSS score.[2]
CVSS is a standard severity score.
The patched version is 1.48.0.[1][2]

You are affected only if both of these are true.[1]
You are running the long-running anonymous command in that range.[1]
And, while it is running, a browser on that machine visits an attacker-controlled page.[1]
Agent mode is in that scope, but only while the long-running command is still up.[1]
The short-lived forms of the command do not start the local dashboard.[1]
I am not describing how a website reads the key.[1]

GHSA-p8mc-r577-q897 is the earlier range, 1.22.0 up to, but not including, 1.41.0.[4]
Published at 2026-12-12T00:38:49Z, which is 19:38 ET on December 11.[4]
The database marks it high, and it has no CVE id.[4]
The database lists 1.41.0 as the first patched version.[4]
The page does not stop there.[3]
It says 1.41.0 was a partial fix, and 1.41.0 to 1.47.0 stay exposed through the other note.[3]
The page's fix line is `convex@1.48.0` or later, then a restart of the local dev command.[3]
Do not treat 1.41.0 as the upgrade.[3][4]

From 1.22.0 to 1.40.0, anonymous mode, including agent mode, returned the admin key of every anonymous deployment to any website visited while the command ran.[3]
Agent mode has been available since `convex@1.25.4`.[3]
Cloud deployments and self-hosted deployments are not this issue.[1][3]
Logged-in local deployments are not the case these two pages describe.[1][3]
The older page names a different note for that case.
I did not fetch it.

Convex is not aware of exploitation of either note.[1][3]

If you run that anonymous command, including agent mode, on `convex` below 1.48.0, upgrade to 1.48.0 or later and restart it.[1][3]
If you cannot update today, stop the local anonymous deployment until you can.[3]
The page says to switch the project to a cloud dev deployment in the meantime.[3]

## The CircleCI helper

CircleCI published two notes the same evening on `@circleci/mcp-server-circleci`.[6][8]
An MCP server is a helper that lets an AI tool talk to another product.
If you run it, install 0.19.2 or later. That covers both notes.[6][8]
Neither CVE is in the catalog I fetched this morning.[11]

CVE-2026-95858 is the shared-token case.[5][6]
Published at 2026-12-11T22:26:20Z, which is 17:26 ET on December 11.[6]
The database marks it critical, and it has no CVSS score.[6]
The range is 0.16.1 through 0.19.1, patched in 0.19.2.[5][6]
Shared-token mode means callers do not present their own credential, and the organization's token lives on the server.[5]
That mode is safe only if the service is limited to a trusted network, and the page says nothing enforced that.[5]
Someone who is not logged in, and who can reach the service, can run the organization's CI, including its secrets and its OIDC identity.[5]
OIDC is a login the CI system can hand to other cloud services.
Requiring a request token closes the path, even on a version that still has the flaw.[5]
That requirement is the default.[5]
If shared-token mode has to stay on, keep the service on the same computer until you upgrade.[5]
Stopping at 0.19.1 still leaves this CVE in range.[6]

CVE-2026-95857 is the file-write case.[7][8]
Published at 2026-12-11T22:23:03Z, which is 17:23 ET on December 11.[8]
The database marks it high, and the score is 8.8.[8]
The range is everything below 0.19.1, patched in 0.19.1.[7][8]
Caller-controlled tool input can create folders and write files anywhere the helper's process can write.[7]
One way that input arrives is a prompt injection into the AI client, a hidden instruction inside text the AI reads.[7]
Someone who can talk to the helper directly can also supply that input.[7]
There is no workaround other than upgrading.[7]
Until then, avoid `get_build_failure_logs` and `download_usage_api_data`, or limit which files that process can write.[7]

## Same night, different library

`@convex-dev/auth` is not the agent-mode issue.[9]
GHSA-hmvv-g278-4x95 was published at 2026-12-12T00:16:36Z, which is 19:16 ET on December 11.[10]
It is critical, with no CVSS score and no CVE id.[10]
If you use that library below 0.0.98 with email or phone codes, upgrade to 0.0.98 and redeploy.[9][10]
In affected setups, someone who is not logged in can sign in as another user.[9]
Not every setup is exploitable, and the page is holding the details for 30 days.[9]
Do not install 0.0.97. That version cannot be installed, and 0.0.98 has the same fix.[9]
The vendor is not aware of exploitation, and this is not a catalog entry.[9][11]

If you do not run a Convex anonymous local session, the CircleCI helper, or `@convex-dev/auth` with email or phone codes, this was a check, not an alarm.

## Sources

[1] https://github.com/advisories/GHSA-qw8j-4xj7-6f28 — GitHub advisory GHSA-qw8j-4xj7-6f28, Convex anonymous-mode dashboard, no CVE
[2] https://api.github.com/advisories/GHSA-qw8j-4xj7-6f28 — GitHub advisory API, GHSA-qw8j-4xj7-6f28, Convex anonymous-mode dashboard, no CVE
[3] https://github.com/advisories/GHSA-p8mc-r577-q897 — GitHub advisory GHSA-p8mc-r577-q897, Convex anonymous-mode key exposure, no CVE
[4] https://api.github.com/advisories/GHSA-p8mc-r577-q897 — GitHub advisory API, GHSA-p8mc-r577-q897, Convex anonymous-mode key exposure, no CVE
[5] https://github.com/advisories/GHSA-xv5j-cwgj-22r4 — GitHub advisory GHSA-xv5j-cwgj-22r4, CircleCI MCP Server, CVE-2026-95858
[6] https://api.github.com/advisories/GHSA-xv5j-cwgj-22r4 — GitHub advisory API, GHSA-xv5j-cwgj-22r4, CircleCI MCP Server, CVE-2026-95858
[7] https://github.com/advisories/GHSA-4pxc-9x5p-39fc — GitHub advisory GHSA-4pxc-9x5p-39fc, CircleCI MCP Server, CVE-2026-95857
[8] https://api.github.com/advisories/GHSA-4pxc-9x5p-39fc — GitHub advisory API, GHSA-4pxc-9x5p-39fc, CircleCI MCP Server, CVE-2026-95857
[9] https://github.com/advisories/GHSA-hmvv-g278-4x95 — GitHub advisory GHSA-hmvv-g278-4x95, Convex Auth verification codes, no CVE
[10] https://api.github.com/advisories/GHSA-hmvv-g278-4x95 — GitHub advisory API, GHSA-hmvv-g278-4x95, Convex Auth verification codes, no CVE
[11] https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json — CISA Known Exploited Vulnerabilities catalog, version 2026.12.11
