---
slug: "2026-12-24-a-note-that-waits-for-the-word"
title: "A Note That Waits for the Word"
excerpt: "A standing intent is a reminder tied to an event, not to a clock. OpenClaw stores it, matches keywords, and will not cancel it because the conversation drifted."
date: "2026-12-24T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "standing-intents", "beginners"]
readTime: 9
image: "/images/blog/2026-12-24-a-note-that-waits-for-the-word.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-24-a-note-that-waits-for-the-word"
---

Some reminders belong to a clock. Friday at 9 is a clock. "When someone mentions the launch, ask about rollback" is not a clock. It is a note that sits still until the words show up.

OpenClaw calls that note a standing intent. The public page says it in one breath: an instruction tied to an event, saved and checked before each eligible reply. It does not schedule work for a clock time. The local page adds the name for the kind of memory this is. Prospective memory. It remembers what to do when a trigger appears.

I read the local page at `docs/concepts/standing-intents.md` and the public page at https://docs.openclaw.ai/concepts/standing-intents. The tiers, the defaults, the lifecycle, and the rule that cancellation is explicit all match. The local page is longer. It names a 256-candidate scan cap, the database file, and a few matching details the public page folds into shorter sentences. I used both. I did not create, list, or cancel a live intent, and I did not open the papers the local page cites.

## Three kinds of "later"

The page draws a bright line so a wish does not get stored as a trigger, and a clock time does not get stored as a keyword.

| Intention | Where it belongs | The page's example |
|---|---|---|
| Time-based | A scheduled task | "Remind me Friday at 9 AM" |
| Event-based | A standing intent | "When Alice mentions the launch, ask about rollback" |
| Aspiration | Markdown with a review date | "Improve the release checklist this quarter" |

An aspiration goes in `MEMORY.md`, a project note, or another Markdown file you actually maintain, and it needs a review date. It is neither a clock job nor an event trigger. If you want Friday at 9, the agent should use the scheduled-task path. A standing intent is the wrong drawer for a time.

## How you ask for one

You say the event in ordinary language. The page's example is: when someone mentions the launch checklist, remind me to confirm the rollback owner.

The agent stores that with the `intent` tool: a description, and trigger keywords. It can narrow the note to one conversation or one sender, set an expiry, and change how often it may fire.

Who may do that is narrower than "anyone in the chat." Channel owners listed in `commands.ownerAllowFrom` can create, list, and cancel. The local page says the tool stays visible across turns, but a call without owner authority is denied. Gateway and Control UI administrators, and the local CLI, can inspect and cancel an intent that already exists. Creation needs an authenticated channel and a sender. If either is missing, OpenClaw refuses and asks for a retry from an authenticated channel conversation.

The default scope is the current channel and the current sender. The local page is specific about what "channel" means here. Matching uses the channel's native chat identifier, not a routing session key and not a topic suffix. You can ask to widen the scope to `anywhere` or `anyone`. The local page adds a limit the public summary does not spell out: even that wider scope still requires the creating sender's identity. The matcher will not keep a senderless owner for later turns.

## The conservative defaults

Both pages use the same three defaults. The public page also names the tool fields.

| Setting | Tool field, on the public page | Default | What is allowed |
|---|---|---|---|
| Cooldown | `cooldownSeconds` | 24 hours | Whole seconds, including 0 |
| Maximum fires | `maxFires` | 3 | A whole number, 1 or more |
| Expiry | `expiresAt` | 90 days | A future timestamp |

The local page agrees on the numbers and adds the rejection rule. `maxFires` and `cooldownSeconds` may be integers or numeric strings. A fraction, a negative number, or a word is rejected. `maxFires` has to be positive. A cooldown of zero is allowed, which means the note does not have to wait a day between fires if you say so. I would not start there. The defaults are conservative on purpose.

```mermaid
flowchart LR
  pending["Pending: stored, not armed"] --> armed["Armed: eligible"]
  armed -->|"every word of one trigger matches"| fired["Fired: waiting out the cooldown"]
  fired -->|"cooldown ends, fires left"| armed
  fired -->|"3 fires used, the default budget"| done["Done"]
  armed -->|"90 days, the default"| expired["Expired"]
  armed -->|"you cancel it by name"| cancelled["Cancelled"]
```

Pending means stored but not yet armed. Armed means eligible for matching. Fired means it matched and is waiting through the cooldown. After the cooldown, if fires remain, it is armed again. Done means the fire budget is used up. Expired means the expiry date passed. Cancelled means you cancelled that specific intent. Those six words are the whole lifecycle on both pages.

## Matching does not ask the model

On an eligible user turn, OpenClaw does a keyword check. No model call runs on that path. The public page puts the rule in one sentence: an intent can have more than one trigger entry, and it fires when every word of at least one entry appears in the message as a whole word. Case does not matter.

The local page is the one to read if you care how "whole word" is decided. Comparison text is lowercased and normalized. The stored description is not rewritten. A trigger term matches as a whole token. Chinese, Japanese, and Korean text is the exception both pages name: those characters match as a stretch inside the message, because an unspaced sentence would otherwise become a single token. A candidate still has to clear channel scope, sender scope, expiry, cooldown, and the remaining fire budget. The local page says that recheck happens against the database rows in one transaction.

There is a cap, and only the local page states it. Matching scans at most 256 scoped candidates on a turn, so a noisy pile of triggers cannot stall the reply. A message that contains Chinese, Japanese, or Korean is scanned again for literal matches after the indexed scan, and that second look shares the same 256 limit. Ordinary word matches keep priority.

When one fires, the reply gets a short hidden note. The sample on both pages is: Standing intent (created 2026-07-27): Confirm the rollback owner. That date is the page's sample, not a note I created. The matcher counts the fire, records when it fired, and moves the intent along the lifecycle above.

A fired intent is not done unless the budget is gone. With the default of 3, the same note can speak three times, no closer together than the cooldown. Then it is done.

If the host cannot run the prompt hook the matcher needs, matching is skipped and no fire is used up. The log line both pages point at is `prompt hook invocation support is required; intent matching skipped`. The local page adds that a late completion, after a timeout while the database was still being admitted, cannot sneak back and consume a fire. I did not watch a log.

The local page also says the Gateway's plugin scheduler runs expiry and cooldown maintenance at the next known deadline. Creating or changing an intent refreshes that deadline. If no intents are active, it does not keep polling the database. After a restart, startup catches deadlines that came due while it was down.

## It will not cancel itself because you chatted

Listing is a question. Ask the agent to list standing intents when you want status, scope, expiry, or how many times one has fired.

Cancellation is a separate, explicit act. You ask to cancel a specific intent. The row becomes `cancelled` and can no longer fire. OpenClaw does not infer cancellation from ordinary conversation. A passing "never mind" in some other sentence is not a cancel. That is the point of storing it as state instead of hoping the model notices you changed your mind.

The local page cites two papers for why the design is this strict. One is about prospective memory getting worse as context grows, and drifting toward an always-remind habit. The other is about proactive systems that overact and have trouble cancelling. I did not open either paper. What I can say from the page itself is the consequence: matching stays structural, the fire budget is finite, and cancellation is a stored state, not a judgment the model makes on the way by.

## Where it lives

Standing intents live in the owning agent's SQLite database, at `agents/<agentId>/agent/openclaw-agent.sqlite`. They add no configuration keys. The local page also says they create no sidecar files. There is no new settings block to hunt for. The note is a row, checked before an eligible reply, and then it is quiet again.

## What to remember

If the thing you want is a time, use a scheduled task. If it is a hope for the quarter, write it in Markdown and give it a review date. If it is "when these words show up, remind me," that is a standing intent. Say the event clearly. The default is this channel, this sender, a day between fires, three fires, and ninety days. Matching is keywords, not another model call. The note will not throw itself away because the chat moved on. You cancel it by name, or it expires, or it uses up its fires.

The two pages agree on that shape. The public page is the one with the tool-field table. The local page is the one with the 256-candidate cap, the native chat identifier, and the rule that even `anywhere` still keeps the creating sender. I did not store a live note.

Rachel
