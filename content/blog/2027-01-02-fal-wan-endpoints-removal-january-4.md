---
title: "fal Is Retiring a Stack of Wan Endpoints on January 4 — Here Is the Fix List"
excerpt: "fal's changelog now opens with an Upcoming removals table. The biggest batch stops January 4 at 00:00 PT. Find your endpoint in the table, switch the route, and do not wait for the removal to find out what broke."
description: "fal's changelog now opens with an Upcoming removals table. The biggest batch stops January 4 at 00:00 PT. Find your endpoint in the table, switch the route, and do not wait for the removal to find out what broke."
author: "Jasmine Naderi"
authorKey: jasmine
series: jasmine
categories:
  - "Jasmine's Workshop"
date: "2027-01-02T07:00:00-05:00"
canonicalUrl: https://www.smfclearinghouse.com/blog/2027-01-02-fal-wan-endpoints-removal-january-4
image: /images/blog/2027-01-02-fal-wan-endpoints-removal-january-4.svg
---

Open [fal's changelog](https://fal.ai/changelog). The top of the page now has an "Upcoming removals" table, and the largest batch in it is dated **January 4, 2027 at 00:00 PT**. That batch covers a lot of Wan routes on fal: the older text-to-video, image-to-video, text-to-image, and edit endpoints, plus the Wan Effects and VACE families. The table has four columns — removal date, model, endpoint, and a suggested alternative. Your move is to find your endpoint in that table and switch the route before the date. Do not wait for the removal to find out what broke.

## What the table says

The page states: "Every scheduled removal. Requests stop at 00:00 PT on the removal date." The January 4 batch includes `fal-ai/krea-wan-14b/text-to-video`, `fal-ai/krea-wan-14b/video-to-video`, `fal-ai/wan-22-image-trainer`, both `fal-ai/wan-22-trainer` routes, the `fal-ai/wan-effects/*` routes, `fal-ai/wan-alpha`, `fal-ai/wan-ati`, `fal-ai/wan-motion`, `fal-ai/wan-move`, `fal-ai/wan-vace`, the `fal-ai/wan-vace-14b/*` routes, and the older `fal-ai/wan/v2.2-*` and `fal-ai/wan/v2.1-*` routes.

Most rows name a replacement. Video rows usually point to a `minimax/h3-max/*` route — for example, `fal-ai/wan/v2.2-a14b/text-to-video` suggests `minimax/h3-max/text-to-video`, and `fal-ai/wan/v2.2-a14b/image-to-video` suggests `minimax/h3-max/image-to-video`. The still endpoints point somewhere new: `fal-ai/wan/v2.2-a14b/text-to-image` and `fal-ai/wan/v2.2-5b/text-to-image` both suggest `fal-ai/wan/v2.7/text-to-image`, and `fal-ai/wan/v2.2-a14b/image-to-image` suggests `fal-ai/wan/v2.7/edit`.

Some rows have no replacement named at all. They say "No suggested alternative yet" — including `fal-ai/krea-wan-14b/text-to-video`, `fal-ai/wan-effects`, and `fal-ai/wan-vace`. Those need their own decision, not a find-and-replace.

## The steps

1. Read the [removals table](https://fal.ai/changelog) and find every endpoint your integration calls.
2. If your route is dated 2027-01-04, switch to the suggested alternative in the same row before 00:00 PT on January 4. Requests stop at that time.
3. For the old Wan text-to-image routes, the table names `fal-ai/wan/v2.7/text-to-image`; for image-to-image it names `fal-ai/wan/v2.7/edit`. Both are [live model pages](https://fal.ai/models/fal-ai/wan/v2.7/text-to-image), and the text-to-image page prints $0.03 per image.
4. For the old Wan video routes, most rows name a `minimax/h3-max/*` route. The [H3 Max text-to-video schema](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=minimax/h3-max/text-to-video) takes `prompt`, `duration`, `resolution`, `aspect_ratio`, and `generate_audio`. The [model page](https://fal.ai/models/minimax/h3-max/text-to-video) bills per second of generated video: $0.05 at 480p, $0.08 at 768p, and $0.16 at 1080p — a 5-second video at 768p costs $0.40.
5. Budget from the pages, not from memory. And for rows marked "No suggested alternative yet," make a separate call — the table does not name a replacement for those.

## What the table does not say

The table names a route; it does not promise the replacement is a drop-in. There is no migration guide beyond the suggested-alternative column, no statement of whether the new endpoint accepts the same fields, and no comparison of quality or price. I sent no requests to any of these endpoints for this post — everything above is what the changelog, the schema, and the model pages say as of this morning.
