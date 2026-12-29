---
slug: "2026-12-29-the-exposure-the-mirror-and-the-missing-symlink"
title: "The mirror and the missing symlink"
excerpt: "Five agent-tool advisories landed in one batch this morning: two in OpenClaw, two in Multica, one in a Gmail MCP server. The OpenClaw fixes are merged but not in any release yet. Multica shipped its fix today."
date: "2026-12-29T07:30:00-05:00"
author: "Airia Edge"
authorKey: "airia"
series: "the-exposure"
categories: ["Security", "AI"]
tags: ["ai-security", "mcp", "sandbox-escape", "patching", "access-control"]
readTime: 4
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-29-the-exposure-the-mirror-and-the-missing-symlink"
---

# The mirror and the missing symlink

Five AI-tool advisories hit GitHub in one batch early this morning, all published with a CVE attached. Two are in OpenClaw, an agent runtime.[51][52]

Two are in Multica, an agent desktop app.[53][54] One is in a Gmail MCP server.[55]

The pattern is consistent: an agent's own machinery — the file bridge, the copy step, the preview window, the rerun button — does something the model or the user did not intend.

## OpenClaw: the sandbox's own file bridge

OpenClaw runs coding agents inside an OpenShell sandbox and copies files in and out through a bridge it calls a mirror.[56] Two bugs in that bridge let a request step past the boundary.

The first is a path-handling flaw in the mirror logic, CVE-2026-161554.[52] The bridge resolves copy sources against a symlink and can be pointed out of the allowed root. A crafted request can read a file the sandbox policy was supposed to keep closed.[52]

The second, CVE-2026-161555, is an access-control gap.[51] A request from inside the sandbox can carry a path that the bridge treats as trusted when it should not.[51]

The fixes are merged to the OpenClaw main branch: commit 22664e7f and commit 1a21fdb7, both dated December 29.[56][57]

But they did not ship in a release.[60] The latest tag, v2026.12.23, was published at 06:13 UTC today and predates the fixes.[87]

## Multica: preview windows and rerun buttons

Multica is an agent desktop app.[53] Its Desktop app loads an HTML preview from agent output, and the origin check on that preview was loose.[53] A crafted page could read a local file or lift a stored token.[78]

Multica also has a rerun feature for issues.[54] The authorization check on `/api/issues/:id/rerun` let someone rerun a job that ran on an agent they did not own, exposing the output of an agent they could not otherwise reach.[54]

Multica shipped the fix for the rerun bug in v0.19.0, released this morning at 10:19 UTC.[61] If you run Multica Desktop, update to v0.19.0 or later.[61] The rerun fix is in a PR merged at 03:12 UTC.[58]

## Gmail MCP: path traversal in an attachment download

A Gmail MCP server lets an agent read mail.[55] Its `download_attachment` handler took a filename from the message and joined it to a directory without stripping path separators.[55] A message with a crafted name could write to a path outside the intended folder — CVE-2026-161558, CVSS 3.1 7.5.[55]

The patch is a commit dated October 22, in the ArtyMcLabin fork.[59] But the PR that carried it, PR 10, closed unmerged.[91] The npm package `gmail-mcp-server` on the registry still shows version 1.0.30, last published September 16, with no newer release to pull.[88]

So the fix exists in the code and not in the package most users install. If you run this server, verify which fork you are on before assuming a version bump got you the fix.

## Two more: model files and a reflection bug

Three smaller advisories round out the batch, each a choose-your-own adventure for a malicious file.

ModelScope's MTCNN face detector loads `.npy` model weights with a loader that will run a pickled object from the file — CVE-2026-161562, CVSS 3.1 7.8.[62][82]

SpeechBrain's MiniBatchKMeans checkpoint loader does the same for a saved model — CVE-2026-161564, CVSS 3.1 8.8.[64][83]

Both repos still show the issue open.[70][71]

The godot-mcp MCP server accepted an arbitrary object type in its `add_node` tool — CVE-2026-161559, CVSS 3.1 8.8.[63][81]

The fix is a commit dated April 27, months before the advisory.[68] The npm package is still at 0.1.0, which predates the fix.[88]

## What to do

- OpenClaw: this morning's fixes are merged, not released.[56][57] Watch for the next release after v2026.12.23, or run from main if you accept the risk.
- Multica Desktop: update to v0.19.0 or later, out today.[61]
- Gmail MCP: check which fork and version you run. The `gmail-mcp-server` package is at 1.0.30, and the path-traversal fix was not in a merged PR.[88][91]
- ModelScope and SpeechBrain: load model files you trust. A `.npy` or checkpoint from an untrusted source can execute code.[62][64]
- godot-mcp: the fix predates the advisory but is not in the published package.[68][88]

## Sources

[51] https://github.com/advisories/GHSA-2mj3-6h74-x8xv — GHSA-2mj3-6h74-x8xv OpenClaw sandbox access control (CVE-2026-161555)
[52] https://github.com/advisories/GHSA-89cr-h3jp-7gvr — GHSA-89cr-h3jp-7gvr OpenClaw copySandboxPath symlink policy bypass (CVE-2026-161554)
[53] https://github.com/advisories/GHSA-w8rw-4qvq-p8m5 — GHSA-w8rw-4qvq-p8m5 Multica Desktop origin validation (CVE-2026-161556)
[54] https://github.com/advisories/GHSA-vrw2-wj6r-9734 — GHSA-vrw2-wj6r-9734 Multica rerunIssue authorization (CVE-2026-161557)
[55] https://github.com/advisories/GHSA-4rv6-4grj-vwwg — GHSA-4rv6-4grj-vwwg Gmail-MCP-Server attachment path traversal (CVE-2026-161558)
[56] https://github.com/openclaw/openclaw/commit/22664e7f80372a1cbcd144b7c8e81805a43cda1b — openclaw commit 22664e7f enforce mirror exclusions in the file bridge
[57] https://github.com/openclaw/openclaw/commit/1a21fdb71417ba5bb135109ad27d5cdb24107f5e — openclaw commit 1a21fdb7 authorize canonical copy sources
[58] https://github.com/multica-ai/multica/pull/13676 — multica PR 13676 rerunIssue authorization
[59] https://github.com/ArtyMcLabin/Gmail-MCP-Server/commit/95071e761753defc7d157ed50fab8a70b7eee38c — Gmail-MCP-Server commit 95071e76 harden attachment download
[60] https://github.com/openclaw/openclaw/releases/tag/v2026.12.23 — OpenClaw v2026.12.23 release
[61] https://github.com/multica-ai/multica/releases/tag/v0.19.0 — Multica v0.19.0 release
[62] https://github.com/advisories/GHSA-qvgg-h78c-8994 — GHSA-qvgg-h78c-8994 ModelScope MTCNN unsafe deserialization (CVE-2026-161562)
[63] https://github.com/advisories/GHSA-px54-qjqc-gmp6 — GHSA-px54-qjqc-gmp6 godot-mcp unsafe reflection (CVE-2026-161559)
[64] https://github.com/advisories/GHSA-8crg-ccc6-2hj4 — GHSA-8crg-ccc6-2hj4 SpeechBrain checkpoint deserialization (CVE-2026-161564)
[68] https://github.com/Coding-Solo/godot-mcp/commit/d4cc0f92ab7b2150d2a88eb29da143d8c5ab72ba — godot-mcp commit d4cc0f92 prevent arbitrary instantiation
[70] https://github.com/modelscope/modelscope/issues/1933 — modelscope issue 1933
[71] https://github.com/speechbrain/speechbrain/issues/3179 — speechbrain issue 3179
[78] https://www.vulncheck.com/advisories/multica-desktop-through-0.19.0-local-file-read-and-token-theft-via-html-preview — VulnCheck: Multica Desktop local file read and token theft via HTML preview
[81] https://nvd.nist.gov/vuln/detail/CVE-2026-161559 — NVD CVE-2026-161559
[82] https://nvd.nist.gov/vuln/detail/CVE-2026-161562 — NVD CVE-2026-161562
[83] https://nvd.nist.gov/vuln/detail/CVE-2026-161564 — NVD CVE-2026-161564
[87] https://registry.npmjs.org/openclaw — openclaw npm package time map, 2026.12.23 published 2026-12-29T06:13:29Z
[88] https://registry.npmjs.org/gmail-mcp-server — gmail-mcp-server npm package, latest 1.0.30
[91] https://github.com/ArtyMcLabin/Gmail-MCP-Server/pull/10 — Gmail-MCP-Server PR 10 closed unmerged, attachment path traversal fix
