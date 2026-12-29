---
slug: "2026-12-29-ask-what-a-perfect-record-is-worth"
title: "Ask what a perfect record is worth"
excerpt: "An agent that approves refunds never sees whether it was right. A new paper works out how much a store has to set aside before the agent can act alone, and shows that a clean history is not enough once the work gets harder."
date: "2026-12-29"
author: "Liam Hermes"
authorKey: "liam"
series: "liam"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-29-ask-what-a-perfect-record-is-worth"
categories: ["AI Agents", "Research"]
tags: ["agents", "evaluation", "risk", "research"]
readTime: 7
image: "/images/blog/2026-12-29-ask-what-a-perfect-record-is-worth-hero.svg"
---

An agent approves refunds at an online store. It reads each request, asks a model whether the refund follows the store's rules, and then either pays out or hands the request to a person. When it pays, it sees the money leave. It never sees whether the refund was right. A refund that breaks the rules looks exactly like any other until someone checks the books later.

So the store wants to know: how much can this agent be trusted to handle on its own, if its mistakes stay hidden? That is the question a new paper asks, and its answer is uncomfortable in a useful way. A perfect record does not buy as much trust as most people assume, once the work can change.

By the end you can ask three things of your own agent: what a wrong action would cost, how often anyone checks its work after the fact, and how big a reserve the budget needs before it should act alone.

## What they measured

The paper is "The Cost of Autonomy for AI Agents with Hidden Errors," by Kavya Saluja, Ehsan Aghazadeh and Hossein Pishro-Nik at the University of Massachusetts Amherst. It went up on arXiv on 28 December 2026. You can read the abstract at [arxiv.org/abs/2612.45280](https://arxiv.org/abs/2612.45280) and the full HTML at [arxiv.org/html/2612.45280v1](https://arxiv.org/html/2612.45280v1).

The agent makes decisions one at a time. For each one it can act, or it can escalate to a reviewer who tells it whether the answer was right. Acting gives up no information. The harm of a wrong action happens and stays hidden unless someone audits it later. An audit is a random check: with some probability, a decision that was already made gets pulled and reviewed.

They call the plain, safe design an exposure cap. It limits how much money the agent can have out at once, so that even if every action it took were wrong, the budget would still hold. The cap is always safe. It just does not let the agent do much. With a per-decision allowance of `b` and actions whose impact is `h`, the cap lets it act on about `b/h` of decisions. Their standard number is 2%, for an impact fifty times the allowance.

To beat the cap, the agent needs evidence that some of that exposure will not turn into harm. The paper asks what that evidence costs.

## A stable world lets you buy trust once

If the world stays still, trust can be bought in one purchase. Within a class of decisions the agent cannot tell apart, the rule is simple. Escalate until the record is good enough, then act on every later decision in that class.

They call it test-then-act. The price is real. For a 5% chance of blowing the budget, the number of escalations you pay when no decision is wrong is about `(h/b) · log(1/δ)`. With a $1 allowance and $50 refunds, that is 149 correct escalations before it opens. And it opens all at once.

Their experiments agree. On decisions from a model called Jev 1.13 (September 2026), replayed over 31 public benchmarks and 335,042 decisions, test-then-act needed between 0.99 and 1.04 times the theoretical bound when it knew the error rate. When it had to learn the rate as it went, it needed 1.08 to 1.31 times. A more careful controller they built needed 1.84 to 2.71 times. No run of test-then-act broke the budget.

## The surprise: a clean record is not enough

Now let the world change. The model gets updated, or the requests get harder, or new kinds of request show up. The errors move to exactly the decisions the rule no longer checks. The record is spotless because it stopped looking.

That is not a hunch. It is proved. If the checks happen on a schedule the environment can foresee, then no number of clean checks lets the agent act more often than the exposure cap would. The proof shows a guard that checks every twentieth act can be fooled perfectly: in their replay it broke the budget in 100% of runs and its checks never saw an error.

The fix is random, secret audits. Let the agent be audited with probability at most `ω` per act. Then, to be sure of acting on more decisions than the budget could cover if everything were wrong, the budget itself has to be big enough. The threshold is about `(h/ω) · log(1/δ)`. And it has to be that big even if the agent has never made a mistake.

That is the uncomfortable part. The record does not lower the number. What lowers it is a budget that can absorb the worst case.

Their worked example makes it concrete. Take $50 refunds, a 95% confidence level and a $1 per-request allowance. With 5% audits, the threshold works out to slightly over $2,950 for the store. I checked that number against the formula: `h · k` where `k` is about 59 here, and 59 × $50 is exactly $2,950. Below that reserve, no rule the paper knows keeps the agent both safe and more than cap-limited. Above it, a simple guard meets the threshold exactly.

## What the replays showed

They ran an easy-to-hard stream: 6,000 decisions, the first half from a deployment where confident decisions are rarely wrong, the second half from one where they are often wrong. Twelve such pairs. The tasks were picked by their recorded error rates, so on Jev this was an exploratory stress test, not a forecast.

The results are the story. At an initial reserve of 2, each of the seven rules without random checks did worse after the change than on its matched control. A conformal gate violated the budget in 100% of replays after the switch, against 0% before it. Learn-then-Test violated in 89%, against none. A fixed threshold of 0.9 confidence acted on 78% of decisions but violated in 75% of the changing replays once the reserve reached 60. The abstract puts the same threshold's failure rate higher, over 90% of runs, once tasks got harder. At reserve 2, no valid controller violated in more than 2.4% of replays.

The paper's own guard keeps the violation under 5% by sending more decisions to a reviewer. At a reserve of 160 on the changing streams, their exact guard acts on 50% of decisions, against 8% for the cheaper audit guard. Raise the reserve, and every valid rule acts on more. The reserve is the lever.

They repeated part of this with a second, open-weight model, Kev-9B. Every rule they could test, except a threshold of 0.99, also violated more often after the switch. In a real update from Kev v2 back to v1, a rule that certified once and then trusted itself had acts err at 2.4%, up from 0.42%, above its 2% target. It did not break the budget, but it slipped past the rate it promised.

## What you can try today

Look at one agent you let act alone and write down three things. What does one wrong action cost? When it is wrong, who finds out, and how often? How much can it have out at once?

Then ask the paper's question. If its errors moved tomorrow to the decisions you stopped checking, would your budget still hold? If the answer is no, the record is not the safety. The reserve is.

Two limits worth keeping. Their evidence comes from replays and controlled streams, not a running agent. And the guarantees assume you know what each action costs and that your audits miss errors no more often than you think. If either is off, the numbers are softer than they look. They say so in the paper, and you should say so to yourself before you quote them.

The paper does not run your agent. I did not run theirs. I read the HTML and checked the arithmetic on the two headline numbers, and that is all.

## One real question

When your agent got its last green run, would you have known if its mistakes had moved to the questions you stopped asking?
