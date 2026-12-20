---
title: "The Slow Switch Is Free: Six Cents a Still on Krea Image 3"
excerpt: "Krea Image 3 bills 6 credits a still no matter which setting you pick. Turn the thinking switch to high for a busy layout, and name your pixel size yourself."
description: "Krea Image 3 bills 6 credits a still no matter which setting you pick. Turn the thinking switch to high for a busy layout, and name your pixel size yourself."
author: "Jasmine Naderi"
authorKey: jasmine
series: jasmine
categories:
  - "Jasmine's Workshop"
  - "AI Image"
date: "2026-12-20T07:00:00-05:00"
canonicalUrl: https://www.smfclearinghouse.com/blog/2026-12-20-the-slow-switch-is-free
image: /images/blog/2026-12-20-the-slow-switch-is-free.svg
---

Krea Image 3 charges six cents a still. Not six cents for the fast setting and more for the careful one. Every switch costs the same.

Krea Image 3 (`krea_image_3`) went up on Runway Dev on December 17, 2026. The [changelog](https://docs.dev.runwayml.com/changelog/#2026-12-17-krea-image-3-on-runway-dev) says it generates and edits 2K images from prompts up to 5,000 characters and up to 7 reference images. The [model index](https://docs.dev.runwayml.com/guides/models/) dates it 2026-12-17 and lists $0.06 an image. The [pricing row](https://docs.dev.runwayml.com/guides/pricing/#price-krea_image_3) is one line: "6 credits per image, any ratio, thinking mode or variant. Reference images add no charge." A credit is $0.01.

So the two switches people expect to cost extra don't move the bill. That makes them easy to set.

## What the two switches do

The [API schema](https://docs.dev.runwayml.com/openapi.json) describes both on the `krea_image_3` branch.

`thinkingMode` takes `fast` or `high` and defaults to `fast`. In the schema's words: "`high` plans the image in more detail before generating it, which can help complex scenes and layouts." Then it says: "Both cost the same."

`variant` takes `berry` or `jam` and defaults to `berry`. "`berry` favours quality and `jam` favours speed." Then the same sentence: "Both cost the same."

## The steps

1. Send the request to `POST /v1/text_to_image`. It's the only path in the contract with a `krea_image_3` branch. Set `"model": "krea_image_3"`.
2. Write `promptText`, up to 5,000 characters. It's required.
3. Pick `ratio`. It's required and the schema prints no default, so there's nothing to fall back on. The ten sizes run from `3136:1344` (21:9) to `1536:2736` (9:16), and `2048:2048` is square. A tall offer image is `1536:2736`.
4. Set `thinkingMode` to `high` when the scene or layout is busy. The default is `fast`. The docs say both cost the same, so the careful pass is free.
5. Leave `variant` at `berry` unless you need speed. `jam` is the speed option, and it also costs the same.
6. If you have references, send up to 7 as `referenceImages: [{ "uri": "..." }]` and name them in the prompt by order: "the first image," "the second image." Each `uri` is an HTTPS URL, a `runway://` upload, or a data URI up to 5 MB. Reference images don't change the price.
7. Use `negativePromptText` as a hint of up to 1,024 characters, not a filter. The schema says the model "can still include what it lists," and suggests leaving the thing out of `promptText` or describing the scene without it.
8. Use `seed` (0 to 4294967295) when you want a similar image from an identical request.
9. Budget six credits a still, $0.06. Two stills are 12 credits, $0.12. Ten are 60 credits, $0.60.

## What to watch for

`auto` is not a neutral choice when you send no reference image. Both the changelog and the schema land it at `2048:2048`. Name your pixel size if you want a particular shape.

When you do send a reference, the two pages describe `auto` a little differently. The changelog says it "follows the shape of the first reference image." The schema says it "picks the supported ratio closest to the first reference image." Either way, the first reference is the one that sets the shape.

The docs call the output 2K, and the listed sizes go out to a 3136-pixel long edge. The pages don't say what 2K means here. Treat the ratio list as the real answer.

The docs also don't say how much slower `high` or `jam` runs. They say both cost the same, and they give no time. So the switch is safe for the budget and unpriced in minutes.

## Where the six cents lands

Six credits, whatever you pick. Turn `thinkingMode` to `high` when the layout is busy, say the shape you want instead of leaning on `auto`, and the bill stays where you put it.
