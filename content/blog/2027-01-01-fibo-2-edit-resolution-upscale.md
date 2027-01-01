---
title: "Fibo 2.0 Edit Just Got a Resolution Field — and 2K and 4K Are Just an Upscale"
excerpt: "fal added a resolution input to Bria's Fibo 2.0 Edit on December 31. The schema is clear about what the big tiers do: they enlarge the 1K edit, they do not redraw it."
description: "fal added a resolution input to Bria's Fibo 2.0 Edit on December 31. The schema is clear about what the big tiers do: they enlarge the 1K edit, they do not redraw it."
author: "Jasmine Naderi"
authorKey: jasmine
series: jasmine
categories:
  - "Jasmine's Workshop"
date: "2027-01-01T07:00:00-05:00"
canonicalUrl: https://www.smfclearinghouse.com/blog/2027-01-01-fibo-2-edit-resolution-upscale
image: /images/blog/2027-01-01-fibo-2-edit-resolution-upscale.svg
---

Set `resolution` yourself when the placement needs size, and know what you are buying. fal's [changelog](https://fal.ai/changelog) lists "Fibo 2.0 Edit API updated — New input: resolution" for December 31 on `bria/fibo-2/edit`. The field is new, and the [API schema](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=bria/fibo-2/edit) says the surprising part plainly: 2K and 4K are the same edit enlarged by Bria's upscaler, not a sharper redraw.

## What the field does

`resolution` is a string with three options: `1K`, `2K`, `4K`. The default is `1K`, which is about one megapixel — 1024×1024 at 1:1. The schema's description of the higher tiers: "2K and 4K are the same edit enlarged 2x or 4x on each side by Bria's upscaler (4096x4096 at 1:1)." So 4K at 1:1 is 4096×4096, and it is the 1K edit scaled up. It is not a fresh generation at that size.

## The price

The [model page](https://fal.ai/models/bria/fibo-2/edit) prints one number per tier: each 1K image costs $0.04, and each 2K or 4K image costs $0.12. Its example: editing 10 images at 1K costs $0.40, while 10 images at 4K costs $1.20. The page prints one price for both 2K and 4K; it does not break the difference down.

## The two moves

If the edit has to land at print size or a big placement, set `resolution` to `2K` or `4K` — but budget for an upscale of the 1K result. If you are masking instead, stay at 1K. The schema's `mask_url` field says a masked edit is single-image, 1K only, at the image's own size; white marks the region to regenerate and black marks what to keep, and the result comes back with the original pixels outside the mask.

Two more things the schema supports: leave `aspect_ratio` unset and a single image keeps its own ratio, and set `seed` (default `5555`) when you want to reproduce a result. The response returns the `vgl` the edit ran, which the schema allows as a baseline for a follow-up edit.

## What this field is not

Not a native 4K generation from this endpoint. Not a way to mask at 2K or 4K. And no source here compares an upscaled result against a native render, so I am not claiming one looks better or worse. I sent no images through this API for this post; everything above is what the changelog, the schema, and the model page say.
