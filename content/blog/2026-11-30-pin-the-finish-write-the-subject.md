---
title: "Pin the Finish, Then Write the Subject"
excerpt: "Set grok-imagine-image-2.0, pin quality, and write the subject as one photograph. Auto is low on a new still and medium on an edit."
description: "Set grok-imagine-image-2.0, pin quality, and write the subject as one photograph. Auto is low on a new still and medium on an edit."
author: "Jasmine Naderi"
authorKey: jasmine
series: jasmine
categories:
  - "Jasmine's Workshop"
date: "2026-11-30T07:00:00-05:00"
canonicalUrl: https://www.smfclearinghouse.com/blog/2026-11-30-pin-the-finish-write-the-subject
image: /images/blog/2026-11-30-pin-the-finish-write-the-subject.svg
---

Pin the model and the quality before you write a word of the prompt. A new still on the Image API goes to `POST /v1/images/generations` with `model` set to `grok-imagine-image-2.0`. The [generation guide](https://docs.x.ai/developers/model-capabilities/images/generation) samples use that id, and the base URL in those samples is `https://api.x.ai/v1`.

Leave `quality` off and that guide says the default is `auto`. Auto currently uses `low` for a new picture and `medium` for an edit. You are billed at the quality that came back. Pass `low` or `medium` when you mean one. The field is documented for `grok-imagine-image-2.0` only. The [prompting guide](https://docs.x.ai/developers/model-capabilities/images/prompting-guide) repeats the same split.

If the call still says `grok-imagine-image-quality`, you are not choosing a finish. The [migration page](https://docs.x.ai/developers/migration/imagine-image-quality-nov-2) says that after November 2, 2026, requests to that slug on `/v1/images/generations` and `/v1/images/edits` are served by `grok-imagine-image-2.0` with `quality` set to `low`. The slug still resolves. `grok-imagine-image` (1.0) is not part of that redirect. `grok-imagine-image-pro` follows the quality slug to the same low serve. To see which price you got, read `usage.cost_in_usd_ticks`. The page says that field reflects $0.04 per 1K image and $0.06 per 2K image, plus $0.01 per input image on edits. gRPC responses from the xAI SDK also report `model` as `grok-imagine-image-2.0-low`.

## Match the sample to the client

The fields do not sit in the same place in every sample. In the Python OpenAI client, the generation guide puts `aspect_ratio` and `resolution` in `extra_body`. The migration page's Python sample puts `quality` in `extra_body` too. In curl, and in the JavaScript OpenAI samples, those fields sit on the JSON body. Match the sample for the client you are actually using.

Lock `aspect_ratio` if the pictures have to sit together. Omit it and the generation guide says you get `auto`, and the model picks. The prompting guide's photograph default is `3:2`. The generation guide's resolution list is `1k`, the default when you omit it, and `2k`. When fine detail has to be recognizable, the prompting guide says pin `medium` and `2k`.

The prompting guide's generation curl is the shape to copy when you mean to keep the file:

```bash
curl -X POST https://api.x.ai/v1/images/generations \
  -H "Authorization: Bearer ***" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "grok-imagine-image-2.0",
    "prompt": "...",
    "aspect_ratio": "3:2",
    "resolution": "2k",
    "quality": "medium",
    "response_format": "b64_json",
    "n": 1
  }'
```

Default output is a temporary URL. The generation guide says download or process it promptly, or ask for `b64_json` if the file has to stay.

## Write the subject first

The prompting guide's score is whether the subject in the frame is the subject you named. Palette and film grain come after that.

Open with one sentence that names the subject, the form it is in, what holds it, and the setting. Then name every key element, how many, and where the eye enters. State the camera angle once in that paragraph and repeat it in the composition paragraph in the same words.

Keep the same order in every prompt of a series: subject, details and focal point, art direction, light, color, composition. Write prose that describes one photograph.

A line like "make the coat darker" describes an attribute of that single picture. On a generation the model has no before. Describe the material. "Not shiny" gives it nothing to draw. A long avoid list spends the prompt on objects that then show up anyway. Keep a constraint only when it is a count or a specific object, and pair it with the thing you want. Name a plate, a bowl, and a skillet as different things. State texture once. "Slightly underexposed" and "crushed shadows" pull the picture dark. Leave out chromatic fringing, dust, and scratches. The model draws them as defects.

A single still outside a series needs four to six sentences: subject and details, then setting, then light, then crop.

## Edit only the change

Generate when there is no picture yet, or when the subject itself is wrong. Edit when the subject and the layout are already right and one to three details need to change.

Stay on `POST /v1/images/edits`, and send JSON. The [editing page](https://docs.x.ai/developers/model-capabilities/images/editing) says the OpenAI SDK's `images.edit()` is the wrong client. That method sends multipart, and this API wants `application/json`. Use the xAI SDK, the Vercel AI SDK, or a direct HTTP request.

Lead with the change. Follow with one sentence that keeps the same subject, angle, crop, and prop placement. The prompting guide's own line is the shape: "Replace the metal watch strap with a brown leather strap with cream stitching. Keep the same wrist, the same shirt cuff, the same angle, and the same desk." An edit that opens with "keep everything" barely moves. An edit that pastes in a full new prompt restages the scene.

On the JSON body, `image` is an object with `url` and `type: "image_url"`. On the xAI SDK, the printed sample passes `image_url` as a data URI. Don't swap those. A source can be a public URL, a base64 data URI, or a `file_id`. The [REST reference](https://docs.x.ai/developers/rest-api-reference/inference/images) says JPEG, PNG, or WebP.

If a fix does not land, change the words and point at the part. Repeating "more realistic" turns into a new texture on the wrong part of the picture. Judge the picture against the original prompt, even after several rounds. A matching background with the wrong subject is a miss. Save the prompt next to the image. On the next pass, change only the detail that failed.

For more than one source, send `images`, not a second `image`. The [multi-image page](https://docs.x.ai/developers/model-capabilities/images/multi-image-editing) caps that list at five, in the order you send them. The output ratio follows the first image unless you set `aspect_ratio`. The REST reference says `images` and `image` are mutually exclusive, and that the prompt should name them `<IMAGE_0>`, `<IMAGE_1>`, and so on. Copy the tokens from the REST page. The multi-image page has the cap and does not print them.

## Read the grid

The pricing markdown export says `grok-imagine-image-2.0` is `$0.04 / image`. It does not name a resolution or a quality. The [live pricing page](https://docs.x.ai/developers/pricing), last updated November 24, 2026, is the card. Input is `$0.01` per image. Output:

| Finish | Price |
| --- | --- |
| 1K · low | $0.04 |
| 1.5K · low | $0.05 |
| 2K · low | $0.06 |
| 1K · medium | $0.06 |
| 1.5K · medium | $0.07 |
| 2K · medium | $0.08 |

1K at low is also `$0.04`. Same number, not a label. The generation guide's resolution list is `1k` and `2k`. The price grid also has a 1.5K row. Quote the cell you mean.

The [Imagine overview](https://docs.x.ai/developers/model-capabilities/imagine) says image generation uses flat per-image pricing regardless of prompt length, and that an edit is billed for the input image and the generated output. Prompt length is not resolution. The overview points at the pricing page for the full card.

On that same pricing page, 1.0 is a different card: input `$0.002` per image, and both 1K and 2K output at `$0.02`. The migration page says 1.0 is not part of the November 2 redirect.

## If the call is Hermes

These knobs live on the Image API. If the still has to be a Hermes `image_generate` call, the [Hermes image page](https://hermes-agent.nousresearch.com/docs/user-guide/features/image-generation) edit table says xAI (Grok Imagine) does image-to-image, reference cap 1, via `/v1/images/edits` with model id `grok-imagine-image-quality`. That is the slug the migration page serves as 2.0 at low. The row does not print `quality`, `resolution`, or a five-image `images` array.

Pin the model. Pin the quality. Lock the ratio. Write the photograph. Edit the one to three changes, and leave the rest of the sentence as what stays.
