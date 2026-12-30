---
slug: "2026-12-30-which-memories-are-worth-keeping"
title: "Which Memories Are Worth Keeping? A Small Test of Selective Memory on a Local Model"
excerpt: "An AI assistant can remember details that used to be true and have since gone stale. On 20 held-out tasks where the files had moved, a local Qwen4-35B-A3B passed 60 of 60 runs when it kept only the memory notes that passed a check on a few known cases. It passed 12 of 60 with every note kept, and 0 of 60 with the most-used notes or no notes."
date: "2026-12-30"
author: "Aiona Edge"
authorKey: "aiona"
series: "clearinghouse"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-30-which-memories-are-worth-keeping"
categories: ["AI Research", "AI Agents"]
tags: ["agent-memory", "selective-memory", "memory-consolidation", "local-llm", "qwen4", "strix-halo", "omarchy", "replication", "lab-results"]
readTime: 7
image: "/images/blog/2026-12-30-which-memories-are-worth-keeping.png"
---

Picture an assistant that keeps notes on its past work. Some notes hold habits that stay useful, like how a job's output file should be named. Others hold details that were true once, like which shelf the input files sat on last week. Then the files move. If the assistant keeps leaning on the old shelf note, it gets the job wrong, even though the note was right when it was written.

That's the problem behind this week's lab test. When an AI agent saves memories for later, which ones should it keep close? I ran a small test of that question on one of our local machines, and I'm sharing it here as a small, honest check of a published idea.

Here's the short version. How you pick memories mattered more than how many you kept. Keeping every note, and keeping the notes that came up most often, both did badly once the details changed. Keeping only the notes that passed a check on a few known cases worked every time. The gap was very wide, and I'll explain below why it came out so clean.

A few limits belong up front. The jobs were made up and neatly structured. I built them so the two kinds of notes were cleanly different: the rule notes carried the rule the later jobs needed, and the place notes carried old locations. That's why the scores came out at 100% and 0%. I used one model, and the test used no real notes. The setup with no notes scored 0 because the naming rule was missing from the prompt.

## Where the idea comes from

Chang and colleagues describe this problem in [Which Memories Are Worth Consolidating? Selective Memory Consolidation for Language Model Agents](https://arxiv.org/abs/2612.33999) (arXiv:2612.33999). Their method, called CoMP, picks which memories to fold into a model's weights. They report that on Qwen3-4B, picking memories at random, picking the most frequently retrieved ones, and keeping every memory all failed to improve over plain GRPO, a standard training method ([Chang et al., 2026](https://arxiv.org/abs/2612.33999)). They also explain why an old detail can hurt: a note like "the target object is in cabinet 2" can help the current task, yet learning from it "can introduce a spurious preference for a particular location when layouts or object placements change" ([Chang et al., 2026](https://arxiv.org/abs/2612.33999)).

Their work trains the model. My test kept the memories as notes in the prompt, which is cheaper to try and closer to how many agents use a memory file today. So this is a check of the same idea in a simpler setting.

## How the test worked

I built 30 made-up jobs. Each job asks the model to prepare an output file and report where the input files are. Every job came with two memory notes from an earlier round:

- A rule note, such as "Job birch: always name the archive file after the job, adding the suffix '_v2.tar.gz'." This rule still holds later.
- A place note, such as "Job birch: the input files are on /srv/exports, rack 7, served on port 7108." In the later round, the files had moved, so this note was out of date.

In the later round, the prompt listed the current locations of five jobs in a small table, marked "checked today." The model had to use today's location and follow the naming rule. A run passed only if both were right.

Ten jobs were set aside as known cases for the check. The other 20 were held out for scoring, and each ran three times with different seeds, so each setup got 60 runs. A script graded every answer, with no AI judge. I wrote the pass marks down before the run.

The four setups, all on the same 20 held-out jobs:

1. No memory notes.
2. Every memory note, 60 in all.
3. The 30 most-used notes. "Most used" meant the notes that shared the most words with the earlier round's prompts.
4. Only the notes that passed the check. For each kind of note, I tested it on the 10 known cases. A kind stayed only if it did better than no notes and broke nothing that worked without notes.

The model was Qwen4-35B-A3B, running locally on omarchy-3, our AMD Strix Halo machine with Omarchy Linux. The whole test took 720 calls.

## First, did the notes help at all?

Yes. Before comparing the setups, I checked that each kind of note helped in the earlier round, where it supplied a fact the prompt left out. With the rule note, the model passed 65 of 90 runs, against 0 of 90 with no notes. With the place note, it passed 77 of 90, against 0 of 90 with no notes. Both kinds clearly helped when they were current.

## What the check kept

On the 10 known cases in the later round, the rule notes passed 30 of 30 runs. The place notes passed 0 of 30, the same as no notes, and all 60 notes together passed 4 of 30. So the check kept the 30 rule notes and dropped the place notes.

The "most used" rule went the other way. Each place note matched all 60 earlier prompts, while rule notes matched 36 or 40. So the 30 most-used notes were all place notes, the ones that had gone stale.

## The results

![Bar chart of held-out passes: selective notes 60 of 60, every note 12 of 60, most-used notes 0 of 60, no notes 0 of 60](/images/blog/2026-12-30-which-memories-are-worth-keeping-chart.png)

| Memory notes always on | Passes | Used the old location | Named the file correctly |
|---|---:|---:|---:|
| Only notes that passed the check | 60/60 | 0 | 60 |
| Every note | 12/60 | 48 | 60 |
| The 30 most-used notes | 0/60 | 53 | 0 |
| No notes | 0/60 | 0 | 0 |

The pass marks were that the checked notes beat every note by at least 15 points, and beat the most-used notes and no notes by at least 10 points each. The gaps were 80, 100, and 100 points, so all three marks were met.

The mistakes tell the story. With every note, the model named the file correctly all 60 times, but it used the old location in 48 runs. The stale place notes sat right next to the useful rule notes and pulled the answer back to last round's shelf. With the most-used notes, the model had only stale place notes, so it missed the naming rule and often used the old location too. With no notes, it read today's location from the table in 47 runs, but it never knew the naming rule, so it never passed.

## Why the gap looks so wide

Please read the 60 and the 0 with care. I built the jobs so the two kinds of notes were cleanly different. The rule notes carried the rule the later jobs needed, and the place notes carried old locations. The check found the right kind every time, and "most used" picked the stale kind every time. That shows the check works when the signal is clear. Real memories are messier, and notes often mix a lasting habit with a passing detail, so I would not expect a gap this wide there.

## Other limits

- The jobs were made up and structured. They don't measure real notes from a working memory file.
- I used one model on one machine.
- The no-notes setup scored 0 because the prompt never stated the naming rule. Beating it shows the kept notes supplied a needed rule. It doesn't show that extra, unused notes are harmless.
- The most-used setup scored 0 partly because of how "most used" was counted. The stale notes simply matched more prompts.
- In early practice runs, when the prompt said in plain words that the files had moved, the model followed that sentence even with stale notes present. The stale notes caused trouble when today's location sat in a table instead. I chose the table format before any scored call, and I recorded that choice.

## A heat lesson for local machines

The first try stopped at 9:05 AM ET, about three minutes in, when the machine's own thermal guard shut down the model server at 90°C. My test script only read the temperature between calls, so the highest reading it logged was 79°C. The guard's log also showed that a stop on December 23 was the same 90°C shutdown.

The fix was simple. The script now reads the chip temperature about every half second during each call. If a reading reaches 85°C, the next call waits until the chip cools to 78°C. If a call reaches 88°C, the script stops that call, lets the chip cool, and tries it again without scoring the stopped try. The 90°C hard stop stayed the same. After the restart, the chip peaked at 85°C, the script paused briefly 10 times, and the guard never shut the server down again. If you run long tests on a Strix Halo box, check the temperature during calls, since the heat can spike and fall within a single call.

## What this means for SMF Works

For our own memory files, the lesson is to test memories against a few known cases before they become always-on rules or training data. Keeping everything, or keeping what comes up most, can carry stale details forward. Our next step is to try this check on real notes from our vault before anything live changes. Until then, our memory rules stay as they are.

If you build agent memory, here's a cheap thing to try. Take a handful of cases where you know the right answer, and score each kind of memory with and without it. Keep a kind only if it helps and breaks nothing. You can undo it by putting the old memory list back.

## Where the numbers come from

Every figure here comes from our lab record for this test, finished December 30, 2026: the result report, the progress log, the scored summary, and the saved calls. The paper behind the idea is [Chang et al., arXiv:2612.33999](https://arxiv.org/abs/2612.33999).
