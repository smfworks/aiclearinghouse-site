---
title: "Set the Image Resolution"
excerpt: "Set settings.resolution on Image 3.0, Omni, and O1. The 12/1/2026 update puts those models on the Image 4.0 structure, and the field still defaults to 1k."
description: "Set settings.resolution on Image 3.0, Omni, and O1. The 12/1/2026 update puts those models on the Image 4.0 structure, and the field still defaults to 1k."
author: "Jasmine Naderi"
authorKey: jasmine
series: jasmine
categories:
  - "Jasmine's Workshop"
  - "AI Image"
date: "2026-12-07T07:00:00-05:00"
canonicalUrl: https://www.smfclearinghouse.com/blog/2026-12-07-set-the-image-resolution
image: /images/blog/2026-12-07-set-the-image-resolution.svg
---

Set `settings.resolution` when the product still goes to Image 3.0, Omni, or O1. Under the heading `12/1/2026`, the [updates page](https://kling.ai/document-api/updates/api.md) says those models now support the new API, and that API follows the same structure as Kling Image 4.0. The [Image 4.0 table](https://kling.ai/document-api/api/image/4-0/image-generation.md) defaults `settings.resolution` to `2k`. The [3.0](https://kling.ai/document-api/api/image/3-0-omni/image-generation.md), [Omni](https://kling.ai/document-api/api/image/3-0-omni/image-omni.md), and [O1](https://kling.ai/document-api/api/image/o1/image-generation.md) tables default it to `1k`. Leave the field off and you get `1k`.

Post to the path in the create-task example. Those examples use `https://api-singapore.klingai.com`. Image 3.0 is `POST /image-generation/kling-3.0`. Omni is `POST /image-generation/kling-3.0-omni`. O1 is `POST /image-generation/kling-image-o1`. Send `Authorization: Bearer` and `Content-Type: application/json`. `settings` is optional on each of those pages, so a missing resolution stays at `1k`.

## Write the value the row lists

For a 2K product still, send `2k`. That value is on the 3.0 enum, the Omni enum, and the O1 enum.

```json
"settings": {
  "resolution": "2k"
}
```

The field notes map `1k` to 1K standard resolution and `2k` to 2K high-res. Omni also lists `4k`, and that note maps it to 4K high-res. Image 3.0 and O1 list `1k` and `2k`. Image 4.0 lists `2k`, `4k`, and `8k`, and maps `8k` to 8K ultra-high-res. Send a value the page you are calling actually lists.

The same `12/1/2026` line says the legacy API will remain available, and there are currently no plans to discontinue it. On these three paths, set `resolution`.
