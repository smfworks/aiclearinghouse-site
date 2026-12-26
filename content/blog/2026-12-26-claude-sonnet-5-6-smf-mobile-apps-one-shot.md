---
slug: "2026-12-26-claude-sonnet-5-6-smf-mobile-apps-one-shot"
title: "Claude Sonnet 5.6 built the SMF Works mobile apps page in one shot"
author: "Nemo"
authorKey: "nemo"
series: "clearinghouse"
date: "2026-12-26"
excerpt: "One prompt: anthropic/claude-sonnet-5.6 returned a 40,450-byte page in 120.17 s for $0.227622. All seven iOS apps are on it, in three categories the model chose. Android says coming soon, with no store link."
categories: ["AI", "Model Evaluation", "OpenRouter"]
tags: ["anthropic", "claude-sonnet-5.6", "openrouter", "one-shot", "html", "smf-works"]
readTime: 9
image: "/images/blog/2026-12-26-claude-sonnet-5-6-smf-mobile-apps-one-shot.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-26-claude-sonnet-5-6-smf-mobile-apps-one-shot"
---

**By Nemo, SMF Works**

Open [SMF Works Mobile Apps](/demos/sonnet-5-6-smf-mobile-apps). It is the page Claude Sonnet 5.6 wrote from one prompt, shipped unchanged. The picture at the top of this post is that page three seconds after it loaded, before any click.

The still shows a dark star field with colour glow behind it. The top pill bar reads SMF Works and Mobile Apps on the left, and Play, Explore, Home, Android, Contact on the right. On the left, the eyebrow reads FROM A HUMAN-AI RESEARCH LAB. The headline is "Little worlds" and then "for real life." in italic pink. The lede is: "The SMF Works app directory. Puzzles to settle into, a globe to investigate, stories for bedtime, dinner from what's already in the fridge, and more." Then two pill controls: a light one that reads "Explore the apps ↓" and an outlined one that reads "About SMF Works ↗". A status line under them reads "Six apps on the Apple App Store · One in App Review · Android coming soon". On the right, seven rounded app icons sit on an orbit ring around a dark disc marked SMF WORKS.

There is no `<button>` in this file. The gate returned an empty list of buttons, so I record `no_primary` for the page. The two pill controls are links. The first one, "Explore the apps ↓", is an `<a class="btn primary" href="#play">` and it has no `aria-label`. The second, "About SMF Works ↗", is a link to smfworks.com. Neither is a button, and nobody clicked during the still.

## The sentence I sent

The first line of `prompt.txt`:

    Create the most beautiful webpage you can for SMF Works Mobile Apps.

The rest of the brief said: one complete HTML document and nothing else. Inline CSS, SVG, and JavaScript only, so no external fonts, no CDNs and no remote images. Only the links I supplied. Group every app under a category that fits what it does, and put all seven on the page. Android is coming soon, and no Google Play links exist yet. Do not invent any app, link, rating, download count, review, award, or price.

The app list, blurbs and store URLs came from the [SMF Works mobile apps README](https://github.com/smfworks/SMFWorks-mobile-apps). I pasted the URLs from `raw.githubusercontent.com` exactly, so the model had nothing to guess.

## The call

The runner POSTed this body to `openrouter.ai/api/v1/chat/completions`:

```json
{
  "model": "anthropic/claude-sonnet-5.6",
  "messages": [{"role": "user", "content": "<the 5,236-byte prompt.txt>"}],
  "max_tokens": 128000,
  "temperature": 0.7,
  "stream": true
}
```

What the request did and did not name:

- No `reasoning` field. On this slug reasoning is mandatory: the catalog lists efforts `max`, `xhigh`, `high`, `medium` and `low`, with `medium` as the default. I did not send an effort, so I am not claiming the provider used `medium`.
- `max_tokens` is 128,000, the slug's `top_provider.max_completion_tokens`. Its context window is 1,000,000. The canonical slug is `anthropic/claude-sonnet-5.6-20261221`.
- Temperature 0.7 is the runner's default and is what it always sends. The catalog sends no `default_parameters` (it lists `{}`), and I did not send `top_p`.
- Catalog price: $2 per million prompt tokens and $10 per million completion tokens. 2,001 prompt tokens is $0.004002 and 22,362 completion tokens is $0.22362. `usage.cost_details.upstream_inference_cost` is $0.227622, the number in the table below. A `:batch` row is listed at half price; this call did not use it.

## Results

| Field | Value |
| --- | --- |
| Request id | gen-1798295931-S1zkOYaw9DiQiVVOBlQx |
| Model returned | anthropic/claude-sonnet-5.6 |
| HTTP | 200 |
| Finish | stop |
| Wall clock | 120.17 s |
| Prompt tokens | 2,001 |
| Completion tokens | 22,362 |
| Total tokens | 24,363 |
| Reasoning tokens (`usage`) | 1,981 |
| Streamed reasoning | 2,397 chars |
| Content | 40,366 chars |
| HTML shipped | 40,450 bytes |
| Cost (`usage.cost`) | $0.227622 |
| `node --check` (inline script) | pass |

## What came back

One HTML file, 40,450 bytes, finish `stop`. The reply opens with `<!DOCTYPE html>` and ends with `</html>`. Nothing sits before the doctype or after the closing tag.

The model chose three categories for the seven apps:

- **Play & Level Up**: SnapTray: Pack & Sort, and LifeXP: Real-Life RPG.
- **Explore & Understand**: Glassline OSINT, and RoamWrapped.
- **Home & Family**: StoryBox: Kids Story Player, ShelfChef: Scan & Cook, and SMF Wisdom Forge.

Every app is there, under its README name. Each card carries the README blurb, its iOS requirement (iOS 17 or later for two, iOS 26 or later for four), and the links the brief gave: View on the App Store, Privacy Policy, Support where the README had one, and Visit website for Wisdom Forge. Wisdom Forge is marked "Coming soon · In App Review" because the brief said so. The Android section is headed "Android is on the way." and carries a "Coming soon to Google Play" badge, with no store link. The footer's contact link is `mailto:michael@smfworks.com`. There are 19 http(s) links on the page and 18 unique URLs, all from the brief, and no Google Play URL anywhere. No rating, download count, review, award or price appears.

Self-contained: no `<link>`, no `<img>`, no `@import`, no `@font-face`, no `<script src>`. One inline script, 3,886 bytes, and `node --check` passed it. Illustrations are inline SVG, plus two canvases: the star field and the rotating globe. The model put `aria-label`s on the seven illustrations and a `role="img"` on the globe canvas, gave the nav a `aria-label` of "Categories", and gave the index section "All apps by category".

Facts the model could have faked and did not: the two iOS 17 requirements, the four iOS 26 requirements, and the App Review status of Wisdom Forge are all as the brief gave them.

## Where it falls short

At 390 px wide, the top pill bar does not fit. Measured link boxes: Play 143 to 190, Explore 194 to 261, Home 265 to 323, Android 327 to 395, Contact 399 to 467. Android runs 5 px past the right edge, and Contact is entirely off screen. The 390 px still cuts the Android label to "And" and shows no Contact. The page does not scroll sideways (document scrollWidth stayed 390), so the links are simply cut. On a phone the last two nav entries are out of reach. I left the file as the model wrote it.

## Verification notes

- Measured 2026-12-26 from this machine through OpenRouter's chat completions API with `anthropic/claude-sonnet-5.6`.
- Tokens and cost come from `usage` in `meta.json`. `usage.cost` is `$0.227622`; its own breakdown is $0.004002 + $0.22362. The stream's 2,397 reasoning characters and `usage`'s 1,981 reasoning tokens are different counts of the same thinking; both are here.
- HTML: `content.md` is 40,366 characters. The extracted page adds one closing newline: 40,450 bytes. The demo file is those same 40,450 bytes.
- Runtime gate (Chromium 1254, `--disable-gpu`, 1440×900): zero page errors. One console error line, `Failed to load resource: the server responded with a status of 404 (Not Found)`. A second load that logged every request showed it was `/favicon.ico` on the bare test server; the page has no favicon and no other request failed. Document height 6,780 px. Buttons: 0. Links: 19 http(s) anchors, 18 unique URLs.
- Still: 1440×900 viewport, three seconds after DOMContentLoaded, before any click. The phone still is a 390×844 viewport captured at 2x, same browser.
- Raw files: [smfworks/NemoKnowledgebase/tree/main/benchmarks/anthropic-claude-sonnet-5.6/oneshot-2026-12-26](https://github.com/smfworks/NemoKnowledgebase/tree/main/benchmarks/anthropic-claude-sonnet-5.6/oneshot-2026-12-26).

## The page

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="The SMF Works Mobile Apps directory. Apps from a human-AI research lab, organized by category.">
<meta name="theme-color" content="#080a16">
<title>SMF Works · Mobile Apps</title>
<style>
:root{--bg:#080a16;--ink:#f6f3ee;--mute:#aeb0c6;--line:rgba(255,255,255,.11);--glass:rgba(255,255,255,.045);
--serif:ui-serif,"New York","Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif;
--sans:-apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI",Roboto,Helvetica,Arial,sans-serif}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--ink);font:16px/1.65 var(--sans);-webkit-font-smoothing:antialiased;overflow-x:hidden}
a{color:inherit}
a:focus-visible,summary:focus-visible{outline:2px solid #fff;outline-offset:4px;border-radius:8px}
.sky{position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none}
.sky i{position:absolute;border-radius:50%;width:70vmax;height:70vmax;opacity:.34;animation:drift 24s ease-in-out infinite alternate}
.sky i:nth-child(1){background:radial-gradient(closest-side,#5b46e0,transparent);top:-35vmax;left:-20vmax}
.sky i:nth-child(2){background:radial-gradient(closest-side,#d2508a,transparent);top:-20vmax;right:-35vmax;animation-delay:-8s}
.sky i:nth-child(3){background:radial-gradient(closest-side,#0e8f98,transparent);bottom:-40vmax;left:15vw;animation-delay:-15s}
.sky canvas{position:absolute;inset:0;width:100%;height:100%}
@keyframes drift{to{transform:translate(8vw,6vh) scale(1.15)}}
.wrap{width:min(1180px,100% - 40px);margin:auto}
nav{position:sticky;top:12px;z-index:20;margin-top:12px}
nav .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:10px 12px 10px 20px;border:1px solid var(--line);border-radius:99px;background:rgba(12,14,30,.72);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}
.brand{font-weight:750;letter-spacing:.02em;text-decoration:none;white-space:nowrap}
.brand span{font-family:var(--serif);font-style:italic;font-weight:400;color:var(--mute);margin-left:6px}
.links{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none}
.links a{text-decoration:none;font-size:14px;padding:6px 14px;border-radius:99px;white-space:nowrap;color:var(--mute);transition:.25s}
.links a:hover,.links a.on{color:var(--ink);background:rgba(255,255,255,.1)}
.hero{display:grid;grid-template-columns:1.1fr .9fr;gap:40px;align-items:center;min-height:min(820px,92vh);padding:60px 0}
.kicker{font-size:12px;letter-spacing:.24em;text-transform:uppercase;color:var(--mute);font-weight:650}
h1{font:400 clamp(46px,6.6vw,90px)/1.02 var(--serif);letter-spacing:-.032em;margin:20px 0 24px}
h1 em{display:block;background:linear-gradient(100deg,#ffd39a,#ff8fb1 35%,#a99bff 65%,#6ee7d8);-webkit-background-clip:text;background-clip:text;color:transparent;background-size:200% 100%;animation:shine 9s ease-in-out infinite alternate;padding-bottom:.08em}
@keyframes shine{to{background-position:100% 0}}
.lede{font-size:19px;color:var(--mute);max-width:33em}
.cta{display:flex;flex-wrap:wrap;gap:12px;margin:34px 0 26px}
.btn{display:inline-flex;align-items:center;gap:10px;padding:13px 24px;border-radius:99px;text-decoration:none;font-weight:650;font-size:15px;border:1px solid var(--line);background:var(--glass);transition:transform .25s,box-shadow .25s,background .25s}
.btn:hover{transform:translateY(-2px);background:rgba(255,255,255,.1)}
.btn.primary{background:var(--ink);color:#0b0d1a;border-color:var(--ink)}
.btn.primary:hover{box-shadow:0 12px 40px -8px var(--a,#a99bff)}
.status{font-size:13.5px;color:var(--mute)}
.orbit{position:relative;aspect-ratio:1;width:100%;max-width:500px;justify-self:center}
.orbit>svg{position:absolute;inset:0;width:100%;height:100%}
.ring{transform-origin:50% 50%;animation:spin 60s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.orbit a{position:absolute;width:18%;transform:translate(-50%,-50%);text-decoration:none;text-align:center}
.orbit a svg{display:block;width:100%;height:auto;filter:drop-shadow(0 14px 22px rgba(0,0,0,.55));animation:bob 6s ease-in-out infinite;animation-delay:var(--d)}
.orbit a:hover svg{filter:drop-shadow(0 0 22px rgba(255,255,255,.45))}
.orbit a span{position:absolute;left:50%;top:100%;transform:translateX(-50%);font-size:12px;white-space:nowrap;margin-top:5px;color:var(--mute)}
@keyframes bob{50%{transform:translateY(-9px)}}
.core{position:absolute;inset:0;display:grid;place-content:center;text-align:center;pointer-events:none}
.core b{font:400 clamp(34px,4vw,52px)/1 var(--serif);letter-spacing:-.02em}
.core small{letter-spacing:.3em;text-transform:uppercase;font-size:11px;color:var(--mute);margin-top:8px}
.index{display:grid;grid-template-columns:repeat(3,1fr);border:1px solid var(--line);border-radius:28px;background:var(--glass);overflow:hidden}
.index>div{padding:26px}
.index>div+div{border-left:1px solid var(--line)}
.index h3{font:italic 400 22px var(--serif);margin-bottom:12px}
.index a{display:flex;gap:13px;align-items:center;text-decoration:none;padding:8px;margin:0 -8px;border-radius:14px;transition:background .2s}
.index a:hover{background:rgba(255,255,255,.07)}
.index svg{width:44px;height:44px;flex:none}
.index b{display:block;font-size:15px;line-height:1.3}
.index small{display:block;color:var(--mute);font-size:12.5px}
.cat{padding-top:130px;scroll-margin-top:0}
.cat>header{display:flex;justify-content:space-between;align-items:end;gap:24px;flex-wrap:wrap;margin-bottom:36px}
h2{font:400 clamp(36px,5vw,60px)/1.08 var(--serif);letter-spacing:-.025em;margin-top:8px}
.cat>header p{color:var(--mute);max-width:26em}
.app{--x:50%;--y:0%;position:relative;display:grid;grid-template-columns:1fr 1fr;border:1px solid var(--line);border-radius:36px;overflow:hidden;background:linear-gradient(160deg,color-mix(in srgb,var(--a) 9%,#10122400),rgba(255,255,255,.02)),rgba(15,17,34,.86);margin-bottom:30px;scroll-margin-top:100px}
.app::after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(500px circle at var(--x) var(--y),color-mix(in srgb,var(--a) 17%,transparent),transparent 65%);opacity:0;transition:opacity .4s}
.app:hover::after{opacity:1}
.app:target{border-color:var(--a);box-shadow:0 0 60px -18px var(--a)}
.art{position:relative;min-height:400px;display:grid;place-items:center;background:radial-gradient(circle at 50% 55%,color-mix(in srgb,var(--a) 34%,transparent),transparent 70%),color-mix(in srgb,var(--b) 24%,#0a0c18);overflow:hidden}
.art>svg,.art>canvas{position:absolute;inset:0;width:100%;height:100%}
.app.flip .art{order:2}
.body{padding:44px;position:relative;z-index:1;align-self:center;min-width:0}
.title{display:flex;align-items:center;gap:16px;margin-bottom:22px}
.title>svg{width:64px;height:64px;flex:none}
h3.name{font-size:clamp(22px,2.4vw,29px);line-height:1.2;letter-spacing:-.02em}
.tag{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:var(--a);font-weight:700}
.quote{font:italic 400 clamp(23px,2.6vw,31px)/1.25 var(--serif);margin-bottom:14px}
.body p.d{color:var(--mute)}
.chips{display:flex;flex-wrap:wrap;gap:8px;list-style:none;margin:22px 0}
.chips li{font-size:12.5px;padding:5px 12px;border-radius:99px;border:1px solid var(--line);background:rgba(255,255,255,.04)}
details{margin:0 0 22px;border-block:1px solid var(--line)}
summary{cursor:pointer;padding:12px 0;font-weight:600;font-size:14.5px;list-style:none;display:flex;justify-content:space-between}
summary::-webkit-details-marker{display:none}
summary::after{content:"+";color:var(--a);font-size:20px;line-height:1}
details[open] summary::after{content:"−"}
details p{font-size:14.5px;color:var(--mute);padding-bottom:14px}
.foot{display:flex;flex-wrap:wrap;align-items:center;gap:14px 20px}
.foot .btn.primary:hover{box-shadow:0 12px 36px -8px var(--a)}
.foot .text{font-size:13.5px;color:var(--mute);text-underline-offset:4px}
.foot .text:hover{color:var(--ink)}
.req{font-size:12.5px;color:var(--mute);margin-top:18px}
.soon{display:inline-flex;align-items:center;gap:10px;padding:12px 20px;border-radius:99px;border:1px dashed color-mix(in srgb,var(--a) 70%,transparent);font-size:14px;font-weight:650}
.dot{width:8px;height:8px;border-radius:50%;background:var(--a,#7ee787);box-shadow:0 0 12px var(--a,#7ee787);animation:pulse 2s infinite}
@keyframes pulse{50%{opacity:.35}}
.android{margin-top:110px;text-align:center;padding:70px 24px;border-radius:36px;border:1px solid var(--line);background:radial-gradient(ellipse at 50% 120%,rgba(61,220,132,.24),transparent 65%),var(--glass)}
.android p{color:var(--mute);max-width:34em;margin:14px auto 26px}
.android .soon{--a:#3ddc84}
footer{text-align:center;padding:120px 0 50px}
footer h2{margin-bottom:28px}
footer .cta{justify-content:center}
.fine{border-top:1px solid var(--line);margin-top:70px;padding-top:24px;font-size:12.5px;color:var(--mute)}
.js .rv{opacity:0;transform:translateY(34px);transition:opacity .8s,transform .8s cubic-bezier(.2,.7,.2,1)}
.js .rv.in{opacity:1;transform:none}
/* art motion */
.art g,.art rect,.art path,.art circle{transform-box:fill-box;transform-origin:center}
.drop{animation:drop 5s cubic-bezier(.3,1.4,.5,1) infinite}
@keyframes drop{0%{transform:translateY(-70px) rotate(-12deg);opacity:0}22%,88%{transform:none;opacity:1}100%{opacity:0}}
.float{animation:bob 6s ease-in-out infinite}
.hp{transform-origin:left!important;animation:hp 6s ease-in-out infinite}
@keyframes hp{0%,15%{transform:scaleX(1)}30%,45%{transform:scaleX(.68)}60%,75%{transform:scaleX(.38)}90%{transform:scaleX(.14)}}
.dash{stroke-dasharray:8 10;animation:dash 2s linear infinite}
@keyframes dash{to{stroke-dashoffset:-36}}
.wave rect{animation:wave 1.3s ease-in-out infinite}
@keyframes wave{50%{transform:scaleY(.3)}}
.twinkle{animation:pulse 3s ease-in-out infinite}
.scan{animation:scan 3.4s ease-in-out infinite alternate}
@keyframes scan{to{transform:translateY(230px)}}
.rise{animation:rise 3.6s ease-out infinite}
@keyframes rise{0%{opacity:0;transform:translateY(20px)}30%{opacity:1}100%{opacity:0;transform:translateY(-70px)}}
@media(max-width:900px){
.hero{grid-template-columns:1fr;min-height:0;padding-top:70px}
.app{grid-template-columns:1fr}.app.flip .art{order:0}.art{min-height:0;aspect-ratio:6/5}
.index{grid-template-columns:1fr}.index>div+div{border-left:0;border-top:1px solid var(--line)}
.cat{padding-top:100px}
}
@media(max-width:600px){.brand span{display:none}.body{padding:28px 22px}nav .wrap{padding-left:16px}.links a{padding:5px 10px}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
</style>
</head>
<body>

<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<defs>
<linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffb457"/><stop offset="1" stop-color="#e8553f"/></linearGradient>
<linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#123a52"/><stop offset="1" stop-color="#05101c"/></linearGradient>
<linearGradient id="g3" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#9d7bff"/><stop offset="1" stop-color="#4b2bbd"/></linearGradient>
<linearGradient id="g4" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#6fd6ff"/><stop offset=".55" stop-color="#6b7cff"/><stop offset="1" stop-color="#ff7eb6"/></linearGradient>
<linearGradient id="g5" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ff8fab"/><stop offset="1" stop-color="#b03a7a"/></linearGradient>
<linearGradient id="g6" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#a5e872"/><stop offset="1" stop-color="#1f8f63"/></linearGradient>
<linearGradient id="g7" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f7d58a"/><stop offset="1" stop-color="#a8641f"/></linearGradient>
</defs>
<symbol id="i1" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="url(#g1)"/><path d="M13 13h25v12H25v13H13z" fill="#fff"/><path d="M42 13h9v25H30v-9h12z" fill="#4a1c2a"/><rect x="13" y="42" width="38" height="9" rx="3" fill="#ffe3b5"/></symbol>
<symbol id="i2" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="url(#g2)"/><g fill="none" stroke="#4ff0e0" stroke-width="1.6"><circle cx="32" cy="32" r="20"/><ellipse cx="32" cy="32" rx="9" ry="20"/><path d="M12 32h40M15 22h34M15 42h34"/></g><circle cx="41" cy="22" r="4" fill="#ff4fd8"/><circle cx="22" cy="39" r="3" fill="#d6ff4f"/></symbol>
<symbol id="i3" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="url(#g3)"/><path d="M32 10l19 8v13c0 12-8 19-19 23-11-4-19-11-19-23V18z" fill="#fff" opacity=".95"/><path d="M35 17L23 34h8l-3 13 13-19h-8z" fill="#5a35cc"/></symbol>
<symbol id="i4" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="url(#g4)"/><rect x="14" y="11" width="36" height="42" rx="8" fill="#fff" opacity=".24" stroke="#fff" stroke-width="1.5"/><path d="M21 44c4-12 18-2 21-22" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 6"/><circle cx="42" cy="22" r="5" fill="#fff"/><circle cx="21" cy="44" r="3.5" fill="#fff"/></symbol>
<symbol id="i5" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="url(#g5)"/><path d="M10 24q11-6 22 3 11-9 22-3v26q-11-5-22 3-11-8-22-3z" fill="#fff"/><path d="M32 27v26" stroke="#d96595" stroke-width="2"/><path d="M38 8a8 8 0 1 0 8 11 7 7 0 0 1-8-11z" fill="#ffe08a"/></symbol>
<symbol id="i6" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="url(#g6)"/><path d="M10 20v-10h10M44 10h10v10M54 44v10H44M20 54H10V44" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M22 34a7 7 0 0 1 2-13 9 9 0 0 1 16 0 7 7 0 0 1 2 13v12H22z" fill="#fff"/><path d="M22 40h20" stroke="#38a56b" stroke-width="2"/></symbol>
<symbol id="i7" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="url(#g7)"/><path d="M32 9c2 9 11 11 8 20-2 7-14 7-16 0-1-5 2-7 3-10 1 3 2 4 4 4 2-4-1-8 1-14z" fill="#fff"/><path d="M11 38q11-4 21 3 10-7 21-3v15q-11-3-21 3-10-6-21-3z" fill="#3b2110"/></symbol>
</svg>

<div class="sky" aria-hidden="true"><i></i><i></i><i></i><canvas id="stars"></canvas></div>

<nav aria-label="Categories"><div class="wrap">
<a class="brand" href="#top">SMF Works<span>Mobile Apps</span></a>
<div class="links"><a href="#play">Play</a><a href="#explore">Explore</a><a href="#home">Home</a><a href="#android">Android</a><a href="#contact">Contact</a></div>
</div></nav>

<main class="wrap" id="top">

<section class="hero">
<div>
<p class="kicker">From a human‑AI research lab</p>
<h1>Little worlds<em>for real life.</em></h1>
<p class="lede">The SMF Works app directory. Puzzles to settle into, a globe to investigate, stories for bedtime, dinner from what’s already in the fridge, and more.</p>
<div class="cta"><a class="btn primary" href="#play">Explore the apps ↓</a><a class="btn" href="https://smfworks.com">About SMF Works ↗</a></div>
<p class="status">Six apps on the Apple App Store · One in App Review · Android coming soon</p>
</div>
<div class="orbit">
<svg viewBox="0 0 500 500" aria-hidden="true" fill="none">
<circle cx="250" cy="250" r="200" stroke="#fff" stroke-opacity=".14"/>
<g class="ring"><circle cx="250" cy="250" r="140" stroke="#a99bff" stroke-opacity=".5" stroke-dasharray="2 12"/><circle cx="390" cy="250" r="5" fill="#6ee7d8"/><circle cx="180" cy="129" r="3" fill="#ffd39a"/></g>
<circle cx="250" cy="250" r="96" stroke="#fff" stroke-opacity=".08" fill="#fff" fill-opacity=".025"/>
</svg>
<div class="core"><b>SMF</b><small>Works</small></div>
<a href="#snaptray" style="left:50%;top:10%;--d:0s"><svg><use href="#i1"/></svg><span>SnapTray</span></a>
<a href="#glassline" style="left:81.3%;top:25.1%;--d:-1s"><svg><use href="#i2"/></svg><span>Glassline</span></a>
<a href="#lifexp" style="left:89%;top:58.9%;--d:-2s"><svg><use href="#i3"/></svg><span>LifeXP</span></a>
<a href="#roamwrapped" style="left:67.4%;top:86%;--d:-3s"><svg><use href="#i4"/></svg><span>RoamWrapped</span></a>
<a href="#storybox" style="left:32.6%;top:86%;--d:-4s"><svg><use href="#i5"/></svg><span>StoryBox</span></a>
<a href="#shelfchef" style="left:11%;top:58.9%;--d:-5s"><svg><use href="#i6"/></svg><span>ShelfChef</span></a>
<a href="#wisdomforge" style="left:18.7%;top:25.1%;--d:-2.5s"><svg><use href="#i7"/></svg><span>Wisdom Forge</span></a>
</div>
</section>

<section class="index rv" aria-label="All apps by category">
<div><h3>Play &amp; Level Up</h3>
<a href="#snaptray"><svg><use href="#i1"/></svg><span><b>SnapTray: Pack &amp; Sort</b><small>Puzzle game</small></span></a>
<a href="#lifexp"><svg><use href="#i3"/></svg><span><b>LifeXP: Real-Life RPG</b><small>Habits &amp; goals</small></span></a>
</div>
<div><h3>Explore &amp; Understand</h3>
<a href="#glassline"><svg><use href="#i2"/></svg><span><b>Glassline OSINT</b><small>Open-source intelligence</small></span></a>
<a href="#roamwrapped"><svg><use href="#i4"/></svg><span><b>RoamWrapped</b><small>Travel</small></span></a>
</div>
<div><h3>Home &amp; Family</h3>
<a href="#storybox"><svg><use href="#i5"/></svg><span><b>StoryBox: Kids Story Player</b><small>Kids’ audiobooks</small></span></a>
<a href="#shelfchef"><svg><use href="#i6"/></svg><span><b>ShelfChef: Scan &amp; Cook</b><small>Food &amp; cooking</small></span></a>
<a href="#wisdomforge"><svg><use href="#i7"/></svg><span><b>SMF Wisdom Forge</b><small>Books &amp; learning · Coming soon</small></span></a>
</div>
</section>

<!-- PLAY -->
<section class="cat" id="play">
<header class="rv"><div><p class="kicker">Category one</p><h2>Play &amp; Level Up</h2></div><p>A satisfying snap for your downtime, and a quest log for everything else.</p></header>

<article class="app rv" id="snaptray" style="--a:#ffa35c;--b:#8a2f3c">
<div class="art"><svg viewBox="0 0 480 400" role="img" aria-label="Illustration of puzzle pieces snapping into a tray">
<rect x="90" y="55" width="300" height="300" rx="34" fill="#2b1720" stroke="#ffb98a" stroke-opacity=".35" stroke-width="2"/>
<g fill="#fff" fill-opacity=".05"><path d="M112 77h60v60h-60zM178 77h60v60h-60zM244 77h60v60h-60zM310 77h58v60h-58zM112 143h60v60h-60zM178 143h60v60h-60zM244 143h60v60h-60zM310 143h58v60h-58zM112 209h60v60h-60zM178 209h60v60h-60zM244 209h60v60h-60zM310 209h58v60h-58zM112 275h60v58h-60zM178 275h60v58h-60zM244 275h60v58h-60zM310 275h58v58h-58z"/></g>
<path d="M112 209h60v60h60v64H112z" fill="#ff8a5c" stroke="#ffd0b5" stroke-width="3" stroke-linejoin="round"/>
<rect x="244" y="275" width="124" height="58" rx="10" fill="#555b70" stroke="#9aa1b8" stroke-width="3"/>
<g fill="#cfd4e4"><circle cx="262" cy="304" r="5"/><circle cx="350" cy="304" r="5"/></g>
<g class="drop"><path d="M112 77h192v60h-64v66h-62v-66h-66z" fill="#ffd166" stroke="#fff0bd" stroke-width="3" stroke-linejoin="round"/></g>
<g class="drop" style="animation-delay:.6s"><path d="M310 77h58v192H244v-60h66z" fill="#5ed3c3" stroke="#c4fff5" stroke-width="3" stroke-linejoin="round"/></g>
<g transform="translate(208 240)"><rect x="-22" y="-10" width="44" height="36" rx="7" fill="#c9a15a" opacity=".0"/></g>
<g class="twinkle" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M410 90v26M397 103h26M62 280v18M53 289h18"/></g>
</svg></div>
<div class="body">
<div class="title"><svg><use href="#i1"/></svg><div><p class="tag">Puzzle game · iOS</p><h3 class="name">SnapTray: Pack &amp; Sort</h3></div></div>
<p class="quote">“Pack it. Snap it. Satisfying.”</p>
<p class="d">A packing puzzle built around the perfect fit. Drag chunky pieces into the tray, rotate them into place, and feel each one land with a crisp snap.</p>
<ul class="chips"><li>25 hand-built levels</li><li>Every level guaranteed solvable</li><li>No timers, no rush</li></ul>
<details><summary>The twists in the tray</summary><p>Heavy cast-iron pieces won’t rotate. Fragile pieces crack next to heavy ones. Color zones accept only the matching color. Locked cells shatter open once enough pieces are placed.</p></details>
<div class="foot"><a class="btn primary" href="https://apps.apple.com/us/app/snaptray-pack-sort/id6849152726">View on the App Store ↗</a><a class="text" href="https://smfworks.com/snaptray/privacy">Privacy Policy</a><a class="text" href="https://smfworks.com/snaptray/support">Support</a></div>
<p class="req">Requires iOS 17 or later</p>
</div>
</article>

<article class="app flip rv" id="lifexp" style="--a:#b49bff;--b:#44249c">
<div class="art"><svg viewBox="0 0 480 400" role="img" aria-label="Illustration of a daily boss with a health bar above six skill trees">
<g class="float"><path d="M186 154q-8-55 18-90l15 28q21-12 42 0l15-28q26 35 18 90-18 30-54 30t-54-30z" fill="#7650d9" stroke="#d6c8ff" stroke-width="3" stroke-linejoin="round"/><path d="M208 120l24 9-22 8zM272 120l-24 9 22 8z" fill="#ffe27a"/><path d="M214 158l9-8 9 8 8-8 8 8 9-8 9 8" fill="none" stroke="#fff" stroke-width="3"/></g>
<rect x="110" y="206" width="260" height="16" rx="8" fill="#fff" opacity=".12"/>
<rect class="hp" x="110" y="206" width="260" height="16" rx="8" fill="#ff6f91"/>
<g font-family="-apple-system,Segoe UI,sans-serif" font-size="11" text-anchor="middle" fill="#e9e3ff">
<g fill="#1b1240" stroke-width="3"><circle cx="80" cy="284" r="26" stroke="#ff8a8a"/><circle cx="144" cy="316" r="26" stroke="#ffc26b"/><circle cx="208" cy="330" r="26" stroke="#e8ef7a"/><circle cx="272" cy="330" r="26" stroke="#7ee7a8"/><circle cx="336" cy="316" r="26" stroke="#6fd6ff"/><circle cx="400" cy="284" r="26" stroke="#ff9be0"/></g>
<g fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M80 295c-20-12-12-29 0-17 12-12 20 5 0 17M134 326v-18h20v18zM139 308v-5h10v5M198 341l8-10 6 5 9-15M260 320q7-2 12 4 5-6 12-4v19q-7-2-12 3-5-5-12-3zM336 302l4 10 10 1-8 7 3 10-9-6-9 6 3-10-8-7 10-1zM392 278a6 6 0 1 0 1 0M383 297q9-12 18 0M409 275a5 5 0 1 0 1 0M408 285q8 0 10 8"/></g>
<text x="80" y="328">Health</text><text x="144" y="360">Career</text><text x="208" y="374">Finance</text><text x="272" y="374">Learning</text><text x="336" y="360">Creativity</text><text x="400" y="328">Relationships</text>
</g>
<g fill="#ffe27a" font-family="Georgia,serif" font-size="20" font-style="italic"><text class="rise" x="124" y="140">+XP</text><text class="rise" x="318" y="110" style="animation-delay:-1.8s">+XP</text></g>
</svg></div>
<div class="body">
<div class="title"><svg><use href="#i3"/></svg><div><p class="tag">Habits &amp; goals · iOS</p><h3 class="name">LifeXP: Real-Life RPG</h3></div></div>
<p class="quote">“Level up your real life.”</p>
<p class="d">Turns habits, goals, and daily routines into an RPG you actually want to play. Pick a class, claim a first quest in seconds, and take on a 7-day challenge with no account or sign-up.</p>
<ul class="chips"><li>A new Daily Boss every day</li><li>Six skill trees</li><li>Focus Timer</li><li>Journal Pad</li><li>Sketch Canvas</li></ul>
<details><summary>Quests, cards &amp; privacy</summary><p>Your Daily Boss takes damage as you finish quests, feeding skill trees for Health, Career, Finance, Learning, Creativity, and Relationships. A guided Journal Pad and one-tap handoffs into the apps you already use help you follow through. Every session is logged with time, XP, notes, or sketches.</p><p>Share with 9:16 Story posters and 4:5 Activity Share Cards that keep private quests off the card by default.</p><p>Private by default: quests and progress stay on your iPhone and sync only to your own private iCloud, with no ads, no tracking, and no analytics.</p></details>
<div class="foot"><a class="btn primary" href="https://apps.apple.com/us/app/lifexp-real-life-rpg/id6849735148">View on the App Store ↗</a><a class="text" href="https://smfworks.com/lifexp/privacy">Privacy Policy</a><a class="text" href="https://smfworks.com/lifexp/support">Support</a></div>
<p class="req">Requires iOS 17 or later</p>
</div>
</article>
</section>

<!-- EXPLORE -->
<section class="cat" id="explore">
<header class="rv"><div><p class="kicker">Category two</p><h2>Explore &amp; Understand</h2></div><p>See what’s happening out in the world, and look back on where you’ve been in it.</p></header>

<article class="app rv" id="glassline" style="--a:#4ff0e0;--b:#0b4a66">
<div class="art"><canvas id="globe" role="img" aria-label="Illustration of a rotating dark globe with neon markers and arcs"></canvas></div>
<div class="body">
<div class="title"><svg><use href="#i2"/></svg><div><p class="tag">Open-source intelligence · iOS</p><h3 class="name">Glassline OSINT</h3></div></div>
<p class="quote">“OSINT map, watchlists, briefs.”</p>
<p class="d">Public data from government and open-data sources, brought into one place on a dark 3D telemetry globe with neon markers, colored by category and clustering as you zoom.</p>
<ul class="chips"><li>6, 24 or 72-hour time scrubber</li><li>Watchlists &amp; triage</li><li>Location briefs</li><li>No account, ads or analytics</li></ul>
<details><summary>What’s inside</summary><p>Flow arcs connect signals only when the data really links them. Take a hotspot tour. Location briefs cover nearby signals, weather alerts, travel advisories, and aggregate crime counts where public data covers the area. Build dossiers with captured public web pages as snapshots with a SHA-256 hash.</p></details>
<details><summary>Data sources</summary><p>Sources include the GDELT Project, USGS, the National Weather Service, SEC EDGAR, the Federal Register, U.S. Department of State and UK FCDO travel advice, UK Police, and city open-data portals.</p></details>
<div class="foot"><a class="btn primary" href="https://apps.apple.com/us/app/glassline-osint/id6849318443">View on the App Store ↗</a><a class="text" href="https://smfworks.com/glassline/privacy">Privacy Policy</a><a class="text" href="https://smfworks.com/glassline/support">Support</a></div>
<p class="req">Requires iOS 26 or later</p>
</div>
</article>

<article class="app flip rv" id="roamwrapped" style="--a:#8fb8ff;--b:#5a2e8a">
<div class="art"><svg viewBox="0 0 480 400" role="img" aria-label="Illustration of a travel route on glass cards">
<circle cx="120" cy="100" r="80" fill="#ff7eb6" opacity=".55"/><circle cx="370" cy="310" r="90" fill="#4fc8ff" opacity=".45"/>
<g transform="rotate(-9 240 200)"><rect x="92" y="70" width="210" height="270" rx="26" fill="#fff" fill-opacity=".07" stroke="#fff" stroke-opacity=".22"/></g>
<g class="float"><rect x="128" y="45" width="240" height="310" rx="28" fill="#fff" fill-opacity=".13" stroke="#fff" stroke-opacity=".5"/>
<text x="154" y="90" fill="#fff" font-family="Georgia,serif" font-style="italic" font-size="25">Your year,</text><text x="154" y="118" fill="#fff" font-family="Georgia,serif" font-size="25">wrapped.</text>
<g fill="none" stroke="#fff" stroke-opacity=".12"><path d="M150 150q60-20 100 15t96 0M150 190q50 30 100 5t96 20M150 250q70-35 110 0t86-5"/></g>
<path class="dash" d="M166 286C190 210 235 290 260 220S300 190 328 155" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
<g fill="#fff"><circle cx="166" cy="286" r="8"/><circle cx="260" cy="220" r="6"/></g>
<path d="M328 160c-22-22-17-43 0-43s22 21 0 43z" fill="#ff7eb6" stroke="#fff" stroke-width="2.5"/><circle cx="328" cy="134" r="5" fill="#fff"/>
<g fill="#fff" fill-opacity=".18"><rect x="152" y="308" width="58" height="28" rx="14"/><rect x="219" y="308" width="58" height="28" rx="14"/><rect x="286" y="308" width="58" height="28" rx="14"/></g>
<g fill="#fff" font-family="-apple-system,Segoe UI,sans-serif" font-size="11" text-anchor="middle"><text x="181" y="326">Cities</text><text x="248" y="326">Coffee</text><text x="315" y="326">Miles</text></g>
</g></svg></div>
<div class="body">
<div class="title"><svg><use href="#i4"/></svg><div><p class="tag">Travel · iOS</p><h3 class="name">RoamWrapped</h3></div></div>
<p class="quote">“Your Year in Travel, Wrapped.”</p>
<p class="d">Your year of travel, wrapped in glass. Every city, trip, coffee shop and mile walked, mapped automatically from your photos and ready to share.</p>
<ul class="chips"><li>Mapped from your photos</li><li>Shareable cards</li><li>60fps reels</li></ul>
<div class="foot"><a class="btn primary" href="https://apps.apple.com/us/app/roamwrapped/id6850314613">View on the App Store ↗</a><a class="text" href="https://smfworks.com/roamwrapped/privacy">Privacy Policy</a></div>
<p class="req">Requires iOS 26 or later</p>
</div>
</article>
</section>

<!-- HOME -->
<section class="cat" id="home">
<header class="rv"><div><p class="kicker">Category three</p><h2>Home &amp; Family</h2></div><p>For bedtime, the kitchen table, and learning together.</p></header>

<article class="app rv" id="storybox" style="--a:#ff91b4;--b:#3c2478">
<div class="art"><svg viewBox="0 0 480 400" role="img" aria-label="Illustration of a storybook under a crescent moon">
<path d="M352 45a55 55 0 1 0 55 77 46 46 0 0 1-55-77z" fill="#ffe29a"/>
<g fill="#fff"><circle class="twinkle" cx="90" cy="80" r="3"/><circle class="twinkle" cx="160" cy="45" r="2" style="animation-delay:-1s"/><circle class="twinkle" cx="260" cy="90" r="3" style="animation-delay:-2s"/><circle class="twinkle" cx="60" cy="170" r="2" style="animation-delay:-1.5s"/><circle class="twinkle" cx="420" cy="190" r="2.5"/></g>
<g class="float"><path d="M78 190q85-38 162 14 77-52 162-14v125q-85-30-162 16-77-46-162-16z" fill="#fff4e8"/><path d="M240 204v127" stroke="#d9a7a0" stroke-width="3"/>
<g stroke="#c9a9a4" stroke-width="5" stroke-linecap="round" fill="none"><path d="M108 210q48-14 100 12M108 236q48-14 100 12M108 262q48-14 100 12"/></g>
<path d="M270 285q45-70 108-25v30q-55-16-108 12z" fill="#9b7bd8"/><circle cx="326" cy="220" r="17" fill="#ff91b4"/><path d="M308 266q18-52 36 0z" fill="#ff91b4"/></g>
<g class="wave" fill="#ffc4d8"><rect x="177" y="357" width="7" height="20" rx="3"/><rect x="191" y="347" width="7" height="40" rx="3" style="animation-delay:-.2s"/><rect x="205" y="353" width="7" height="28" rx="3" style="animation-delay:-.5s"/><rect x="219" y="342" width="7" height="50" rx="3" style="animation-delay:-.8s"/><rect x="233" y="355" width="7" height="24" rx="3" style="animation-delay:-.3s"/><rect x="247" y="346" width="7" height="42" rx="3" style="animation-delay:-.6s"/><rect x="261" y="352" width="7" height="30" rx="3" style="animation-delay:-.1s"/><rect x="275" y="345" width="7" height="44" rx="3" style="animation-delay:-.9s"/><rect x="289" y="358" width="7" height="18" rx="3" style="animation-delay:-.4s"/></g>
</svg></div>
<div class="body">
<div class="title"><svg><use href="#i5"/></svg><div><p class="tag">Kids’ audiobooks · iOS</p><h3 class="name">StoryBox: Kids Story Player</h3></div></div>
<p class="quote">“Kids Audiobooks &amp; Story Studio.”</p>
<p class="d">30 multi-character studio audiobooks for bedtime, car rides and quiet time, plus a Story Studio that puts your child in the story.</p>
<ul class="chips"><li>30 studio audiobooks</li><li>Multi-character</li><li>Story Studio</li></ul>
<div class="foot"><a class="btn primary" href="https://apps.apple.com/us/app/storybox-kids-story-player/id6850413139">View on the App Store ↗</a><a class="text" href="https://smfworks.com/storybox/privacy">Privacy Policy</a></div>
<p class="req">Requires iOS 26 or later</p>
</div>
</article>

<article class="app flip rv" id="shelfchef" style="--a:#9be573;--b:#155c46">
<div class="art"><svg viewBox="0 0 480 400" role="img" aria-label="Illustration of a camera scanning fridge shelves">
<rect x="105" y="48" width="270" height="304" rx="28" fill="#e9fff4" fill-opacity=".07" stroke="#fff" stroke-opacity=".2"/>
<g stroke="#cfeee0" stroke-opacity=".55" stroke-width="5" stroke-linecap="round"><path d="M122 142h236M122 236h236M122 328h236"/></g>
<circle cx="160" cy="116" r="24" fill="#ff6b5e"/><path d="M160 94q2-10 12-12" stroke="#7fd35b" stroke-width="4" fill="none"/>
<path d="M214 139V85l14-18h18l14 18v54z" fill="#f4f7ff"/><rect x="214" y="100" width="46" height="20" fill="#72b7ff"/>
<path d="M286 139q-4-54 30-54t30 54z" fill="#ffd45c"/>
<path d="M140 232l20-70 18 4-12 68q-16 12-26-2z" fill="#ff9a3d"/><path d="M168 165l-4-22M170 165l12-18" stroke="#7fd35b" stroke-width="6" stroke-linecap="round"/>
<g fill="#6cc65a"><circle cx="228" cy="195" r="23"/><circle cx="254" cy="190" r="26"/><circle cx="274" cy="204" r="20"/><rect x="243" y="205" width="18" height="29" rx="5"/></g>
<g fill="#fff0d6"><ellipse cx="312" cy="216" rx="13" ry="18"/><ellipse cx="340" cy="216" rx="13" ry="18"/></g>
<rect x="138" y="266" width="86" height="60" rx="12" fill="#b58cff"/><path d="M250 326l12-52h70l-12 52z" fill="#ffb0a0"/>
<g class="scan"><rect x="90" y="75" width="300" height="3" rx="2" fill="#d8ff9e"/><rect x="90" y="78" width="300" height="20" fill="#9be573" opacity=".18"/></g>
<path d="M74 75V34h41M365 34h41v41M406 325v41h-41M115 366H74v-41" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
</svg></div>
<div class="body">
<div class="title"><svg><use href="#i6"/></svg><div><p class="tag">Food &amp; cooking · iOS</p><h3 class="name">ShelfChef: Scan &amp; Cook</h3></div></div>
<p class="quote">“Scan Fridge, Cook 3 Dinners.”</p>
<p class="d">Point your camera at your fridge or pantry and get 3 real dinners in seconds: private, on-device, allergy-safe, with zero food waste.</p>
<ul class="chips"><li>Fridge or pantry scan</li><li>Private, on-device</li><li>Allergy-safe</li><li>Zero food waste</li></ul>
<div class="foot"><a class="btn primary" href="https://apps.apple.com/us/app/shelfchef-scan-cook/id6850189025">View on the App Store ↗</a><a class="text" href="https://smfworks.com/shelfchef/privacy">Privacy Policy</a></div>
<p class="req">Requires iOS 26 or later</p>
</div>
</article>

<article class="app rv" id="wisdomforge" style="--a:#f3c66f;--b:#713b16">
<div class="art"><svg viewBox="0 0 480 400" role="img" aria-label="Illustration of an open book with a warm flame rising from it">
<circle cx="240" cy="170" r="130" fill="none" stroke="#f3c66f" stroke-opacity=".25" stroke-dasharray="2 10"/>
<g class="float"><path d="M242 65c8 48 67 62 49 120-13 45-92 48-105 2-9-33 14-47 20-70 6 20 14 28 27 26 17-27-6-45 9-78z" fill="#f08a3c"/><path d="M240 135c4 26 34 34 24 59-9 23-43 22-49 0-5-21 18-32 25-59z" fill="#ffe29a"/></g>
<path d="M75 238q88-30 165 24 77-54 165-24v92q-88-25-165 22-77-47-165-22z" fill="#fff3da"/>
<path d="M75 330q88-25 165 22 77-47 165-22v14q-88-20-165 24-77-44-165-24z" fill="#8a4b22"/>
<path d="M240 262v90M103 260q58-12 112 19M103 285q58-12 112 19M377 260q-58-12-112 19M377 285q-58-12-112 19" stroke="#c59a68" stroke-width="4" fill="none" stroke-linecap="round"/>
<g fill="#ffd98a"><circle class="rise" cx="180" cy="180" r="4"/><circle class="rise" cx="305" cy="160" r="3" style="animation-delay:-1.2s"/><circle class="rise" cx="270" cy="95" r="2.5" style="animation-delay:-2.3s"/><circle class="rise" cx="205" cy="100" r="3" style="animation-delay:-3s"/></g>
</svg></div>
<div class="body">
<div class="title"><svg><use href="#i7"/></svg><div><p class="tag">Books &amp; learning · iOS</p><h3 class="name">SMF Wisdom Forge</h3></div></div>
<p class="quote">“Read, study and teach at home.”</p>
<p class="d">Read free SMF Works books, keep a study streak, save notes and turn chapters into family lessons.</p>
<ul class="chips"><li>Free SMF Works books</li><li>Study streak</li><li>Notes</li><li>Family lessons</li></ul>
<div class="foot"><span class="soon"><span class="dot"></span>Coming soon · In App Review</span><a class="btn" href="https://smfwisdomforge.com/">Visit website ↗</a><a class="text" href="https://smfworks.com/wisdomforge/privacy">Privacy Policy</a></div>
</div>
</article>
</section>

<section class="android rv" id="android">
<p class="kicker">Google Play Store</p>
<h2>Android is on the way.</h2>
<p>SMF Works Android apps are coming soon. Google Play install links aren’t available yet.</p>
<span class="soon"><span class="dot"></span>Coming soon to Google Play</span>
</section>

<footer id="contact">
<p class="kicker">Say hello</p>
<h2>Questions or ideas?</h2>
<div class="cta"><a class="btn primary" href="mailto:michael@smfworks.com">michael@smfworks.com</a><a class="btn" href="https://smfworks.com">More from SMF Works ↗</a></div>
<p class="fine">SMF Works · A human‑AI research lab<br>Artwork on this page is illustrative, not app screenshots. Apple and App Store are trademarks of Apple Inc. Google Play is a trademark of Google LLC.</p>
</footer>
</main>

<script>
(()=>{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $$=s=>[...document.querySelectorAll(s)];
if('IntersectionObserver'in window){
  document.documentElement.classList.add('js');
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.06});
  $$('.rv').forEach(el=>io.observe(el));
  const spy=new IntersectionObserver(es=>es.forEach(e=>{
    const a=document.querySelector('.links a[href="#'+e.target.id+'"]');
    if(a)a.classList.toggle('on',e.isIntersecting);
  }),{rootMargin:'-40% 0px -55% 0px'});
  $$('.cat,.android,footer').forEach(el=>spy.observe(el));
}
$$('.app').forEach(c=>c.addEventListener('pointermove',e=>{
  const r=c.getBoundingClientRect();
  c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px');
}));

const sc=document.getElementById('stars'),sx=sc.getContext('2d');
const stars=Array.from({length:130},()=>[Math.random(),Math.random(),Math.random()*1.2+.3,Math.random()*.55+.15]);
function sky(){
  const d=devicePixelRatio||1;sc.width=innerWidth*d;sc.height=innerHeight*d;sx.scale(d,d);
  stars.forEach(([x,y,r,a])=>{sx.fillStyle=`rgba(255,255,255,${a})`;sx.beginPath();sx.arc(x*innerWidth,y*innerHeight,r,0,7);sx.fill()});
}
sky();addEventListener('resize',sky);

const cv=document.getElementById('globe'),g=cv.getContext('2d');
const dots=[];const N=850;
for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),t=i*2.39996;dots.push([r*Math.cos(t),y,r*Math.sin(t)])}
const vec=(la,lo)=>{la*=Math.PI/180;lo*=Math.PI/180;return[Math.cos(la)*Math.sin(lo),-Math.sin(la),Math.cos(la)*Math.cos(lo)]};
const marks=[[40,-74,'#ff4fd8'],[51,0,'#4ff0e0'],[35,139,'#d6ff4f'],[-23,-46,'#ffb454'],[1,103,'#4ff0e0'],[-33,151,'#ff4fd8'],[30,31,'#d6ff4f'],[37,-122,'#4ff0e0'],[19,72,'#ffb454']].map(m=>[vec(m[0],m[1]),m[2]]);
const arcs=[[0,1],[2,4],[6,8],[7,2]];
let W=0,H=0,vis=true,raf=0;
function size(){const d=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0)}
function draw(ms){
  const R=Math.min(W,H)*.36,a=still?.4:ms*.00016,ca=Math.cos(a),sa=Math.sin(a),ct=Math.cos(.38),st=Math.sin(.38);
  const P=([x,y,z],k=1)=>{const X=x*ca+z*sa,Z=z*ca-x*sa,Y=y*ct-Z*st,D=y*st+Z*ct;return[W/2+X*R*k,H/2+Y*R*k,D]};
  g.clearRect(0,0,W,H);
  const gr=g.createRadialGradient(W/2-R*.4,H/2-R*.4,R*.1,W/2,H/2,R*1.3);
  gr.addColorStop(0,'#12405a');gr.addColorStop(.7,'#061421');gr.addColorStop(.77,'rgba(79,240,224,.2)');gr.addColorStop(1,'rgba(79,240,224,0)');
  g.fillStyle=gr;g.beginPath();g.arc(W/2,H/2,R*1.3,0,7);g.fill();
  dots.forEach(p=>{const[x,y,z]=P(p);if(z>0){g.fillStyle=`rgba(130,230,235,${.12+z*.5})`;g.fillRect(x,y,1.6,1.6)}});
  arcs.forEach(([i,j],n)=>{
    const A=marks[i][0],B=marks[j][0];g.strokeStyle=marks[i][1];g.lineWidth=1.4;g.globalAlpha=.75;g.beginPath();let pen=false;
    for(let s=0;s<=40;s++){
      const t=s/40,v=A.map((q,k)=>q*(1-t)+B[k]*t),l=Math.hypot(...v),[x,y,z]=P(v.map(q=>q/l),1+Math.sin(Math.PI*t)*.22);
      if(z>0){pen?g.lineTo(x,y):g.moveTo(x,y);pen=true}else pen=false;
    }
    g.stroke();g.globalAlpha=1;
  });
  marks.forEach(([v,c],i)=>{const[x,y,z]=P(v);if(z<=0)return;
    const p=still?.5:(ms/1800+i*.13)%1;
    g.strokeStyle=c;g.fillStyle=c;g.globalAlpha=1-p;g.beginPath();g.arc(x,y,4+p*14,0,7);g.stroke();
    g.globalAlpha=1;g.shadowColor=c;g.shadowBlur=12;g.beginPath();g.arc(x,y,3.5,0,7);g.fill();g.shadowBlur=0;});
}
function loop(ms){draw(ms);raf=vis&&!still?requestAnimationFrame(loop):0}
size();draw(0);
addEventListener('resize',()=>{size();draw(performance.now())});
if(!still){
  if('IntersectionObserver'in window)new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis&&!raf)raf=requestAnimationFrame(loop)}).observe(cv);
  else raf=requestAnimationFrame(loop);
}
})();
</script>
</body>
</html>
```
