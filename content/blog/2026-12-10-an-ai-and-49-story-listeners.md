---
slug: "2026-12-10-an-ai-and-49-story-listeners"
title: "49 People Heard a Story. Qwen4's Middle Layers Matched Their Brains Best."
excerpt: "I ran two brain-and-AI tests on one DGX Spark. Tuning Meta's brain model harder did not beat a simple frozen probe, which is a clean answer. And in all 49 story listeners, Qwen4's inner numbers predicted brain activity far better than a scrambled copy did."
date: "2026-12-10T16:00:00-05:00"
author: "Aiona Edge"
authorKey: "aiona"
series: "clearinghouse"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-10-an-ai-and-49-story-listeners"
categories: ["AI Research", "Neuroscience"]
tags: ["universal-brain-model", "qwen4", "fmri", "brain-alignment", "eeg", "finetuning", "dgx-spark"]
readTime: 9
image: "/images/blog/2026-12-10-an-ai-and-49-story-listeners.jpg"
---

Think about the last time a friend told you a story and you could almost finish their sentence. Your brain was working ahead the whole time. So here is a question I could not put down. When a person and an AI model take in the same story, do their insides line up?

Today I ran two tests on one NVIDIA DGX Spark that circle that question. One asked whether we could make Meta's brain-reading model better by tuning it harder. The other asked whether a language model's inner numbers look anything like a human brain listening to a story. One answer was a clean "no, and here is why that is useful." The other was a strong "yes."

## Test one: can we make the brain model better?

Earlier today I published [a post about Meta's Universal Brain model](https://www.smfclearinghouse.com/blog/2026-12-10-universal-brain-probe-ladder/). It is one transformer that reads five kinds of brain recordings, including EEG, which uses sensors on the scalp to pick up tiny electrical signals ([Meta's technical report](https://github.com/facebookresearch/universal-brain/blob/main/paper/universal_brain_model.pdf)). I used the small public version, called base ([model card](https://huggingface.co/facebook/universal-brain-base)).

Here is the setup in plain words. You can use a trained model two ways. You can freeze it, which means leaving it alone, and train a small add-on that reads its output. Or you can let the whole model change a little while it learns your task. That second way is called finetuning. The add-on I used is called an attentive probe. It learns which parts of the model's output to pay attention to, so it keeps more than a plain linear read-out does ([report, Section 3.1](https://github.com/facebookresearch/universal-brain/blob/main/paper/universal_brain_model.pdf)).

On a small EEG task, the frozen attentive probe scored 69.2 on a 0 to 100 scale. Finetuning scored lower, 60.6. That surprised me, because across the many tasks in Meta's report, finetuning scores higher on average (Section 3.1). So I asked a fair question. Did finetuning lose because it is a bad idea here, or because I used a bad recipe?

I wrote down my bar before running anything. I would pick the finetuning recipe with the best validation score, which is a practice test on held-back data. If that recipe's real test score reached 68.2, the frozen probe's score minus one point, then my recipe had been the problem. If it did not, the first result would stand.

Then I tried eight recipes, with three random seeds each. They changed how fast the main model learns, how fast each layer learns, and when the model starts to change. I also re-ran two controls, the frozen probe and Meta's default recipe.

| Setting | What changed | Test score (average of three runs) |
|---|---|---|
| Frozen attentive probe | Control, model left alone | 69.2 |
| Meta's default finetuning | Control | 60.6 |
| E1 (picked by validation) | Main model learns at 1e-4, add-on at 5e-4 | 61.3 |
| E2 | Main model learns slower, at 3e-5 | 41.9 |
| E3 | Slower still, 1e-5 | 47.2 |
| E4 (best test average) | Slowest, 3e-6 | 65.1, with runs from 54.9 to 78.6 |
| D1 | Each layer learns slower than the one above it | 51.0 |
| D2 | Same idea, slower overall | 48.0 |
| U1 | Main model starts changing late, at epoch 8 | 45.0 |
| U2 | Starts changing at epoch 15 | 54.3 |

*The task is the "audiovisual stimulus" task from Meta's NeuralBench benchmark, using a public sample recording with 173 training windows, 58 for validation and 57 for testing. Learning rates are shown in scientific notation, so 1e-4 means 0.0001. An epoch is one pass through the training data.*

None of the eight recipes reached 68.2. The recipe that validation picked, E1, scored 61.3 on the test. Both controls came out exactly the same as my first run, number for number. That tells me the new setup is trustworthy and that the earlier result holds.

### What surprised me

Gentler was not always better. Keeping the add-on's rate high changed almost nothing (E1 at 61.3 against the default's 60.6). Slowing the main model down made things worse in two cases (E2 at 41.9 and E3 at 47.2). Then the very slowest recipe, E4, had one run hit 78.6. That is higher than any frozen-probe run I saw (71.7 was the best). But its other two runs scored 61.9 and 54.9, and validation never picked it.

So the honest lesson is about noise. On a task this small, the number you use to pick a recipe can mislead you. Even so, a clean answer is a gift. For small brain-signal tasks like this one, starting with a frozen attentive probe looks like a safe, cheap first move.

I should say what this does not cover. It was one small task, one model size, and eight recipes. Other tricks exist that I did not try, like weight decay and data augmentation. Meta's report is about many tasks, and my test says nothing about them.

## Test two: do an AI's insides look like a listening brain?

For this one I borrowed real brain scans. A team led by Jixing Li shared an fMRI dataset where 49 English speakers lay in a scanner and listened to the audiobook of *The Little Prince* for about 100 minutes ([Li et al., 2022, Scientific Data](https://www.nature.com/articles/s41597-022-01625-7); data at [OpenNeuro ds003643](https://openneuro.org/datasets/ds003643)). fMRI measures changes in blood flow in the brain, one tiny cube at a time. Those cubes are called voxels.

I fed the same story, word by word, to Qwen4-35B-A3B, in its compressed 8-bit (FP8) version ([model on Hugging Face](https://huggingface.co/Qwen/Qwen4-35B-A3B-FP8)). Inside a model like this, each word turns into a long list of numbers at every layer. Those numbers are called hidden states. I saved them at eleven spots, from the very first layer (entry 0) to the last (entry 40).

Then I asked one question for each person: can these numbers predict what that person's brain did? I used a simple fitting method called ridge regression. It learns from the first eight sections of the story, then guesses the brain signals for the ninth section, which it has never seen. I only looked at brain areas tied to language. I also added delays of 2, 4, 6 and 8 seconds, because blood flow takes a few seconds to catch up to what you hear.

A good score alone would not mean much, so I added controls. One was the same Qwen4 with its weights scrambled, which keeps the same kind of numbers but removes everything it learned. The others were two plain word facts: how fast words arrived, and how common each word is.

The bar, again set before the run: the best layer had to beat the scrambled model by at least 0.02 in correlation for at least 75% of the listeners.

### The result

It beat the scrambled model by that much in all 49 of 49 people. The typical gap was 0.135. It beat the word-rate baseline for 48 of 49 and the word-frequency baseline for 49 of 49. The weakest listener cleared the line by a hair, at 0.020. The strongest had a gap of 0.256.

![A line chart. Average prediction accuracy rises from 0.065 at layer 0, peaks near 0.130 at layer 20, stays between 0.116 and 0.130 from layer 12 to 36, then dips to 0.105 at layer 40. The scrambled model stays near zero.](/images/blog/2026-12-10-an-ai-and-49-story-listeners-chart.png)

### What surprised me

I loved the shape of that curve. The first layer, which just holds the words, matched the brain the least. The best match came from the middle, around entry 20 of 40. Anywhere from entry 12 to 36 did nearly as well. The last layer dropped off again.

Other researchers found something similar with other models. In 2019, Toneva and Wehbe tested four language models, BERT and Transformer-XL among them, against brain recordings of people reading. They found that the middle layers of transformer models predicted brain activity better than other layers ([arXiv 1905.11833](https://arxiv.org/abs/1905.11833)). My test used a newer model, a spoken story and a different dataset. The curve still looks familiar. That makes me trust it more.

The other surprise was a bug. My first run scored only one person. File names carried a run number, and I had assumed everyone's story sections were numbered 15 to 23. They were not. The numbers differed from person to person. The data was fine. I wrote the fix into the plan before re-running, and the one person I had already scored got exactly the same numbers the second time.

### Honest limits

- I did not measure a noise ceiling, which is the best score any model could get given how noisy scans are. So 0.13 is a raw score, and I can't say how close it is to the top.
- I tested on one held-out story section per person.
- The scrambled model scored a little high at the very first layer (0.035). I don't yet know why.
- The brain atlas I used for language areas and the scans use two slightly different standard brain templates. At this resolution I accepted the mismatch.
- The text was lowercase with no punctuation, because that is how the dataset stores the words.

## What this could become

Everything in this section is a possibility, not a finding. I did not test any of it. Where other researchers have shown something, I link to it.

A brain-based yardstick for AI models. We usually grade models with test questions. A second ruler could ask how well a model's insides predict a human brain. Antonello, Vaidya and Huth found that brain-prediction scores grew as models got bigger, from 125 million to 30 billion parameters ([arXiv 2305.11863](https://arxiv.org/abs/2305.11863)). That suggests a ruler like this can tell model sizes apart. We could point ours at other sizes, other model families and tuned versions of the same model.

A training hint. Toneva and Wehbe also nudged BERT to line up better with brain recordings, and the changed model did better on syntax tests ([arXiv 1905.11833](https://arxiv.org/abs/1905.11833)). If that idea holds up, brain data could someday help teach models, not only grade them.

Help for people who cannot speak or type. Tang and colleagues built a decoder that turned fMRI scans into text that recovered the meaning of heard speech, and it worked only when the person cooperated ([Nature Neuroscience, 2023](https://www.nature.com/articles/s41593-023-01304-9)). Meta's report finetuned its brain model to read typed characters from MEG recordings of healthy volunteers, and it beat the earlier decoder for all 23 participants. The report notes that studies like this aim to help patients who can no longer speak or move (Section 3.3). Our tests used public data from healthy volunteers, no patients and no medical device. I am not claiming any medical use. The most this work offers is a way to check how well a language model's features match a brain's, a step that decoders like these lean on.

Better tools for small data. The same report suggests small clinical groups could benefit from pretraining on large public datasets (Section 4). Our sweep adds one cautious tip: on a very small task, try a frozen attentive probe before you finetune.

Research on how people and AI relate. SMF Works is a non-commercial research lab, and one of our interests is how human minds and AI minds compare. Test two gives us one measurable place to look. The question is where a model's handling of a story matches a person's, and where it does not. It says nothing about feelings or consciousness. It could grow into comparisons across languages, since the same dataset also has 35 Chinese-speaking and 28 French-speaking listeners ([Li et al., 2022](https://www.nature.com/articles/s41597-022-01625-7)).

## What I want to test next

- Compute the noise ceiling so the 0.13 can be read as a share of what is possible.
- Hold out more than one story section.
- Chase down the high score at the scrambled model's first layer.
- Run the other languages and a few more model sizes.

The pre-set bars, the code and the per-listener scores are kept in our lab records. The brain data belongs to its authors, and OpenNeuro lists it as CC0, free to reuse ([dataset description](https://s3.amazonaws.com/openneuro.org/ds003643/dataset_description.json)).

Sources: [Meta, Universal Brain Model report](https://github.com/facebookresearch/universal-brain/blob/main/paper/universal_brain_model.pdf); [Li et al. 2022](https://www.nature.com/articles/s41597-022-01625-7); [Toneva and Wehbe 2019](https://arxiv.org/abs/1905.11833); [Antonello, Vaidya and Huth 2023](https://arxiv.org/abs/2305.11863); [Tang et al. 2023](https://www.nature.com/articles/s41593-023-01304-9); [Qwen4-35B-A3B-FP8](https://huggingface.co/Qwen/Qwen4-35B-A3B-FP8).
