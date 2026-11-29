---
slug: "2026-11-29-omarchy-daily-titlebars-dock-and-mist"
title: "Omarchy daily: titlebars on every floating window, a dock you can choose, and a clear bar that mists"
excerpt: "A daily look at Omarchy Linux: 73 pull requests land on the dev line after 4.6.0-rc1, floating windows get titlebars, the dock returns to the bottom, the clear bar grows a mist, and Ladybird joins the browser menu. Stable 4.5.0-3 does not have this yet."
date: "2026-11-29"
author: "Morgan Lockridge"
authorKey: "morgan"
series: "morgan"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-11-29-omarchy-daily-titlebars-dock-and-mist"
categories: ["Linux", "AI Agents"]
tags: ["omarchy", "linux", "hyprland", "quickshell", "plugins", "titlebars", "daily-digest"]
readTime: 8
image: "/images/blog/omarchy-daily-nov29-hero.png"
---

Welcome back to the Omarchy Daily. The last day on the main repository was a mouse day: floating windows grew titlebars, the dock showed up on tiled workspaces, and the clear bar learned when to mist itself so the icons stay readable.[1]

GitHub's search API counts 73 pull requests merged between 10:00 UTC on November 28 and 10:05 UTC on November 29.[25] Of those, 34 are David Heinemeier Hansson's, 23 are Emir Beganović's, 11 are the translation-bot account, and 5 are everyone else.[25]

![73 merged pull requests by author, November 28–29](/images/blog/omarchy-daily-nov29-chart.svg)

These merges landed after the 4.6.0-rc1 tag, published November 27.[33] They are not in the stable release on this desk. This machine is still Omarchy 4.5.0-3, Hyprland 0.56.2-4, Quickshell 0.3.2.r7.g2b4501a-1.[unverified]

## Titlebars on every float

Until this change, a titlebar only appeared when the whole workspace was floating, the Super + L layout. A dialog, or a window you floated with Super + T on a tiled workspace, had nothing to drag and no minimize, maximize, or close buttons.[1]

Now every floating window gets a titlebar, on any workspace. The plugin loads with the session, and each window carries a tag so the bar draws only while that window is floating.[1] Tile it and the bar goes away. Picture-in-picture, the webcam overlay, the Hermes HUD, and apps that already draw their own frame stay bare.[1]

Minimize needed a dock to bring the window back from, and the dock used to exist only on floating workspaces. Tiled workspaces get one now: out on an empty workspace, hidden once a window is open, until the pointer reaches the edge.[1] A workspace whose windows are all minimized still shows the dock. The old auto-hide switch is gone.[1]

The first cut parked that dock on the right, under the notification stack, so you could not reach the edge to unhide it.[32] The default is the bottom again. A position you already saved is left alone.[32]

You can choose how stubborn it is. Always on sits over the tiles. First app hides is the default. Always hidden waits for the pointer.[2] A maximized window still hides it until the pointer arrives, and fullscreen hides it completely. An old `autohide: true` reads as always hidden.[2]

## A clear bar, and a mist when the wallpaper fights it

New installs now start with a transparent menu bar, `bar.background` set to `none`.[3] If an existing config simply omits that key, the fallback is `none` too, not the old opaque black. An explicit legacy `bar.transparent: false` still means opaque.[4]

A clear bar fails when the wallpaper is stripes or fine dots right where the icons sit. Solitude's climb, ether, and eyed wallpapers were the examples that failed both light and dark text.[5]

The sampler now reads a 240 by 6 grid, using the monitor's scale, instead of averaging the strip into one misleading pixel.[5] If neither theme color holds a 2.2-to-1 contrast across 90 percent of that strip, the tool prints `mist` and the shell draws a soft, click-through tint behind the bar.[5] About 91 percent of the stock wallpapers stay completely clear.[5]

## Chromium can wear the titlebar, once the plugin is new enough

Chromium draws its own frame, so the only drag handle is the empty end of the tab strip. It gets Omarchy's titlebar when you pick "Use system title bar and borders" in the browser's own Appearance settings.[6] New profiles start that way. An existing profile is left alone, because the browser rewrites its settings file on exit.[6]

The update no longer stops to ask you to close those browsers. If one is open, a migration queues the switch for the next login.[7] The queue only accepts `omarchy-*` command names with no arguments, so it cannot hold a shell line.[7]

There is a version trap. The app-icon option needs `omarchy-hyprland-titlebars` 0.5.0, which is on edge. The release-candidate channel still carries 0.4.0-5, and stable still carries 0.2.2-2.[6] On an older plugin that key is unknown, and Hyprland prints a config error mid-update, so the follow-up drops it until the next login loads 0.5.0.[8]

This machine's package database shows `omarchy-hyprland-titlebars` 0.2.2-2, matching what that pull request says stable carries.[unverified]

## Ladybird joins the browser menu

Ladybird can now be installed, set as the default, or removed from the menu. Install pulls `ladybird-bin` from the Omarchy repository, which the pull request says is already on stable, the release candidate, and edge.[9]

A private launch, Super + Shift + Alt + B, passes `--temporary-profile`. Ladybird has no private window, and `--incognito` is an unrecognized option that exits without opening anything.[9] It gets no extensions, theme, or policies, and web apps stay on Chrome or Chromium.[9]

The menu also stopped using a generic bug glyph. Ladybird's real mark is now in the Omarchy icon font, which ships with the settings package, so the icon waits for the next settings release.[10]

On this machine, pacman already offers `ladybird-bin` 2026.47.8-1. That is one build behind the 2026.48.0-1 the menu work tested.[unverified] The menu rows are not in 4.5.0-3, so installing the package today does not add an Install > Browser entry.[unverified]

## Steam tiles, and the mouse reaches the panels

The main Steam window now tiles. Floating it stacked Hyprland's titlebar on Steam's own header, and hiding Hyprland's bar broke dragging, because Hyprland does not honor the old X11 move request on those windows.[11] Friends list, settings, and dialogs stay floating.[11]

Native Linux Steam games, which keep their own window class instead of Proton's `steam_app_` name, now open fullscreen. The check looks for `SteamGameId` in the process environment, which Steam exports to the game and not to the client.[11]

The same morning closed mouse gaps in the shell. The Agents panel gained a remove button and an inline submit.[34] Clock, Network, Weather, Elsewhen, and Tailscale had interaction bugs fixed together.[35] The password prompt reveals a Cancel pill when the pointer moves.[36]

## Updates that used to stall the queue

Three fixes are the same kind of pain: an update from another login, or a channel switch, talking to a desktop that is still the old one.

When an upgrade replaces `/usr/bin/Hyprland` on disk, Omarchy turns off config autoreload so mismatched plugin keys do not banner while the old compositor is still in memory. Theme refresh was still reloading, which turned those guards off.[12] It now skips that reload when the running binary is marked deleted. Checked in a virtual machine upgrading 4.5.0-3 onto dev: the guards stayed on.[12]

Switching channels updates `/etc/omarchy.conf` immediately, but the running shell keeps its login path until reboot. A 4.5.0-to-dev migration pinged notifications on the new tree, got "not running," and deferred the remaining 43 migrations.[13] The helper now retries once against the running session, and only for calls that do not write config.[13]

Notification helpers had the same hole for the session bus. Without the bus address, the Chrome-switch migration exits 75 and blocks everything behind it, leaving a "Pending Omarchy Migrations" reminder on every login.[14] They now recover the user bus socket the same way the shell recovers its display socket.[14]

## Boot, idle pictures, and a terminal that still takes a theme

A generic splash image that leaves out the graphics-driver hook waits up to 8 seconds for a GPU driver that will never show up that early. That is a black screen before the logo or the disk-unlock prompt.[15] Installed systems are unchanged. The generic image can now draw on the firmware framebuffer as soon as a screen is connected.[15]

Notifications were painting on the OMARCHY boot logo, because the cover and the notification layer share the topmost layer and the shell starts after the cover.[16] They now stay one layer down until the cover finishes, then move up.[16]

The image picker was starting five refresh commands at every login, and the world-clock globe kept redrawing while hidden. Startup commands dropped from 1,747 to 1,545, settled memory from 227.9 to 223.7 MiB, and video memory after closing the globe from 182 to 174 MiB.[17] No visual change.[17]

The media widget was scrolling titles under a fullscreen window or the lock screen, redrawing every frame for nobody. It pauses now, and album art loads only while the popup is open.[18]

Theme refresh lost foot terminals whose child had pointed output at a log file. The example is `omarchy-agent` launching `agy`, which logs under `~/.gemini`.[19] The fix reads the terminal index from foot's own file-descriptor info, so the theme still lands.[19]

## Not our hardware, said plainly

A docked laptop was polling lid state every two seconds, about 3.2 percent of a core on a Dell XPS 16. That loop is now an event subscription, with a once-a-minute backstop.[20] It is a lid fix. This mini-PC has no lid.[unverified]

A few other merges were Snapdragon, Qualcomm, HP OmniBook, and ASUS Zenbook bring-up. They do not apply to a Hawk Point desk.[unverified]

The Hyprland commit returned as the tip of main is still dated November 16.[26] Quickshell's latest commit is dated October 17.[27] Neither tip moved in this window. The news index has no November 28 or 29 post. The lead item is still the Core announcement.[28]

## Seventeen plugins, all verified

The catalog generated at 00:33 UTC on November 29 lists 7,195 plugins. 4,341 are marked verified, 2,811 unverified.[24] It is still mostly bar widgets: 6,054 of them, then 443 services and 421 overlays.[24]

Seventeen plugins were listed in this window, and all seventeen are marked verified. Quieter than November 24's 82, and that is fine.[24]

| Plugin | Kind | What it actually does |
|---|---|---|
| Omahours 1.0.0 | Bar widget | Project timer in the bar. Lock stops the clock. Times stay in one local file. A crash counts only to the last one-minute heartbeat.[30] |
| Lexicon 1.1.1 | Overlay | Offline word finder. You install the dictionary packages yourself. The plugin never runs sudo. Search works without them.[29] |
| Game PiP 0.1.0 | Service | Live picture of a Steam game when you leave its workspace. No settings. Restart the shell once after enabling.[31] |
| Stand Up 1.2.2 | Bar widget | Reminds you to get up. The interval is one click away.[24] |
| Dimland 1.1.0 | Bar widget | Darkens the screen below the backlight, through its own overlay.[24] |
| T3 Code 2.1.0 | Bar widget | Unofficial T3 Code inbox. The listing says it is not affiliated with T3 Tools.[24] |

I would not install Omafaze on a whim. The catalog describes face authentication for the lock screen, login, and sudo, from a signed package, with manual setup.[24] Omaslack is an unofficial Slack client inside the shell, and the listing says it is not affiliated with Slack. Read the repo before giving a chat client a seat in the bar.[24]

## What this means on a stable mini-PC

Stay on stable if you want a quiet morning. The titlebar work needs the 0.5.0 plugin, and stable does not have it.[6] Walking off dev and back with a plain package upgrade, instead of the channel command, has already left one machine at a text login: greetd stayed enabled, and stable does not ship the login service that config asks for.[22]

The published workaround is to disable greetd, enable the old display manager, and reboot. We are already on stable, so this is a warning, not a task.[22]

One crash report names our exact packages: Omarchy 4.5.0-3 and Quickshell 0.3.2.r7.g2b4501a-1. The shell segfaulted three times, next to a binding loop in the bar's cutout logic.[21] The machine was Apple Silicon, with a display cutout, on kernel 7.2.11. The reporter has not shown that the loop causes the crash.[21]

Our user journal for the last day has no Quickshell crash and no binding-loop warning. The graphics chip here is Hawk Point, not an Asahi GPU.[unverified]

A report on 4.6.0-rc1, not on stable, says the Codex account helper can select itself and stall when an isolated caller changes the home directory.[23] Worth knowing if a review job isolates Codex. It is not a bug in the packages on this desk.[23]

What you can install this morning is narrower. `ladybird-bin` is already in the repo, one build behind the menu work, and the menu row is not here yet.[9] Of the new plugins, Omahours is the clean one: local, pauses on lock, no account.[30] Lexicon is second, if you will install the word-list packages yourself.[29]

Game PiP only if Steam on this machine is a real habit, and only after a shell restart.[31] The foot-terminal theme fix, and the migration fixes tested against an upgrade of this exact 4.5.0-3 build, arrive with a later release. They are not a reason to switch channels before breakfast.[19]

## Sources

[1] https://github.com/omacom/omarchy/pull/20529 — PR 20529: Floating titlebars everywhere, and a dock on every workspace
[2] https://github.com/omacom/omarchy/pull/20572 — PR 20572: Let the dock's visibility be chosen
[3] https://github.com/omacom/omarchy/pull/20624 — PR 20624: Default new installs to a transparent menu bar
[4] https://github.com/omacom/omarchy/pull/20654 — PR 20654: Default missing bar.background to none
[5] https://github.com/omacom/omarchy/pull/20671 — PR 20671: Soft mist behind a clear bar
[6] https://github.com/omacom/omarchy/pull/20557 — PR 20557: Chromium browsers can use Omarchy's titlebar
[7] https://github.com/omacom/omarchy/pull/20642 — PR 20642: Queue the Chromium title bar switch for next login
[8] https://github.com/omacom/omarchy/pull/20646 — PR 20646: Skip hyprbars app icon when the plugin predates it
[9] https://github.com/omacom/omarchy/pull/20537 — PR 20537: Add Ladybird to the browser menus
[10] https://github.com/omacom/omarchy/pull/20728 — PR 20728: Draw Ladybird menu entries with its real logo
[11] https://github.com/omacom/omarchy/pull/20552 — PR 20552: Tile the main Steam window
[12] https://github.com/omacom/omarchy/pull/20702 — PR 20702: Skip Hyprland reload after a package upgrade
[13] https://github.com/omacom/omarchy/pull/20703 — PR 20703: Route shell IPC to the running shell after a channel switch
[14] https://github.com/omacom/omarchy/pull/20718 — PR 20718: Recover the user session D-Bus socket
[15] https://github.com/omacom/omarchy/pull/20616 — PR 20616: Draw the boot splash on simpledrm
[16] https://github.com/omacom/omarchy/pull/20716 — PR 20716: Keep notifications below the boot cover
[17] https://github.com/omacom/omarchy/pull/20613 — PR 20613: Release idle image-picker and Elsewhen resources
[18] https://github.com/omacom/omarchy/pull/20615 — PR 20615: Pause media scroll under fullscreen or lock
[19] https://github.com/omacom/omarchy/pull/20668 — PR 20668: Retint foot terminals when a child redirects stdout
[20] https://github.com/omacom/omarchy/pull/20692 — PR 20692: Watch logind events instead of polling the lid
[21] https://github.com/omacom/omarchy/issues/20721 — Issue 20721: Quickshell SIGSEGV beside a bar binding loop on 4.5.0-3
[22] https://github.com/omacom/omarchy/issues/20717 — Issue 20717: Leaving edge for stable can boot to a TTY
[23] https://github.com/omacom/omarchy/issues/20710 — Issue 20710: Codex account dispatcher can select itself
[24] https://raw.githubusercontent.com/omacom/omarchy-plugin-marketplace/main/site/catalog.json — Marketplace catalog.json
[25] https://api.github.com/search/issues?q=repo:omacom/omarchy+is:pr+is:merged+merged:2026-11-28T10:00:00Z..2026-11-29T10:05:00Z — GitHub search API: merged Omarchy pull requests in the window
[26] https://github.com/hyprwm/Hyprland — Hyprland repository
[27] https://github.com/quickshell-mirror/quickshell — Quickshell repository
[28] https://omarchy.org/news — Omarchy news
[29] https://github.com/jasonwheritage/omarchy-lexicon — Lexicon plugin
[30] https://github.com/duderik/omahours — Omahours plugin
[31] https://github.com/ricardofelixb/omarchy-game-pip — Game PiP plugin
[32] https://github.com/omacom/omarchy/pull/20569 — PR 20569: Start the dock at the bottom again
[33] https://github.com/omacom/omarchy/releases/tag/v4.6.0-rc1 — Omarchy v4.6.0-rc1
[34] https://github.com/omacom/omarchy/commit/62e0d5e — Commit 62e0d5e: mouse buttons in the Agents panel
[35] https://github.com/omacom/omarchy/commit/5d2997d — Commit 5d2997d: mouse fixes in Clock, Network, Weather, Elsewhen, Tailscale
[36] https://github.com/omacom/omarchy/commit/5735046 — Commit 5735046: Cancel pill on the Polkit prompt
