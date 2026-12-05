---
title: "Set Platform to Google"
excerpt: "Set platform to google and resolution to 1920x1080 when the offer has to land in a YouTube frame. Leave platform off and the ad fills the whole frame."
description: "Set platform to google and resolution to 1920x1080 when the offer has to land in a YouTube frame. Leave platform off and the ad fills the whole frame."
author: "Jasmine Naderi"
authorKey: jasmine
series: jasmine
categories:
  - "Jasmine's Workshop"
  - "AI Image"
date: "2026-12-05T07:00:00-05:00"
canonicalUrl: https://www.smfclearinghouse.com/blog/2026-12-05-set-platform-to-google
image: /images/blog/2026-12-05-set-platform-to-google.svg
---

Set `platform` to `google` and `resolution` to `1920x1080` when the offer image has to land in a YouTube frame. The [ad resizer](https://developer.ideogram.ai/v2/api-reference/tools/ad-resizer.md) covers YouTube and Google Ads under `google`. Write `google`. The list has no `youtube` value.

Post the file you already have as `image` to `https://api.ideogram.ai/v2/tool/ad-resizer`. The body is multipart. The header is `Api-Key`. JPEG, PNG, or WEBP, at most 25MB. The POST returns a `generation_id`. Poll that id for the result.

## Set the pair

`resolution` is required. Format it `WIDTHxHEIGHT`. For a landscape YouTube or Google Ads frame, `1920x1080` is on the `google` row. That row also lists `3840x2160`, `1080x1080`, `2400x2400`, `2880x2880`, `1080x1920`, and `2160x3840`. A value off the list is a 400. Each output image has exactly those pixels, with or without a `platform`.

Leave `platform` off and the ad fills the whole frame. Set it, and the ad is generated inside the largest rectangle that fits that platform's safe zone for the aspect ratio you asked for. The space around that rectangle is filled in, so the file is still the resolution you set.

The page calls the job a reframe. It regenerates the layout so text and key elements stay legible at the new size.

`google` and `tiktok` take those seven sizes. `meta_stories`, `meta_reels`, legacy `meta`, and `snapchat` take only `1080x1920` and `2160x3840`. Send a landscape size to a Stories platform and the page returns a 400.

For Reels, write `meta_reels`. That value uses the largest rectangle inside its notched safe zone. Legacy `meta` uses a more conservative safe zone.

## Move the price in the prompt

If the price has to move while the frame changes, put that in `prompt`. The examples on the page are "remove the logo" and "put the price bottom-right." The page calls that an edit instruction to apply while reframing. The safe zone stays in `platform`.

## Poll, then download

Poll `GET /v2/generations/{generation_id}` until `status` is `completed` or `failed`. The [responses page](https://developer.ideogram.ai/v2/ideogram-api/responses-and-metadata.md) also lists `pending`. On `completed`, read `data`. If `is_image_safe` is false, `url` is an empty string.

Download the file. Image links last 24 hours. Poll the same id again and you get a new link. The ad resizer also accepts a `webhook_url` if you want the result delivered instead of polled.

```python
import requests

response = requests.post(
    "https://api.ideogram.ai/v2/tool/ad-resizer",
    headers={"Api-Key": "<api-key>"},
    data={
        "resolution": "1920x1080",
        "platform": "google",
    },
    files={"image": open("offer.png", "rb")},
)
print(response.json())
```

The sample on the page sends `tiktok` and `1080x1920`. Those two strings are the pair to change for a landscape YouTube frame. Both replacements are on the `google` row.

Write the v2 path. The [deprecations page](https://developer.ideogram.ai/v2/ideogram-api/deprecations.md) lists `POST /v1/async/ad-resizer` as the older endpoint, replaced by `POST /v2/tool/ad-resizer`. No v2 endpoint is deprecated. No endpoint has a removal date. The older path keeps working.
