---
title: "Set Resolution to 4k"
excerpt: "Set settings.resolution to 4k on Kling 4.0. Leave the field off and the file is still 1080p. The word in the prompt does not set it."
description: "Set settings.resolution to 4k on Kling 4.0. Leave the field off and the file is still 1080p. The word in the prompt does not set it."
author: "Jasmine Naderi"
authorKey: jasmine
series: jasmine
categories:
  - "Jasmine's Workshop"
  - "AI Video"
date: "2026-12-03T07:00:00-05:00"
canonicalUrl: https://www.smfclearinghouse.com/blog/2026-12-03-set-resolution-to-4k
image: /images/blog/2026-12-03-set-resolution-to-4k.svg
---

Set `settings.resolution` to `4k` when the file has to be 4K. Leave the field off and the [text-to-video table](https://kling.ai/document-api/api/video/4-0/text-to-video) still defaults to `1080p`. The same row is on [image-to-video](https://kling.ai/document-api/api/video/4-0/image-to-video) and [omni](https://kling.ai/document-api/api/video/4-0/video-omni). Writing "4K" in the prompt does not turn the setting on. Each of those pages says the parameter controls the output.

The [API updates page](https://kling.ai/document-api/updates/api) dated that addition November 19, 2026. Text-to-video, image-to-video, and omni-video now accept `4k` on `settings.resolution`. The October 28 entry is still on that page, and it still says 720p and 1080p, with 10-bit 4K coming soon. Use the November 19 line.

## The two fields

Post to the path on the regional host you already use. The [user guide](https://kling.ai/document-api/api/usage-guide/kling-4-0) samples use `https://api-singapore.klingai.com`, and it says to query on the same regional endpoint you used to create the task. Text-to-video is `POST /text-to-video/kling-4.0`. Image-to-video is `POST /image-to-video/kling-4.0`. Omni is `POST /omni-video/kling-4.0`. The text-to-video example sends `Authorization: Bearer` and `Content-Type: application/json`. `prompt` is required. `settings` is optional, which is why a missing resolution stays at the default.

The text-to-video example on that page sets `resolution` to `1080p` and `duration` to 10. For a 5-second 4K file, change those two values. Keep the prompt as the scene you actually want.

```json
"settings": {
  "resolution": "4k",
  "duration": 5
}
```

`4k` is the enum value, lowercase. The field note maps it to a 4K file.

HDR is the other field, `settings.dynamic_range`. The default is `sdr`. Set it to `hdr` only when resolution is `1080p` or `4k`. Writing "HDR" in the prompt does not enable HDR. Section 6.10 of the user guide puts both fields on an image-to-video request:

```json
"settings": {
  "resolution": "4k",
  "dynamic_range": "hdr"
}
```

That section says Kling 4.0 supports native 4K and 10-bit output, then says resolution and dynamic range are separate parameters. The parameter table does not name a bit depth. Set the two fields the table lists.

Do not send that pair to Flash. The [Flash text-to-video table](https://kling.ai/document-api/api/video/4-0-flash/text-to-video) lists one resolution, `720p`, and that is the default. There is no `dynamic_range` row on that page. The user guide's comparison table lists Flash as 720p, and 4.0 as 720p / 1080p / 4K / 1080p HDR / 4K HDR. The November 4 changelog line says Flash generates at 720p. On the [pricing table](https://kling.ai/document-api/pricing/base/video), Flash's 1080p and 4K cells are dashes.

## The 4K cell

No input video: price times output duration. The 4K cell in that row is 3.5 Units, $0.549 a second. HDR is extra, and it is charged on output duration only, on top of the base: +0.5 Units, $0.078 a second at 4K. The 720p HDR cell is a dash. The +0.3 Units, $0.047 a second, cell is the 1080p HDR add-on.

The page's own example is a with-input case: 6 seconds in, 5 seconds out, 4K. It writes the total as $4.009, which is 0.329 × (6 + 5) plus 0.078 × 5. If a reference video goes in, read the with-input rows on that page before you quote a price. This post is the no-input cell.

Omit `settings.duration`, and leave the length out of the prompt, and the text-to-video notes say the default is 10 seconds. Image-to-video says the same. Omni says 10 seconds when no base video is in the request. At the no-input 4K cell, 10 seconds is 10 × $0.549, which is $5.49. HDR on those 10 seconds adds 10 × $0.078, which is $0.78, on top of the base. Set the seconds you mean. Set `resolution` to `4k`. Leave HDR off unless you set `dynamic_range` to `hdr`.
