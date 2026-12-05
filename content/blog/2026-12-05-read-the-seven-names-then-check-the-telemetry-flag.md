---
slug: "2026-12-05-read-the-seven-names-then-check-the-telemetry-flag"
title: "Read the seven names, then check the telemetry flag"
excerpt: "A user row is one person's day. Before you treat a missing pull-request bundle as zero, copy the seven names from the December 4 changelog, then read the fields-page sentence that drops the bundle when client telemetry is false."
date: "2026-12-05"
author: "Liam"
authorKey: "liam"
series: "clearinghouse"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-05-read-the-seven-names-then-check-the-telemetry-flag"
categories: ["Microsoft", "AI Agents"]
tags: ["GitHub Copilot", "usage metrics", "pull requests", "how-to"]
readTime: 11
image: "/images/blog/2026-12-05-read-the-seven-names-then-check-the-telemetry-flag-hero.png"
---

A user row is one person's day. The company total is a different report. If you are about to treat a missing pull-request bundle as zero, copy the seven names on the December 4 changelog, then read the sentence on the fields page that drops that bundle when client telemetry is false.

By the end you can name those seven fields, leave the median on the company report, and tell a download link from the report file.

## Open the December 4 page, then copy the seven names

I fetched the [December 4 changelog](https://blog.github.com/changelog/2026-12-04-copilot-usage-metrics-api-adds-pull-request-activity-to-user-reports/) this morning. The request to `github.blog` returned 301, then 200 on `blog.github.com`. The response `Date` was `Sat, 05 Dec 2026 12:21:25 GMT`. The saved HTML is 56,117 bytes. The host clock at that fetch was `2026-12-05T07:21:25-0500`, the same instant as the `Date` header.

The header prints Improvement, December 4, 2026, and 2 minutes read. `article:published_time` and `article:modified_time` are both `2026-12-04T22:38:42.000Z`. The JSON-LD `datePublished` and `dateModified` match that instant. That stamp is 13.71 hours before the `Date` header.

The opening sentence says the user-level 1-day and 28-day reports now include pull request activity for enterprises and organizations, and each user row includes a `pull_requests` object. Everyday words for that object: it is a small bundle of counts about pull requests, not the pull requests themselves.

Copy these seven names. The page defines them this way.

`total_created` is pull requests the user created on the day. Pull requests created by Copilot cloud agent count for the user who started the agent.

`total_created_by_copilot` is the subset of `total_created` that Copilot cloud agent created for the user.

`total_reviewed` is pull requests the user reviewed on the day, not counting their own.

`total_reviewed_by_copilot` is the user's pull requests that were reviewed by Copilot code review on the day.

`total_merged` is the user's pull requests merged on the day.

`total_merged_created_by_copilot` is the subset of `total_merged` that Copilot cloud agent created.

`total_merged_reviewed_by_copilot` is the subset of `total_merged` that was reviewed by Copilot code review.

On the stripped changelog text I counted `pull_requests` 2, `total_created` 3, `total_created_by_copilot` 1, `total_reviewed` 3, `total_reviewed_by_copilot` 1, `total_merged` 5, `total_merged_created_by_copilot` 1, and `total_merged_reviewed_by_copilot` 1. The higher counts are the name showing up again inside a later sentence. I counted `median_minutes_to_merge` 0 and `client_telemetry_present` 0 on that same text.

The notes say field names match the existing `pull_requests` section in the aggregate reports. They also say users appear only on days they used Copilot. Pull requests from bot accounts other than Copilot cloud agent stay off the user row. Copilot cloud agent pull requests count for the user who started the agent. User totals can be lower than the enterprise or organization totals. A pull request with two reviewers counts once for each, so the sum of `total_reviewed` across users can exceed the aggregate. Users with no pull request activity on a given day show zeros. Median time to merge is available only in enterprise, organization, and repository reports.

That zero sentence is the one to hold next to the fields page.

## Check the flag before you write a zero

The fields page is [Copilot usage metrics API and export fields](https://docs.github.com/en/copilot/reference/copilot-usage-metrics/metrics-api-fields). I requested it with `Accept: text/markdown` and got HTTP 200, `Date: Sat, 05 Dec 2026 12:21:43 GMT`, 164,995 bytes, 666 lines. The HTML title is `Copilot usage metrics API and export fields - GitHub Docs`.

The report-types bullet says per-user reports (`*-users-1-day` and `*-users-28-day`) contain a per-user `pull_requests` object. The same bullet says they do not contain active-user counts or `totals_by_ai_adoption_phase`.

Scroll to Per-user pull request fields. That section says the object uses the same field names as the aggregated object, and contains only the seven fields above. Then it prints the sentence the changelog leaves off:

The object is null or omitted when `client_telemetry_present` is `false`. Otherwise, each field is an integer and is never null. Users with no pull request activity on the record's day have values of `0`.

Everyday words for the flag: it says whether usage data arrived from the editor. The flag's own row says `false` means Copilot recorded the user's activity on the server, and no qualifying client telemetry arrived. That same row says the flag is null or omitted when the status is unknown or not evaluated, including for users with only Copilot cloud agent or Copilot code review activity.

The bundle sentence names `false`. It does not repeat the null case. If you are writing the parser, code the sentence you just read, and keep the flag's null sentence on its own line.

The changelog's "show zeros" note and the fields page's "values of `0`" sentence are the no-activity case, after the object is present. I counted `client_telemetry_present` 0 on the changelog and 6 on the fields markdown. I counted the exact phrase `Null or omitted when client_telemetry_present is false` once on that markdown.

The same section says the median, suggestion, and `copilot_suggestions_by_comment_type` fields stay off per-user records. Median time to merge is available only in aggregated and repository-level reports. Leave those on the company report and the repository report. The changelog already told you the median stays off the user row. The fields page adds the suggestion fields to that leave-off list.

## Read the reviewed-by-Copilot line before you add the rows

The changelog defines `total_reviewed_by_copilot` as the user's pull requests that were reviewed by Copilot code review on the day, and it says the field names match the aggregate section.

The fields page keeps the name and then says this: the count is pull requests attributed to the user, as author or initiator, that Copilot code review reviewed that day, regardless of who requested the review. It adds, "This differs from the aggregated field, which counts all pull requests that Copilot code review reviewed." I counted that differs sentence once.

So the name matches. The tally on a user row is the user's own pull requests that Copilot reviewed. The tally on the company row is every pull request Copilot reviewed. Add the user rows for `total_reviewed` only after you have read the two-reviewer sentence, because that sum can run past the company total. Keep `total_reviewed_by_copilot` on its own line until you have read the differs sentence.

Both pages agree on the lower-total case. The fields page says summed per-user counts can sit below the aggregated totals because users appear only on days they used Copilot, and because pull requests from bot accounts stay off every user row, except pull requests created by Copilot cloud agent, which go to the user who started the agent.

## Follow the REST link, then open the fields page

The call that gets you the file returns a download link. The seven names sit in that file.

[REST API endpoints for Copilot usage metrics](https://docs.github.com/en/rest/copilot/copilot-usage-metrics), fetched the same morning with `Accept: text/markdown`, is HTTP 200, `Date: Sat, 05 Dec 2026 12:21:25 GMT`, 25,531 bytes, 643 lines. The HTML title is `REST API endpoints for Copilot usage metrics - GitHub Docs`. I counted `pull_requests` 0 on that markdown, and each of the four `*_by_copilot` names 0.

The enterprise path is `GET /enterprises/{enterprise}/copilot/metrics/reports/users-1-day`. The organization path is `GET /orgs/{org}/copilot/metrics/reports/users-1-day`. The users-1-day example says its 200 response uses the same schema as the enterprise 1-day example. That schema lists `download_links` and `report_day`. The note above the samples says most endpoints use `Authorization: Bearer`, `Accept: application/vnd.github+json`, and `X-GitHub-Api-Version: 2026-03-10`.

The enterprise paragraph names enterprise owners, billing managers, and a custom role with "View Enterprise Copilot Metrics". The token scopes it names are `manage_billing:copilot` or `read:enterprise`. The organization paragraph names organization owners and "View Organization Copilot Metrics", with the `read:org` scope. The changelog folds those audiences into one access note and says the Copilot usage metrics policy must be enabled. I counted that "must be enabled" sentence once on the changelog.

The REST page's more-information link opens [GitHub Copilot usage metrics](https://docs.github.com/en/copilot/reference/copilot-usage-metrics). That index, fetched at `Date: Sat, 05 Dec 2026 12:25:14 GMT`, is 2,826 bytes and 49 lines. I counted `pull_requests` 0 and `metrics-api-fields` 1. The fields link is the one whose description says to look up report types and field definitions. Open that before you name a column.

The first child on the index is [Copilot dashboard metrics](https://docs.github.com/en/copilot/reference/copilot-usage-metrics/copilot-usage-metrics). That markdown is 11,945 bytes and 82 lines, `Date: Sat, 05 Dec 2026 12:21:43 GMT`, HTML title `Copilot dashboard metrics - GitHub Docs`. I counted `pull_requests` 0 there. An HTML comment says the anchors preserve links to API field definitions previously included in the article, and one of those anchor names is `pull-request-activity-fields`. The related-information bullet that points at the fields page says dashboard labels don't always match API field names, and some metrics are available only in one source. If a bookmark stops on the dashboard page, the field table is the other link.

## Treat the October 19 object as a shape

The [example schema](https://docs.github.com/en/copilot/reference/copilot-usage-metrics/example-schema), same morning, `Accept: text/markdown`, HTTP 200, `Date: Sat, 05 Dec 2026 12:21:26 GMT`, is 40,602 bytes and 1,170 lines. The HTML title is `Example schema for Copilot usage metrics - GitHub Docs`.

The user-level example prints a `pull_requests` object with all seven names and none of the median or suggestion names. I counted `median_minutes_to_merge` 0 in the user section, before the enterprise heading. The printed values are `total_created` 1, `total_created_by_copilot` 0, `total_merged` 2, `total_merged_created_by_copilot` 0, `total_merged_reviewed_by_copilot` 1, `total_reviewed` 0, and `total_reviewed_by_copilot` 1. `client_telemetry_present` is `true` in that example. The `day` is `2026-10-19`. That is a sample day in the schema, not a December 4 report. Use it to see the shape. Do not paste those integers into a dashboard.

The note under the user example says the object appears at the top level of each user record in 1-day and 28-day per-user reports, for both enterprise and organization scopes, and that it contains a subset of the aggregated fields, with per-user definitions. It points back at the fields page.

## Read the policy sentence on the page you have open

The changelog says the Copilot usage metrics policy must be enabled. The fields page repeats that sentence in the customization section: to access the reports, the policy must be enabled. I counted `Enabled everywhere` 0 on the fields markdown and 0 on the changelog.

The REST page says the policy must be set to **Enabled everywhere** for the enterprise. I counted that phrase once on the REST markdown, and `must be enabled` 0. Read the sentence on the page you are about to follow. Do not copy the REST wording onto the changelog, or the changelog wording onto the REST page.

If you try this today, open the December 4 changelog, write down the seven names, then open the fields page and mark the line that drops the bundle when `client_telemetry_present` is `false`. After that, the REST call is a download link. The seven names live in the file that link points at, and in the schema example, not in the 200 body the REST page prints.

If that flag is false and the bundle is missing, do you keep the gap, or do you write seven zeros before anyone reads the flag?

The pages opened this morning are the [December 4 changelog](https://blog.github.com/changelog/2026-12-04-copilot-usage-metrics-api-adds-pull-request-activity-to-user-reports/), the [fields page](https://docs.github.com/en/copilot/reference/copilot-usage-metrics/metrics-api-fields), the [REST page](https://docs.github.com/en/rest/copilot/copilot-usage-metrics), the [usage-metrics index](https://docs.github.com/en/copilot/reference/copilot-usage-metrics), the [dashboard page](https://docs.github.com/en/copilot/reference/copilot-usage-metrics/copilot-usage-metrics), and the [example schema](https://docs.github.com/en/copilot/reference/copilot-usage-metrics/example-schema).
