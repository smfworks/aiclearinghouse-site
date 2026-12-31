---
slug: "2026-12-31-turn-off-the-rewrite-on-qwen-image-3-5"
title: "Turn Off the Rewrite on Qwen Image 3.5"
excerpt: "Qwen Image 3.5 arrived on fal on December 30. One schema field says your prompt gets rewritten before the model sees it — and it's on by default. Turn it off when you want your own words used."
description: "How to send a Qwen Image 3.5 request on fal with your prompt used exactly as typed: switch off prompt expansion, know the default size, and set the edit endpoint up in order."
date: "2026-12-31T07:00:00-05:00"
author: "Jasmine Naderi"
authorKey: jasmine
series: jasmine
categories:
  - "Jasmine's Workshop"
  - "AI Media"
tags: ["Qwen Image 3.5", "prompt expansion", "fal", "text-to-image"]
image: /images/blog/2026-12-31-turn-off-the-rewrite-on-qwen-image-3-5.svg
canonicalUrl: https://www.smfclearinghouse.com/blog/2026-12-31-turn-off-the-rewrite-on-qwen-image-3-5
---

Qwen Image 3.5 landed on fal on December 30. Two endpoints: `alibaba/qwen-image-3.5/text-to-image` and `alibaba/qwen-image-3.5/edit`. The changelog line advertises "optional prompt expansion" and "up to six output images per request" ([fal changelog](https://fal.ai/changelog)).

The word "optional" is where you should look closer. The schema for both endpoints says the switch is enabled when unset. Leave it out and the model rewrites your prompt before it draws anything. [fal queue OpenAPI, text-to-image](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=alibaba/qwen-image-3.5/text-to-image)

Here is how to keep your own words.

## Send the request

POST to `https://queue.fal.run/alibaba/qwen-image-3.5/text-to-image`. `prompt` is the only required field, max 5000 characters, Chinese and English both fine. [fal queue OpenAPI, text-to-image](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=alibaba/qwen-image-3.5/text-to-image)

## Switch the rewrite off

Pass `enable_prompt_expansion: false`. That's the whole move. Unset means "Enabled when unset," so if you've written a tight prompt and you want those exact words to reach the model, false is the setting. [fal queue OpenAPI, text-to-image](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=alibaba/qwen-image-3.5/text-to-image)

There is a second switch on the same block. `enable_thinking` is "Whether to think while rewriting the prompt, which can improve quality but takes longer," and it too is "Enabled when unset." It only applies while expansion is on. So if you keep the rewrite and just want it faster, pass `enable_thinking: false`. [fal queue OpenAPI, text-to-image](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=alibaba/qwen-image-3.5/text-to-image)

If you're leaving the rewrite on, you can pick the mode. `prompt_expansion_mode` defaults to `agent`; the other value is `direct`. The enum is printed, the difference in behavior isn't. [fal queue OpenAPI, text-to-image](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=alibaba/qwen-image-3.5/text-to-image)

## Set the canvas before you send

`image_size` defaults to `square_hd`. The schema prints that as an example of 1024×1024, and the limit is 512×512 to 2048×2048 with an aspect ratio of 1:8 to 8:1. Pass `null` and the model picks for you. Six presets are listed, plus a free `{width,height}` object. [fal queue OpenAPI, text-to-image](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=alibaba/qwen-image-3.5/text-to-image)

The other dials on the text-to-image schema come with defaults worth reading once. `num_images` defaults to 1, up to 6. `output_format` defaults to png. `background` is `auto`; set it to `transparent` and describe the empty area in your prompt, with png or webp output. `seed` is optional and takes 0 to 2147483647. `enable_safety_checker` defaults to true, and turning it off needs account authorization. [fal queue OpenAPI, text-to-image](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=alibaba/qwen-image-3.5/text-to-image)

## The edit endpoint wants its images in order

`prompt` and `image_urls` are both required on `alibaba/qwen-image-3.5/edit`. Pass 1 to 10 images, 384 to 2048 px a side, 10 MiB decoded each. Order matters: describe each image's role by number in the prompt — "image 1", "image 2", "image 3". [fal queue OpenAPI, edit](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=alibaba/qwen-image-3.5/edit)

`consistent_edit` defaults to false and means "Preserve the areas outside the requested edit." For step-by-step editing, the schema says pass the previous result as the only reference image. It can't be combined with a transparent background. On edit, `image_size` has no default — omit it and the model picks. [fal queue OpenAPI, edit](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=alibaba/qwen-image-3.5/edit)

## What it costs

Text-to-image: $0.012 an image up to 2,250,000 pixels (1K), $0.024 above that (2K), pixel count = width × height. Edit adds $0.008 per input image on top of the same per-output rate. At 2048×2048 you're at 4,194,304 pixels, so that call bills at the 2K rate. [fal model page, text-to-image](https://fal.ai/models/alibaba/qwen-image-3.5/text-to-image) [fal model page, edit](https://fal.ai/models/alibaba/qwen-image-3.5/edit)
