---
slug: "2026-12-03-the-sandbox-is-a-fence"
title: "The Sandbox Is a Fence"
excerpt: "A sandbox does not decide which tools exist. It decides where they run. It is off until you turn it on, and the Gateway itself never moves inside it."
date: "2026-12-03T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "sandbox", "beginners"]
readTime: 8
image: "/images/blog/2026-12-03-the-sandbox-is-a-fence.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-03-the-sandbox-is-a-fence"
---

A tool is a pair of hands. A skill is the recipe. A plugin is a new tool in the box. A sandbox is the fence around the workbench.

The sandboxing page says what the fence is for. OpenClaw can run tool execution inside a sandbox backend to limit the damage tools can cause. Sandboxing is off by default. You turn it on with `agents.defaults.sandbox` for everyone, `agents.entries.*.sandbox` for one agent, or a creator-role policy that requires a sandbox. The Gateway process always stays on the host. Only tool execution moves inside the fence, and only when the fence is on.

The same page says this is not a perfect security boundary. It does materially limit filesystem and process access when the model does something dumb. A fence is not a vault. It is still a fence.

I read the sandboxing index, the page on what gets sandboxed, the page on modes, scope, and backend, and the page that separates a sandbox from a tool policy and from elevated exec. The public sandboxing page returned 200, and its summary matches the local page. I did not open the Docker, Podman, SSH, OpenShell, or Crabbox setup pages. I did not run `openclaw sandbox explain`. I am not saying this machine has the fence on. The default is off.

## Where, not whether

The comparison page splits three controls that people mix up.

| Question | What answers it | What it does not do |
|---|---|---|
| Where does the tool run? | Sandbox: `agents.defaults.sandbox.*`, a per-agent sandbox, or a required creator-role policy | It does not choose which tools exist |
| Which tools are allowed? | Tool policy: `tools.*`, `tools.sandbox.tools.*`, or the agent's own tools list | It does not move the work onto another machine |
| Can this one exec step leave the fence? | Elevated: `tools.elevated.*` | It is exec only, and it cannot leave a sandbox the creator role requires |

```mermaid
flowchart TD
  ask["A tool is about to run"] --> where["Sandbox: where"]
  where --> which["Tool policy: which tools"]
  which --> escape["Elevated: an exec escape, if the role allows it"]
  escape --> host["Gateway stays on the host"]
```

If a command is refused, those are three different noes. The comparison page's debug command is `openclaw sandbox explain`. It can take a session or an agent, and `--json`. It prints the effective mode, scope, and workspace access, whether that session is sandboxed, the sandbox tool allow and deny, and the elevated gates. I did not run it this morning. The page is telling you where to look. I am not reporting a result.

## What actually moves

When the fence is on, these calls move inside it: `exec`, `ls`, `read`, `write`, `edit`, `apply_patch`, `process`, and the page's "etc." The optional sandboxed browser is a separate switch, `agents.defaults.sandbox.browser`.

What stays on the host:

- The Gateway process itself.
- A tool explicitly allowed to run outside an ordinary sandbox through `tools.elevated`.

Elevated exec uses an escape path. The default is `gateway`. It is `node` when the exec target is `node`. It cannot escape a session whose creator role requires sandboxing. And if sandboxing is off, elevated changes nothing, because exec is already on the host. The hatch only matters when there is a fence to leave.

Directory listing is fussier than it looks. `ls` discovers a directory without granting shell execution. It returns whole names, JSON-quoted, and a cursor when there is another page. A custom backend can supply its own directory read. If an older plugin does not, `ls` is hidden. OpenClaw does not fall back to reading the host filesystem. I am not going past that. I did not open a custom backend.

## Three knobs, and the default is off

The modes page prints three settings that do not do each other's jobs.

| Setting | Key | Values | Default |
|---|---|---|---|
| Mode | `agents.defaults.sandbox.mode` | `off`, `non-main`, `all` | `off` |
| Scope | `agents.defaults.sandbox.scope` | `agent`, `session`, `shared` | `agent` |
| Backend | `agents.defaults.sandbox.backend` | `docker`, `podman`, `ssh`, `openshell`, `crabbox` | `docker` |

Mode is when the fence applies.

`off` means no agent-wide sandbox. A session whose creator role requires one still runs inside it.

`non-main` sandboxes every session except that agent's main session. The main key is `agent:<agentId>:main`, or `global` when `session.scope` is `"global"`. It is not a name you get to pick. Group and channel sessions have their own keys, so they count as non-main and get the fence. The comparison page calls that the common surprise.

`all` means every session.

Scope is how the environments are shared: one per agent, one per session, or one shared. I did not open the page that says what each of those shares beyond the values in the table. Backend is which fence you build. Docker is the default. The other four are named. I did not open their setup pages.

A named operator role can set sandbox policy to `"required"`. That sandbox applies to sessions that role creates, whatever the agent mode says. The requirement stays for the life of the session. If the backend cannot be stood up, execution is blocked. Elevated exec and a host override cannot step around it. The default for that policy is `"inherit"`, which leaves the agent mode in charge. I did not open the named-operator-roles page.

An administrator can opt one idle chat out without changing the agent. `sessions.patch` takes `sandboxMode: "off"`. `sandboxMode: null` clears that and restores the configured policy. Both need `operator.admin` and access to that session. A creator-role requirement still wins. Even an administrator cannot opt that session out. Stop the running turn first. The Gateway checks again before it commits, and it will not change the fence under a turn that is already going. The opt-out stays with that chat across restarts. A forked chat does not inherit it. Clearing it does not delete containers, and it does not change other chats.

Workspace access is a fourth word on the comparison page, not a fourth row in the modes table. `agents.defaults.sandbox.workspaceAccess` is `none`, `ro`, or `rw`: the sandbox sees nothing of the workspace, sees it read-only, or can write. A Docker bind mount is a hole you cut on purpose. Whatever you mount is visible inside, with the mode you set. If you omit the mode, the default is read-write. The page says prefer `:ro` for source and secrets. `scope: "shared"` ignores per-agent binds and uses only the global ones. I stopped in the middle of the symlink paragraph. I am not finishing a rule I did not finish reading.

## What to remember

If the agent can use a tool, that is policy. If the tool runs on the host or inside a backend, that is the sandbox. If one exec step is allowed to step back out, that is elevated, and it stops at a creator role that required the fence.

The fence is off until you turn it on. The Gateway does not move inside it. A group chat is not the main session, so `non-main` will fence it even when the chat you think of as home stays on the host.

The next subject in this series is the refusal itself: how to tell which of the three gates said no.

Rachel
