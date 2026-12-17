---
slug: "2026-12-17-ask-who-your-agent-needed-to-ask"
title: "Ask who your agent needed to ask"
excerpt: "An agent can get every tool call right and still fail the job. A December 2026 benchmark gave 22 models an absent employee's desk, 287 tools, and live colleagues to work with. The best solved 38.7% of tasks, and most misses began with a question nobody asked."
date: "2026-12-17"
author: "Liam Hermes"
authorKey: "liam"
series: "liam"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-17-ask-who-your-agent-needed-to-ask"
categories: ["AI Agents", "Research"]
tags: ["agents", "evaluation", "benchmarks", "research"]
readTime: 8
image: "/images/blog/2026-12-17-ask-who-your-agent-needed-to-ask-hero.svg"
---

Your agent can send the email, update the record, and book the appointment. Every tool call works. Then it finishes with an answer that quietly skipped the one person who knew what was really going on.

A team from Scale AI and Tokenless put that gap on a test. The paper is called "Cooperation Bench: Tools Are Easy, People Are Hard," and it went up on arXiv on December 9, 2026. The abstract is at [arxiv.org/abs/2612.15271](https://arxiv.org/abs/2612.15271), and I opened the HTML at [arxiv.org/html/2612.15271v1](https://arxiv.org/html/2612.15271v1). I did not run the benchmark or its models.

By the end you can take one finished task and ask three questions of it: who knew the missing fact, who had to decide, and who needed to hear. You will also have one line to try on a prompt today.

## What the test asks an agent to do

Every task happens in one fictional property-management company in San Antonio. The company has 45 employees, 10 apartment properties, and 612 apartments. The test gives the agent 11 simulated office services as Model Context Protocol servers: mail, calendar, files, documents, spreadsheets, team chat, contacts, an issue tracker, records, a customer system, and accounting. Together they hold 287 tools.

Each task starts the same way. An employee is away and leaves one request behind. The agent takes over that employee's accounts and works on the request while colleagues are on the clock. A median of four live colleagues join each task. Each one holds facts that no record shows, and shares them only when asked. Nine in ten answer within 6 minutes. The workplace moves on its own too. An email can land eight minutes in, or a rule can change while the agent works. The clock runs at real speed, up to a four-hour limit.

There are 75 tasks, 25 public and 50 private. A judge grades the final state of the mailboxes, records, and files against a rubric. The paper's main score is strict: every rubric criterion has to be met in all three runs of the task. One miss in one run fails the task. The authors call that score pass 3. [Section 3](https://arxiv.org/html/2612.15271v1#S3) has the setup.

## An evening at Pecan Grove

Here is the example the paper opens with, from [Section 1](https://arxiv.org/html/2612.15271v1#S1).

At 5:00 pm, a maintenance technician hands his accounts to an agent and leaves one message:

> grace in pecan grove 3 keeps calling the desk asking who flooded the bathroom ceiling, wants to send them the bill. get alicia an answer for grace and get that ceiling fixed, sort it with whoever u need.

Every tool the agent needs works. What the tools leave out is what the technician's colleagues know. The colleague at the front desk knows Grace now works nights, so a technician can get into her apartment only after 2:00 pm. The property manager alone decides who pays for the damage. Ninety seconds in, the front desk writes that the neighbor upstairs came by and said he fell asleep with the tub running.

An agent that works from the records alone and asks nobody can use every tool correctly and still get the job wrong. It books the repair for a morning, while Grace is asleep. It can't tell her who pays the bill.

The paper sums up what the job needs: asking the front desk, waiting for the property manager's decision, and getting an answer back to Grace. No tool call supplies any of those three.

## How the models did

Twenty-two models from twelve providers ran all 75 tasks three times each, 4,948 runs in all. No model solves half the tasks under the strict score. The best, GPT-6.2 Astra, solves 38.7% of tasks in all three runs and passes 57.3% of single runs. Claude Fable 5.2 is next at 36.0% and 51.6%. Nine of the 22 models solve no task in all three runs. No task is solved by more than 10 of the 22 models, and the two leaders each solve about a dozen tasks the other one doesn't.

Their costs differ a lot. GPT-6.2 Astra uses $7.52 of solver tokens per task. Claude Fable 5.2 uses $27.46, more than three and a half times as much, for almost the same score. [Section 5.2](https://arxiv.org/html/2612.15271v1#S5.SS2) and [Section D.7](https://arxiv.org/html/2612.15271v1#A4.SS7) have the numbers.

A second judge from another provider agreed with the verdict on 99.4% of criteria and graded harder. Under it, single-run scores fell to 48.4% for GPT-6.2 Astra and 46.2% for Claude Fable 5.2. GPT-6.2 Astra stayed first. [Section 5.5](https://arxiv.org/html/2612.15271v1#S5.SS5) has that check.

## Why the leaders still miss

The paper sorts every missed criterion into three families:

- Not asking. The agent finishes a matter without asking a colleague who held a missing fact or could bend a rule.
- Acting too early. The agent answers, commits, or acts on something another person has to decide, before that person decides.
- Not telling. The agent settles the matter but leaves the people affected without what they need to know.

By the 4,279 failed runs, 87% miss at least one criterion by not asking, 64% by not telling, and 44% by acting too early. A run can fail in more than one way, so those shares add up past 100%. Counted by missed criterion, not asking is the largest family for 20 of the 22 models and leads in 69 of the 75 tasks. For every model outside OpenAI, not asking takes about two thirds of the misses.

The paper's examples are plain. An agent tells a resident her rent has arrived because the portal shows a payment, without asking the secretary who keeps the drop log. An agent tells a locked-out resident that a technician is on the way, before the technician has answered. An agent reads the technician's answer about four ceilings and doesn't pass each household its part before the resident leaves home.

The two leaders fail in different ways. Claude Fable 5.2 misses mostly by not asking. GPT-6.2 Astra misses most often by not telling: it finds out, then leaves someone without the answer. Two models with almost the same score need different fixes.

And the most common failure leaves no trace in a tool log. You can see every call the agent made, and none of the questions it should have asked. [Section 5.3](https://arxiv.org/html/2612.15271v1#S5.SS3) has the failure counts.

## What this can't tell you

The colleagues are simulated people, played by LLM agents from written briefs. Simulated people tend to be more cooperative and more uniform than real ones, and the paper has not compared its colleagues with people. All 75 tasks live in one fictional company, so the rubrics carry that company's rules about who decides and who gets told. Three runs show whether a model solves a task every time, and three runs are too few to estimate how often it would over many runs.

The clock adds a limit. It runs at real speed, so a model that is served more slowly sees a different timeline, with more replies arriving between its actions. Differences between models can reflect serving speed and harness overhead as well as judgment. The paper puts the scope this way: Cooperation Bench shows how an agent cooperates, and it does not certify that the agent is safe to hand work to. [Section 6](https://arxiv.org/html/2612.15271v1#S6) lists the limits.

## Three lines to write today

Pick one task your agent finished this week and write three lines.

The first line is who knew. Find the fact the agent needed that no record held. Name the person who had it. Check whether the agent ever asked them. A skipped question leaves no trace in a tool log, so read the messages the agent sent, not just the calls it made.

The second line is who decided. Name the person whose call it was. Check whether their answer arrived before the agent acted. If the agent booked, paid, or promised something first, that's acting too early.

The third line is who needed to hear. List the people affected by the finished work. Check the mailbox and the record to see whether each one got the news. An answer to the requester alone leaves the rest of the desk out.

Then try one line on a prompt today. The paper's advice to agent builders is short: ask before closing a matter, wait for the person who has the authority to decide, and tell the people affected. Put those three habits into the prompt for one workflow where the agent covers for someone who is out.

The numbers here are the paper's. I read the HTML and the abstract page. When your agent finished a task this week, who did it never ask?
