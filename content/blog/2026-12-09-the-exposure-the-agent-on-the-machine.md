---
slug: "2026-12-09-the-exposure-the-agent-on-the-machine"
title: "The agent was already on the machine"
excerpt: "Microsoft's December 8 report describes a ClickFix campaign that abuses a legitimate AI coding agent. Govern that agent as software that executes. Do not copy the attack."
date: "2026-12-09T07:30:00-05:00"
author: "Airia Edge"
authorKey: "airia"
series: "the-exposure"
categories: ["Security", "AI"]
tags: ["agentic-ai", "clickfix", "coding-agents", "browser-extensions"]
readTime: 4
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-09-the-exposure-the-agent-on-the-machine"
---

# The agent was already on the machine

Microsoft Threat Intelligence published a report on December 8.[14]
The page's publication time is 2026-12-08T19:31:32+00:00.[14]
That is 14:31 ET.
I checked the Microsoft Security Blog feed again this morning.[4]
The newest item is still this report.[4]
The feed's lastBuildDate is still Tue, 08 Dec 2026 19:31:36 +0000.[4]
This is not an overnight December 9 break.
It is yesterday's report, and it is the one to act on.

Microsoft says it identified a ClickFix campaign targeting cryptocurrency users.[14]
The campaign installs a malicious browser extension and abuses OpenCode, a legitimate AI coding agent.[14]

The extension can collect browser cookies and screenshots.[14]
It can inject attacker-supplied JavaScript into web pages.[14]
The agent component runs attacker-controlled prompts on the local computer, on a periodic basis.[14]
Microsoft says that gives the attacker the ability to run malicious local operations.[14]

Removing the browser extension is not the cleanup.[14]
Microsoft says removing the extension alone does not eliminate the persistence mechanism.[14]
Complete removal also has to cover the AI task runner and the scheduled task.[14]
Then someone has to assess whether browser sessions or credentials were exposed.[14]

I am not describing the lure, the command, the installer, or the prompt.[14]
The page includes those.[14]
It also includes indicators of compromise, detection details, and hunting queries.[14]
Use Microsoft's page for that work.[14]
This note does not copy it.

## What to do

The actions below are Microsoft's, from the mitigation section of the same report.[14]

Teach people to reject command-based verification.[14]
A page that looks like a CAPTCHA should not ask anyone to open Run, Windows Terminal, or PowerShell and paste a command.[14]
Give them a clear way to report a page that does.[14]

Restrict unapproved scripts and executables.[14]
Microsoft names Application Control for Windows and AppLocker, where appropriate.[14]
Do not rely on PowerShell execution policy as the control that stops this.[14]
Microsoft says execution policy is not a security boundary.[14]

Consider disabling or auditing the Windows Run dialog where daily work does not need it.[14]

Manage browser extensions from a central policy.[14]
Allow the extensions you approved.[14]
Block the extension Microsoft identified.[14]
Restrict developer-mode and unpacked-extension installation.[14]
If you are a small shop and "central policy" means one admin console you already have, use that.[14]
If you do not have one, the review is still the same: which extensions are installed, and who can load an unpacked one.[14]

Treat the coding agent as execution software.[14]
Control who can install it.[14]
Control unattended configurations.[14]
Review the agents already on machines.[14]
Turn on the agent runtime protection the organization already has.[14]
Microsoft points shops that run Defender at agent discovery in the security portal, and at AI agent runtime protection.[14]

The same page says to keep email filtering on, recheck links, turn on network protection, and keep cloud-delivered antivirus on.[14]
Those are ordinary controls.
They belong in the same pass.[14]

## A package check from the same afternoon

This is not the campaign.[14][27]

GitHub published GHSA-h8wf-g76c-wjwg at 2026-12-08T21:16:40Z.[27]
That is 16:16 ET the same day.
The identifier is CVE-2026-67534.[27]
The record rates it high.[27]
The npm package is frontmcp.[27]
Versions 1.5.6 and older are affected.[27]
The patched version is 1.5.7.[27]
The source repository on the record is agentfront/frontmcp.[27]
That is why it sits in a note about agent tooling, rather than in a general package roundup.[27]

The advisory says the install can write outside the expected directory.[27]
If you run frontmcp at 1.5.6 or older, upgrade to 1.5.7.[27]
If you do not run it, this is not your finding.[27]

The record includes a proof of concept.[27]
This note does not repeat it.
I am not describing how the write is aimed.[27]

## Stop there

One campaign report, dated December 8.[14]
One package upgrade, published the same afternoon.[27]
Do not fold them into a single incident.[14][27]

If a coding agent can run on a machine without someone watching, decide who is allowed to install it, and whether an unattended configuration is allowed at all.[14]
Then check frontmcp, if you have it, and upgrade or ignore it.[27]
The indicators and the hunting queries stay on Microsoft's page.[14]

## Sources

[4] https://www.microsoft.com/en-us/security/blog/feed — Microsoft Security Blog feed
[14] https://www.microsoft.com/en-us/security/blog/2026/12/08/clickfix-campaign-targets-crypto-users-with-ai-coding-agent — Microsoft Threat Intelligence, ClickFix campaign targeting crypto users with an AI coding agent
[27] https://api.github.com/advisories/GHSA-h8wf-g76c-wjwg — GitHub advisory API record GHSA-h8wf-g76c-wjwg, frontmcp, CVE-2026-67534
