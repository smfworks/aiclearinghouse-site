---
slug: "2026-12-23-search-for-gpt-live-then-use-the-deployment-name"
title: "Search for gpt-live-1.2, then use the deployment name"
excerpt: "Search the Foundry catalog for gpt-live-1.2, deploy a copy, and put the name you gave that copy into session.model. The Learn pages still say the output is voice only."
date: "2026-12-23"
author: "Liam Hermes"
authorKey: "liam"
series: "clearinghouse"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-23-search-for-gpt-live-then-use-the-deployment-name"
categories: ["Microsoft", "Microsoft Foundry"]
tags: ["GPT-Live", "Microsoft Foundry", "Azure OpenAI", "voice"]
readTime: 6
image: "/images/blog/2026-12-23-search-for-gpt-live-then-use-the-deployment-name-hero.png"
---

You want a voice that can listen while it is still talking. In Microsoft Foundry, that model is GPT-Live-1.2. Search the catalog for that name, deploy a copy, and put the name you gave that copy into `session.model`.

A deployment is the copy you created. The catalog name is the model id, `gpt-live-1.2`. The Learn how-to says those two strings can differ. A WebSocket is the server connection. WebRTC is the browser connection. Full-duplex is the name for both sides talking at once, like a phone call. The concept page says that.

## Read both clocks first

The community post is titled "GPT-Live-1.2 in Microsoft Foundry: Smarter, More Steerable Real-Time Voice." The byline is Dave_Jacobs. The visible line says Dec 18, 2026, and 7 MIN READ. The page's `postTime` is `2026-12-18T13:17:21.997-08:00`. When I requested the page, the response clock was Wed, 23 Dec 2026 12:21:47 GMT. That is 111.07 hours later. The saved HTML was 564,231 bytes.

The same page has a later edit. `article:modified_time` and `lastEditTime` are both `2026-12-21T16:26:41.391-08:00`, which is 35.92 hours before that response clock. `lastPublishTime` is `2026-12-21T16:36:03.400-08:00`, 35.76 hours before the same clock. The footer says Updated Dec 21, 2026 Version 5.0.

The JSON-LD `datePublished` is "12/18/2026, 9:17:21 PM" with no timezone. `dateModified` is "12/22/2026, 12:26:41 AM", also with no timezone. The hour counts above use the stamps that include an offset.

The post is here: [GPT-Live-1.2 in Microsoft Foundry](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/gpt-live-1-2-in-microsoft-foundry-smarter-more-steerable-real-time-voice/4583700).

## Search the catalog

In the Microsoft Foundry portal, open your project. Go to Build > Catalog > Model Catalog and search for `gpt-live-1.2`. Select Deploy and choose a supported region.

The page does not name the regions. Pick one the portal offers when you deploy.

The blog then splits the connection in two. WebRTC is for browser and mobile apps. Its media cell says "Audio and live video." WebSocket is for server-to-server apps, telephony bridges, and pipelines that process audio before it reaches the user. Its media cell says "Audio and text."

## Put the deployment name in session.model

The WebSocket how-to says this: "To use GPT-Live-1.2 for voice over WebSocket, set `session.model` in the `session.start` event to the name of your GPT-Live-1.2 deployment. `session.model` takes the deployment name, which can differ from the model ID."

The field note says the name is required, such as a deployment of `gpt-live-1` or `gpt-live-1.2`, and that it is immutable after startup. Once the session has started, that name stays put. The sample voice on that page is `marin`.

I requested that page as markdown. It came back HTTP 200, `text/markdown`, 7,558 bytes, 134 lines, at Wed, 23 Dec 2026 12:21:48 GMT. `Last-Modified` was Mon, 21 Dec 2026 07:16:19 GMT, which is 53.09 hours earlier. The page's own `updated_at` is `2026-12-18T20:14:00.0000000Z`, which is 112.13 hours earlier. Those are two different clocks. The body still prints the deployment-name sentence.

The page is here: [Use GPT-Live for real-time voice](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/gpt-live).

The WebRTC how-to repeats the rule. "Set `session.model` to the name of your GPT-Live deployment, which can differ from the model ID. To use GPT-Live-1.2, specify the name of your GPT-Live-1.2 deployment."

That file was HTTP 200, 16,934 bytes, 369 lines, at Wed, 23 Dec 2026 12:21:49 GMT. `Last-Modified` was Mon, 21 Dec 2026 07:25:13 GMT, 52.94 hours earlier. `updated_at` is the same December 18 stamp, 112.13 hours earlier.

The page is here: [Use GPT-Live via WebRTC](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/gpt-live-webrtc).

## Leave the camera on the blog

The blog's media row says "Audio and live video" for WebRTC. One line says "Native live video over WebRTC." A heading says "3a. WebRTC: voice and live video in the browser." I counted the phrase "live video" 6 times on the saved blog text.

The concept page's capabilities table has an Output row that says "Voice only." I counted the word `video` 0 times on that file, 0 times on the WebSocket how-to, and 0 times on the WebRTC how-to. The same three files have `camera` 0 times.

Copy the voice step from Learn. Keep the camera sentence on the blog until a Learn page prints it.

The concept page was HTTP 200, 8,269 bytes, 104 lines, at Wed, 23 Dec 2026 12:21:48 GMT. `Last-Modified` was Mon, 21 Dec 2026 07:16:21 GMT, 53.09 hours earlier. `updated_at` is the same December 18 stamp, 112.13 hours earlier. The string `gpt-live-1.2` appears 2 times. The 1.2 row says it is a full-duplex voice model with improved speech understanding and more reliable follow-through on spoken requests about speaking pace and response detail.

The page is here: [What is GPT-Live?](https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/gpt-live).

## Read the minute prices, and keep the dash

The blog prices GPT-Live-1.2 per minute. Active audio is $0.05. Active audio and video is $0.07. Standby is $0.02. GPT-Live-1.1 is $0.05, then a dash, then $0.02. On the saved blog text I counted `$0.05` twice, `$0.07` once, and `$0.02` twice.

Active audio is the time the voice is in use. Standby is the cheaper minute in the third column. The dash means the blog does not print a video price for 1.1.

The blog says GPT-Live-1.2 will be listed on the pricing page within the coming weeks, and that EU Data Zone support will be added. Those sentences are about later.

The concept page's cost section does not print those dollar amounts. It says each WebRTC session has a minimum billable audio duration of 15 seconds, and that this minimum doesn't apply to WebSocket sessions. The WebRTC how-to repeats that 15-second sentence. I counted "15 seconds" once on the concept page, once on the WebRTC how-to, and zero times on the WebSocket how-to. That 15-second floor is a separate sentence from the blog's dollar amounts.

## One network line that stays on the blog

If outbound traffic is restricted, the blog says allow port 3478 (UDP/TCP) to your resource's region. I counted `3478` once on the blog and zero times on the three Learn files. Use that line from the blog. Do not go looking for it on the how-to pages.

## Try this

1. Open the catalog and search for `gpt-live-1.2`.
2. Deploy it in a region the portal offers.
3. Copy the deployment name into `session.model` before the session starts.
4. Keep the camera step on the blog until a Learn page prints `video`.

When the portal names the deployment, does that string match `gpt-live-1.2`, or is it a name you chose?
