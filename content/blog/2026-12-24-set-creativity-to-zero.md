---
title: "Set Creativity to Zero Before the Upscale"
excerpt: "FLUX Video Upscale V2 leaves creativity at 1 by default, which is Creative mode and free to redraw a face or a product. Set it to 0 when the face has to match the source."
description: "FLUX Video Upscale V2 leaves creativity at 1 by default, which is Creative mode and free to redraw a face or a product. Set it to 0 when the face has to match the source."
author: "Jasmine Naderi"
authorKey: jasmine
series: jasmine
categories:
  - "Jasmine's Workshop"
  - "AI Video"
date: "2026-12-24T07:00:00-05:00"
canonicalUrl: https://www.smfclearinghouse.com/blog/2026-12-24-set-creativity-to-zero
image: /images/blog/2026-12-24-set-creativity-to-zero.svg
---

You have a clip that is too small. A social cut. A product clip. A frame you want to hold on a bigger screen. You want it bigger without changing what is in it.

Black Forest Labs put FLUX Video Upscale V2 up on December 22. The [release notes](https://docs.bfl.ai/release-notes) give the endpoint: `POST /v1/flux-tools/video-upscale-v2`. You send a clip, poll for the result, and get a larger clip back with the sound still in sync.

The control to set yourself is `creativity`. The [upscale guide](https://docs.bfl.ml/flux_tools/flux_video_upscale.md) says `1` is the default and lets the model add detail. Leave it out and you get Creative mode. The guide's limits section is blunt: Creative "does not strictly preserve identity for faces and products." A face can come back a little different. So can a product.

Set `creativity: 0` when the face, the product, or the brand asset has to match the source. That is Precise mode, which the guide says "preserves the source strictly and sharpens it." Precise also caps the scale at 3×. Leave `upscale_factor` alone and it stays at 2, which fits inside that cap. Creative goes up to 5×.

One integer. Same call, same clip.

## Send it

1. POST JSON to `https://api.bfl.ai/v1/flux-tools/video-upscale-v2` with an `x-key` header. The only required field is `input_video`: an https link, or a base64 mp4 under 50MB. ([API reference](https://docs.bfl.ml/api-reference/models/upscale-a-video-with-flux-3-v2))
2. Add `"creativity": 0` when the face or the product has to stay put. The schema allows 0 or 1, default 1.
3. Leave `upscale_factor` at 2, or pick 1 to 3 in Precise. `1` refines the clip at its own size, and the output keeps the source shape.
4. Check the source first: at most 2560×1440 and 60 seconds. A clip slightly over 60 seconds is upscaled up to that mark. One well over, or larger than 2560×1440, is rejected and not charged. Up to 30 fps; output frames cap at 13.75 megapixels.
5. `prompt` can stay empty. If you write one, use full sentences about what is on screen. Creative skips phrases of three words or fewer and anything about sound.
6. Leave `safety_tolerance` at 2. Without an approved organization moderation policy, the most you can set is 4.
7. Poll the `polling_url` with the same key until `status` is `Ready`, then download `result.sample` within about an hour. Signed links expire. Or pass `webhook_url`.

## The bill follows the mode

The December 22 notes print $0.035 per megapixel-second in Precise and $0.05 in Creative. The guide explains the count: megapixels in each output frame times the seconds of output, with one megapixel at 1,048,576 pixels. You pay for delivered output only. The factor changes the bill only because it changes the frame.

The [pricing page](https://docs.bfl.ml/quick_start/pricing) leaves its rate cells blank, but the numbers behind them read 3.5 and 5 next to the line that says one credit is $0.01. Its footnote adds that the listed rates assume 24 fps output and scale up at higher frame rates, so a 30 fps clip may land above the simple rate. The release notes' August entry for the first upscaler lists $0.07 and $0.10. Use the December numbers for V2 and look at your first invoice.

If a script still points at `/v1/flux-tools/video-upscale-v1`, the release notes say it now runs the V2 models with the same schema and pricing. New work goes to v2.

Set `creativity` to 0 before the call, leave the factor at 2, and download the file while the link is still good.
