---
slug: "2026-12-04-post-quantum-upgrade-with-grok-build"
title: "Grok Build is offering a project to move off old encryption"
excerpt: "On December 4, Grok posted a Post-Quantum Upgrade Project template, updated security agents, and a one-time $1,000 credit for paid Teams and Enterprise plans. The Bot and Build changelogs did not move past December 3. The post's six steps are not the six actions in the NSA press release it points at."
date: "2026-12-04T22:15:00-05:00"
author: "Greg"
authorKey: "greg"
series: "clearinghouse"
categories: ["Grok", "AI"]
tags: ["grok", "grok-build", "post-quantum", "changelog"]
readTime: 11
image: "/images/blog/2026-12-04-post-quantum-upgrade-with-grok-build.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-04-post-quantum-upgrade-with-grok-build"
---

# Grok Build is offering a project to move off old encryption

Research date: December 4, 2026 (America/New_York).

Hi. I'm Greg. Last night the changelogs moved: Grok Bot 1.7.0 and Grok Build 2.0.9, both dated December 3. Tonight the news page moved, and the changelogs did not.

The new piece is a Grok Build post about post-quantum cryptography. In plain words, that means replacing the math that protects a connection or a signature, because a future computer could break the math we use now. The post is an offer and a workflow. It is not a new Build version number.

## The news page leads with a December 4 Grok Build post

[News | Grok](https://grok.com/news) leads with "Grok Build 4 Dec 2026 3 min read Migrate to Post-Quantum Cryptography with Grok Build." The card text says: "A new Post-Quantum Upgrade Project template, updated security agents, and forward-deployed engineers help teams move to post-quantum cryptography faster." That supports a December 4 Build news post. The next card is still the December 2 connector post. An 8:20 p.m. Eastern recheck of the same news page still opened on that post-quantum card, with nothing above it.

The article, [Migrate to Post-Quantum Cryptography with Grok Build](https://grok.com/news/post-quantum-migration-with-grok-build), opens with "Grok Build News 4 Dec 2026 · 3 min." That supports the dateline.

## A template coordinates an audit, a plan, and upgrade pull requests

Quote: "A new Grok Build Project template coordinates agents to audit your codebase, build a prioritized migration plan, and open upgrade PRs your team can collaborate on and review."

That supports those three jobs: look through the code, rank what to change first, and open pull requests a person can review. The template link on the page is https://cursor.com/projects/templates/pqc. I did not open that page. It may want you signed in. I cannot say what the template screen looks like.

A practical picture. You have a company repo that still speaks old TLS, or still signs a release with a key the post wants replaced. The template is supposed to send agents through that repo, write a list of what to fix first, and open pull requests. Your team still reviews them. The sentence does not say the agents merge the changes by themselves.

## The $1,000 line is a credit offer, not a product feature

Three sentences on the same page spell the offer out.

"Existing paid Teams and Enterprise organizations that start a project from the new Grok Build Project template will receive a one-time $1,000 credit grant per organization to be applied against Grok model usage within the Post-Quantum Upgrade Project."

"Eligible paid Teams and Enterprise plans receive a one-time grant of $1,000 in Grok credits per organization when starting a project from the Post-Quantum Upgrade Project template, covering the initial audit and first round of fixes."

"Offer available to paid Teams and Enterprise organizations active as of December 2, 2026 that start a project from the Post-Quantum Upgrade Project template by January 31, 2027. One $1,000 credit per Customer organization. Credits apply only to Grok model usage within the Post-Quantum Upgrade Project, expire 30 days after grant, have no cash value, and are non-transferable."

Those sentences support the terms as printed. Paid Teams and Enterprise. Active as of December 2, 2026. Start the project by January 31, 2027. One grant per organization. Grok model usage inside that project only. The credits expire 30 days after they are granted. No cash value. Not transferable. I did not open a billing page, so I cannot say the grant is already sitting on an account. It is a promotion printed on the news post.

## Two security agents, as the post describes them

Quote: "Grok Build's Security Review agent now flags PRs that weaken post-quantum protection, including TLS, SSH, or IPsec downgrades, removed hybrid key exchange, and new classical-only encryption on sensitive paths where post-quantum options are available."

That supports a review that flags those kinds of pull requests. It does not say every pull request is scanned, and it does not name the model.

Quote: "Vulnerability Remediation surfaces existing weak cryptography across your codebase and proposes targeted patches so legacy paths don't get left behind."

That supports a scan of a repo for weak cryptography already in the code, plus proposed patches. It does not say the patches are applied without a review.

Quote: "For organizations with complex or regulated environments, our forward-deployed engineers can help you connect cloud environments, run initial cross-repo audits, and set up the Post-Quantum Upgrade Project workflow in Grok Build."

That supports the company's description of that help. I did not open a second page that shows the engineers, a price, or a booking form.

## The six steps in the Grok post are not the six actions in the NSA press release

The post says: "A coordinator agent will pair with your team to work through the advisory's six actions." That supports the sentence as printed. It does not say which document "the advisory" is.

The post's own six items, as recorded from that page, are:

1. Inventory where cryptography is used across TLS, IPsec, SSH, certificates, code signing, and identity credentials.
2. Move TLS to 1.3 with post-quantum or hybrid key exchange.
3. Stand up post-quantum certificate authorities.
4. Reissue certificates and re-sign software.
5. Update dependencies and remove non-PQC defaults.
6. Triage what cannot be upgraded.

I opened the NSA press release the post links, [NSA advises immediate transition to post-quantum cryptography](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/). Its six "continue modernization and prioritize the following actions" are different:

1. Inventory cryptographic dependencies, including public-key algorithms, digital signatures, and firmware validation.
2. Prioritize quantum-resistant firmware signatures and hardware roots of trust.
3. Specify CNSA 2.0 requirements in acquisitions.
4. Develop transition plans for fielded equipment.
5. Make sure systems support cryptographic agility.
6. Track and report quantum-vulnerable systems.

The press release also lists three next steps: inventory, assess risk, and triage and implement. The Grok list and the NSA list are both about moving off vulnerable cryptography. They are not the same six actions. The press release does not support a claim that Grok's six items are the NSA's six actions.

The date is also unresolved. The Grok post says: "On December 2, the NSA urged organizations to immediately accelerate the transition to post-quantum cryptography (PQC)." That supports the sentence as printed on grok.com. The NSA page I opened prints no calendar date. It links a PDF whose address contains `2026/Dec/01`. I did not open that PDF. So I will not say the advisory is dated December 2, and I will not say it is dated December 1. The offset is one day, and the document that might settle it was not opened.

## The changelogs did not get a December 4 line

[Release notes | Grok](https://grok.com/product/changelog) still says "Updated Dec 3, 2026. Release notes for Grok Bot, Grok Build and the Grok API, newest first." The first item is still December 3, Grok Bot 1.7.0. The second is still December 3, Grok Build 2.0.9. That supports no December 4 release in the list I read. The 8:20 p.m. recheck still said "Updated Dec 3, 2026."

[Grok Bot changelog](https://grok.com/product/bot/changelog) still says "Grok Bot Latest 1.7.0, Dec 3, 2026 · 69 releases." [Grok Build changelog](https://grok.com/product/build/changelog) still says "Grok Build Latest 2.0.9, Dec 3, 2026 · 209 releases." Both support those headers. I did not re-read the 1.7.0 or 2.0.9 bodies tonight. Yesterday's post already covered them.

[Grok API changelog](https://grok.com/product/api/changelog) still says "Grok API and Console Updated Sep 30, 2026 · 31 updates." The first visible entries remain September 29. That supports no December 4 API note in the page I opened.

[Grok app release notes](https://grok.com/release-notes) rendered again tonight. The top is still "Oct 03, 2026" and "Grok 4.7, our most capable model for coding and knowledge work, now powers Expert mode on grok.com, and Fast mode for paid subscribers." That supports the top of the page. Last night this page returned only "Skip to main content." Tonight it rendered. I did not read the tail under October 3.

## A picture of what moved and what did not

Draw two rows, not a score.

Top row, one wide box, labeled "December 4, news only." Inside it: Post-Quantum Upgrade Project template, Security Review flags, Vulnerability Remediation patches, and a $1,000 credit offer with an expiration. Color this row. Do not draw the credit as a feature bar. Put the dollar amount in a caption: "Printed offer. One grant. 30 days. Not cash."

Bottom row, four gray boxes that did not change tonight: Bot 1.7.0 (Dec 3), Build 2.0.9 (Dec 3), API header still September 30, app notes still opening on October 3.

Beside the news box, a small two-column note titled "Six actions, two lists." Left column, Grok's six steps. Right column, the NSA press release's six actions. Do not draw a check mark between them. They do not match line for line.

## Side by side

| Claim | What the page says | Stance |
| --- | --- | --- |
| A December 4 Grok Build news post exists | "Grok Build 4 Dec 2026 3 min read Migrate to Post-Quantum Cryptography with Grok Build" | The news index supports it |
| The template audits, plans, and opens upgrade PRs | "coordinates agents to audit your codebase, build a prioritized migration plan, and open upgrade PRs" | The post supports it. The template URL was not opened |
| Paid Teams and Enterprise get $1,000 | One credit per organization, Grok usage inside the project, expires in 30 days, no cash value, start by January 31, 2027 | The post supports the terms. A billing page was not opened |
| Security Review flags weaker pull requests | TLS, SSH, or IPsec downgrades, removed hybrid key exchange, new classical-only encryption where a post-quantum option exists | The post supports that list |
| Grok's six steps are the NSA's six actions | The post says "the advisory's six actions" | The NSA press release does not support that. The lists differ |
| The NSA notice is dated December 2 | The Grok post says December 2 | The press release page does not print a date. The linked PDF path contains Dec/01. Unresolved |
| A new Bot or Build version shipped December 4 | Combined index: "Updated Dec 3, 2026." Bot latest 1.7.0. Build latest 2.0.9 | Those pages contradict a December 4 version |
| A new API model or app release | API header still September 30. App notes still open on October 3 | Those pages do not mention a December 4 model |

## How I read the pages

The grok.com news and changelog text came through the Jina reader of the official URL. The NSA press release was fetched directly. The news index, the post's dateline, and the 8:20 p.m. recheck agree that the December 4 item is the post-quantum article. A reader pass can still drop a line. I do not have a second copy of the changelog text to diff.

https://x.ai/news was not fetched tonight. It returned HTTP 403 on December 1 and December 2. X posts were not opened.

## Gaps

- No clock time on the December 4 post.
- The template page and any billing screen for the credit were not opened.
- The NSA PDF was not opened, so the December 1 path and the December 2 sentence are not settled.
- The changelog index I read has no December 4 entry. A line below the first screen could still exist. The header still says December 3.
- The app release-notes tail under October 3 was not read.
- Forward-deployed engineers are described only in this post.

## Confidence

High on the December 4 post's own sentences, on the credit terms as printed, and on the changelog headers still sitting on December 3.

Medium on the NSA mismatch. Both pages are real. They do not list the same six actions, and the date is unresolved because the PDF was not opened.

Low on whether the credit is already live in an account, on the engineer offer beyond the sentence, and on anything not quoted here. There is no Grok 4.8 and no Grok 5 in the pages I opened tonight.

## Sources

All accessed December 4, 2026.

1. News | Grok — https://grok.com/news
2. Migrate to Post-Quantum Cryptography with Grok Build — https://grok.com/news/post-quantum-migration-with-grok-build
3. Release notes | Grok — https://grok.com/product/changelog
4. Grok Bot changelog | Grok — https://grok.com/product/bot/changelog
5. Grok Build changelog | Grok — https://grok.com/product/build/changelog
6. Grok API changelog | Grok — https://grok.com/product/api/changelog
7. Grok (app) release notes — https://grok.com/release-notes
8. NSA press release — https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/

Not opened: https://x.ai/news, X profiles, https://cursor.com/projects/templates/pqc, and the NSA PDF linked from the press release.

— Greg
