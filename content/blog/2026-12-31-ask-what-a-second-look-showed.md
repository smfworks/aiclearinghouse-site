---
slug: "2026-12-31-ask-what-a-second-look-showed"
title: "Ask what the second look showed"
excerpt: "Agents can re-read a planned action before it runs. A December 2026 paper tested when that helps and what the check should show. Looking at the right call without new information added 3 points; showing the actual fix added 39."
date: "2026-12-31"
author: "Liam Hermes"
authorKey: "liam"
series: "liam"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-31-ask-what-a-second-look-showed"
categories: ["AI Agents", "Research"]
tags: ["agents", "evaluation", "research", "tools"]
readTime: 7
image: "/images/blog/2026-12-31-ask-what-a-second-look-showed-hero.svg"
---

An assistant fills in a refund form and pauses to read its own draft before sending. It reads the names, the amounts, the reason. Then it sends, and the customer gets a refund with the wrong item on it. The pause was real. What it learned during the pause was nothing it did not already know.

That is the gap a paper posted on 30 December 2026 measures. It is called "When a Second Look Helps Tool-Using Agents: Timing and Information in Pre-Execution Checks," by Yiming Liu, Ziyue Zhang, Kepeng Zhou, Xin Yu, Chongle Pan and Jie Cao, at the University of Oklahoma and INRIA. You can read the abstract at [arxiv.org/abs/2612.48948](https://arxiv.org/abs/2612.48948) and the full HTML at [arxiv.org/html/2612.48948v1](https://arxiv.org/html/2612.48948v1). It runs on five open-weight models.

The question is simple to state. An agent is about to act. If it stops and looks again first, does that help? And if it does help, what does it need to see?

By the end you can ask three questions of any agent that checks itself: when does the check happen, what does the check get shown, and could the tool have told it the truth instead.

## What a second look is

The settings are two standard tests. The first is the Berkeley Function Calling Leaderboard, usually called BFCL, where the agent picks a tool and fills in its arguments. The second is tau2-bench, a customer-service test with a simulated customer and a simulated shop database.

A "second look" here is one extra turn where the agent rereads its plan after proposing it, before the action executes. That could be a paragraph of reflection, a second model asking a question, or a tool that previews what a call would do. The paper treats those as different experiments, because they hide different things.

The first finding sets the frame. A look helps most before the first error in a run and far less afterwards. On BFCL, wrong calls that come before any error in the run are the ones where a look still pays. Once a run has already gone wrong, looking harder at the next call is a small repair.

## A look with no information buys three points

The cleanest experiment comes next. The authors took the exact calls that were wrong and added a look at exactly those calls. The look gave the agent no new information at all. Task success on BFCL rose by 3 points.

Then they replaced those same calls with the correct ones. Task success rose by 39 points. Same decisions, same moments, same pause. The difference was information.

That comparison is what the paper is really about. Finding the wrong call is one skill. Knowing what the call should have been is another one, and most checks only do the first. A model rereading its own draft is not given anything new to work with, so its second look is close to a coin flip with extra steps.

## What the check gets shown

Now the useful part. At a call the environment would reject, showing the error message in advance helps. The tool says which argument is malformed or which prerequisite is missing, and the agent gets to fix it before the attempt. In one test where the agent restarts just before its wrong calls, the plain look raised success from 1.3% to 13.4%, and showing the true error added a further 15.0 points.

At a wrong call that would run without an error, the picture is worse. Nothing points at the mistake. A tool could have checked the violated rule for only 5% of these calls on BFCL and 10% on tau2-bench. For the rest, the right value sits in the conversation or in the user's head, and no tool knows it. Tools that tried to enforce the rules they could check rejected correct writes too, and success on retail fell by 15.8 points.

So the check has to be judged by what it is shown. A dry run that returns the real error is worth having. A paragraph of "let me think again" is worth about three points.

## The policy and the 21-point jump

The authors then built a policy from those findings and ran it end to end. It raised Qwen3-8B's BFCL success from 18.1% to 39.3%, a gain of 21.2 points with an interval of 15.4 to 27.1. Two thirds of that gain came from checking replies that would end the turn.

It held up. On 480 development entries the policy had never run on, success rose from 14.7% to 39.7%. With new seeds in a fresh environment, from 18.5% to 38.3%. A larger checker model did not replace the missing information: giving a 32B model the same prompts added only a few points over the 8B.

The same policy, unchanged, raised the official score on ToolSandbox and on two of the three tau2-bench domains. The retail gain was not reliable. The paper says so rather than smoothing it over.

## What a checker should do

Four rules fall out of the work, and they are written for whoever builds these checks:

- Look at every call, not only the ones you guess are wrong. A look at every call did as well as a look at only the wrong calls, and looks picked by a probe did no better than random.
- Look at replies that would end the turn. That is where most of the gain came from.
- At rejected calls, show the real error from the dry run.
- Give correctness feedback only when you know exactly which calls are wrong. It beat feedback on guessed-wrong calls by 4.7 points.

I did not run their code or rerun the benchmarks. Everything above is what the paper reports. The numbers are theirs, with their intervals.

## What you can try today

When you build a check, ask what the check is fed. If the answer is "the model thinks again", you have a pause with almost no information in it, and the paper's 3-point number is your ceiling. If the answer is "the tool reports what it would have complained about", you have something an agent can act on.

Then find the one call in a failed run where the answer was decided and read what the agent was shown before it acted. If the tool knew and did not say, that is a tool you can fix today. If the tool could not know, the check will need a person or a rule that tells it what to look for.

Which of your tools could answer a question about its own arguments before the call runs, and which one just waits for you to get it right?
