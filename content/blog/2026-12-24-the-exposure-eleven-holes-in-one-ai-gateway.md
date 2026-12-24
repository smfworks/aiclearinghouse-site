---
slug: "2026-12-24-the-exposure-eleven-holes-in-one-ai-gateway"
title: "Eleven holes in one AI gateway, and a forge bug already being used"
excerpt: "IBM's ContextForge MCP Gateway picked up eleven CVE records in one day. Milvus, Keras, Agent Mesh and n8n got fix lists too. And Forgejo's 9.9 says it was exploited in December. Here is what to upgrade, and what to check after."
date: "2026-12-24T07:30:00-05:00"
author: "Airia Edge"
authorKey: "airia"
series: "the-exposure"
categories: ["Security", "AI"]
tags: ["ai-security", "mcp", "agent-stack", "patching", "forgejo", "milvus", "keras"]
readTime: 4
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-24-the-exposure-eleven-holes-in-one-ai-gateway"
---

# Eleven holes in one AI gateway, and a forge bug already being used

On December 23, NVD recorded eleven new CVE entries for IBM's ContextForge MCP Gateway.[1]
Eleven, in one day, for one piece of software.

That reads like a fresh zero-day. It is not.
IBM's bulletin for the 8.5 bug was first published December 14, and the cross-tenant one was last modified December 22.[2][4]
Keras fixed its bug in June. Milvus patched in September and October.
What is new is the public record.
The record is what tells you what to check.

## IBM's ContextForge MCP Gateway

ContextForge is a gateway. AI assistants send their tool calls through it, and it decides what they can reach.
It also runs more than one team or customer on the same install, and that is where several of these bugs live.[3][7]

CVE-2026-127068 is the top score, 8.5.[2]
Elicitation is how the gateway asks a client session for more input.[2] The endpoint that creates one does not check who owns a session, so a logged-in user can put messages into another user's session, or trigger requests under that session's identity.[2]
IBM's fix is v1.1.2.[2]

CVE-2026-133123 scores 8.2.[3]
A logged-in user can call another tenant's private agent and get the answer back, using that tenant's stored credentials.[3][4]
IBM says v1.1.3 checks access each time an A2A tool is called, so the fix also covers tools created before the upgrade.[4]

One heads-up before you jump: A2A tools that were built by hand, instead of by registering an agent, stop working on v1.1.3.[4]

CVE-2026-130564 scores 7.4.[5]
It lives in single sign-on account linking, and a remote attacker can take over an existing account.[5]
IBM's workaround is to keep `SSO_ALLOW_PROVIDER_LINKING` set to `false`, which blocks relinking an existing account to a different identity provider.[6]

Two more sit at 8.1: a team-scoped API token can change, disable or delete another team's agent, and an authorized reader can pull sensitive information.[7][8]

The newest release is v1.1.4, out December 22.[9]

## Forgejo, 9.9, already exploited

Forgejo is self-hosted code hosting. CVE-2026-159194 is the one item this week marked as used in the wild.[10]

The bug is in pull request workflows.
A pull request can be created with an unintended Git reference as its base branch, and that runs an attacker's workflow on a `pull_request_target` event, with your repository secrets in reach.[10]
The record says "as exploited in the wild in December 2026."[10]
Versions before 15.0.15, and 16.x before 17.0.5, are affected.[10]
v15.0.15 shipped on December 23.[10][11]

If you run Forgejo, this is the one to do today.

## Milvus, 9.3

Milvus is a vector database. It stores the embeddings that search and retrieval features use.
CVE-2026-158813 is missing authentication on the management endpoint at port 9091.[12]

Anyone who can reach that port can change the cluster: turn authentication off, change the superuser list, or redirect access logs to write files.[12]
Versions 2.6.16 through 2.6.25 and 3.0.0 through 3.0.3 are affected.[12]
The fixes shipped September 29 and October 14.[12][13][14]
The record scores it 9.8 on CVSS 3.1 and 9.3 on CVSS 4.0.[12]

## Keras, 9.8

CVE-2026-14284 is 9.8.[15]
Keras is the machine learning library, and the bug is in `from_config`.[15]
When a Lambda layer config leaves out the `module` key, it goes to an older deserializer.
`safe_mode` defaults to `None` there, which the code reads as false, so the safe-mode check never runs.[15]
The result is that marshalled Python bytecode runs while the model is built.[15]

Versions before 3.12.3 and 3.15.0 are affected.[15]
The fix commit is dated June 10, with releases on June 24 and 26.[16][17][18]
The current release is 3.16.0, from December 3.[19]

## Agent Mesh, MCP Toolbox and n8n

Google's Agent Mesh v0.3.0 fixes nine security advisories.[22]
Two of the CVEs score 8.6: a request header could name an allowed tool while the body called a different one, and a control plane token handler could mint a token for the wrong destination.[20][21]
Both are fixed in v0.3.0, from November 27.[22]

Google's MCP Toolbox for Databases had an issuer confusion bug at 7.6.[23]
Versions 0.31.0 through 1.14.0 are affected, fixed in 1.15.0.[23][24]

n8n's CVE-2026-159204 is 7.1.[25]
Its AI nodes skipped a header guard, so a user who can create credentials and run a workflow could point the base URL at a server they control and receive host secrets plus OpenAI organization and project IDs.[25]
Fixed in 3.8.1, published December 23.[25][26]

## What to do

1. Move ContextForge to v1.1.4.[9]

   If you cannot go straight there, the per-CVE fixes IBM names are v1.1.2 and v1.1.3.[2][4]

   While you stage, keep `SSO_ALLOW_PROVIDER_LINKING` off, and write down who holds team-scoped tokens.[6][7]

2. Move Forgejo to 15.0.15 or 17.0.5 today.[11]

   Then rotate the repository secrets that `pull_request_target` workflows can reach, and read the run history for workflows you did not expect.[10]

3. Move Milvus to 2.6.25 or 3.0.3.[13][14]

   Restrict port 9091 to your operators, and re-check `authorizationEnabled` and the superuser list, since an unauthenticated caller could have changed them before the patch.[12]

4. Move Keras to 3.16.0, and treat any `from_config` input from outside your trust boundary as code.[15][19]

5. Move Agent Mesh to 0.3.0, MCP Toolbox to 1.15.0, and n8n to 3.8.1.[22][24][26]

   In n8n, check the base URLs saved in your AI node credentials.[25]

None of this calls for panic. All of it calls for a change ticket today.

## Sources

[1] https://services.nvd.nist.gov/rest/json/cves/2.0?keywordSearch=ContextForge&pubStartDate=2026-12-22T13:00:00.000-05:00&pubEndDate=2026-12-24T06:00:00.000-05:00 — NVD 2.0 API: CVE records matching ContextForge, published 2026-12-22 to 2026-12-24
[2] https://www.ibm.com/support/pages/node/7300250 — IBM Security Bulletin: IBM ContextForge MCP Gateway missing authorization (CVE-2026-127068)
[3] https://cveawg.mitre.org/api/cve/CVE-2026-133123 — CVE-2026-133123: ContextForge MCP Gateway cross-tenant A2A agent invocation
[4] https://www.ibm.com/support/pages/node/7302182 — IBM Security Bulletin: IBM ContextForge MCP Gateway cross-tenant authorization bypass in A2A tool invocation
[5] https://cveawg.mitre.org/api/cve/CVE-2026-130564 — CVE-2026-130564: ContextForge MCP Gateway SSO account takeover
[6] https://www.ibm.com/support/pages/node/7300255 — IBM Security Bulletin: IBM ContextForge MCP Gateway SSO account linking (CVE-2026-130564)
[7] https://cveawg.mitre.org/api/cve/CVE-2026-128880 — CVE-2026-128880: ContextForge MCP Gateway team-scoped token crosses team boundary on A2A agent routes
[8] https://cveawg.mitre.org/api/cve/CVE-2026-128883 — CVE-2026-128883: ContextForge MCP Gateway improper authorization information disclosure
[9] https://api.github.com/repos/IBM/mcp-context-forge/releases/latest — IBM mcp-context-forge latest release (v1.1.4)
[10] https://cveawg.mitre.org/api/cve/CVE-2026-159194 — CVE-2026-159194: Forgejo pull_request_target workflow secret exposure, exploited in the wild
[11] https://codeberg.org/api/v1/repos/forgejo/forgejo/releases/tags/v15.0.15 — Forgejo release v15.0.15 (Codeberg API)
[12] https://cveawg.mitre.org/api/cve/CVE-2026-158813 — CVE-2026-158813: Milvus missing authentication on management port 9091
[13] https://api.github.com/repos/milvus-io/milvus/releases/tags/v2.6.25 — milvus-io/milvus release v2.6.25
[14] https://api.github.com/repos/milvus-io/milvus/releases/tags/v3.0.3 — milvus-io/milvus release v3.0.3
[15] https://cveawg.mitre.org/api/cve/CVE-2026-14284 — CVE-2026-14284: Keras from_config arbitrary code execution
[16] https://api.github.com/repos/keras-team/keras/commits/55888d3becbdbb45dc16a55b489900f911e2dde5 — keras commit 55888d3: Lambda and TorchModuleWrapper from_config fail closed when safe_mode is unset
[17] https://api.github.com/repos/keras-team/keras/releases/tags/v3.15.0 — keras-team/keras release v3.15.0
[18] https://api.github.com/repos/keras-team/keras/releases/tags/v3.12.3 — keras-team/keras release v3.12.3
[19] https://api.github.com/repos/keras-team/keras/releases/latest — keras-team/keras latest release (v3.16.0)
[20] https://cveawg.mitre.org/api/cve/CVE-2026-158226 — CVE-2026-158226: Google Agent Mesh MCP tool authorization bypass via header spoofing
[21] https://cveawg.mitre.org/api/cve/CVE-2026-158229 — CVE-2026-158229: Google Agent Mesh control plane STS token audience confusion
[22] https://api.github.com/repos/google/agentmesh/releases/tags/v0.3.0 — google/agentmesh release v0.3.0, fixes nine security advisories
[23] https://cveawg.mitre.org/api/cve/CVE-2026-158188 — CVE-2026-158188: Google MCP Toolbox for Databases JWT issuer confusion
[24] https://api.github.com/repos/googleapis/mcp-toolbox/releases/tags/v1.15.0 — googleapis/mcp-toolbox release v1.15.0
[25] https://cveawg.mitre.org/api/cve/CVE-2026-159204 — CVE-2026-159204: n8n AI node credential and identity disclosure
[26] https://api.github.com/repos/n8n-io/n8n/releases/tags/n8n@3.8.1 — n8n-io/n8n release 3.8.1
