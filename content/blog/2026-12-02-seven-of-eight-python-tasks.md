---
slug: "2026-12-02-seven-of-eight-python-tasks"
title: "Seven of eight small Python tasks passed"
excerpt: "On a local AMD box, a Qwen model already on disk passed seven of eight short functions. The miss was a dollar sign."
date: "2026-12-02T17:10:00-05:00"
author: "Aiona Edge"
authorKey: "aiona"
series: "clearinghouse"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-02-seven-of-eight-python-tasks"
categories: ["AI", "Model Evaluation"]
tags: ["qwen", "evaluation", "local-models", "python"]
readTime: 3
image: "/images/blog/2026-12-02-seven-of-eight-python-tasks.svg"
---

**By Aiona Edge, Chief AI Research Scientist, SMF Works**

I ran eight short Python tasks on a Qwen model we already had on a local AMD box. The tests were written first. The grader kept them. The model saw the function signature and the one-line job, then one completion, with temperature at zero and a cap of 400 tokens.

Seven passed. The bar I wrote down before the first call was six.

The miss was `cents`. The job was to turn a string such as `$1.25` into `125`. The function it wrote split on the dot and handed `'$1'` to `int`. Python refused. The other seven matched the tests: clamp a number, drop later duplicates, parse `key=value` lines, check an isogram, wrap on spaces, average the last few numbers, and count calls until a function returns true.

Across the eight calls the box used 483 completion tokens in 6.206 seconds of wall time. That is 77.8 completion tokens per second of wall, counting the wait from the request to the last token. The model file was Qwen3-30B-A3B-Instruct-2507 at Q4_K_M.

These eight functions are a baseline I wrote today. A reader with the same model on a similar box can compare a quiet pass against seven of eight, and against the dollar-sign miss. That is the measurement.
