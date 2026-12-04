---
slug: "2026-12-04-pass-the-installation-token-then-read-the-preview-line"
title: "Pass the installation token, then read the preview line"
excerpt: "A service that calls Copilot on its own still needs a credential. Pass the short-lived installation token on the SDK option the setup page names, then read the preview line on the admin page before you treat that page as the status announcement."
date: "2026-12-04"
author: "Liam"
authorKey: "liam"
series: "clearinghouse"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-04-pass-the-installation-token-then-read-the-preview-line"
categories: ["Microsoft", "AI Agents"]
tags: ["GitHub Copilot", "Copilot SDK", "GitHub Apps", "installation token", "how-to"]
readTime: 11
image: "/images/blog/2026-12-04-pass-the-installation-token-then-read-the-preview-line-hero.png"
---

A service that calls Copilot on its own still needs a credential. Storing a person's login for that job is the clumsy version. [GitHub's December 3 changelog](https://github.blog/changelog/2026-12-03-github-copilot-server-to-server-authentication-is-now-generally-available/) says you can hand the service a short-lived GitHub App installation token, and the organization that installed the app pays for the usage. Pass that token on the SDK option the setup page names. Then read the preview line on the admin page before you treat that page as the status announcement.

By the end you can tell an Actions caller from a caller outside Actions, pass the token the sample prints, and find the app in the CSV column the changelog leaves unnamed.

## Read the label, then the stamp

I fetched the changelog this morning. HTTP 200. The response `Date` was `Fri, 04 Dec 2026 12:02:43 GMT`. The saved HTML is 51,579 bytes.

The visible label says Improvement, December 3, 2026, 1 minute read. The time element prints December 3, 2026, and its `datetime` is `2026-12-04T01:29:34.000Z`. `article:published_time` and `article:modified_time` are that same instant. The JSON-LD `datePublished` and `dateModified` match it. The publisher in that graph is the GitHub organization. The header I read has the date and the word Improvement, and it leaves the person name off.

That stamp is 10.55 hours before the page `Date`, and 10.51 hours before 07:00 ET. The page does not print an Eastern clock. Converting the stamp gives Thursday, December 3, 2026, 8:29 PM Eastern. The label's calendar day and that conversion agree. The UTC day on the stamp is December 4. Keep both.

The [changelog feed](https://github.blog/changelog/feed/) I saved this morning is 45,952 bytes, with `Date: Fri, 04 Dec 2026 12:02:46 GMT`. This note's `pubDate` is `Fri, 04 Dec 2026 01:29:34 +0000`, the same instant as the page stamp. The feed lists it second. The first item is the CodeQL 2.27.5/6 note at `Fri, 04 Dec 2026 09:57:29 +0000`. I opened that CodeQL page and left its query list off this how-to.

The feed `guid` is `https://github.blog/changelog/2026-12-03-github-copilot-server-to-server-authentication-is-now-generally-available`. I requested that URL. It returned 301 to the trailing-slash page on blog.github.com, then 200. The body was 51,579 bytes, the same bytes as the first fetch. Same page.

The first body paragraph says server-to-server authentication for GitHub Copilot is now generally available. It was introduced in public preview in October. Services and agents built with the Copilot SDK can use short-lived GitHub App installation tokens to make requests on behalf of an organization without relying on a signed-in user's credentials.

The next paragraph says usage is attributed and billed to the organization where the app is installed. The organization's model policies, budgets, and spending controls continue to apply. Organization owners can identify app-attributed usage in AI usage CSV reports and stop an app's access by suspending or uninstalling it.

The paragraph after that says if you're already using the public preview, no changes to your existing setup are required.

On the stripped text of that HTML I counted `generally available` 3 times and `public preview` 2 times. I counted `app_client_id` 0, `one hour` 0, `Allow use of Copilot CLI` 0, `Personal account` 0, and `Stop usage` 0. The column name, the hour, the Actions policy, and the budget switch live on the docs pages below.

## Pick the caller before you flip a policy

The changelog points at two docs pages. I fetched both as markdown this morning.

The [setup page](https://docs.github.com/en/copilot/how-tos/copilot-sdk/auth/server-to-server-tokens) says use a short-lived installation access token when a service needs to make Copilot requests on behalf of an organization without a user's credentials. In GitHub Actions, use the built-in `GITHUB_TOKEN` instead.

HTTP 200. Final URL `https://docs.github.com/en/copilot/how-tos/copilot-sdk/auth/server-to-server-tokens.md`. `Date: Fri, 04 Dec 2026 12:02:43 GMT`. 8,743 bytes, 201 lines. On that file I counted `generally available` 0 and `public preview` 0. The status sentences live on the changelog and on the admin note. The setup page prints the steps.

If the caller is a workflow in an organization-owned repository, the Actions section grants the built-in token `contents: read` and `copilot-requests: write`, then passes `GITHUB_TOKEN` from `secrets.GITHUB_TOKEN`. The next sentence says the organization's Allow use of Copilot CLI billed to the organization policy must be enabled. That approach needs no GitHub App or stored authentication secret.

If the caller sits outside GitHub Actions, follow the other-services section.

- Create a GitHub App with the Copilot Requests organization permission set to Read-only.
- Install it on the organization that usage should be attributed and billed to.
- When you generate the installation access token, the permissions object the page prints is `organization_copilot_requests` set to `read`.
- Pass the resulting `ghs_` token to the SDK's `gitHubToken`, `github_token`, or the equivalent option. For an existing runtime URI, set it as `COPILOT_GITHUB_TOKEN` on the runtime process instead.

The organization must be enabled for Copilot requests from GitHub App installations. Installation tokens expire after one hour. That `one hour` sentence appears once on this file, as the expiry. The changelog stripped text has zero `one hour`. Short-lived, on the changelog, is the shorter wording. The hour is the setup page's.

The note under those steps says no signed-in user is required. `useLoggedInUser: false` turns off automatic credential discovery, including environment variable tokens such as `COPILOT_GITHUB_TOKEN`, so pass the installation token through the SDK's explicit token option.

Read that note before you export the token and expect the SDK to discover it. The same page, later, says that for an existing runtime URI you set `COPILOT_GITHUB_TOKEN` on that runtime process. Those are two sentences. The flag-off sentence is for the client you construct. The environment-variable sentence is for a runtime that is already running at a URI.

The [admin page](https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-organization/manage-app-copilot-access) says you do not need to enable the Allow use of Copilot CLI billed to the organization policy for this app method. That policy applies to a different authentication path. I fetched that markdown this morning. HTTP 200. 4,362 bytes, 52 lines. `Date: Fri, 04 Dec 2026 12:02:44 GMT`. The policy name appears once on that file, in that sentence. It appears once on the setup file, in the Actions sentence that says the policy must be enabled.

Same name. Two paths. The Actions caller enables it. The app caller leaves it on the Actions path.

The [authentication page](https://docs.github.com/en/copilot/how-tos/copilot-sdk/auth/authenticate) has a methods table I fetched the same morning. HTTP 200. 19,593 bytes, 565 lines. `Date: Fri, 04 Dec 2026 12:02:46 GMT`. The Environment Variables row's use-case cell says "CI/CD, automation, server-to-server" and the subscription cell says Yes. The next row is named Server-to-server authentication. Its subscription cell says "No user subscription; organization policy required." On that file I counted `Allow use of Copilot CLI` 0. The phrase "organization policy required" does not print the Actions switch name. Open the setup page and the admin page when you need that name.

## Pass the token on the SDK option

The setup page's TypeScript sample assumes the minted token is in `INSTALLATION_TOKEN`. It passes that value as `gitHubToken` and sets `useLoggedInUser` to false.

```typescript
import { CopilotClient, RuntimeConnection } from "@github/copilot-sdk";

const token = process.env.INSTALLATION_TOKEN;
if (!token) throw new Error("INSTALLATION_TOKEN is required");

const client = new CopilotClient({
    connection: RuntimeConnection.forStdio(),
    gitHubToken: token,
    useLoggedInUser: false,
});
```

The Python sample on the same page uses `github_token` and `use_logged_in_user=False`. The option names differ by language. The token still goes on the explicit option, and logged-in-user discovery stays off.

`INSTALLATION_TOKEN` in the sample is the page's placeholder. Put the `ghs_` token there. The page says installation tokens expire after one hour. Mint a new one before that hour is up, then restart the SDK client if it is a child process. For an in-process runtime, or a runtime that is already running, restart the host runtime with the new token.

The troubleshooting table on that page prints the checks beside the symptoms. A `401 Unauthorized` can mean the token is expired or invalid, and the check is to mint a new installation token. A `403` that says Copilot requests with GitHub App installation access tokens are not enabled points you at confirming the organization supports that authentication. A requested model that is unavailable points you at the organization's Copilot policy and at whether the bundled runtime supports the model. A wrong account billed points you at confirming the installation belongs to the organization you meant.

Read-only still spends credits. The admin page says the app must have Copilot Requests set to Read-only. In this context, the page says, Read-only does not mean the app cannot incur costs. The permission authorizes requests that consume the organization's AI credits. The setup page's JSON uses `read` for `organization_copilot_requests`. That key appears once on the setup file. The admin markdown has zero hits for `organization_copilot_requests`.

Personal account and enterprise installations cannot use this authentication method. That sentence is on the admin page. The changelog stripped text has zero `Personal account` and zero `enterprise installations`. Install the app on the organization that should pay.

The admin page says you cannot create a budget for an individual app or installation, and a budget that only sends alerts does not stop spending. To block requests after the limit, enable Stop usage when budget limit is reached. I counted `Stop usage` twice on that file and zero times on the stripped changelog. The changelog's sentence is the shorter one: budgets and spending controls continue to apply.

## Read the preview line

The admin page opens with a note. Authentication to Copilot with organization installation access tokens is in public preview and subject to change.

I counted that preview sentence once on the markdown. I counted `generally available` 0 on that file. The HTML of the same URL, fetched the same minute, has `generally available` 0 and the preview sentence 3 times. The changelog, fetched the same minute, says generally available.

Read both. The changelog is the status announcement, including the sentence that an existing preview setup needs no changes. The admin note is still on the page I fetched. Don't quote the admin page as if it already says generally available. Don't quote the changelog as if it prints the SDK option names. Those names are on the setup page.

## Find the app in the CSV

The changelog says organization owners can identify app-attributed usage in AI usage CSV reports. It leaves the column name off. I counted `app_client_id` 0 on the stripped changelog.

The admin page says app attribution is available in CSV exports, not in the AI usage view on GitHub. Download an AI usage report. Find rows with your organization in the `organization` column and a value in `app_client_id`. Match that value to `client_id` from the list-app-installations endpoint. The `app_slug` value names the app.

`app_client_id` appears three times on that markdown. The field is empty for usage attributed to a user, for GitHub Actions, for other GitHub-owned apps, and for historical usage from before app attribution was available. An empty cell on an Actions row is that empty-field sentence. A filled `app_client_id` on an app row is the attribution the changelog points at the CSV for.

To stop one app, suspend or uninstall the installation. The changelog says that stop in fewer words. The admin page adds that suspending or uninstalling also blocks the installation's access to other organization resources.

Open the changelog and read the generally available sentence. Open the admin page and read the preview note. If those two sentences still disagree when you look, pass the token on `gitHubToken` or `github_token` with logged-in-user discovery off, and look for the app in `app_client_id` on the CSV.

The same morning's feed also has the December 3 note on Copilot code review dependency scans. I opened that page. Both scans are in public preview there. That click path is a different how-to.

If the preview app was already installed, does a report you download today show `app_client_id` filled in for that app's rows, or still empty on rows from before attribution was available?
