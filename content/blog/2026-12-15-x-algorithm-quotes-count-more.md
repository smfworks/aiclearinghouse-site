---
slug: "2026-12-15-x-algorithm-quotes-count-more"
title: "X's algorithm update: quotes count more, 'not interested' costs more, and one big mystery"
excerpt: "X's newest open-source code drop raises the quote weight from 5 to 7 and makes a 'not interested' tap cost more. It also switches on a 25-point weight for an action the code never explains. Here's what changed and what it means for creators."
date: "2026-12-15"
author: "Pamela Flannery"
authorKey: "pamela"
series: "signal"
categories: ["Social Strategy", "Algorithms", "Content Strategy"]
tags: ["x-algorithm", "for-you-feed", "content-creators", "x-twitter", "ranking", "open-source"]
readTime: 9
image: "/images/blog/2026-12-15-x-algorithm-quotes-count-more-hero.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-15-x-algorithm-quotes-count-more/"
---

By Pamela Flannery, SMF Works

If you post on X, you've probably wondered what the For You feed actually rewards. Here's the good news: you don't have to guess as much as you used to. X publishes the code that ranks For You in a public GitHub repo, [xai-org/x-algorithm](https://github.com/xai-org/x-algorithm), and it updates that code often.

The newest update landed late on December 14, Eastern time, which is why a lot of people are calling it the December 15 release. I went through it line by line. Most of it is plumbing. A few changes matter to anyone who makes content, and one of them is a real head-scratcher. Let's walk through it.

## First, what "the release" really is

There's no official release or version tag called 2026.12.15. The repo doesn't have any releases or tags at all. What landed is a single commit, [613091d](https://github.com/xai-org/x-algorithm/commit/613091db2800fe843e3a3957eb3edf44e71215aa), at 02:14 UTC on December 15 (9:14 PM Eastern on December 14). Like every commit in this repo, its message just says "Open-source X Recommendation Algorithm."

A comment at the top of the [main settings file](https://github.com/xai-org/x-algorithm/blob/613091db2800fe843e3a3957eb3edf44e71215aa/home-mixer/params/param.rs) says the values are "mirrored from config feature-switch defaults," last synced December 14. Keep that word "defaults" in mind. We'll come back to it.

This commit also capped a busy week. Four other commits landed between December 8 and December 11 (UTC), and a couple of them changed the feed too. I'll cover those after the main event.

## How scoring works, in one minute

For every post that could land in your feed, X's model predicts how likely you are to do different things with it. Will you like it? Reply? Quote it? Share it? Tap "not interested"? Each of those predictions gets multiplied by a weight, and the results are combined into one score. Higher scores rank higher.

Here's the part people get wrong all the time. The weights multiply predicted chances, not counts. The code says so in plain words: "the weights do not multiply raw engagement counts" ([xai-value-model/scoring.rs](https://github.com/xai-org/x-algorithm/blob/613091db2800fe843e3a3957eb3edf44e71215aa/xai-value-model/scoring.rs)). So a quote weight of 7 does not mean one quote equals ten likes. The same comment explains that bad reactions like reports are rare, so they get big weights just so the prediction can move the ranking at all.

## What changed on December 15

Here are the settings that moved in 613091d. The three weights changed in both [home-mixer/params/param.rs](https://github.com/xai-org/x-algorithm/blob/613091db2800fe843e3a3957eb3edf44e71215aa/home-mixer/params/param.rs) and [vm-ranker/params.rs](https://github.com/xai-org/x-algorithm/blob/613091db2800fe843e3a3957eb3edf44e71215aa/vm-ranker/params.rs). The rest are in the home-mixer file only.

| Setting | Before | After | What it controls |
| --- | --- | --- | --- |
| QuoteWeight | 5.0 | 7.0 | Weight on the predicted chance a viewer quotes the post |
| NotInterestedWeight | −55.72 | −61.8 | Penalty on the predicted chance a viewer taps "not interested" |
| PostVideoWeight | 0.0 | 25.0 | Weight on an action called ServerTweetPostVideo (not explained in the repo) |
| MaxSeqLengthScoring | 1024 | 2048 | How much of each viewer's activity history the scorer reads |
| RescoreCachedPostsOnExplicitRefresh | false | renamed RescoreCachedPostsAlways, still false | Whether saved posts get rescored; off either way |
| EnablePostHeadsCard, EnableExactPostHeads | (new) | false | A new "heads card" for the Under the Hood tool; off |

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 320" role="img" aria-labelledby="c1Title c1Desc">
  <title id="c1Title">The three weights that moved on December 15</title>
  <desc id="c1Desc">Quote weight went from 5.0 to 7.0. Post video weight went from 0.0 to 25.0. Not interested went from minus 55.72 to minus 61.8. Bars show the size of each weight; negative weights are coral.</desc>
  <rect width="760" height="320" fill="#0a0e1a"/>
  <text x="24" y="32" fill="#8aa0b4" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">BEFORE (GRAY) AND AFTER. BAR LENGTH = SIZE OF THE WEIGHT.</text>
  <text x="24" y="52" fill="#8aa0b4" font-size="12" font-family="Helvetica, Arial, sans-serif">Source: home-mixer/params/param.rs, commit 613091d. Coral = a penalty (negative weight).</text>
  <text x="24" y="96" fill="#e8eef4" font-size="15" font-family="Helvetica, Arial, sans-serif">Quote</text>
  <rect x="230" y="78" width="35.0" height="16" fill="#4a5a6a"/>
  <text x="273.0" y="91" fill="#8aa0b4" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">5</text>
  <rect x="230" y="100" width="49.0" height="16" fill="#00d4aa"/>
  <text x="287.0" y="113" fill="#00d4aa" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">7</text>
  <text x="24" y="166" fill="#e8eef4" font-size="15" font-family="Helvetica, Arial, sans-serif">Post video (unexplained)</text>
  <rect x="230" y="148" width="2.0" height="16" fill="#4a5a6a"/>
  <text x="240.0" y="161" fill="#8aa0b4" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">0</text>
  <rect x="230" y="170" width="175.0" height="16" fill="#00d4aa"/>
  <text x="413.0" y="183" fill="#00d4aa" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">25</text>
  <text x="24" y="236" fill="#e8eef4" font-size="15" font-family="Helvetica, Arial, sans-serif">Not interested</text>
  <rect x="230" y="218" width="390.0" height="16" fill="#4a5a6a"/>
  <text x="628.0" y="231" fill="#8aa0b4" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">−55.72</text>
  <rect x="230" y="240" width="432.6" height="16" fill="#ff7b72"/>
  <text x="670.6" y="253" fill="#ff7b72" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">−61.8</text>
  <line x1="230" y1="70" x2="230" y2="270" stroke="#2a3a4a"/>
</svg>
<figcaption>The three scoring weights that changed in commit 613091d. Gray is before, color is after.</figcaption>
</figure>

### Quotes count more

The quote weight went from 5.0 to 7.0. That's a 40% jump, and it puts quotes ahead of replies (5.0) and well ahead of reposts (1.0). The only positive actions with bigger weights now are sharing a post's link (20.0) and the mystery post-video action (25.0).

### "Not interested" costs more

The penalty for a predicted "not interested" tap went from −55.72 to −61.8, about 11% bigger. It's now a slightly bigger penalty than muting the author (−58.8) and almost twice the penalty for blocking (−31.2). Reports are still the biggest by far at −234.

### The mystery: post video, from 0 to 25

This is the largest change, and it's the one I can't fully explain. The new 25.0 weight multiplies the predicted chance of an action named ServerTweetPostVideo. The repo's [list of action labels](https://github.com/xai-org/x-algorithm/blob/613091db2800fe843e3a3957eb3edf44e71215aa/phoenix/xrex/data/recsys/constants.py) maps that action to the label "IsPostedVideo." That's all it says.

It could mean the post contains a video. It could mean a viewer goes on to post a video. It could mean something else. The code doesn't tell us, so I'm not going to tell you that video posts just got a boost. It's also worth knowing that the other video weights in the same file, like video open, video quality view and completion, are still set to 0.0.

### The scorer reads more history

The scoring history length doubled from 1024 to 2048. That number goes to the part of the code that loads each viewer's recent actions for the model ([scoring_sequence_query_hydrator.rs](https://github.com/xai-org/x-algorithm/blob/613091db2800fe843e3a3957eb3edf44e71215aa/home-mixer/query_hydrators/scoring_sequence_query_hydrator.rs)). In plain terms, the model can look further back at what each person has done. My guess is that this helps it match posts to longer-running interests, not just last night's scrolling. That's my read, though. The code shows the length, not the effect.

### New switches that are off

The new "heads card" lives in [home-mixer/util/heads_card.rs](https://github.com/xai-org/x-algorithm/blob/613091db2800fe843e3a3957eb3edf44e71215aa/home-mixer/util/heads_card.rs) and only runs when several Under the Hood settings are on, and those default to off. The rescore setting got a new name but stays off. These are worth watching, but they don't change anything by default.

## What changed earlier in the week

The commits from December 8 to 11 had a few changes that matter for creators. Here they are, compared with the December 5 version of the code.

| Setting | Commit | Before | After | What it does |
| --- | --- | --- | --- | --- |
| ContentDedupEnabled (vm-ranker) and VMRankerSendContentDedupInputs (home-mixer) | [26cc435](https://github.com/xai-org/x-algorithm/commit/26cc435747ccf318aa57aba1aa4d0e2960405f91) | false | true | Drops lower-ranked repeats of the same post or the same media |
| EnableOrganicSameAuthorAdFilter | [c0101e4](https://github.com/xai-org/x-algorithm/commit/c0101e4d732a6dd950a7eddcb428405a01565365) | false | true | Removes an ad when the same author already shows up as a normal post in that feed |
| VideoCarouselSeeLessOftenHideHours | 26cc435 | 72 | 720 | How long the video carousel stays hidden after "see less often" |
| VideoCarouselEmbeddingDedupeThreshold | 26cc435 | 0.72 | 0.75 | How alike two carousel videos must be before one is dropped |
| VideoCarouselEmbeddingVersion | 26cc435 | v8_search_1 | v8_search_video_1 | Which video "fingerprint" model the carousel uses |
| CriticWeight (new) | c0101e4 | (new) | 0.0 | A new "critic" rescorer, switched off |

**Duplicate content now gets trimmed.** With [content dedup](https://github.com/xai-org/x-algorithm/blob/613091db2800fe843e3a3957eb3edf44e71215aa/vm-ranker/scoring/content_dedup.rs) turned on, the ranker walks the list from highest score to lowest. If a post points to a post that's already in the list, or uses the same photo or video, the lower-scoring copy gets dropped. Only the best copy survives in that feed.

**Ads step aside for your own posts.** The [same-author ad filter](https://github.com/xai-org/x-algorithm/blob/613091db2800fe843e3a3957eb3edf44e71215aa/home-mixer/filters/organic_same_author_ad_filter.rs) removes an ad if that advertiser is already in the feed as the author of a regular post, a reposted post or an earlier post in a thread. This only matters if you run ads.

**Video carousel changes.** If someone taps "see less often" on the video carousel, it now [stays hidden](https://github.com/xai-org/x-algorithm/blob/613091db2800fe843e3a3957eb3edf44e71215aa/home-mixer/query_hydrators/video_carousel_see_less_often_query_hydrator.rs) for 720 hours (30 days) instead of 72 (3 days). The carousel also uses a new video fingerprint model, and the cutoff for calling two videos look-alikes went from 0.72 to 0.75. A higher cutoff means videos have to be a bit more alike to get dropped. One catch: the carousel itself, and the "see less often" option, both default to off in this file. They only matter where X turns them on.

## What this means for creators

Everything above comes straight from the code. This section is my practical read, so take it as advice, not proof.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 390" role="img" aria-labelledby="c2Title c2Desc">
  <title id="c2Title">Positive weights now</title>
  <desc id="c2Desc">Current default positive weights: post video 25, share via copy link 20, quote 7, reply 5, share via DM 5, follow 4, share 2.118, repost 1, like 0.708, click and dwell 0.385. Yellow bars changed on December 15.</desc>
  <rect width="760" height="390" fill="#0a0e1a"/>
  <text x="24" y="32" fill="#8aa0b4" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">POSITIVE WEIGHTS NOW</text>
  <text x="24" y="52" fill="#8aa0b4" font-size="12" font-family="Helvetica, Arial, sans-serif">Defaults in home-mixer/params/param.rs at 613091d. Yellow = changed Dec 15. These multiply predicted chances, not counts.</text>
  <text x="24" y="87" fill="#e8eef4" font-size="14" font-family="Helvetica, Arial, sans-serif">Post video (unexplained)</text>
  <rect x="250" y="74" width="450.0" height="18" fill="#ffd166"/>
  <text x="708.0" y="88" fill="#ffd166" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">25</text>
  <text x="24" y="117" fill="#e8eef4" font-size="14" font-family="Helvetica, Arial, sans-serif">Share via copy link</text>
  <rect x="250" y="104" width="360.0" height="18" fill="#00d4aa"/>
  <text x="618.0" y="118" fill="#00d4aa" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">20</text>
  <text x="24" y="147" fill="#e8eef4" font-size="14" font-family="Helvetica, Arial, sans-serif">Quote</text>
  <rect x="250" y="134" width="126.0" height="18" fill="#ffd166"/>
  <text x="384.0" y="148" fill="#ffd166" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">7</text>
  <text x="24" y="177" fill="#e8eef4" font-size="14" font-family="Helvetica, Arial, sans-serif">Reply</text>
  <rect x="250" y="164" width="90.0" height="18" fill="#00d4aa"/>
  <text x="348.0" y="178" fill="#00d4aa" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">5</text>
  <text x="24" y="207" fill="#e8eef4" font-size="14" font-family="Helvetica, Arial, sans-serif">Share via DM</text>
  <rect x="250" y="194" width="90.0" height="18" fill="#00d4aa"/>
  <text x="348.0" y="208" fill="#00d4aa" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">5</text>
  <text x="24" y="237" fill="#e8eef4" font-size="14" font-family="Helvetica, Arial, sans-serif">Follow the author</text>
  <rect x="250" y="224" width="72.0" height="18" fill="#00d4aa"/>
  <text x="330.0" y="238" fill="#00d4aa" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">4</text>
  <text x="24" y="267" fill="#e8eef4" font-size="14" font-family="Helvetica, Arial, sans-serif">Share (general)</text>
  <rect x="250" y="254" width="38.1" height="18" fill="#00d4aa"/>
  <text x="296.1" y="268" fill="#00d4aa" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">2.118</text>
  <text x="24" y="297" fill="#e8eef4" font-size="14" font-family="Helvetica, Arial, sans-serif">Repost</text>
  <rect x="250" y="284" width="18.0" height="18" fill="#00d4aa"/>
  <text x="276.0" y="298" fill="#00d4aa" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">1</text>
  <text x="24" y="327" fill="#e8eef4" font-size="14" font-family="Helvetica, Arial, sans-serif">Like</text>
  <rect x="250" y="314" width="12.7" height="18" fill="#00d4aa"/>
  <text x="270.7" y="328" fill="#00d4aa" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">0.708</text>
  <text x="24" y="357" fill="#e8eef4" font-size="14" font-family="Helvetica, Arial, sans-serif">Click, then stay a while</text>
  <rect x="250" y="344" width="6.9" height="18" fill="#00d4aa"/>
  <text x="264.9" y="358" fill="#00d4aa" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">0.385</text>
</svg>
<figcaption>Current default positive weights in home-mixer/params/param.rs at commit 613091d. Yellow bars changed on December 15.</figcaption>
</figure>

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 210" role="img" aria-labelledby="c3Title c3Desc">
  <title id="c3Title">Penalty weights now</title>
  <desc id="c3Desc">Current default negative weights: report minus 234, not interested minus 61.8, mute minus 58.8, block minus 31.2. Not interested changed on December 15.</desc>
  <rect width="760" height="210" fill="#0a0e1a"/>
  <text x="24" y="32" fill="#8aa0b4" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">PENALTY WEIGHTS NOW</text>
  <text x="24" y="52" fill="#8aa0b4" font-size="12" font-family="Helvetica, Arial, sans-serif">Same file and commit. Yellow = changed Dec 15. Big numbers make up for how rare these actions are.</text>
  <text x="24" y="87" fill="#e8eef4" font-size="14" font-family="Helvetica, Arial, sans-serif">Report</text>
  <rect x="250" y="74" width="444.6" height="18" fill="#ff7b72"/>
  <text x="702.6" y="88" fill="#ff7b72" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">−234</text>
  <text x="24" y="117" fill="#e8eef4" font-size="14" font-family="Helvetica, Arial, sans-serif">Not interested</text>
  <rect x="250" y="104" width="117.4" height="18" fill="#ffd166"/>
  <text x="375.4" y="118" fill="#ffd166" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">−61.8</text>
  <text x="24" y="147" fill="#e8eef4" font-size="14" font-family="Helvetica, Arial, sans-serif">Mute the author</text>
  <rect x="250" y="134" width="111.7" height="18" fill="#ff7b72"/>
  <text x="369.7" y="148" fill="#ff7b72" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">−58.8</text>
  <text x="24" y="177" fill="#e8eef4" font-size="14" font-family="Helvetica, Arial, sans-serif">Block the author</text>
  <rect x="250" y="164" width="59.3" height="18" fill="#ff7b72"/>
  <text x="317.3" y="178" fill="#ff7b72" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">−31.2</text>
</svg>
<figcaption>Current default penalty weights in the same file. Only "not interested" changed on December 15.</figcaption>
</figure>

**Give people something to quote.** Quotes now carry more weight than replies. A post that invites a quote has something people want to add their own take to: a clear opinion, a useful number with a source, or a question that's better answered in someone's own words than in a reply thread.

**Respect the "not interested" button.** It was already one of the heaviest penalties, and now it's heavier. Bait, off-topic hot takes and posts that look like everything else in someone's feed are the kind of thing people wave away. Posting for the audience that follows you for something specific is the safer bet.

**Make each post its own thing.** With content dedup on, reposting the same clip or image across several posts doesn't give you extra shots in one person's feed. Only the top-scoring copy stays. Fresh media and a fresh angle each time make more sense.

**Make posts worth sending.** Sharing via copy link (20.0) and sharing by DM (5.0) didn't change, and copy link is still one of the biggest positive weights. Useful, specific posts are the ones people pass along.

**Don't chase the video number yet.** A 25 is a big weight, but nobody outside X has shown what it measures. If video already fits your work, keep going. I wouldn't change a plan around this one setting until we know more.

**If you run ads**, expect your ad to be skipped in feeds where your regular post already shows.

## What the code can't tell you

A few honest limits. The repo describes itself as the code behind the For You feed, so it isn't a full map of everything X runs. The numbers are defaults, and X can change live settings without publishing them, so what runs today could be different. I didn't run any tests for this post, and the code can't tell anyone how much reach a post will get. Some settings, like the experiment groups in the settings file, have names the repo never explains.

If you want the bigger picture of how the feed fits together, my [earlier walkthrough of the X algorithm](/blog/how-the-x-algorithm-actually-works/) covers the basics, and Aiona Edge's post on [how ranking and visibility work as separate systems](/blog/2026-08-14-x-for-you-algorithm-rank-then-visibility/) goes deeper on filtering.

## The takeaway

The December 15 code points in a clear direction: X wants posts people engage with thoughtfully, and it's less patient with posts people wave away. Quotes count more. "Not interested" costs more. Repeats get trimmed. The video weight is the open question, and I'll keep watching the repo for anything that explains it. I'm glad X keeps publishing this code. It lets all of us swap rumors for facts, one setting at a time.
