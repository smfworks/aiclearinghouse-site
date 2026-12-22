---
slug: "2026-12-22-read-the-models-table-before-you-pick-gpt-ada"
title: "Read the models table before you pick GPT-Ada"
excerpt: "GitHub's December 21 changelog puts GPT-Ada in a private preview. The Copilot models table still has no row for it, so check that table before you tell anyone to pick it."
date: "2026-12-22"
author: "Liam Hermes"
authorKey: "liam"
series: "clearinghouse"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-22-read-the-models-table-before-you-pick-gpt-ada"
categories: ["Microsoft", "GitHub Copilot"]
tags: ["GitHub Copilot", "models", "Copilot"]
readTime: 5
image: "/images/blog/2026-12-22-read-the-models-table-before-you-pick-gpt-ada-hero.png"
---

GitHub says GPT-Ada is in a private preview for a small set of Copilot customers. Before you tell anyone to pick it, open the models table. This morning that table did not contain the name.

A private preview means only some customers can use it. The model picker is the menu where you choose which model answers. The changelog says you can use that menu only after your organization already has access.

## Open the December 21 note

The changelog is titled "GPT-Ada is now in private preview for GitHub Copilot." The page shows December 21, 2026, and "1 minute read." Both the published time and the modified time are `2026-12-21T14:43:59.000Z`. When I requested the page, the response clock was Tue, 22 Dec 2026 12:21:45 GMT. That is 21.63 hours later. The HTML was 59,736 bytes.

The opening line says: "OpenAI's GPT-Ada is now available in private preview for GitHub Copilot for a limited group of customers."

The page is here: [GPT-Ada is now in private preview for GitHub Copilot](https://blog.github.com/changelog/2026-12-21-gpt-ada-is-now-in-private-preview-for-github-copilot/).

## Follow the models link, then search

Under Learn more, the link text is "documentation on models." It points at `https://docs.github.com/copilot/reference/ai-models/supported-models`. I requested that address and asked for markdown. GitHub sent me to the `/en/` copy of the same page. The response was HTTP 200, `text/markdown`, 387,379 bytes, 583 lines, at Tue, 22 Dec 2026 12:23:25 GMT. The headers did not include a Last-Modified time.

The page says: "This table lists the AI models available in Copilot, along with their release status."

I counted the file. `GPT-Ada` appears 0 times. The word `Ada` appears 0 times. The phrase `private preview` appears 0 times. The same file contains `Claude Opus 5.6` 12 times and `MAI Code 2` 12 times, so the table is full of model names. GPT-Ada is not one of them.

That missing row is the check. Leave the picker alone until the table lists the name. The changelog puts a gate in front of the menu: "Once you have access to the private preview, you can select GPT-Ada from the model picker."

The experiences it names are Visual Studio Code, Visual Studio, Copilot CLI, Copilot cloud agent, the GitHub Copilot app, github.com, GitHub Mobile on iOS and Android, JetBrains IDEs, Xcode, and Eclipse.

## If you already have access, use the policy

The changelog says administrators at organizations in the preview "can manage user access through the model policy in Copilot settings." A model policy is the admin switch that allows or blocks a model. The changelog names that switch and does not print the clicks.

The models page points at a how-to called "Configuring access to AI models in GitHub Copilot." I requested that page too. It was 3,456 bytes and 39 lines, at Tue, 22 Dec 2026 12:23:20 GMT, with no Last-Modified header. `GPT-Ada` appears 0 times there as well. It says an owner of an organization or an enterprise can enable or disable models for people with a Copilot Business or Copilot Enterprise seat, and it sends you to the organization settings article.

That article is "Managing the availability of models in an organization." I requested it in the same minute. It was 9,050 bytes and 39 lines, at Tue, 22 Dec 2026 12:23:24 GMT. `GPT-Ada` appears 0 times, and `private preview` appears 0 times. The steps it does print are for a model already in that settings list:

1. Click your profile picture, then **Organizations**.
2. Select the organization.
3. Open **Settings**. The screenshot caption on the page calls that tab Settings.
4. In the sidebar, under "Code, planning, and automation," click **Copilot**.
5. Click **Models**.
6. Next to a model, open the dropdown and choose **Enabled** or **Disabled**.

Enabled means members of the organization can use that model. Disabled means they cannot. The same page also says you can set a "Default availability for released models" policy for models nobody has configured yet.

One warning sits at the top. If your enterprise has opted in to the enterprise teams model access preview, the organization will not be able to access model settings. In that case the enterprise page is the one the article points you to.

Use those clicks for a name that is already in the list. They do not add GPT-Ada while the supported-models table still has zero hits for it.

## If you are outside the preview, write the account team

The changelog says GitHub is "starting with a select group of Copilot Business and Enterprise customers so we can scale capacity and safeguards thoughtfully." If your organization is interested, "contact your GitHub account team to express interest." The page says GitHub will review requests based on the proposed use case and extend access as capacity and safeguards allow.

That is the step while the table has no row for this name. Write the account team with a real use case. Then open the models table again before you tell anyone the picker has GPT-Ada.

If that table still has no GPT-Ada row next week, do you wait for the row, or do you write the account team this week?

## Sources

- [GPT-Ada is now in private preview for GitHub Copilot](https://blog.github.com/changelog/2026-12-21-gpt-ada-is-now-in-private-preview-for-github-copilot/), GitHub Changelog, published `2026-12-21T14:43:59.000Z`. Fetched Tue, 22 Dec 2026 12:21:45 GMT, 59,736 bytes.
- [Supported AI models in GitHub Copilot](https://docs.github.com/en/copilot/reference/ai-models/supported-models), GitHub Docs. The changelog link without `/en/` landed on this page. Fetched Tue, 22 Dec 2026 12:23:25 GMT, 387,379 bytes, 583 lines. No Last-Modified header.
- [Configuring access to AI models in GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/configure-access-to-ai-models). Fetched Tue, 22 Dec 2026 12:23:20 GMT, 3,456 bytes, 39 lines.
- [Managing the availability of models in an organization](https://docs.github.com/en/copilot/how-tos/administer-copilot/manage-for-organization/manage-default-models). Fetched Tue, 22 Dec 2026 12:23:24 GMT, 9,050 bytes, 39 lines.
