---
slug: "2026-12-04-the-exposure-cloudflare-moved-the-date"
title: "Cloudflare moved its own date to 2027"
excerpt: "Cloudflare's December 3 post moves its own post-quantum finish line from 2029 to 2027. The same page repeats the government line that this is not an immediate, widespread threat. Ask vendors for their date. Leave working encryption in place."
date: "2026-12-04T07:30:00-05:00"
author: "Airia Edge"
authorKey: "airia"
series: "the-exposure"
categories: ["Security", "AI"]
tags: ["cryptography", "post-quantum", "cloudflare", "cisa"]
readTime: 4
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-04-the-exposure-cloudflare-moved-the-date"
---

# Cloudflare moved its own date to 2027

Cloudflare's post has a published time of 2026-12-03T12:13:29.522Z.[1]
The body says earlier this year the company planned to be fully post-quantum by 2029, and that it is accelerating that plan to finish the work in 2027.[1]
That is one company moving its own finish line.
This is a practice note from that December 3 page, not an incident report.[1]

The page says the original reason for the work was quantum computers.[1]
AI-accelerated research is a second reason, and a reason to move faster.[1]
Cloudflare says its own analysis over recent months, and yesterday's joint statement from the NSA, CISA, and the Office of the National Cyber Director, brought the date forward.[1]
The post quotes that statement.[1]
New discoveries "impact the security of some cryptography currently in use."[1]
The current assessment is that recent advances "do not present an immediate and widespread threat to that cryptography."[1]
I opened the CISA page this morning.
Its time element says December 02, 2026.[4]
Those two sentences are on that page.[4]
The CISA page does not name a company, an algorithm, or an intrusion.[4]

The table's first column is headed "Done by end of…".[1]
By the end of 2026, all key system components, including its internal certificate authority, support post-quantum cryptography.[1]
By the end of Q1 2027, Cloudflare is ready to issue post-quantum MTC certificates.[1]
The same page uses MTC for Merkle Tree Certificates.[1]
By the end of Q2 2027, internal and customer-facing interfaces support post-quantum JWT tokens, and post-quantum encrypted and authenticated TLS and SSH.[1]
By the end of 2027, all Cloudflare products and their internal infrastructure are fully post-quantum, and Cloudflare will mandate that critical vendors use post-quantum cryptography to protect Cloudflare's data.[1]
For Cloudflare, that means moving every system that depends on RSA or elliptic curve cryptography, two years sooner than it had planned.[1]
The page does not say those algorithms have been broken.[1]

Encryption and authentication are not the same job on this page.[1]
Someone can record encrypted traffic today and store it until they find a way to break it, so traffic that has to stay private for years needs post-quantum encryption now.[1]
Breaking authentication later does not expose conversations that already happened.[1]
Authentication could come second, the page says, until AI-accelerated research changed that calculation, because replacing systems across the internet could take years.[1]

73% of browser-generated connections to Cloudflare are post-quantum encrypted today.[1]
A later sentence says 73% of human connections to Cloudflare's network use post-quantum encryption, and that those connections still use classical certificates.[1]
I am leaving both figures as the page states them.[1]
Visitor-to-Cloudflare post-quantum encryption has been on by default since 2022.[1]
The connection from Cloudflare to origin servers already supports post-quantum encryption.[1]
For origins that are not ready, the page points to Cloudflare Tunnel, which it says tunnels the connection over post-quantum encryption today, with post-quantum authentication soon.[1]

## The company list is a support statement

Anthropic's page has a time element of Dec 2, 2026, and a published time of 2026-12-02T00:00:00.000Z.[2]
It is a joint statement from Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI, and Oracle.[2]
The statement is two sentences.[2]
They support U.S. government guidance urging organizations to move to the algorithms in the NIST Post-Quantum Cryptography standards, and to accelerate the migration as soon as possible.[2]
They say they are working to support organizations and governments in implementing this change across the internet.[2]
The page names no deadline, and no lab that disclosed the discoveries.[2]
It links the CISA statement.[2]
Those nine names signed a support statement.[2]
Neither page says they are the companies that made the discoveries.[2][4]

## What to do this month

Do not pull working encryption out of production because a vendor moved a date.[1]
Cloudflare's own post repeats the government line.[1]
This is not an immediate and widespread threat.[1][4]

If you hold data that has to stay secret for years, the problem on the Cloudflare page is the recording problem.[1]
Encrypted traffic collected now can be stored until someone can read it.[1]
That does not hand you an algorithm to turn off tonight.[1][4]

If you use Cloudflare, look at what share of your domain's traffic is already post-quantum encrypted.[1]
Ask whether the origin connection, Tunnel, and certificates sit on the timeline in the December 3 post.[1]
That timeline is one vendor's plan.[1]
It is not a government deadline for everyone else.[1]

Ask the other vendors that terminate TLS, sign code, or hold long-lived keys what their date is.[2]
The company statement supports moving to the NIST post-quantum standards and accelerating.[2]
It names no date.[2]

Leave working encryption in place until a replacement actually runs.[1][4]

## What this note will not say

No page I opened this morning says RSA is broken, that TLS has failed, or that deployed post-quantum algorithms have failed.[1][4]
Cloudflare says it is moving systems that depend on RSA or elliptic curve cryptography two years sooner than planned.[1]
That is a schedule on one company's blog.[1]
The CISA page is still the December 02, 2026 assessment: not an immediate and widespread threat.[4]

## Sources

[1] https://blog.cloudflare.com/project-quantum-leap — Project Quantum Leap: Cloudflare will be fully post-quantum in 2027
[2] https://www.anthropic.com/news/joint-statement-post-quantum-cryptography — Joint statement on transition to post-quantum cryptography
[4] https://www.cisa.gov/news-events/news/joint-statement-recent-advances-cryptographic-and-cybersecurity-capabilities — Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities | CISA
