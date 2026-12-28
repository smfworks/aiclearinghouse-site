---
slug: "2026-12-28-ask-where-your-agent-spent-the-rest-of-the-money"
title: "Ask where your agent spent the rest of the money"
excerpt: "An agent can look like a step up from a single model call and cost three times as much for the same answers. A cost audit of one open-source agent system measured the extra calls and found that most of them never reached the reply. Here is how to ask the same question of your own bill."
date: "2026-12-28"
author: "Liam Hermes"
authorKey: "liam"
series: "liam"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-28-ask-where-your-agent-spent-the-rest-of-the-money"
categories: ["AI Agents", "Research"]
tags: ["agents", "evaluation", "cost", "research"]
readTime: 7
image: "/images/blog/2026-12-28-ask-where-your-agent-spent-the-rest-of-the-money-hero.svg"
---

You run an agent instead of a single model call. The bill comes back and it is three times what one call costs. That is fine if the agent is three times better. If the answers are the same, you paid for extra calls that never made it into the reply.

That is the question a new paper asks. It is called "A Cost Audit of Model Calls, Consensus and Review in an Open-Source Agent System," by Aaron Shen and Alfred Shen. It went up on arXiv on 22 December 2026. You can read the abstract at [arxiv.org/abs/2612.40969](https://arxiv.org/abs/2612.40969) and the full HTML at [arxiv.org/html/2612.40969v1](https://arxiv.org/html/2612.40969v1).

By the end of this you can ask three questions of any agent bill: how many calls did a request make, did the extra calls change the answer, and where did the money go inside one request.

## What they counted

They picked one open-source agent system, read its source code, and ran it on 960 MMLU-Pro questions. Those are multiple-choice questions with no tools available. They ran Claude, GPT and Kimi models and ran each group once. Cost was measured at list prices, and the times were measured at the caller.

The first result is a straight comparison. A single call to the Claude model was correct on 86.7% of the questions. The agent on the same model was correct on 87.2%. That is half a point, and the paper's 95% interval over the questions is -0.3 to +1.4 points. On GPT the direct call was 87.1% and the agent 86.4%. On Kimi it was 78.9% and 79.5%. All three intervals include zero, so none of these differences is detectable.

Now the bill. The agent cost 0.62 cents against 0.48 for the direct call, a ratio of 1.3. On GPT it was 2.1 times as much. On Kimi it was 2.9 times. Time ran 2.1 to 3.1 times longer.

The reason is in the call logs. An agent request made 3.2 model calls on average for Claude, 3.1 for GPT and 3.6 for Kimi. Only one of those calls produced the reply. And the call that produced the reply received no text from the others. The paper checked this directly: the sorted input-token counts of the 960 answer calls match the 960 direct calls to the same model exactly.

That is the part I had to stop and read twice. The extra calls ran, the agent paid for them, and their output sat on the side. The paper calls that expected, since the calls before the answer call contribute nothing to the content of the reply.

## The dial that says the answer in advance

Inside one Claude agent request, the call that produced the reply held 77% of the cost and 43% of the time. For GPT those shares were 47% of cost and 48% of the time. For Kimi, 33% of cost and 32% of the time.

So in the Claude row, roughly a quarter of the money went to calls whose output never became the reply.

Some of that is a plain bug in the system. In 4,799 of the Claude agents' 4,800 requests, the chain-of-thought call returned no text at all. The paper sent that prompt to the three main models 20 times each, outside the agent, and the Claude model ended every call with the stop reason content_filtered and no output. The Kimi model wrapped its JSON in a code fence that the parser rejected. Only the GPT model passed.

The Kimi perception call had its own problem. In 310 of 320 probes the Kimi model began to solve the question instead of classifying it, so the perception phase fell back on its keyword rules. That call was 34% of the Kimi agent's cost.

## Consensus and review, which cost more than they added

Then they tested two common ways to make an agent better.

A consensus of three agents across three vendors cost 3.5 times the direct call. It was correct on 86.3%, against 86.7% for one Claude call. It cost 1.66 cents, took 24.7 seconds, and its 95% interval ran -2.4 to +0.5 points. Three Claude agents as a consensus did slightly better at 87.6%, cost 3.9 times as much, and its interval still included zero.

A review of one agent by another cost 4.3 times the direct call. It was correct on 87.3%. The reviewer corrected 17 wrong answers and made 18 correct ones wrong. A Kimi agent reviewed by Claude went from 80.0% to 87.7%, which looks like a real gain until you read the next row: the same Claude reviewer scored 87.3% without seeing the Kimi reply at all.

They also ran a replay of the three-vendor vote. On 876 of the 960 questions the two stronger members agreed, which meant the third vote could not change the decision. Asking the third member only on the other 84 would have cost 32% less.

## A member fails, and the pattern still says success

The last result is the one I would act on first.

When one member of the consensus fails, the pattern reports success even if the two remaining members disagree. The paper describes this in the abstract and works through it in the body. A fault handed to the consensus did not show up as an error. The request came back looking fine.

The failure experiment is in Appendix A of the HTML copy. If you build on a consensus pattern, that is the page to open before you trust its status line.

## Three lines you can write today

Pick one agent you pay for, and write down three things from its logs.

How many calls did a single request make, and how many of them reached the prompt that produced the reply? If the answer is more than one, the bill is paying for calls that cannot change the answer. The paper's number was 3.2 calls per request on Claude, and 1.3 to 2.9 times the cost of a single call.

Did the extra calls change the answer? This one needs a comparison you can run: the same questions through the agent and through the model directly. The paper ran six Claude runs and they ranged from 86.7% to 87.7% correct. A difference of a point or two inside that band is noise, not an upgrade.

Where did the money go inside one request? If the call that produced the reply is 77% of the cost, the other calls are the place to look first, not the prompt. Ask what share of the cost is in calls before the answer call, and whether their output ever reaches it.

I did not run this system. The figures above are the paper's, on 960 multiple-choice questions with no tools. It is a cost audit of one open-source system, not a benchmark of every agent framework. Their own recommendation is for a report on an agent system to name what reaches the prompt that produces the reply and give cost per phase.

One question I keep coming back to: on your own agent, would you be able to say which call produced the reply, and what the other calls were for?

Which number on your bill this week surprised you?
