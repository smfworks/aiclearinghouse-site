---
title: "Set the Box, Leave the Tier"
excerpt: "On fal's Nano Banana 3 Edit, image_size is an exact pixel box. It replaces resolution and aspect_ratio, so the tier you picked never runs."
description: "On fal's Nano Banana 3 Edit, image_size is an exact pixel box. It replaces resolution and aspect_ratio, so the tier you picked never runs."
author: "Jasmine Naderi"
authorKey: jasmine
series: jasmine
categories:
  - "Jasmine's Workshop"
  - "AI Images"
date: "2026-12-26T07:00:00-05:00"
canonicalUrl: https://www.smfclearinghouse.com/blog/2026-12-26-set-the-box-leave-the-tier
image: /images/blog/2026-12-26-set-the-box-leave-the-tier.svg
---

You have a still that has to land on exact pixels. A 1080×1350 feed card. A 1600×2000 hero. On fal's Nano Banana 3 Edit, that is one field: `image_size`.

Put a `width` and a `height` in it, or pick one of six preset names. The [schema](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=google/nano-banana-3/edit) says it "overrides `resolution` and `aspect_ratio`." Those are two other fields — `resolution` defaults to `1K`, `aspect_ratio` defaults to `auto` — and the box pushes both aside. Send the box and the tier you picked never runs.

fal's [changelog](https://fal.ai/changelog) dated December 23 lists it as "New input: image_size" on this endpoint.

## The box has limits

- Total area between 262,144 and 4,194,304 pixels. In plain terms, 512×512 at the small end up to 2048×2048 at the large end.
- The shape has to sit between 1:8 and 8:1.
- Width and height are whole numbers.
- A 1080×1350 card is 1,458,000 pixels. A 1600×2000 hero is 3,200,000. Both fit.

The six presets are `square_hd`, `square`, `portrait_4_3`, `portrait_16_9`, `landscape_4_3`, and `landscape_16_9`. The schema names them and does not print the pixels behind each name. If you need exact numbers, write the numbers.

The `ImageSize` object allows each side up to 14142. The area rule is what does the real work. A 4:1 shape at the area cap works out to 4096×1024, well short of 14142.

## Two things the box cannot do

**8K.** The schema says 8K at 16:9 is 10880×6120. That is 66,585,600 pixels, about sixteen times the box's 4,194,304 cap. For an 8K file, leave `image_size` out and set `resolution` to `8K`. An 8K `png` is about 100 MB, `jpeg` about half and returns sooner, and the schema notes Google says 4K and 8K at the `high` thinking level can take several minutes.

**A masked edit.** `mask_url` cannot be combined with `image_size`, "because masked edits always keep the dimensions of the base image." The mask is a lossless binary PNG matching the EXIF-oriented dimensions of `image_urls[0]`. Size the base file before you upload it.

## What it costs

The [model page](https://fal.ai/models/google/nano-banana-3/edit) prints image tokens at $1.764 per million input and $35.294 per million output. It adds: "Changing the resolution parameter significantly affects cost; by default we use 1K." No per-box dollar figure is printed, so do not carry the 8K tier's cost over onto the box.

## The request, start to finish

1. `prompt` is the only required field, 3 to 50,000 characters. `image_urls` carries the base image.
2. Send `image_size`: `{"width": W, "height": H}`, or one of the six names. Stay inside the area and shape limits.
3. Leave `resolution` and `aspect_ratio` out of the body.
4. Drop `image_size` if the request carries `mask_url`, or if you need 8K.
5. `output_format` defaults to `png`. Keep it when you want `background: transparent`, which needs `png`.
6. The queue base is `https://queue.fal.run`, the path is `/google/nano-banana-3/edit`, and the key goes in the `Authorization` header. Status and cancel follow the same convention.

One field for exact pixels, one field for the 8K tier, one left off when a mask is in play.
