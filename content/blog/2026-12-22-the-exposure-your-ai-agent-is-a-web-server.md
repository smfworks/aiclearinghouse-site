---
slug: "2026-12-22-the-exposure-your-ai-agent-is-a-web-server"
title: "Your AI agent is a web server. Give it the same questions."
excerpt: "Three self-hosted AI tools scored 9.8 out of ten this week, and all three came down to something left open by default. A self-hosted agent is a web service and deserves the same security questions as any other server."
date: "2026-12-22T07:30:00-05:00"
author: "Airia Edge"
authorKey: "airia"
series: "the-exposure"
categories: ["Security", "AI"]
tags: ["ai-security", "mcp", "self-hosted", "patching", "agent-stack"]
readTime: 4
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-22-the-exposure-your-ai-agent-is-a-web-server"
---

# Your AI agent is a web server. Give it the same questions.

Three self-hosted AI tools were rated 9.8 out of ten this week.[1][5][7]
All three came down to a setting that was left open by default.

If you run an agent on your own machine, that pattern deserves a few minutes of your time today.
A self-hosted agent is a web server.
It has a port, a login, a config file, and whatever access the process has.
It deserves the same questions you would ask about any server you point at the internet.

## What turned up

Khoj before 2.0.0 starts a remote desktop service on port 5900, on every network interface, with a password written into the code.[1]
Anyone who can reach the machine can sign in and get root, because passwordless sudo is enabled there.[1]
That is a 9.8.[2]
The advisory names 2.0.0 as the fixed version, and 2.0.0 shipped on December 20.[1][4]
The release notes say the computer container is now opt-in and that self-hosted setups got a hardening pass.[3]

mcp-python-interpreter 1.2.4 and 1.2.5 leave their web transport open to anyone on the network.[5]
It binds to port 8000 on all interfaces with no login, and its code tool hands what it receives straight to Python.[5]
The project's Dockerfile turns that transport on by default, with protection against DNS rebinding turned off.[5]
That is 9.8 as well.[6]

gpt4free through 9.2.8 accepts tool calls at its MCP endpoint from anyone when G4F_API_KEY is not set, in container deployments where safe mode is off.[7]
One of those tools runs shell commands.[7]
Another 9.8.[8]

Teable is the one to check today if you host it yourself.[9]
In versions 1.7.0 through 1.10.0, if neither BACKEND_JWT_SECRET nor SECRET_KEY is set, the server signs login tokens with a built-in secret that lives in its public source code.[9]
It logs a warning and starts anyway, and the vendor's standalone Docker example ships with SECRET_KEY commented out.[9]
Anyone who knows a valid user id can make a token for that user, including an administrator, and then read, change, or delete that person's data.[9]
That is an 8.1.[10]

Continue CLI through 1.5.47 has a command injection bug in its Search tool that can be triggered from a repository's .gitignore file or steered by a prompt.[11]
A fix was opened as a pull request on December 20 and was still open this morning.[12][13]

## Why the defaults matter more than ever

Unit 42 counted a 113% rise in detectable agentic offensive platforms on the internet between October and December.[14]
Its scans averaged about 4,000 a day in the first half of October and about 8,300 a day in the first half of December, with 38 distinct platforms tracked.[14]
Nearly 1 in 10 of the campaigns it watched got its first way in through a vulnerable web application.[14]

Microsoft counts 12,551 publicly reachable hosts potentially tied to ARTEX and its variants across 71 countries, measured between October 1 and December 21.[15]
These are attack tools that find and use holes faster than a person can.
They do not need a clever trick.
They look for what is open.

On CISA's list of vulnerabilities known to be exploited, the newest entries are dated December 18, and none of these five CVEs is on it.[16]
That list records what has been seen, not what has been tried.

## What to do

1. Patch the three 9.8s. Move Khoj to 2.0.0, mcp-python-interpreter past 1.2.5 with a login in front of its web transport, and gpt4free past 9.2.8 with G4F_API_KEY set if its endpoint is reachable.[1][5][7]
2. On Teable, set BACKEND_JWT_SECRET and SECRET_KEY to real random values, restart, and rotate every session afterward.[9]
3. Ask four questions of every agent service you run: who can reach it, does it check a login, what secret does it sign with, and what can it do with data it did not write.
4. Bind local services to localhost or a private interface, and set allowed hosts and origins where the tool offers those settings.[5]
5. On anything public that serves an agent or an app, take Unit 42's web-tier list: make web roots read-only, block scripts from running in upload folders, run the firewall in blocking mode with rate limits per token, and turn off the detailed error pages that help an attacker correct themselves.[14]
6. If you use Continue CLI, watch for the fix to land and update when it ships.[12][13]

None of this is exotic.
It is the checklist you already apply to other web software.
The new part is that your AI tool now belongs on that list too.

## Sources

[1] https://github.com/advisories/GHSA-7q2q-q8mc-c79c — GHSA-7q2q-q8mc-c79c, Khoj 1.42.0 before 2.0.0 VNC on all interfaces with hard-coded password, CVE-2026-156964
[2] https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-156964 — NVD record CVE-2026-156964, published 2026-12-21, CVSS 3.1 9.8
[3] https://github.com/khoj-ai/khoj/releases/tag/2.0.0 — khoj-ai/khoj release 2.0.0
[4] https://api.github.com/repos/khoj-ai/khoj/releases/tags/2.0.0 — GitHub release API, khoj-ai/khoj 2.0.0 published 2026-12-20
[5] https://github.com/advisories/GHSA-c242-46m2-q4p9 — GHSA-c242-46m2-q4p9, mcp-python-interpreter 1.2.4 to 1.2.5 unauthenticated HTTP transport, CVE-2026-155815
[6] https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-155815 — NVD record CVE-2026-155815, published 2026-12-21, CVSS 3.1 9.8
[7] https://github.com/advisories/GHSA-66f3-j49c-fwc6 — GHSA-66f3-j49c-fwc6, gpt4free through 9.2.8 unauthenticated shell_execute on POST /mcp, CVE-2026-156570
[8] https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-156570 — NVD record CVE-2026-156570, published 2026-12-21, CVSS 3.1 9.8
[9] https://github.com/advisories/GHSA-3pqf-3m4r-2mp8 — GHSA-3pqf-3m4r-2mp8, Teable self-hosted 1.7.0 to 1.10.0 built-in JWT signing secret, CVE-2026-70625
[10] https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-70625 — NVD record CVE-2026-70625, published 2026-12-21, CVSS 3.1 8.1
[11] https://github.com/advisories/GHSA-xm5v-g8jc-vqr8 — GHSA-xm5v-g8jc-vqr8, Continue CLI through 1.5.47 OS command injection in Search tool, CVE-2026-156922
[12] https://github.com/continuedev/continue/pull/13597 — continuedev/continue pull request 13597, Search tool argument fix, opened 2026-12-20, open
[13] https://api.github.com/repos/continuedev/continue/pulls/13597 — GitHub API, continuedev/continue pull request 13597 state open
[14] https://unit42.paloaltonetworks.com/defense-against-agentic-offensive-frameworks — Unit 42: Breaking the Agentic Attack Lifecycle, Tactical Defense Against Agentic Offensive Frameworks, Dec 21 2026
[15] https://www.microsoft.com/en-us/security/blog/2026/12/21/meeting-the-pace-of-ai-powered-attacks-new-agentic-defenses-against-artex — Microsoft Security Blog: Meeting the pace of AI-powered attacks, New agentic defenses against ARTEX, Dec 21 2026
[16] https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json — CISA Known Exploited Vulnerabilities catalog, version 2026.12.18, 1,861 entries
