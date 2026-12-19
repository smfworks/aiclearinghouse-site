---
title: "Crop the Frame First: A Vertical Cut from a Still in Seedance 2.6"
excerpt: "Seedance 2.6 keeps the shape of a first frame, and ratio only chooses the resolution tier. Crop to 9:16 before you send it."
description: "Seedance 2.6 keeps the shape of a first frame, and ratio only chooses the resolution tier. Crop to 9:16 before you send it."
author: "Jasmine Naderi"
authorKey: jasmine
series: jasmine
categories:
  - "Jasmine's Workshop"
  - "AI Video"
date: "2026-12-19T07:00:00-05:00"
canonicalUrl: https://www.smfclearinghouse.com/blog/2026-12-19-crop-the-frame-first
image: /images/blog/2026-12-19-crop-the-frame-first.svg
---

You have a still you like, and you want a vertical clip out of it. Crop the still to the shape you want before you send it. On Seedance 2.6, the frame you hand over keeps its shape, and `ratio` picks only the resolution tier.

Seedance 2.6 (`seedance2_6`) went live on Runway Dev on December 18, 2026. The [changelog](https://docs.dev.runwayml.com/changelog/#2026-12-18-seedance-2-6-on-runway-dev) says it makes 4 to 30 seconds at 720p, 1080p, or 4K from text, a first frame with an optional last frame, or video, with optional generated audio. It also says there is no 480p output and no draft mode, and points to `seedance2_5` for draft. The [model index](https://docs.dev.runwayml.com/guides/models/) dates it 2026-12-18 and prices it from $0.32 a second.

## Where the shape comes from

The [API schema](https://docs.dev.runwayml.com/openapi.json) is blunt about this. On both image to video and text to video, the `ratio` description says: "With a first or last frame in `promptImage`, the video keeps the frame's shape and `ratio` only sets the resolution tier, so the delivered size follows the frame."

So a landscape still sent to a portrait request comes back landscape at the tier you picked. There is no field that reshapes a fixed frame. If you want a vertical cut, do the crop yourself first.

There is a second thing in the same schema worth knowing before you send. `promptImage` says: "Use position `first`/`last` for keyframe mode, or omit position for reference images. The two modes cannot be mixed." A still dropped in without a position is a reference image, and the opening frame is not fixed at all.

## The steps

1. Pick the endpoint by what you have. A still you want as the opening frame: `POST /v1/image_to_video`, with `"model": "seedance2_6"`. Text only: `POST /v1/text_to_video`. A clip: `POST /v1/video_to_video` with `promptVideo`.
2. Crop the still to the shape you want, 9:16 for a vertical cut, before the request goes out.
3. Send it with a position. `"position": "first"` makes it the opening frame; `"last"` holds a closing frame. Leave the position off and it is a reference, not a frame.
4. Set `ratio` to the tier, not the shape. The portrait values in the enum are `720:1280` for 720p, `1080:1920` for 1080p, and `2160:3840` for 4K. On a text-only call it defaults to `1280:720`.
5. Set `duration` to a whole number from 4 to 30 when you know the length. Text to video and video to video say it defaults to 5. The image to video description prints no default, so set it yourself rather than find out.
6. Budget at 720p unless you pick another tier. The [pricing page](https://docs.dev.runwayml.com/guides/pricing/) says 32 credits per second of output at 720p, 72 at 1080p, and 117 at 4K, plus 16 (720p), 36 (1080p), or 61 (4K) credits per second of input and reference video. Credit is $0.01. There is a 128-credit minimum, $1.28. Five seconds at 720p is 160 credits, $1.60; four seconds is 128, exactly the minimum. Reference images and audio are free, and combined video is capped at 30 seconds.
7. Decide about audio before you send. The `audio` field defaults to `true` on the image to video and video to video branches. `"audio": false` is the off switch.
8. If this is going to a grade or a composite, set `"outputFormat": "mov"` for the `.mov` instead of the default `.mp4`.

`duration: "auto"` is the variant maximum billed up front: 30 seconds. At 720p that is 960 credits, $9.60. Unused credits are refunded after the generation finishes, so it is a hold on the full amount, not a charge.

Worth knowing before you budget: the cheap draft path lives on `seedance2_5`. On 2.6 you pick a tier and pay for it.

## What to watch for

The frame rule and the position rule are both in the docs, and both are worth reading twice before a request goes out. Crop the still to 9:16, send it with `position: "first"`, and pick the portrait tier that matches your budget.

The schema leaves a few corners open, so this piece leaves them open too. A `ratio` whose shape disagrees with the frame is not described either way. The 128-credit minimum does not say how it lands across output and input seconds. And the image to video `duration` default is not printed. Set both fields explicitly and you do not have to lean on an unstated default.
