---
title: "Say Who Says It: One Dialogue Shot in Muse Video 2"
excerpt: "Muse Video 2 will speak your line if you tell it who is speaking and the exact words. Put the line in quotes once, name the speaker, and keep the take near ten seconds."
description: "Muse Video 2 will speak your line if you tell it who is speaking and the exact words. Put the line in quotes once, name the speaker, and keep the take near ten seconds."
author: "Jasmine Naderi"
authorKey: jasmine
series: jasmine
categories:
  - "Jasmine's Workshop"
  - "AI Video"
date: "2026-12-17T07:00:00-05:00"
canonicalUrl: https://www.smfclearinghouse.com/blog/2026-12-17-say-who-says-it
image: /images/blog/2026-12-17-say-who-says-it.svg
---

You have one line to get out of a clip. Muse Video 2 will say it, but only if you tell it who is speaking, what the exact words are, and when to stop. Meta introduced the model on its [research blog](https://research.meta.ai/blog/muse-video2-and-image2) on December 16, 2026, and the [video guide](https://dev.meta.ai/docs/muse-video) says it is built for "synchronized dialogue and sound effects." One request makes one clip of 4 to 30 seconds with sound.

Here is how to write that one shot so the line lands.

## Write the prompt like a shot

Name the person, the place, what happens, and where the camera sits. Then put the spoken words in quotes and say who says them. The [prompting guide](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) is blunt about the rule: "put spoken lines in quotes and say who speaks them. Each line should appear exactly once in the prompt." Once. Repeating the line to emphasize it gives the model two lines to say.

A prompt that keeps its shape:

```text
Evening, a corner bakery. The baker from @Image1 looks up from the counter and says,
"We close at eight, but the bread is worth it." She slides a loaf across the counter.
Camera holds still at eye level.
```

The [video guide](https://dev.meta.ai/docs/muse-video) puts the same instruction in its parameter table: "Put dialogue in quotes, word for word, with the speaker."

## Say when the shot should stay quiet

The model can add speech even when your prompt has no dialogue in it. The prompting guide says: "Characters may speak even when the prompt contains no dialogue. If you want no speech, say 'no speech'." For no music, write "no music." The guide notes that instruction is still sometimes ignored, so when true silence matters, replace the audio track in post-production.

Only add those words when you want them. The guide is clear that a prompt stuffed with restrictions you do not need gets worse results.

## Keep the take near ten seconds

"About 10 seconds is the sweet spot for quality and prompt-following," the guide says. A longer single take can drop shots, add cuts, and reorder events. If your scene has several beats, split it into clips of about ten seconds each.

On the request, `duration` is a whole number from 4 to 30 and defaults to 10. `ratio` defaults to `16:9`; the other choices are `9:16`, `4:3`, `3:4`, `1:1`, and `21:9`. `resolution` is `720p`, the default and only value. The file comes back as MP4, H.264 at 24 fps, with an AAC audio track. At 720p, 16:9 output is 1280x720 and 9:16 is 720x1280.

## Bind a voice to the line

If you are attaching a voice clip, say three things in one sentence: who speaks, which reference carries the voice, and the exact line. The guide's template:

```text
Maya from @Image1 speaks with the voice of @Audio1 and says, "Welcome back."
```

- Voice clips of about 10 to 12 seconds work best. Very short and very long clips match less well.
- Skip voice adjectives like "deep baritone." The guide says the model follows the adjectives instead of the reference.
- `reference_audios` takes up to 5 clips.
- Without scripted words, the model may repeat the words from the voice sample. So always script the line.
- Two speakers with clearly different voices can work in one generation. Similar voices tend to blend toward one speaker. For those, generate one speaker per clip with only that speaker's voice reference, then join the clips.
- Check the result on four things separately: the speaker, the line, the timing, and the voice. Correct words and lip sync do not prove the voice is a match.

If lip sync drifts, put a timestamp in front of each line, like `0.0–2.4 s: "We close at eight..."`. The guide's troubleshooting table says to write the lines with timestamps.

## Send the request

Create the job at `POST https://api.meta.ai/v1/videos` with a JSON body. The docs warn that the OpenAI SDK's `videos.create` sends a multipart form, which the endpoint rejects, so call it over HTTP. Poll `GET /v1/videos/{video_id}` until `status` is `completed`, then download the MP4 from `GET /v1/videos/{video_id}/content`. The docs say a render usually takes one to four minutes, and a finished video is kept for 30 days.

```json
{
  "model": "muse-video-2.0",
  "prompt": "Evening, a corner bakery. The baker from @Image1 looks up from the counter and says, \"We close at eight, but the bread is worth it.\"",
  "duration": 10,
  "ratio": "9:16",
  "reference_images": [{ "file_id": "file-abc123" }]
}
```

## Check the take before you keep it

Watch it once and check that every line of dialogue is present and spoken once. Then open the guide's troubleshooting table if something looks off:

- Characters talk when you wanted silence: add "no speech."
- The wrong person speaks, or repeats the voice sample's words: bind the voice to a named speaker and script the exact line.
- Lip sync is off with dialogue: write the lines in the prompt with timestamps.

## One thing that will fail

Audio copying does not work with a continuation. If you ask to copy a soundtrack in a request that sends `previous_video`, the job fails with `invalid_request`. Copy audio on a new clip or an edit instead.

## What it costs

The [pricing page](https://dev.meta.ai/docs/pricing-rate-limits) bills Muse Video 2 at $0.08 per second of generated video, and $0.08 per second for input video. The audio track and reference images are included. A ten-second clip is $0.80. Continue a ten-second clip and you pay for that input video too: twenty seconds of video, $1.60.

## The short version

Name the speaker, put the line in quotes exactly once, and keep the shot near ten seconds. If you are attaching a voice, bind it in one sentence: who speaks, which `@Audio` clip carries the voice, and the exact words. Leave `duration` alone and you get ten seconds. Leave `ratio` alone and you get 16:9. Then check the take for the line, the speaker, the timing, and the voice, one at a time.
