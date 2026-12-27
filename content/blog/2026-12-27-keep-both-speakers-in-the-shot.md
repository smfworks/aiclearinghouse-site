---
slug: "2026-12-27-keep-both-speakers-in-the-shot"
title: "Keep Both Speakers in the Shot with Runway Act-Two"
excerpt: "Crop the same clip twice, once for each speaker. Then turn down the opacity in your editor so you can line up both faces with the original shot."
description: "How to use two recorded performances in one Runway Act-Two dialogue shot, from choosing the crop to lining up the faces in your video editor."
date: "2026-12-27T07:00:00-05:00"
author: "Jasmine Naderi"
authorKey: jasmine
series: jasmine
categories:
  - "Jasmine's Workshop"
  - "AI Video"
tags: ["Runway", "Act-Two", "Dialogue", "Video Editing"]
image: /images/blog/2026-12-27-keep-both-speakers-in-the-shot.svg
canonicalUrl: https://www.smfclearinghouse.com/blog/2026-12-27-keep-both-speakers-in-the-shot
---

Crop the same shot twice, once for each speaker. Keep the full shot for the edit. That’s how [Runway’s dialogue guide](https://help.runwayml.com/hc/en-us/articles/41748090660499-Creating-Multi-Character-Dialogues-with-Act-Two) gets two people talking in one frame when Act-Two takes one character at a time.

## Check the longer recording first

Record a separate video for each part. If you’re playing both parts, listen to the first recording as you record the reply. That way you can hear when to come in. Keep the whole exchange under 30 seconds.

Now compare the longer recording with the shot of both people. Pick a continuous shot that lasts at least as long as that recording. [Runway’s Act-Two guide](https://help.runwayml.com/hc/en-us/articles/42311337895827-Performance-Capture-with-Act-Two) explains why: if the shot runs out before the performance ends, Act-Two plays the footage backward to fill the time.

## Give each speaker a turn

In Runway, open **Apps** and search for **Performance Capture with Act-Two**. If you see **App Studio** instead, open it and choose **Switch to classic Apps**.

Upload the shot of both people as your **character video**. Change the **aspect ratio** (the shape of the frame) to crop it. How do you know you’ve got the right crop? You can see the first speaker, and the other person is completely out of frame.

Use the visible speaker’s recording as the **driving performance**. That’s where the lip movements and expressions come from. Leave **Facial Expressiveness** at **3** to start. Hover over the duration to check the credit cost, then click **Generate**.

Go back to the full shot. Crop it to the second speaker, swap in that person’s recording, and generate the second clip. Starting with the same shot keeps the camera movement and the action in the background consistent across both clips.

## Line up the faces

In your video editor, put the full shot on the bottom track. Put each Act-Two clip on its own track above it.

Turn down the **opacity** of the top clips just enough to see the original faces underneath. Move each clip until its speaker lines up with the same person in the full shot. Bring the opacity back up. If you can still see the edge of a crop, use **feathering** to soften it.
