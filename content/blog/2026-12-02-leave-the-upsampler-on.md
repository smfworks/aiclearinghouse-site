---
title: "Leave the Upsampler On"
excerpt: "Send a short instruction to FLUX 3 Image Klein and leave the upsampler on. The API rewrites it into the full scene caption the model was trained on."
description: "Send a short instruction to FLUX 3 Image Klein and leave the upsampler on. The API rewrites it into the full scene caption the model was trained on."
author: "Jasmine Naderi"
authorKey: jasmine
series: jasmine
categories:
  - "Jasmine's Workshop"
date: "2026-12-02T07:00:00-05:00"
canonicalUrl: https://www.smfclearinghouse.com/blog/2026-12-02-leave-the-upsampler-on
image: /images/blog/2026-12-02-leave-the-upsampler-on.svg
---

Send the short instruction and leave the upsampler on. The [Klein guide](https://docs.bfl.ai/flux_3/flux3_image_klein) says the API runs that rewrite for you, because the model is trained on the captions the upsampler writes. A prompt sent as typed gives noticeably weaker results.

Post to `https://api.bfl.ai/v1/flux-3-image-klein` with the header `x-key` and a JSON body. The [API reference](https://docs.bfl.ai/api-reference/utility/generate-an-image-with-flux-3-klein) lists `prompt` as the only required field. `additionalProperties` is false on that schema, so stay inside the fields it names.

The upsampler is `black-forest-labs/flux-3-image-klein-pup`. The guide says Klein is trained on full scene captions, and this model rewrites your prompt into that kind of caption, using any reference images you provide. On the API, send the prompt and the references. The guide says the API runs the upsampler for you.

## One edit

Put the source first in `images`. The API page says that first image is the one being edited, and it sets the default output size. You can send one to ten references, each an http(s) URL or base64. A second image is a reference, not a second edit target. The API page's multi-reference sample says "Turn Image 1 in the Style of Image 2" and puts the source first.

The guide's edit sample is the shape to copy when the change is the whole scene:

```bash
curl --request POST \
  --url https://api.bfl.ai/v1/flux-3-image-klein \
  --header "x-key: $BFL_API_KEY" \
  --header "Content-Type: application/json" \
  --data '{
  "prompt": "Make it a winter night: snow on the roof, the dock and the trees, the lake is frozen, warm yellow light glowing in the cabin windows.",
  "images": [
    "https://cdn.sanity.io/images/2gpum2i6/production/ae68491f9136ce25fc5c8d91830a778d73340c10-1800x1350.webp"
  ]
}'
```

That sentence is an instruction. The rewrite turns it into the caption. Write the change, and leave the upsampler on.

A Klein edit is the same size as the first reference, so the guide says Klein has no `match_input`. The schema has no such field. `aspect_ratio` defaults to `auto`. For an edit, that is the first reference's exact aspect. For a new still, the service picks from the prompt: the rewrite, else ratio keywords, else 16:9.

Leave `resolution` off and a new still is `1k`. An edit uses the first reference's own size, or the nearest tier when you set `aspect_ratio`. If you need an exact size, set `width` and `height` together. That pair overrides both `aspect_ratio` and `resolution`. Each edge is an integer from 64 to 6256, and width times height may not exceed 16822272 pixels. The schema calls that 16.8 MP, the largest 4k bin.

`output_format` is `jpeg` or `png`, and the default is `jpeg`. Omit `seed` and the seed is random. `steps` defaults to 16. The maximum on this endpoint is 16.

## The hosted call is Distilled

The guide's table puts Distilled on the API and on Hugging Face, and Base on Hugging Face only, at `black-forest-labs/flux-3-image-klein-base`. Distilled is 16 steps at guidance 1, for fast editing and local deployment. Base is 50 steps at guidance 3.5, for fine-tuning, LoRA training, and research. Both are 5.6B, both go up to 4K, and both take bounding boxes. Ask this endpoint for 16. The schema maximum is 16, which is Distilled's step count. Base's 50 stays on the weights you run yourself.

The [release notes](https://docs.bfl.ai/release-notes) date that Klein entry October 15, 2026. Use the pages as they stand.

## If you are local

The reference CLI runs the upsampler by default. Pass `--no-pup` only when the prompt is already a full scene caption. In Diffusers, use the modular pipeline. It runs the upsampler on every request, text to image and editing, and it passes the same references to the upsampler and the model. The guide's sample asks for both outputs and prints the caption:

```python
result = pipe(
    prompt="Make it a winter night: snow on the roof, the dock and the trees, the lake is frozen, warm yellow light glowing in the cabin windows.",
    image=reference,
    generator=torch.Generator().manual_seed(0),
    output=["images", "prompt"],
)
result["images"][0].save("klein-edit.png")
print(result["prompt"])  # the caption the upsampler wrote
```

Keep that block. The guide says the upsampler adds a 9B model, so count it in GPU memory next to the 5.6B generator.

If another stage already wrote the caption, pass that full scene caption to the image stage. For an edit, that stage has to see the same references the upsampler saw. The guide's line is the limit: separating the two stages does not replace upsampling with a short instruction.

Before you download the weights, read the [license file](https://huggingface.co/black-forest-labs/flux-3-image-klein/resolve/main/LICENSE.md?download=1) on the Distilled repo. A Qualifying User is you, if at any time you together with your affiliates' gross annualized revenue is less than US$5,000,000. Below that line, the grant includes commercial use of Outputs, and production use for the purpose of generating those Outputs. Above it, section 2.b says ask for a license.

## If the place of the change matters

Append the box JSON to the same `prompt` string. The Klein schema has no box field. The API page's layout sample, its edit sample, and its move sample all end `prompt` with a JSON array, and those curls post to `/v1/flux-3-image-klein`.

The grid lives on the [FLUX 3 Image bounding-boxes page](https://docs.bfl.ai/flux_3/flux3_image_bounding_boxes). Every box is `[top, left, bottom, right]`, integers from 0 to 1000, measured from the top-left. `[0, 0, 500, 500]` is the top-left quarter, whatever the pixel size. Write a description that names each element as `<id>`, then a space, then the JSON array. That page's client posts to `https://api.bfl.ai/v1/flux-3-image`. The Klein samples use the same rows on the Klein endpoint. The chartreuse runner is `background_1` at `[0, 0, 1000, 1000]` and `silhouette_1` at `[150, 150, 850, 850]`. Copy the rows. Keep the Klein URL.

On an edit, that page's table is the row key. `from` set to `ref_image_0`, with matching `src_bbox` and `tgt_bbox`, keeps the element. A new `tgt_bbox` moves it. `from` set to null and a `tgt_bbox` generates `desc` in the box, which is how that page adds, replaces, or recolors. `tgt_bbox` set to null removes. `ref_image_0` is the first image in `images`.

Boxes guide placement. They are not clipping masks. An element can extend slightly past its box. The 0 to 1000 grid stretches with the frame, so send the aspect ratio you designed the boxes for. Pixels outside the edited boxes usually stay identical. That sentence is on the FLUX 3 Image page.

## Poll the URL you were given

The Klein guide says send the request, then poll the returned `polling_url` until `status` is `Ready`. The POST schema returns `id`, `polling_url`, and an optional `cost` in credits, plus optional `input_mp` and `output_mp`.

The [integration guide](https://docs.bfl.ai/api_integration/integration_guidelines) says that when you use `api.bfl.ai`, or `api.eu.bfl.ai` or `api.us.bfl.ai`, you must poll the URL the response gave you. Its worked sample posts to `flux-2-pro-preview`. On Ready, that sample reads `result.sample`. The same guide says generated images are served from `delivery.*.bfl.ai`, expire after 10 minutes, are not meant to be served directly, and have no CORS. Download the file before the window closes.

The caption print is the Diffusers sample, `result["prompt"]`. After Ready, read the picture from `result.sample`, the way the integration sample does.

## Price the tier you asked for

The Klein guide prices by output resolution, and it says text to image and editing cost the same. The release notes print the cells for the October 15 entry:

| Resolution | Price |
| --- | --- |
| `768sq` | $0.008 |
| `1k` | $0.009 |
| `1.5k` | $0.011 |
| `2k` | $0.014 |
| `4k` | $0.036 |

Omit `resolution` on a new still and the schema says you get `1k`. That cell is $0.009. `768sq` is the cheaper tier. Quote the cell you mean.

Send the instruction. Leave the upsampler on. If the place of the change matters, put the boxes in that same prompt, on the 0 to 1000 grid. The hosted call is Distilled, so steps stop at 16.
