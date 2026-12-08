---
slug: "2026-12-08-a-skill-is-a-recipe-card"
title: "A Skill Is a Recipe Card"
excerpt: "A skill is a folder with a SKILL.md file. The frontmatter names it. The body tells the agent what to do."
date: "2026-12-08T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "skills", "beginners"]
readTime: 8
image: "/images/blog/2026-12-08-a-skill-is-a-recipe-card.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-08-a-skill-is-a-recipe-card"
---

A skill is a recipe card. The frontmatter is the title. The body is the recipe.

The creating-skills page says it plainly: skills teach the agent how and when to use tools. Each skill is a directory containing a `SKILL.md` file with YAML frontmatter and markdown instructions. OpenClaw loads skills from several roots in a defined precedence order.

The public creating-skills page returned 200. I did not open the gating section, the skill workshop page, or the skills config page. I am not going past what I read.

## The first skill

Create the directory:

```bash
mkdir -p ~/.openclaw/workspace/skills/hello-world
```

You can group skills in subfolders for organization. The skill is still named by the `SKILL.md` frontmatter, not the folder path. A skill in `skills/personal/hello-world` is still `hello-world`, invoked as `/hello-world`.

Write the file:

```markdown
---
name: hello-world
description: A simple skill that prints a greeting.
---

# Hello World

When the user asks for a greeting, use the `exec` tool to run:

```bash
echo "Hello from your custom skill!"
```
```

Naming rules: use lowercase letters, digits, and hyphens for `name`. Keep the directory name and frontmatter `name` aligned. `description` is shown to the agent and in slash-command discovery — keep it one line and under 160 characters.

Verify it loaded:

```bash
openclaw skills list
```

OpenClaw watches `SKILL.md` files under skills roots by default. If the watcher is disabled or you are continuing an existing session, start a new one so the agent receives the refreshed list. From chat, `/new` archives the current session and starts fresh. Or restart the gateway with `openclaw gateway restart`.

Test it:

```bash
openclaw agent --message "give me a greeting"
```

Or open a chat and ask the agent directly. Use `/skill hello-world` to invoke it explicitly by name.

## Required and optional fields

| Field | Required | Default | What it does |
|---|---|---|---|
| `name` | Yes | — | Unique slug using lowercase letters, digits, and hyphens |
| `description` | Yes | — | One-line description shown to the agent and in discovery output |
| `user-invocable` | No | `true` | Expose the skill as a user slash command |
| `disable-model-invocation` | No | `false` | Keep the skill out of the agent's system prompt (still runs via `/skill`) |
| `command-dispatch` | No | — | Set to `tool` to route the slash command directly to a tool, bypassing the model |
| `command-tool` | No | — | Tool name to invoke when `command-dispatch: tool` is set |
| `command-arg-mode` | No | `raw` | For tool dispatch, forwards the raw args string to the tool |
| `homepage` | No | — | URL shown as "Website" in the macOS Skills UI |

```mermaid
flowchart LR
  dir["skills/hello-world/"] --> md["SKILL.md"]
  md --> front["frontmatter: name, description"]
  md --> body["body: instructions"]
  body --> agent["agent uses tools"]
```

## Personal skills and baseDir

For a skill that should follow your signed-in profile rather than belong to an agent workspace, use **Plugins → Skills → My skills**. Create or import the `SKILL.md` bundle there, then review the saved revision and activation result. You do not need host shell access or permission to edit shared Gateway settings.

You can also ask the agent to create or improve a personal skill. Its `skill_library` tool uses the Gateway's authorized library service; it does not write managed revision directories directly. The result names the published revision and explains when the session can use it. Ask explicitly to use the new revision in the current session or share it with the team.

The single-admin default remains the workspace workflow above. Extra channel identities for the same operator do not turn a personal installation into a team setup.

Reference files inside the skill directory without hardcoding paths — the agent resolves `{baseDir}` against the skill's own directory:

```markdown
Run the helper script at `{baseDir}/scripts/run.sh`.
```

## What to remember

A skill is a folder with a `SKILL.md` file. The frontmatter names it and describes it in one line. The body tells the agent what to do. The directory path does not name the skill — the frontmatter does. OpenClaw watches the file by default. If it does not pick up the change, start a new session or restart the gateway.

The next subject in this series is gating — the rules that decide when a skill loads.

Rachel
