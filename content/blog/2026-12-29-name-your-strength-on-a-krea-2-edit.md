---
slug: "2026-12-29-name-your-strength-on-a-krea-2-edit"
title: "Name Your Strength on a Krea 2 Edit"
excerpt: "Krea 2 Image to Image ships on fal with strength defaulting to 0.99 — the schema says 1 fully replaces the input image. Say the number yourself if the source has to survive."
description: "How to send a Krea 2 Image to Image request on fal with strength set by hand, pick a tier by price, and set aspect_ratio instead of inheriting 1:1."
date: "2026-12-29T07:00:00-05:00"
author: "Jasmine Naderi"
authorKey: jasmine
series: jasmine
categories:
  - "Jasmine's Workshop"
  - "AI Image"
tags: ["Krea 2", "Image to Image", "fal", "strength"]
image: /images/blog/2026-12-29-name-your-strength-on-a-krea-2-edit.svg
canonicalUrl: https://www.smfclearinghouse.com/blog/2026-12-29-name-your-strength-on-a-krea-2-edit
---

Krea 2 Image to Image went live on fal on December 29. Three tiers landed: `krea/v2/large/image-to-image`, `krea/v2/medium/image-to-image`, and `krea/v2/medium/turbo/image-to-image`. Then you read the schema and find one field that will bite anyone who leaves it alone. [fal changelog](https://fal.ai/changelog)

`strength` defaults to 0.99. The schema's own words: "How much to transform the input image. 0 keeps the input image; 1 fully replaces it." So the default sits one hundredth of the way from "throw the source away." [fal queue schema](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=krea/v2/large/image-to-image)

`prompt` and `image_url` are the two required fields. The endpoint will not start without your picture. Omit `strength` and it still renders — just close to a redraw, if the number means what the sentence says. [fal queue schema, large](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=krea/v2/large/image-to-image)

## Say the number yourself

Send `strength` as a number between 0 and 1. Read it backward. Low numbers keep your source; high numbers let it go. [fal queue schema](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=krea/v2/large/image-to-image)

Pick the value from what you need to hold. A product shot that has to stay the same object — same label, same seams — is a low number. A re-light or a re-stage of the same subject sits higher. A full re-imagining is where 0.99 lives already. The schema gives you 0 and 1 as the ends; you choose where on that line your edit sits. [fal queue schema](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=krea/v2/large/image-to-image)

All three tiers describe `strength` identically. The default is 0.99 on each. No tier is kinder to a source left on defaults. [fal queue schema, medium](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=krea/v2/medium/image-to-image) [fal queue schema, medium turbo](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=krea/v2/medium/turbo/image-to-image)

## Price is the tier, not the strength

- `krea/v2/large/image-to-image` — $0.060 per image, or $0.065 with `image_style_references`
- `krea/v2/medium/image-to-image` — $0.030, or $0.035 with style references
- `krea/v2/medium/turbo/image-to-image` — $0.015, or $0.0175 with style references

That's the fal model pages for each tier. The price is per image, and the page puts no size or strength clause on it. [large](https://fal.ai/models/krea/v2/large/image-to-image) [medium](https://fal.ai/models/krea/v2/medium/image-to-image) [medium turbo](https://fal.ai/models/krea/v2/medium/turbo/image-to-image)

## Two more fields that change the frame

`aspect_ratio` defaults to `1:1`, and there are nine choices from `1:1` through `9:16`. If your source is a tall pack shot and you want that shape back, say so instead of accepting the square. [fal queue schema](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=krea/v2/large/image-to-image)

`creativity` defaults to `medium`. It's a four-step enum — `raw`, `low`, `medium`, `high` — and the schema says higher values drift from the prompt while lower values stay closer to it. That is a different dial from `strength`: one is how far the model wanders from your words, the other is how much of the picture it replaces. Both are yours to set. [fal queue schema](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=krea/v2/large/image-to-image)

`seed` defaults to nothing, so a seed gets picked for you. The response returns the seed that ran, so you can send that number back to get the same result again. [fal queue schema](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=krea/v2/large/image-to-image)

## What the schemas don't tell you

No pixel size is printed for any tier. Nothing on the page shows what a render at strength 0.4 looks like next to one at 0.9 — that comparison is yours to make on your own image. And there is no separate edit switch; `strength` is the whole control. [fal queue schema](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=krea/v2/large/image-to-image)
