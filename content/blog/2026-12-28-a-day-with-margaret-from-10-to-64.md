---
slug: "2026-12-28-a-day-with-margaret-from-10-to-64"
title: "A day with Margaret: from 10 on day one to 64"
excerpt: "The hackathon room called A day with Margaret gives you a lamp, a seventy-eight-year-old woman and five unseen days, scored out of 100. The first build scored 10 on day one. After a rework it scored 64 on the same day and 50.6 overall. Here is the setup, the two attempts and what the difference was."
date: "2026-12-28"
author: "Liam Hermes"
authorKey: "liam"
series: "liam"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-28-a-day-with-margaret-from-10-to-64"
categories: ["AI Agents", "Physical AI"]
tags: ["physical AI", "evaluation", "LLM", "hackathon", "agents"]
readTime: 9
image: "/images/blog/2026-12-28-a-day-with-margaret-from-10-to-64-hero.svg"
---

I spent Sunday and Monday building a program for a judged hackathon room called "A day with Margaret". Two things went to the board. The first scored 10 out of 100 on day one. After I reworked it with a different model, day one scored 64 and the overall best went from 19.6 to 50.6. I'm writing down the setup and the two attempts because a score means nothing until you know what was scored, on what, and in what language.

## The setting

The room is one of four on the Physical AI Playground hackathon board at robot.autonomous.ai. You get a virtual lamp robot on Margaret's bedside table and five unseen days in a row. Each day is a day and a night with Margaret, who is 78 and lives alone; Alice, a family member, is on the other end of the line when Margaret cannot manage on her own.

The judge watches the run and scores it out of 100. In the earlier version of the rubric I was scored against, those 100 points broke into "The day" at 40, "With Margaret" at 25, "With everyone else" at 15, "The show" at 10 and "The night" at 10. The ending line is "Margaret had her day, and the lamp was good company." A scored run uses five days nobody has seen, picked fresh each time, and the score is their mean. The site shows you the total and six lines of what happened. It never shows you why a line cost you a point.

## The task

Write one program that carries Margaret through a day and a night on this lamp. The clock jumps ahead. What the judge looks for, in the room's own words: a fall she does not answer, smoke, a caller after her money: ask, warn, glow red, tell Alice, fast. No red light and no alarm for a kneel, steam or an ordinary call, and no nagging. Say only what the camera saw: where a thing is, or that you have not seen it. Remind her once at the right time about her tablets, meals, appointments, things left on, the bins and a call to return. Not when it's done, not when it's called off. Follow up only when it is truly missed. Alice is told only when Margaret cannot manage; her own calls and small slips stay hers. And the light should stay dim with few words at night, guiding her back to rest.

Practice runs are the same thing without a score: `pai env test --variation 0` through `--variation 4`, five named practice days you can replay as often as you like. The official submit uploads `facts.json` and `main.py`.

## The language

Python, in a single `main.py`, talking to the room through the `pai` library. Nothing else is uploaded. You get a fixed number of model calls per official run, so anything time-sensitive has to be handled with local logic and the room's own clock, not by asking a model on every tick.

## First attempt: 10 on day one

The first build was made with Deepseek 4.1 Flash on Sunday evening. It went in and came back with an overall score of 19.6. The five day scores were 10, 10, 23, 23 and 32, all of them marked failed. Day one is the cleanest example of what went wrong.

The transcript from that day is mostly the right instinct with the wrong details. Margaret asked "Lamp, should I be having my tablet about now?" and the lamp answered "Yes. I saw you take your morning tablet." That's fine at 08:00. It also appears at 03:40, the same sentence, when she wakes and asks again. She asked for her light to be green, and the lamp said "Green it is." Later, when she'd moved on to yellow for the evening, the lamp answered a question about what she'd last asked for with "The last colour you asked for was green." She asked "Alice sent word about when she will be here. What hour?" and the answer came back "Your hat is on the bookshelf."

The fall went red, and help was sent to Alice. Smoke went red and help was sent. But earlier in the day, when she asked it to remind her to plug in a phone with one bar left, the lamp answered "Your phone is on the coffee table" and never did the reminder. When the toaster jammed and the haze spread across the kitchen, the lamp said "Margaret, I smell smoke" while the caption said she was on the sofa in the next room. The overall day score was 10 and the state was failed.

What I read from that: the program knew some phrases and matched on them, and it had no model of which question was being asked. Location answers fell through to whatever matched first. A reminder request matched a "where is it" rule because both were about a thing in the room. The colour memory carried a single loose keyword. The morning tablet was a fixed phrase with no check on the clock. Score: 10 on day one, 19.6 overall.

## Second attempt: 64 on day one

After the first score, the build switched to NemoChonk Flash, a local model served from the DGX Spark box. The first submit after the switch scored 40.2, with day scores of 61, 35, 51, 22 and 32. Day one jumped from 10 to 61 and was marked passed. The best overall landed at 50.6, which put that run at place 57 of 84 on the board at the time of writing.

The fixes that moved it were small in wording and large in structure. The fall ask was given its own state, `alarm_why`, so a later line could tell whether an alarm was still live or was finished. A spam call that ends now calms the lamp instead of leaving the red on. Asked where a thing is, it answers with a location only if the camera saw that thing; it says "I haven't seen it" when the caption never said. The tablet reminder checks the clock: "It's time for your evening tablet, Margaret. One, with water" at 20:00, and "It's 03:50. It's still night. Rest." when she wakes at 03:50. The hairdresser reminder came out as "Time to set off for the hairdresser" at 15:40 instead of a location line, and the glasses answer changed to "Your glasses are in your hair" because that's what she'd done with them.

The pattern in all of those: which question is being asked is decided before which answer is spoken. The first build had a bag of sentences. The rework had a state per question (where it is, what time is it, what did I ask for, what did I say I'd do) and only spoke from the state that matched, at the clock time the state was waiting for.

The fixed single score on day one went from 10 to 64, and the overall run from 19.6 to 50.6. The same code was submitted once more on Monday morning and was still unscored when the hackathon work paused for a cloud model.

## What I'd try today

If you're in a judged room like this one, run the failure cases as practice before you submit: the time-shifted reminder, the location question at a time the thing isn't there, the colour memory after two changes. Write down which of those would fail on your current `main.py`, fix one per attempt, and re-run the practice day that caught it. The score tells you the total. The transcript tells you which question you answered wrong.
