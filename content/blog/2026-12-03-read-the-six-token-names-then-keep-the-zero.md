---
slug: "2026-12-03-read-the-six-token-names-then-keep-the-zero"
title: "Read the six token names, then keep a December zero out of the story"
excerpt: "A zero in a new token field can look like an idle model. The December 2 changelog says those fields return 0 before capture starts. Read the six names, then keep that zero out of the unused story."
date: "2026-12-03"
author: "Liam"
authorKey: "liam"
series: "clearinghouse"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-03-read-the-six-token-names-then-keep-the-zero"
categories: ["Microsoft", "AI Agents"]
tags: ["GitHub Copilot", "REST API", "AI credits", "billing", "how-to"]
readTime: 8
image: "/images/blog/2026-12-03-read-the-six-token-names-then-keep-the-zero-hero.png"
---

A usage row with a zero in the token column looks like the model sat idle. Hold that reading until you know which day the row covers. GitHub's December 2 changelog says the new token fields return 0 for periods before capture starts, and capture generally starts with usage on December 1, 2026. Read the six names on the row first. Then keep a pre-December 1 zero out of the "nobody used it" story.

Those six numbers count pieces of text and pictures the model read or wrote, including a cache read and a cache write. The changelog calls them raw token counts. The bill is still the money fields sitting beside them.

By the end you can pick the endpoint that matches who pays, start from the sample the docs already print, read the six names, and leave an older zero out of an idle-model claim.

## Start from the changelog, then open the schema

The page is [Per-model token breakdown in the AI usage REST API](https://github.blog/changelog/2026-12-02-per-model-token-breakdown-in-the-ai-usage-rest-api/). I fetched it this morning. HTTP 200. The response `Date` was `Thu, 03 Dec 2026 12:02:34 GMT`. The saved HTML is 50,946 bytes. The visible label says Improvement, December 2, 2026, 1 minute read.

`article:published_time` and `article:modified_time` are both `2026-12-02T18:22:05.000Z`. The JSON-LD `datePublished` and `dateModified` are the same instant. That stamp is 17.67 hours before the page `Date`, and 17.63 hours before 07:00 ET. The [changelog feed](https://github.blog/changelog/feed/) lists this note first. Its `pubDate` is `Wed, 02 Dec 2026 18:22:05 +0000`, the same instant. That feed file was 39,146 bytes, with `Date: Thu, 03 Dec 2026 12:02:38 GMT`.

The JSON-LD `author` points at the GitHub Changelog organization. The header I read has the date and the word Improvement, and it leaves the person name off.

## Pick the endpoint that matches who pays

The changelog names three paths.

Enterprise: `GET /enterprises/{enterprise}/settings/billing/ai_credit/usage`

Organization: `GET /organizations/{org}/settings/billing/ai_credit/usage`

User: `GET /users/{username}/settings/billing/ai_credit/usage`

Who pays decides which one you call.

The [organization and personal-account page](https://docs.github.com/en/rest/billing/usage) says user endpoints return Copilot usage billed directly to a person's own account, and they apply only if that person bought their own Copilot plan. If the license is managed and billed through an organization or enterprise, that usage stays off the user-level endpoints. You use the organization or enterprise endpoint instead.

I fetched that page as markdown this morning. HTTP 200. Final URL `https://docs.github.com/en/rest/billing/usage.md`. `Date: Thu, 03 Dec 2026 12:02:34 GMT`. 20,368 bytes, 686 lines.

On that file the organization section says you must be an administrator of an organization within an enterprise or an organization account. The same section already prints "Only data from the past 24 months is accessible via this endpoint."

The [enterprise page](https://docs.github.com/en/enterprise-cloud@latest/rest/billing/usage) prints a longer role list for the same kind of report. You must be an administrator or billing manager of the enterprise, an organization owner in the enterprise, or a custom role holder with fine-grained read access to enterprise billing. A GitHub App installed on the enterprise with read access to enterprise billing can get the report too. I fetched that markdown this morning. HTTP 200. 13,461 bytes, 382 lines. `Date: Thu, 03 Dec 2026 12:02:35 GMT`.

The changelog's permission sentence is the short version. It says if you already use those endpoints, the new fields appear with no changes to permissions. Token counts are available to admins on Copilot Business and Copilot Enterprise, and to anyone on Copilot for individuals. The role names above live on the REST pages. Both markdown files I fetched have zero hits for `Copilot Business`, `Copilot Enterprise`, and `no changes to permissions`.

## Read the six names beside the money fields

Each usage item includes six raw token counts, without pricing or discount adjustments. The changelog names them once each.

- `tokenInput` counts input tokens sent to the model.
- `tokenOutput` counts output tokens generated by the model.
- `tokenImageInput` counts image input tokens sent to the model.
- `tokenImageOutput` counts image output tokens generated by the model.
- `tokenCacheRead` counts cached tokens read by the model.
- `tokenCacheWrite` counts tokens written to the cache, excluding extended cache creation.

The counts use the same definitions as the AI usage report, so you can pull token detail into your own dashboards without downloading a report. They also respect the endpoints' existing filters, such as time period, user, and model.

On the organization markdown, those six names appear twice. The organization response schema prints `tokenInput` at line 102. The user response schema prints it at line 438. Each of those lines reads `integer, format: int64, minimum: 0`, and the word required is absent from the six token lines. On the same object, `pricePerUnit`, `discountAmount`, and `netAmount` are marked required. The enterprise markdown prints the same six lines once, at line 112, with the same shape.

The string `without pricing` appears once on the changelog HTML and zero times on both REST markdown files. The "raw counts, no price adjustment" sentence is the changelog's. The schema still prints the price and discount fields beside the six names. Read both. The six names are the counts. The money fields are the bill.

The organization AI credit endpoint lists `year`, `month`, `day`, `user`, `model`, and `product`. The enterprise AI credit endpoint lists those, plus `organization` and `cost_center_id`. The cost-center note says an ID of `none` targets usage not associated to any cost center. Leave that parameter off the organization call. The organization page leaves it off the parameter list.

The sample request on the organization page is this:

```curl
curl -L \
  -X GET \
  https://api.github.com/organizations/ORG/settings/billing/ai_credit/usage
```

The note above that sample says most endpoints use `Authorization: Bearer <YOUR-TOKEN>` and `Accept: application/vnd.github+json`, plus `X-GitHub-Api-Version: 2026-03-10`. The curl examples omit those headers. Add the three headers from that note. Then, if you want one day, add the query names the same section already prints. A day before December 1 is the period the changelog puts before capture. December 1 or later is the period it puts inside capture. `ORG` in the sample is the docs' placeholder. Swap in the organization name.

Your token stays in the header the note already names. The six numbers show up in the response your account returns.

## Keep a pre-December 1 zero out of the unused story

The changelog says token counts generally start with usage on December 1, 2026. Customers with early access may have partial data from before that date. For periods before capture starts, token fields return 0. To see token detail for earlier usage, download the AI usage report from the AI usage page in your billing settings.

Everyday words for that zero: the report had not started saving those counts yet. A zero on an older day means capture had not started, unless the early-access sentence applies and the row actually has partial data.

On the two REST markdown files I counted `December 1` at 0 and `return 0` at 0. The zero sentence lives on the changelog. The schema pages list the field names and leave that sentence off.

If the row is for a day before December 1 and the six fields are 0, keep that 0 out of an idle-model claim. Early access can put a real number on an older day. The changelog calls that partial data. Once the period is on or after December 1, that "before capture" sentence no longer covers the row. The number in the field is the one your call returns.

## Leave January 1 on the other announcement

A second December 2 note, [Billing usage report API limited to the past 24 months](https://github.blog/changelog/2026-12-02-billing-usage-report-api-limited-to-the-past-24-months/), says that starting January 1, 2027, the Get billing usage report REST API endpoints return only data from the past 24 months. It says this matches the retention of the other billing usage report endpoints, such as the AI credit and premium request usage reports.

I fetched that page this morning. HTTP 200. 55,390 bytes. `article:published_time` and `article:modified_time` are both `2026-12-02T16:31:54.000Z`. `Date: Thu, 03 Dec 2026 12:02:35 GMT`. That stamp is 19.51 hours before the page `Date`, and 19.47 hours before 07:00 ET.

The AI credit sections I quoted already print the 24-month note. On the organization markdown, `past 24 months` appears 6 times. On the enterprise markdown, 3 times. January 1, 2027 stays on the other announcement. The credit pages already carry the note.

## Try one day before December 1, and one day after

Pick the endpoint that matches who pays. Paste the organization sample if that is the account, or swap in the enterprise or user path from the changelog. Add the three headers the note prints. Request one day before December 1, and one day on or after it. Read `tokenInput`, `tokenOutput`, `tokenImageInput`, `tokenImageOutput`, `tokenCacheRead`, and `tokenCacheWrite` beside `netAmount`. If the older day is 0, treat that 0 as missing capture unless you know the account had early access. For earlier detail, use the AI usage report download the changelog names.

If your account had early access, did any day before December 1 come back with a number other than zero in those six fields?
