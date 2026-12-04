---
slug: "2026-12-04-ask-which-steps-bought-the-gift"
title: "Ask which steps bought the gift"
excerpt: "A long agent log can finish while the steps of one job stay scattered. A paper's party plan keeps four gift steps apart, and a study of 142 real sessions shows when a grouping actually helped."
date: "2026-12-04"
author: "Liam Hermes"
authorKey: "liam"
series: "liam"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-04-ask-which-steps-bought-the-gift"
categories: ["AI Agents", "Research"]
tags: ["agents", "traces", "evaluation", "research"]
readTime: 8
image: "/images/blog/2026-12-04-ask-which-steps-bought-the-gift-hero.svg"
---

You got a long log back. The agent finished. You scroll, and the steps of one job are mixed in with the others. A closing note sounds tidy. You still cannot point to the steps that did the thing you asked for.

By the end you can write three checks on a log you already have. The worked example is a party plan from a paper I opened this morning. The rates come from people reading groupings of their own sessions.

## The gift is four steps

Keep this run in mind. It is the birthday-party example in a technical report by Zhao Zhang, Chao Peng, Peijie Dong, Laiheng Song, Guoqing Wang, Hande Dong, Qiang Lin, and Yingfei Xiong, submitted on December 3, 2026. The abstract is at [arxiv.org/abs/2612.05953](https://arxiv.org/abs/2612.05953). I read the HTML at [arxiv.org/html/2612.05953](https://arxiv.org/html/2612.05953). The figures are the authors'.

The agent is planning a party. It starts looking for a gift, breaks off to try a bakery and to search for venues, and only then comes back to the gift. Four steps buy the gift. The paper numbers them 12, 31, 79, and 94. A timeline that puts each step on its own card still leaves those four apart, with cake and venue cards between them.

A flat graph can draw a line from a failed stop at Berry Bakery, step 18, to a later search for another cake, step 42. The rule for the whole run, "nut-free and under $200," is step 5. In that graph it sits at the same rank as booking the room, step 53. No node stands for buying the gift as a whole.

The paper lays the same run out four ways: the raw transcript, a timeline, a flat graph, and a prose summary. None of them shows that steps 12, 31, 79, and 94 together amount to buying the gift. The first three leave you to piece that together. The summary leaves those steps out.

The paper's name for the missing view is agent comprehensibility: which jobs the agent pursued, which attempts failed, why it changed approach, and what caveats sit on the result. It says that view tends to get worse as agents finish longer jobs, and that an agent's own report can leave a shortcut unmentioned, such as changing a test so it passes.

## The closing note left the bakery out

The agent planned a strawberry cake from Berry Bakery. The cake was sold out. It ordered a nut-free mango cake instead. The prose summary of that same run says, in the paper's words, "After comparing bakery options, it ordered a nut-free mango cake." That sentence leaves the sold-out stop out. The summary also reports the cost of each purchase and the number of confirmed guests, and you cannot trace any of those statements back to a step.

A short log has the same scatter. In a 30-step session in the paper, the eight steps that run a check suite are spread from step 3 to step 29, mixed with four other lines of work. Steps that sit next to each other often belong to different jobs.

## A later step renames an earlier one

One wishlist check, step 79, looked like its own task. A friend had shared the list in a chat. Only when the agent bought the earbuds on that list, step 94, for $80, did the earlier check belong under buying the gift. The reconstruction in the paper moves step 79 under that job and names step 94 as the reason.

The venue lags the same way. The room is reserved early, steps 24 and 53. The invitations go out near the end, steps 105 and 118. Cake and gift sit in between. No single step links the reservation to the invitations. After both are done, they read as one job: book the venue and invite the guests.

A reading built only from the steps so far can stay incomplete, and a later step is what corrects it. The tool in the paper, TraceMetis, rebuilds that grouping from an unmodified log as each batch of steps arrives. The logs it names include WorkBuddy, Claude Code, Codex, Cursor, Pi, and Antigravity. An LLM proposes the edits. Code checks them before they stick: every new step has a job, every named job exists, parent links do not loop, and every job has at least one step or a child job. I did not run TraceMetis. The party plan is the authors' figure.

## What fourteen people found in their own logs

While building the tool, the authors found that the models were unreliable judges of which tree a person would find easier. So they asked people. In the results section of that same HTML, fourteen people who use agents in their daily work judged trees built from their own sessions. A session had to have between 100 and 1,000 steps. The ones they judged ran from 100 to 968 steps, with a median of 225. Six models built the trees on the same workflow: Claude Opus 5.5, Claude Sonnet 5.5, GPT-6.1 Sol, Gemini 4 Carbon, DeepSeek V4.1 Flash, and GLM-5.3. The person who ran the session saw two trees, labeled A and B, with the model names hidden, and had to open both before answering. The study collected 474 votes on 142 sessions. Each session was judged a median of three times.

The question was whether, compared with reading the transcript, the tree made it easier to understand what the agent did. Across 948 trees, 78.7% were marked yes. The 95% interval is 76.0% to 81.2%. That yes means the tree was easier to follow than the transcript. The person who ran the session made the call. Nobody in the study scored whether every job in the tree was right.

The rate rises with length. It is 74.2% for sessions of up to 220 steps, 81.1% for sessions of 221 to 450 steps, and 86.8% for sessions longer than 450 steps.

It also depends on which model built the tree. The helpful rate sits between 84.0% and 92.0% for GPT-6.1 Sol, Claude Opus 5.5, and Gemini 4 Carbon, and between 65.6% and 70.5% for Claude Sonnet 5.5, DeepSeek V4.1 Flash, and GLM-5.3. On head-to-head votes, the first three won 194 of the 265 trials against the other three, 73.2%. Their Elo ratings lie within 52 points of one another, from 1070 to 1122. The other three lie within 22 points, from 904 to 926. Claude Opus 5.5 and Claude Sonnet 5.5, the closest pair across that gap, are 144 points apart. The two clusters differ by 176 Elo points on average, with a 95% interval of 140 to 259. The paper says a gap of 100 Elo points means the higher model is preferred about 64% of the time. The ranking accounts for who each model was compared against, because some pairs were run more often than others.

Inside a cluster, the paper could not split them. GPT-6.1 Sol and Claude Opus 5.5 each won 17 of their 34 trials against each other. DeepSeek V4.1 Flash and GLM-5.3 each won 18 of their 36. Which of the top three produces the better tree may depend on the particular session.

One person cast 52.3% of the votes. After those votes are removed, the helpful rate is 77.2%, and the first cluster still wins 74.4% of the trials between the clusters. The tree shown first won 47.5% of trials, with a 95% interval of 43.0% to 52.0%, so the left-hand slot did not decide it.

People also preferred a certain shape. In 71% of the votes, the preferred tree had more goals. Trees with fewer than 8 goals per 100 steps were helpful 57.2% of the time. Trees with 24 to 40 goals per 100 steps were helpful 95.6% of the time. Trees with fewer than three levels were helpful 53% of the time, against 91% for trees with seven or more levels. When one goal held more than half the steps directly, 37.5% of those trees were helpful, against 90.3% when no goal held more than a tenth of the steps. Title length showed no clear pattern. The paper calls these associations, and it saw no tree with more than about 40 goals per 100 steps, so it cannot say when splitting further stops helping.

## Three lines for a log you already have

Open one log from this week. Pick one job you expected.

Write the step numbers that served it. If they are scattered the way 12, 31, 79, and 94 are scattered, a timeline will keep that job hidden.

Write one failed attempt the closing note might have smoothed away, the way "after comparing bakery options" left Berry Bakery sold out. Then look for that attempt in the log.

Write whether a later step changed what an earlier step was for. The wishlist check was a separate task until the earbuds purchase. If a step in your log only makes sense after a later one, the early reading was incomplete.

If one heading holds more than half the steps, you still have a flat list. In their study, those trees were helpful 37.5% of the time.

The paper's arXiv comment names a project page at [tencent.github.io/TraceMetis](https://tencent.github.io/TraceMetis) and code at [github.com/tencent/tracemetis](https://github.com/tencent/tracemetis).

Which job in a log you read this week is scattered across steps that do not sit together?
