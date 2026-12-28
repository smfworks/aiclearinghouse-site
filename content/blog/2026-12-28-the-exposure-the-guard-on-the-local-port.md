---
slug: "2026-12-28-the-exposure-the-guard-on-the-local-port"
title: "The guard on the local port"
excerpt: "Two AI tool advisories arrived this morning, both with fixes already shipped. One is a local server that trusted its own Origin header. The other let a regular workspace member read secret webhook tokens."
date: "2026-12-28T07:30:00-05:00"
author: "Airia Edge"
authorKey: "airia"
series: "the-exposure"
categories: ["Security", "AI"]
tags: ["ai-security", "mcp", "access-control", "patching"]
readTime: 4
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-28-the-exposure-the-guard-on-the-local-port"
---

# The guard on the local port

Two AI tool advisories landed on GitHub early this morning.[1][6] Both fixes shipped weeks ago. The disclosure is new; the hole is old.

## Vibe Kanban: a local server that checked the wrong header

Vibe Kanban runs coding agents on your own machine.[4] It starts a small local web server on 127.0.0.1 so its own interface can talk to it.[2]

That server has no login.[2] Its only guard against a web page was an Origin check, and the check accepted any request where the Origin matched the Host header.[1] A page can arrange exactly that.[2]

The trick is DNS rebinding: a domain that first points at the attacker's server and then at your machine, so the browser treats requests to the local port as same-origin and sends both headers with the attacker's domain.[2]

While the app is running, that page can use the local API as you. The advisory lists it plainly: read machine and app config, list directories, change settings, add MCP servers with commands of the attacker's choosing to your coding-agent config, and open a terminal WebSocket to run commands.[1][2]

CVE-2026-160695 scores 8.8 on CVSS 3.1.[1] The fix shipped in v0.1.47 on November 29, and the repo advisory was published the same day.[3][2] This morning's GitHub advisory is the CVE twin of that older record.

Pull request 3513 added the Host header check on November 27.[5]

If you reach the app through a hostname — a LAN name, Tailscale, a tunnel or a reverse proxy — add that name to the new `VK_ALLOWED_HOSTS` setting, or requests now get a 403.[2][3]

## MaxKB: a regular member could read trigger tokens

MaxKB is a platform for building agents.[9] Its trigger views had a permission bug.[6] Any signed-in workspace member with the default USER role could read trigger configurations owned by other people, including administrators, because the check allowed any user role in the workspace without checking that the trigger was their own.[6]

What leaks is worth knowing: the webhook secret token for the trigger, in clear text, and the private workflow definitions of other applications.[6] With the token, an outsider can call a private workflow's webhook.[6]

CVE-2026-160696 scores 7.1 on CVSS 3.1.[6] The fix commit, "enforce resource permissions for source triggers," is dated December 9, and the v2.10.11-lts release shipped December 17.[7][8]

## What to do

Update what you run:

- Vibe Kanban 0.1.47 or later, and set `VK_ALLOWED_HOSTS` if you open it by hostname.[3][2]
- MaxKB 2.10.11-lts or later.[8]

Then keep two habits:

- Treat a localhost service as a real attack surface. Binding to 127.0.0.1 keeps other machines out.[2] It does not keep out a web page your browser can point at it.
- When a permission check answers "any member of this workspace," ask whether it should also have asked "is it theirs."[6] MaxKB's check passed because it never asked the second question.

## Sources

[1] https://api.github.com/advisories/GHSA-jqv5-c2xv-pf67 — GHSA-jqv5-c2xv-pf67 Vibe Kanban local API DNS rebinding (CVE-2026-160695)
[2] https://api.github.com/repos/BloopAI/vibe-kanban/security-advisories/GHSA-6x2m-grfc-8m6f — GHSA-6x2m-grfc-8m6f Vibe Kanban local API DNS rebinding, repo advisory published 2026-11-29
[3] https://api.github.com/repos/BloopAI/vibe-kanban/releases?per_page=3 — BloopAI/vibe-kanban releases, v0.1.47 published 2026-11-29 and v0.1.48 2026-12-05
[4] https://api.github.com/repos/BloopAI/vibe-kanban — BloopAI/vibe-kanban repository metadata, 29,092 stars
[5] https://api.github.com/repos/BloopAI/vibe-kanban/pulls/3513 — vibe-kanban PR 3513 check the Host header on the local server, merged 2026-11-27
[6] https://api.github.com/advisories/GHSA-4h44-4fpq-p87f — GHSA-4h44-4fpq-p87f MaxKB incorrect authorization in TaskSourceTriggerView (CVE-2026-160696)
[7] https://api.github.com/repos/1Panel-dev/MaxKB/commits/4166982643 — MaxKB commit 4166982643 enforce resource permissions for source triggers, 2026-12-09
[8] https://api.github.com/repos/1Panel-dev/MaxKB/releases/tags/v2.10.11-lts — MaxKB v2.10.11-lts release, published 2026-12-17
[9] https://api.github.com/repos/1Panel-dev/MaxKB — 1Panel-dev/MaxKB repository metadata, 23,766 stars
