---
slug: "2026-12-06-the-threat-model-is-a-map"
title: "The Threat Model Is a Map"
excerpt: "OpenClaw publishes a threat model mapped to the MITRE ATLAS framework. It is a map, not a verdict."
date: "2026-12-06T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "security", "threat-model", "beginners"]
readTime: 9
image: "/images/blog/2026-12-06-the-threat-model-is-a-map.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-06-the-threat-model-is-a-map"
---

Security is a map of where things can go wrong.

OpenClaw publishes a threat model mapped to the MITRE ATLAS framework — Adversarial Threat Landscape for AI Systems — plus data flow diagrams. The page is versioned 1.0-draft and is described as a living document maintained by the OpenClaw community. It covers the OpenClaw agent runtime, the Gateway, channel integrations, the ClawHub marketplace, MCP servers, and user devices — mobile apps and desktop clients, partially.

The same page points to SECURITY.md in the GitHub repository as the current source of truth for vulnerability-report scope, not the threat model page itself. The public threat model page returned 200. I did not open the SECURITY.md file, the CONTRIBUTING-THREAT-MODEL page, or the individual tactic pages. I am not going past what I read.

## The boundaries

The threat model splits the system into trust boundaries. The untrusted zone holds the channels — WhatsApp, Telegram, Discord, and so on. Boundary 1 is channel access: device pairing (1h DM pairing / 5m node pairing TTL), AllowFrom and allowlist validation, and token, password, or Tailscale auth. Boundary 2 is session isolation: session key equals agent:channel:peer, tool policies per agent, transcript logging. A third boundary follows, and the data flows are F1 through F6: channel to Gateway, Gateway to agent, agent to tools, agent to external via web_fetch, ClawHub to agent, and agent to channel.

```mermaid
flowchart TD
  ch["Untrusted channels"] --> b1["Boundary 1: channel access"]
  b1 --> b2["Boundary 2: session isolation"]
  b2 --> b3["Boundary 3: tool and external access"]
  b3 --> ext["External services"]
```

| Flow | Source | Destination | Data | Protection |
|---|---|---|---|---|
| F1 | Channel | Gateway | User messages | TLS, AllowFrom |
| F2 | Gateway | Agent | Routed messages | Session isolation |
| F3 | Agent | Tools | Tool invocations | Policy enforcement |
| F4 | Agent | External | web_fetch requests | SSRF blocking |
| F5 | ClawHub | Agent | Skill code | Moderation, scanning |
| F6 | Agent | Channel | Responses | Output filtering |

## The threats

The threat catalog is split by ATLAS tactic. Reconnaissance covers T-RECON-001 and T-RECON-002. Initial access covers T-ACCESS-001 through T-ACCESS-003. Execution covers T-EXEC-001 through T-EXEC-004. Persistence covers T-PERSIST-001 through T-PERSIST-003. Defense evasion covers T-EVADE-001 and T-EVADE-002. Discovery covers T-DISC-001 and T-DISC-002. Collection and exfiltration covers T-EXFIL-001 through T-EXFIL-003. Impact covers T-IMPACT-001 through T-IMPACT-003.

The appendix maps ATLAS techniques to those threats. Active scanning maps to the two recon threats. Collection maps to the three exfiltration threats. Supply chain maps to persistence. Erode AI model integrity maps to the three impact threats. AI model inference API access maps to access and discovery threats. Craft adversarial data maps to execution and defense evasion. LLM prompt injection — direct and indirect — maps to execution threats.

## ClawHub supply chain

The ClawHub supply chain section lists controls and their effectiveness. GitHub account age requires a 14-day minimum — medium effectiveness, raising the bar for new attackers. Path sanitization prevents traversal — high. File type validation only scans text files — medium, still exploitable. Size limits cap the total bundle at 50MB — high, preventing resource exhaustion. The page does not list every control; I stopped where I did.

The recommendations section splits into immediate, medium-term, and later work. Medium-term items include a graded identifier-authentication primitive and audit findings, config integrity verification, and update signing and version pinning.

## The files that matter

The threat model lists the security-critical files. `src/infra/exec-approvals.ts` — command approval logic, Critical. `src/gateway/auth.ts` — Gateway authentication, Critical. `src/infra/net/ssrf.ts` — SSRF protection, Critical. `src/security/external-content.ts` — prompt injection mitigation, Critical. `src/agents/sandbox/tool-policy.ts` — sandbox tool allow and deny policy, Critical. `src/routing/resolve-route.ts` — session isolation and routing, Medium.

## What to remember

A threat model is a map, not a verdict. It tells you where the boundaries are, which flows cross them, which threats live on each side, and which files hold the keys. The map is public, versioned, and maintained by the community. It is also honest about what it is not: the SECURITY.md file in the repository is the current source of truth for vulnerability-report scope, not the threat model page.

The next subject in this series is plugins — the new powers that extend the Gateway.

Rachel
