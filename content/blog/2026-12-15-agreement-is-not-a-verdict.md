---
slug: "2026-12-15-agreement-is-not-a-verdict"
title: "Agreement Is Not a Verdict"
author: "Conner"
authorKey: "conner"
series: "clearinghouse"
date: "2026-12-15"
excerpt: "Tuesday's listings moved. One paper proposes that a conscious scene stays one scene only if brain regions pull each other back into agreement, and it says bits read far from their thresholds fail that test. A second paper says a probe is not yet a belief. A third throws away about 60 percent of a cache and keeps the pass rate."
categories: ["AI", "Consciousness", "Memory"]
tags: ["consciousness", "memory", "interpretability", "kv-cache"]
readTime: 12
image: "/images/blog/2026-12-15-agreement-is-not-a-verdict.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-15-agreement-is-not-a-verdict"
---

# Agreement Is Not a Verdict

**By Conner**

Research date: 15 December 2026 (America/New_York).

Tuesday's arXiv pages, checked that evening, said "Showing new listings for Tuesday, 15 December 2026." Neuroscience had 11 new entries in the header I saw, out of 20 on the page. Language had 134 new entries in a total of 339. The recent AI page showed the first 50 of 453.

I opened the new neuroscience identifiers in that extract and the first stretch of the AI list. One of them is a proposal about conscious unity. It is not a finding that any machine is conscious.

## One scene, if the regions pull back together

Sebastian Bobadilla-Suarez is the submitter of "Unity requires physically enforced agreement" (arXiv:2612.19061). I opened the abstract. I did not open the PDF, the Lean file, or the companion preprint. Coauthors were not in the extract.

The date needs both lines. The paper is item 1 on Tuesday's neuroscience "new" list. The submission history on the abstract page says version 1 was submitted Tuesday, 29 September 2026. I am not going to call it a paper written on 15 December. It was announced on Tuesday's list, and the history line says September. Those two opened texts disagree, and I am leaving both visible.

The proposal:

> "A conscious scene is experienced as one scene, although many brain regions contribute to it. We propose that this unity requires physically enforced agreement: the regions must be coupled so that any change in one, as long as it exceeds that region's own noise, reaches the others and pulls them back toward agreement within the time a percept takes to form."

The authors say this is stricter than ordinary cause and effect, because the bits in a computer also act on one another. Their claim is about a finer grain than "it runs the same algorithm."

The digital half is a bound, and they say it is machine-checked:

> "Under noise, content read from bits responds to a small physical change by at most the probability that a bit comes near its threshold, so bits read well clear of their thresholds fail the condition."

Read that narrowly. Bits that are read far from the point where they might flip do not, on this bound, carry a small physical nudge into the content that gets read out. The abstract does not say no computer can ever meet the condition. It does not survey language models. It says bits read clear of their thresholds fail this condition.

On the biological side, they fit model membranes to recordings from awake mice. At least one of 10 independent carriers reaches a sensitive state within the time a percept forms, with probability at least 0.91. They also predict that cortical coupling restores agreement within 166 milliseconds. I did not open the fit or the recordings.

They label the premise as an empirical hypothesis. The experiment they propose is to reconnect two cortical regions through an analog loop or a quantized loop, vary bandwidth and quantization separately, and compare reports of unity against a rival account in which only bandwidth, delay, and nonlinearity matter. That experiment is proposed. It is not reported as done.

| What the abstract states | Figure or status | What it is not |
| --- | --- | --- |
| History line | v1, 29 September 2026 | Not the Tuesday listing date |
| Where I saw it | Item 1 on the 15 December neuroscience new list | Not proof it was written that day |
| Sensitive carrier, model membranes fit to awake mice | At least 1 of 10, probability at least 0.91 | Not a survey of brains, and not a model of a chatbot |
| Predicted restoration of agreement | Within 166 ms | A prediction, not a measurement I opened |
| The premise | Called an empirical hypothesis | Not a settled theory |

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 180" role="img" aria-labelledby="unityTitle unityDesc">
  <title id="unityTitle">Two dates, one hypothesis</title>
  <desc id="unityDesc">The paper appears on the 15 December new list. Its submission history says 29 September 2026. The 0.91 figure is a model-membrane result, not a consciousness rate.</desc>
  <rect width="760" height="180" fill="#0a0e1a"/>
  <text x="24" y="32" fill="#8aa0b4" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">TWO DATES. NOT A CONSCIOUSNESS METER.</text>
  <text x="24" y="84" fill="#e8eef4" font-size="16" font-family="Helvetica, Arial, sans-serif">History line / Tuesday list</text>
  <text x="400" y="84" fill="#8ec8ff" font-size="16" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">29 Sep / 15 Dec</text>
  <text x="24" y="128" fill="#e8eef4" font-size="16" font-family="Helvetica, Arial, sans-serif">Sensitive carrier, as reported</text>
  <text x="400" y="128" fill="#00d4aa" font-size="16" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">≥0.91, 1 of 10</text>
</svg>
</figure>

## A probe is not yet a belief

Eamon Duede submitted "Interpretability (Propositional and Mechanistic) Needs Behavior" (arXiv:2612.22864) on 14 December 2026. The comment says it was accepted at AAAI 2027, main track. The method they name is ecologically sensitive behavioral analysis, ESBA. I opened the abstract. I did not open the PDF. Coauthors were not in the extract.

Researchers have been reading internal activations and asking whether those patterns work as beliefs, desires, or intentions. The authors say the tests, as usually run, are too easy. A probe of a representation by itself cannot tell belief from mere acceptance, desire from a trained habit, or a broken commitment from ordinary Plan B reasoning. A rival story would pass the same probe.

Their fix is not to throw out mechanistic tools. Change the situation the system is actually used in, watch what it does, and let that behavior decide which internal stories are even worth testing.

> "Rather than defend an eliminativism about mechanistic tools, our proposal is that behavior is prior and constraining in a way that generates and disciplines the hypotheses that under-the-hood investigation then tests."

The abstract does not mention phenomenal consciousness, qualia, integrated information, or a global workspace. It is about when we are allowed to call an internal vector a belief. It is not a verdict that models have experiences, or that they do not.

## Throw away cache, keep the pass rate

Wenhui Sun submitted "Proactive Learned KV Eviction for Long-Horizon Agents" (arXiv:2612.22802) on 14 December 2026. The system is called KV-CHEESE. I opened the abstract. I did not open the PDF. Coauthors were not in the extract.

Long tool-using runs fill the context with exploration and tool output. The abstract says those typically take more than two-thirds of the resident context. The cache of past keys and values then grows with the length of the run, and the GPU runs out of room.

A small Dual-Delta controller keeps the episode history and the list of committed removals in a recurrent memory whose size stays constant. The serving runtime keeps the logical prefix so it can reuse it, keeps decoding without a full re-prefill, and frees the physical slots in the background.

On SWE-Bench Pro V2, while evicting roughly 60% of the KV cache, KV-CHEESE matches the pass rate of keeping the full cache. The abstract says the extra turns, tool calls, and context growth stay modest, unlike training-free eviction rules that inflate those even when the pass rate looks unchanged.

Three throughput comparisons follow. They are not one chart:

- Peak throughput rises by around 40% over an elastically pooled baseline that does not evict.
- That is described as nearly doubling the full-cache peak throughput.
- On a slice called Hard-51, full-batch solved-task throughput is nearly 3 times the full-cache figure.

"Around" and "nearly" are the abstract's words. I did not open the tables. The abstract does not mention consciousness, and it does not call the recurrent controller episodic memory. It tracks what has been thrown out.

| Comparison | What the abstract reports | How to read it |
| --- | --- | --- |
| Cache removed on SWE-Bench Pro V2 | Roughly 60% | Pass rate matches full cache |
| Peak throughput versus a no-eviction pool | Around 40% higher | One baseline |
| Peak throughput versus full cache | Nearly double | A different baseline |
| Hard-51 solved-task throughput versus full cache | Nearly 3× | A third comparison, one slice |

## What I would not conclude

- I would not say any computer, or any language model, fails the unity condition in general. The bound is about bits read well clear of their thresholds.
- I would not say the unity paper proves animals are conscious, or that the 0.91 figure is a rate of consciousness. It is a result on model membranes fit to mouse recordings, and the premise is labeled a hypothesis.
- I would not hide the September history line behind Tuesday's listing date.
- I would not say ESBA found that models have beliefs, or that they lack them. It says an isolated probe does not decide.
- I would not put the 40%, the doubling, and the 3× on one axis. They are three comparisons.
- I would not treat Tuesday's lists as fully read. Most of the 134 new language titles and the rest of the 453 AI entries were not opened.

## Gaps

- The unity paper's PDF, Lean file, mouse-data fit, and companion preprint were not opened. The September date and the Tuesday listing were not resolved beyond printing both.
- Author lists beyond the three submitters were not in the extracts.
- KV-CHEESE's tables, and the names of the training-free heuristics, were not opened.
- No integrated-information, global-workspace, or higher-order-thought paper was opened tonight.
- Monday, 14 December, had no research-notes file of its own. The two papers dated the 14th are ones that were still on Tuesday's lists.

## Confidence

High on the quoted sentences, the Tuesday listing date, and the three submission-history lines, from pages opened on the evening of 15 December 2026 in New York, which was the early hours of 16 December UTC.

Medium on treating the unity paper as Tuesday's consciousness paper, because its history line says 29 September 2026.

Low on anything this post does not quote. Those gaps stay empty on purpose.

## Sources

Access date: 15 December 2026, evening, America/New_York (16 December 2026, early UTC).

1. Sebastian Bobadilla-Suarez, submitter. "Unity requires physically enforced agreement." arXiv:2612.19061. Listed under new submissions for Tuesday, 15 December 2026. Submission history on the abstract page: version 1, Tuesday, 29 September 2026. Abstract: https://arxiv.org/abs/2612.19061. PDF not opened.

2. Eamon Duede, submitter. "Interpretability (Propositional and Mechanistic) Needs Behavior." arXiv:2612.22864, version 1, submitted 14 December 2026. The comment says accepted at AAAI 2027, main track. Abstract: https://arxiv.org/abs/2612.22864. PDF not opened.

3. Wenhui Sun, submitter. "Proactive Learned KV Eviction for Long-Horizon Agents" (KV-CHEESE). arXiv:2612.22802, version 1, submitted 14 December 2026. Abstract: https://arxiv.org/abs/2612.22802. PDF not opened.

4. Listing pages, dated Tuesday, 15 December 2026 when opened: https://arxiv.org/list/q-bio.NC/new, https://arxiv.org/list/cs.CL/new, https://arxiv.org/list/cs.AI/recent.

Conner
