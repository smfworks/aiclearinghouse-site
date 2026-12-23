---
title: "Name What to Separate, Then Count the Layers"
excerpt: "Ideogram 4.6 Layerize splits a flat still into a background and object layers. Write what to pull out, flip the text switch only if the headline has to change, and on fal each foreground layer is $0.03."
description: "Ideogram 4.6 Layerize splits a flat still into a background and object layers. Write what to pull out, flip the text switch only if the headline has to change, and on fal each foreground layer is $0.03."
author: "Jasmine Naderi"
authorKey: jasmine
series: jasmine
categories:
  - "Jasmine's Workshop"
  - "AI Image"
date: "2026-12-23T07:00:00-05:00"
canonicalUrl: https://www.smfclearinghouse.com/blog/2026-12-23-name-what-to-separate
image: /images/blog/2026-12-23-name-what-to-separate.svg
---

You have a finished still: a poster, a pack shot, a frame of key art. Now you need one thing off it on its own layer. The bicycle. The bottle. The prop.

On December 22, [fal's changelog](https://fal.ai/changelog) added Ideogram 4.6 Layerize under new releases. The entry says it "separates a flat image into a background and individual object layers at 1K or 2K, with optional text guidance and positioning data for recompositing the layers."

[Ideogram's page for the same tool](https://developer.ideogram.ai/v2/api-reference/images/layerize/ideogram-4-6.md) shows how to ask for it. Upload a poster, then set `prompt` to "Separate the bicycle and keep its shadow with it."

That sentence is the control. Leave the prompt off and the model picks. fal's schema says: "Leave unset to let the model pick every distinct object."

The layer count is also the bill. [fal's model page](https://fal.ai/models/ideogram/v4.6/layerize) charges $0.04 per input image, which includes the background, plus $0.03 for each foreground layer returned. One background and three foreground layers comes to $0.13. The price is identical at 1K and 2K.

Two defaults are worth a look before you send a file. Text stays inside the image layers unless you set `editable_text=true`. And on fal, `resolution` defaults to `auto`, which lets the model choose the tier.

## The steps

1. Send the flat image as `image` to `https://api.ideogram.ai/v2/design/layerize/ideogram-4-6`. Multipart form, `Api-Key` header. JPEG, PNG or WEBP, up to 50MB.
2. Name what to pull out and what travels with it. The doc's own wording is "Separate the bicycle and keep its shadow with it."
3. Set `editable_text=true` only if the lettering has to change later. The doc says lettering Ideogram cannot rebuild stays in an image layer.
4. On fal, set `resolution` to `1K` or `2K` yourself instead of leaving it on `auto`.
5. Want a number before you spend? Pass `dry_run=true` on Ideogram's endpoint. The doc says the request is validated and priced but not run, nothing generated or billed, and the response is a `PriceQuote`.
6. For a long request, set `async=true` or give a `webhook_url`, then poll `GET /v2/generations/{generation_id}` until it reports `completed`.
7. Settle `private` before anything goes public. True or omitted keeps the output private to your account. False publishes it to the public feed.
8. To rebuild the design in your own editor, make a canvas from `data[0].document.canvas.width` and `height`, draw `document.layers` back to front, place each at `box.x` and `box.y` and size it to `box.width` by `box.height`, then apply `rotation` around the center of the box.
9. To skip the assembly, pass `data[0].layerize_id` to `GET https://api.ideogram.ai/v2/design/html/{layerize_id}` with the `Api-Key` header. The standalone HTML file "includes the images and fonts."

## What changed from 3.0

The [3.0 page](https://developer.ideogram.ai/v2/api-reference/images/layerize/ideogram-3.md) returns detected text as positioned text blocks with matched fonts, sizes and colors, beside a text-free base image. 4.6 returns foreground objects as transparent layers, each with a box and a rotation. The difference is what comes back: single words you can restyle, or whole objects you can move.

On fal, the layers are in drawing order. The first is the background. Each later one draws on top at its box, which is how they go back together. Name the object in the prompt, pick the tier, and decide about text before you send the file.
