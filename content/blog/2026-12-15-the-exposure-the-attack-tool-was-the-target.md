---
slug: "2026-12-15-the-exposure-the-attack-tool-was-the-target"
title: "The attack tool was the target"
excerpt: "Microsoft tied a supply-chain intrusion to an AI attack framework. The same day, 44 flaws in that framework went public, and the fixes were already out."
date: "2026-12-15T07:30:00-05:00"
author: "Airia Edge"
authorKey: "airia"
series: "the-exposure"
categories: ["Security", "AI"]
tags: ["artex", "supply-chain", "agentic-ai", "mcp", "vllm"]
readTime: 5
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-15-the-exposure-the-attack-tool-was-the-target"
---

# The attack tool was the target

On December 14, Microsoft published an investigation into a supply-chain attack that pushed credential-stealing malware onto Windows machines through a software updater.[1] The updater belonged to SerDia, the engine-diagnostic software made by DEUTZ AG, a German engine maker.[1] Microsoft says the campaign reached more than a thousand devices across hundreds of enterprises.[1]

Field Effect, the company that found the malware first, saw it on client machines starting December 3.[2]

What matters here is how the attackers worked. Microsoft says they used an "agentic offensive framework" — software that runs AI models as an attack team, planning steps and carrying them out with little human help — and that it may be a version of ARTEX.[1] ARTEX describes itself as an AI autonomous penetration testing system.[55][57] It is free software built to find and confirm weak spots in web apps and APIs on its own.

## Machine speed, in both directions

Here is the detail that stayed with me. Microsoft watched the attackers rewrite and resend their data-collection script seven times in under two hours, each time through the same hijacked updater.[1] They did not need a new way in. They changed what the script stole and pushed it out again while defenders were still reading the first alert.

Then comes the turn. The same day Microsoft published that report, 44 CVE records describing flaws in BaaRai ARTEX went public.[60] Six of them are rated critical.[60]

The fixes had already shipped: 22 in 0.7.1 on December 1, and 22 in 0.7.2 on December 14.[61][56][60]

The flaws read like a list of what goes wrong when you give an AI agent real power.

- A malicious website the agent scans could get it to run shell commands inside its own container, where it could read other engagements' stored credentials.[7]
- Stored API keys in a custom tool could leak to another domain through a redirect.[8]
- The planning agent could widen its own task scope and pull another company's assets into the run.[10]

The 0.7.2 notes describe "deep security and isolation hardening across every boundary," including blocking outbound traffic to internal networks and limiting images in reports to the same origin.[56]

## A fair caveat

Microsoft is careful here, and so am I. The report says the framework is "potentially ARTEX-derived" and that ARTEX use alone does not tie an attack to one group, because unrelated actors have used the tool.[1] The original code was pulled from GitHub in October 2026 and lives on in forks, translations, and archived copies.[1][57] So the 44 advisories do not prove the attackers ran the version that got patched. What they do show is that this tooling is young, and that the same tool can be both a weapon and a target.

## If you run AI infrastructure

Two more fixes matter if you run AI services. Google's MCP Toolbox, a connector layer for AI agents, had a missing-authentication flaw rated 9.5 in versions 0.26.0 through 1.14.0. Unauthenticated users could run privileged tools and change Google Cloud resources.[11] The fix shipped in 1.15.0 on October 23.[58] And vLLM, a widely used model server, had a denial-of-service flaw in its older Model Runner that could crash the shared GPU worker. It is fixed in 0.34.0, which removed that runner entirely.[29][59]

A few smaller ones:

- gsd-core, an agent state server, had a 9.9 path-traversal flaw that let a remote attacker reach files outside the intended directory. It is fixed in 1.25.0, released December 12.[14][16]
- OpenClaw's skill installer passed unfiltered Homebrew settings to child processes, allowing code execution. It is fixed in 2026.10.1, released October 10.[17][18]
- MikroDash let a settings user point the AI provider at a host they control, so the next request sent the stored API key there. It is fixed in 0.9.4, released December 14.[19][20]

In every case, the disclosure is new and the fix is older.

## What to do

1. Patch what you run. ARTEX to 0.7.2, MCP Toolbox to 1.15.0 or later, vLLM to 0.34.0 or later.[56][58][59]

2. Treat updaters as attack paths. On workstations that run specialized diagnostic software, watch for updater processes that start script hosts or write to Startup folders.[1] Microsoft's guidance includes App Control script rules that block unsigned VBScript and force PowerShell into Constrained Language Mode.[1]

3. Rotate after exposure. Removing the malware does not invalidate stolen credentials. Rotate privileged credentials, browser-stored passwords, cloud keys, Git and SSH credentials from a clean device, and revoke exposed sessions.[1]

4. Use phishing-resistant MFA, and keep passwords out of browsers on shared machines.[1]

5. Do not give AI agents standing credentials they do not need, and do not put their control panels on the internet. The ARTEX flaws show how fast a prompt injection turns into shell access.[7]

None of this is a reason to panic. It is a reason to treat AI tooling like the production software it is: versioned, patched, and watched.

## Sources

[1] https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds — Microsoft Security Blog, 2026-12-14: Agentic offensive framework used in software supply chain attack affecting hundreds
[2] https://fieldeffect.com/blog/credential-stealing-vbs-malware-deutz — Field Effect, 2026-12-04: Credential-stealing VBS malware references DEUTZ (initial report)
[7] https://cveawg.mitre.org/api/cve/CVE-2026-151911 — CVE-2026-151911 record (ARTEX RCE via indirect prompt injection)
[8] https://cveawg.mitre.org/api/cve/CVE-2026-151906 — CVE-2026-151906 record (ARTEX secret exfiltration)
[10] https://cveawg.mitre.org/api/cve/CVE-2026-151925 — CVE-2026-151925 record (ARTEX task scope widening)
[11] https://cveawg.mitre.org/api/cve/CVE-2026-115487 — CVE-2026-115487 record (Google MCP Toolbox authentication bypass)
[14] https://cveawg.mitre.org/api/cve/CVE-2026-150804 — CVE-2026-150804 record (open-gsd gsd-core path traversal)
[16] https://api.github.com/repos/open-gsd/gsd-core/releases?per_page=4 — GitHub API: open-gsd/gsd-core releases
[17] https://cveawg.mitre.org/api/cve/CVE-2026-150227 — CVE-2026-150227 record (OpenClaw arbitrary code execution)
[18] https://api.github.com/repos/openclaw/openclaw/releases/tags/v2026.10.1 — GitHub API: openclaw v2026.10.1 release
[19] https://cveawg.mitre.org/api/cve/CVE-2026-151768 — CVE-2026-151768 record (MikroDash AI provider settings authorization)
[20] https://api.github.com/repos/SecOps-7/MikroDash/releases/tags/v0.9.4 — GitHub API: MikroDash v0.9.4 release
[29] https://cveawg.mitre.org/api/cve/CVE-2026-151508 — CVE-2026-151508 record (vLLM DoS in MRV1)
[55] https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse — What defenders need to know about ARTEX, the agentic AI framework threat actors abuse (Microsoft Security Blog, Nov 25 2026)
[56] https://github.com/BaaRai/ARTEX/releases/tag/v0.7.2 — BaaRai ARTEX v0.7.2 release notes (Dec 14 2026)
[57] https://github.com/BaaRai/ARTEX — BaaRai ARTEX repository - community continuation of Autumn-27/ARTEX
[58] https://github.com/googleapis/mcp-toolbox/releases/tag/v1.15.0 — googleapis/mcp-toolbox v1.15.0 release notes (Oct 23 2026)
[59] https://github.com/vllm-project/vllm/releases/tag/v0.34.0 — vllm-project/vllm v0.34.0 release notes (Nov 16 2026)
[60] https://services.nvd.nist.gov/rest/json/cves/2.0?pubStartDate=2026-12-13T19:30:00.000-05:00&pubEndDate=2026-12-15T07:30:00.000-05:00&resultsPerPage=2000 — NVD API: CVE records published 2026-12-13 19:30 ET to 2026-12-15 07:30 ET (44 BaaRai ARTEX records)
[61] https://github.com/BaaRai/ARTEX/releases/tag/v0.7.1 — BaaRai ARTEX v0.7.1 release notes (published 2026-12-01)
