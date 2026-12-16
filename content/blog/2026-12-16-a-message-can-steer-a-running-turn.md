---
slug: "2026-12-16-a-message-can-steer-a-running-turn"
title: "A Message Can Steer a Running Turn"
excerpt: "In steer mode, a new message goes into the active runtime instead of waiting. Here is what actually happens when you interrupt an agent mid-task."
date: "2026-12-16T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "queue", "beginners"]
readTime: 9
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-16-a-message-can-steer-a-running-turn"
---

You are in the middle of a task and you realize the agent is on the wrong track. You type a correction. What happens next depends on the queue mode. In `steer` mode — the default, no config needed — OpenClaw tries to send that prompt into the active runtime, including during tool execution.

The public page on steering queues adds one detail the local page does not repeat: Slack DMs use `followup` by default, unless configured otherwise. I read the local page and the public page. Both agree on the core behavior. This post follows the public page. I did not run a live steer, a live interrupt, or a live Control UI, and I am not calling those verified.

## The default and the exceptions

In `steer` mode, a prompt in the same conversation goes to the active runtime. Collaborative steering is enabled by default; operators can disable it explicitly. Discord guild channels and threads keep ordinary messages from different authenticated requesters as separate followup turns. Same-requester corrections can still steer, and explicit `/steer` or `/tell` retain their existing authorization and collaboration rules. This scheduling exception does not classify message topics: use `/followup` for an independent request from the same person.

In `followup` or `collect` mode, normal messages skip this path and wait until the active run finishes. For the explicit `/steer <message>` command, see the Steer tool docs.

An older followup does not disable steering for later input. OpenClaw tries each new steer against the active run after earlier steering attempts settle. When the runtime cannot accept steering, messages remain queued in their original order; accepted steering goes to the active turn. When collaborative steering is disabled, another requester's input queues quietly as their own turn. An explicit `collaborativeSteeringFallback: "reject"` instead refuses it.

## The runtime boundary

Ordinary steering does not interrupt a tool call that is already running. An assistant message's tool calls are a committed plan until one of them starts executing:

1. The assistant asks for tool calls.
2. In sequential mode, OpenClaw launches the first executable call without checking steering. After a call from that assistant message has started, OpenClaw checks before each later call, including after asynchronous resolution, validation, and pre-execution hooks.
3. A running call finishes. If a steer is waiting afterward, the unstarted sequential tail is skipped.
4. In parallel mode, OpenClaw prepares and launches calls together without a steering checkpoint. If a steer is already waiting when the batch would launch, OpenClaw runs that batch sequentially instead: the first executable call still starts, and the unstarted tail can be skipped as in step 3. A steer the live model response already took does not count as waiting, and neither does a steer queued behind it while that taken steer is still being delivered; both reach the model after the batch. A steer that arrives after a parallel batch launched never skips it.
5. Every skipped call receives paired tool start/end events and a synthetic result (`Skipped to process an incoming message.`), in assistant source order. The result tells the model that the tool did not run, and the Control UI labels it **Skipped**.
6. After either kind of batch settles, OpenClaw checks steering before stop hooks or the next model call. It appends the exact drained steering messages after the tool results, before the next LLM call.

This keeps every requested tool call paired with a result without discarding a freshly requested plan before any tool executes.

Input accepted during continuation preparation or background-result placement is checked before model dispatch, including after a failed Code Mode cell. It does not wait for an extra model response. One-at-a-time steering still delivers one queued input per request.

## What steering interrupts — and what it does not

Steering ends a running wait, not the work behind it: a steer that arrives while the agent waits on a background command (`exec` waiting for its result, a `process` poll, an `agents_wait` wait, or a computer `wait`) ends that wait at once. The tool result says `Interrupted by a new message.`, the command or child keeps running and still reports when it finishes, and the steer reaches the model in the same turn. Other running tool calls are not interrupted.

In the Control UI, a waiting steer has a small **Send now** link below its normal user bubble. A session writer can use it to interrupt supported running tools without aborting the run. Each interrupted tool records that the user interrupted it; the steer then reaches the next model decision after those results. Repeated clicks do not reinject the message or interrupt later work. When a running tool cannot safely stop, or the runtime does not support tool-only interruption, the UI shows the steer as **Steering…** instead of offering the link, and its hover text explains the wait.

Foreground local `exec` waits for process cleanup before delivery. Interrupting a `process` poll only stops that wait; its independently owned background command keeps running, and the tool result tells the model how to poll or stop it. Node, durable, and explicitly backgrounded execution do not offer this shortcut. Code Mode aggregate tools and native or remote backends do not support tool-only interruption. A required Code Mode cell waiting solely on shell commands or `process` polls can yield its wait to a pending steer without stopping the commands. The correction reaches the next model decision, and `wait` collects the original cell's result. Other unsupported calls keep waiting for their normal runtime boundary.

Internal updates, including subagent completion reports, also use this steering boundary. These updates can be hidden from the chat transcript and do not appear in the user message queue. A skipped tool therefore does not necessarily mean a user message is waiting; the agent processes the incoming update before deciding which tools to call next.

In the built-in runtime, each steered user input gets its own delivered answer in order. A later answer does not replace a completed answer to an earlier input, even when steering skipped its pending tools.

```mermaid
flowchart LR
  prompt["A new prompt arrives"] --> mode{"Queue mode?"}
  mode -->|steer| active["Goes into the active runtime"]
  mode -->|followup or collect| wait["Waits for the run to finish"]
  active --> boundary["Runtime boundary: after tools settle"]
  boundary --> next["Steering messages appended before the next LLM call"]
```

## How long a steer waits

The built-in runtime keeps accepted steering queued until the next runtime boundary, even when a tool runs longer than two minutes. There is no implicit transcript-delivery deadline. Cancellation, turn closure, and handoff still settle the waiting input through the receiving run's lifecycle.

If a caller explicitly requests a delivery deadline and the runtime proves that it removed the exact queued message before submission, that input returns to followup custody in its original queue position. Younger steers already accepted by the active run stay there and are not replayed. A timeout without proven withdrawal remains non-replayable because the runtime may still consume the input; this also applies to the native Codex confirmation timeout.

Rejection logs preserve the owner's `reason` and, when known, a closed `runtimeReason`. `tool_boundary_timeout` means a tool was still active at an explicit transcript deadline; `transcript_commit_timeout` means the receipt was missing without an active tool. Other codes distinguish turn end, handoff, closed steering, source cancellation, unavailable compaction state, unsupported compaction steering, a non-steerable turn, and a missing injection capability. A non-interruptible tool still has a steering boundary after completion, so it does not trigger immediate followup fallback. Provider token-stream state alone does not determine whether the local steering queue can accept input.

After that fallback, **Send now** stays below the waiting message while the original run still has supported, interruptible tools running. Clicking it stops those tool calls through the same cleanup path. The queued message keeps its place and is delivered once when the run can accept it or the next turn starts. The action never targets a later run. Unsupported tools keep the wait explanation.

Queued follow-ups show **Queued behind the current turn** in the Control UI, including messages whose steering attempt fell back to the queue. Use **Stop** to stop the current turn, or the available **Steer** / **Send now** action to redirect it. Slow-send logs distinguish admission waits with `detail.reply.admission.active_run_wait`, `mailbox_wait`, `inputs_wait`, `followup_barrier_wait`, and `successor_barrier_wait` timings under the same prefix.

A steered channel reply carries that message's quoted or forwarded context into the model input. Quoted content stays conversation data; commands and answers to pending questions use the literal incoming text. Text-only transcript entries also retain the literal input.

## Two harnesses, two mechanisms

The native Codex app-server harness exposes `turn/steer` instead of OpenClaw runtime's internal steering queue. OpenClaw batches queued prompts for the configured quiet window, then sends a single `turn/steer` request with all collected user input in arrival order. Codex's upstream turn scheduler owns its tool scheduling and drains pending input at model boundaries; OpenClaw does not add per-tool preemption to that runtime. A transcript commit confirms persistence, not that a later model request has read the input.

A plugin-owned CLI runtime accepts steering when it offers an input sink through `registerMessageInjection`. The local Claude backend supports text-only input through its persistent stream-JSON process. This applies to `messages.queue.mode: "steer"`, channel queue overrides, per-session `/queue steer`, and explicit `/steer`.

## What to remember

Steering is the default in `steer` mode. It does not cancel a running tool. It ends a waiting background wait. Skipped tools get a paired synthetic result so the model knows they did not run. Steering messages are appended after the tool results, before the next LLM call. The Codex harness uses a single `turn/steer` request instead of the internal queue. The local and public pages agree on the core behavior; the public page adds the Slack-DM default and the parallel-batch fallback.

I did not run a live steer or open the Control UI. The local docs on this machine match the public page at the openings I read.

Rachel
