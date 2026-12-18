---
title: "Leave the Sound Off: A Silent Cut in PixVerse V7"
excerpt: "PixVerse V7 generates synchronized audio unless you tell it not to. Set audio to false on the request, keep the clip short, and score it yourself."
description: "PixVerse V7 generates synchronized audio unless you tell it not to. Set audio to false on the request, keep the clip short, and score it yourself."
author: "Jasmine Naderi"
authorKey: jasmine
series: jasmine
categories:
  - "Jasmine's Workshop"
  - "AI Video"
date: "2026-12-18T07:00:00-05:00"
canonicalUrl: https://www.smfclearinghouse.com/blog/2026-12-18-leave-the-sound-off
image: /images/blog/2026-12-18-leave-the-sound-off.svg
---

You want a vertical cut with your own music over it, or a plate you will lay a voiceover on. PixVerse V7 adds sound on its own. Its [model guide](https://docs.dev.runwayml.com/guides/models/) says native audio defaults to on, and the fix is a single field you can set to `false`.

PixVerse V7 showed up on Runway Dev on December 15, 2026, per the [Runway Dev changelog](https://docs.dev.runwayml.com/changelog/). The model id is `pixverse_v7`. Here is how to get a silent take out of it.

## Send the field

The guide's wording: "Native audio defaults to on (`audio: true`) and can be disabled (`audio: false`) at no price difference." The [API schema](https://docs.dev.runwayml.com/openapi.json) says the same: on all three video endpoints, `audio` is a boolean with `"default": true`, described as "Whether to generate synchronized native audio with the video."

Pick the endpoint by what you have:

- Text only, or text with references: `POST /v1/text_to_video`
- A first frame you already have: `POST /v1/image_to_video` with `promptImage`
- A clip to edit, or video plus references: `POST /v1/video_to_video` with `promptVideo`

Then set `"model": "pixverse_v7"` and add `"audio": false` to the set of fields.

```json
{
  "model": "pixverse_v7",
  "promptText": "A shopkeeper lifts a loaf from the case and sets it on the counter.",
  "audio": false,
  "duration": 5,
  "resolution": "720p",
  "ratio": "9:16"
}
```

## Pick the length and the shape

Leave `duration` alone and the guide says you get 5 seconds. The range is 3 to 60. Set it when you know what you want.

Leave `resolution` alone and you get `720p`. The other values are `480p`, `1080p`, and `2k`.

Text to video defaults to `16:9`. For a vertical cut, set `ratio` to `9:16`. Attach an image or video reference and the guide says the default becomes `auto` — and `auto` is rejected on a text-only call. Image to video does not take `ratio` at all; the output follows the input frame.

The guide caps `promptText` at 2,048 UTF-8 bytes and requires it on text to video and video to video. On image to video it is optional. `seed` takes an integer from 0 to 2147483647; the schema says a random seed is chosen when you leave it out.

## What it costs

The [pricing page](https://docs.dev.runwayml.com/guides/pricing/) lists four `pixverse_v7` rows, and credits cost $0.01 each.

| Resolution | Credits per second | 5 seconds |
| --- | --- | --- |
| 480p | 3.552 | 18 credits, $0.18 |
| 720p | 7.104 | 36 credits, $0.36 |
| 1080p | 14.208 | 72 credits, $0.72 |
| 2k | 26.64 | 134 credits, $1.34 |

Each generation rounds up to a whole credit, so the two decimals land on a round number. The page works the 720p case itself: a 5-second 720p video without reference video costs 36 credits ($0.36). That is the same number whether `audio` is `true` or `false` — the guide says the switch is free, and the price table has one row per resolution rather than an audio column.

Reference video seconds ride at the same per-second rate. Image references and audio references add no charge.

## A separate line from the vendor

PixVerse's own [launch post](https://pixverse.ai/en/blog/pixverse-unveils-v7), dated December 15, 2026, says V7 can output "clean footage without subtitles, text overlays, music, or voiceover." That is the vendor's sentence and it covers more than sound. Runway's page has no clean-footage field. Use `audio: false` for the audio, and plan to deal with any overlays in your edit.

## The short version

Set `"audio": false` on a `pixverse_v7` request. Leave `duration` off and you get 5 seconds; leave `resolution` off and you get 720p. Set `ratio` to `9:16` for a vertical cut from text. Five seconds at 720p is 36 credits, $0.36, with the sound off or on.
