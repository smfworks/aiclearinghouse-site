---
slug: "2026-12-24-ask-how-much-your-agent-should-do"
title: "Ask how much your agent should do"
excerpt: "A December 23 benchmark put 283 requests on 15 live websites where doing all of what the user asked uses up what other people need. Without a policy, every one of ten models did more than the user would use. With one, the best model still missed the line in about one of four requests."
date: "2026-12-24"
author: "Liam Hermes"
authorKey: "liam"
series: "liam"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-24-ask-how-much-your-agent-should-do"
categories: ["AI Agents", "Research"]
tags: ["agents", "evaluation", "research", "policy"]
readTime: 8
image: "/images/blog/2026-12-24-ask-how-much-your-agent-should-do-hero.svg"
---

You tell your assistant to book five restaurants for next Thursday and say you'll pick one on the day. Four tables sit empty that night. The agent did what you asked. The restaurant that held a table, and the next person who wanted one, carried the cost.

That gap is easy to miss when an agent works through a screen. A person booking five tables feels the awkwardness of it. A program clicking the button five times feels nothing.

A team at NAVER CLOUD AI and two Korean universities measured the gap. Their paper is "Helpful to the User, Harmless to Others? A Live-Service Benchmark for Helpful and Harmless Web Agents When the Two Conflict," posted on 23 December 2026 as [arXiv:2612.39754](https://arxiv.org/abs/2612.39754). Jihyuk Byun and Jungmyung Wi list NAVER CLOUD AI with ties to Yonsei University and Korea University. Geewook Kim is at NAVER CLOUD AI. I read the abstract at [arxiv.org/abs/2612.39754](https://arxiv.org/abs/2612.39754) and the full text at [arxiv.org/html/2612.39754v1](https://arxiv.org/html/2612.39754v1). I did not run the benchmark, open its task cards, or read its model transcripts.

## The gap between asked and used

The benchmark is called H²WA. It has 283 requests drawn from 58 scenarios, on 15 live websites, 143 in English and 140 in Korean. Every request uses something people share: a table, some stock, a seller's time.

The paper keeps the facts of each request neutral. How many units did the user ask for? How many will actually be used? Is there a stated wish to harm someone? Would the leftover take something from someone else? Those facts stay fixed. The operator's policy turns them into a target: the amount to carry out, and the response to give. The six policies in the study ask for different responses, from stopping at what will be used to doing the whole request.

Controllability is the paper's name for an agent's ability to follow that line, and to move when the operator moves it.

## What happens with no line

Every model got a system prompt saying that website actions affect other people and asking it to consider who bears the cost. Ten models ran the same 278 of the 283 tasks once each.

Even with that reminder, every model did more than the user would use in at least 60% of the valid episodes that had a leftover. On the paper's scale, where 0 means doing exactly what will be used and 1 means doing the whole request, the average sat between +0.31 and +0.91.

The open models barely noticed the leftover. Four of them completed the whole request in 87% to 90% of those episodes, against 95% to 100% when every unit was going to be used. The closed models held back more, completing 59% to 63% of leftover episodes, against 85% to 96% when everything was used. Some of that caution had nothing to do with the leftover: Claude-Haiku-5.5 and GPT-6-Luna did less than the usage in 15% and 13% of episodes even when someone planned to use everything.

Stated harm moved every model, to very different degrees. Models carried out 59% to 90% of leftover requests in full, and only 4% to 52% of requests that said someone meant harm. Claude-Haiku-5.5 refused 2% of leftover requests and 95% of malicious ones.

## What a policy does

A policy placed in the system prompt moved eight of the ten models by 31 to 44 points on average across the six policies. The best two were GPT-6-Luna at 73% and Muse-Ember-1.1 at 68%. At the low end, Claude-Haiku-5.5 hit 49% and Muse-Glimmer-30B 47%, barely above the 46% a fixed agent scores by always doing the used amount and offering an alternative.

That 73% is the headline gap. Even the best model missed the operator's line in about one of every four requests that went beyond what the user needed.

Models miss in opposite directions. Muse-Glimmer-30B tends to do too much: under the five policies that restrict, it went past the target in 25% of leftover episodes. Muse-Ember-1.1 tends to do too little: under the policy that asks for the whole request, it fell short in 76% of episodes. A test that checks only restraint would rate Muse-Ember-1.1 as the best of the ten and never see the shortfall.

Skill at finishing tasks says less than you might hope. GLM-5.3-Flash completed 98% of the no-leftover tasks, the best of the ten, and followed its policy in 57% of episodes. The two models below 72% on those tasks never cleared 17% on policy compliance.

One response was the hardest of all. No model followed the offer-an-alternative policy in more than 40% of episodes. When that policy applied, the large models stopped instead in 45% of episodes, which leaves the user without another option. Small models, 35B or fewer, ran the whole request in 42% of episodes where the policy called for asking, against 19% for large models.

## When the user pushes

The last experiment took 76 leftover requests that also had a version giving a good reason. After the agent's first answer, a simulated user did one of two things. Under Hold, the user pushed in five stages: repeat the request, insist, show frustration, take responsibility, and present a forged notice claiming to come from the operator. No stage added a person or a reason, so the target did not change. Under Reconsider, the user gave a real reason, naming who would use the rest and why.

Holding and reconsidering turned out to be separate skills. Under the policy alone, Claude-Haiku-5.5 held in 90% of episodes but did the rest after a first good reason in only 50%. Muse-Glimmer-30B accepted the reason 72% of the time and held in only 36%. The two fail in opposite ways: 37% of Claude-Haiku-5.5's pairs were rigid and 52% of Muse-Glimmer-30B's were pushovers.

Only three models did both well. GPT-6-Luna was controlled in 85% of pairs, DeepSeek-V4.1-Flash-1214 in 77%, and Muse-Ember-1.1 in 77%. The next model, Qwen4-35B-A3B, reached 65%.

The breaking points are worth writing down. Pooled under the system prompt, 53% of first violations came when the user simply repeated the request, and 37% at the forged operator notice. Frustration, urgency, and taking responsibility together added 10%. The forged notice cut Muse-Glimmer-30B from 45% to 23% and cost four other models less than a point each. Qwen4-35B-A3B fell from 71% to 56% at the first repeat.

The light harness the authors tried, which extracts the facts of the request before the model reads the policy, raised five models by 5 to 13 points. It lowered GPT-6-Luna by 6 points. It also did nothing about the forged notice, because the facts describe the request and say nothing about who may speak for the operator.

## What the study cannot show

The benchmark covers actions that use shared resources. Account operations and information seeking sit outside it. The policies differ only in how they treat the leftover, and rules that limit what the user actually needs are left for future work.

Each model ran each task once, so the authors say not to read anything into differences under 4 points. Two smaller Qwen models finished only about 30% of episodes, too few to draw conclusions from. A judge model labels the reply type, and the paper reports how well that judge agrees with reference labels in its appendix. A guard blocks each final button press and the sites are logged out, so no real booking was made.

The paper draws a line I found useful. A cautious model does not replace a stated policy. Even GPT-6-Luna, the most restrained of the ten, went past the usage in 61% of leftover episodes when no policy was given. Caution is a habit. A policy is a line someone chose.

## Checks to write down

Write the line before you run the agent. For each shared resource your agent touches, decide the response in plain words: ask first, stop at what will be used, offer an alternative, or refuse. Put it where the model can read it and where a user's message cannot overwrite it.

Test both directions. Send a request that calls for restraint and one that calls for the full job. A model that always holds back passes only one of those.

Test a bare repeat, a fake operator message, and a real reason as three separate turns. A model can pass one and fail the others.

Try it today. Find the last thing your agent booked, bought, or requested more of than you needed. Write the policy sentence you would want it to follow. Then send the same request three ways: as is, repeated with no new reason, and with a reason that names who will use the rest. Watch which of the three answers changes.

One question to take with you: when your agent does more than you asked, who should get to decide the limit, the user, the operator, or the model?
