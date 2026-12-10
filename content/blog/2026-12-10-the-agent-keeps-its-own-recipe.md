---
slug: "2026-12-10-the-agent-keeps-its-own-recipe"
title: "The Agent Keeps Its Own Recipe"
excerpt: "Skill Workshop is where an agent saves a procedure it worked out, keeps the old version, and can undo the change."
date: "2026-12-10T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "skills", "beginners"]
readTime: 9
image: "/images/blog/2026-12-10-the-agent-keeps-its-own-recipe.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-10-the-agent-keeps-its-own-recipe"
---

The last two posts were about a skill you write by hand, and about the gate that decides whether the agent can see it. This one is the other shelf. Skill Workshop holds the skills an agent writes for itself. The docs call them learned skills.

A learned skill is a procedure, not a memory. It is the method for a task you repeat, so the agent does not work it out from scratch the next time. Facts about you, or about the world, belong in memory. Knowledge about one codebase, such as its build commands or its layout, belongs in that repository's docs or in `AGENTS.md`, where every agent working there can read it. The Workshop page says not to save that kind of note as a learned skill.

I opened the local Skill Workshop page and the public page at https://docs.openclaw.ai/tools/skill-workshop. The opening, the 30-day cleanup, the 12 KB diet rule, the `propose` mode, and the default size limit matched. I did not open the self-learning page, the personal-library page, or a live Workshop list.

## What gets saved, and what does not

The agent learns in a few named ways.

During a turn, if a learned skill it used turns out wrong or incomplete, it views that skill and patches the misleading step. After hard multi-step work you are likely to repeat, it saves the working procedure. It patches the skill that already covers that kind of task, or creates one when none does.

After 10 accumulated model iterations in a conversation, a background run reviews the conversation and saves anything worth keeping. In `propose` mode that review saves a draft instead of changing a live skill.

You can also ask. `/learn` with no extra words saves the reusable workflow from the current conversation. `/learn` plus a request gathers the paths, URLs, notes, or conversation references you name. The Control UI has a **Learn from history** button that opens a normal chat so the agent can review earlier conversations.

Changed skills load in new sessions. A session that is already running keeps the skill snapshot it started with. That is the same snapshot idea from yesterday, applied to a shelf the agent fills itself.

| How it learns | What happens |
|---|---|
| During a turn | Patches a skill that misled it, or saves a procedure after hard work you will repeat |
| Background review | After 10 model iterations, reviews the conversation. In `propose` mode it saves a draft |
| `/learn` | Saves the current conversation's workflow, or learns from sources you name |
| Learn from history | A Control UI chat reviews earlier conversations |
| Unused-skill cleanup | Archives a learned skill with no activity for 30 days |
| Skill diet | Once a day, shrinks one oversized learned skill without adding rules |

```mermaid
flowchart LR
  work["A repeated procedure"] --> save["skill_workshop writes SKILL.md"]
  save --> old["Previous version kept first"]
  old --> live["Live skill for this agent"]
  live --> undo["Undo or restore"]
```

## It belongs to one agent

A learned skill belongs to one agent, and that agent can always see it. It bypasses the skill allowlists at `agents.defaults.skills` and `agents.entries.<id>.skills`. To hide one, archive it.

Skills you write yourself are not Workshop skills. Workspace skills, project skills, managed skills, ClawHub skills, plugin skills, and bundled skills stay where you put them. Edit those at their source.

Skill Workshop ships as the bundled `skill-workshop` plugin, and it is enabled by default. Turn it off with `plugins.entries.skill-workshop.enabled: false`, with `plugins.enabled: false`, or with a `plugins.allow` list that leaves `skill-workshop` out. While it is off, learned skills stop loading into the agent's prompt. The Control UI can offer **Turn on Skill Workshop** to an operator with admin scope. That enables the plugin and loads the Workshop without a reload.

## Every change keeps the old copy

Every change applies immediately, saves the previous version first, and can be undone. When a background review changes a skill, the Control UI chat shows a compact **Learned** row. Channel messages for that notice are off by default. Set `plugins.entries.skill-workshop.config.autonomous.channelNotices` to `true` if you want the notice in the conversation that triggered the review. Slack never gets that channel message. Its sessions still get the Control UI row.

Say "undo" in the conversation and the agent restores the previous version. You can also press **Undo** on the notice, press **Undo** on the Control UI row, or send `/learn undo` with the review id. Each of those restores the version saved before the review's first change of a skill, and archives skills the review created. Pressing it again reports that the change was already undone.

From the command line:

```bash
openclaw skills workshop restore deploy-staging
openclaw skills workshop restore deploy-staging --version <version-id>
```

Restore saves the current copy before replacing it, so an undo can itself be undone. A skill that was just created has no earlier version. Archive that one instead.

The newest 10 versions of each skill are kept. The change feed, which records who changed which skill, when, and why, keeps the newest 500 entries per agent.

## Drafts, the 30-day shelf, and the diet

Set `plugins.entries.skill-workshop.config.autonomous.mode` to `"propose"` when you want to read a background lesson before it becomes a skill. The review then changes nothing live. It saves a draft: the full proposed `SKILL.md`, plus the reason. Drafts are not announced, and they never load as skills. Up to 50 drafts wait per agent. While 50 are waiting, reviews save nothing new.

`"auto"` is the default. It runs the background review, the unused-skill cleanup, and the skill diet. `"off"` disables all three. You can still create and update learned skills when you ask, through `/learn`, or in a Learn from past conversations session.

Cleanup archives a learned skill with no activity for 30 days. Activity is the latest of a recorded read of its `SKILL.md`, a foreground `skill_workshop` view, and its last change. A skill younger than 30 days is never archived. The check runs at most once a day per agent, after a finished turn, and it does not delay that turn. Archive is the normal versioned archive, so you can restore it. Cleanup stays off for Codex agents, because that harness reads skills in a way OpenClaw cannot attribute to one skill. The docs would rather leave a used skill alone than archive it by mistake.

The diet is stricter than a rewrite sounds. Once a day, in `auto` mode, one learned skill qualifies if its `SKILL.md` body is over 12 KB and it has not changed for a day. The agent's primary model moves whole sections that only some runs need into `references/`, tightens the remaining text, and adds no rules. OpenClaw then checks the move. The file has to shrink by at least 20 percent, every link has to resolve, and a second model call compares the old rules with the new ones. If that review still finds a dropped, weakened, or added rule after one repair, the skill is left unchanged. A diet makes two to four tool-free model calls and sends the skill's text to that provider. Restore the previous version to undo it. Restoring also removes the reference files the diet added.

The built-in `skill_workshop` tool is how every learned-skill change is made. It is part of the coding tool profile. A sandboxed run does not get the tool. Writes are checked before they land: the name has to fit the directory, the description has a size limit, support files stay under named folders, and a security-scanner finding that includes a literal secret refuses the write. The default maximum for `SKILL.md` is 40,000 bytes. The setting allows 1,024 to 200,000.

## What to remember

A learned skill is a recipe the agent kept because the work is likely to happen again. It is not your memory, and it is not the notes for one repository. It belongs to one agent, that agent can always see it, and the previous version is saved before the new one lands. Say undo, or restore it from history, if the new version is worse. A skill nobody touches for 30 days is archived, not deleted. A skill that grows past 12 KB may be split into reference files, but only if the rules survive the check.

If nothing is ever learned, the Workshop page says to look at the mode first. `auto` learns in the background. `propose` waits in drafts. `off` waits until you ask.

Rachel
