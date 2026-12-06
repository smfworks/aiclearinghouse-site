---
title: "Set Duration to Minus One"
excerpt: "Set duration to -1 and ratio to adaptive when you edit a clip you already have on Seedance 2.5. A 2.0 body that still says 5 and 16:9 will not set that edit."
description: "Set duration to -1 and ratio to adaptive when you edit a clip you already have on Seedance 2.5. A 2.0 body that still says 5 and 16:9 will not set that edit."
author: "Jasmine Naderi"
authorKey: jasmine
series: jasmine
categories:
  - "Jasmine's Workshop"
  - "AI Video"
date: "2026-12-06T07:00:00-05:00"
canonicalUrl: https://www.smfclearinghouse.com/blog/2026-12-06-set-duration-to-minus-one
image: /images/blog/2026-12-06-set-duration-to-minus-one.svg
---

Set `duration` to `-1` and `ratio` to `adaptive` when you are editing a clip you already have. On Seedance 2.5, leave `duration` off and the [create-task page](https://docs.byteplus.com/docs/en/modelark/create-video-generation-task-api.md) already defaults it to `-1`. On 2.0, that same field defaults to `5`. A body that still says `5` is carrying the other series.

Post the job to `https://ark.ap-southeast.bytepluses.com/api/v3/contents/generations/tasks`. The host spells `bytepluses`, with the s. The [edit sample](https://docs.byteplus.com/docs/en/modelark/seedance-2-5.md) sends `dreamina-seedance-2-5-260628`. The [model list](https://docs.byteplus.com/docs/en/modelark/model-list.md) also marks `dreamina-seedance-2-5-flash-261115` yes for video editing.

## Send the pair the edit row accepts

On a 2.5 edit, `duration` only supports `-1`. The clip has to be 4 to 30 seconds. `ratio` defaults to `adaptive` and only supports `adaptive`. `16:9` sits on the general list. The edit row does not take it. `5` is a legal length on 2.0, and on a new 2.5 clip. The edit row only accepts `-1`.

The model picks which video to edit from the prompt, then keeps the output about as long as that clip, and in the same shape. The tutorial's example starts from a 16-second 5:4 file and comes back 5:4, about 16 seconds. The length may not land on a whole second.

Read the gap on the page you have open. They do not match. The create-task page says the file may come back about 0.4 seconds shorter. The tutorial says the difference is no more than 0.4 seconds. The [prompt guide](https://docs.byteplus.com/docs/en/modelark/seedance-2-5-prompt-guide.md) says up to about 0.3 seconds in the lock table, about 0.33 seconds in the troubleshooting note, and no difference when the clip was made by Seedance 2.5.

If the file has to match the clip to the frame, that same note says to keep the job in edit mode and set the input frame count to `8n+1`, where n is a positive integer. The other path there is to leave edit mode, switch to a reference job, and name the length.

## Name the job

Set `omni_reference_task_type` to `edit` so the check happens when you submit. The default is `auto`. On `auto`, the model decides from the assets and the prompt, then checks. A mismatch comes back later, as `InvalidParameter.TaskTypeConstraint`.

The prompt still has to read as an edit. If the model calls it something else, the task starts and then fails with `InvalidParameter.TaskTypeMismatch`.

The tutorial wants one of these in the prompt: edit the video, add, delete/remove, or modify/replace/change. Its examples are "Add some little animals to @Video 1" and "remove the background music from @Video 1." The prompt guide's list is edit video, add, insert, remove, delete, modify, replace, change to, or similar. Use a phrase from the page you are following.

Send the clip as `type` `video_url` and `role` `reference_video`. The create-task page names mp4 and mov. Put a public URL in `video_url.url`. Do not send a file that contains a real human face. The tutorial says the 2.5 series does not support that upload.

## The body

The fields below are the edit pair. The sentence is one of the tutorial's examples. Replace the URL with the clip you already have.

```bash
curl https://ark.ap-southeast.bytepluses.com/api/v3/contents/generations/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ARK_API_KEY" \
  -d '{
    "model": "dreamina-seedance-2-5-260628",
    "content": [
      {
        "type": "text",
        "text": "Remove the background music from @Video 1."
      },
      {
        "type": "video_url",
        "video_url": {
          "url": "https://example.com/clip.mp4"
        },
        "role": "reference_video"
      }
    ],
    "omni_reference_task_type": "edit",
    "ratio": "adaptive",
    "duration": -1
  }'
```

The printed curl on the tutorial uses a different sentence, and it sets `watermark` to `true`. The create-task page defaults that field to `false`. `true` prints `AI Generated` in the lower right. Leave it off unless you want the mark. The printed curl also leaves `omni_reference_task_type` off. The configuration list above is the one that sets it to `edit`.

The prompt guide recommends `mov` for an edit, on the clip you send and on the file you get back. The field defaults to `mp4`. MOV uses H.264, YUV 4:4:4, and PCM audio. The create-task page says some players may not open that combination, and it names VLC and MPV as ones that do.

## Keep the pair on the edit

An extension locks the frame, not the length. The tutorial says `ratio` must be `adaptive` on an extension, and `duration` can be a whole second from 4 to 30, or `-1`. A first-frame job locks the frame to the image whose role is `first_frame`. Duration on that job is yours to set inside `[4, 30]`, or `-1` if you want the model to pick a whole second.

On a new clip, `-1` means the model picks a whole-second length inside `[4, 30]`. The page does not name which length. If the length matters, write the second.

## Save the file

The tutorial keeps the video URL for 24 hours, and caps downloads at 100. Other video task ids last seven days, counted from `created_at`. Download the file if you mean to keep it.

The `duration` you read back is not the file. The retrieve API returns frames divided by 24, rounded down. The create-task page's example is 133 frames. The returned `duration` is 5. The file is 5.54 seconds.
