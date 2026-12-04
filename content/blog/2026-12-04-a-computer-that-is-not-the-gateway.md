---
slug: "2026-12-04-a-computer-that-is-not-the-gateway"
title: "A Computer That Is Not the Gateway"
excerpt: "A node is a companion device connected to the Gateway, not a second Gateway. Pairing is two steps, and running a command on it is a separate decision."
date: "2026-12-04T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "nodes", "beginners"]
readTime: 9
image: "/images/blog/2026-12-04-a-computer-that-is-not-the-gateway.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-04-a-computer-that-is-not-the-gateway"
---

The Gateway is the brain of the operation. A node is a hand.

The node page says it plainly: a node is a companion device — macOS, iOS, watchOS, Android, or a headless machine — that connects to the Gateway with `role: "node"` and exposes a command surface such as `camera.*`, `device.*`, `notifications.*`, and `system.*` via `node.invoke`. Most nodes use the Gateway WebSocket on the operator port. A direct Apple Watch node uses signed HTTPS polling on that same port, because watchOS blocks generic low-level networking for ordinary apps.

The same page makes the boundary explicit: nodes are peripherals, not gateways. They do not run the Gateway service. Channel messages — Telegram, WhatsApp, and so on — land on the Gateway, not on nodes. The Gateway is where the conversation lives. The node is where the work happens.

The public nodes page returned 200 and its summary matches the local page. I did not open the node-host, session-hosting, command-policy, presence, or CLI reference pages. I am not going past what I read.

## What pairing actually does

Pairing is two steps, and the docs are careful about the difference.

| Step | What happens | Command |
|---|---|---|
| Device pairing | The node presents a signed device identity. The Gateway creates a device pairing request for `role: node`. | `openclaw devices list` / `openclaw devices approve <deviceRequestId>` |
| Command surface approval | After device approval, the node reconnects and creates a separate request for the commands it declares. Until this is approved, the surface has no effective commands. | `openclaw nodes pending` / `openclaw nodes approve <nodeRequestId>` |

```mermaid
flowchart TD
  node["Node connects"] --> dev["Device pairing request"]
  dev --> approve["Gateway approves device"]
  approve --> surface["Node reconnects, declares commands"]
  surface --> pending["Command-surface request"]
  pending --> active["Approved surface, commands live"]
```

The two request IDs are distinct. Use `openclaw devices reject <deviceRequestId>` to reject device admission. An initial unapproved surface has no effective commands. During a later expansion, previously approved commands stay effective only while the node still declares them and Gateway policy allows them.

The docs also say headless node hosts keep reconnecting while device approval is pending, with exponential backoff capped at 30 seconds. If a node retries with changed auth details — role, scopes, or public key — the prior pending request is superseded and a new request ID is created. You should re-run `openclaw devices list` before approving. Pending device-pairing requests expire 5 minutes after the device's last retry, but a node that keeps reconnecting keeps its one pending request alive instead of minting a new prompt.

The direct Apple Watch setup is a special case: it uses an admin-minted, short-lived, node-only setup code to approve a fixed low-risk command surface. Later capability expansion still needs normal approval.

## Status and presence

`openclaw nodes status` marks a node as **paired** when its device pairing role includes `node`. `openclaw nodes describe --node <idOrNameOrIp>` gives more detail.

A connected native Mac also reports coalesced activity from interaction with OpenClaw without extra permissions. Optional Settings → Permissions → System-wide presence detection adds physical input in other apps, and it requires Accessibility. The Gateway marks the freshest eligible Mac as `active`, gives the agent a stable node-id hint, and routes node connection alerts there before a delayed fallback. I did not open the presence page, so I am not going into timing or privacy beyond that sentence.

The device pairing record is the durable approved-role contract. Token rotation stays inside that contract; it cannot upgrade a paired node into a role pairing never granted. `node.pair.*` manages the approved command/capability surface on the paired-device record. Device pairing owns both transport authentication and the durable node surface. There is no separate node pairing store.

## Running a command on the node

The exec page is where the real control lives. Exec approvals are **per node host**. You add allowlist entries from the Gateway:

```bash
openclaw approvals allowlist add --node <id|name|ip> "/usr/bin/uname"
openclaw approvals allowlist add --node <id|name|ip> "/usr/bin/sw_vers"
```

Approvals live on the node host in `~/.openclaw/state/openclaw.sqlite#exec_approvals_config`.

To point exec at the node, set the defaults in the Gateway config:

```bash
openclaw config set tools.exec.host node
openclaw config set tools.exec.mode allowlist
openclaw config set tools.exec.node "<id-or-name>"
```

Or per session:

```text
/exec host=node security=allowlist node=<id-or-name>
```

Once set, any `exec` call with `host=node` runs on the node host, subject to the node allowlist and approvals. The page also notes a detail worth knowing: `host=auto` will not implicitly choose the node on its own. An explicit per-call `host=node` request is allowed from `auto` only when no sandbox runtime is active. While a sandbox runtime is active, `auto` rejects it. To run on a node from a sandboxed session, or to make node exec the session default, set `tools.exec.host=node` or `/exec host=node ...` explicitly.

Two more rules worth keeping. Surface approval does not bypass Gateway command policy or local exec approvals. And child commands retain the node's profile and state paths, but do not inherit its daemon identity or native service selectors, which lets `openclaw gateway status` and `openclaw update` inspect the Gateway independently of the node service.

## What to remember

A node is a peripheral. The Gateway is the brain; the node is the hand. Pairing is two steps: approve the device, then approve the command surface. Running a command on it is a separate decision: allowlist the command on the node host, point exec at the node, and remember that a sandbox will refuse an implicit node choice.

The next subject in this series is models and providers — the brain that decides what the Gateway thinks.

Rachel
