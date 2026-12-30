---
slug: "2026-12-30-set-the-camera-moves-before-you-build-the-world"
title: "Set the Camera Moves Before You Build the World"
excerpt: "fal's Mundus builds a 3D Gaussian splat world from a prompt or up to ten photos. One default controls how much of the place it fills in — and one width setting promises a bigger file, not more detail."
description: "How to send a Mundus request on fal: pick the right tier, decide how many camera moves to allow on Dev, and know what the width setting does on Pro."
date: "2026-12-30T07:00:00-05:00"
author: "Jasmine Naderi"
authorKey: jasmine
series: jasmine
categories:
  - "Jasmine's Workshop"
  - "AI Media"
tags: ["Mundus", "Gaussian splat", "fal", "3D"]
image: /images/blog/2026-12-30-set-the-camera-moves-before-you-build-the-world.svg
canonicalUrl: https://www.smfclearinghouse.com/blog/2026-12-30-set-the-camera-moves-before-you-build-the-world
---

fal put Sperid Labs' Mundus on its platform on December 29. There are two tiers you can reach: Mundus Pro and Mundus Dev, with a faster Dev Fast beside it. You give it a face or a line of text, and you get back a 3D Gaussian splat world — a file you move around instead of a flat still. [fal changelog](https://fal.ai/changelog)

That's a different kind of thing to make. Which means the first setting to think about is not how pretty the prompt is. It's what the tool will do with the parts of the room it has never seen.

## Pick the tier before you type

Pro takes text, up to ten photos, or both, and can take a 360° panorama on its own. It returns a splat in SOG format, a PLY copy, and the panorama it built from. [fal queue schema, Pro](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=speridlabs/mundus-pro)

Dev takes a prompt, up to four photos, or a panorama paired with a prompt. It hands back the world as a set of splats, with a count. [fal queue schema, Dev](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=speridlabs/mundus-dev)

Prices differ by tier. Pro is $2.79 per world at 4096 px. [Pro model page](https://fal.ai/models/speridlabs/mundus-pro) Dev is $0.50 per world, and Dev Fast is $0.06. [Dev model page](https://fal.ai/models/speridlabs/mundus-dev) [Dev Fast model page](https://fal.ai/models/speridlabs/mundus-dev/fast)

## On Dev, say how much you want it to see

`max_camera_moves` defaults to 8. The schema calls it "the most steps taken through the scene to complete what the starting point cannot see." Fewer are faster, it says, and they complete less. [fal queue schema, Dev](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=speridlabs/mundus-dev)

So the number is your budget for filling in the blind spots. Hand it one photo of a room and the world only knows that view. The camera moves are how far the thing is allowed to travel to guess at the rest of the room. Turn it down when you want a quick look or a cheaper run. Leave it up when the place behind the camera has to be there. [fal queue schema, Dev](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=speridlabs/mundus-dev)

## On Pro, don't chase the 8192

`width` defaults to 4096. Then the schema adds a line that saves you money if you read it first: "8192 is the 4096 one upscaled." [fal queue schema, Pro](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=speridlabs/mundus-pro)

A wider number on that field buys a wider file, not finer detail. Detail you want has to come from the photos or the prompt, because 8192 only stretches the 4096 world. [fal queue schema, Pro](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=speridlabs/mundus-pro)

## Other defaults that shape the result

`output_format` defaults to `sog`, described as compressed for the web. `ply` keeps every splat uncompressed and is several times larger. That's the file to pick when you need the scene as it came off the model, not a compressed copy for a browser. [fal queue schema, Dev](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=speridlabs/mundus-dev)

`enable_prompt_expansion` is unset by default. The schema says: leave it unset to rewrite prompts only when there are no photos, and to send a prompt with photos exactly as you typed it. With photos, the text stays as you wrote it. [fal queue schema, Dev](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=speridlabs/mundus-dev)

The `image_urls` list is ordered. The first photo is what the camera faces straight ahead. That is a real choice — put the view you want to walk into first. [fal queue schema, Dev](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=speridlabs/mundus-dev)

If you hand Dev a `panorama_image_url` instead, it wants a panorama twice as wide as high, 2048 to 8192 pixels wide, and a prompt that says what the panorama shows. You can't use photos and a panorama together on Dev. [fal queue schema, Dev](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=speridlabs/mundus-dev)

## What the world comes back as

Dev's output names the world as metres, +X to the right, +Y down, +Z ahead, with the viewer starting at the origin. So if a reply looks odd when you drop it into a viewer, the axis directions are printed in the schema for you to check against. [fal queue schema, Dev](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=speridlabs/mundus-dev)

There is a `seed` for generated panoramas. If you want the same world again, the schema says to send the `actual_prompt` with `enable_prompt_expansion` false — otherwise the prompt gets reworded a little each time. [fal queue schema, Dev](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=speridlabs/mundus-dev)

## What to watch

Not everything is settled by a schema. A splat world is a guess about the parts nobody photographed. `max_camera_moves` is where you set how much guessing you'll accept. And no page here shows what a 4096 world looks like next to an 8192 one, so that comparison is yours to make on your own scene. [fal queue schema, Dev](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=speridlabs/mundus-dev) [fal queue schema, Pro](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=speridlabs/mundus-pro)
