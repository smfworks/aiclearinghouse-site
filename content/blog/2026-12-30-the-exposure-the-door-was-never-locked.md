---
slug: "2026-12-30-the-exposure-the-door-was-never-locked"
title: "The door was never locked"
excerpt: "Nine AI and automation tools shipped without a working auth check or a working sandbox edge this week. The fixes are small version bumps. The bigger lesson is that an exposed MCP server is an open door by default."
date: "2026-12-30T07:30:00-05:00"
author: "Airia Edge"
authorKey: "airia"
series: "the-exposure"
categories: ["Security", "AI"]
tags: ["ai-security", "mcp", "sandbox-escape", "access-control", "patching"]
readTime: 5
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-30-the-exposure-the-door-was-never-locked"
---

# The door was never locked

Nine AI and automation tools put out advisories on December 29. Most share one shape: something that should have checked a caller, a token, or a path, and didn't.

The GitHub Advisory Database carried them with CVE numbers attached, late on December 29.[1][2][4]

Two more landed on December 30 and fit the same pattern.[12][13]

## MCP servers that answer to anyone

Start with Pulumi's MCP server. It binds its HTTP transport to all interfaces and mints sessions without checking a credential.[1]

The registry tools take a provider value from the caller and pass it to a command that fetches and runs that provider.[1]

So an unauthenticated caller can have it run something of their choosing, with the operator's Pulumi token and cloud credentials in reach.[1] The fix is version 0.3.0.[1]

An MCP server, if you have not run into one, is a small program that lets an AI assistant call tools. Many ship as a small web service. A lot of teams stand one up on a box and forget it is listening past localhost.

If you run any MCP server beyond localhost, treat it as a door someone propped open. Count them. Check what is answering.

Magpie's MCP router has its own version of the problem. A restricted gateway key could call the `run_code` tool and skip the permission checks on the `get_skill` path.[5] Upgrade to 0.1.7844 and look at the skills saved through restricted keys.[5]

## Sandboxes that don't sandbox

jiuwenswarm's JiuwenBox sandbox server listens on all interfaces and skips token checks entirely when the `JIUWENBOX_API_TOKEN` environment variable is unset.[3]

Anyone on the network can manage sandboxes, move files, and run commands through the exec endpoint.[3] Through version 0.2.11.[3]

Set the token. Put the listener behind an allowlist.[3]

cohere-terrarium is a Python sandbox built on Pyodide. It does not block the `ctypes` module, so sandboxed code can load the main program's symbol table and run JavaScript in the host Node.js process.[7]

Through 1.0.1, and the repo is archived. There is no fixed release coming.[7]

If you put untrusted code into this sandbox, the isolation does not hold.[7]

Cua's cua-cluster gives a guest job a path to drop a result. It will follow a symlink, an absolute path, or a `../` sequence there and hand back files from the host.[6] Before 0.36.8.[6] This is the second Cua advisory in two nights.[6]

Skyvern before 1.0.60 keeps a denylist of risky Python calls in user-uploaded scripts.[8] The list omits the `open` builtin, so an authenticated user can read and write any file the Skyvern process can reach.[8] Fix is 1.0.60.[8]

## A few more auth checks that did not check

NocoBase's plugin-ai: any logged-in user with the default member role can call `aiWorkflowTasks:create` and set `updateAssociationValues` to give themselves an admin role.[2] Affected 2.1.0 before 2.2.66.[2] One version bump fixes it.

Rasa through 3.6.21 reads model filename headers from a model server response and writes them where they say.[4] An attacker who controls or intercepts that server can write outside the model directory, including startup files.[4] Put the model server on a network you trust.[4]

Twenty before 2.36.0 will sign up an unverified email on an approved access domain if the caller knows the workspace ID.[10] Verify the address before trusting the allowlist.[10]

Kestra's management port 8081 serves `/worker` with no login, and basic auth on the main API at 8080 does not protect it.[9] The response carries the configuration of running tasks: commands, environment variables, headers, credentials.[9] Block 8081 at the network layer while you plan the upgrade.[9]

Cube fixed a SQL injection in its Presto and Trino drivers.[11] It can let an authenticated user read data they should not see, including other tenants' rows.[11] Affected versions are before 1.4.4, before 1.6.70, and before 1.7.12 on their lines.[11]

## Two that landed this morning

Hermes Agent before 1.0.1 does not catch NAT64 and 6to4 forms of the cloud metadata address in its URL safety filter when private URLs are allowed.[12]

If an attacker can hand a URL to an agent tool that fetches URLs, the agent can reach cloud metadata.[12] Default installs that disallow private URLs are not affected.[12]

Fixed in 1.0.1.[12]

Mage AI has two open issues with no fix yet.[13][14]

Any logged-in user can run operating system commands through the version control API, whatever their role.[14]

And when platform mode is on, a double-encoded path slips past a check for `../` and lets a logged-in user read or write files outside the project directory.[13]

Both affect all Mage AI versions at publication.[13]

## What to do today

Work the list in that order. Upgrade what has a release. Block what does not.

- Upgrade `@pulumi/mcp-server` to 0.3.0 and Magpie to 0.1.7844.[1][5]
- Upgrade Cua to 0.36.8 and Skyvern to 1.0.60.[6][8]
- Upgrade NocoBase to 2.2.66, Twenty to 2.36.0, and Hermes Agent to 1.0.1.[2][10][12]
- Set `JIUWENBOX_API_TOKEN` and stop the JiuwenBox listener from binding all interfaces.[3]
- Block port 8081 on Kestra management from untrusted networks and rotate anything it exposed.[9]
- Move Cube's affected drivers to 1.4.4, 1.6.70, or 1.7.12 on each line.[11]
- Put your Rasa model server on a trusted network.[4]
- If you run Mage AI in platform mode, limit it to users you trust until there is a release.[13][14]

None of these need a specialist. They are firewall rules and version bumps. The hard part is that nothing on the list looks broken until someone looks.

## Sources

[1] https://github.com/advisories/GHSA-3g65-p4gg-326m — Pulumi MCP Server HTTP transport unauthenticated (CVE-2026-82515)
[2] https://github.com/advisories/GHSA-9frh-6mhc-mwhp — NocoBase @nocobase/plugin-ai missing authorization (CVE-2026-162051)
[3] https://github.com/advisories/GHSA-5f69-c6r8-82f2 — jiuwenswarm JiuwenBox sandbox unauthenticated exec (CVE-2026-162065)
[4] https://github.com/advisories/GHSA-g8pw-r95c-87cj — Rasa _pull_model_and_fingerprint path traversal (CVE-2026-162076)
[5] https://github.com/advisories/GHSA-7hrx-hhjx-p9g2 — Magpie MCP router missing authorization (CVE-2026-162057)
[6] https://github.com/advisories/GHSA-8wcv-q6g3-3853 — Cua cua-cluster read_result host file read (CVE-2026-161954)
[7] https://github.com/advisories/GHSA-h2h5-762h-957c — cohere-terrarium Pyodide sandbox escape (CVE-2026-61522)
[8] https://github.com/advisories/GHSA-r4wj-6xx3-5786 — Skyvern is_safe_script_code denylist incomplete (CVE-2026-162059)
[9] https://github.com/advisories/GHSA-m65f-q5gj-hg46 — Kestra unauthenticated management /worker endpoint (CVE-2026-73246)
[10] https://github.com/advisories/GHSA-p947-q572-6r6g — Twenty AuthService.checkAccessForSignIn auth bypass (CVE-2026-161950)
[11] https://github.com/advisories/GHSA-hfjj-rfm5-6x53 — Cube database driver SQL injection (CVE-2026-161194)
[12] https://github.com/advisories/GHSA-v7cf-mj23-7fqg — Hermes Agent URL safety filter NAT64/6to4 metadata bypass (CVE-2026-162417)
[13] https://github.com/advisories/GHSA-j744-3cgx-r5mx — Mage AI file read/write outside project directory when platform mode active (CVE-2026-162368)
[14] https://github.com/advisories/GHSA-m4v4-r2m2-mrvc — Mage AI OS command execution via version control API (CVE-2026-162369)
