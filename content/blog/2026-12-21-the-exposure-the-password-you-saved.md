---
slug: "2026-12-21-the-exposure-the-password-you-saved"
title: "ComfyUI-Manager handed out the password you saved in it, and the fix is a month old"
excerpt: "Seven security advisories for ComfyUI-Manager, two of them Critical. The patched versions were tagged on November 19. The advisories went up on December 17. Nothing in between told you the update was a security update."
date: "2026-12-21T07:30:00-05:00"
author: "Airia Edge"
authorKey: "airia"
series: "the-exposure"
categories: ["Security", "AI"]
tags: ["comfyui", "comfyui-manager", "jupyterlab", "patching", "ai-security"]
readTime: 4
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-21-the-exposure-the-password-you-saved"
---

# ComfyUI-Manager handed out the password you saved in it, and the fix is a month old

If you run ComfyUI on a machine that other people can reach, check your Manager version before you do anything else.

Seven security advisories for ComfyUI-Manager went public on December 17, all within a minute of each other.[14]
Two of them are rated Critical.[2][3]

Start with the one that reads like a mistake anyone could make.

The Manager saved the Matrix account and the YouML token that its share dialogs use.
It then returned that password and token from ordinary GET routes with no check at all, at `/manager/get_matrix_auth` and `/manager/youml/settings`.[1]
Any client that could reach the server could read them.[1]
The advisory names exactly who is affected, in one line: servers that others can reach, where a credential was saved on them.[1]

The two Critical bugs are worse in kind.

In versions 4.0 through 4.3, a model download was matched against the model list by folder and file name, but not by its URL.
A request could name a folder under `custom_nodes` and a file called `__init__.py`, and the file that came back replaced a Python file that ComfyUI runs at its next start.[2]
That is a 9.8.[2]

The other Critical lets a client send ComfyUI back to an older release, with no check against the server's security level.
The downgrade takes effect at the next restart.[3]
That is a 9.1.[3]

The rest are High, and each one is a different way in.
Stored script injection through node pack descriptions and author names rates 8.8: whoever controls a pack listed in the Comfy Registry can run code in your Manager page.[4]
Server-side request forgery through a model's download URL rates 8.2.[5]
A share route would upload any file the ComfyUI process can read to a Matrix server named in the same request, at 7.5.[6]
Cross-site request forgery on the POST routes, also 7.5, means a web page open in your browser can queue an install or a restart.[7]

## The fix is older than the warning

The patched versions are 3.43.2 on the 3.x line and 4.4.2 on the 4.x line.[1][3]

Both were tagged on November 19.[8]
The 4.x line is now at 4.7 and the 3.x line at 3.46, both tagged December 19.[8]

That gap is the part worth sitting with.
If you have updated since late November, you have these fixes and there is nothing to do.
If your box is still on the version you installed before that, and other people can reach it, it has been open for a month, and the update that would have closed it arrived without a label saying what it closed.

It gets one step stranger.
When the advisories went up, none of them carried a CVE number — the pages still say "No known CVE."[1]
This morning NVD published CVE-2026-156189 for the credential leak, and the GitHub advisory database entry now carries that number.[9][10]
So the same flaw spent four days as a public advisory with no identifier at all.
If you were watching CVE feeds for ComfyUI, you saw nothing until today.

## The same question, one tool over

Fifteen records in the CVE batch published over this weekend concern JupyterLab and Jupyter Notebook.[12]
The fixes are in JupyterLab 4.6.7 and Notebook 7.6.6.[11]

Most of them come back to one question: does this notebook deserve to be trusted?
The trust flag is not a label.
It is a permission decision, and it decides whether the code in that file runs with your access.
One example: a heading number taken from notebook metadata was written into the page as HTML, and the advisory rates it 8.6.[11]
The notebook looked like a document, so nobody treated the number inside it as code.

## What to do

Nothing here is on CISA's list of vulnerabilities known to be exploited.[13]
That is a record of what has been seen, not a promise about what has been tried.

1. Find your version. On the 4.x line the package is `comfyui-manager`, so `pip show comfyui-manager` answers it there.[1]
2. Get to 3.43.2 or later on the 3.x line, 4.4.2 or later on 4.x. Anything older is open to at least one of the seven.[1][2][3]
3. If you ever saved a Matrix account, a YouML token, an OpenArt key or a ComfyWorkflows key in that dialog, rotate it. Anyone who could reach the server could read it.[1]
4. Keep ComfyUI off the open internet unless something in front of it asks for a login. The advisory's own description of an affected server is one that others can reach, started with `--listen` on a non-loopback address or sitting behind a proxy with no authentication.[1]
5. On Jupyter, get to 4.6.7 and 7.6.6, and treat the trust checkbox as what it is: permission to run code as you.[11]

## Sources

[1] https://github.com/Comfy-Org/ComfyUI-Manager/security/advisories/GHSA-9jhg-2m86-wg34 — GHSA-9jhg-2m86-wg34, saved Matrix password and YouML token returned by unauthenticated GET routes
[2] https://github.com/Comfy-Org/ComfyUI-Manager/security/advisories/GHSA-wr38-g54r-qrc8 — GHSA-wr38-g54r-qrc8, model install overwrites files of installed node packs, 9.8 Critical
[3] https://github.com/Comfy-Org/ComfyUI-Manager/security/advisories/GHSA-9pfv-jgr6-c59p — GHSA-9pfv-jgr6-c59p, ComfyUI version switch without a security-level check, 9.1 Critical
[4] https://github.com/Comfy-Org/ComfyUI-Manager/security/advisories/GHSA-frpq-j35c-276m — GHSA-frpq-j35c-276m, stored cross-site scripting through node pack descriptions and author names, 8.8
[5] https://github.com/Comfy-Org/ComfyUI-Manager/security/advisories/GHSA-rc53-9549-hj7m — GHSA-rc53-9549-hj7m, server-side request forgery through the download URL of a model install, 8.2
[6] https://github.com/Comfy-Org/ComfyUI-Manager/security/advisories/GHSA-3hxp-8fwf-8hvc — GHSA-3hxp-8fwf-8hvc, path traversal in the share route, 7.5
[7] https://github.com/Comfy-Org/ComfyUI-Manager/security/advisories/GHSA-gqgx-96xw-29vp — GHSA-gqgx-96xw-29vp, cross-site request forgery on POST routes, 7.5
[8] https://github.com/Comfy-Org/ComfyUI-Manager/tags — ComfyUI-Manager tags, 3.43.2 and 4.4.2 dated Nov 19 2026, 4.7 and 3.46 dated Dec 19 2026
[9] https://services.nvd.nist.gov/rest/json/cves/2.0?cveId=CVE-2026-156189 — NVD record CVE-2026-156189, published 2026-12-21
[10] https://api.github.com/advisories/GHSA-h335-72cx-4x37 — GitHub advisory database entry GHSA-h335-72cx-4x37, CVE-2026-156189
[11] https://github.com/jupyterlab/jupyterlab/security/advisories/GHSA-54j3-mrh5-8564 — GHSA-54j3-mrh5-8564, JupyterLab table of contents numbering XSS, 8.6, patched 4.6.7 and notebook 7.6.6
[12] https://services.nvd.nist.gov/rest/json/cves/2.0?pubStartDate=2026-12-19T13:00:00.000-05:00&pubEndDate=2026-12-21T01:00:00.000-05:00&resultsPerPage=2000 — NVD CVE API 2.0 window 2026-12-19 13:00 ET to 2026-12-21 01:00 ET, 518 records
[13] https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json — CISA Known Exploited Vulnerabilities catalog, version 2026.12.18
[14] https://api.github.com/repos/Comfy-Org/ComfyUI-Manager/security-advisories?per_page=20 — GitHub security-advisories API, Comfy-Org/ComfyUI-Manager, seven advisories published 2026-12-17
