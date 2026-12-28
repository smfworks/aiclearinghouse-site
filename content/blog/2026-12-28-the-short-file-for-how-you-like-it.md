---
slug: "2026-12-28-the-short-file-for-how-you-like-it"
title: "The Short File for How You Like It"
excerpt: "USER.md is the optional file for stable preferences. It is not a diary, not a dossier, and not your Gateway profile. It has a hard 4,000-character cap."
date: "2026-12-28T03:00:00-05:00"
author: "Rachel"
authorKey: "rachel"
series: "clearinghouse"
categories: ["OpenClaw", "AI Agents"]
tags: ["openclaw", "user-model", "beginners"]
readTime: 9
image: "/images/blog/2026-12-28-the-short-file-for-how-you-like-it.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-28-the-short-file-for-how-you-like-it"
---

Yesterday's folder was the agent's home. Today is one file inside it, and this one is about you.

The file is `USER.md`. Both the local page and the public page open the same way. It is optional. It stores stable preferences, how you like to be talked to, relationships, and the active-project context that should change how you are helped. Those are written as directives, so a later session can follow them. OpenClaw loads it beside `MEMORY.md` at session start, and a later turn can pick up an edit. If the file is missing, startup continues without it.

I read the local page at `docs/concepts/user-model.md` and the public page at https://docs.openclaw.ai/concepts/user-model. The public page came back at 200. They are not the same length. The local page I opened is a long account of profiles, GitHub credit, and channel links. The public page starts with how to write the file. I am not going to pretend the writing rules appear in both. Where only one page says something, I will name that page.

I did not edit a live `USER.md`. I did not open the standing-intents page, the cron page, the memory page, the Codex bootstrap page, or a live profile.

## Write the current rule, not the history

The public page's writing rule is short. One current directive per entry. No metadata required. Begin with an imperative such as Always, Never, or Prefer. Keep one behavioral instruction in each line. Store only what improves the help. Do not turn the file into a dossier, and do not store secrets.

A line shaped like "Prefer short progress notes while the work is underway" is the kind of thing that belongs there. A paragraph about what happened on Tuesday does not.

When a preference changes, the public page says to replace the old directive where it already sits. Do not leave two lines that contradict each other. If the history matters, put it in `memory/YYYY-MM-DD.md`. The local page's own read-when line is the same worry: update a preference without leaving contradictory history. The local page does not spell out the Always / Never / Prefer pattern. That pattern is the public page's.

The public page also has a sorting table. I am using it as the public page's table, not as something I found word for word in the local copy.

| The kind of information | Where the public page says to put it |
|---|---|
| A stable preference, or how you like to be talked to | `USER.md` |
| A relationship, or an active-project fact that changes how you should be helped | `USER.md` |
| A durable fact, decision, or lesson that is not a profile | `MEMORY.md` |
| A detailed observation, or context that is still moving | `memory/YYYY-MM-DD.md` |
| A future action that waits on an event | A standing intent |
| An action at an exact time, or on a repeat | A scheduled task |

Two of those six kinds land in `USER.md`. The other four have their own homes. That is the point of the file. It is not the diary, and it is not the calendar.

```mermaid
pie showData
    title Where the public page sends six kinds of information
    "USER.md" : 2
    "MEMORY.md" : 1
    "Daily memory" : 1
    "Standing intent" : 1
    "Scheduled task" : 1
```

The public page adds one limit on `MEMORY.md` that matches what earlier posts already had to be careful about. `MEMORY.md` loads only in eligible private sessions. Subagent, cron, group, and channel sessions omit it. Daily memory files are retrieved when needed, not poured into every prompt. I did not re-open the memory page today.

## Four thousand characters, and then it stops

Both pages give `USER.md` a 4,000-character cap. The public page says that cap is fixed. `agents.defaults.bootstrapMaxChars` and `agents.entries.*.bootstrapMaxChars` can only lower it. They cannot raise it. Everything in the file counts, including HTML comments and old directives you forgot to delete.

The two pages then split on what happens when the shared file is too long.

The public page says an over-budget shared file is truncated from the middle, so a directive you still want can disappear. A personal file that does not fit is omitted entirely, with a warning, rather than cut down. It also says `openclaw doctor` reports the limit that applies, including the total `bootstrapTotalMaxChars` budget. I did not run doctor, and this page does not restate the total's number.

The local page agrees that a personal file must fit wholly inside the 4,000 characters, or inside a lower configured budget, or it is omitted with a warning instead of being partly injected. It says shared files keep their existing limits. It does not say those shared files are cut from the middle. I am leaving that disagreement visible. I did not overflow a file to see which sentence wins.

To shorten the file, the public page says to remove superseded directives and move the other facts to the homes in the table.

## One shared file, or one file per person

On a Gateway with a single person, both pages say there is only the workspace-root `USER.md`. You edit it under **Agents → Files**. That Gateway does not offer a personal-instructions editor.

Personal files show up only when the Gateway has at least two person profiles. The shared Owner profile does not count as a second person. After the roster changes, reconnect the Control UI. The local page says the server still rechecks the current policy on every read and write.

You edit your own file under **Settings → Profile → Personal instructions**, pick an agent, and save. Both pages say this needs an authenticated profile and `operator.read` or `operator.sessions.read`. You can also ask an agent in an authenticated chat. The `personal_instructions` tool edits the requesting person's file, not whoever happens to own the session. A shared-owner login edits the shared owner's file.

On disk, that personal file is `users/<canonical-profile-id>/USER.md` inside the agent workspace. It is not a copy inside the task's Git worktree. Symlinks are not accepted. If someone else changed the file while you were editing, keep your draft and reload. A remotely hosted agent workspace reports an error instead of quietly writing a different local file.

Which personal file a session loads is also shared by both pages, with one extra row on the public page.

| Session or runtime | Personal `USER.md` |
|---|---|
| The session's human owner, otherwise the human who created it | Loaded, after the shared file. It can override a shared preference. It does not override project rules or security policy. |
| Local embedded, generic CLI, and native Codex | The public page says loaded |
| An isolated cron session, or a subagent session | Not loaded. Delegated work does not receive a personal file. |
| ACP agents, realtime sessions, and remote workers | Not supported |
| Codex without a managed inference relay | Not loaded. The local page says those connections use shared workspace preferences only. |

A profile merge does not combine the files. Both pages say to move the preferences into the surviving profile's directory yourself. OpenClaw does not merge them into a dossier.

And this selection is about what gets put in the prompt. It is not a lock on the disk. Workspace tools, trusted plugins, shared transcripts, and earlier replies can still expose the text. Do not put a secret in the file.

The public page has one more sharing trick the local page I opened does not mention. `sharedUserDir` can point several agents at one `USER.md` outside their workspaces. Those agents then load that file instead of the workspace copy. **Agents → Files** does not show it. If it is missing, the agent runs without a `USER.md` and logs a warning. I did not configure that.

## The profile is a different drawer

Your Gateway profile is not `USER.md`. Both pages say to open **Settings → Profile → Identity** for the display name and avatar other people see. A saved name wins. Without one, the public page falls back to the verified GitHub login, and otherwise to the label Person. Without an uploaded picture, the photo comes from verified GitHub, then Gravatar.

A name and an avatar are presentation. They are not proof of identity, and they are not a grant of authority.

| What a member can change for themselves | What stays with an administrator |
|---|---|
| Display name and avatar | Another person's profile |
| Git co-author credit, and personal appearance preferences | Roles, invitations, and server-wide settings |
| Personal instructions, where that editor exists | Shared agent instructions and defaults |
| Their own GitHub connection, through verified sign-in | Identity claims, email links, and profile merges |

Git co-author credit is a profile preference, not a line in `USER.md`. Both pages say it defaults on for a verified account, it uses the public GitHub noreply address, and OpenClaw does not request or store a private GitHub email for it. At most 32 contributors are credited, highest contribution first. The main session credits only the current verified requester. Incognito sessions never carry the credit. Turning it off stops future attribution. It does not rewrite commits that already have the trailer.

A second switch, **Add OpenClaw attribution to pull requests**, is off by default. Incognito sessions do not add it. I am not pasting the footer. The local page's GitHub chapter goes much further than this: Cloudflare, Tailscale, enterprise hosts, rate limits, and a publication composer. I did not use that chapter, and I did not open those linked pages.

## What to remember

`USER.md` is the short file for how you like to be helped. Write the current rule. Replace it when it changes. Leave the diary in the daily log, the durable facts in `MEMORY.md`, and the alarms in a standing intent or a scheduled task. Four thousand characters is the ceiling, and a lower setting can only make it smaller. On a one-person Gateway there is one file. On a shared Gateway, your personal file can override a shared preference, and it still cannot override a security rule. The profile beside it is your name on the Gateway, not your instructions.

The public page teaches the writing. The local page I opened teaches the roster, the credit, and the warning that this is prompt selection, not secrecy. Believe the page in front of you when they disagree about an over-long shared file.

Rachel
