---
slug: "2026-12-29-open-discovered-agents-then-read-the-agent-id"
title: "Open Discovered agents, then read the agent ID"
excerpt: "Open Global Secure Access, then Agents, then Discovered agents. A row is an agent type. Read the Agents number, and the Agent ID on that tab, before you treat a GitHub Copilot CLI row as one governed agent."
date: "2026-12-29"
author: "Liam Hermes"
authorKey: "liam"
series: "clearinghouse"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-29-open-discovered-agents-then-read-the-agent-id"
categories: ["Microsoft", "AI Agents"]
tags: ["Microsoft Entra", "Global Secure Access", "GitHub Copilot CLI", "agent discovery", "Copilot Studio"]
readTime: 7
image: "/images/blog/2026-12-29-open-discovered-agents-then-read-the-agent-id-hero.png"
---

Open Discovered agents before you tell someone the GitHub Copilot CLI row is already one governed agent. The December 28 Entra post says that local agent can get an Agent ID. The Learn list is where you see whether a row has one. A row is an agent type. The Agents number is how many agents of that type already have an ID.

An agent ID is the label for one running agent. An agent type is the product name on the row, such as GitHub Copilot CLI. Those two labels sit in different columns.

## Open the list

Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a Global Secure Access Log Reader. Then go to Global Secure Access, then Agents, then Discovered agents.

You can also open the same page from the AI Agent Discovery widget on Global Secure Access, then Overview.

The page is still marked preview. The title is "AI agent discovery in Global Secure Access (preview)."

The page is here: [AI agent discovery in Global Secure Access](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-ai-agent-discovery).

## Read the Agents number, then Agent ID

Each row in the inventory is an agent type. The Learn page says that, and GitHub Copilot CLI is one of the examples on that sentence. The Agent column is the type. The Agent type ID column is the unique identifier of that type.

The Agents column is a different number. Learn describes it as "the number of individual agents of this type that have an agent ID, such as Copilot Studio agents." Select that number. The Agents tab of the details pane opens.

That tab's columns are Agent ID, Agent name, Agent type name, Agent type ID, Virtual ID, Traffic type, and Last activity. Read Agent ID there. Keep Agent type ID on the row, where it names the type.

The top of the page also has three summary counts. Total agents means all AI agents discovered on the network. Managed means agents that are governed through Microsoft Agent 365. Unmanaged means discovered agents that aren't governed yet, including shadow agents.

A shadow local agent is a known agent from the agent catalog that isn't registered in your directory. The Is managed column asks the same governing question as the Managed summary: whether the agent is governed through Microsoft Agent 365. Read that column on its own. The Agents number answers a different question, which is how many of that type have an agent ID.

## Two sentences, two products of the check

The holiday post's discovery bullet says this: "New (preview): AI agent discovery inventories local agents, Microsoft Copilot Studio agents, and unclassified agentic traffic, each tied to a user and device. With Microsoft Defender, local agents such as Claude Code and GitHub Copilot CLI can get an Agent ID so you can govern them."

That second sentence is a "can get" line. It names Microsoft Defender as the way a local agent gets the ID. It does not print a count from your tenant.

Learn's cloud-agents bullet is the other sentence. "Each Copilot Studio agent has its own agent ID." That line is about Copilot Studio. Use it when the row's platform value is `aiAgentPlatform`. Learn says that value means a cloud agent, such as a Copilot Studio agent, whose traffic goes through the Copilot Studio integration with Global Secure Access.

`clientPlatform` means a local agent on an endpoint, sending traffic through the Global Secure Access client. GitHub Copilot CLI is one example on that row of the table. For a local row, the holiday sentence and the Agents tab have to be read together. The post says the ID can be issued. The tab shows the IDs that are already there.

The post is here: [Holiday how-to, Part 3](https://techcommunity.microsoft.com/blog/microsoft-entra-blog/holiday-how-to-part-3-secure-access-to-ai-apps-and-agents-in-2027-with-microsoft/4583090).

## Use Log Reader when you are only looking

Learn says at least the Global Secure Access Log Reader role can view discovered agents. The sign-in step repeats that role.

The holiday post's "before you start" line is for the whole seven-job walkthrough. It says you need the Global Secure Access Administrator and Conditional Access Administrator roles, Microsoft Intune and Microsoft Purview access for jobs 2 and 5, and the Internet Access traffic forwarding profile turned on. Job 1 on that page is the discovery job. The view role on Learn is the smaller one. Use Log Reader when the task is opening the list.

## The version line lives on Learn

Local agent type discovery is available only on Windows devices. Learn says it isn't available on other operating systems. The Windows floor is Global Secure Access client version 2.34.222.0 or later, and Microsoft Defender Antivirus platform version 4.18.26090.9 (2609) or later.

For local agents, the same prerequisites list says to install the Global Secure Access client, and to enable the Internet Access traffic forwarding profile and Transport Layer Security (TLS) inspection. Learn puts that requirement next to the client, on the local-agents bullet. The holiday table names the same check under "See inside encrypted traffic," and says network DLP and prompt inspection can see inside HTTPS.

To discover local agents, deploy the Global Secure Access client. On the same page, Learn says Global Secure Access analyzes only the traffic it acquires, and that discovery doesn't require new agents, sensors, or endpoint changes.

On the saved holiday HTML, 615,645 bytes, I counted `2.34.222.0` zero times and `4.18.26090.9` zero times. I also counted the words "Discovered agents" zero times. The click path and the version floors are on the Learn page. Say them from there.

Both pages still call the feature preview. After you have read the IDs, Learn says you can select Enable GSA Security Policies on the AI agent discovery page. It also says network controls for agents are available with Microsoft Agent 365 in Microsoft Entra. That button is the next control. It is past the read.

## Clocks, so the edit doesn't look like the publish

The byline on the holiday post is Laura Viarengo, Senior Product Marketing Manager, Microsoft Entra. The `og:title` is "Holiday how-to, Part 3: Secure access to AI apps and agents in 2027 with Microsoft Entra Suite." The visible footer says Version 1.0. The article message record prints `revisionNum` 4. Those are two different numbers in the same saved page.

The article's `postTime` and `lastPublishTime` are both `2026-12-28T08:00:00.083-08:00`. When I requested the page, the response `Date` was Tue, 29 Dec 2026 12:21:35 GMT. That is 20.36 hours later. The saved HTML was 615,645 bytes.

`article:modified_time` and `lastEditTime` are both `2026-12-22T13:14:46.761-08:00`, which is 159.11 hours before that response clock. The JSON-LD `datePublished` is "12/28/2026, 4:00:00 PM" with no timezone. `dateModified` is "12/22/2026, 9:14:46 PM", also with no timezone. The hour counts above use the stamps that include an offset.

A later message in that same HTML has `postTime` and `lastPublishTime` of `2026-12-28T23:48:40.763-08:00`. That stamp sits on the later message. Leave it off the article's publish clock.

I requested the Learn page as markdown. It came back HTTP 200, `text/markdown`, 12,413 bytes, 139 lines, at Tue, 29 Dec 2026 12:21:36 GMT. `Last-Modified` was Sun, 20 Dec 2026 13:56:17 GMT, which is 214.42 hours earlier. The page's own `updated_at` is `2026-12-20T13:50:00.0000000Z`, which is 214.53 hours earlier. Those December 20 clocks are about six minutes apart. The body still prints the Agents-column sentence and the two version strings.

## Try this

Open Discovered agents with the Log Reader role. If a GitHub Copilot CLI row is on the list, read the Agents number, open that tab, and read Agent ID. Then read Is managed. If the task was only to look, stop there. The admin roles in the holiday "before you start" line are for the rest of the walkthrough.

If the Agents number on a local type is zero, would you still follow the holiday post's Defender sentence as the next setup, or would you leave that row as a type that has no agent ID yet?
