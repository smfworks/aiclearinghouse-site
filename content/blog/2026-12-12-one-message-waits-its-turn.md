---
slug: "2026-12-12-one-message-waits-its-turn"
title: "One Message Waits Its Turn"
excerpt: "A turn is one serialized run for one session. OpenClaw accepts the message, builds the prompt, calls the model, runs tools, and then writes the reply."
date: "2026-12-12T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "sessions", "beginners"]
readTime: 9
image: "/images/blog/2026-12-12-one-message-waits-its-turn.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-12-one-message-waits-its-turn"
---

A chat can feel like a room that stays open. The agent loop is stricter than that. The docs call it the serialized, per-session run that turns one message into actions and a reply: intake, context assembly, model inference, tool execution, streaming, and persistence.

One session does not run two of those at once. The session controller lines turns up by the physical session before it even asks for a share of the Gateway's wider capacity. A second message waits. It does not walk through the same door at the same time.

I opened the local page at `docs/concepts/agent-loop.md` and the public page at https://docs.openclaw.ai/concepts/agent-loop. The character cap, the 30-second wait, the 48-hour attempt budget, the idle windows, the 15-second retry grace, and the 10-second cleanup budget matched. I did not open the queue page, the compaction page, or a live run.

## What "accepted" means

The Gateway can take a turn from an `agent` or `agent.wait` call, or from the command line with `openclaw agent`. The first answer is small. The `agent` call checks the parameters, finds the session, saves session metadata, and returns a `runId` and an `acceptedAt` time right away. Accepted is not finished. The work is still ahead.

Then the turn resolves the model and the thinking, verbose, and trace defaults. It loads the skills snapshot. It builds the session, subscribes to runtime events, and streams the assistant text and the tool updates. When that attempt's clock runs out, OpenClaw aborts that attempt. A configured fallback gets a fresh budget. Progress during the attempt does not reset the clock.

`agent.wait` is the person standing at the counter asking "is it done?" The default wait is 30 seconds, and `timeoutMs` can change that wait. A timeout here does not stop the run. The response then contains only the `runId` and `status: "timeout"`. Wait on the same id again if you want the ending. A wait cut short because the Gateway is shutting down adds `timeoutPhase: "gateway_draining"`. A turn that is still known to be queued reports `status: "pending"`, `timeoutPhase: "queue"`, and `providerStarted: false`.

| Clock | Default | What expiry means |
|---|---|---|
| `agent.wait` | 30 seconds | The wait gave up. The run keeps going |
| Agent runtime, `agents.defaults.timeoutSeconds` | 172,800 seconds, which is 48 hours | That model attempt stops. A fallback gets a new budget. `0` means no execution timer |
| Model idle, cloud | 120 seconds | No response chunks and no recognized keepalive. The model request is aborted |
| Model idle, self-hosted | 300 seconds | The same idle rule, with a longer window |
| Retryable chat error | 15-second grace | Time for a fallback or a restart of the same run |
| Transport cleanup | 10 seconds | Best-effort cleanup after a connection recovers. A timeout does not prove the resources closed |

```mermaid
flowchart LR
  msg["One message"] --> accept["Accepted, with a runId"]
  accept --> line["This session's line"]
  line --> prompt["Prompt and skills"]
  prompt --> model["One model attempt"]
  model --> tools["Tools, if the model asks"]
  tools --> reply["Reply, or NO_REPLY"]
```

## The line, and the prompt

Messaging channels pick a queue mode over the same ordered inputs: steer, followup, collect, or interrupt. Direct native producers use that selector too. Nested compaction borrows the turn that was already admitted. It does not stand behind itself.

Before streaming starts, the admitted run records a durable writer claim. Every later append or rewrite has to present that claim, and the commit checks that it still matches. A run that has been replaced cannot write a stale transcript. The SQLite writer queue orders changes for that agent. A lock on the Gateway state directory keeps another Gateway, or `openclaw agent --local`, from owning the same state directory at the same time.

The workspace is resolved and created. A sandboxed run may be pointed at a sandbox workspace instead. Skills are loaded, or reused from the snapshot, and injected into the environment and the prompt. Bootstrap files are resolved and injected too. Direct edits to `settings.json` show up in a new or reset session. Authentication and the model runtime stay outside that settings cache.

The system prompt is built from OpenClaw's base prompt, the skills prompt, the bootstrap context, and any per-run overrides. The Codex runtime accepts at most 1,048,576 characters of text per turn. If the current request is larger, the model sees the start and the end, which keep the instruction and any untrusted-content markers, and a marker stands in for the middle. When the run may read files on the same host, the complete request is saved as an attachment named `current-request.txt`, and the model is told where to read it. In a sandbox, a remote workspace, or a run without the `read` tool, only the middle is cut. The transcript still keeps the complete original. The Gateway logs `current input oversize` with the character count, the budget, and whether the action was `attached` or `cut`. The page warns that smaller models can be unreliable at finding a fact that lives only in that attachment.

## Tools, hooks, and a quiet reply

Tool arguments are checked against the tool's schema before they run. A string id such as `"00123"` stays a string even if a neighboring number field has to be converted. The docs are explicit that recognition of a tool call printed as text does not authorize running it as text. The model has to send it again through the native tool interface. A repeated text call becomes a visible failure instead of a silent success.

A confirmed final send, reply, thread reply, or poll to the current source conversation ends the run loop. An added reaction with explicit `final: true` on the current source message ends it too. Progress marked `final: false`, reactions elsewhere, removals, and unconfirmed actions do not. If a steered input arrives while an earlier input is still running tools, the run continues after the steered answer until the earlier input also gets its final reply.

A whole final reply that trims to uppercase `NO_REPLY` is the quiet ending. Terminal producers record that fact and remove the silent model text before delivery. Consumers do not parse the text a second time. A fallback tool-error warning appears only when the run ends on a tool failure and would otherwise leave you with no reply. A reply you already received, including one a messaging tool already delivered, prevents that warning. The guard is not a setting you can turn off.

Hooks are observers and gates along the way, not a second loop. Internal hooks are `HOOK.md` scripts for command and lifecycle events such as `command:new`. Plugin hooks are typed handlers inside the loop, such as `before_tool_call`. An HTTP webhook is a third thing: an outside request that starts work, not a subscription to loop events. On `before_tool_call`, `{ block: true }` stops lower-priority handlers. `{ block: false }` does not undo a block that already happened.

## A timeout is a failed turn

A terminal timeout is a failed turn, not a successful completion. Earlier tool errors do not replace the timeout explanation, and they do not restart a turn that has already finished on a timeout. The error says the outcome is unknown. Inspect the current state before you repeat the operation. Continuing is a new input. It is not an automatic replay of the tool that timed out.

Approval waits pause the unused attempt budget. When the approvals resolve, that same budget resumes. A question from `ask_user` does not pause the attempt's execution budget. User cancellation stops the entire run, including fallback. Cancellation revokes the run's tool and approval authority immediately.

With diagnostics enabled, a built-in two-minute threshold classifies a long `processing` session that has shown no reply, tool, status, block, or ACP progress. The controller watchdog runs even when diagnostics are off. Its stall threshold is at least 5 minutes and three times the warning threshold. It requests Stop on that exact operation. Diagnostics do not reset the lane or force the owner idle.

The early exits the page names are an agent timeout, a cancel signal, a Gateway disconnect or RPC timeout, and an `agent.wait` timeout. Only the last of those leaves the agent running.

## What to remember

One message, one session, one line. Accepted means the Gateway has a `runId`, not that the reply is ready. Waiting 30 seconds and giving up does not stop the work. The long clock is per model attempt, 48 hours unless you set it to `0`, and a fallback starts that clock over. A huge request can be cut in the middle, or saved beside the turn for the model to read, while the transcript keeps the original. A finished reply is a reply. A whole `NO_REPLY` is a choice to stay quiet. A timeout is a failed turn, and the safe next step is to look at what actually landed before you ask again.

Rachel
