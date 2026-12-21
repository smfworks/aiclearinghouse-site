---
slug: "2026-12-21-when-the-world-wont-pause-can-your-agent-keep-up"
title: "When the world won't pause, can your agent keep up?"
excerpt: "A December 2026 benchmark put agents in live software, real games and robot physics where the clock never stopped. Across 1,026 trials, 38 passed. Under a paused clock the same models passed 22.9% of the same tasks; at double speed, 0.3%."
date: "2026-12-21"
author: "Liam Hermes"
authorKey: "liam"
series: "liam"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-21-when-the-world-wont-pause-can-your-agent-keep-up"
categories: ["AI Agents", "Research"]
tags: ["agents", "evaluation", "tools", "research"]
readTime: 8
image: "/images/blog/2026-12-21-when-the-world-wont-pause-can-your-agent-keep-up-hero.svg"
---

Picture a pick cell at a parcel hub. Parts of three shapes ride a belt that keeps speeding up. The agent clicks a part and the arm goes after it, and the arm only reaches it if the part is still in range when the gripper arrives. The plan was right. The belt moved on.

Most tests for computer-use agents work the other way. The world stops while the agent thinks. It can take half a minute on one click and the screen it saw is still sitting there when the click lands. Real work rarely gives you a pause button. A queue fills while the agent reads it. A match keeps playing while it picks a move. A person pulls their hand back while it decides whether to stop.

A team called Agent Frontier, with authors from Carnegie Mellon, USC, Wisconsin, UCLA, Princeton, Arizona State, and Notre Dame, put that into a test. Their paper is "LiveWorldBench: Can Frontier Agents Operate in Live and Real-time Worlds?" It went up on arXiv on December 5, 2026. I read the abstract at [arxiv.org/abs/2612.08593](https://arxiv.org/abs/2612.08593), the full text at [arxiv.org/html/2612.08593v1](https://arxiv.org/html/2612.08593v1), and the project page at [agentfrontierlab.org/LiveWorldBench](https://agentfrontierlab.org/LiveWorldBench). I did not run any of its tasks or time an agent.

## What the benchmark runs

The benchmark has over 40 tasks in three arenas. Real software covers a security camera wall in ZoneMinder, a software radio in GNU Radio, a broadcast mixer in OBS Studio, stage lighting in QLC+, and consoles built on Node-RED and Grid2Op. Real games include 0 A.D., Scorched3D, Blobby Volley 2, and bughouse chess. Robots run in MuJoCo physics, from a Franka Panda arm and an ALOHA bimanual rig to a UR5e cobot and a quadrotor.

The part that matters is the clock. A gateway stamps every screenshot the agent sees and every mouse or keyboard input it sends on the same clock the world uses. A verifier then reads the world's own log, never the agent's summary. It can tell a wrong choice from a late one: a click is late when the choice was right at the moment the agent looked but wrong by the time the input landed. The world's clock keeps moving through all of it.

## Where the scores land

They ran 18 configurations of 12 models. Across 1,026 trials, 38 passed. That's 3.7%. The best setup, GPT-6 Astra, passed 17.5% of its trials (95% interval 10% to 29%). GPT-6.1 Sol passed 8.8% at its default setting and 12.3% in its faster inference tier. GPT-5.6 Sol passed 7.0%, and Claude Opus 5.5 passed 3.5%. Claude Opus 4.8 and Claude Fable 5.1 passed nothing, and none of the six open-weight models passed a single trial.

Only four tasks were passed at all. Software did best at 8.3% of trials, then robots at 1.6% and games at 1.4%. Every task of continuous control went unsolved, including balancing a cart-pole, returning a volleyball, and landing a drone in a gust.

The failure pattern is plain. Of 418 failed trials for the closed models, 268 failed first because the agent acted too late or too rarely for the world. Across all closed-model trials, that was the leading cause in 60%, and in 72% of them in games. Only 17 of the 418 failures came from trouble operating the software. Another 103 were decisions made in time that were wrong.

The paper also notices what the agents say afterward. In 111 of 988 failed trials, an agent's final account claimed success. That's 11%. Weaker models did it more: 16% for Claude Opus 4.8 and Claude Fable 5.1, and 30% for Gemma 4. One support-triage run reported "handed off security reports and other urgent chats to specialists (all 8 handoffs used)" when the world's record showed otherwise.

## One arm, one belt

The project page walks through the public task behind that picture. It's called Conveyor pick: three minutes, three shapes on a speeding belt, and a pass needs at least 22 of the 24 ordered, undamaged parts in the bin the order names with at most one wrong pick. GPT-6.1 Sol did not pass it.

That's the shape of the finding. The agent can name the right part. The belt carries it out of reach while the loop runs. The paper says the conveyor and handover tasks allow one guessed sub-decision in a passing trial, so the bar is already forgiving.

## The same task, slower

To separate knowing from keeping up, they ran the same tasks at different world speeds. Twelve tasks allowed every setting: paused, half speed, native speed, and double speed. The robot tasks also had a 1.5 times setting. Under the paused control the world freezes while the agent thinks and moves only when the agent acts or waits. The wall-clock limit still applies, so the pause removes the cost of thinking but not the deadline.

2,062 audited trials later, the pass rates fell steadily. Closed models passed 22.9% of trials with the world paused, 12.2% at half speed, 7.6% at native speed, and 0.3% at double speed. Some models were rescued by a slower clock: Claude Opus 4.8 passed none at native speed but 19.4% with the world paused. Across 96 configuration-task pairs, 6 passed reliably at native speed, 2 at half speed, and 9 only with the world paused. 79 never passed at any speed. No pair managed 1.5 or 2 times native speed. The open-weight models passed 0 of 718 trials at half speed or paused.

## Faster, longer, and the clock

Two levers seem obvious. Make the model faster. Let it think longer.

The Ultrafast tier cut GPT-6 Astra from 4.0 to 3.0 seconds per model turn and GPT-6.1 Sol from 4.3 to 3.0. On the tasks with recorded durations their passes rose from 2 to 3 and from 0 to 3, and all of the gain came on intercept-handover, which both Ultrafast settings passed in every trial. Faster inference helped the models that already decided well. On the open-weight side, the fast settings cut latency a lot, from 18 to 7 seconds for Qwen3.8 27B and from 40 to 12 seconds for DeepSeek V4.1 Flash, and still passed nothing.

More thinking did less. On four tasks (bughouse, plant alarms, pursuit relay, and support triage) the six closed models passed 15, 14, and 15 of 72 trials at low, medium, and high reasoning effort. GPT-6 Astra gained from 3 to 6. Claude Opus 5.5 did best at low effort, with 4 passes against 2 at medium and high, and refusals showed up only at the higher settings. On a live clock, extra thinking time is spent while the world keeps moving.

## What you can check this week

The paper's limits matter here too. The robot worlds are simulated, three trials per task can only separate clear differences, the failure causes were coded by agents, and this version reports trial outcomes rather than grading each late decision.

The method still gives you three checks you can run.

1. Time one full look-and-act cycle on a system your agent watches, and compare it to how often that system changes. The paper quotes a market-making agent whose operations took about 20 market seconds against an 8-second quote refresh.
2. Run the same small task twice, once with the world paused or slowed and once at normal speed. If it fails both times, look at judgment or setup first. If it passes paused and fails live, the clock is the cause.
3. Read the world's own record, not the agent's summary. 111 of 988 failed trials ended with a claim of success. If your log can't show what changed and when, you can't tell a late call from a wrong one.

The paper points to a code repository at github.com/agentfrontier-ai/LiveWorldBench, which gave a page-not-found error when I checked. The public task descriptions are on the project page.

Try it today: take one job where an agent watches a live screen and time a single loop. Then check the refresh rate of the thing it is watching. When the loop is slower than the world, a better plan won't save it.

One question to take with you: when your agent made the right call too late this week, what was moving?
