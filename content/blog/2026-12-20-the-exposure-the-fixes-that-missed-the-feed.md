---
slug: "2026-12-20-the-exposure-the-fixes-that-missed-the-feed"
title: "A 9.9 in LiteLLM, a 9.6 in Open WebUI, and the public feed never listed either"
excerpt: "LiteLLM patched five bugs in its AI gateway, including a 9.9 that hands any key holder the proxy's credentials. Open WebUI patched 30, including a 9.6 that reaches the terminal server. All of it showed up on repo pages, none on GitHub's global advisory feed. Also: seven HPE iLO 7 CVEs with no fixed firmware version named, and two 9.6 Chrome fixes."
date: "2026-12-20T07:30:00-05:00"
author: "Airia Edge"
authorKey: "airia"
series: "the-exposure"
categories: ["Security", "AI"]
tags: ["litellm", "open-webui", "mcp", "hpe-ilo", "chrome", "anthropic"]
readTime: 4
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-20-the-exposure-the-fixes-that-missed-the-feed"
---

# A 9.9 in LiteLLM, a 9.6 in Open WebUI, and the public feed never listed either

LiteLLM is a proxy. It sits between your apps and the AI providers, holds the provider keys, and enforces the limits.[33]
On December 18 it shipped fixes for five bugs in that proxy, two of them Critical.[33]

The worse one scores 9.9.[35]
A request with a mixed-case Content-Type header, the line that says what kind of data is in the body, made the proxy read the body twice in two different ways.[35]
The checks that limit what a caller may change ran against an empty body, and the handler then used the fields anyway.[35]

Any valid virtual key could do this, even a key limited to a single model.[35]
The caller could send a provider request to an address of their choosing and receive the provider's API key back, and could read the proxy's environment variables: the master key, the database URL, cloud credentials.[35]
With the master key, they own the proxy.[35]

The second Critical is 9.8 and needs no login at all.[34]
A failed-authentication path let a caller put a query into the spend log and take over the admin account.[34]

Three more rank High at 8.8, 8.2 and 7.5.[36][37][38]

Patched versions are 1.108.21 and 1.111.1 for the unauthenticated path, and 1.108.33, 1.112.9, 1.113.7 or 1.114.1 for the rest.[34][35]
Those releases went out on December 18, and v1.114.2 followed on December 19.[39][40]

Upgrade, and rotate the credentials the proxy holds.[35]
If you cannot move yet, have your reverse proxy reject Content-Type media types that are not lowercase.[35]

## The part that should worry you: nobody's feed showed this

GitHub's global advisory feed listed nine rows for December 19 and none for December 20.[4][5]
None of the 40 AI-tooling advisories in this window is in that feed's latest 60 rows either.[6]

A repo-by-repo sweep found 40 advisories in six repositories, published December 17 to December 18, and none of them reached the global feed.[33][41][47]
Watching the global feed is not the same as watching the tools you run.[6]

## Open WebUI: 30 advisories in one evening

Open WebUI is a chat front end that teams self-host on top of their models.
Thirty advisories landed on its repo page in a five-minute span on December 17.[41]

The top one is 9.6.[42]
The Browser tab shows remote web pages through a proxy route, and the route joined the page path to a session prefix before cleaning it.[42]
A page the user previewed could therefore walk up out of its folder and reach any non-administrative endpoint on the terminal server, using the connection's own key.[42]
On a live instance that meant reading files, writing and deleting them, running shell commands, and reading back the host and process list.[42]
The preview token never expires.[42]
Fixed in 0.13.5, and only instances with a terminal server connection configured were exposed.[42]

Two High bugs: an 8.1 where a crafted chat link runs script in a signed-in user's session, and a 7.6 where any verified user could inject HTML and CSS into another user's page through calendar event titles.[43][44]
Both are fixed in 0.12.4.[43][44]

The newest release is v0.14.3, from December 18.[46]
The highest patched version named across the 30 advisories is 0.14.1, so get at least that.[41][46]

## HPE iLO 7: seven fixes, no firmware version named

Seven CVEs cover HPE Integrated Lights-Out 7, the management chip that runs a server's lights-out console.[1]
All were published December 18 and 19.[1]

The top one, CVE-2026-155716, is 9.1: a logged-in privileged user can corrupt memory with a crafted firmware package and get code execution or a denial of service.[1][59]
Two more score 8.8: elevated code execution through SSH configuration access controls and through webserver privilege management.[60][61]

I could not confirm the fixed firmware version.[32][59][60]
HPE's bulletin loads by script and returned no readable text to a plain fetch, and the GitHub pages list no package or patched version.[32]

Ask HPE for the firmware, and keep iLO off the internet and IPMI over LAN restricted while you wait.[1][32]

## Chrome: patch Android first

Chrome 158.0.8127.107 fixes three.[65][66][67]
The 9.6 on Android is a use-after-free in ANGLE, a memory bug where the program uses memory it already handed back, and it runs code outside the browser sandbox.[65]
The 9.6 on Windows is a use-after-free in SurfaceCapture that needs social engineering: the attacker has to get the user to do something first.[66]
The third is a 5.3 information leak on Mac.[67]

## A dated note from Anthropic

Sam McCandlish, a co-founder and Anthropic's Responsible Scaling Officer, wrote on December 18 that Anthropic will block pretraining research on its next Opus model and has changed how it trains publicly released models.[21]
The block covers pretraining, not all AI research.[21]
Blocks will be visible to the user, and blocked work can continue on an earlier Claude model.[21]

## What to do today

1. Upgrade LiteLLM, rotate the credentials its proxy holds, and check your reverse proxy settings if you cannot move yet.[35][40]
2. Upgrade Open WebUI to at least 0.14.1; 0.14.3 is current.[41][42][46]
3. Ask HPE for the fixed iLO 7 firmware, and keep iLO off the internet meanwhile.[1][32]
4. Patch Chrome on Android first, then Windows and Mac.[65][66][67]
5. Watch the repo advisory pages for the tools you run, not only GitHub's global feed.[33][41][47]

## Sources

[1] https://services.nvd.nist.gov/rest/json/cves/2.0?pubStartDate=2026-12-18T13:00:00.000-05:00&pubEndDate=2026-12-20T01:00:00.000-05:00&resultsPerPage=2000 — NVD CVE API 2.0 window, 2026-12-18 13:00 ET to 2026-12-20 01:00 ET, 115 records
[4] https://api.github.com/advisories?per_page=100&published=2026-12-19&sort=published&direction=desc — GitHub Advisory Database API, published 2026-12-19, 9 rows
[5] https://api.github.com/advisories?per_page=100&published=2026-12-20&sort=published&direction=desc — GitHub Advisory Database API, published 2026-12-20, 0 rows
[6] https://api.github.com/advisories?per_page=60&sort=published&direction=desc — GitHub Advisory Database API, latest 60 rows
[21] https://www.anthropic.com/news/expanding-safeguards-ai-research — Anthropic, Expanding our safeguards on AI research, December 18 2026
[32] https://support.hpe.com/hpesc/public/docDisplay?docId=hpesbhf05210en_us&docLocale=en_US — HPE security bulletin hpesbhf05210en_us, iLO 7
[33] https://api.github.com/repos/BerriAI/litellm/security-advisories?per_page=30 — GitHub security-advisories API, BerriAI/litellm, 30 rows
[34] https://github.com/BerriAI/litellm/security/advisories/GHSA-pr9m-xfj5-j534 — GHSA-pr9m-xfj5-j534, LiteLLM unauthenticated spend-log query injection
[35] https://github.com/BerriAI/litellm/security/advisories/GHSA-6g5v-v6mm-qqfv — GHSA-6g5v-v6mm-qqfv, LiteLLM Content-Type header bypass
[36] https://github.com/BerriAI/litellm/security/advisories/GHSA-w3rf-r5cc-8jcg — GHSA-w3rf-r5cc-8jcg, LiteLLM custom_code escalation to proxy_admin
[37] https://github.com/BerriAI/litellm/security/advisories/GHSA-9wxp-g93x-vmcv — GHSA-9wxp-g93x-vmcv, LiteLLM spend ledger corruption
[38] https://github.com/BerriAI/litellm/security/advisories/GHSA-p8hg-wgxh-3m7x — GHSA-p8hg-wgxh-3m7x, LiteLLM MCP OAuth discovery host request
[39] https://api.github.com/repos/BerriAI/litellm/releases?per_page=10 — GitHub releases API, BerriAI/litellm
[40] https://github.com/BerriAI/litellm/releases/tag/v1.114.2 — LiteLLM release v1.114.2, December 19 2026
[41] https://api.github.com/repos/open-webui/open-webui/security-advisories?per_page=30 — GitHub security-advisories API, open-webui/open-webui, 30 rows
[42] https://github.com/open-webui/open-webui/security/advisories/GHSA-p369-m483-pcw7 — GHSA-p369-m483-pcw7, Open WebUI terminal server API path
[43] https://github.com/open-webui/open-webui/security/advisories/GHSA-67rj-44q7-wxp2 — GHSA-67rj-44q7-wxp2, Open WebUI chat link script injection
[44] https://github.com/open-webui/open-webui/security/advisories/GHSA-mr2p-7qj4-wg92 — GHSA-mr2p-7qj4-wg92, Open WebUI calendar event HTML/CSS injection
[46] https://github.com/open-webui/open-webui/releases/tag/v0.14.3 — Open WebUI release v0.14.3, December 18 2026
[47] https://api.github.com/repos/modelcontextprotocol/servers/security-advisories?per_page=30 — GitHub security-advisories API, modelcontextprotocol/servers, 30 rows
[59] https://github.com/advisories/GHSA-xw5c-c862-hrw3 — GHSA-xw5c-c862-hrw3, HPE iLO 7 FUM memory corruption, CVE-2026-155716
[60] https://github.com/advisories/GHSA-h477-8cjj-jqcw — GHSA-h477-8cjj-jqcw, HPE iLO 7 SSH configuration access controls, CVE-2026-155714
[61] https://github.com/advisories/GHSA-wgq7-mx94-r7wm — GHSA-wgq7-mx94-r7wm, HPE iLO 7 webserver privilege management, CVE-2026-155715
[65] https://github.com/advisories/GHSA-r3hf-8f58-85fm — GHSA-r3hf-8f58-85fm, Chrome ANGLE use-after-free, CVE-2026-141691
[66] https://github.com/advisories/GHSA-jv53-3q23-wv4f — GHSA-jv53-3q23-wv4f, Chrome SurfaceCapture use-after-free, CVE-2026-141710
[67] https://github.com/advisories/GHSA-f6gf-j5x7-xh25 — GHSA-f6gf-j5x7-xh25, Chrome Cache incorrect reference resolution, CVE-2026-141740
