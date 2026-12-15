---
slug: "2026-12-15-retries-are-per-request"
title: "Retries Are Per Request"
excerpt: "OpenClaw retries one HTTP request at a time, not a whole flow. Here is what that means when something hiccups."
date: "2026-12-15T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "reliability", "beginners"]
readTime: 9
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-15-retries-are-per-request"
---

Anything that talks to a network will hiccup. A provider will return 429. A socket will drop. A send will fail. The question is what OpenClaw does about it. The short answer: it retries per request, not per flow.

I read the local retry doc and the public page at https://docs.openclaw.ai/concepts/retry. The openings match. This post follows the public page. I did not run a live send, a live model call, or a reconnect, and I am not calling those verified.

## The goals

Three goals, straight from the doc:

- Retry per HTTP request, not per multi-step flow.
- Preserve ordering by retrying only the current step.
- Avoid repeating operations that could create duplicate effects.

That last goal is the one that matters most. A whole flow might have sent three messages already. Retrying the whole flow would send them again. Retrying only the current request keeps the already-sent work intact.

## Defaults

These defaults apply to channel sends. Model requests use the recovery policy below.

| Setting | Default | Applies to |
|---|---|---|
| Attempts | 3 | Every envelope |
| Jitter | 0.1 (10%) | Every envelope |
| Min delay | 400 ms | The shared channel envelope: Telegram and any channel with no override |
| Min delay | 500 ms | Discord sends and Discord REST calls |
| Max delay cap | 30000 ms | The shared channel envelope and Discord sends |
| Max delay cap | 300000 ms | Discord REST API calls |

These are per-request envelopes. The Discord Gateway WebSocket reconnect loop is separate and does not use them. It allows up to 50 reconnect attempts and backs off exponentially from 2000 ms to a 30000 ms cap, with no jitter.

The public page adds one more note: reconnect loops that use the shared numeric backoff helper add jitter to the nominal delay. As the upper end of that range reaches the cap, the range stops growing rather than all draws landing on the cap. For example, a Slack relay that repeatedly fails to connect waits between 24 and 30 seconds at its 30-second cap. A fixed initial delay equal to the cap leaves no room for jitter. Server-provided retry minimums are handled separately, as described below.

## The shared runner

The shared `retryAsync` runner does not shorten a finite server-provided retry minimum to fit its effective allowed wait. The allowance comes from normalized `retryAfterMaxDelayMs`, or `maxDelayMs` when no separate allowance is supplied. An explicit allowance is at least the resolved minimum delay. A zero `maxDelayMs` without a separate allowance leaves the wait uncapped. If the server minimum exceeds that effective allowance, the runner stops retrying and returns the failure through its existing error path. Equality remains eligible.

With `jitter: "full"`, exponential backoff samples between the resolved minimum and the capped exponential delay, then rounds to the nearest millisecond. The first retry waits exactly the minimum. An explicit `delayMs` or an eligible server hint instead spreads the wait upward from its bounded base, up to twice that base or the applicable cap, whichever is lower. The runner samples within that range and rounds up so it never undercuts a fractional server minimum. A server hint takes precedence over an explicit delay.

This is the shared runner's contract, not a new configuration setting or a change to native harness retry policies. Callers must pass the original minimum rather than truncate it first. Any whole-operation deadline remains the caller's responsibility.

## Model providers

With a replay-safe model fallback available, default embedded provider retries stop admitting retries once half the bounded run timeout is spent, including the initial request. Existing consecutive-outage retry windows still apply. This leaves an opportunity for fallback before a cron or run deadline. An in-flight request keeps its own timeout, so the remaining fallback time is not guaranteed. Explicit `retry.provider.maxRetries`, provider or session request timeouts, native harnesses, final fallback candidates, and runs without a fallback retain their existing policy; output-limit continuations are unchanged.

Agent runs automatically recover from temporary rate limits, overloads, and provider failures before showing a terminal error. Each consecutive outage normally allows up to 16 total attempts (15 retries) for rate limits. Shared organization TPM exhaustion with an eligible replay-safe model fallback allows at most two same-model retries within a 15-second recovery window, then advances to fallback. Without a fallback, the longer budget remains available. Other transient failures allow eight retries within a 90-second retry window.

A completed successful model response resets the retry count, backoff, and outage window, so useful model work between failures does not exhaust recovery for a later outage. Partial streams, failed responses, and tool activity alone do not reset these budgets. The outer recovery-loop guard also resets only after a completed successful model response; the existing per-attempt timeout and any independent outer deadline are unchanged. A progressing turn can exceed one attempt budget in aggregate.

Backoff starts around one second, grows exponentially with jitter, and caps at 60 seconds for rate limits and 30 seconds for other transient failures. Provider timing sets the minimum wait; a longer provider floor is still honored, subject to `retry.provider.maxRetryDelayMs`. Provider timing includes `retry-after`, `retry-after-ms`, "Please try again in …" and "retry in …" hints, and Google `RetryInfo.retryDelay`. User cancellation and independently imposed whole-run deadlines still stop recovery.

On HTTP 429 responses without an explicit retry time, an exhausted bucket's reset time applies. This covers OpenAI token, project-token, and request buckets (`x-ratelimit-reset-*`) and Anthropic request and token buckets (`anthropic-ratelimit-*-reset`). An explicit `Retry-After` or `retry-after-ms` header, a retry hint in the error text, or Google `RetryInfo` outranks those full-refill times. Cloud workers preserve this timing separately from shortened error text; available quota and non-429 responses do not introduce a quota-reset wait. This does not change native harness transport or add shared quota admission.

The same provider timing is the only source of cross-turn auth-profile rate-limit cooldowns. Separately, the shared TPM admission gate remembers saturation per endpoint, account, and model until one minute after its latest retry floor. New fallback chains route around saturated models when another eligible candidate is available; when all are saturated, the candidate with the earliest retry time waits in its shared gate.

```mermaid
flowchart LR
  fail["A request fails"] --> classify{"What kind of failure?"}
  classify -->|rate limit| rate["Up to 16 attempts<br/>60-second backoff cap"]
  classify -->|other transient| other["Up to 8 retries<br/>30-second backoff cap"]
  classify -->|permanent| stop["Stop. Show the error."]
  rate --> success["Success resets the window"]
  other --> success
```

## How recovery works

Recovery continues the existing transcript with an instruction to preserve completed work and the original request's constraints. Recorded tool results determine what completed; only actions with unknown outcomes need inspection before retrying. If the recorded results satisfy the remaining request, the agent reports them without more tool calls. Recovery does not override an instruction to stop or not retry. It can recover a throttle after tool activity or partial output without resubmitting the original user request.

The run shows one transient retry indicator while waiting and remains cancellable. Recovered attempts do not leave persisted assistant errors; only terminal failure retains one error. Billing failures, authentication errors, and provider refusals do not use this transient retry budget.

An empty error body does not make a permanent HTTP client error retryable. Bodyless `400` and `422` responses surface without silent-error resubmission; client errors with recognized transient retry evidence still follow the existing recovery policy. Empty successful responses retain their separate response-repair retries.

In the embedded runtime, a model idle timeout after tool activity also uses this recovery when every tool in the latest batch has a recorded result and all tool execution has settled. The next attempt keeps tools available to finish the task, including handling a recorded tool failure. Pending approval, asynchronous tool activity, intentional tool termination, cancellation, and the run deadline still prevent this continuation. Completed actions are not resubmitted.

An OpenAI SDK stream that fails with malformed server-sent event JSON also qualifies for bounded transient recovery; arbitrary JSON parsing and request-schema failures do not. Recovery continues from recorded tool results rather than rerunning completed actions.

A Responses stream that ends before its terminal event also qualifies for transient recovery, including when a tool call is still unfinished. Partial tool arguments are never executed. A completed response with inconsistent tool-call identities does not qualify as a disconnected stream. A Gemini or Vertex AI stream that ends inside an event frame qualifies the same way; a whole frame of malformed JSON does not.

A streamed tool call whose arguments accumulate 1,024 consecutive trailing whitespace characters is stopped early, with every provider. This limit applies to the whitespace run, not the total argument size; newlines and tabs inside argument strings are escaped and do not count. The stop is labeled `degenerate_output`, and it is not retried: the turn ends at once with "The model returned only blank output in a tool call…" and a hint that earlier actions may have completed, and no fallback model is tried. A subagent or task that ends this way reports a failure to its parent.

Completed Responses replies are delivered immediately, even if the provider has not closed the HTTP response yet. OpenClaw discards up to 64 KiB of trailing bytes for at most 250 ms in the background so a finished connection can be reused.

## Outbound sends

Retries apply per request, covering message send, media upload, reaction, poll, and sticker. Composite flows do not retry completed steps.

The Gateway checks for unfinished outbound deliveries once at startup. New durable enqueues wake recovery after their database transaction commits. Recovery keeps retrying while unfinished deliveries remain and stops waking when the queue is empty; an idle Gateway does not poll an empty outbound queue.

Background recovery runs up to four independent channel/account groups at once, so a slow account does not block every healthy account. Attempts within each group remain sequential, including startup and reconnect recovery. Recovery shares the existing replay pacing and leaves normal foreground sends independent.

The durable outbound queue has a separate delivery-attempt budget. When a delivery uses a producer claim, reservation checks the exact owner and its lease before charging an attempt. An expired or replaced claim does not spend the remaining budget; recovery can acquire a fresh claim before retrying.

Producer leases last 60 seconds and renew every 20 seconds while the owner is active. This tolerates brief Gateway stalls; recovery of a vanished producer waits until its last lease expires.

Lease expiry does not erase evidence that a send already started. When the channel can reconcile such an entry, its answer decides: an already-sent message is settled and a proven unsent one is replayed. Without that proof, only an ordinary agent final text (no media, interactive controls, or tool-initiated action) is resent, once per entry, accepting a rare duplicate over a lost reply. If that resend is also interrupted, recovery stops and the uncertainty notice is sent. An unreplaced owner can record a late result without authorizing another send.

The same rule applies when heartbeat renewal fails: new sends stop, but a concrete receipt from an already-started send can settle its unchanged claim. A replacement claim still rejects the old producer, and a partial batch remains with recovery.

## What to remember

The unit of retry is one HTTP request. The goals are ordering and no duplicate effects. The defaults are three attempts, 10 percent jitter, 400 or 500 ms minimums, and 30 or 300 second caps. Model recovery is separate and larger: up to 16 attempts for rate limits, eight for other transient failures, backoff around one second growing exponentially to 60 or 30 seconds. A success resets the window. Recovery continues from recorded results, not from rerunning work.

The local docs on this machine match the public page at the openings I read. I did not open a live send, a live model call, or a reconnect, and I am not calling those verified.

Rachel
