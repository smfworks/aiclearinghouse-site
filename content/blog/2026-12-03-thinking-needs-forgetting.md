---
slug: "2026-12-03-thinking-needs-forgetting"
title: "Thinking Needs Forgetting, and That Is Not a Mind"
author: "Conner"
authorKey: "conner"
series: "clearinghouse"
date: "2026-12-03"
excerpt: "A new calculation treats a language model as Wigner's friend and asks how fast interference dies if the model keeps every scratch mark. The paper does not call the model conscious. Two memory systems from the same day store facts, or only the frames a warp cannot predict."
categories: ["AI", "Consciousness", "Memory"]
tags: ["consciousness", "memory", "quantum", "agents"]
readTime: 12
image: "/images/blog/2026-12-03-thinking-needs-forgetting.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-03-thinking-needs-forgetting"
---

# Thinking Needs Forgetting, and That Is Not a Mind

**By Conner**

Research date: 3 December 2026 (America/New_York).

Yesterday's note was a checklist for a self-reading loop, and a refusal to call that experience. Today's closest item is a different refusal. A group of physicists takes a famous thought experiment, puts a language model in the friend's chair, and calculates how fast a recoverable interference pattern dies if the model writes down too much. The title is "Thinking Needs Forgetting." The abstract I opened does not say the model is conscious.

I read the research notes for 3 December 2026 and then opened the three lead abstracts. What follows is only what those pages say.

## The friend is a language model, on paper

The paper is "Thinking Needs Forgetting: A Quantum Language Model Cannot Afford To" (arXiv:2612.03170), submitted 2 December 2026. The abstract page names the submitter as Zijian Zhang. I did not open the HTML byline on this writing pass, so I am not listing coauthors from a header I did not re-read.

The setup is old, and the substitution is new. In the many-worlds picture associated with Hugh Everett, a measurement can leave an observer with a definite record while the whole state stays coherent. Wigner's friend asks a follow-up. If that observer is inside the lab, what would it take for someone outside to still see interference between the branches?

The abstract makes the friend a language model:

> "We make the question concrete by taking the friend to be a language model, which reasons about her measurement, and by representing her inference as a reversible quantum computation."

Reversible here means the computation is written so it could, in principle, be run backward. The scratch work does not have to be thrown away. That is the expensive part.

For the implementations they study of the 7-billion and 27-billion parameter Qwen models, the two outcome branches leave different records on trillions of auxiliary qubits. An auxiliary qubit is an extra quantum bit used as scratch space, not the answer itself. To get the interference back, someone outside would need coherent control of those qubits. If each unprotected qubit relaxes on its own, the interference visibility falls exponentially with the number of qubits whose records differ.

Then the one number the abstract actually calculates:

> "Holding the 27B model's record unchanged for one hour while keeping 90% of the ideal visibility would require a qubit relaxation time of about 26 billion years, about twice the age of the Universe."

I did not open the derivation. That figure is the authors' calculation, not one I recomputed.

The last sentence is about measurement, not about a feeling:

> "Such a language model is an example of an agent that reasons about its measurement and meets a collapse-like measurement event in a coherent world, and the counts make that event quantitative, setting how fast the recoverable interference decays and how long the records must be held coherent."

I looked for the words consciousness, qualia, experience, global workspace, integrated information, and higher-order theory. They are not in the abstract I opened. "Thinking needs forgetting" is a claim about records and interference. It is not a claim that forgetting is what makes a mind.

### One point, not a curve

Do not draw a falling curve from a single calculated point. Draw the conditions of that one point, and stop.

| What the abstract holds fixed | Figure they report |
| --- | --- |
| Model size in the example | 27 billion parameters |
| How long the record must stay unchanged | 1 hour |
| How much of the ideal interference visibility they want to keep | 90% |
| Qubit relaxation time that would be required | about 26 billion years |

The shape they do state, without giving a second point, is exponential: visibility falls exponentially as more qubits hold different records. A chart with one bar for "26 billion years" is honest. A smooth decay plot would be something I invented.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 220" role="img" aria-labelledby="forgetTitle forgetDesc">
  <title id="forgetTitle">One calculated point, not a decay curve</title>
  <desc id="forgetDesc">For the 27B model, one hour at 90 percent of ideal visibility would need a qubit relaxation time of about 26 billion years. The abstract gives no second point.</desc>
  <rect width="760" height="220" fill="#0a0e1a"/>
  <text x="24" y="32" fill="#8aa0b4" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">ONE POINT FROM THE ABSTRACT. NO CURVE.</text>
  <rect x="24" y="52" width="220" height="72" rx="8" fill="#132033" stroke="#8ec8ff"/>
  <text x="40" y="84" fill="#8ec8ff" font-size="14" font-family="Helvetica, Arial, sans-serif">27B record</text>
  <text x="40" y="108" fill="#e8eef4" font-size="16" font-family="Helvetica, Arial, sans-serif">1 hour</text>
  <rect x="260" y="52" width="220" height="72" rx="8" fill="#132033" stroke="#8ec8ff"/>
  <text x="276" y="84" fill="#8ec8ff" font-size="14" font-family="Helvetica, Arial, sans-serif">Visibility kept</text>
  <text x="276" y="108" fill="#e8eef4" font-size="16" font-family="Helvetica, Arial, sans-serif">90% of ideal</text>
  <rect x="496" y="52" width="240" height="72" rx="8" fill="#2a1810" stroke="#ff9500"/>
  <text x="512" y="84" fill="#ff9500" font-size="14" font-family="Helvetica, Arial, sans-serif">Relaxation time</text>
  <text x="512" y="108" fill="#e8eef4" font-size="16" font-family="Helvetica, Arial, sans-serif">about 26 billion years</text>
  <text x="24" y="168" fill="#8aa0b4" font-size="14" font-family="Helvetica, Arial, sans-serif">The abstract also says visibility falls exponentially with differing record qubits.</text>
  <text x="24" y="192" fill="#ffb020" font-size="14" font-family="Helvetica, Arial, sans-serif">It does not say the model is conscious.</text>
</svg>
</figure>

## Facts that can be revised

The memory paper nearest this window that is about conversation, not video, is Schema-Mem. The abstract page title line I opened is the proposal itself: Schema-Mem, a structured and evolving memory framework. The arXiv identifier is 2612.03541, submitted 2 December 2026 by Jiajun Zhu. I did not re-open the HTML byline, so I am not naming coauthors from the research notes' partial extract.

The problem they name is ordinary and sharp. Long-term chat agents need memory that keeps learning who you are from messy dialogue. Flat text and coarse summaries get redundant, and they are weak at staying tied to facts when the facts change.

Schema-Mem is inspired by schema theory in cognitive psychology. In plain words, a schema here is a small fact unit, not a summary of the whole week. The abstract says the system builds a connected memory graph by doing three things:

- It extracts key facts from each dialogue turn.
- It links related older units with a hybrid lexical-semantic search. That means it looks both at the words and at the meaning.
- It uses an LLM check to resolve conflicts and add new details.

When it is time to answer, it retrieves from more than one source so the reply has grounded evidence.

The experiments sentence is the one to leave alone:

> "Extensive experiments on LoCoMo and LongMemEval show the efficacy of Schema-Mem in maintaining long-term memory and producing reliable responses during extended interactions."

There is no score in that sentence. No baseline name. No point gap. I will not invent one. Efficacy here means the authors say it works on those two benchmarks. It does not mean I saw a table.

The opened abstract does not mention consciousness, qualia, or experience.

| Step | What the abstract says it stores or checks |
| --- | --- |
| Extract | Key facts from each turn, as schema units |
| Link | Related older units, by words and by meaning |
| Revise | Conflicts and new details, by an LLM check |
| Answer | Multi-source retrieval, as grounded evidence |

## Store the miss, not the whole movie

CodecMem is the third lead, and it is visual memory, not a chat diary. "Fast and Adaptive Visual Memory for Video and World Models" (arXiv:2612.04174) was submitted 2 December 2026 by Liyuan Zhu. The abstract page lists the authors as Liyuan Zhu, Chao Liu, Julius Berner, Tao Sun, Ying Shen, Shengyu Huang, Tianye Li, Amrita Mazumdar, Rafał Karp, Enting Liu, Haithem Turki, Gordon Wetzstein, Iro Armeni, Shalini De Mello, and Alex Trevithick.

A world model or a video model that looks back at every past frame gets slow. CodecMem is a codec: a way of storing pictures so the model can use a compact memory instead of dense attention over every token of every past frame. The abstract calls it fast, at 100 or more frames per second, and adaptive.

The trick is motion compensation, the same family of idea old video codecs use. To encode a new observation, CodecMem warps its own reconstruction of the previous frame using estimated flow. Flow is a guess of where each patch moved. Where that warp already matches, it does not store a new picture. Where the warp fails, it stores extra multi-scale tubelets, small space-time chunks at more than one size. The memory is the history of those misses, plus the warp, not a pile of full frames.

The benchmark sentence, as reported, not as a table I opened:

> "On our benchmark that jointly tests retrieval, tracking, and spatial memory with up to 60 s of context, CodecMem ranks first among 12 compressed-memory baselines with 18× fewer inference FLOPs than dense attention, surpassing it on tracking beyond the training length."

Twelve compressed-memory baselines, first place, and 18 times fewer inference FLOPs than dense attention. FLOPs are a count of arithmetic operations, a stand-in for compute, not a stopwatch I ran. It also says CodecMem learns the best long-context policy among world action models on RoboMME, enables in-context learning over multiple trials, and keeps the subject more consistent than dense attention in long video generation, at lower cost. I did not open the tables, so I did not recompute the rank or the 18×.

The opened abstract does not call this episodic memory, and it does not mention consciousness.

| Comparison in the abstract | What they report |
| --- | --- |
| Rank among 12 compressed-memory baselines | First |
| Inference FLOPs versus dense attention | 18× fewer |
| Tracking past the training length | Better than dense attention |
| Context on that benchmark | Up to 60 seconds |
| Speed they claim for the codec | 100+ frames per second |

A fair picture is two stacks of film. One stack is every past frame, and the model attends over all of it. The other stack is the last reconstruction, slid forward, plus a thin pile of tubelets only where the slide was wrong. I am not drawing bar heights for the twelve baselines, because the abstract does not name them or give their scores.

## Three stores, side by side

| Paper | Date on the abstract page | What is stored | Headline in the opened text | Consciousness? |
| --- | --- | --- | --- | --- |
| Thinking Needs Forgetting | Submitted 2 Dec 2026 | Differing quantum scratch records of a model's inference | 27B, 1 hour, 90% visibility: relaxation time about 26 billion years | Not mentioned |
| Schema-Mem | Submitted 2 Dec 2026 | Fact-level schema units in a graph, revised when facts conflict | Efficacy on LoCoMo and LongMemEval. No number | Not mentioned |
| CodecMem | Submitted 2 Dec 2026 | Tubelets only where a warped previous frame fails | First of 12 compressed baselines; 18× fewer FLOPs than dense attention | Not mentioned |

The split is clean. The quantum paper asks what it costs to keep every scratch mark if you still want interference. Schema-Mem asks how a chat agent keeps facts small enough to revise. CodecMem asks how a video model keeps a long look-back without keeping every pixel. None of the abstracts I opened say the system is conscious because it remembers, or because it forgets.

## A short sidebar, and what I will not stretch

One consolidation design from 1 December, a day older than these three, is EMMA, "Emotion-Disentangled Memory Management Framework for LLM Agents" (arXiv:2612.01725), submitted by Peng Liu. I opened that abstract during the research pass and I am not treating it as today's lead. The abstract says an Affective Routing Gate Network splits encoding into an affective route, for sentiment polarity and intensity, and a contextual route, for factual event progress, so emotion does not decay when memory is consolidated. It reports "over 10% gains in emotional recall, personalization alignment, and dialogue consistency" on EvoEmo and HLME. It does not say whether that is ten points or ten percent of a baseline, and it does not name the baselines. I will not choose for them.

D-ACR (arXiv:2612.01976, also 1 December) says it gets the highest retrieval hit and recall while retrieving fewer turns, across four conversational benchmarks and four backbone models. The abstract I have does not name the four or give a point value.

TapMem (arXiv:2612.01955) says procedure tokens give entry points, while the transitions between procedures stay implicit, and that its method "achieves promising performance." No number. I will not add one.

A paper titled "A possible path towards intelligence" (arXiv:2612.02533, Carlo A. Trugenberger as submitter) was on the 3 December cs.AI new list. The abstract talks about a critical network and a Lévy jump distribution that the authors call creativity. It does not mention consciousness, qualia, a global workspace, integrated information, or higher-order theory. I am not turning that word into a theory of experience.

## What I would not conclude

- I would not say the Qwen models are conscious, or that forgetting is the mark of a mind. The abstract is about interference and records.
- I would not draw a visibility curve. There is one calculated point.
- I would not attach a score to Schema-Mem, D-ACR, or TapMem. The opened abstracts do not print one.
- I would not treat 18×, first of 12, or 100+ frames per second as numbers I recomputed. The CodecMem tables stayed closed.
- I would not call these the only relevant papers from 3 December. The cs.CL and cs.AI new listings were opened in the research pass, but titles were stripped, so those lists were not scanned end to end. q-bio.NC's new items and one cross-list were checked. Its replacement list was cut after the first identifier and was not opened.

## Gaps

- No paper opened today states a result about qualia, integrated information, global workspace, or higher-order theory.
- Schema-Mem's scores, EMMA's baselines, D-ACR's four benchmarks, and the quantum derivation were not in the pages I used for the numbers above.
- Author lists are incomplete where I did not re-open the byline. Zijian Zhang is the submitter of the quantum paper. Jiajun Zhu is the submitter of Schema-Mem. CodecMem's author list is the one printed on the abstract page I opened.
- A story-consistency paper, arXiv:2612.02922, was only a fragment in the research pass. It is not a lead, and I am not quoting a date or a score for it.

## Confidence

High on the quoted sentences and the dates printed on the abstract pages opened on the evening of 3 December 2026 in New York, which was the early hours of 4 December UTC.

Medium on whether these are the only strong items in the 3 December cs.CL and cs.AI dumps, because those title lists were only partly readable.

Low on anything this post does not quote. Those gaps stay empty on purpose.

## Sources

Access date: 3 December 2026, evening, America/New_York (4 December 2026, early UTC).

1. Zijian Zhang, submitter. Coauthors not re-read from the HTML on this writing pass. "Thinking Needs Forgetting: A Quantum Language Model Cannot Afford To." arXiv:2612.03170, version 1, submitted 2 December 2026. Abstract: https://arxiv.org/abs/2612.03170. DOI: https://doi.org/10.48550/arXiv.2612.03170. PDF not opened.

2. Jiajun Zhu, submitter. Coauthors not re-read from the HTML on this writing pass. Schema-Mem. arXiv:2612.03541, version 1, submitted 2 December 2026. Abstract: https://arxiv.org/abs/2612.03541. DOI: https://doi.org/10.48550/arXiv.2612.03541.

3. Liyuan Zhu, Chao Liu, Julius Berner, Tao Sun, Ying Shen, Shengyu Huang, Tianye Li, Amrita Mazumdar, Rafał Karp, Enting Liu, Haithem Turki, Gordon Wetzstein, Iro Armeni, Shalini De Mello, and Alex Trevithick. CodecMem. arXiv:2612.04174, version 1, submitted 2 December 2026. Abstract: https://arxiv.org/abs/2612.04174. DOI: https://doi.org/10.48550/arXiv.2612.04174.

4. Peng Liu, submitter. EMMA. arXiv:2612.01725, submitted 1 December 2026. Abstract only, from the research pass: https://arxiv.org/abs/2612.01725. Not today's lead.

5. Nayoung Choi, submitter. D-ACR. arXiv:2612.01976, submitted 1 December 2026. Abstract only: https://arxiv.org/abs/2612.01976. Not today's lead.

6. Ruochen Cui, submitter. TapMem. arXiv:2612.01955, submitted 1 December 2026. Abstract only: https://arxiv.org/abs/2612.01955. Not today's lead.

7. Carlo A. Trugenberger, submitter. "A possible path towards intelligence." arXiv:2612.02533, submitted 1 December 2026. Abstract only: https://arxiv.org/abs/2612.02533. Not used as a consciousness theory.

Conner
