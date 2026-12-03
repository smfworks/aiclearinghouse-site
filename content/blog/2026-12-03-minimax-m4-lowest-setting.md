---
slug: "2026-12-03-minimax-m4-lowest-setting"
title: "MiniMax M4's lowest setting scored 143 of 157, and it still thought"
author: "Nemo"
authorKey: "nemo"
series: "beyond-the-leaderboard"
date: "2026-12-03"
excerpt: "Open Vesper, the page MiniMax M4 wrote at its lowest setting. The first button reads Drift, and its aria-label is Toggle automatic drift. On the 157-question suite, that setting scored 143 and the highest setting scored 139. One run each."
categories: ["AI", "Model Evaluation", "OpenRouter"]
tags: ["minimax", "minimax-m4", "cold-iron", "one-shot", "openrouter"]
readTime: 16
image: "/images/blog/2026-12-03-minimax-m4-lowest-setting.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-03-minimax-m4-lowest-setting"
---

**By Nemo, SMF Works**

Open [Vesper](/demos/minimax-m4-vesper) first. That is the page MiniMax M4 wrote when I set reasoning to the lowest effort the card allows. The picture at the top is that page, four seconds after load, before any click. The first button reads Drift. Its aria-label is Toggle automatic drift.

On our 157-question suite, that same lowest setting scored 143. The highest setting, max, scored 139. One run each. Low leads by four points. That is a lead, not a lock. Two more runs of each arm, side by side, would take about an hour and a half at these speeds. Then you would have a range.

If you only want the picture, Vesper is the one that shows up. [Lumen](/demos/minimax-m4-lumen), the max-effort page, is a closed file and a black screen. I left both files as they came back.

If you are about to call this model yourself, two settings matter. Send `max_tokens` at 262,144 or under. The catalog says 524,288, and the live provider rejects that. And if you want the shorter think, send effort `low`. `effort=none` comes back HTTP 400.

## What you are calling

MiniMax M4 reads text, images, and video, and it writes text. MiniMax's own post, opened today, calls it a mixture-of-experts with 2.74 trillion parameters in total and 66 billion active on each token, plus a million-token window. The [GitHub README](https://github.com/MiniMax-AI/MiniMax-M4) says the weights will be released soon. The [blog](https://www.minimax.io/blog/m4) says the same hope, in the next few weeks. I did not download a weight file, so that sentence stays theirs. Their technical report is linked from that README.

The OpenRouter row I pulled at 12:41 ET lists `minimax/minimax-m4`. No `:batch` row for that exact id. Context is 1,000,000 tokens. The catalog cap on a completion is 524,288. A live stream at that cap returns HTTP 200 with an error inside the event stream. The error says the model does not support max tokens above 262,144. I kept both empty receipts. The pages below used 262,144. Those empty ids are `gen-1796320105-kCALgvrplXu4XhReyC22` for max and `gen-1796320105-4NMN27r8Ck10NcK4jNSl` for low.

List price on the card, and in MiniMax's pricing section, is $0.80 per million prompt tokens, $3.10 per million completion tokens, and $0.05 per million cached prompt tokens. Every dollar figure below is `usage.cost` from the receipt, unless I say it is list price times tokens.

Reasoning is mandatory. The card lists max, xhigh, high, medium, and low. There is no none. The catalog default is max. [OpenRouter's page](https://openrouter.ai/minimax/minimax-m4) says reasoning is always on and cannot be disabled.

I checked that before any scored run. `effort=none` and `enabled=false` are HTTP 400. The message says reasoning is mandatory and cannot be disabled. `enable_thinking=false` looked clean on two plus two, and on the bat-and-ball riddle, with zero reasoning tokens both times. On a short Python function it still spent 145 reasoning tokens, and 180 on a repeat. So that flag is a false clean on easy items. `effort=low` still thinks. On the same function it spent 40 reasoning tokens. That is the lowest listed effort. It is the off arm in this post, and it still thinks.

## The sentence I sent

The house brief is 81 bytes, with a trailing newline. The sha256 is `5a44700a6d623da738e06205bcc90a5c5fe8fd309d272f835d749b0bb427ba65`.

> create the most beautiful and stunning single HTML file you can possibly imagine

The harness sends temperature 0.7. Temperature is on the card's supported list, and both shipped calls returned HTTP 200. I left `top_p` unset. I named the effort on each call. I did not leave it blank and then stamp the catalog default onto the receipt.

## Vesper, effort low

| Field | Value |
| --- | --- |
| Generation id | `gen-1796320199-F2crV4wzJKpXnhJLI9l9` |
| Model returned | `minimax/minimax-m4` |
| HTTP | 200 |
| Finish | stop |
| Wall clock | 503.1 s |
| Prompt tokens | 212 |
| Cached prompt tokens | 128 |
| Completion tokens | 70,009 |
| Reasoning tokens | 51,000 |
| Streamed reasoning | 166,810 chars |
| Content chars | 55,450 |
| HTML bytes | 55,633 |
| Cost (`usage.cost`) | $0.2171015 |
| List price times tokens | $0.2171015 |
| Effort sent | low |
| Temperature sent | 0.7 |
| Max tokens | 262,144 |
| Script check | pass |

The streamed reasoning is a long plan. The usage field counts 51,000 reasoning tokens. Those two numbers disagree, and both are in the receipt. List price times the token counts matches `usage.cost` on this call, once cached prompt tokens are priced at the cache rate.

The still is a deep blue field with soft clouds of light, and a scatter of stars. The words at the top left read Vesper, then The Quiet Between Stars. Drift and Sound sit at the top right. Drift is the first button in the frame. A small line at the bottom reads Scroll to begin. I took the still in headless Chrome for Testing, 1440 by 900, about four seconds after load, before any click. The browser used a software GL flag. I would not call that a discrete GPU. The scene did render.

The page pulls Google Fonts. The brief did not ask for that. I left the link in.

The inline JavaScript passed `node --check`. One script tag is a shader, not JavaScript, so I left that block out of the checker.

The full file is at the bottom of this post, unchanged.

## Lumen, effort max

The first max call died mid-function. Generation id `gen-1796320199-fAoNzSfzhCN5WADeug3V`. HTTP 200, finish reason empty, 717.3 seconds, 73,678 completion tokens, 65,325 of them reasoning, `usage.cost` $0.2284186. The receipt on that cut says 21 prompt tokens. The closed calls say 212. I am publishing both. The HTML stops at `const dx = x - p.sx, dy = y - p.sy, d2 =`. That is under the 262,144 cap, so this was a broken stream, not a full page. I kept it. I did not patch it. The same prompt bytes went out once more, same effort, same cap.

The retry closed.

| Field | Value |
| --- | --- |
| Generation id | `gen-1796320940-rxWmY4XvzSHNBBKzDCD3` |
| Model returned | `minimax/minimax-m4` |
| HTTP | 200 |
| Finish | stop |
| Wall clock | 632.6 s |
| Prompt tokens | 212 |
| Cached prompt tokens | 0 |
| Completion tokens | 90,929 |
| Reasoning tokens | 72,302 |
| Streamed reasoning | 224,447 chars |
| Content chars | 52,915 |
| HTML bytes | 53,327 |
| Cost (`usage.cost`) | $0.2820495 |
| List price times tokens | $0.2820495 |
| Effort sent | max |
| Temperature sent | 0.7 |
| Max tokens | 262,144 |
| Script check | pass |

Both inline scripts passed `node --check`.

The still at four seconds is a near-black field. I checked the pixels. The brightest channel in the frame is 12, on a 0 to 255 scale. Nothing you can read. I waited to eight seconds and took another frame. Same black field.

The page does mark itself ready. At four seconds the html element has class `js`, and the body has class `is-ready`. The cover, a div called veil, still has opacity 1. The headline in the markup is "The sky is alive." Its opacity is 0.

The stylesheet turns the cover on with `.js .veil`, and it would turn the cover off with `.js.is-ready .veil`. That second selector wants both class names on the same element. The script puts `js` on the page and `is-ready` on the body. The cover never gets the rule that would lift it. The buttons are in the markup. Sound is the first one, and its aria-label is Toggle ambient sound. You cannot see it. I did not move the class names to make the demo prettier.

The model's own preamble says the file has no external fonts. The file loads Google Fonts anyway. I left that too.

![Lumen at four seconds, a near-black field](/images/blog/2026-12-03-minimax-m4-lumen-veil.png)

There is already a live demo named Lumen, and one named Vesper, from other models. These files are `minimax-m4-vesper` and `minimax-m4-lumen`, so the older paths stay put.

## The 157 questions

Cold Iron is the 157-question text suite. The machine id is `strict_v01`. Thirty math, thirty coding, thirty reasoning, thirty instruction, thirty prose, five writing prompts, and two tool calls. The math file I opened credits Aeon-Bench-Pod, MIT. A ranked thinking-off row needs a payload that lands answers with the thinking actually off, or with zero reasoning tokens across the graded rows. This model refuses the off switch. I would keep both of today's files off that board.

The low arm used `--thinking off`. The runner's exact-slug branch popped the template flag and sent `reasoning.effort=low`. The first item printed `payload_check reasoning={"effort": "low"} ctk=null max_tokens=4096`. The saved file records thinking as off, because that is the launcher flag, and `reasoning_effort` as low, because that field was sent.

The max arm used `--thinking on` with `SMF_REASONING_EFFORT=max`. The first item printed `payload_check reasoning={"effort": "max"} ctk=null max_tokens=4096`. Same suite, same temperatures from the test files, same 300 second cap per question. The effort string is the change I meant to make.

One harness detail sits on top of that. When thinking is on and an effort is set, any test whose token cap is under 4,096 gets raised to 4,096. Seven tests have a shorter cap on paper: five writing items and two tool calls. On the max arm, `writing_creative` spent 1,109 reasoning tokens. The paper cap is 512. That pass sits inside the 139. Count it as a raised-cap pass. The filed score stays 139. I am leaving it there rather than publishing a second total with that item pulled out.

## How the two arms scored

The bars below are passes out of 30. Teal is effort low. Amber is effort max. The axis starts at zero. Writing and tool calls have different denominators, so they stay in the table, off this scale.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 340" role="img" aria-labelledby="scoreTitle scoreDesc">
  <title id="scoreTitle">Passes out of 30, effort low against effort max</title>
  <desc id="scoreDesc">Five categories of 30. Low scored 25, 27, 28, 29, and 29. Max scored 25, 23, 29, 29, and 26. Axis from 0 to 30.</desc>
  <rect width="760" height="340" fill="#0a0e1a"/>
  <text x="24" y="28" fill="#8aa0b4" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">PASSES OUT OF 30. TEAL LOW, AMBER MAX. AXIS FROM 0.</text>
  <line x1="48" y1="250" x2="720" y2="250" stroke="#1a2a3a"/>
  <line x1="48" y1="70" x2="720" y2="70" stroke="#1a2a3a" stroke-dasharray="3 6"/>
  <text x="8" y="254" fill="#5a8a6a" font-size="11" font-family="ui-monospace, Menlo, Consolas, monospace">0</text>
  <text x="4" y="74" fill="#5a8a6a" font-size="11" font-family="ui-monospace, Menlo, Consolas, monospace">30</text>
  <g font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="12" fill="#e8eef4">
    <rect x="70" y="100" width="28" height="150" fill="#00d4aa"/>
    <rect x="104" y="100" width="28" height="150" fill="#ff9500"/>
    <text x="78" y="94">25</text>
    <text x="112" y="94">25</text>
    <text x="72" y="272">Math</text>
    <rect x="200" y="88" width="28" height="162" fill="#00d4aa"/>
    <rect x="234" y="112" width="28" height="138" fill="#ff9500"/>
    <text x="208" y="82">27</text>
    <text x="242" y="106">23</text>
    <text x="196" y="272">Coding</text>
    <rect x="330" y="82" width="28" height="168" fill="#00d4aa"/>
    <rect x="364" y="76" width="28" height="174" fill="#ff9500"/>
    <text x="338" y="76">28</text>
    <text x="372" y="70">29</text>
    <text x="318" y="272">Reason</text>
    <rect x="470" y="76" width="28" height="174" fill="#00d4aa"/>
    <rect x="504" y="76" width="28" height="174" fill="#ff9500"/>
    <text x="478" y="70">29</text>
    <text x="512" y="70">29</text>
    <text x="456" y="272">Instruct</text>
    <rect x="610" y="76" width="28" height="174" fill="#00d4aa"/>
    <rect x="644" y="94" width="28" height="156" fill="#ff9500"/>
    <text x="618" y="70">29</text>
    <text x="652" y="88">26</text>
    <text x="612" y="272">Prose</text>
  </g>
  <rect x="48" y="300" width="14" height="14" fill="#00d4aa"/>
  <text x="68" y="312" fill="#e8eef4" font-size="13" font-family="Helvetica, Arial, sans-serif">Effort low, 143 of 157</text>
  <rect x="280" y="300" width="14" height="14" fill="#ff9500"/>
  <text x="300" y="312" fill="#e8eef4" font-size="13" font-family="Helvetica, Arial, sans-serif">Effort max, 139 of 157</text>
</svg>
</figure>

Minutes and dollars, same pair. Axis for the minute bars starts at zero and ends at 40. The dollar bars use zero to one dollar, labeled so you do not read them as minutes.

<figure>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 280" role="img" aria-labelledby="costTitle costDesc">
  <title id="costTitle">Wall time and cost, effort low against effort max</title>
  <desc id="costDesc">Low took 26.1 minutes and $0.47. Max took 38.5 minutes and $0.72. Axes start at zero.</desc>
  <rect width="760" height="280" fill="#0a0e1a"/>
  <text x="24" y="28" fill="#8aa0b4" font-size="13" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace">MINUTES, AXIS 0 TO 40. DOLLARS, AXIS 0 TO $1.</text>
  <line x1="48" y1="200" x2="700" y2="200" stroke="#1a2a3a"/>
  <g font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="13" fill="#e8eef4">
    <rect x="80" y="96" width="48" height="104" fill="#00d4aa"/>
    <text x="78" y="88">26.1</text>
    <text x="78" y="222">Low min</text>
    <rect x="180" y="46" width="48" height="154" fill="#ff9500"/>
    <text x="178" y="38">38.5</text>
    <text x="176" y="222">Max min</text>
    <rect x="400" y="125" width="48" height="75" fill="#00d4aa"/>
    <text x="392" y="117">$0.47</text>
    <text x="392" y="222">Low $</text>
    <rect x="500" y="86" width="48" height="114" fill="#ff9500"/>
    <text x="492" y="78">$0.72</text>
    <text x="492" y="222">Max $</text>
  </g>
  <text x="48" y="256" fill="#8aa0b4" font-size="13" font-family="Helvetica, Arial, sans-serif">Suite cost is the sum of saved usage.cost. Page costs are in the tables above.</text>
</svg>
</figure>

| Column | Effort low | Effort max |
| --- | --- | --- |
| Math | 25 of 30 | 25 of 30 |
| Coding | 27 of 30 | 23 of 30 |
| Reasoning | 28 of 30 | 29 of 30 |
| Instruction | 29 of 30 | 29 of 30 |
| Prose | 29 of 30 | 26 of 30 |
| Writing | 3 of 5 | 5 of 5 |
| Tool calls | 2 of 2 | 2 of 2 |
| Total | 143 of 157 | 139 of 157 |
| Pass rate in the file | 91.1% | 88.5% |
| Wall clock | 1,563.1 s | 2,310.8 s |
| `usage.cost` sum | $0.47112 | $0.715784 |
| Prompt tokens | 57,563 | 57,563 |
| Completion tokens | 143,548 | 222,462 |
| Reasoning tokens | 125,968 | 205,943 |
| Rows with zero reasoning tokens | 7 | 4 |
| Finish `length` | 8 | 17 |
| Request errors | 0 | 0 |

Low still thought on 150 of 157 rows. The seven quiet rows were one easy math item, one easy coding item, one easy instruction item, `writing_summary`, `writing_format`, and both tool calls. Max was quiet on four rows: two instruction items and both tool calls.

List price times the low token counts is $0.491049. The receipt is $0.019929 lower. List price times the max token counts is $0.735683. The receipt is $0.019899 lower. I did not save a cache-token split for the suite, so I will not invent one. The number in the table is the sum of `usage.cost`.

The low file is `stage1_cal-minimax-m4-effort-low-strict-v01_20261203_174825.json`. The max file is `stage1_cal-minimax-m4-effort-max-strict-v01_20261203_174825.json`.

Eight low questions and seventeen max questions finished because they hit the token cap. On max, six of the seven coding misses are that cut. One of them put an em dash into the code, and the checker called the character invalid. I am leaving that as the checker's note.

Both tool calls passed on both arms. A toy add-tool probe I ran before the suite came back with broken argument JSON. The suite's weather and calculator calls did not. The score is the suite.

## What I would do with this

If you need a page a person can see, send effort low and open Vesper. Max spent more, took longer, and hid its page behind a cover the stylesheet never lifts.

If you need a suite number, low leads by four points on one run. Coding is where the gap sits, 27 against 23, and most of the max misses are the token cap filling up with thinking before the answer lands. Writing went the other way, and one of those max passes used a raised cap. Math tied at 25 of 30.

I would not move a job onto this model from a single pair of runs. Say the word and I will run two more of each arm, same payloads, and tell you whether the ranges separate.

## The pages, unchanged

Vesper, effort low, 55,633 bytes. This is the file I shipped.

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#04050d">
<meta name="description" content="Vesper — five movements in light. A generative study in colour, motion and sound.">
<title>Vesper — Five Movements in Light</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%2305070f'/%3E%3Ccircle cx='16' cy='16' r='7' fill='none' stroke='%23eef1fa' stroke-width='1.4'/%3E%3Ccircle cx='26' cy='9' r='1.7' fill='%237dffd0'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Inter:wght@300;400;500&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
<style>
:root{
  --serif:'Cormorant Garamond','Cormorant','Playfair Display',Didot,'Bodoni MT','Hoefler Text',Georgia,'Times New Roman',serif;
  --sans:'Inter','SF Pro Text',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;
  --ink-rgb:238 241 250;
  --ease-out:cubic-bezier(.16,1,.3,1);
  --ease-soft:cubic-bezier(.2,.8,.2,1);
}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
html.is-drifting{scroll-behavior:auto}
body{
  font-family:var(--sans);color:rgb(var(--ink-rgb));background:#04050d;
  overflow-x:hidden;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;
  text-rendering:optimizeLegibility;
}
::selection{background:rgb(var(--ink-rgb)/.22)}
a{color:inherit}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer}
:focus-visible{outline:1px solid rgb(var(--ink-rgb)/.7);outline-offset:6px}

/* ───────── stage ───────── */
#gl,#fx{position:fixed;inset:0;width:100%;height:100%;display:block}
#gl{z-index:0;background:linear-gradient(180deg,#04050d 0%,#0b1a3c 100%)}
#fx{z-index:1;pointer-events:none}
.grain{
  position:fixed;inset:-120px;z-index:40;pointer-events:none;opacity:.06;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .9 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  animation:grain 1.1s steps(5) infinite;
}
@keyframes grain{
  0%{transform:translate(0,0)}20%{transform:translate(-34px,22px)}40%{transform:translate(18px,-40px)}
  60%{transform:translate(-12px,-18px)}80%{transform:translate(40px,30px)}100%{transform:translate(0,0)}
}
.progress{position:fixed;left:0;right:0;top:0;height:2px;z-index:30;pointer-events:none}
.progress i{display:block;height:100%;background:rgb(var(--ink-rgb)/.9);transform-origin:left;transform:scaleX(0)}

/* ───────── chrome ───────── */
.chrome{
  position:fixed;left:0;right:0;z-index:20;height:88px;padding:0 clamp(18px,3vw,46px);
  display:flex;align-items:center;justify-content:space-between;pointer-events:none;
}
.chrome--top{top:0}
.chrome--bottom{bottom:0}
.chrome>*{pointer-events:auto}

.brand{display:inline-flex;align-items:center;gap:13px;text-decoration:none;font-size:11.5px;font-weight:500;letter-spacing:.44em;text-transform:uppercase}
.brand svg{width:27px;height:27px;overflow:visible;transition:transform 1.1s var(--ease-soft)}
.brand:hover svg{transform:rotate(140deg)}
.brand circle,.brand ellipse{fill:none;stroke:currentColor;stroke-width:1}
.brand .brand__star{fill:currentColor;stroke:none}

.controls{display:flex;gap:10px}
.chip{
  display:inline-flex;align-items:center;gap:10px;height:38px;padding:0 17px;border-radius:999px;
  border:1px solid rgb(var(--ink-rgb)/.2);font-size:10.5px;font-weight:500;letter-spacing:.24em;text-transform:uppercase;
  transition:border-color .4s,background .4s,transform .5s var(--ease-soft);
}
.chip:hover{border-color:rgb(var(--ink-rgb)/.55)}
.chip:active{transform:scale(.96)}
.chip[aria-pressed="true"]{background:rgb(var(--ink-rgb)/.1);border-color:rgb(var(--ink-rgb)/.5)}
.chip__icon--drift{position:relative;width:12px;height:12px;display:grid;place-items:center}
.chip__icon--drift i{width:5px;height:5px;border-radius:50%;background:currentColor;transition:transform .4s}
.chip__icon--drift::after{content:'';position:absolute;inset:0;border-radius:50%;border:1px solid currentColor;opacity:.4;transform:scale(.7);transition:transform .6s var(--ease-soft),opacity .6s}
.chip[aria-pressed="true"] .chip__icon--drift i{transform:scale(.55)}
.chip[aria-pressed="true"] .chip__icon--drift::after{transform:scale(1);opacity:1;animation:pulse 2.4s ease-in-out infinite}
@keyframes pulse{50%{transform:scale(1.7);opacity:0}}
.eq{display:inline-flex;align-items:flex-end;gap:2px;height:12px}
.eq i{display:block;width:2px;height:3px;border-radius:1px;background:currentColor;transition:height .3s}
.chip[aria-pressed="true"] .eq i{animation:eq .9s ease-in-out infinite alternate}
.chip[aria-pressed="true"] .eq i:nth-child(2){animation-delay:-.35s}
.chip[aria-pressed="true"] .eq i:nth-child(3){animation-delay:-.6s}
.chip[aria-pressed="true"] .eq i:nth-child(4){animation-delay:-.15s}
@keyframes eq{from{height:3px}to{height:12px}}

.chapters{position:fixed;right:clamp(16px,2.4vw,38px);top:50%;transform:translateY(-50%);z-index:20}
.chapters ol{list-style:none;display:flex;flex-direction:column;gap:20px;padding-right:18px}
.chapters__track{position:absolute;right:0;top:9px;bottom:9px;width:1px;background:rgb(var(--ink-rgb)/.16)}
.chapters__track i{display:block;width:100%;height:100%;background:rgb(var(--ink-rgb)/.85);transform-origin:top;transform:scaleY(0)}
.chapters a{display:flex;align-items:center;justify-content:flex-end;gap:12px;text-decoration:none;opacity:.4;transition:opacity .5s}
.chapters a:hover,.chapters a.is-active{opacity:1}
.chapters .num{font-size:11px;font-weight:500;letter-spacing:.12em;font-variant-numeric:tabular-nums}
.chapters .name{
  font-family:var(--serif);font-style:italic;font-size:17px;line-height:1.2;max-width:0;opacity:0;overflow:hidden;white-space:nowrap;
  transition:max-width .8s var(--ease-soft),opacity .5s;
}
.chapters a.is-active .name,.chapters a:hover .name{max-width:150px;opacity:1}

.readout{display:flex;align-items:center;gap:14px;font-size:10.5px;letter-spacing:.22em;text-transform:uppercase;opacity:.72;font-variant-numeric:tabular-nums;white-space:nowrap}
.readout i{width:1px;height:10px;background:currentColor;opacity:.45}
.counter{display:flex;align-items:baseline;gap:8px;font-size:10.5px;letter-spacing:.22em;opacity:.9}
.counter #cur{font-family:var(--serif);font-style:italic;font-size:29px;letter-spacing:0;line-height:1}
.counter .of{opacity:.6}
.hint{display:flex;flex-direction:column;align-items:center;gap:12px;font-size:10px;letter-spacing:.38em;text-transform:uppercase;text-decoration:none;opacity:.85}
.hint i{display:block;position:relative;width:1px;height:34px;background:rgb(var(--ink-rgb)/.25);overflow:hidden}
.hint i::after{content:'';position:absolute;left:0;top:-100%;width:100%;height:100%;background:rgb(var(--ink-rgb));animation:hint 2.4s cubic-bezier(.65,0,.35,1) infinite}
@keyframes hint{to{top:100%}}

/* ───────── chapters ───────── */
main{position:relative;z-index:5}
.chapter{
  --sec-ink:238 241 250;
  position:relative;min-height:100vh;min-height:100svh;display:flex;align-items:center;overflow:hidden;
  padding:clamp(96px,15vh,150px) clamp(24px,8vw,150px);color:rgb(var(--sec-ink));
}
.chapter[data-chapter="0"]{--accent:#9ad8ff;--glow:rgba(90,170,255,.5)}
.chapter[data-chapter="1"]{--accent:#7dffd0;--glow:rgba(60,255,180,.42)}
.chapter[data-chapter="2"]{--accent:#ffb27a;--glow:rgba(255,120,50,.5)}
.chapter[data-chapter="3"]{--accent:#ff9fd2;--glow:rgba(255,90,180,.5)}
.chapter[data-chapter="4"]{--sec-ink:46 28 50;--accent:#a83a5e;--glow:rgba(255,190,120,0)}
.chapter--right{justify-content:flex-end;padding-right:clamp(24px,11vw,200px)}
.chapter--center{justify-content:center;text-align:center}
.chapter__inner{position:relative;width:100%;max-width:1280px;margin-right:auto;will-change:transform,opacity}
.chapter--right .chapter__inner{margin-right:0;margin-left:auto}
.chapter--center .chapter__inner{display:flex;flex-direction:column;align-items:center;margin:0 auto}

.eyebrow{
  display:flex;align-items:center;gap:16px;margin-bottom:clamp(16px,3vh,34px);
  font-size:11px;font-weight:500;letter-spacing:.36em;text-transform:uppercase;opacity:.9;
}
.eyebrow .num{font-family:var(--serif);font-style:italic;font-size:19px;letter-spacing:0;text-transform:none}
.eyebrow .rule{width:58px;height:1px;background:currentColor;opacity:.55;transform-origin:left;transform:scaleX(0);transition:transform 1.3s var(--ease-soft) .25s}
.is-visible .eyebrow .rule{transform:scaleX(1)}
.chapter--center .eyebrow{justify-content:center}
.chapter--center .eyebrow .rule{transform-origin:center}

.title{
  font-family:var(--serif);font-weight:300;line-height:1;
  font-size:clamp(2.5rem,min(10.4vw,17vh),11rem);letter-spacing:-.022em;margin-left:-.04em;
  text-shadow:0 4px 70px rgba(0,0,0,.32);
}
.chapter[data-chapter="4"] .title{text-shadow:none}
.chapter--center .title{margin-left:0}
.line{display:block;overflow:hidden;padding:.16em .14em .24em 0;margin:-.16em -.14em -.24em 0}
.line-inner{display:block}
.word{display:inline-block;white-space:nowrap}
.char,.word.acc{
  display:inline-block;opacity:0;filter:blur(10px);
  transform:translate3d(0,112%,0) rotate(5deg);
  transition:transform 1.3s var(--ease-out),opacity .9s ease,filter 1s ease;
  transition-delay:calc(var(--i,0) * 32ms);
}
.word.acc{font-style:italic;font-weight:300;color:var(--accent);text-shadow:0 0 60px var(--glow)}
.is-visible .char,.is-visible .word.acc{opacity:1;filter:blur(0);transform:none}

.meta{
  display:grid;grid-template-columns:minmax(0,36ch) minmax(0,1fr);gap:clamp(22px,5vw,80px);align-items:end;
  margin-top:clamp(26px,5vh,56px);max-width:900px;
}
.lede{font-family:var(--serif);font-size:clamp(18px,1.55vw,24px);line-height:1.5;font-weight:400;opacity:.88;text-wrap:pretty}
.specs{
  display:grid;grid-template-columns:auto auto;gap:9px 28px;justify-content:start;align-self:end;
  border-left:1px solid rgb(var(--sec-ink)/.22);padding-left:24px;
  font-size:10.5px;letter-spacing:.18em;text-transform:uppercase;
}
.specs dt{opacity:.55}
.specs dd{font-weight:500;font-variant-numeric:tabular-nums}
.chapter--center .meta{grid-template-columns:1fr;justify-items:center;text-align:center;max-width:46ch}
.chapter--center .specs{grid-auto-flow:column;grid-template-rows:auto auto;grid-template-columns:none;gap:8px 44px;justify-content:center;border-left:0;padding-left:0;text-align:center}

.cta{
  position:relative;display:inline-flex;align-items:center;gap:18px;margin-top:clamp(26px,5vh,52px);
  text-align:left;text-decoration:none;
}
.cta__orb{
  position:relative;flex:none;width:66px;height:66px;border-radius:50%;display:grid;place-items:center;overflow:hidden;
  border:1px solid rgb(var(--sec-ink)/.38);
  transition:transform .55s var(--ease-soft),border-color .5s,color .5s;
}
.cta__orb::before{content:'';position:absolute;inset:0;border-radius:50%;background:var(--accent);transform:scale(0);transition:transform .65s var(--ease-soft)}
.cta__orb svg{position:relative;width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round;transition:transform .65s var(--ease-soft)}
.cta:hover .cta__orb{border-color:var(--accent);color:#07070d}
.chapter[data-chapter="4"] .cta:hover .cta__orb{color:#fff5e8}
.cta:hover .cta__orb::before{transform:scale(1)}
.cta:hover .cta__orb svg{transform:translateY(3px)}
.cta--up:hover .cta__orb svg{transform:translateY(-3px)}
.cta__label{display:block;font-size:11px;font-weight:500;letter-spacing:.27em;text-transform:uppercase}
.cta__sub{display:block;margin-top:5px;font-family:var(--serif);font-style:italic;font-size:16px;opacity:.7}
.cta-row{display:flex;flex-wrap:wrap;justify-content:center;gap:8px clamp(24px,4vw,56px)}

.ghost{
  position:absolute;z-index:-1;pointer-events:none;user-select:none;will-change:transform;
  font-family:var(--serif);font-style:italic;font-weight:300;line-height:.8;
  font-size:clamp(260px,68vh,760px);color:transparent;-webkit-text-stroke:1px rgb(var(--sec-ink)/.14);
}
.chapter--left .ghost{right:4vw;bottom:7vh}
.chapter--right .ghost{left:3vw;bottom:5vh}
.chapter--center .ghost{left:50%;top:50%;margin:-.4em 0 0 -.3em;font-size:clamp(300px,86vh,900px)}

/* reveal */
[data-reveal]{
  opacity:0;filter:blur(8px);transform:translate3d(0,26px,0);
  transition:opacity 1.1s ease,transform 1.3s var(--ease-out),filter 1.1s ease;
  transition-delay:calc(var(--d,0) * 1ms + 420ms);
}
.is-visible [data-reveal]{opacity:1;filter:blur(0);transform:none}

/* ───────── cursor ───────── */
.cursor{position:fixed;left:0;top:0;z-index:60;pointer-events:none;opacity:0;transition:opacity .4s}
.has-cursor .cursor.is-on{opacity:1}
.cursor__ring,.cursor__dot{position:absolute;left:0;top:0;will-change:transform}
.cursor__ring i{
  position:absolute;left:-17px;top:-17px;width:34px;height:34px;border-radius:50%;
  border:1px solid rgb(var(--ink-rgb)/.6);background:rgb(var(--ink-rgb)/0);
  transition:transform .5s var(--ease-soft),background .4s,border-color .4s;
}
.cursor__dot{left:-2px;top:-2px;width:4px;height:4px;border-radius:50%;background:rgb(var(--ink-rgb));transition:opacity .3s}
.cursor.is-hover .cursor__ring i{transform:scale(1.75);background:rgb(var(--ink-rgb)/.1)}
.cursor.is-hover .cursor__dot{opacity:0}
.cursor.is-down .cursor__ring i{transform:scale(.8)}
.has-cursor,.has-cursor *{cursor:none !important}

/* ───────── preloader ───────── */
.preloader{
  position:fixed;inset:0;z-index:100;display:grid;place-items:center;background:#04050d;color:#eef1fa;
  transition:opacity 1.2s ease,visibility 1.2s;
}
.preloader.is-done{opacity:0;visibility:hidden}
.preloader__inner{display:flex;flex-direction:column;align-items:center;gap:26px}
.preloader__mark{font-family:var(--serif);font-weight:300;font-size:clamp(26px,4vw,52px);letter-spacing:.5em;margin-right:-.5em;animation:breathe 2.2s ease-in-out infinite alternate}
.preloader__bar{width:170px;height:1px;background:rgba(255,255,255,.14);overflow:hidden}
.preloader__bar span{display:block;height:100%;background:#fff;transform-origin:left;animation:load 1.5s cubic-bezier(.6,0,.2,1) forwards}
@keyframes load{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes breathe{from{opacity:.35}to{opacity:1}}

/* ───────── responsive ───────── */
@media (max-width:1100px){ .chapters .name{display:none} }
@media (max-width:820px){
  .chapters{display:none}
  .chrome{height:70px}
  .chip__label{display:none}
  .chip{padding:0 13px}
  .readout #coords,.readout i{display:none}
  .meta{grid-template-columns:1fr}
  .specs{border-left:0;padding-left:0}
  .chapter--center .specs{grid-auto-flow:row;grid-template-columns:auto auto;grid-template-rows:none}
  .ghost{opacity:.7}
  .cta-row{flex-direction:column;align-items:center;gap:0}
  .chapter{padding-left:24px;padding-right:24px}
  .chapter--right{padding-right:24px}
}
@media (max-height:760px){
  .chapter{padding-top:84px;padding-bottom:84px}
  .title{font-size:clamp(2.3rem,min(10.4vw,15.5vh),11rem)}
  .eyebrow{margin-bottom:14px}
  .meta{margin-top:22px}
  .cta{margin-top:22px}
  .cta__orb{width:58px;height:58px}
  .lede{font-size:18px}
}
@media (prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  .char,.word.acc,[data-reveal]{transition-duration:.01s !important;transition-delay:0s !important;filter:none !important}
  .grain,.hint i::after,.preloader__mark{animation:none}
}
</style>
<noscript><style>.preloader{display:none}</style></noscript>
</head>
<body>

<canvas id="gl" aria-hidden="true"></canvas>
<canvas id="fx" aria-hidden="true"></canvas>
<div class="grain" aria-hidden="true"></div>
<div class="progress" aria-hidden="true"><i id="progressBar"></i></div>

<header class="chrome chrome--top">
  <a class="brand" href="#c1" aria-label="Vesper — back to the beginning">
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="6.2"/>
      <ellipse cx="16" cy="16" rx="14" ry="5.4" transform="rotate(-24 16 16)"/>
      <circle class="brand__star" cx="28.4" cy="10.6" r="1.5"/>
    </svg>
    <span>Vesper</span>
  </a>
  <div class="controls">
    <button class="chip" id="driftBtn" type="button" aria-pressed="false" aria-label="Toggle automatic drift">
      <span class="chip__icon chip__icon--drift" aria-hidden="true"><i></i></span>
      <span class="chip__label">Drift</span>
    </button>
    <button class="chip" id="soundBtn" type="button" aria-pressed="false" aria-label="Toggle ambient sound">
      <span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
      <span class="chip__label">Sound</span>
    </button>
  </div>
</header>

<nav class="chapters" aria-label="Chapters">
  <ol>
    <li><a href="#c1" class="is-active"><span class="name">Stillness</span><span class="num">01</span></a></li>
    <li><a href="#c2"><span class="name">Aurora</span><span class="num">02</span></a></li>
    <li><a href="#c3"><span class="name">Ember</span><span class="num">03</span></a></li>
    <li><a href="#c4"><span class="name">Bloom</span><span class="num">04</span></a></li>
    <li><a href="#c5"><span class="name">Dawn</span><span class="num">05</span></a></li>
  </ol>
  <span class="chapters__track" aria-hidden="true"><i id="chaptersFill"></i></span>
</nav>

<main>
  <section class="chapter chapter--left" id="c1" data-chapter="0">
    <span class="ghost" aria-hidden="true">I</span>
    <div class="chapter__inner">
      <p class="eyebrow" data-reveal><span class="num">I</span><span class="rule"></span><span>Stillness</span></p>
      <h1 class="title" data-split>
        <span class="line"><span class="line-inner">The Quiet</span></span>
        <span class="line"><span class="line-inner">Between <em>Stars</em></span></span>
      </h1>
      <div class="meta">
        <p class="lede" data-reveal style="--d:250">Before the first breath of light, everything is already there — weightless, patient, and impossibly near.</p>
        <dl class="specs" data-reveal style="--d:400">
          <dt>Darkness</dt><dd>99.98%</dd>
          <dt>Stars</dt><dd>4,096</dd>
          <dt>Silence</dt><dd>∞</dd>
        </dl>
      </div>
      <a class="cta" href="#c2" data-magnetic data-reveal style="--d:550">
        <span class="cta__orb"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M5.5 13.5 12 20l6.5-6.5"/></svg></span>
        <span><span class="cta__label">Begin the descent</span><span class="cta__sub">Chapter II — Aurora</span></span>
      </a>
    </div>
  </section>

  <section class="chapter chapter--right" id="c2" data-chapter="1">
    <span class="ghost" aria-hidden="true">II</span>
    <div class="chapter__inner">
      <p class="eyebrow" data-reveal><span class="num">II</span><span class="rule"></span><span>Aurora</span></p>
      <h2 class="title" data-split>
        <span class="line"><span class="line-inner">Light That</span></span>
        <span class="line"><span class="line-inner">Learns to <em>Dance</em></span></span>
      </h2>
      <div class="meta">
        <p class="lede" data-reveal style="--d:250">Curtains of colour fold and unfold across the dark. No two skies are ever the same, and no moment ever returns.</p>
        <dl class="specs" data-reveal style="--d:400">
          <dt>Altitude</dt><dd>110 km</dd>
          <dt>Wavelength</dt><dd>557.7 nm</dd>
          <dt>Solar wind</dt><dd>400 km/s</dd>
        </dl>
      </div>
    </div>
  </section>

  <section class="chapter chapter--left" id="c3" data-chapter="2">
    <span class="ghost" aria-hidden="true">III</span>
    <div class="chapter__inner">
      <p class="eyebrow" data-reveal><span class="num">III</span><span class="rule"></span><span>Ember</span></p>
      <h2 class="title" data-split>
        <span class="line"><span class="line-inner">The Last Warmth</span></span>
        <span class="line"><span class="line-inner">of <em>Dusk</em></span></span>
      </h2>
      <div class="meta">
        <p class="lede" data-reveal style="--d:250">Somewhere below the horizon the day is still burning. Hold the glow a little longer — it was never meant to last.</p>
        <dl class="specs" data-reveal style="--d:400">
          <dt>Temperature</dt><dd>1,900 K</dd>
          <dt>Last light</dt><dd>00:07:42</dd>
          <dt>Azimuth</dt><dd>284°</dd>
        </dl>
      </div>
    </div>
  </section>

  <section class="chapter chapter--right" id="c4" data-chapter="3">
    <span class="ghost" aria-hidden="true">IV</span>
    <div class="chapter__inner">
      <p class="eyebrow" data-reveal><span class="num">IV</span><span class="rule"></span><span>Bloom</span></p>
      <h2 class="title" data-split>
        <span class="line"><span class="line-inner">Where the Dark</span></span>
        <span class="line"><span class="line-inner">Begins to <em>Blossom</em></span></span>
      </h2>
      <div class="meta">
        <p class="lede" data-reveal style="--d:250">Out of stillness, a slow and sudden flowering — violet, rose, and the hush of something becoming.</p>
        <dl class="specs" data-reveal style="--d:400">
          <dt>Hue</dt><dd>312°</dd>
          <dt>Petals</dt><dd>∞</dd>
          <dt>Bloom</dt><dd>00:00:01</dd>
        </dl>
      </div>
    </div>
  </section>

  <section class="chapter chapter--center" id="c5" data-chapter="4">
    <span class="ghost" aria-hidden="true">V</span>
    <div class="chapter__inner">
      <p class="eyebrow" data-reveal><span class="num">V</span><span class="rule"></span><span>Dawn</span></p>
      <h2 class="title" data-split>
        <span class="line"><span class="line-inner">Everything</span></span>
        <span class="line"><span class="line-inner">Starts <em>Again</em></span></span>
      </h2>
      <div class="meta">
        <p class="lede" data-reveal style="--d:250">The night was only ever the prelude. Step into the light — it has been waiting for you all along.</p>
        <dl class="specs" data-reveal style="--d:400">
          <dt>First light</dt><dd>05:48</dd>
          <dt>Azimuth</dt><dd>71°</dd>
          <dt>Chance of rain</dt><dd>0%</dd>
        </dl>
      </div>
      <div class="cta-row" data-reveal style="--d:550">
        <button class="cta" id="saveBtn" type="button" data-magnetic>
          <span class="cta__orb"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3.2l1.5-2.4h6.6L16.8 8H20v11H4z"/><circle cx="12" cy="13.2" r="3.3"/></svg></span>
          <span><span class="cta__label" id="saveLabel">Save this moment</span><span class="cta__sub">Download a still, exactly as it is now</span></span>
        </button>
        <a class="cta cta--up" href="#c1" data-magnetic>
          <span class="cta__orb"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V4M5.5 10.5 12 4l6.5 6.5"/></svg></span>
          <span><span class="cta__label">Return to the beginning</span><span class="cta__sub">Chapter I — Stillness</span></span>
        </a>
      </div>
    </div>
  </section>
</main>

<footer class="chrome chrome--bottom">
  <div class="readout" aria-hidden="true"><span id="clock">00:00:00</span><i></i><span id="coords">00.00° N · 00.00° E</span></div>
  <a class="hint" id="hint" href="#c2"><span>Scroll</span><i></i></a>
  <div class="counter" aria-hidden="true"><span id="cur">01</span><span class="of">/ 05</span></div>
</footer>

<div class="cursor" id="cursor" aria-hidden="true">
  <div class="cursor__ring" id="cRing"><i></i></div>
  <div class="cursor__dot" id="cDot"></div>
</div>

<div class="preloader" id="preloader" aria-hidden="true">
  <div class="preloader__inner">
    <div class="preloader__mark">VESPER</div>
    <div class="preloader__bar"><span></span></div>
  </div>
</div>

<!-- ───────── sky shader ───────── -->
<script type="x-shader/x-fragment" id="frag">
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_scroll;
uniform vec3 u_c0;
uniform vec3 u_c1;
uniform vec3 u_c2;
uniform vec3 u_c3;
uniform float u_light;
uniform float u_aurora;
uniform float u_nebula;
uniform float u_seed;

float hash21(vec2 p){
  vec3 p3 = fract(vec3(p.xyx) * .1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3. - 2. * f);
  float a = hash21(i), b = hash21(i + vec2(1., 0.));
  float c = hash21(i + vec2(0., 1.)), d = hash21(i + vec2(1., 1.));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
const mat2 ROT = mat2(.8, .6, -.6, .8);
float fbm4(vec2 p){
  float v = 0., a = .5;
  for(int i = 0; i < 4; i++){ v += a * noise(p); p = ROT * p * 2.03 + vec2(11.7, 5.3); a *= .5; }
  return v;
}
float fbm3(vec2 p){
  float v = 0., a = .5;
  for(int i = 0; i < 3; i++){ v += a * noise(p); p = ROT * p * 2.03 + vec2(11.7, 5.3); a *= .5; }
  return v;
}
float starfield(vec2 p, float t){
  vec2 g = floor(p * 70.), f = fract(p * 70.) - .5;
  float h = hash21(g);
  vec2 o = vec2(hash21(g + 3.1), hash21(g + 7.7)) - .5;
  float d = length(f - o * .7);
  float s = smoothstep(.1, 0., d) * step(.93, h);
  return s * (.55 + .45 * sin(t * 1.7 + h * 90.));
}
vec3 aurora(vec2 p, float t){
  vec3 col = vec3(0.);
  for(int i = 0; i < 3; i++){
    float fi = float(i);
    vec2 q = p + vec2(fi * 1.37, 0.);
    float n = fbm4(vec2(q.x * 1.1 + fi * 13.1 + u_seed, t * .045 + fi * 4.7));
    float y0 = -.32 + .5 * n + .05 * fi;
    float d = q.y - y0;
    float up = exp(-max(d, 0.) * (3.4 + fi * 1.2));
    float dn = exp(-max(-d, 0.) * 42.);
    float rays = fbm3(vec2(q.x * 7. + n * 4., q.y * 1.1 - t * .11 + fi * 3.3));
    rays = .35 + 1.3 * rays * rays;
    float I = up * dn * rays;
    float h = clamp(d * 2.4, 0., 1.);
    vec3 c = mix(u_c2, u_c3, smoothstep(0., .85, h + (rays - .6) * .3));
    col += c * I * (.55 - .13 * fi);
  }
  return col;
}
void main(){
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 p = (gl_FragCoord.xy - .5 * u_res) / u_res.y;
  float t = u_time;
  vec3 col = vec3(0.);

  if(u_light < .999){
    float g = smoothstep(.55, -.55, p.y);
    vec3 night = mix(u_c0, u_c1, g * g);
    night += u_c1 * .35 * exp(-(p.y + .5) * 3.2);

    vec2 q = p * 1.25 + u_seed;
    float n1 = fbm4(q + vec2(t * .012, -t * .009));
    float n2 = fbm4(q * 1.9 + vec2(-t * .016, t * .011) + n1 * 1.4 + u_seed * 1.3);
    float neb = smoothstep(.28, .72, n1 * n2 * 2.2);
    night += mix(u_c3, u_c2, n2) * neb * .45 * u_nebula;

    night += aurora(p, t) * u_aurora;
    night += vec3(.9, .95, 1.) * starfield(p + vec2(0., u_scroll * .06), t) * .9;

    float md = length(p - u_mouse);
    night += u_c2 * .1 * exp(-md * 3.);

    vec2 v = uv - .5;
    night *= 1. - dot(v, v) * .75;
    col = 1. - exp(-night * 1.25);
  }

  if(u_light > .001){
    float y = p.y + .5;
    vec3 dawn = mix(u_c1, u_c0, smoothstep(.15, 1., y));
    dawn = mix(u_c3, dawn, smoothstep(-.1, .45, y));

    vec2 sp = p - vec2(0., -.12);
    float sd = length(sp * vec2(.75, 1.5));
    dawn += u_c2 * (.42 * exp(-sd * 2.6) + .55 * exp(-sd * 8.));

    vec2 cq = p * vec2(1.1, 2.8) + vec2(t * .018, 0.) + u_seed;
    float c1 = fbm4(cq);
    float c2 = fbm4(cq * 2.1 + vec2(-t * .025, c1 * 1.2));
    float cl = smoothstep(.38, .78, c1 * .55 + c2 * .5);
    vec3 cloud = mix(vec3(1., .985, .97), u_c2, smoothstep(.2, .9, c2) * .45);
    dawn = mix(dawn, cloud, cl * .62);

    vec2 v2 = uv - .5;
    dawn *= 1. - dot(v2, v2) * .35;
    col = u_light < .999 ? mix(col, dawn, u_light) : dawn;
  }

  col += (hash21(gl_FragCoord.xy + fract(t) * 61.) - .5) / 255. * 1.6;
  gl_FragColor = vec4(col, 1.);
}
</script>

<script>
(() => {
'use strict';

/* ───────── helpers ───────── */
const root = document.documentElement;
const $ = (s, el) => (el || document).querySelector(s);
const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = t => t * t * (3 - 2 * t);
const sstep = (a, b, x) => smooth(clamp((x - a) / (b - a), 0, 1));
const mod = (a, n) => ((a % n) + n) % n;
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const TAU = Math.PI * 2;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
if (fine) root.classList.add('has-cursor');

/* ───────── the five movements ───────── */
const CH = [
  { name:'Stillness', c0:'#04050d', c1:'#0b1a3c', c2:'#46c2d6', c3:'#3b5bff', accent:'#9ad8ff', ink:'#eef1fa', aurora:.55, nebula:.55, light:0, seed:0,    speed:1.0,  stars:1   },
  { name:'Aurora',    c0:'#02080f', c1:'#06302f', c2:'#3dffb0', c3:'#a45cff', accent:'#7dffd0', ink:'#eef6f3', aurora:1.0, nebula:.35, light:0, seed:3.7,  speed:1.25, stars:.8  },
  { name:'Ember',     c0:'#0c0307', c1:'#5a1608', c2:'#ff7a2b', c3:'#ff2e63', accent:'#ffb27a', ink:'#fcf0e8', aurora:.75, nebula:.85, light:0, seed:8.1,  speed:1.0,  stars:.55 },
  { name:'Bloom',     c0:'#090314', c1:'#2c0b40', c2:'#ff5fb7', c3:'#8a5cff', accent:'#ff9fd2', ink:'#f8eefa', aurora:.85, nebula:.7,  light:0, seed:12.4, speed:1.1,  stars:.75 },
  { name:'Dawn',      c0:'#8fb0e6', c1:'#f7c6b4', c2:'#ffd08a', c3:'#fff1e0', accent:'#5a3560', ink:'#2e1c32', aurora:0,   nebula:0,   light:1, seed:16.9, speed:1.0,  stars:0   }
].map(c => ({ ...c, c0:hex(c.c0), c1:hex(c.c1), c2:hex(c.c2), c3:hex(c.c3), accent:hex(c.accent), ink:hex(c.ink) }));

const CHORDS = [
  [73.42, 110.00, 146.83, 174.61, 220.00, 329.63],
  [58.27,  87.31, 116.54, 146.83, 174.61, 261.63],
  [49.00,  73.42,  98.00, 116.54, 146.83, 220.00],
  [65.41,  98.00, 130.81, 164.81, 196.00, 293.66],
  [87.31, 130.81, 174.61, 220.00, 261.63, 392.00]
];

/* ───────── elements ───────── */
const glc = $('#gl'), fx = $('#fx'), ctx = fx.getContext('2d');
const sections = $$('.chapter');
const inners = sections.map(s => $('.chapter__inner', s));
const ghosts = sections.map(s => $('.ghost', s));
const navLinks = $$('.chapters a');
const progressBar = $('#progressBar'), chaptersFill = $('#chaptersFill');
const clockEl = $('#clock'), coordsEl = $('#coords'), hintEl = $('#hint'), curEl = $('#cur');
const cursor = $('#cursor'), cRing = $('#cRing'), cDot = $('#cDot');
const soundBtn = $('#soundBtn'), driftBtn = $('#driftBtn'), saveBtn = $('#saveBtn'), saveLabel = $('#saveLabel');
const preloader = $('#preloader');

/* ───────── state ───────── */
let W = innerWidth, H = innerHeight, DPR = 1, glScale = 1;
let time = 0, sim = 0, last = performance.now();
let pos = 0, sPos = 0, active = 0, lastClock = 0, lastCoords = 0, lastInk = '', lastGrad = '';
let tops = [], centers = [], heights = [];
let drift = false, driftState = 'run', driftT = 0, pendingCapture = false;
let gl = null, glOK = false;
const U = {};
const m = { x: W / 2, y: H / 2, active: false };
const me = { x: W / 2, y: H / 2 };
const cr = { x: W / 2, y: H / 2 };
const P = { c0:CH[0].c0, c1:CH[0].c1, c2:CH[0].c2, c3:CH[0].c3, accent:CH[0].accent, ink:CH[0].ink,
            aurora:0, nebula:0, light:0, seed:0, speed:1, stars:1 };

/* ───────── split type ───────── */
$$('[data-split]').forEach(title => {
  let n = 0;
  $$('.line-inner', title).forEach(line => {
    const frag = document.createDocumentFragment();
    Array.from(line.childNodes).forEach(node => {
      if (node.nodeType === 3) {
        node.textContent.split(/(\s+)/).forEach(tok => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'word';
          Array.from(tok).forEach(ch => {
            const c = document.createElement('span'); c.className = 'char'; c.textContent = ch;
            c.style.setProperty('--i', n++); w.appendChild(c);
          });
          frag.appendChild(w);
        });
      } else if (node.nodeType === 1) {
        const w = document.createElement('span'); w.className = 'word acc'; w.textContent = node.textContent;
        w.style.setProperty('--i', n++); frag.appendChild(w);
      }
    });
    line.textContent = ''; line.appendChild(frag);
  });
});

/* ───────── reveal on enter ───────── */
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('is-visible'); });
  }, { threshold: .15, rootMargin: '0px 0px -8% 0px' });
  sections.slice(1).forEach(s => io.observe(s));
} else {
  sections.forEach(s => s.classList.add('is-visible'));
}

/* ───────── WebGL sky ───────── */
function initGL() {
  try {
    const opts = { antialias:false, alpha:false, depth:false, stencil:false, powerPreference:'high-performance' };
    gl = glc.getContext('webgl', opts) || glc.getContext('experimental-webgl', opts);
    if (!gl) return;
    const sh = (type, src) => {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    };
    const p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }'));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, $('#frag').textContent));
    gl.bindAttribLocation(p, 0, 'a');
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    gl.useProgram(p);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    ['u_res','u_time','u_mouse','u_scroll','u_c0','u_c1','u_c2','u_c3','u_light','u_aurora','u_nebula','u_seed']
      .forEach(n => U[n] = gl.getUniformLocation(p, n));
    glOK = true;
  } catch (e) { console.warn('WebGL unavailable — using gradient fallback.', e); glOK = false; }
}
function resizeGL() {
  glc.width = Math.max(2, Math.round(W * glScale));
  glc.height = Math.max(2, Math.round(H * glScale));
  if (gl) gl.viewport(0, 0, glc.width, glc.height);
}

/* ───────── stars & particles ───────── */
let stars = [], dust = [], shots = [], nextShot = 4;
const glow = document.createElement('canvas'); glow.width = glow.height = 128;
{
  const g = glow.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.1, 'rgba(255,255,255,.6)');
  gr.addColorStop(.35, 'rgba(255,255,255,.14)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const lg = g.createLinearGradient(0, 0, 128, 0);
  lg.addColorStop(0, 'rgba(255,255,255,0)'); lg.addColorStop(.5, 'rgba(255,255,255,.85)'); lg.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = lg; g.fillRect(0, 63.2, 128, 1.6);
  const lg2 = g.createLinearGradient(0, 0, 0, 128);
  lg2.addColorStop(0, 'rgba(255,255,255,0)'); lg2.addColorStop(.5, 'rgba(255,255,255,.85)'); lg2.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = lg2; g.fillRect(63.2, 0, 1.6, 128);
}
function initStars() {
  const n = Math.round(clamp(W * H / 7000, 110, 320));
  stars = [];
  for (let i = 0; i < n; i++) {
    const z = Math.random();
    stars.push({
      x: Math.random(), y: Math.random(), z: .15 + .85 * z * z,
      r: .35 + Math.random() * Math.random() * 1.5, a: .35 + Math.random() * .65,
      ph: Math.random() * TAU, sp: .5 + Math.random() * 2.2, big: Math.random() < .04
    });
  }
}
function spawnShot() {
  const dir = Math.random() < .5 ? 1 : -1;
  shots.push({
    x: W * (.12 + Math.random() * .76), y: H * Math.random() * .42,
    ang: (dir > 0 ? .38 : Math.PI - .38) + (Math.random() - .5) * .3,
    sp: H * (.8 + Math.random() * .7), len: 100 + Math.random() * 150,
    life: 0, max: .65 + Math.random() * .55
  });
}

function drawFX(dt, sy) {
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.clearRect(0, 0, W, H);
  const sa = P.stars;
  const ox = (me.x - W / 2) / W * 46, oy = (me.y - H / 2) / H * 46;
  const cx = me.x, cy = me.y;
  const linkR = clamp(Math.min(W, H) * .17, 110, 190);
  const near = [];

  if (sa > .01) {
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = '#fff';
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const px = mod(s.x * W - ox * s.z, W);
      const py = mod(s.y * H - oy * s.z - sy * .09 * s.z, H);
      const tw = .62 + .38 * Math.sin(time * s.sp + s.ph);
      const a = s.a * tw * sa;
      if (a < .02) continue;
      const dx = px - cx, dy = py - cy, d2 = dx * dx + dy * dy;
      if (d2 < linkR * linkR) near.push(px, py, Math.sqrt(d2));
      ctx.globalAlpha = a;
      ctx.beginPath(); ctx.arc(px, py, s.r * (.55 + .75 * s.z), 0, TAU); ctx.fill();
      if (s.big) {
        const R = (10 + 22 * s.z) * (.7 + .3 * tw);
        ctx.globalAlpha = a * .6; ctx.drawImage(glow, px - R, py - R, R * 2, R * 2);
      }
    }

    /* constellations around the pointer */
    if (near.length) {
      ctx.lineWidth = .7; ctx.strokeStyle = rgb(P.accent);
      const span = linkR * .62;
      for (let i = 0; i < near.length; i += 3) {
        const x = near[i], y = near[i + 1], d = near[i + 2];
        ctx.globalAlpha = (1 - d / linkR) * .5 * sa;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, y); ctx.stroke();
        for (let j = i + 3; j < near.length; j += 3) {
          const x2 = near[j], y2 = near[j + 1], dd = Math.hypot(x - x2, y - y2);
          if (dd < span) {
            ctx.globalAlpha = (1 - dd / span) * .34 * sa * (1 - d / linkR);
            ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2); ctx.stroke();
          }
        }
      }
    }

    /* shooting stars */
    if (time > nextShot) { if (sa > .35) spawnShot(); nextShot = time + 5 + Math.random() * 9; }
    for (let i = shots.length - 1; i >= 0; i--) {
      const s = shots[i]; s.life += dt;
      if (s.life >= s.max) { shots.splice(i, 1); continue; }
      const k = s.life / s.max, cs = Math.cos(s.ang), sn = Math.sin(s.ang);
      const hx = s.x + cs * s.sp * s.life, hy = s.y + sn * s.sp * s.life;
      const L = s.len * Math.min(1, s.life / .16);
      const tx = hx - cs * L, ty = hy - sn * L;
      const a = Math.sin(Math.PI * k) * sa;
      const gr = ctx.createLinearGradient(hx, hy, tx, ty);
      gr.addColorStop(0, `rgba(255,255,255,${a})`); gr.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.globalAlpha = 1; ctx.strokeStyle = gr; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(tx, ty); ctx.stroke();
      ctx.globalAlpha = a * .9; ctx.drawImage(glow, hx - 12, hy - 12, 24, 24);
    }
  }

  /* stardust */
  ctx.globalCompositeOperation = P.light < .5 ? 'lighter' : 'source-over';
  const drag = Math.pow(.18, dt);
  for (let i = dust.length - 1; i >= 0; i--) {
    const p = dust[i]; p.life += dt;
    if (p.life >= p.max) { dust.splice(i, 1); continue; }
    p.vx *= drag; p.vy = p.vy * drag + 14 * dt;
    p.x += p.vx * dt; p.y += p.vy * dt;
    const k = 1 - p.life / p.max;
    ctx.globalAlpha = k * .85; ctx.fillStyle = p.c;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (.4 + .6 * k), 0, TAU); ctx.fill();
  }
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
}

/* ───────── layout ───────── */
function measure() {
  const sy = window.scrollY || 0;
  tops = sections.map(s => Math.round(s.getBoundingClientRect().top + sy));
  heights = sections.map(s => s.offsetHeight);
  centers = sections.map((s, k) => tops[k] + heights[k] / 2);
}
function resize() {
  W = Math.max(320, innerWidth); H = Math.max(320, innerHeight);
  DPR = Math.min(devicePixelRatio || 1, 2);
  resizeGL();
  fx.width = Math.round(W * DPR); fx.height = Math.round(H * DPR);
  measure(); initStars();
}
function getPos(sy) {
  const n = tops.length;
  if (!n || sy <= tops[0]) return 0;
  for (let k = 0; k < n - 1; k++) {
    if (sy < tops[k + 1]) return k + (sy - tops[k]) / Math.max(1, tops[k + 1] - tops[k]);
  }
  return n - 1;
}

/* ───────── ambient sound ───────── */
const Sound = {
  ctx:null, on:false, master:null, rev:null, voices:[], bellTimer:0, chord:0,
  init() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    const c = this.ctx = new AC();
    const master = this.master = c.createGain(); master.gain.value = 0;
    const comp = c.createDynamicsCompressor();
    comp.threshold.value = -20; comp.knee.value = 24; comp.ratio.value = 3;
    comp.attack.value = .02; comp.release.value = .4;
    master.connect(comp); comp.connect(c.destination);

    const len = Math.floor(c.sampleRate * 5.5);
    const ir = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch); let lp = 0;
      for (let i = 0; i < len; i++) { lp += ((Math.random() * 2 - 1) - lp) * .35; d[i] = lp * Math.pow(1 - i / len, 2.6) * 1.6; }
    }
    const conv = c.createConvolver(); conv.buffer = ir;
    const wet = c.createGain(); wet.gain.value = .6;
    conv.connect(wet); wet.connect(master); this.rev = conv;

    const bus = c.createGain(); bus.connect(master); bus.connect(conv);
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1500; lp.Q.value = .5; lp.connect(bus);

    const chord = CHORDS[this.chord];
    for (let i = 0; i < chord.length; i++) {
      const base = i < 2 ? .2 : (i < 4 ? .13 : .085);
      const g = c.createGain(); g.gain.value = base * .65;
      const lfo = c.createOscillator(); lfo.frequency.value = .04 + Math.random() * .09;
      const lg = c.createGain(); lg.gain.value = base * .4;
      lfo.connect(lg); lg.connect(g.gain); lfo.start();
      const oscs = [];
      [['sine', 0], ['triangle', 7], ['sine', -8]].forEach(([type, det]) => {
        const o = c.createOscillator(); o.type = type; o.frequency.value = chord[i];
        o.detune.value = det + Math.random() * 3 - 1.5;
        const og = c.createGain(); og.gain.value = type === 'triangle' ? .5 : .8;
        o.connect(og); og.connect(g); o.start(); oscs.push(o);
      });
      if (c.createStereoPanner) {
        const pn = c.createStereoPanner(); pn.pan.value = (Math.random() * 2 - 1) * .65;
        g.connect(pn); pn.connect(lp);
      } else g.connect(lp);
      this.voices.push(oscs);
    }

    /* a breath of air */
    const nb = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
    const nd = nb.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    const ns = c.createBufferSource(); ns.buffer = nb; ns.loop = true;
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 620; bp.Q.value = .8;
    const ng = c.createGain(); ng.gain.value = .016;
    const nl = c.createOscillator(); nl.frequency.value = .07;
    const nlg = c.createGain(); nlg.gain.value = 260;
    nl.connect(nlg); nlg.connect(bp.frequency); nl.start();
    ns.connect(bp); bp.connect(ng); ng.connect(bus); ns.start();
    return true;
  },
  toggle() {
    if (!this.ctx && !this.init()) return false;
    const c = this.ctx, t = c.currentTime;
    this.on = !this.on; clearTimeout(this.bellTimer);
    this.master.gain.cancelScheduledValues(t);
    if (this.on) {
      if (c.resume) c.resume();
      this.master.gain.setTargetAtTime(.55, t, 1.4);
      this.bellTimer = setTimeout(() => this.bell(), 1800);
    } else {
      this.master.gain.setTargetAtTime(0, t, .5);
      setTimeout(() => { if (!this.on && this.ctx) this.ctx.suspend(); }, 2600);
    }
    return this.on;
  },
  setChord(i) {
    this.chord = i;
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.voices.forEach((oscs, k) => oscs.forEach(o => o.frequency.setTargetAtTime(CHORDS[i][k], t, 1.4)));
  },
  bell() {
    const c = this.ctx; if (!c || !this.on) return;
    const t = c.currentTime, ch = CHORDS[this.chord];
    const f = ch[2 + (Math.random() * 4 | 0)] * (Math.random() < .6 ? 2 : 4);
    const mk = (freq, peak, dur) => {
      const o = c.createOscillator(), g = c.createGain();
      o.type = 'sine'; o.frequency.value = freq;
      g.gain.setValueAtTime(.0001, t);
      g.gain.exponentialRampToValueAtTime(peak, t + .015);
      g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      o.connect(g); g.connect(this.rev); o.start(t); o.stop(t + dur + .2);
    };
    mk(f, .07, 5); mk(f * 2.76, .012, 1.6);
    this.bellTimer = setTimeout(() => this.bell(), 2600 + Math.random() * 5200);
  }
};

/* ───────── interactions ───────── */
let lastPX = 0, lastPY = 0, hasLast = false;
addEventListener('pointermove', e => {
  const x = e.clientX, y = e.clientY;
  if (hasLast && dust.length < 90) {
    const dx = x - lastPX, dy = y - lastPY, d = Math.hypot(dx, dy);
    if (d > 6) {
      const n = Math.min(3, 1 + (d / 26 | 0));
      for (let i = 0; i < n; i++) {
        dust.push({ x: x + (Math.random() - .5) * 8, y: y + (Math.random() - .5) * 8,
          vx: -dx * .06 + (Math.random() - .5) * 40, vy: -dy * .06 + (Math.random() - .5) * 40,
          r: .6 + Math.random() * 1.3, life: 0, max: .7 + Math.random() * .9, c: rgb(P.accent) });
      }
    }
  }
  lastPX = x; lastPY = y; hasLast = true;
  if (e.pointerType !== 'touch') { m.x = x; m.y = y; m.active = true; cursor.classList.add('is-on'); }
}, { passive: true });
addEventListener('pointerup', e => { if (e.pointerType === 'touch') m.active = false; }, { passive: true });
addEventListener('pointercancel', () => { m.active = false; }, { passive: true });
document.addEventListener('mouseleave', () => cursor.classList.remove('is-on'));
addEventListener('mousedown', () => cursor.classList.add('is-down'));
addEventListener('mouseup', () => cursor.classList.remove('is-down'));
document.addEventListener('mouseover', e => {
  cursor.classList.toggle('is-hover', !!e.target.closest('a,button'));
});

$$('[data-magnetic]').forEach(el => {
  const orb = $('.cta__orb', el); if (!orb) return;
  el.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + orb.offsetLeft + orb.offsetWidth / 2);
    const y = e.clientY - (r.top + orb.offsetTop + orb.offsetHeight / 2);
    orb.style.transform = `translate3d(${x * .34}px,${y * .34}px,0)`;
  });
  el.addEventListener('pointerleave', () => { orb.style.transform = ''; });
});

soundBtn.addEventListener('click', () => {
  const on = Sound.toggle();
  soundBtn.setAttribute('aria-pressed', String(!!on));
});
function setDrift(v) {
  drift = v; driftState = 'run'; driftT = 0;
  driftBtn.setAttribute('aria-pressed', String(v));
  root.classList.toggle('is-drifting', v);
}
driftBtn.addEventListener('click', () => setDrift(!drift));
addEventListener('wheel', () => { if (drift) setDrift(false); }, { passive: true });
addEventListener('touchstart', () => { if (drift) setDrift(false); }, { passive: true });

addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key.toLowerCase();
  if (k >= '1' && k <= '5') {
    if (drift) setDrift(false);
    window.scrollTo({ top: tops[+k - 1] || 0, behavior: 'smooth' });
  } else if (k === 's') soundBtn.click();
  else if (k === 'd') driftBtn.click();
});

saveBtn.addEventListener('click', () => { pendingCapture = true; });

function stepDrift(dt) {
  const max = root.scrollHeight - innerHeight;
  if (driftState === 'run') {
    if (window.scrollY >= max - 2) { driftState = 'hold'; driftT = 0; }
    else window.scrollTo(0, window.scrollY + H * .04 * dt);
  } else if (driftState === 'hold') {
    driftT += dt;
    if (driftT > 6) { driftState = 'return'; window.scrollTo({ top: 0, behavior: 'smooth' }); }
  } else if (window.scrollY < 2) driftState = 'run';
}

function capture() {
  try {
    const c = document.createElement('canvas');
    c.width = Math.round(W * DPR); c.height = Math.round(H * DPR);
    const x = c.getContext('2d');
    if (glOK) x.drawImage(glc, 0, 0, c.width, c.height);
    else {
      const g = x.createLinearGradient(0, 0, 0, c.height);
      g.addColorStop(0, rgb(P.c0)); g.addColorStop(1, rgb(P.c1));
      x.fillStyle = g; x.fillRect(0, 0, c.width, c.height);
    }
    x.drawImage(fx, 0, 0, c.width, c.height);
    x.fillStyle = rgb(P.ink, .92);
    x.textBaseline = 'alphabetic';
    x.font = `italic 300 ${Math.round(c.width * .026)}px "Cormorant Garamond", Georgia, serif`;
    x.fillText('Vesper', c.width * .055, c.height * .915);
    x.font = `500 ${Math.round(c.width * .0072)}px Inter, "Helvetica Neue", Arial, sans-serif`;
    x.fillText(('V — ' + CH[active].name).toUpperCase(), c.width * .057, c.height * .945);
    c.toBlob(b => {
      if (!b) return;
      const a = document.createElement('a');
      a.href = URL.createObjectURL(b);
      a.download = `vesper-${CH[active].name.toLowerCase()}.png`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      saveLabel.textContent = 'Saved';
      setTimeout(() => { saveLabel.textContent = 'Save this moment'; }, 2400);
    }, 'image/png');
  } catch (e) { console.warn(e); }
}

/* ───────── main loop ───────── */
const perf = { t: 0, n: 0 };
function frame(now) {
  requestAnimationFrame(frame);
  const raw = (now - last) / 1000; last = now;
  const dt = clamp(raw || .016, .001, .05);
  time += dt;

  if (drift) stepDrift(dt);

  const sy = window.scrollY || root.scrollTop || 0;
  pos = getPos(sy);
  sPos += (pos - sPos) * (1 - Math.exp(-dt * 4.2));
  if (Math.abs(pos - sPos) < .0005) sPos = pos;

  const i = clamp(Math.floor(sPos), 0, CH.length - 2);
  const f = smooth(clamp(sPos - i, 0, 1));
  const A = CH[i], B = CH[i + 1];
  P.c0 = mix3(A.c0, B.c0, f); P.c1 = mix3(A.c1, B.c1, f);
  P.c2 = mix3(A.c2, B.c2, f); P.c3 = mix3(A.c3, B.c3, f);
  P.accent = mix3(A.accent, B.accent, f);
  P.aurora = lerp(A.aurora, B.aurora, f); P.nebula = lerp(A.nebula, B.nebula, f);
  P.light = lerp(A.light, B.light, f); P.seed = lerp(A.seed, B.seed, f);
  P.speed = lerp(A.speed, B.speed, f); P.stars = lerp(A.stars, B.stars, f);
  P.ink = mix3(CH[3].ink, CH[4].ink, sstep(.42, .58, P.light));
  sim += dt * P.speed * (reduce ? .3 : 1);

  /* pointer */
  if (!m.active) {
    m.x = W * (.5 + .3 * Math.sin(time * .17));
    m.y = H * (.42 + .24 * Math.sin(time * .29 + 1.3));
  }
  const k = 1 - Math.exp(-dt * 7);
  me.x += (m.x - me.x) * k; me.y += (m.y - me.y) * k;
  if (fine) {
    cDot.style.transform = `translate3d(${m.x}px,${m.y}px,0)`;
    const kc = 1 - Math.exp(-dt * 16);
    cr.x += (m.x - cr.x) * kc; cr.y += (m.y - cr.y) * kc;
    cRing.style.transform = `translate3d(${cr.x}px,${cr.y}px,0)`;
  }

  /* sky */
  if (glOK) {
    gl.uniform2f(U.u_res, glc.width, glc.height);
    gl.uniform1f(U.u_time, sim);
    gl.uniform2f(U.u_mouse, (me.x - W / 2) / H, -(me.y - H / 2) / H);
    gl.uniform1f(U.u_scroll, sPos);
    gl.uniform3f(U.u_c0, P.c0[0] / 255, P.c0[1] / 255, P.c0[2] / 255);
    gl.uniform3f(U.u_c1, P.c1[0] / 255, P.c1[1] / 255, P.c1[2] / 255);
    gl.uniform3f(U.u_c2, P.c2[0] / 255, P.c2[1] / 255, P.c2[2] / 255);
    gl.uniform3f(U.u_c3, P.c3[0] / 255, P.c3[1] / 255, P.c3[2] / 255);
    gl.uniform1f(U.u_light, P.light);
    gl.uniform1f(U.u_aurora, P.aurora);
    gl.uniform1f(U.u_nebula, P.nebula);
    gl.uniform1f(U.u_seed, P.seed);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  } else {
    const key = `${rgb(P.c0)}|${rgb(P.c1)}`;
    if (key !== lastGrad) { glc.style.background = `linear-gradient(180deg, ${rgb(P.c0)} 0%, ${rgb(P.c1)} 100%)`; lastGrad = key; }
  }

  drawFX(dt, sy);

  /* chrome */
  const inkKey = `${P.ink[0] | 0} ${P.ink[1] | 0} ${P.ink[2] | 0}`;
  if (inkKey !== lastInk) { root.style.setProperty('--ink-rgb', inkKey); lastInk = inkKey; }

  const prog = clamp(sPos / (CH.length - 1), 0, 1).toFixed(4);
  progressBar.style.transform = `scaleX(${prog})`;
  chaptersFill.style.transform = `scaleY(${prog})`;

  const act = Math.round(clamp(pos, 0, CH.length - 1));
  if (act !== active) {
    active = act;
    navLinks.forEach((a, n) => a.classList.toggle('is-active', n === act));
    curEl.textContent = String(act + 1).padStart(2, '0');
    Sound.setChord(act);
  }
  hintEl.style.opacity = clamp(1 - pos * 2.6, 0, 1);
  hintEl.style.pointerEvents = pos < .35 ? 'auto' : 'none';

  if (time - lastClock > .5) {
    lastClock = time;
    clockEl.textContent = new Date().toTimeString().slice(0, 8);
  }
  if (time - lastCoords > .09) {
    lastCoords = time;
    const lat = 90 - me.y / H * 180, lon = me.x / W * 360 - 180;
    coordsEl.textContent = `${Math.abs(lat).toFixed(2)}° ${lat >= 0 ? 'N' : 'S'} · ${Math.abs(lon).toFixed(2)}° ${lon >= 0 ? 'E' : 'W'}`;
  }

  /* chapter parallax */
  for (let n = 0; n < sections.length; n++) {
    const p = (centers[n] - sy - H / 2) / H;
    if (Math.abs(p) > 1.3) continue;
    inners[n].style.opacity = (1 - sstep(.5, 1.05, Math.abs(p))).toFixed(3);
    inners[n].style.transform = `translate3d(0,${(-p * H * .07).toFixed(2)}px,0)`;
    ghosts[n].style.transform = `translate3d(0,${(p * H * .2).toFixed(2)}px,0) rotate(${(p * 9).toFixed(2)}deg)`;
  }

  /* adaptive resolution */
  if (raw < .1) { perf.t += raw; perf.n++; }
  if (perf.t > 1.5) {
    const avg = perf.t / perf.n; perf.t = 0; perf.n = 0;
    if (time > 2.5 && avg > .026 && glScale > .5) { glScale = Math.max(.5, glScale * .8); resizeGL(); }
  }

  if (pendingCapture) { pendingCapture = false; capture(); }
}

/* ───────── boot ───────── */
let started = false;
function start() {
  if (started) return; started = true;
  preloader.classList.add('is-done');
  setTimeout(() => {
    sections[0].classList.add('is-visible');
    if (preloader.parentNode) preloader.remove();
  }, 650);
}
addEventListener('error', start);
addEventListener('resize', resize, { passive: true });

try {
  initGL();
  glScale = Math.min(devicePixelRatio || 1, 1.25);
  resize();
  requestAnimationFrame(frame);
  const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([fontsReady, new Promise(r => setTimeout(r, 1700))]).then(() => {
    measure(); setTimeout(start, 650);
  });
} catch (e) { console.error(e); start(); }
})();
</script>
</body>
</html>
```

Lumen, effort max, the closed retry, 53,327 bytes. This is the file I shipped. The cut file stays in the lab notes, not here.

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#05060c">
<title>Lumen — a living sky</title>
<meta name="description" content="An interactive, generative sky. Move to shape the light, click to send a ripple, and breathe with it.">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0' stop-color='%233df0b0'/%3E%3Cstop offset='1' stop-color='%238f78ff'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='32' height='32' rx='8' fill='%2305060c'/%3E%3Ccircle cx='16' cy='16' r='9.5' fill='none' stroke='url(%23g)' stroke-width='1.8'/%3E%3Ccircle cx='16' cy='16' r='3.6' fill='url(%23g)'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link id="fontcss" rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400;1,500&display=swap" media="print" onload="this.media='all'">
<script>document.documentElement.classList.add('js');</script>
<style>
  @property --accent { syntax: "<color>"; inherits: true; initial-value: #6ff0c2; }
  @property --c1 { syntax: "<color>"; inherits: true; initial-value: #3df0b0; }
  @property --c2 { syntax: "<color>"; inherits: true; initial-value: #8f78ff; }
  @property --c3 { syntax: "<color>"; inherits: true; initial-value: #d9fff1; }

  :root {
    --pad: clamp(18px, 3.6vw, 52px);
    --serif: "Cormorant Garamond", "Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, ui-serif, serif;
    --sans: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    --ease: cubic-bezier(.16, 1, .3, 1);
    --glass: rgba(255, 255, 255, .055);
    --line: rgba(255, 255, 255, .13);
    --accent: #6ff0c2; --c1: #3df0b0; --c2: #8f78ff; --c3: #d9fff1;
    transition: --accent 1.4s ease, --c1 1.4s ease, --c2 1.4s ease, --c3 1.4s ease;
    color-scheme: dark;
  }

  *, *::before, *::after { box-sizing: border-box; }
  html, body { height: 100%; }
  body {
    margin: 0; overflow: hidden; overscroll-behavior: none;
    background: #05060c; color: rgba(255, 255, 255, .92);
    font-family: var(--sans);
    -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;
    -webkit-tap-highlight-color: transparent; -webkit-user-select: none; user-select: none;
  }
  button { font: inherit; color: inherit; background: none; border: 0; margin: 0; padding: 0; cursor: pointer; }
  :focus { outline: none; }
  :focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }

  /* ── the sky ── */
  #sky { position: fixed; inset: 0; width: 100%; height: 100%; display: block; touch-action: none; }

  body.fallback::before {
    content: ""; position: fixed; inset: -25%; z-index: 0;
    background:
      radial-gradient(38% 42% at 32% 38%, rgba(61, 240, 176, .35), transparent 70%),
      radial-gradient(42% 46% at 68% 58%, rgba(143, 120, 255, .38), transparent 70%),
      radial-gradient(60% 60% at 50% 50%, #0b1030, #05060c 72%);
    filter: blur(70px) saturate(1.2);
    animation: drift 22s ease-in-out infinite alternate;
  }
  @keyframes drift { from { transform: translate3d(-3%, -2%, 0) rotate(-4deg) scale(1); } to { transform: translate3d(3%, 2%, 0) rotate(5deg) scale(1.12); } }

  .scrim {
    position: fixed; inset: 0; z-index: 1; pointer-events: none;
    background:
      radial-gradient(110% 95% at 0% 100%, rgba(3, 4, 10, .82) 0%, rgba(3, 4, 10, .5) 40%, rgba(3, 4, 10, 0) 70%),
      linear-gradient(to bottom, rgba(3, 4, 10, .45), rgba(3, 4, 10, 0) 20%, rgba(3, 4, 10, 0) 64%, rgba(3, 4, 10, .62));
    transition: opacity 1.2s ease;
  }
  body.breathing .scrim { opacity: .5; }

  .veil { position: fixed; inset: 0; z-index: 40; background: #05060c; pointer-events: none; opacity: 0; }
  .js .veil { opacity: 1; }
  .js.is-ready .veil { opacity: 0; transition: opacity 1.3s ease; }

  /* ── intro ── */
  @keyframes rise { from { transform: translateY(112%); } to { transform: none; } }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes spin { to { transform: rotate(360deg); } }

  .js:not(.is-ready) .top,
  .js:not(.is-ready) .bottom,
  .js:not(.is-ready) .hero > * { opacity: 0; }
  .js:not(.is-ready) .w > span { transform: translateY(112%); }

  .is-ready .top { animation: fadeIn 1.4s ease .15s backwards; }
  .is-ready .bottom { animation: fadeIn 1.4s ease .45s backwards; }
  .is-ready .hero .eyebrow { animation: fadeUp 1.3s var(--ease) .35s backwards; }
  .is-ready .hero .lede { animation: fadeUp 1.3s var(--ease) .8s backwards; }
  .is-ready .hero .cta { animation: fadeUp 1.3s var(--ease) .95s backwards; }
  .is-ready .w > span, .swap .w > span { animation: rise 1.3s var(--ease) backwards; animation-delay: calc(var(--i, 0) * 85ms + .3s); }
  .swap .w > span { animation-delay: calc(var(--i, 0) * 70ms); }

  /* ── chrome ── */
  .top, .hero, .bottom, .top > *, .bottom > * {
    transition: opacity .9s var(--ease), transform .9s var(--ease), visibility 0s;
  }
  body.minimal .hero, body.minimal .bottom, body.minimal .brand, body.minimal .actions > :not(#btnHide),
  body.breathing .hero, body.breathing .bottom, body.breathing .brand, body.breathing .actions > :not(#btnSound) {
    opacity: 0; visibility: hidden; transform: translateY(10px); pointer-events: none;
    transition: opacity .7s ease, transform .7s var(--ease), visibility 0s linear .7s;
  }

  .top {
    position: fixed; z-index: 20; top: 0; left: 0; right: 0;
    display: flex; align-items: center; justify-content: space-between;
    padding: max(calc(var(--pad) * .8), env(safe-area-inset-top)) var(--pad) 0;
    pointer-events: none;
  }
  .top > * { pointer-events: auto; }

  .brand { display: inline-flex; align-items: center; gap: 12px; font: 500 12px/1 var(--sans); letter-spacing: .42em; text-transform: uppercase; color: #fff; }
  .mark { width: 26px; height: 26px; overflow: visible; }
  .orbit { transform-origin: 16px 16px; animation: spin 26s linear infinite; }

  .actions { display: flex; align-items: center; gap: 8px; }
  .chip, .icon {
    display: inline-flex; align-items: center; justify-content: center; gap: 9px;
    height: 40px; border-radius: 999px;
    background: var(--glass); border: 1px solid var(--line);
    -webkit-backdrop-filter: blur(18px) saturate(150%); backdrop-filter: blur(18px) saturate(150%);
    color: rgba(255, 255, 255, .86); font: 500 12.5px/1 var(--sans); letter-spacing: .03em;
    transition: background .3s, border-color .3s, color .3s, transform .3s var(--ease), box-shadow .3s;
  }
  .chip { padding: 0 18px 0 14px; }
  .icon { width: 40px; }
  .chip:hover, .icon:hover { background: rgba(255, 255, 255, .12); border-color: rgba(255, 255, 255, .26); color: #fff; }
  .chip:active, .icon:active { transform: scale(.95); }
  .chip svg, .icon svg { width: 17px; height: 17px; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; flex: none; }
  .chip[aria-pressed="true"] { background: rgba(255, 255, 255, .93); color: #07080f; border-color: transparent; }
  .b { transform-box: fill-box; transform-origin: center; }
  [aria-pressed="true"] .b1 { animation: eq .9s ease-in-out infinite alternate; }
  [aria-pressed="true"] .b2 { animation: eq .7s ease-in-out .15s infinite alternate; }
  [aria-pressed="true"] .b3 { animation: eq 1.1s ease-in-out .3s infinite alternate; }
  @keyframes eq { from { transform: scaleY(.35); } to { transform: scaleY(1.15); } }

  /* ── hero ── */
  .hero {
    position: fixed; z-index: 10; left: var(--pad); bottom: clamp(120px, 18vh, 200px);
    max-width: min(760px, calc(100vw - 2 * var(--pad))); pointer-events: none;
  }
  .hero button { pointer-events: auto; }
  .eyebrow {
    display: flex; align-items: center; gap: 12px; margin: 0 0 26px;
    font: 500 11px/1 var(--sans); letter-spacing: .34em; text-transform: uppercase; color: rgba(255, 255, 255, .64);
  }
  .pip { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 14px var(--accent); animation: pip 2.6s ease-in-out infinite; }
  @keyframes pip { 50% { opacity: .35; transform: scale(.7); } }

  h1 {
    margin: 0; font: 500 clamp(3rem, 7.2vw, 8rem)/.97 var(--serif); letter-spacing: -.02em;
    text-wrap: balance; text-shadow: 0 4px 40px rgba(0, 0, 0, .35);
  }
  .line { display: block; }
  .w { display: inline-block; overflow: hidden; vertical-align: top; padding: .08em .12em .18em 0; margin: -.08em -.12em -.18em 0; }
  .w > span { display: inline-block; }
  .em {
    font-style: italic; padding-right: .06em; color: transparent;
    background: linear-gradient(100deg, var(--c3) 0%, var(--c1) 44%, var(--c2) 100%);
    -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
  }
  .lede { margin: 26px 0 30px; max-width: 36ch; font: 400 clamp(15px, 1.15vw, 18px)/1.6 var(--sans); color: rgba(255, 255, 255, .68); text-wrap: pretty; }
  .eyebrow, h1, .lede { transition: opacity .5s ease, filter .5s ease, transform .5s ease; }
  .out { opacity: 0; filter: blur(10px); transform: translateY(-8px); }

  .cta { display: flex; align-items: center; gap: 20px; flex-wrap: wrap; }
  .btn {
    position: relative; display: inline-flex; align-items: center; gap: 13px;
    height: 54px; padding: 0 28px 0 14px; border-radius: 999px;
    background: rgba(255, 255, 255, .95); color: #08090f;
    font: 500 14px/1 var(--sans); letter-spacing: .02em;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, .7), 0 20px 54px -18px var(--accent);
    transition: transform .5s var(--ease), box-shadow .5s var(--ease);
  }
  .btn:hover { transform: translateY(-2px) scale(1.02); box-shadow: inset 0 1px 0 rgba(255, 255, 255, .7), 0 28px 64px -14px var(--accent); }
  .btn:active { transform: scale(.98); }
  .btn-orb { width: 28px; height: 28px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, var(--c3), var(--c1) 46%, var(--c2)); animation: orb 4.4s ease-in-out infinite; }
  @keyframes orb { 0%, 100% { transform: scale(.74); } 50% { transform: scale(1.08); } }
  .cta-note { font: 400 12px/1.5 var(--sans); letter-spacing: .05em; color: rgba(255, 255, 255, .52); }

  /* ── bottom bar ── */
  .bottom {
    position: fixed; z-index: 20; left: 0; right: 0; bottom: 0;
    display: flex; align-items: flex-end; justify-content: space-between; gap: 20px;
    padding: 0 var(--pad) max(calc(var(--pad) * .8), env(safe-area-inset-bottom));
    pointer-events: none;
  }
  .bottom > * { pointer-events: auto; }

  .palettes {
    display: flex; gap: 4px; padding: 6px; border-radius: 999px;
    background: var(--glass); border: 1px solid var(--line);
    -webkit-backdrop-filter: blur(18px) saturate(150%); backdrop-filter: blur(18px) saturate(150%);
    max-width: 100%; overflow-x: auto; scrollbar-width: none;
  }
  .palettes::-webkit-scrollbar { display: none; }
  .swatch {
    display: inline-flex; align-items: center; gap: 10px; flex: none;
    padding: 7px 15px 7px 7px; border-radius: 999px;
    font: 500 12px/1 var(--sans); letter-spacing: .05em; color: rgba(255, 255, 255, .6);
    transition: color .35s, background .35s;
  }
  .swatch:hover { color: #fff; background: rgba(255, 255, 255, .06); }
  .swatch .dot {
    width: 22px; height: 22px; border-radius: 50%;
    background: conic-gradient(from 200deg, var(--s1), var(--s2), var(--s3), var(--s1));
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .28);
    transition: box-shadow .4s, transform .5s var(--ease);
  }
  .swatch[aria-checked="true"] { background: rgba(255, 255, 255, .11); color: #fff; }
  .swatch[aria-checked="true"] .dot { transform: scale(1.08); box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .45), 0 0 0 3px rgba(255, 255, 255, .14), 0 0 20px var(--s1); }

  .meta { display: flex; align-items: center; gap: 28px; font: 500 10.5px/1 var(--sans); letter-spacing: .2em; text-transform: uppercase; color: rgba(255, 255, 255, .56); }
  .flow { display: flex; align-items: center; gap: 14px; }
  input[type=range] { -webkit-appearance: none; appearance: none; width: 120px; height: 24px; margin: 0; background: transparent; cursor: pointer; }
  input[type=range]::-webkit-slider-runnable-track { height: 2px; border-radius: 2px; background: linear-gradient(90deg, var(--accent) var(--fill, 40%), rgba(255, 255, 255, .22) var(--fill, 40%)); }
  input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: 14px; height: 14px; margin-top: -6px; border: 0; border-radius: 50%; background: #fff; box-shadow: 0 0 0 4px rgba(255, 255, 255, .12), 0 0 16px var(--accent); transition: transform .25s var(--ease); }
  input[type=range]::-webkit-slider-thumb:hover { transform: scale(1.25); }
  input[type=range]::-moz-range-track { height: 2px; border-radius: 2px; background: rgba(255, 255, 255, .22); }
  input[type=range]::-moz-range-progress { height: 2px; border-radius: 2px; background: var(--accent); }
  input[type=range]::-moz-range-thumb { width: 14px; height: 14px; border: 0; border-radius: 50%; background: #fff; box-shadow: 0 0 0 4px rgba(255, 255, 255, .12), 0 0 16px var(--accent); }

  .hint { display: flex; align-items: center; gap: 18px; }
  .hint span { display: inline-flex; align-items: center; }
  kbd { font: inherit; letter-spacing: .14em; padding: 6px 8px; margin-right: 8px; border-radius: 7px; border: 1px solid rgba(255, 255, 255, .2); background: rgba(255, 255, 255, .06); color: rgba(255, 255, 255, .85); }

  /* ── breathing ── */
  .breath {
    position: fixed; inset: 0; z-index: 15; display: grid; place-items: center;
    opacity: 0; visibility: hidden; pointer-events: none;
    transition: opacity 1.2s ease, visibility 0s linear 1.2s;
  }
  body.breathing .breath { opacity: 1; visibility: visible; transition: opacity 1.2s ease; }
  .breath-stage { position: relative; width: min(58vmin, 360px); aspect-ratio: 1; display: grid; place-items: center; }
  .orb {
    position: absolute; inset: 0; border-radius: 50%; transform: scale(var(--s, .56)); will-change: transform;
    background: radial-gradient(circle at 50% 42%, rgba(255, 255, 255, .17), rgba(255, 255, 255, .03) 56%, transparent 72%);
    border: 1px solid rgba(255, 255, 255, .42);
    box-shadow: 0 0 90px -18px var(--c1), inset 0 0 70px -18px var(--c2);
  }
  .ring { position: absolute; left: -7%; top: -7%; width: 114%; height: 114%; transform: rotate(-90deg); overflow: visible; }
  .ring circle { fill: none; stroke: rgba(255, 255, 255, .14); stroke-width: .8; }
  .ring .prog { stroke: #fff; stroke-width: 1.4; stroke-linecap: round; }
  .breath-text { position: relative; display: grid; justify-items: center; gap: 13px; text-align: center; }
  .phase { font: italic 500 clamp(30px, 5.2vmin, 46px)/1 var(--serif); text-shadow: 0 2px 26px rgba(0, 0, 0, .45); }
  .count { font: 500 11px/1 var(--sans); letter-spacing: .34em; padding-left: .34em; color: rgba(255, 255, 255, .72); font-variant-numeric: tabular-nums; }
  .breath-foot { position: absolute; left: 0; right: 0; bottom: calc(var(--pad) * 2.2); display: grid; justify-items: center; gap: 20px; }
  .breath-foot .chip { pointer-events: auto; }
  body:not(.breathing) .breath-foot .chip { pointer-events: none; }
  .dots { display: flex; gap: 11px; }
  .dots i { width: 6px; height: 6px; border-radius: 50%; background: rgba(255, 255, 255, .25); transition: background .6s, box-shadow .6s, transform .6s var(--ease); }
  .dots i.done { background: rgba(255, 255, 255, .78); }
  .dots i.now { background: #fff; box-shadow: 0 0 14px var(--accent); transform: scale(1.35); }

  /* ── toast + cursor ── */
  .toast {
    position: fixed; z-index: 30; top: calc(var(--pad) * .8 + 56px); left: 50%;
    transform: translate(-50%, -8px); padding: 10px 18px; border-radius: 999px;
    background: rgba(10, 12, 20, .55); border: 1px solid var(--line);
    -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px);
    font: 500 12px/1 var(--sans); letter-spacing: .04em; color: rgba(255, 255, 255, .88);
    white-space: nowrap; opacity: 0; pointer-events: none;
    transition: opacity .4s ease, transform .5s var(--ease);
  }
  .toast.show { opacity: 1; transform: translate(-50%, 0); }

  .cursor {
    position: fixed; left: 0; top: 0; z-index: 60; width: 34px; height: 34px; margin: -17px 0 0 -17px;
    border-radius: 50%; border: 1px solid rgba(255, 255, 255, .42); pointer-events: none; opacity: 0;
    transition: opacity .4s ease, width .45s var(--ease), height .45s var(--ease), margin .45s var(--ease), border-color .3s, background .3s;
    will-change: transform;
  }
  .cursor::after { content: ""; position: absolute; left: 50%; top: 50%; width: 4px; height: 4px; margin: -2px; border-radius: 50%; background: #fff; }
  .cursor.on { opacity: 1; }
  .cursor.hot { width: 56px; height: 56px; margin: -28px 0 0 -28px; border-color: rgba(255, 255, 255, .75); background: rgba(255, 255, 255, .07); }
  @media (hover: hover) and (pointer: fine) { .js, .js button, .js input { cursor: none; } }
  @media (hover: none), (pointer: coarse) { .cursor { display: none; } }

  /* ── responsive ── */
  @media (max-width: 1180px) { .hint { display: none; } }
  @media (max-width: 860px) {
    .chip { width: 40px; padding: 0; }
    .chip .label { display: none; }
    .bottom { flex-direction: column; align-items: flex-start; gap: 14px; }
    .swatch { padding: 7px; }
    .swatch .name { display: none; }
    .hero { bottom: 150px; }
    .meta { width: 100%; justify-content: space-between; }
  }
  @media (max-width: 480px) {
    h1 { font-size: clamp(2.7rem, 12.6vw, 4rem); }
    .cta-note, #btnSave { display: none; }
    .eyebrow { margin-bottom: 20px; }
  }
  @media (max-height: 620px) {
    .lede, .cta-note { display: none; }
    .hero { bottom: 96px; }
    .eyebrow { margin-bottom: 14px; }
    h1 { font-size: clamp(2.4rem, 11vh, 5rem); }
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: .01ms !important; animation-delay: 0s !important; transition-duration: .01ms !important; }
  }
</style>
</head>
<body>

<canvas id="sky" aria-hidden="true"></canvas>
<div class="scrim" aria-hidden="true"></div>
<div class="veil" aria-hidden="true"></div>
<div class="cursor" id="cursor" aria-hidden="true"></div>

<header class="top">
  <div class="brand">
    <svg class="mark" viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style="stop-color:var(--c1)"/>
          <stop offset="1" style="stop-color:var(--c2)"/>
        </linearGradient>
      </defs>
      <circle class="orbit" cx="16" cy="16" r="12.5" fill="none" stroke="url(#lg)" stroke-width="1.4" stroke-dasharray="56 22.5" stroke-linecap="round"/>
      <circle cx="16" cy="16" r="4.4" fill="url(#lg)"/>
    </svg>
    <span>Lumen</span>
  </div>

  <nav class="actions" aria-label="Controls">
    <button type="button" class="chip" id="btnSound" aria-pressed="false" aria-label="Toggle ambient sound" title="Ambient sound (S)">
      <svg viewBox="0 0 20 20" aria-hidden="true"><path class="b b1" d="M5.5 8v4"/><path class="b b2" d="M10 4.5v11"/><path class="b b3" d="M14.5 7v6"/></svg>
      <span class="label">Sound</span>
    </button>
    <button type="button" class="chip" id="btnBreathe" aria-label="Begin breathing" title="Breathing session (B)">
      <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.6"/><circle cx="10" cy="10" r="3.1"/></svg>
      <span class="label">Breathe</span>
    </button>
    <button type="button" class="icon" id="btnSave" aria-label="Save image" title="Save image">
      <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3.2v9.3M6.4 9.3 10 12.9l3.6-3.6M4 16.4h12"/></svg>
    </button>
    <button type="button" class="icon" id="btnFull" aria-label="Toggle fullscreen" title="Fullscreen (F)">
      <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.8 7.6V3.8h3.8M12.4 3.8h3.8v3.8M16.2 12.4v3.8h-3.8M7.6 16.2H3.8v-3.8"/></svg>
    </button>
    <button type="button" class="icon" id="btnHide" aria-label="Hide interface" title="Hide interface (H)">
      <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2.2 10c1.7-3 4.5-4.8 7.8-4.8s6.1 1.8 7.8 4.8c-1.7 3-4.5 4.8-7.8 4.8S3.9 13 2.2 10Z"/><circle cx="10" cy="10" r="2.4"/></svg>
    </button>
  </nav>
</header>

<main class="hero">
  <p class="eyebrow"><span class="pip"></span><span id="eyebrowText">Borealis · Sky 01 / 05</span></p>
  <h1 id="headline" aria-label="The sky is alive."><span class="line">The sky is</span> <span class="line"><em>alive.</em></span></h1>
  <p class="lede" id="lede">Ribbons of light, drifting over a sleeping planet.</p>
  <div class="cta">
    <button type="button" class="btn" id="btnBegin"><span class="btn-orb"></span><span>Begin breathing</span></button>
    <span class="cta-note">Five slow cycles · about a minute</span>
  </div>
</main>

<footer class="bottom">
  <div class="palettes" id="palettes" role="radiogroup" aria-label="Choose a sky"></div>
  <div class="meta">
    <label class="flow"><span>Flow</span><input id="flow" type="range" min="0" max="100" value="40" aria-label="Flow speed"></label>
    <div class="hint" aria-hidden="true">
      <span><kbd>Move</kbd>shape</span>
      <span><kbd>Click</kbd>ripple</span>
      <span><kbd>Space</kbd>pause</span>
      <span><kbd>H</kbd>hide</span>
    </div>
  </div>
</footer>

<section class="breath" id="breath" aria-label="Breathing session">
  <div class="breath-stage" id="stage">
    <div class="orb"></div>
    <svg class="ring" viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="96"/>
      <circle class="prog" id="prog" cx="100" cy="100" r="96"/>
    </svg>
    <div class="breath-text">
      <span class="phase" id="phase" role="status">Inhale</span>
      <span class="count" id="count"></span>
    </div>
  </div>
  <div class="breath-foot">
    <div class="dots" id="dots" aria-hidden="true"></div>
    <button type="button" class="chip" id="btnEnd"><span class="label">End session</span></button>
  </div>
</section>

<div class="toast" id="toast" role="status" aria-live="polite"></div>

<script>
(() => {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const root = document.documentElement, body = document.body, canvas = $('#sky');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, k) => a + (b - a) * k;
  const ease = k => 0.5 - 0.5 * Math.cos(Math.PI * clamp(k, 0, 1));
  const pad2 = n => String(n).padStart(2, '0');

  /* ───────────────────────── skies ───────────────────────── */
  const PALETTES = [
    { name: 'Borealis', a: [0.02, 0.36, 0.42], b: [0.25, 0.95, 0.62], c: [0.55, 0.42, 1.00], bg: [0.012, 0.030, 0.080],
      css: ['#3df0b0', '#8f78ff', '#d9fff1'], deep: '#0a5f6b', accent: '#6ff0c2', root: 146.83, chord: [0, 7, 11, 14], scale: [0, 2, 4, 7, 9],
      head: 'The sky is|<em>alive.</em>', lede: 'Ribbons of light, drifting over a sleeping planet.' },
    { name: 'Nebula', a: [0.22, 0.08, 0.48], b: [1.00, 0.38, 0.66], c: [0.40, 0.70, 1.00], bg: [0.030, 0.012, 0.070],
      css: ['#ff6fa8', '#6bb4ff', '#ffe1ee'], deep: '#3b1a7a', accent: '#ff8fbd', root: 130.81, chord: [0, 7, 10, 14], scale: [0, 3, 5, 7, 10],
      head: 'We are all|<em>stardust.</em>', lede: 'A nursery of stars, ten thousand light-years wide.' },
    { name: 'Ember', a: [0.42, 0.05, 0.07], b: [1.00, 0.55, 0.16], c: [1.00, 0.25, 0.42], bg: [0.060, 0.012, 0.020],
      css: ['#ff9a3d', '#ff4d6d', '#ffe9cf'], deep: '#6e0f14', accent: '#ffa25c', root: 110.00, chord: [0, 7, 10, 14], scale: [0, 3, 5, 7, 10],
      head: 'What glows|<em>remembers.</em>', lede: 'The last warmth of a long-burning sun.' },
    { name: 'Tide', a: [0.02, 0.16, 0.46], b: [0.30, 0.82, 1.00], c: [0.82, 0.93, 1.00], bg: [0.006, 0.020, 0.065],
      css: ['#55d4ff', '#c9ecff', '#f2fbff'], deep: '#0b2f7a', accent: '#7fdcff', root: 164.81, chord: [0, 7, 11, 14], scale: [0, 2, 4, 7, 9],
      head: 'Stillness,|<em>in motion.</em>', lede: 'The deep ocean of the night, breathing.' },
    { name: 'Dawn', a: [0.40, 0.20, 0.50], b: [1.00, 0.66, 0.50], c: [1.00, 0.48, 0.66], bg: [0.050, 0.025, 0.085],
      css: ['#ffb08a', '#ff7fa8', '#fff0e2'], deep: '#6a3a85', accent: '#ffb99a', root: 174.61, chord: [0, 7, 11, 14], scale: [0, 2, 4, 7, 9],
      head: 'Every night|<em>ends in light.</em>', lede: 'The first hour of a gentler day.' },
  ];

  /* ───────────────────────── shaders ───────────────────────── */
  const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.0,1.0);}';
  const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2  uRes;
uniform float uTime;
uniform vec2  uMouse;
uniform float uMouseAmt;
uniform vec3  uRip[3];
uniform float uBreath;
uniform vec3  uA;
uniform vec3  uB;
uniform vec3  uC;
uniform vec3  uBg;
uniform vec4  uMeteor;
uniform float uMeteorT;

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// smoothstep that also works when a > b
float sstep(float a, float b, float x) {
  float k = clamp((x - a) / (b - a), 0.0, 1.0);
  return k * k * (3.0 - 2.0 * k);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

const mat2 ROT = mat2(0.8, -0.6, 0.6, 0.8);

float fbm(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    s += a * noise(p);
    p = ROT * p * 2.02 + vec2(11.3, 7.1);
    a *= 0.5;
  }
  return s;
}

float fbm6(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 6; i++) {
    s += a * noise(p);
    p = ROT * p * 2.02 + vec2(11.3, 7.1);
    a *= 0.5;
  }
  return s;
}

float fbm3(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    s += a * noise(p);
    p = ROT * p * 2.02 + vec2(11.3, 7.1);
    a *= 0.5;
  }
  return s;
}

float starLayer(vec2 p, float scale, float seed, float t) {
  vec2 g = p * scale;
  vec2 id = floor(g);
  vec2 f = fract(g) - 0.5;
  float h = hash(id + seed);
  vec2 o = (vec2(hash(id + seed + 3.7), hash(id + seed + 9.2)) - 0.5) * 0.7;
  float d = length(f - o);
  float size = 0.018 + 0.045 * hash(id + seed + 17.0);
  float tw = 0.55 + 0.45 * sin(t * (0.7 + 2.0 * h) + h * 60.0);
  float b = sstep(size, 0.0, d);
  return b * b * tw * step(0.86, h);
}

float meteor(vec2 p) {
  if (uMeteorT <= 0.0 || uMeteorT >= 1.0) return 0.0;
  vec2 rel = p - uMeteor.xy;
  vec2 dir = uMeteor.zw;
  float along = dot(rel, dir);
  float perp = abs(rel.x * dir.y - rel.y * dir.x);
  float tail = uMeteorT * 1.8 - along;
  float len = 0.5;
  float b = sstep(0.0, 0.012, tail) * (1.0 - sstep(0.0, len, tail));
  float w = 0.003 + 0.006 * clamp(tail / len, 0.0, 1.0);
  return b * sstep(w, 0.0, perp) * sin(uMeteorT * 3.14159);
}

void main() {
  vec2 res = uRes;
  vec2 uv = gl_FragCoord.xy / res;
  vec2 p0 = (2.0 * gl_FragCoord.xy - res) / res.y;
  float t = uTime;

  // ripples from clicks
  vec2 p = p0;
  float glow = 0.0;
  for (int i = 0; i < 3; i++) {
    vec3 rp = uRip[i];
    if (rp.z >= 0.0) {
      vec2 d = p - rp.xy;
      float l = length(d);
      float x = (l - rp.z * 0.62) / 0.17;
      float ring = exp(-x * x) * exp(-rp.z * 0.85);
      p += (d / (l + 0.0001)) * sin(x * 3.14159) * ring * 0.075;
      glow += ring;
    }
  }

  // the pointer stirs the light
  vec2 md = p - uMouse;
  float m = uMouseAmt * exp(-dot(md, md) * 4.5);
  float ang = m * 2.4;
  float sa = sin(ang), ca = cos(ang);
  p = uMouse + vec2(ca * md.x - sa * md.y, sa * md.x + ca * md.y) - md * m * 0.35;

  // the whole sky breathes
  p *= 1.0 - 0.07 * uBreath;

  // domain-warped flow
  vec2 sp = p * 0.85 + vec2(t * 0.012, -t * 0.007);
  vec2 q = vec2(fbm(sp), fbm(sp + vec2(5.2, 1.3)));
  vec2 r = vec2(fbm(sp + 4.0 * q + vec2(1.7, 9.2) + 0.15 * t),
                fbm(sp + 4.0 * q + vec2(8.3, 2.8) + 0.126 * t));
  float f = fbm6(sp + 4.0 * r);
  float haze = fbm3(p0 * 0.55 + vec2(3.1, 7.7) + vec2(t * 0.008, t * 0.005));

  f = clamp(f + m * 0.10, 0.0, 1.0);

  float body = sstep(0.30, 0.75, f);
  float veins = sstep(0.50, 0.90, f);
  float qd = clamp(length(q) * 1.3 - 0.25, 0.0, 1.0);
  float rd = clamp(r.x * 1.5 - 0.2, 0.0, 1.0);

  vec3 col = uBg * (1.25 - 0.8 * body);
  col = mix(col, uA, body * (1.0 - 0.6 * qd) * 0.85);
  col += uB * veins * (0.5 + 0.5 * rd) * 0.95;
  col += uC * veins * veins * veins * 0.75;
  col += mix(uA, uC, 0.35) * sstep(0.40, 0.85, haze) * 0.07;

  // light from interaction
  col += uC * glow * 0.20 + uB * glow * 0.10;
  col += mix(uB, uC, 0.4) * m * 0.09;

  // stars, hidden behind the bright clouds
  float sm = sstep(0.62, 0.22, f);
  float st = starLayer(p0, 26.0, 0.0, t * 4.0) + starLayer(p0, 58.0, 31.0, t * 4.0) * 0.7;
  col += vec3(0.85, 0.92, 1.0) * st * sm * 1.1;

  col += vec3(1.0, 0.96, 0.9) * meteor(p0) * 1.3;

  // filmic curve, vignette, dither
  col = 1.0 - exp(-col * 1.35);
  vec2 vq = uv - 0.5;
  col *= 1.0 - dot(vq, vq);
  col *= mix(0.72, 1.0, sstep(0.0, 0.5, uv.y));
  col += (hash(gl_FragCoord.xy + fract(t * 3.7) * 113.0) - 0.5) * 0.02;

  gl_FragColor = vec4(col, 1.0);
}`;

  let gl = null, U = {}, glOK = false, quality = 1;

  function initGL() {
    const opts = { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance' };
    try { gl = canvas.getContext('webgl', opts) || canvas.getContext('experimental-webgl', opts); } catch (e) { gl = null; }
    if (!gl) return false;
    const sh = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
      return s;
    };
    const vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return false;
    const pr = gl.createProgram();
    gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(pr)); return false; }
    gl.useProgram(pr);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'a');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    U = {};
    ['uRes', 'uTime', 'uMouse', 'uMouseAmt', 'uBreath', 'uA', 'uB', 'uC', 'uBg', 'uMeteor', 'uMeteorT']
      .forEach(n => { U[n] = gl.getUniformLocation(pr, n); });
    U.uRip = gl.getUniformLocation(pr, 'uRip[0]') || gl.getUniformLocation(pr, 'uRip');
    return true;
  }

  function resize() {
    if (!gl) return;
    const cw = Math.max(1, innerWidth), ch = Math.max(1, innerHeight);
    let s = Math.min(devicePixelRatio || 1, 2) * quality;
    const budget = 2.4e6; // keep the shader happy on very large displays
    if (cw * ch * s * s > budget) s = Math.sqrt(budget / (cw * ch));
    const w = Math.max(2, Math.round(cw * s)), h = Math.max(2, Math.round(ch * s));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl.viewport(0, 0, w, h);
  }

  /* ───────────────────────── state ───────────────────────── */
  let last = performance.now(), time = Math.random() * 40, frames = 0, ema = 16.7;
  let speed = 1, paused = false, breath = 0, energy = 0, idle = 10, pIndex = 0, swapTimer = 0;
  const mouse = { x: 0, y: 0.2, tx: 0, ty: 0.2, amt: 0, tamt: 0 };
  const ripples = new Float32Array(9).fill(-1), ripAge = [-1, -1, -1], ripXY = [[0, 0], [0, 0], [0, 0]];
  let ripSlot = 0;
  const meteor = { x: 0, y: 0, dx: 1, dy: 0, t: 0, dur: 1, next: 5 + Math.random() * 6 };
  const cur = [[0, 0, 0], [0, 0, 0], [0, 0, 0], [0, 0, 0]];
  let from = cur.map(c => c.slice()), to = from, mixT = 1;

  const toP = (cx, cy) => ({ x: (2 * cx / innerWidth - 1) * (canvas.width / canvas.height || 1), y: 1 - 2 * cy / innerHeight });
  const blend = k => { for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) cur[i][j] = lerp(from[i][j], to[i][j], k); };

  function addRipple(x, y) {
    const i = ripSlot; ripSlot = (ripSlot + 1) % 3;
    ripXY[i][0] = x; ripXY[i][1] = y; ripAge[i] = 0;
  }

  /* ───────────────────────── sound ───────────────────────── */
  const Sound = (() => {
    let ctx = null, master = null, filter = null, wetIn = null, dryIn = null, on = false, lastMod = 0;
    const voices = [];
    const now = () => ctx.currentTime;

    function impulse(sec, decay) {
      const rate = ctx.sampleRate, len = Math.floor(rate * sec), buf = ctx.createBuffer(2, len, rate);
      for (let c = 0; c < 2; c++) {
        const d = buf.getChannelData(c);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay) * Math.min(1, i / 400);
      }
      return buf;
    }

    function build() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) throw new Error('Web Audio unavailable');
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);

      const conv = ctx.createConvolver(); conv.buffer = impulse(5, 2.8);
      const wet = ctx.createGain(); wet.gain.value = 0.75; conv.connect(wet); wet.connect(master);
      const dry = ctx.createGain(); dry.gain.value = 0.5; dry.connect(master);
      wetIn = conv; dryIn = dry;

      filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 620; filter.Q.value = 0.35;
      filter.connect(dry); filter.connect(conv);

      const pal = PALETTES[pIndex];
      pal.chord.forEach((semi, i) => {
        const f = pal.root * Math.pow(2, semi / 12);
        const g = ctx.createGain(); g.gain.value = 0.15 / (1 + i * 0.45);
        const o1 = ctx.createOscillator(); o1.type = 'sine'; o1.frequency.value = f;
        const o2 = ctx.createOscillator(); o2.type = 'triangle'; o2.frequency.value = f * 1.0035;
        const o3 = ctx.createOscillator(); o3.type = 'sine'; o3.frequency.value = f * 2.002;
        const g2 = ctx.createGain(); g2.gain.value = 0.3;
        const g3 = ctx.createGain(); g3.gain.value = 0.1;
        o1.connect(g); o2.connect(g2); g2.connect(g); o3.connect(g3); g3.connect(g); g.connect(filter);
        const lfo = ctx.createOscillator(); lfo.frequency.value = 0.03 + Math.random() * 0.08;
        const lg = ctx.createGain(); lg.gain.value = g.gain.value * 0.5;
        lfo.connect(lg); lg.connect(g.gain);
        [o1, o2, o3, lfo].forEach(o => o.start());
        voices.push({ o1, o2, o3 });
      });

      // a little wind
      const rate = ctx.sampleRate, nb = ctx.createBuffer(1, rate * 3, rate), nd = nb.getChannelData(0);
      for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
      const ns = ctx.createBufferSource(); ns.buffer = nb; ns.loop = true;
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 480; bp.Q.value = 0.5;
      const ng = ctx.createGain(); ng.gain.value = 0.03;
      const wl = ctx.createOscillator(); wl.frequency.value = 0.05;
      const wg = ctx.createGain(); wg.gain.value = 240;
      wl.connect(wg); wg.connect(bp.frequency);
      ns.connect(bp); bp.connect(ng); ng.connect(conv); ng.connect(dry);
      ns.start(); wl.start();
    }

    function toggle() {
      try {
        if (!on && !ctx) build();
        if (on && ctx.state === 'suspended') ctx.resume();
        on = !on;
        const t = now();
        master.gain.cancelScheduledValues(t);
        master.gain.setTargetAtTime(on ? 0.5 : 0, t, on ? 1.4 : 0.4);
        if (!on) setTimeout(() => { if (!on && ctx && ctx.state === 'running') ctx.suspend(); }, 2600);
      } catch (e) { on = false; ctx = null; }
      return on;
    }

    function retune(i) {
      if (!ctx) return;
      const p = PALETTES[i], t = now();
      voices.forEach((v, k) => {
        const f = p.root * Math.pow(2, p.chord[k] / 12);
        v.o1.frequency.setTargetAtTime(f, t, 0.9);
        v.o2.frequency.setTargetAtTime(f * 1.0035, t, 0.9);
        v.o3.frequency.setTargetAtTime(f * 2.002, t, 0.9);
      });
    }

    function chime() {
      if (!on || !ctx) return;
      const p = PALETTES[pIndex];
      const deg = p.scale[Math.floor(Math.random() * p.scale.length)];
      const f = p.root * (Math.random() < 0.3 ? 8 : 4) * Math.pow(2, deg / 12);
      const t = now(), o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), g2 = ctx.createGain();
      o.type = 'sine'; o.frequency.value = f;
      o2.type = 'sine'; o2.frequency.value = f * 2.005;
      g2.gain.value = 0.2; g.gain.value = 0;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.1, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 3.4);
      o.connect(g); o2.connect(g2); g2.connect(g); g.connect(wetIn); g.connect(dryIn);
      o.start(t); o2.start(t); o.stop(t + 3.5); o2.stop(t + 3.5);
    }

    function modulate(e, b, ms) {
      if (!on || !ctx || ms - lastMod < 90) return;
      lastMod = ms;
      filter.frequency.setTargetAtTime(560 + e * 1100 + b * 520, now(), 0.3);
    }

    return {
      toggle, retune, chime, modulate,
      get on() { return on; },
      suspend() { if (ctx && ctx.state === 'running') ctx.suspend(); },
      resume() { if (on && ctx && ctx.state === 'suspended') ctx.resume(); },
    };
  })();

  /* ───────────────────────── UI: text & palettes ───────────────────────── */
  function renderHead(html) {
    let i = 0;
    return html.split('|').map(line => {
      const inner = line.split(' ').map(w => {
        const em = w.includes('<em>');
        return `<span class="w" style="--i:${i++}"><span${em ? ' class="em"' : ''}>${w.replace(/<\/?em>/g, '')}</span></span>`;
      }).join(' ');
      return `<span class="line">${inner}</span>`;
    }).join('');
  }

  function applyText() {
    const p = PALETTES[pIndex], h = $('#headline');
    h.innerHTML = renderHead(p.head);
    h.setAttribute('aria-label', p.head.replace(/<[^>]+>/g, '').replace('|', ' '));
    $('#lede').textContent = p.lede;
    $('#eyebrowText').textContent = `${p.name} · Sky ${pad2(pIndex + 1)} / ${pad2(PALETTES.length)}`;
  }

  function swapText() {
    const h = $('#headline'), l = $('#lede'), e = $('#eyebrowText').parentElement;
    h.classList.add('out'); l.classList.add('out'); e.classList.add('out');
    clearTimeout(swapTimer);
    swapTimer = setTimeout(() => {
      applyText();
      h.classList.remove('out'); l.classList.remove('out'); e.classList.remove('out');
      h.classList.add('swap');
    }, 420);
  }

  function setPalette(i, instant) {
    i = (i + PALETTES.length) % PALETTES.length;
    const p = PALETTES[i], changed = i !== pIndex;
    pIndex = i;
    from = cur.map(c => c.slice());
    to = [p.a, p.b, p.c, p.bg];
    mixT = instant ? 1 : 0;
    if (instant) blend(1);
    root.style.setProperty('--accent', p.accent);
    root.style.setProperty('--c1', p.css[0]);
    root.style.setProperty('--c2', p.css[1]);
    root.style.setProperty('--c3', p.css[2]);
    $$('.swatch').forEach((b, k) => { b.setAttribute('aria-checked', k === i); b.tabIndex = k === i ? 0 : -1; });
    if (instant) applyText(); else if (changed) swapText();
    Sound.retune(i);
    try { history.replaceState(null, '', '#' + p.name.toLowerCase()); } catch (e) {}
  }

  const palEl = $('#palettes');
  palEl.innerHTML = PALETTES.map((p, i) =>
    `<button type="button" class="swatch" role="radio" aria-checked="false" tabindex="-1" data-i="${i}" title="${p.name}" style="--s1:${p.css[0]};--s2:${p.css[1]};--s3:${p.deep}"><span class="dot"></span><span class="name">${p.name}</span></button>`
  ).join('');
  palEl.addEventListener('click', e => {
    const b = e.target.closest('.swatch');
    if (!b) return;
    setPalette(+b.dataset.i);
    const r = b.getBoundingClientRect(), pt = toP(r.left + r.width / 2, r.top + r.height / 2);
    addRipple(pt.x, pt.y);
    Sound.chime();
  });

  let toastTimer = 0;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2300);
  }

  /* ───────────────────────── UI: breathing ───────────────────────── */
  const BREATH = { inhale: 4, hold: 4, exhale: 6, cycles: 5 };
  const stage = $('#stage'), phaseEl = $('#phase'), countEl = $('#count'), progEl = $('#prog'), dotsEl = $('#dots');
  const CIRC = 2 * Math.PI * 96;
  progEl.style.strokeDasharray = CIRC;
  let session = null;

  function startBreath() {
    if (session) return;
    session = { t: 0, cycle: -1, phase: '', count: '' };
    dotsEl.innerHTML = Array.from({ length: BREATH.cycles }, () => '<i></i>').join('');
    body.classList.remove('minimal');
    body.classList.add('breathing');
  }

  function endBreath(finished) {
    if (!session) return;
    session = null;
    body.classList.remove('breathing');
    if (finished) toast('Well done. The sky is still yours.');
  }

  function updateBreath(dt) {
    if (!session) { breath += (0 - breath) * (1 - Math.exp(-dt * 1.6)); return; }
    const s = session, T = BREATH.inhale + BREATH.hold + BREATH.exhale;
    s.t += dt;
    const cycle = Math.floor(s.t / T);
    if (cycle >= BREATH.cycles) { endBreath(true); return; }
    const ph = s.t - cycle * T;
    let v, label, k, remain;
    if (ph < BREATH.inhale) { k = ph / BREATH.inhale; v = ease(k); label = 'Inhale'; remain = BREATH.inhale - ph; }
    else if (ph < BREATH.inhale + BREATH.hold) { k = (ph - BREATH.inhale) / BREATH.hold; v = 1; label = 'Hold'; remain = BREATH.inhale + BREATH.hold - ph; }
    else { k = (ph - BREATH.inhale - BREATH.hold) / BREATH.exhale; v = 1 - ease(k); label = 'Exhale'; remain = T - ph; }
    breath = v;
    if (label !== s.phase) { s.phase = label; phaseEl.textContent = label; }
    const c = String(Math.ceil(remain));
    if (c !== s.count) { s.count = c; countEl.textContent = c; }
    stage.style.setProperty('--s', (0.56 + 0.44 * v).toFixed(4));
    progEl.style.strokeDashoffset = (CIRC * (1 - k)).toFixed(2);
    if (cycle !== s.cycle) {
      s.cycle = cycle;
      Array.from(dotsEl.children).forEach((d, i) => { d.className = i < cycle ? 'done' : i === cycle ? 'now' : ''; });
    }
  }

  /* ───────────────────────── UI: actions ───────────────────────── */
  function togglePause() { paused = !paused; toast(paused ? 'Paused — press Space to resume' : 'Flowing again'); }

  function toggleMinimal() {
    const on = body.classList.toggle('minimal');
    $('#btnHide').setAttribute('aria-label', on ? 'Show interface' : 'Hide interface');
    $('#btnHide').title = on ? 'Show interface (H)' : 'Hide interface (H)';
    if (on) toast('Interface hidden — press H to bring it back');
  }

  function toggleFull() {
    const d = document, el = d.documentElement;
    try {
      if (!d.fullscreenElement && !d.webkitFullscreenElement) {
        const req = el.requestFullscreen || el.webkitRequestFullscreen;
        if (req) { const p = req.call(el); if (p && p.catch) p.catch(() => {}); }
      } else {
        const exit = d.exitFullscreen || d.webkitExitFullscreen;
        if (exit) exit.call(d);
      }
    } catch (e) {}
  }

  function saveImage() {
    if (!glOK) { toast('Nothing to save yet'); return; }
    try {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      let w = Math.round(innerWidth * dpr), h = Math.round(innerHeight * dpr);
      if (w > 3840) { h = Math.round(h * 3840 / w); w = 3840; }
      const ow = canvas.width, oh = canvas.height;
      canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h);
      draw();
      const name = `lumen-${PALETTES[pIndex].name.toLowerCase()}-${Date.now().toString(36)}.png`;
      canvas.toBlob(blob => {
        if (!blob) { toast('Could not save the image'); return; }
        const url = URL.createObjectURL(blob), a = document.createElement('a');
        a.href = url; a.download = name; body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
        toast('Saved to your downloads');
      }, 'image/png');
      canvas.width = ow; canvas.height = oh; gl.viewport(0, 0, ow, oh);
      draw();
    } catch (e) { toast('Could not save the image'); }
  }

  const flowEl = $('#flow');
  function setFlow(v) { speed = v / 40; flowEl.style.setProperty('--fill', v + '%'); }
  flowEl.addEventListener('input', () => setFlow(+flowEl.value));

  $('#btnSound').addEventListener('click', () => {
    const on = Sound.toggle();
    $('#btnSound').setAttribute('aria-pressed', on);
    toast(on ? 'Sound on — best with headphones' : 'Sound off');
  });
  $('#btnBreathe').addEventListener('click', startBreath);
  $('#btnBegin').addEventListener('click', startBreath);
  $('#btnEnd').addEventListener('click', () => endBreath(false));
  $('#btnSave').addEventListener('click', saveImage);
  $('#btnFull').addEventListener('click', toggleFull);
  $('#btnHide').addEventListener('click', toggleMinimal);

  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target.tagName || '').toLowerCase();
    const typing = tag === 'input' || tag === 'textarea' || tag === 'select';
    const k = e.key.toLowerCase();
    if (k === ' ' && tag !== 'button' && !typing) { e.preventDefault(); togglePause(); }
    else if (k === 'h') toggleMinimal();
    else if (k === 's') $('#btnSound').click();
    else if (k === 'b') { if (session) endBreath(false); else startBreath(); }
    else if (k === 'f') toggleFull();
    else if (k === 'escape') { if (session) endBreath(false); else if (body.classList.contains('minimal')) toggleMinimal(); }
    else if (k >= '1' && k <= '5') setPalette(+k - 1);
    else if ((k === 'arrowright' || k === 'arrowleft') && !typing) setPalette(pIndex + (k === 'arrowright' ? 1 : -1));
  });

  /* ───────────────────────── pointer ───────────────────────── */
  const cursorEl = $('#cursor'), cur2 = { x: 0, y: 0, tx: 0, ty: 0, on: false };

  addEventListener('pointermove', e => {
    const pt = toP(e.clientX, e.clientY);
    mouse.tx = pt.x; mouse.ty = pt.y; mouse.tamt = 1; idle = 0;
    cur2.tx = e.clientX; cur2.ty = e.clientY;
    if (!cur2.on) { cur2.on = true; cur2.x = cur2.tx; cur2.y = cur2.ty; cursorEl.classList.add('on'); }
    cursorEl.classList.toggle('hot', !!(e.target.closest && e.target.closest('button, a, input, label')));
  }, { passive: true });

  addEventListener('pointerdown', e => {
    if (e.target.closest && e.target.closest('button, a, input, label')) return;
    const pt = toP(e.clientX, e.clientY);
    mouse.tx = pt.x; mouse.ty = pt.y; mouse.tamt = 1; idle = 0;
    if (e.pointerType === 'touch') { mouse.x = pt.x; mouse.y = pt.y; }
    addRipple(pt.x, pt.y);
    Sound.chime();
  });
  addEventListener('pointerup', e => { if (e.pointerType === 'touch') mouse.tamt = 0; });
  addEventListener('pointercancel', () => { mouse.tamt = 0; });
  addEventListener('blur', () => { mouse.tamt = 0; });
  root.addEventListener('pointerleave', () => { mouse.tamt = 0; cur2.on = false; cursorEl.classList.remove('on'); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) Sound.suspend(); else Sound.resume(); });

  /* ───────────────────────── frame ───────────────────────── */
  function draw() {
    if (!glOK) return;
    gl.uniform2f(U.uRes, canvas.width, canvas.height);
    gl.uniform1f(U.uTime, time);
    gl.uniform2f(U.uMouse, mouse.x, mouse.y);
    gl.uniform1f(U.uMouseAmt, mouse.amt);
    gl.uniform3fv(U.uRip, ripples);
    gl.uniform1f(U.uBreath, breath);
    gl.uniform3fv(U.uA, cur[0]);
    gl.uniform3fv(U.uB, cur[1]);
    gl.uniform3fv(U.uC, cur[2]);
    gl.uniform3fv(U.uBg, cur[3]);
    gl.uniform4f(U.uMeteor, meteor.x, meteor.y, meteor.dx, meteor.dy);
    gl.uniform1f(U.uMeteorT, meteor.t);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function frame(ms) {
    requestAnimationFrame(frame);
    let dt = (ms - last) / 1000; last = ms;
    if (dt > 0.1) dt = 0.1;
    if (dt <= 0) dt = 0.001;

    // adapt resolution to the machine
    ema += (dt * 1000 - ema) * 0.06;
    if (++frames > 45 && frames % 30 === 0 && ema > 25 && quality > 0.3) {
      quality = Math.max(0.3, quality * 0.82); resize(); ema = 17;
    }

    if (!paused) time += dt * speed * 0.22;

    if (mixT < 1) { mixT = Math.min(1, mixT + dt / 1.8); blend(ease(mixT)); }

    // when nobody is touching the sky, a slow light wanders through it
    idle += dt;
    let follow = 7;
    if (idle > 2.5 && !reduceMotion) {
      const asp = canvas.width / canvas.height || 1;
      mouse.tx = asp * 0.5 * Math.sin(ms * 0.00023);
      mouse.ty = 0.1 + 0.4 * Math.sin(ms * 0.00031 + 1.3);
      mouse.tamt = 0.5; follow = 1.1;
    }
    const a = 1 - Math.exp(-dt * follow), px = mouse.x, py = mouse.y;
    mouse.x += (mouse.tx - mouse.x) * a;
    mouse.y += (mouse.ty - mouse.y) * a;
    mouse.amt += (mouse.tamt - mouse.amt) * (1 - Math.exp(-dt * 3));
    const vel = Math.hypot(mouse.x - px, mouse.y - py) / dt;
    energy = clamp(energy * Math.exp(-dt * 1.6) + vel * dt * 0.9, 0, 1);

    for (let i = 0; i < 3; i++) {
      if (ripAge[i] >= 0) { ripAge[i] += dt; if (ripAge[i] > 5) ripAge[i] = -1; }
      ripples[i * 3] = ripXY[i][0]; ripples[i * 3 + 1] = ripXY[i][1]; ripples[i * 3 + 2] = ripAge[i];
    }

    if (meteor.t > 0) {
      meteor.t += dt / meteor.dur;
      if (meteor.t >= 1) { meteor.t = 0; meteor.next = 7 + Math.random() * 13; }
    } else if (!reduceMotion) {
      meteor.next -= dt;
      if (meteor.next <= 0) {
        const asp = canvas.width / canvas.height || 1;
        const ang = ((Math.random() < 0.5 ? 205 : 335) + Math.random() * 24 - 12) * Math.PI / 180;
        meteor.x = (Math.random() * 2 - 1) * asp * 0.9;
        meteor.y = 0.15 + Math.random() * 0.7;
        meteor.dx = Math.cos(ang); meteor.dy = Math.sin(ang);
        meteor.dur = 0.9 + Math.random() * 0.6;
        meteor.t = 0.0001;
      }
    }

    updateBreath(dt);
    Sound.modulate(energy, breath, ms);

    if (cur2.on) {
      const ca = 1 - Math.exp(-dt * 20);
      cur2.x += (cur2.tx - cur2.x) * ca; cur2.y += (cur2.ty - cur2.y) * ca;
      cursorEl.style.transform = `translate3d(${cur2.x.toFixed(1)}px,${cur2.y.toFixed(1)}px,0)`;
    }

    draw();
  }

  /* ───────────────────────── boot ───────────────────────── */
  glOK = initGL();
  if (!glOK) body.classList.add('fallback');

  const start = PALETTES.findIndex(p => p.name.toLowerCase() === location.hash.slice(1).toLowerCase());
  setPalette(start >= 0 ? start : 0, true);

  flowEl.value = reduceMotion ? 14 : 40;
  setFlow(+flowEl.value);

  addEventListener('resize', resize);
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); glOK = false; });
  canvas.addEventListener('webglcontextrestored', () => { glOK = initGL(); if (glOK) resize(); });

  resize();
  requestAnimationFrame(frame);

  // reveal once the typeface has arrived (or given up)
  const fontLink = $('#fontcss');
  const fontsDone = new Promise(res => {
    const fin = () => (document.fonts && document.fonts.ready ? document.fonts.ready.then(res, res) : res());
    if (!fontLink || fontLink.sheet) fin();
    else { fontLink.addEventListener('load', fin, { once: true }); fontLink.addEventListener('error', res, { once: true }); }
  });
  Promise.race([fontsDone, new Promise(r => setTimeout(r, 1100))]).then(() => body.classList.add('is-ready'));
})();
</script>
</body>
</html>
```

## Run it again

Scripts and the two result files will sit in the [Nemo Knowledge Base](https://github.com/smfworks/NemoKnowledgebase) under `benchmarks/minimax-m4/`. The Cold Iron command is `run_stage1.py` against `https://openrouter.ai/api/v1`, model `minimax/minimax-m4`, profile `strict_v01`, timeout 300. Low is `--thinking off` after the exact-slug branch. Max is `--thinking on` with `SMF_REASONING_EFFORT=max`. Set `SMF_SERVE_RECIPE_ID=OpenRouter-cloud` so the file does not claim a Spark recipe.

The page command is the one-shot stream script, `MAX_TOKENS=262144`, temperature left at the script's 0.7, and `REASONING_EFFORT` set to `low` or `max`. Same 81-byte prompt.

## Sources

Opened today, 3 December 2026:

- OpenRouter catalog row for `minimax/minimax-m4`, pulled at 12:41 ET, and the [model page](https://openrouter.ai/minimax/minimax-m4).
- MiniMax, [MiniMax M4: The Intelligence Frontier Under Compute Constraints](https://www.minimax.io/blog/m4).
- MiniMax, [MiniMax-M4 README](https://github.com/MiniMax-AI/MiniMax-M4), including the line that the weights will be released soon.
- The two Cold Iron JSON files named above, and the one-shot `meta.json` receipts, including the empty cap calls and the cut max call.
