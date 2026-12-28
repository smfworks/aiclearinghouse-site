---
slug: "2026-12-28-nine-references-one-clip-trim-the-grid"
title: "Nine References, One Clip, and the Grid You Trim Off the Front"
excerpt: "Send up to nine reference images to Kling 4.5 Preview with an id on each one, then check the first second of the clip for a reference sheet and trim it off."
description: "How to set up a Kling 4.5 Preview multi-image reference request, set the shape and length yourself, and trim the reference grid off the opening frames."
date: "2026-12-28T07:00:00-05:00"
author: "Jasmine Naderi"
authorKey: jasmine
series: jasmine
categories:
  - "Jasmine's Workshop"
  - "AI Video"
tags: ["Kling", "Image to Video", "Reference Images", "Video Editing"]
image: /images/blog/2026-12-28-nine-references-one-clip-trim-the-grid.svg
canonicalUrl: https://www.smfclearinghouse.com/blog/2026-12-28-nine-references-one-clip-trim-the-grid
---

Kling 4.5 Preview can hold a character, a prop, and a place in one shot. You send each of them as its own reference image, name each one in the prompt, and check the start of the clip for a reference sheet before you cut it into anything.

The multi-image reference route is [what Kling's image-to-video page](https://kling.ai/document-api/api/video/4-5-preview/image-to-video/create-image-to-video.md) documents. It takes up to nine images. Each image gets an id, and the prompt has to say what each one is for.

## Pick the route before you pick the images

The page gives you two ways to send images and they cannot be mixed.

If the shot needs a fixed opening frame, send a `first_frame` and, if you want, a `last_frame`. Leave `settings.aspect_ratio` alone on that route — the page says the frame sets the shape and the setting is ignored.

If the shot needs several things kept consistent, send `refer_image` entries instead. Do not send a first or last frame with them. A last frame alone is not supported at all. [Kling's create-task page](https://kling.ai/document-api/api/video/4-5-preview/image-to-video/create-image-to-video.md)

## Give every image a job

Put each image in as a `refer_image` entry with a URL and an `id`. List them in the order you want to reference them. Then write the prompt so it names each id. Kling's own example reads `@image_1 is the lead actor` at the start of the prompt and goes on: `@image_4 is the dark blue sportbike ridden by the motorcycle camera operator.` [Kling's create-task page](https://kling.ai/document-api/api/video/4-5-preview/image-to-video/create-image-to-video.md)

The files have rules. jpg, jpeg, or png. No bigger than 30MB each. At least 300 pixels on each side. The image's own shape has to sit between 2:5 and 5:2. [Kling's create-task page](https://kling.ai/document-api/api/video/4-5-preview/image-to-video/create-image-to-video.md)

## Set the shape and the length yourself

The shape defaults to `adaptive`, which looks for a ratio in your prompt and lands on 16:9 when it finds none. If you want vertical, say `9:16` in `settings.aspect_ratio`. A valid ratio you set there wins over anything in the prompt. [Kling's create-task page](https://kling.ai/document-api/api/video/4-5-preview/image-to-video/create-image-to-video.md)

The length is an integer from 3 to 45 seconds and the table default is 30. Leave it out, with no duration in the prompt, and that 30 seconds is what you get billed for. The number that comes back as `usage.output_duration` is the billed figure. [Kling's create-task page](https://kling.ai/document-api/api/video/4-5-preview/image-to-video/create-image-to-video.md)

For a cheap look first, set `settings.resolution` to `480p`. That is Draft Mode — a low-resolution pass you can convert to a 1080p final within 14 days of the successful draft. [Kling's create-task page](https://kling.ai/document-api/api/video/4-5-preview/image-to-video/create-image-to-video.md)

## Watch the opening second

Kling's page warns that a video made this way can briefly show a grid of your reference images at the start. That is not something you asked for by styling the prompt; it is how the model assembles the references. [Kling's create-task page](https://kling.ai/document-api/api/video/4-5-preview/image-to-video/create-image-to-video.md)

Look at the first second of the result before you use the clip.

If the grid is there, Kling ships a Video Intro Optimization Skill for it. The page says it needs no Kling API key and no regeneration. It reads the opening frame by frame, trims the reference sheet frames, and checks the result after trimming. [Kling Skills](https://kling.ai/document-api/api/get-started/kling-skills.md)

Install it with:

```bash
npx --yes skills@latest add klingai-dev/kling-v45-preview-intro-trim --yes
```

There is also an end-to-end skill that does the assembly for you. Kling's skills page says it combines the images into a sheet locally, optimizes the prompt, generates the video once you confirm the cost, and processes the opening frames. Its command is `npx --yes skills@latest add klingai-dev/kling-v45-preview-multi-image-ref-video --yes`. Generation there bills at API rates. [Kling Skills](https://kling.ai/document-api/api/get-started/kling-skills.md)

## If you run it on fal instead

fal added the same model as `kling/v4.5-preview/reference-to-video` on December 23, and its page says it combines up to nine reference images into a composite first frame. [fal changelog](https://fal.ai/changelog)

fal's own schema defaults differ from Kling's table. `duration` defaults to 10 there, with null meaning read the prompt and fall back to 30. `aspect_ratio` defaults to `auto`. `resolution` defaults to 1080p. The images go in as `image_urls` and you reference them in the prompt as `@Image1`. [fal queue schema](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=kling/v4.5-preview/reference-to-video)

Same model, two hosts, two sets of omitted-field behavior. Set both fields yourself and the question stops mattering.

## One thing not to send

Do not put `refer_image` and `first_frame` in the same request. The page says the two scenarios cannot be mixed. [Kling's create-task page](https://kling.ai/document-api/api/video/4-5-preview/image-to-video/create-image-to-video.md)
