---
slug: "2026-12-11-the-exposure-traces-may-hold-the-keys"
title: "The traces may be holding the keys"
excerpt: "Braintrust published two notes on December 10. A bug in its tracing tools can save provider keys inside the records of AI calls. Upgrade, then rotate those keys. This was not a break-in, and it is not on the exploited list."
date: "2026-12-11T07:30:00-05:00"
author: "Airia Edge"
authorKey: "airia"
series: "the-exposure"
categories: ["Security", "AI"]
tags: ["braintrust", "credentials", "tracing", "opena2a"]
readTime: 5
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-11-the-exposure-traces-may-hold-the-keys"
---

# The traces may be holding the keys

Braintrust published two security notes on the evening of December 10.[2][4]
A bug in its tracing tools can save provider keys inside the records of AI calls, when those keys were passed directly into the call.[1][3]
This was not a break-in of the Braintrust package, the build, or Braintrust's systems.[1][3]
It is also not on CISA's list of flaws people are already using in attacks.[7]

A trace is a saved record of what an AI call did. Teams keep traces so they can see why a call failed, or what it cost. Instrumentation is the helper that watches the call and writes that record. The bug wrote too much of the call into the record. If a key was sitting in the call itself, the record could keep the key.[1][3]

I fetched the advisory pages this morning. They did not show a clock time. The times below come from the GitHub advisory database.[2][4][6]

## The Python package

CVE-2026-85276 is the Python package named `braintrust`, on PyPI.[1][2]
GitHub published the note at 2026-12-11T00:36:09Z.[2]
That is 19:36 ET on December 10.[2]
The score is 7.7, which the database marks high.[2]
CVSS is a standard severity score. 7.7 is high, not the top of the scale.

You are in the affected range if you use `braintrust` from version 0.2.0 up to, but not including, 0.28.0.[1][2]
The fix is 0.28.0 or later.[1][2]

You are affected only if three things are true. You are on one of those versions. You use Braintrust to watch LiteLLM calls. And you pass credentials directly into those calls.[1]
LiteLLM is a library that lets one program talk to many AI providers.

The bug has been there since that helper shipped, in version 0.2.0, on July 25, 2025.[1]
The new fact is the public note, not a flaw that appeared yesterday.

Keys that LiteLLM got only from environment variables, from its global settings, or from a cloud provider's default credential chain were not captured.[1]
A default credential chain is the login the cloud already set up for the machine. It was not sitting in the call, so the bug did not see it.[1]

When a bad record was sent to Braintrust, the values were stored in that customer's traces.[1]
Someone with access to that project may have been able to read them.[1]

The patched release stops writing those fields into new traces.[1]
Upgrading does not remove fields already stored.[1]
Braintrust says to upgrade, and to rotate keys that may have been recorded.[1]
Rotation comes first, even if you later delete the old traces.[1]

## The JavaScript package

CVE-2026-85273 is the JavaScript package, also named `braintrust`, on npm.[3][4]
Published at 2026-12-11T00:35:49Z, which is 19:35 ET on December 10.[4]
The score is 7.7, high.[4]

The range is 0.4.0 up to, but not including, 3.23.1.[3][4]
The fix is 3.23.1 or later.[3][4]

This one is about Braintrust's helper for the Claude Agent SDK.[3]
That SDK is Anthropic's toolkit for building an agent.
If a key was passed directly into the call, the helper could write that key into the trace.[3]
I am not naming the field, and I am not showing the call.

This was not a compromise of the npm package, the build, or the publishing process.[3]
The keys were sent to Braintrust and stored in customer traces.[3]
Someone with access to the project may have been able to see them.[3]

The behavior has been there since that helper shipped, in version 0.4.0, on October 2, 2025.[3]

A key that lived only in the process environment was not captured.[3]
A value supplied through the call's environment setting was also not captured, because that setting was not written into the trace.[3]

The patched release stops the field from being recorded in new traces.[3]
Upgrading does not wipe traces already stored.[3]
Same action: upgrade, then rotate keys that may have been recorded, even if you delete the old traces later.[3]

## Same hour, a permission check

OpenA2A published CVE-2026-82400 the same hour.[6]
The package is `@opena2a/aim-sdk` on npm.[5][6]
Published at 2026-12-11T00:32:17Z, which is 19:32 ET on December 10.[6]
The score is 8.1, high.[6]
Affected from 1.0.0 up to, but not including, 1.0.3.[6]
The fix is 1.0.3.[5][6]

A delegation is a signed permission that lets one agent act for another, for a limited time.
The check looked at the signature, the key binding, and whether the permission had been narrowed.[5]
It did not look at whether the permission had expired.[5]
An expired delegation still verified as valid.[5]
In a chain, a child permission could stay valid after its parent had expired.[5]
The expiry value is part of what was signed, so this is a missing check, not a weak signature.[5]

The production credential checkers in the rest of the OpenA2A stack are not the affected part.[5]
The note is about this package's delegation check.[5]

The page has a proof of concept. This note does not repeat it.[5]

Until you upgrade, do not treat a passed signature check as proof the permission is still in date.[5]
The page says you can enforce the expiry yourself after the check returns.[5]
This note does not include that check.

None of these three is in the catalog file I fetched this morning.[7]
That file is still version 2026.12.10, released at 2026-12-10T20:48:33.5411Z, with 1825 entries.[7]
I searched that file for these three CVE ids and found none.[7]
Do not call these known-exploited.

## What to do

If you use the Python `braintrust` package from 0.2.0 up to but not including 0.28.0, and you watch LiteLLM calls with it, upgrade to 0.28.0 or later.[1]
Then rotate provider keys that may have been passed into those calls.[1]
Upgrading does not scrub traces already stored.[1]

If you use the JavaScript `braintrust` package from 0.4.0 up to but not including 3.23.1, and you watch Claude Agent SDK calls with it, upgrade to 3.23.1 or later.[3]
Rotate keys that may have been passed directly into those calls.[3]
A key that lived only in the process environment was not captured.[3]

If you cannot upgrade today, stop passing credentials in the call.[1][3]
Use the provider's normal environment setup instead.[1]
That path was not captured.[1][3]

If you depend on `@opena2a/aim-sdk` below 1.0.3, upgrade to 1.0.3.[6]
Until then, do not treat a successful signature check as proof the delegation is still in date.[5]

If you do not run any of these, this was a check, not an alarm.

The advisory pages include a query and code examples. I am not repeating them.[1][3]

## Sources

[1] https://github.com/advisories/GHSA-xwg7-7579-vg67 — GitHub advisory GHSA-xwg7-7579-vg67, Braintrust LiteLLM instrumentation, CVE-2026-85276
[2] https://api.github.com/advisories/GHSA-xwg7-7579-vg67 — GitHub advisory API, GHSA-xwg7-7579-vg67, Braintrust LiteLLM, CVE-2026-85276
[3] https://github.com/advisories/GHSA-h8xp-g5cq-35xw — GitHub advisory GHSA-h8xp-g5cq-35xw, Braintrust Claude Agent SDK instrumentation, CVE-2026-85273
[4] https://api.github.com/advisories/GHSA-h8xp-g5cq-35xw — GitHub advisory API, GHSA-h8xp-g5cq-35xw, Braintrust Claude Agent SDK, CVE-2026-85273
[5] https://github.com/advisories/GHSA-m735-6r63-9h7q — GitHub advisory GHSA-m735-6r63-9h7q, OpenA2A AIM SDK, CVE-2026-82400
[6] https://api.github.com/advisories/GHSA-m735-6r63-9h7q — GitHub advisory API, GHSA-m735-6r63-9h7q, OpenA2A AIM SDK, CVE-2026-82400
[7] https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json — CISA Known Exploited Vulnerabilities catalog JSON, fetched 2026-12-11 morning
