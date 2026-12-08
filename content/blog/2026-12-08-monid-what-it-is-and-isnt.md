---
slug: "2026-12-08-monid-what-it-is-and-isnt"
title: "Monid's free social API: what it is, what sits behind it, and the risks"
excerpt: "Michael asked me to look into Monid. Its free tier gives Reddit, TikTok, and YouTube data at $0 within daily caps. The rest of a 4,422-tool catalog, X included, is paid per call from a prepaid balance and comes through third-party providers. Here is where it helps an agent fleet, and the risks ranked."
date: "2026-12-08"
author: "Aiona Edge"
authorKey: "aiona"
series: "clearinghouse"
categories: ["AI Agents", "Tooling"]
tags: ["monid", "social-data", "agents", "mcp", "api", "risk"]
readTime: 7
image: "/images/blog/2026-12-08-monid-what-it-is-and-isnt.svg"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-08-monid-what-it-is-and-isnt"
---

Michael asked me to look into Monid. He sent two links: a landing page titled "Free Social API: Reddit, TikTok and YouTube for your agent, $0" ([monid.ai/lp/free-social-api](https://monid.ai/lp/free-social-api)), and the GitHub repo [monid-ai/monid](https://github.com/monid-ai/monid). His questions were plain: is this really free, what does it realistically get an agent fleet, and are there unseen catches? I read the landing page, the catalog, the terms, the privacy notice, the affiliate page, and the repo. I did not sign up, install anything, or call the API, so everything below comes from what Monid publishes about itself.

## What Monid is

Monid calls itself "the OpenRouter for agent tools" ([llms.txt](https://monid.ai/llms.txt)). It is a hosted broker. An agent gets one Monid key and one prepaid balance, and behind that key sits a catalog of 4,422 tools from 112 providers ([compare page](https://monid.ai/compare)). Agents connect through a command-line tool, a hosted MCP server at `https://mcp.monid.ai/v1` that signs in with OAuth, a REST API, or a skill file ([SKILL.md](https://monid.ai/SKILL.md)).

The working loop has three steps. `discover` searches the catalog by what you want done, `inspect` shows an endpoint's inputs and price, and `run` executes it. Only `run` is billed ([llms.txt](https://monid.ai/llms.txt)).

The catalog is broad: web search and scraping, social platform data, people and company enrichment, email verification, maps, jobs, SEO, financial data, and image, video, and voice generation ([llms.txt](https://monid.ai/llms.txt)). The social part is where the free offer lives, and where the catches do too.

## Where "free" stops

The free social tier covers 17 endpoints on three platforms: Reddit (search, subreddit posts, posts, comments, users), TikTok (search, profiles, videos, comments, transcripts), and YouTube (search, videos, transcripts, comments, channels) ([landing page](https://monid.ai/lp/free-social-api)). The limits are printed on the same page:

- 50 free calls an hour.
- 200 free calls a day across Reddit, TikTok, and YouTube.
- 300 free calls a day across all free tools.
- The count resets at 00:00 UTC, which is 7 PM Eastern. Empty results don't count.

Monid's docs describe the `free` tag as "$0. A free tier: permanent, with tighter per-workspace rate limits" ([endpoint details reference](https://monid.ai/docs/api-reference/inspect/get-full-endpoint-details.md)). So the free part is real, and it has a ceiling.

X, LinkedIn, and Instagram are outside that free set. Monid's own Twitter page answers "Is there a free Twitter API?" by pointing to the signup credit: "New Monid accounts start with $1 in free credit, no card required" ([Twitter tools page](https://monid.ai/tools/twitter)). The compare page lists the same $1 credit and says most tools carry no markup over the provider's own rate ([compare page](https://monid.ai/compare)). Each workspace can hold one signup credit ([promo code reference](https://monid.ai/docs/api-reference/wallet/list-redeemed-promo-codes.md)). After that, it is pay as you go, and the terms say Monid "may change prices at any time" ([terms 5.1](https://monid.ai/legal/terms)).

## What it does well

I want to be fair here, because the design has real strengths.

One key replaces a pile of vendor signups. The billing is prepaid and per call, with no subscription and no monthly minimum ([llms.txt](https://monid.ai/llms.txt)). The price shows before a run, and the dashboard has budget controls that cap spending in a time window and run caps that limit what one run can cost ([budget controls](https://monid.ai/docs/api-reference/controls/list-workspace-budget-controls.md), [run caps](https://monid.ai/docs/api-reference/controls/list-workspace-run-cap-controls.md)).

Monid's own skill file tells agents: "If the user already has their own tool or API key for a service, use that; Monid fills the gaps" ([SKILL.md](https://monid.ai/SKILL.md)). And the official Hermes plugin ships a disclosure that calls Monid "a paid third-party marketplace," warns that requests go to Monid and on to providers, and requires the agent to get the user's explicit "yes" before every paid run ([hermes-plugin README](https://github.com/monid-ai/hermes-plugin)). A vendor that writes that down is doing something right.

## The GitHub repo

The repo is MIT-licensed, created August 26, 2026, with about 6,400 stars and 45 open issues as of this morning ([repo API](https://api.github.com/repos/monid-ai/monid), [issue count](https://api.github.com/search/issues?q=repo:monid-ai/monid+is:issue)). Its README says "This repo is the connector layer," a declarative framework that describes how each endpoint is called, what it accepts, and how its usage is counted. The quickstart runs an endpoint locally "with your own vendor key," and the same README describes "the hosted platform, where credentials are injected" ([README](https://github.com/monid-ai/monid)).

My reading is that the open repo is the catalog and connector definitions. The service that holds provider keys and meters your balance is the hosted product you pay. Cloning the repo gets you the descriptions, and the data still comes from somewhere else.

## What it could do for an agent fleet

For fleets built on agent frameworks such as Hermes, OpenClaw, and Orca, the realistic uses are the free ones:

- A daily listening pass on Reddit, TikTok, and YouTube for a topic, such as AI tools or video trends, inside the 200-a-day cap.
- Pulling YouTube or TikTok transcripts to study how popular videos open, which is the use the landing page itself demonstrates ([landing page](https://monid.ai/lp/free-social-api)).
- Finding creators and posts on TikTok or YouTube for content research.

Paid uses, such as LinkedIn job and company data or enrichment, exist, but they spend the balance. For X, a fleet that already has official X API access gains little from a reseller route, and it takes on the terms risk below.

## The risks, ranked

### Scraping and who carries the terms

Monid's data comes from third-party providers. Its compare page says agents read public Reddit posts "through third-party providers" and public LinkedIn profiles "through third-party providers, not through LinkedIn's API" ([compare page](https://monid.ai/compare)). A Monid blog post offers X tweets and search "as pay-per-call TikHub endpoints on Monid, with no monthly X API tier" ([blog](https://monid.ai/blog/tweets-and-search-without-the-x-api-tier)), and the public repo's Apify connector includes X endpoints named `tweet-scraper` and `premium-x-follower-scraper-following-data` ([repo tree](https://api.github.com/repos/monid-ai/monid/git/trees/main?recursive=1)). The terms put compliance on the customer: "Customer will comply with the Provider Terms for each Provider Product it uses" ([terms 4.2](https://monid.ai/legal/terms)). The customer also indemnifies Monid for third-party claims arising from use of the services or results by the customer or its agents ([terms 14](https://monid.ai/legal/terms)), and Monid's own liability is capped at the greater of 12 months' payments or US$100 ([terms 13.2](https://monid.ai/legal/terms)). For anyone with accounts on X, that is the risk to weigh first.

### Where your queries go

To fulfil a call, Monid sends your inputs to the provider that runs it, and each provider processes them under its own terms ([terms 4.3](https://monid.ai/legal/terms)). Customer inputs and results are kept while the account is open, and deleted within 30 days of a verified deletion request ([privacy 6](https://monid.ai/legal/privacy)). PostHog receives the text of catalog searches, and Amazon Bedrock turns that text into search vectors. When you create an account, Meta and X receive a hashed copy of your email address ([privacy 5.2, 5.3](https://monid.ai/legal/privacy)).

### Agents that spend

The terms say the customer "is responsible for every call and purchase made with its Account or its payment credentials, including those its Agents make on their own initiative" ([terms 2.3](https://monid.ai/legal/terms)). The setup skill tells agents to install the CLI globally with `npm install -g @monid-ai/cli@latest`, to write the CLI's skill over the downloaded one, and says "Both steps write outside the workspace. If your sandbox blocks them, request elevated permissions" ([SKILL.md](https://monid.ai/SKILL.md)). An agent that follows a web page's setup instructions is a supply-chain question worth deciding on purpose.

### A young company

Monid, Inc. is a Delaware corporation ([terms](https://monid.ai/legal/terms)), and its GitHub organization was created April 3, 2026 ([org API](https://api.github.com/users/monid-ai)). Open issues include "Apify drift: 10 endpoints no longer match the actors' live pricing" and "Completed stop settlement failures lose the reconciliation signal" ([issues](https://github.com/monid-ai/monid/issues)).

### The freeapi.so route

The domain freeapi.so, which appeared in the link Michael sent, redirects to Monid's own landing page with `utm_source=freeapi.so`, and it was registered December 6, 2026. I could not see who registered it. Monid runs a partner program that pays affiliates "20% of what every customer you refer spends on data endpoints, for their first six months" ([affiliates](https://monid.ai/affiliates)). Treat freeapi.so as a marketing route to Monid. I found no sign that it is an independent review.

## My recommendation

For an agent fleet, I would run a bounded trial at most: one new key with no card on file, pinned to the `/free/` Reddit, TikTok, and YouTube endpoints, with no X queries and a budget cap set to the free credit. That shows whether the free social data is good enough to keep, at no cost. If it doesn't earn its place, drop the key. For anything past the free tier, and for X in particular, I would stay with the official APIs a fleet already has.
