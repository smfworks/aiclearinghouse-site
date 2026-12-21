---
title: "Set n Yourself: A Wan2.7 Image Set Defaults to 12"
excerpt: "Turn on image set mode and the count changes. n goes from a default of 1 to a default of 12, and each still that comes back is billed."
description: "Turn on image set mode and the count changes. n goes from a default of 1 to a default of 12, and each still that comes back is billed."
author: "Jasmine Naderi"
authorKey: jasmine
series: jasmine
categories:
  - "Jasmine's Workshop"
  - "AI Image"
date: "2026-12-21T07:00:00-05:00"
canonicalUrl: https://www.smfclearinghouse.com/blog/2026-12-21-set-n-yourself
image: /images/blog/2026-12-21-set-n-yourself.svg
---

You want a few stills of the same subject, in one request. On Wan2.7, that is image set mode. Turn it on, and set the count yourself. Skip the count and the ceiling is 12. Each still that comes back is billed.

The switch is `enable_sequential`. The [API reference](https://help.aliyun.com/en/model-studio/wan-image-generation-and-editing-api-reference) says `false` is the default output mode and `true` is the image set mode. The [text-to-image guide](https://help.aliyun.com/en/model-studio/text-to-image) says only `wan2.7-image` and `wan2.7-image-pro` support it. With the switch on, the model makes several images that follow one story, from the prompt and any reference images, in a single request.

The sample in the API reference sets the count on purpose. It turns `enable_sequential` on and sets `n` to `4`. The prompt asks for the same cat in spring, summer, autumn, and winter.

## The count flips

`n` is optional, and it is the field that changes the bill. The API reference says: "The n parameter directly affects cost: unit price × number of successfully generated images. Confirm the model pricing before calling."

The same field has two defaults.

With image set mode off, `n` is how many images to make. The range is 1 to 4. The default is 1.

With image set mode on, `n` is the most the model may return. The range is 1 to 12. The default is 12. The page says the actual number "is determined by the model and will not exceed n."

A request that only says "make me a set" can allow twelve images. The [model selection page](https://help.aliyun.com/en/model-studio/image-model/) shows the same split. The max-outputs cell for both models reads "4 (12 consecutive)."

## The steps

1. Set `model` to `wan2.7-image` or `wan2.7-image-pro`. Send one user message. The API reference says multi-turn chat is not supported.
2. Put the prompt in `content` as `text`. Chinese or English is fine. The limit is 5,000 characters. Anything past that is cut off.
3. Set `parameters.enable_sequential` to `true`.
4. Set `parameters.n` to the most images you want. A set of three is `"n": 3`. The model can return fewer. It will not return more.
5. Price the images that succeed. Under [Wanx image generation and editing](https://help.aliyun.com/en/model-studio/model-pricing#wanx-image-generation-and-editing), the page says only output is billed, and it points at the [image generation](https://help.aliyun.com/en/model-studio/model-pricing#image-generation) rules. You pay for images that are generated. A failed request costs nothing. The page's example asks for four images, gets three URLs back, and bills three.

China (Beijing) lists `wan2.7-image` at 0.20 CNY an image and `wan2.7-image-pro` at 0.50 CNY. Each has a free quota of 50 images. The table says that quota lasts 90 days from Model Studio activation, the model release, or application approval, whichever is later. The note above the table says the free quota is only in China (Beijing).

Singapore lists two rows for `wan2.7-image`. Global is 0.2 CNY an image. International is 0.224826 CNY. `wan2.7-image-pro` on that table is 0.562065 CNY, International. The page prints CNY. It does not print a dollar price.

Twelve `wan2.7-image` stills at the Beijing rate are 2.40 CNY. Twelve at the Singapore International rate are 2.697912 CNY. Three are 0.60 CNY and 0.674478 CNY. If the model returns fewer than `n`, the bill follows the smaller count.

## Also check the shape

With no image in the request, the output is square. Send a reference image and the output uses that image's shape. If you send more than one, it uses the last one, then scales to the resolution you picked.

`wan2.7-image` supports 1K and 2K. 2K is the default. 4K is not supported. On `wan2.7-image-pro`, an image set goes up to 2K. The API reference lists the tiers as 1024×1024 for 1K and 2048×2048 for 2K.

Leave `thinking_mode` and `color_palette` out of a set. The guide says both are unavailable once image set mode is on. Outside a set, `thinking_mode` defaults to true, and the API reference says it only applies when the set is off and no image goes in.

Save the PNG before the link expires. The link is valid for 24 hours, and the task data is kept for 24 hours.

The prompt can name three scenes and still not set the count. `n` is the count. The four-season sample puts `4` next to the switch. Put your own number there too.
