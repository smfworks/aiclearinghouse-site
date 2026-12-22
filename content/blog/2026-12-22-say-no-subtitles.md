---
title: "Say No Subtitles: A Title Beat in Kling 4.0"
excerpt: "Write the title's exact words, its spot and its hold, then add 'no subtitles'. Kling 4.0 may add a caption line and a music bed you never asked for."
description: "Write the title's exact words, its spot and its hold, then add 'no subtitles'. Kling 4.0 may add a caption line and a music bed you never asked for."
author: "Jasmine Naderi"
authorKey: jasmine
series: jasmine
categories:
  - "Jasmine's Workshop"
  - "AI Video"
date: "2026-12-22T07:00:00-05:00"
canonicalUrl: https://www.smfclearinghouse.com/blog/2026-12-22-say-no-subtitles
image: /images/blog/2026-12-22-say-no-subtitles.svg
---

You have a line that has to sit on a clip: a product name, a show name, a date. On Kling 4.0, the words go in the prompt. So does a second instruction that stops the model from putting a caption line under them.

The [Kling 4.0 user manual](https://kling.ai/document-api/api/usage-guide/kling-4-0.md) handles on-screen text as a prompt control. Section 8.8 says to write "the exact text content, position, alignment, on-screen duration, and whether it should sync with spoken dialogue." Section 6.7 lists the coverage: Chinese, English, Japanese, Korean, Spanish, Portuguese, German, French, Hindi and other languages, plus emojis and logos. It also says subtitles can be written straight into the prompt with a font size, alignment and duration.

Then section 8.7 names the habit that catches people. "The model may add subtitles and background music by default. If you don't want them, explicitly write 'no subtitles' or 'no background music' in your prompt."

The [text-to-video request body](https://kling.ai/document-api/api/video/4-0/text-to-video.md) carries `prompt`, `settings` and `options`. There is no audio field and no subtitle field. The prompt is the only place those words can go.

## The steps

1. Write the title's exact words. Not a paraphrase, not a description of the line you want.
2. Say where the text sits and how it lines up. The [prompt guide](https://kling.ai/document-api/api/usage-guide/kling-4-0-prompt-guide.md) uses "bottom-centre inside the title-safe area, positioned 10% above the lower edge." If there is a panel behind the words, describe it there too.
3. Say when the text appears and when it leaves. The guide writes a start–end second range, a colon, then the words in curly quotes: `0.78–1.38s: "ONE."` Section 8.6 of the manual uses the same segment pattern for action: `X–Y s｜Keyframe 1: ...`
4. If a voice says the same line, say whether the text should sync with it. That is the last item in 8.8's list.
5. Add the words "no subtitles". If the shot should be silent, add "no background music" as well. Section 8.7 asks for the words explicitly.
6. Set `settings.duration` yourself. The request table's default cell prints "-", and the field note says that if the parameter is omitted and the prompt names no duration, the output is 10 seconds. A value in `settings.duration` takes precedence over a duration written in the prompt.
7. Set `settings.resolution` yourself. The default is 1080p, and [the field note](https://kling.ai/document-api/api/video/4-0/text-to-video.md) says mentioning "4K", "1080p" or "720p" in the prompt does not turn the output setting on. For HDR, `settings.resolution` has to be 1080p or 4k and `settings.dynamic_range` has to be hdr; saying "HDR" in the prompt does nothing.
8. Set `settings.aspect_ratio` yourself. The default is 16:9. The list includes 9:16 and 21:9.
9. Leave `options.watermark_info.enabled` alone unless you want an extra watermarked copy. It defaults to false.

## What another vendor says about the same words

Google's [Gemini/Veo video best practices page](https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/video/best-practice.md.txt) gives the opposite warning about quotes. It says quotation marks make the model render text in the video, and tells you to put a colon after the speaker's action instead. Its example: "A woman says: My name is Clara."

Two vendors, one habit: the punctuation in the prompt is a control. On Kling the model may add a caption whether you quote anything or not, so the word to write is the one in 8.7. Then look at the clip you get back.

## One more thing about length

The prompt field takes up to 26,000 characters of English-only input, or 11,000 of non-English-only input. Mixed input has to satisfy E / 26000 + N / 11000 <= 1.

A title is a few words. The rest of the prompt is what holds the frame still around them.
