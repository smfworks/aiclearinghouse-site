---
title: "Set Both to Match First Image"
excerpt: "Set resolution and aspect_ratio to match_first_image when the product still has to keep the file you already have. Leave them off and both default to auto."
description: "Set resolution and aspect_ratio to match_first_image when the product still has to keep the file you already have. Leave them off and both default to auto."
author: "Jasmine Naderi"
authorKey: jasmine
series: jasmine
categories:
  - "Jasmine's Workshop"
  - "AI Image"
date: "2026-12-08T07:00:00-05:00"
canonicalUrl: https://www.smfclearinghouse.com/blog/2026-12-08-set-both-to-match-first-image
image: /images/blog/2026-12-08-set-both-to-match-first-image.svg
---

Set `resolution` and `aspect_ratio` to `match_first_image` when the product still has to keep the file you already have. The [edit page](https://docs.bfl.ai/flux_3_1/flux31_image_edit.md) says that pair keeps the input image's dimensions. Leave both off and the [schema](https://docs.bfl.ai/api-reference/utility/generate-an-image-with-flux-3-1.md) defaults each field to `auto`.

Post the file to `https://api.bfl.ai/v1/flux-3.1-image`. Send `x-key` and `Content-Type: application/json`. `prompt` is the only required field. Put the pack shot first in `images`, a URL or base64, at most 20 MB each, at most 10 images, or 9 if you also send a mask. `additionalProperties` is false, so stay inside the fields that schema names.

## Write the pair

```json
"resolution": "match_first_image",
"aspect_ratio": "match_first_image"
```

`match_first_image` is in both enums. On aspect, the schema says it is the first image's. On resolution, it is the first image's pixel count. The second sample on that page sets only `aspect_ratio`. The mask sample sets both, and so does the edit page. Write both.

On the schema, `auto` is chosen from the prompt. The [overview](https://docs.bfl.ai/flux_3_1/flux31_image_overview.md) says the default can also come from the first input image, then tells you to set both fields on an edit that has to keep the dimensions of `images[0]`, inside 0.25 to 16.82 MP. The edit page says put the main scene first so `auto` or `match_first_image` inherits its framing. When the file's dimensions have to survive, write the pair.

For a local change on that pair, the edit page says untouched areas stay, without clipping overhangs or cast shadows. A painted mask is the stricter lock. It has to match image 1's aspect ratio. White may change. Black is kept. The size switch is still the pair.

## Leave the old size word

A body written for FLUX 3 Image will not set this size. That [schema](https://docs.bfl.ai/api-reference/utility/generate-an-image-with-flux-3.md) defaults `resolution` to `1k`. `match_input` keeps the first reference's own size, shrunk to 4 MP when the file is larger, or the nearest tier when `aspect_ratio` is set. The [FLUX 3 edit page](https://docs.bfl.ai/flux_3/flux3_image_layout.md) says the output is `1k`, and `match_input` is how you ask for the input size, up to 4 MP. Send `match_first_image` here. `match_input` is not in this enum. `1k` is a listed size, the pixels of a 1024 square, not the default.

If the ad needs an exact pixel size, set `width` and `height` together. Those override both fields. The schema's product is 250,000 to 16,822,272 pixels, aspect within 8:1. The overview adds a 177 px minimum side, and it says there is no divisible-by-16 rule.

Without a webhook, poll `polling_url` while status is `Pending`, `Reasoning`, or `Generating`. The overview's poll sends `x-key`. On `Ready`, download `result.sample` within 1 hour.
