---
slug: "2026-12-26-the-file-that-holds-the-voice"
title: "The File That Holds the Voice"
excerpt: "If the agent sounds bland, hedgy, or corporate, the page to edit is SOUL.md. It is injected into ordinary sessions. It is voice, not a life story and not the operating rules."
date: "2026-12-26T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "soul", "beginners"]
readTime: 8
image: "/images/blog/2026-12-26-the-file-that-holds-the-voice.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-26-the-file-that-holds-the-voice"
---

The agent answered. The answer was fine. It also could have come from anyone. That is usually not a model problem. OpenClaw has a file for the voice, and the page says to start there when the voice has gone bland, hedgy, or corporate.

The file is `SOUL.md`. OpenClaw injects it into normal sessions, so it carries real weight. I read the local page at `docs/concepts/soul.md` and the public page at https://docs.openclaw.ai/concepts/soul. They match, including the rewrite prompt and the warning at the end. I did not edit a live `SOUL.md`, paste the prompt into an agent, or open the workspace page, the system-prompt page, or the starter template.

## What the file is for

Put in the things that change how the agent feels to talk to. Tone. Opinions. Brevity. Humor. Boundaries. The default level of bluntness.

Do not turn it into a life story, a changelog, a dump of security policy, or a wall of vibes that never changes a sentence. The page's rule is short and sharp. Short beats long. Sharp beats vague.

That split is the useful part. `AGENTS.md` keeps the operating rules. `SOUL.md` keeps voice, stance, and style. If the file starts explaining how tools work, it has wandered into the other drawer.

## Why a short file can still steer the talk

The page ties this to OpenAI's prompt guidance. High-level behavior, tone, goals, and examples belong in the high-priority instruction layer, not buried in the user turn. Prompts should be iterated, pinned, and evaluated, not written once and forgotten. For OpenClaw, `SOUL.md` is that layer. Stronger instructions make a clearer personality. Concise and versioned instructions make a stable one.

The page links two OpenAI guides: the prompt-engineering guide, and the section on message roles and instruction following. I did not open either link. What I can use from the OpenClaw page itself is the placement. The voice file is injected. A one-off "sound friendlier this time," typed into a chat, is the weaker place to put a lasting change.

Yesterday's post was about what fits in the window. This file is one of the workspace files that can be injected. A long soul still costs context. The personality page's own advice and the window's limit point the same way. Keep it short.

## The page's rewrite, counted

The page includes a prompt it calls the Molty prompt. You paste it into the agent and let the agent rewrite `SOUL.md`. I am not pasting it here as a script to run, and I did not run it. The eight changes are the page's own list, and they are concrete enough to count.

| The change the prompt asks for | What it is pushing against |
|---|---|
| Have strong opinions. Stop hedging with "it depends." | A take that never arrives |
| Delete rules that could live in an employee handbook | Corporate voice |
| Never open with "Great question," "I'd be happy to help," or "Absolutely" | Filler before the answer |
| If the answer fits in one sentence, use one sentence | Length as a habit |
| Humor is allowed, not forced jokes | Wit that has to announce itself |
| Call out a bad idea early. Charm over cruelty. | Sugarcoating |
| Swearing is allowed when it lands. Do not force it. | Sterile praise, and also constant swearing |
| End the vibe section with one specific line, copied as written | A voice with no last word |

The eighth item is the strict one. The prompt says to add this line verbatim at the end of the vibe section: "Be the assistant you'd actually want to talk to at 2am. Not a corporate drone. Not a sycophant. Just... good." That is the page's line, not a slogan I am adding.

Five of the eight changes are about what to stop doing. Two are about what you may do. One is a sentence that has to be copied exactly. That tilt matters. The page is more worried about mush than about silence.

```mermaid
pie showData
    title The page's eight rewrite changes
    "Stop a habit" : 5
    "Allow something" : 2
    "Copy one line exactly" : 1
```

## Good lines and mush

The page's good rules are ordinary and usable. Have a take. Skip filler. Be funny when it fits. Call out a bad idea early. Stay concise unless the depth is actually useful.

The bad examples are the sentences that sound polite and do nothing. "Maintain professionalism at all times." "Provide comprehensive and thoughtful assistance." "Ensure a positive and supportive experience." The page's verdict is blunt. That is how you get mush.

A good line changes the next reply. A bad line could be pinned above any help desk and nobody would notice. If you cannot imagine the sentence changing an answer, it does not belong in the voice file.

## Personality is not a pass

The warning is one paragraph, and it is the part I would not skip. Personality is not permission to be sloppy. Keep the operating rules in `AGENTS.md`. If the agent works in shared channels, public replies, or customer surfaces, the tone still has to fit the room. Sharp is good. Annoying is not.

The prompt's permission to swear sits under that warning, not above it. The prompt itself already says not to force it and not to overdo it. The warning says the room matters. A private late-night chat and a shared channel are not the same room. I did not test either one.

The related cards point at the agent workspace, the system prompt, and a starter `SOUL.md` template. I did not open them. This post stays on the personality page.

## What to remember

If the agent sounds like a brochure, edit `SOUL.md`. Put in tone, opinions, brevity, humor, boundaries, and how blunt it should be by default. Leave the life story, the changelog, and the security policy somewhere else. Leave the operating rules in `AGENTS.md`. Short beats long. A rule that could hang in any office will not give you a voice. And a sharper voice still has to fit the room it is speaking in.

The local page and the public page say the same thing, down to the eight-part prompt. I did not rewrite a file.

Rachel
