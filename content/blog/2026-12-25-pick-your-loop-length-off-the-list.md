---
title: "Pick Your Loop Length Off the List"
excerpt: "fal's H3 Max loop endpoints take six durations instead of the round numbers you would expect. Leave duration alone and you get 8.5 seconds at 768P in 16:9."
description: "fal's H3 Max loop endpoints take six durations instead of the round numbers you would expect. Leave duration alone and you get 8.5 seconds at 768P in 16:9."
author: "Jasmine Naderi"
authorKey: jasmine
series: jasmine
categories:
  - "Jasmine's Workshop"
  - "AI Video"
date: "2026-12-25T07:00:00-05:00"
canonicalUrl: https://www.smfclearinghouse.com/blog/2026-12-25-pick-your-loop-length-off-the-list
image: /images/blog/2026-12-25-pick-your-loop-length-off-the-list.svg
---

You want a plate that repeats cleanly behind a title card. Or a product spin that never cuts. fal put loop endpoints for MiniMax H3 Max up on December 24, and the length field is not what you would guess.

It takes one of six numbers: 2.125, 4.25, 6.375, 8.5, 10.625, or 12.75 seconds. Leave it out and you get 8.5. The [schema](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=minimax/h3-max/text-to-video/loop) describes it as a loop that "plays seamlessly on repeat: its last frame flows straight back into its first."

MiniMax's own [Create Video Generation Task page](https://platform.minimax.io/docs/api-reference/video-generation-v2-create.md) describes `duration` as a required integer and gives H3-Max a 5–15 second range. The word loop is not on that page. The six fractional lengths belong to fal's endpoint, so do not plan around the 5 or 10 you are used to.

## Pick the endpoint

- `minimax/h3-max/text-to-video/loop` when you have only words.
- `minimax/h3-max/image-to-video/loop` when the loop starts from a still. `image_url` is required, it becomes the first frame, and the canvas follows the image.
- `minimax/h3-max/reference-to-video/loop` when you are feeding reference images, video, or audio. The [changelog](https://fal.ai/changelog) names only the first two, but the [reference page](https://fal.ai/models/minimax/h3-max/reference-to-video/loop) and its schema are live.

All three require `prompt`.

## Set the shape yourself

On text-to-loop, `aspect_ratio` defaults to `16:9` and `resolution` to `768P`. If you need a vertical 1080p loop, say so twice: `aspect_ratio` of `9:16`, `resolution` of `1080P`. The schema calls 1080P "latent refinement from a native 768P loop," so it is a second pass on a 768p render, not a native 1080p generation.

Image-to-loop has no aspect field at all. Crop the still to the shape you want and the output follows it. On reference-to-loop the aspect default is `adaptive`.

## Write for one motion

The prompt guidance is specific. Text-to-loop: "A single subject repeating one motion under a still or steadily tracking camera loops best." Image-to-loop: "Continuing the motion the image already shows loops best." The `image_url` description adds that a still with motion blur loops better than a sharp one. Take that seriously when you pick the frame — a steady camera and one small movement is what these endpoints are built for.

Leave `prompt_expansion_mode` on its default, `balanced`. `quality` spends up to about 30 seconds rewriting your prompt. `disabled` skips the rewrite.

## Refs, length limits, and the bill

If you use references, the ceiling is 12 files: 9 images, 3 video, 3 audio. Each video and audio clip runs 2–15 seconds, 15 seconds combined. Name them in the prompt as "Image 1," "Video 1," "Audio 1," in list order.

The text-to-loop and image-to-loop pages print $0.0325 per second at 480p, $0.052 at 768p, and $0.104 at 1080p, marked as promotional, 35% off. The same paragraph says the discount ends October 31, and that date is past. The reference page prints the post-promo $0.05, $0.08, and $0.16 plus 4,096 reference tokens included and $0.02 per 1,000 after. At the promo text rate, 8.5 seconds at 768p comes to $0.442 — my multiplication, not a printed figure.

One thing to check before you build around it: none of the three loop schemas has a `generate_audio` field. Plan to lay sound in the edit.

Six lengths, two fields to set, one motion per shot. That is the whole control.
