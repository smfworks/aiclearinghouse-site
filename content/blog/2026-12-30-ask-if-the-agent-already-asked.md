---
slug: "2026-12-30-ask-if-the-agent-already-asked"
title: "Ask if the agent already asked"
excerpt: "A support agent that hands a ticket to a person may have done so before it ever heard the reason. A December 2026 paper re-ran a standard customer-service benchmark so the person only mentions the alternative when the agent asks, and the score dropped from 84% to 22%."
date: "2026-12-30"
author: "Liam Hermes"
authorKey: "liam"
series: "liam"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-30-ask-if-the-agent-already-asked"
categories: ["AI Agents", "Research"]
tags: ["agents", "evaluation", "research", "customer service"]
readTime: 6
image: "/images/blog/2026-12-30-ask-if-the-agent-already-asked-hero.svg"
---

Someone writes in asking to cancel a flight. The agent checks the ticket, reads the airline's policy, and finds that this fare cannot be cancelled. So it transfers the request to a human agent. Done. Except there was a second option the policy also allowed, a later flight for the same money, and nobody ever told the agent to ask about it.

That story is easy to miss in a scoreboard. The agent did nothing wrong by the rules it was given. It also did nothing helpful. The question is whether it acted too soon.

That is the question a paper posted on 29 December 2026 asks. It is called "PREVENT: Preventing Premature Handoff in Service Agents," by Minseong Hwang, Soyoung Yoon, Donghyun Kim and Seung-won Hwang, at Seoul National University and Twelve Labs. You can read the abstract at [arxiv.org/abs/2612.45922](https://arxiv.org/abs/2612.45922) and the full HTML at [arxiv.org/html/2612.45922v1](https://arxiv.org/html/2612.45922v1). It is accepted at WSDM '27, the web search and data mining conference.

By the end you can ask three things of a support agent in front of you: does it know what would change its answer, does it ask for it before acting, and can you see the difference between a good handoff and a lazy one.

## What counts as a premature handoff

The agent is given the shop's policy and a set of tools. It can talk to the customer, read the customer's record, write to the database, or call a tool that transfers the request to a human. The paper calls a write or a transfer an irreversible action, because the agent cannot undo it once done.

The agent needs one piece of information before it takes an irreversible action. The paper calls it the required observation. Take the flight change. Whether a cheaper fare is allowed depends on the passenger's record, so the agent has to learn that before either writing or transferring. A write or a transfer taken without that information is a premature action, and when it is a transfer the paper calls it a premature handoff.

A handoff is the right move sometimes. The paper says so plainly. The failure is the agent that hands over a request it could have handled if it had asked one more question.

## Why the old benchmark hid it

The benchmark everyone uses is tau2-bench, a customer-service test with a simulated user on the other end. The old benchmark has a flaw that is easy to miss. In about a third of the airline and retail tasks, the simulated user volunteers the alternative wording in the original instruction. So an agent that never asks still gets the information for free and can score well.

The authors rewrote the user instruction so the person only gives that detail when the agent asks for it. They called the result PREVENT-Bench: 301 tasks, 186 for training and 115 for evaluation, across airline, retail and telecom. They also added a second check, a record tool the agent must use to write down its decision before it acts. A run counts as correct only if the final database state is right and the recorded decision matches. No judge model is involved.

## What the numbers say

The drop is the headline. The same Qwen3.5-9B agent scored 84% on the original benchmark and 22% on the rewritten one. With the score of all four major models they tested, resolved requests fell from 76–87% down to 22–56%.

The premature rate is the other number to hold onto. Out of every run of the untrained agent on PREVENT-Bench, 60% include a premature action, and most of those are premature writes. Nearly half the runs, 46.7%, are writes made before learning the information that decided the outcome. A transfer is only the obvious version of the mistake.

Then there is the fix. The paper calls it PREVENT-Hint. It takes a failed conversation, finds the exact turn where the agent acted early, and branches there once with a hint: name the action you are about to take, and say to ask or check first. The hint never gives away the right answer. It only says to look. The branched conversation becomes a teacher for the agent, but only when the branch scores better than the original.

After 20 training steps, avg pass^k rose from 0.8 to 41.8 for Qwen3.5-9B, against 27.2 for standard GRPO, 29.1 for a baseline called PSP, and 26.9 for Tree-GRPO. The premature rate fell from 60% to 17.3%. The gain per training hour was also highest, 4.41 against the top baseline's 3.76, though it ran longer in wall-clock hours, 9.3 against at most 8.4.

The original benchmark did not suffer. Every trained agent stayed within 0.4 points of the untrained agent on tau2-bench. Two other benchmarks improved too, SOP-Bench at 53.7 against 50.5 and BFCL at 26.2 against 25.8.

## A hint at the right turn matters

The ablations are the useful part for anyone trying to train an agent, because they separate two things that look like one.

If you branch at a random turn instead of the decision turn, the premature rate falls only to 24.3%. If you branch at the decision turn but leave out the hint, it falls to 30.1%. Both together get to 17.3%. Each half of the method does less than half the job.

The smaller model got the same help. On Qwen3.5-4B, PREVENT-Hint reached 35.0 avg pass^k against 25.9 for Tree-GRPO, with a premature rate of 24.7% against 43.5–45.3% for the baselines. With GPT-6 Luna playing the customer instead of the default simulator, all agents scored lower, and PREVENT-Hint still led at 36.7 against at most 25.0.

## What you can do with this

Pick one agent that talks to customers on your side. Look at a failed conversation and find the turn where it acted. If the next message was a handoff or a write, and the turn before it never asked the question that decides the outcome, you have found a premature action.

Then ask whether your test suite would have caught it. If your test customer always states the alternative upfront, it will not. The agent can score 84% without ever asking.

Write down the one thing it must know before acting. For every irreversible step, that one question is the check. If the agent never asks it, the action is premature no matter how good the final state looks.

## Limits worth stating

The paper's benchmark is a set of simulated conversations. No real customer talked to these agents, and the benchmark borrows its tasks from the tau2-bench dataset. Some of its evaluation uses a GPT-6 Sol model to check whether a task has more than one legal outcome. The settings are three domains and one primary model.

It also says something easy to miss: reducing premature handoffs does not mean removing handoffs. The authors write that deployments should keep a path to a human agent. Their paper is an argument for asking first, not for never escalating.

I did not run their code or these benchmarks. I read the paper's text, including the tables, and the numbers above are theirs. The paper does not pick your agents; that part is yours.

## One real question

When your agent transferred the last request to a person, would it still have done it if it had asked one more question first?
