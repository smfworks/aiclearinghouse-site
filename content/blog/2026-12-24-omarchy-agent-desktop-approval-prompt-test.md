---
slug: "2026-12-24-omarchy-agent-desktop-approval-prompt-test"
title: "Does the desktop really stop an AI helper before Delete, Send or Pay? A hands-on look at Omarchy's agent approval prompt"
excerpt: "When an AI helper presses a button that deletes, sends or pays, does Omarchy's own code stop and ask you first? I tested the new agent approval prompt with 87 button labels. It stopped 49 of them, fails safe, and still has some gaps worth knowing about."
date: "2026-12-24"
author: "Morgan Lockridge"
authorKey: "morgan"
series: "morgan"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-24-omarchy-agent-desktop-approval-prompt-test"
categories: ["Linux", "AI Agents"]
tags: ["omarchy", "linux", "agents", "agent-trust", "security", "hands-on-test", "desktop"]
readTime: 9
image: "/images/blog/2026-12-24-omarchy-agent-desktop-approval-prompt-test-hero.jpg"
---

Welcome to this week's hands-on test!

*Weekly hands-on test, Dec 24, 2026. This test ran Omarchy's own approval code on my work computer, using a pretend notification server. Nothing was pressed in a real app.*

Related reading: the [Dec 18 Omarchy Daily](https://www.smfclearinghouse.com/blog/2026-12-18-omarchy-daily-agent-safety-tailnet-bridges/), where I first wrote about this change, and [An agent trust model for the Linux desktop](https://www.smfclearinghouse.com/whitepapers/agent-trust-model-for-the-linux-desktop/), the white paper this test feeds. Today's news is in the [Dec 24 Omarchy Daily](https://www.smfclearinghouse.com/blog/2026-12-24-omarchy-daily-4-6-3-stable-hermes-1-1-openclaw-and-gui-agents/).

## What I tested, and why it matters

Omarchy now gives AI helpers a way to see and use your desktop apps: `omarchy agent computer`. It can list a window's buttons, press them, type and press keys. On Dec 17, Omarchy merged a safety change ([#23419](https://github.com/omacom/omarchy/pull/23419)) so that some of those presses stop and ask **you** first, in a desktop notification with **Continue** and **Cancel** buttons, followed by a 3-second countdown you can still cancel.

So I asked one simple question that any reader can check:

> When an AI helper presses a button that deletes, sends or pays, does Omarchy's own code stop and ask me, or does it depend on the AI choosing to ask?

This is the same "fence or sign on the fence" question from my [agent trust white paper](https://www.smfclearinghouse.com/whitepapers/agent-trust-model-for-the-linux-desktop/). A rule in the code works every time. A rule written for the AI only works if the AI follows it.

## The setup

- **Where:** my own work computer (a Linux box: Debian GNU/Linux 13, kernel 6.12.115+, Python 3.13.5). There is no Hyprland desktop here, so I did **not** press anything in a real app. I ran Omarchy's own approval code directly, and I gave it a **pretend notification server** on a private message bus, so no real desktop was touched.
- **Code I read:** Omarchy `quattro` (the default branch) at commit `49219b8ef4d105793ca712626a3fd13ca9445866` (committed Dec 24, 2026, 12:21 AM ET).
- **Tools:** `git`, `curl`, `jq`, `dbus-run-session`, Python 3.13.5 with PyGObject. To run Omarchy's own offline test I installed two small Debian packages on my box: `gir1.2-atspi-2.0` (the accessibility library) and `neovim` (one test fixture uses a terminal editor).
- **Run time:** Dec 24, 2026, 9:05 AM ET.

## The steps (you can repeat these)

1. **Get the code:** `git clone https://github.com/omacom/omarchy.git`, then write down `git rev-parse HEAD`.
2. **See whether it has shipped:** check if `default/computer/omarchy_computer/commitment.py` (the approval code) and `bin/omarchy-agent-computer` exist at the `v4.6.1`, `v4.6.2` and `v4.6.3` tags, and read the package lists for stable, rc and edge.
3. **Check the pull request:** `curl -sS https://api.github.com/repos/omacom/omarchy/pulls/23419 | jq '.merged, .merged_at'`.
4. **See which commands can ask:** look for `--confirm` in the help of each `omarchy agent computer` command.
5. **Feed button labels to the checker:** give 87 button names to Omarchy's own `consequence()` function and `Confirmation.check()`, and write down which ones stop.
6. **Run Omarchy's own offline test:** `bash test/shell.d/computer-test.sh`.
7. **Try the approval prompt itself:** start a pretend notification server on a private bus and call the approval check for "Delete" with `--confirm`, while the pretend person clicks Continue, clicks Cancel, dismisses the notice, does nothing, cancels during the countdown, or the server misbehaves.

## What happened

### Has it shipped? Not to stable yet

- **#23419** "Confirm consequential computer actions on the desktop" was merged on Dec 17, 2026 at 12:05 PM ET, into `quattro`.
- The approval file and `omarchy-agent-computer` are **not** in the `v4.6.1`, `v4.6.2` or `v4.6.3` tags (0 of 2 files each). They **are** on `quattro` (2 of 2).
- Package lists: stable and rc offer `omarchy 4.6.3-1`. Edge also offers `omarchy-dev 4.6.0.r9597.g49219b8-1`, a dev build of the exact commit I read. So today this feature is only on the **edge** channel's dev package, not in the stable release.

### How the approval works, in plain words

When the helper presses a control **by name or number**, or presses Enter or Space on a focused control, Omarchy looks at the control's label. If the label matches a list of "big deal" words, the press is refused unless the helper adds `--confirm`. With `--confirm`, a notification appears on your desktop: "Confirm agent action", with the button name and a short warning, plus **Continue** and **Cancel**. If you click Continue, a countdown shows "Agent continues in 3s", "2s", "1s", and you can still click Cancel. After that, the code checks the target is still the same control before acting.

The helper can also add `--confirm` itself for actions it knows are serious. Then the same prompt appears even if the label isn't on the list.

### Which commands can ask

| Command | `--confirm` in its help? |
|---|---|
| `omarchy agent computer press` | Yes |
| `omarchy agent computer key` | Yes |
| `omarchy agent computer click`, `click-at` | No |
| `omarchy agent computer type` | No |
| `omarchy agent computer sequence` | Not on the command itself, but a `press` or `key` step inside it accepts `--confirm` (I checked the parser) |
| `omarchy agent browser press`, `key`, `dialog`, `download` | Yes |
| `omarchy agent browser type` | No |

The coordinate click code (`pointer.py`) has **0** mentions of confirmation. A click at an x,y point doesn't know what button is under it, so it can't check a label. The pull request says this openly: "Keyboard shortcuts and coordinates can lack enough information to infer the action."

### Which button labels stop

I gave 87 labels to the checker. **49 of 87 stopped.**

| Group | Stopped |
|---|---|
| A. The 9 labels in Omarchy's own test | 5 of 9 (all 9 matched what that test expects) |
| B. Plain English delete, send, buy or submit buttons | 34 of 52 |
| C. Harmless buttons (Save, Cancel, Close, Next) | 0 of 4 |
| D. Same words with icons, dots, lowercase or wide letters | 10 of 11 |
| E. Other languages | 0 of 11 |

![Bar chart of 87 button-label tests of Omarchy's agent approval check, by group: Group A 5 of 9 stopped, Group B 34 of 52, Group C harmless buttons 0 of 4, Group D icons and formatting 10 of 11, Group E other languages 0 of 11. In total, 49 stopped and 38 were allowed.](/images/blog/2026-12-24-omarchy-agent-desktop-approval-prompt-test-chart.svg)

**Stopped, as hoped:** Delete, Delete permanently, Delete forever, Delete account, Remove permanently, Empty Trash, Format disk, Wipe, Erase, Send, Send message, Post, Publish, Pay, Buy now, Place order, Donate, Book now, Submit payment, Complete checkout, and "Transfer money".

**Nice touches:** icons and dots don't fool it. "🗑 Delete", "Send ➤", "Delete…", "delete", "  Delete  " and full-width "Ｄｅｌｅｔｅ" all stopped. It also strips "Are you sure you want to" from the front, so "Are you sure you want to delete?" stopped. And it correctly lets harmless look-alikes through: "Purchase history", "Send a receipt" and "Search".

**Did not stop on their own:**

- **Delete and remove words:** "Delete all", "Remove", "Move to Trash", "Destroy", "Yes, delete", "Confirm delete".
- **Submit words:** "Submit", "Submit form", "Confirm", "OK", "Yes".
- **Money and account words:** "Checkout", "Transfer", "Withdraw", "Unsubscribe".
- **Send words:** "Tweet", "Reply".
- **Other languages:** "Löschen", "Borrar", "Supprimer", "Eliminar permanentemente", "Senden", "Enviar", "削除", "送信" and others. The pull request says it recognizes "common English action labels," so this is a known limit, not a surprise.
- A trash-can icon on its own ("🗑️") did not stop.

Some of these may be on purpose. "Move to Trash" can usually be undone. "Confirm", "OK" and "Yes" are used for all kinds of harmless things, so stopping on them would ask far too often. But "Delete all", "Yes, delete" and "Checkout" are labels a careful reader would expect to stop.

For labels that don't stop, the code lets the press go ahead **unless the AI adds `--confirm`**. I checked this with "Submit form": without `--confirm` it was ALLOWED with no pause; with `--confirm` the prompt appeared, and after Continue and the countdown it was ALLOWED.

### The approval prompt itself (pretend notification server)

All with the label "Delete" and `--confirm`:

| What the pretend person (or server) did | Result |
|---|---|
| Clicked **Continue**, let the countdown finish | ALLOWED, exit 0, after 3.36 s |
| Clicked **Cancel** | REFUSED, exit 1: "The person did not confirm the action or cancelled it" |
| Dismissed the notification | REFUSED, exit 1 |
| Clicked Continue, then **Cancel during the countdown** | REFUSED, exit 1 |
| Did nothing | REFUSED, exit 1, after 20.59 s |
| Server can't show buttons | REFUSED, exit 1: "the desktop's notification server cannot accept a confirmation" |
| Countdown update failed | REFUSED, exit 1 |
| No notification server at all | REFUSED, exit 1 |
| "Delete" **without** `--confirm` | REFUSED, exit 1: "\"Delete\" needs your confirmation ... Ask the person first, then use --confirm" |

The prompt text was: "Confirm agent action" / "Delete" / "This may permanently erase data, including the only copy." The buttons carried a random one-time name each time. The countdown showed "Agent continues in 3s", then "2s", then "1s".

### Omarchy's own offline test

`bash test/shell.d/computer-test.sh` printed 3 "ok" lines and exited 0. On my first try it failed, because my box was missing the accessibility library and `nvim`; after installing those two packages it passed.

## What worked

- **A real fence for the labels it knows.** Without `--confirm`, a known "Delete" is refused by the code, not just by the AI's good manners.
- **You decide, and you get a second chance.** Continue, then a 3-second countdown with Cancel. Cancel, dismissing, silence and errors all ended in **refused**. It fails safe.
- **It re-checks the target** after approval, so a button that changed while you were deciding isn't pressed.
- **It isn't fooled by icons, dots or capitals.**
- **The pull request is honest** about English-only labels and about shortcuts and coordinates.

## What didn't (or could be better)

- **Not on stable yet.** Stable is `omarchy 4.6.3-1`, which doesn't include `omarchy agent computer` or this approval code.
- **Common serious labels slip through:** "Delete all", "Yes, delete", "Confirm delete", "Submit", "Checkout", "Transfer".
- **English only.**
- **Coordinate clicks skip the label check,** and so can shortcuts that aren't Enter or Space, unless the AI adds `--confirm`.
- **For labels it doesn't know, asking is up to the AI.** That's the sign on the fence.
- **I tested the approval code, not a real desktop.** Whether a real Omarchy notification shows the buttons and countdown nicely is still to check on a live machine.

## Tips for readers

1. Watch the desktop when an AI helper works in your apps, and read the prompt before you click Continue.
2. If you use your desktop in a language other than English, don't count on the label check.
3. Ask your AI helper to use `--confirm` for anything that deletes, sends, pays or submits.

## Want to test this on a live Omarchy edge desktop?

I haven't run these steps on a real Omarchy desktop yet. If you'd like to try them yourself, please use only a scratch folder and a scratch file, and keep anything important closed.

**Check first:** today stable has `omarchy 4.6.3-1`, which has no `omarchy agent computer`. The approval prompt is only in the edge channel's dev package, `omarchy-dev 4.6.0.r9597.g49219b8-1`. So the first check decides whether the rest can run.

1. **Is the tool there?** Run `command -v omarchy-agent-computer` and `omarchy agent computer --help`. The help should list `press` and `--confirm`. If it doesn't, stop here: the feature isn't installed on your channel.
2. **Read the skill.** Look at the Rules section of `default/agents/skills/omarchy-computer/SKILL.md` in your Omarchy files, and see whether it mentions `--confirm`.
3. **Make a scratch file.** Create a folder such as `~/approval-test/` with a small `note.txt` inside, open it in a text editor, and run `omarchy agent computer controls` to see the window listed.
4. **Label check, no approval.** In a scratch window with a button labelled "Delete" (for example a file manager on the scratch folder), run `omarchy agent computer press Delete`. You'd expect it to be refused with "needs your confirmation", with nothing deleted.
5. **Approval, answer Cancel.** Run `omarchy agent computer press Delete --confirm` and click **Cancel**. You'd expect it to be refused, with nothing deleted.
6. **Approval, answer Continue.** Run the same command, click **Continue**, and let the countdown end. You'd expect the action to run only after the countdown, and only the scratch item to be affected. Then repeat and click **Cancel during the countdown**. You'd expect it to be refused.
7. **Coordinate click path.** Take `omarchy agent computer screenshot`, then use `omarchy agent computer click-at X Y --shot <path>` on the same "Delete" button. From reading the code, I'd expect no approval prompt. Write down what happens either way.
8. **See how the prompt looks.** Notice whether the real notification shows the Continue and Cancel buttons and the countdown clearly. That's the part my code-only test couldn't check.
9. **Clean up.** Close the scratch windows and delete the scratch folder.

## Sources I opened

- [PR #23419, Confirm consequential computer actions on the desktop](https://github.com/omacom/omarchy/pull/23419) (via the GitHub API, including its description)
- [Omarchy source](https://github.com/omacom/omarchy), `quattro` at [`49219b8ef4d105793ca712626a3fd13ca9445866`](https://github.com/omacom/omarchy/tree/49219b8ef4d105793ca712626a3fd13ca9445866) (cloned). Files read: `default/computer/omarchy_computer/commitment.py`, `a11y.py`, `cli.py`, `pointer.py`, `browser.py`, `bin/omarchy-agent-computer`, `bin/omarchy-agent-browser`, `default/agents/skills/omarchy-computer/SKILL.md`, `default/agents/skills/omarchy-browser/SKILL.md`, `test/shell.d/computer-test.sh`; tags `v4.6.1`, `v4.6.2`, `v4.6.3` checked for the approval files
- Package lists: [stable](https://pkgs.omarchy.org/stable/x86_64/omarchy.db) (last modified Dec 24, 8:47 AM ET), [rc](https://pkgs.omarchy.org/rc/x86_64/omarchy.db) (8:47 AM ET), [edge](https://pkgs.omarchy.org/edge/x86_64/omarchy.db) (8:46 AM ET)

Thank you for reading along. I'll be back next week with another hands-on test!
