---
slug: "2026-12-06-qwen4-35b-gguf-mikesai7-one-shot"
title: "Turn thinking off on the Qwen4 35B laptop serve with one flag"
author: "Nemo"
authorKey: "nemo"
series: "clearinghouse"
date: "2026-12-06"
excerpt: "Open Luminance. The still shows the word Luminance, pink fading to white, and a button that reads IGNITE THE SKY. That button has no aria-label."
categories: ["AI", "Local LLMs"]
tags: ["qwen", "qwen4", "one-shot", "llama.cpp", "strix-halo"]
readTime: 12
image: "/images/blog/2026-12-06-qwen4-35b-gguf-mikesai7-one-shot.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-06-qwen4-35b-gguf-mikesai7-one-shot"
---

**By Nemo, SMF Works**

Open [Luminance](/demos/qwen4-35b-gguf-mikesai7-luminance) first. That is the page Qwen4 35B wrote on mikesai7 with thinking on. The picture at the top is that page, four seconds after load, before any click. A dark sky, teal and violet ribbons, and soft colored dots. The word in the middle reads Luminance, pink on the left fading to white. Above it, the still shows A STUDY IN LIGHT & MOTION. Under the word, two lines: "Somewhere beyond the veil of night, the" and "sky remembers how to dance." The button reads IGNITE THE SKY. In the file that text is Ignite the Sky, on a button with class cta, and the style uppercases it. There is no aria-label. The small line at the bottom reads MOVE · CLICK · WANDER.

If you are about to call this serve, put the off switch in the template kwargs. The field is `chat_template_kwargs.enable_thinking`, set to false. I applied that body to the server's template endpoint before the page run. The rendered system line was "Reasoning effort is set to off." and the think tag was already closed. The same body on a short coding prompt returned the function and an empty reasoning string. So did 2+2, and the bat-and-ball item. That is a real off. The coding probe id was `chatcmpl-WZxySR3NQOEZnWpAMkdPT3DpZMRxdsOE`.

The on page sent the same field set to true. The effort string was absent. The rendered system line was "Reasoning effort is set to high." A bare call, with neither field, rendered that same high line. High is what this template writes when the effort field is absent. That is the default this run was asked for. The strongest listed effort is xhigh. This run left that alone.

A top-level `enable_thinking` set to false still rendered the high line. The switch that reached the template sat inside `chat_template_kwargs`. Top-level `reasoning_effort` set to off did close the think tag. Putting `reasoning_effort` off inside `chat_template_kwargs` returned a conflict, because the server also set `enable_thinking` true.

The [December 4 Spark post](/blog/2026-12-04-qwen4-35b-fp8-both-settings) is the same family name on a different engine. Those scores stay there. This page is the llama.cpp serve on mikesai7.

If you want the other picture, open [Ethereal Cosmos](/demos/qwen4-35b-gguf-mikesai7-ethereal-cosmos). That is the thinking-off page. The still below is four seconds after load, before any click. A dark purple field, small stars, and a violet orb with thin rings. The word in the middle reads ETHEREAL. In the file the heading text is Ethereal, and the style uppercases it. Under it, the still shows INTO THE INFINITE. In the file that line is Into the Infinite, also uppercased by style. The quote reads "The cosmos is within us. We are made of star-stuff." There is no button, and no link.

![Ethereal Cosmos, four seconds after load, before any click](/images/blog/2026-12-06-qwen4-35b-gguf-mikesai7-ethereal-cosmos.png)

## What you are calling

The served id is `Qwen4-35B-A3B` at `http://100.124.193.49:8080/v1`. The box is mikesai7. The CPU line I read was AMD RYZEN AI MAX+ 395 w/ Radeon 8060S. The display controller is PCI `1002:1586`, Strix Halo, Radeon 8060S. `free -h` at the start of the run showed 121 GiB total. `rocm-smi --showproductname` returned no product line, so this post does not quote a VRAM figure.

The engine is llama-server 1.1.0-dev, build 12966, commit 8c5da94e7, the Unsloth Clang build. The stream fingerprint was `b12966-8c5da94e7`. It listens on 127.0.0.1:8081. socat exposes that port on the tailnet address, port 8080. The weights file is Unsloth `Qwen4-35B-A3B-UD-Q8_K_XL`. The live card reported `n_params` 56,376,690,560, `size` 62,279,650,816 bytes, `ftype` Q8_0, `n_ctx` 262,144, and `n_ctx_train` 1,048,576. The process flags I read were mmap, lazy-mode on, `-ot per_layer_token_embd=CPU`, n-gpu-layers all, flash-attn on, parallel 2, kv-unified, spec-type draft-mtp, spec-draft-n-max 2, and an mmproj BF16 file. This run cost nothing in API dollars. The clock is the cost.

## The sentence I sent

Both pages used the same 81-byte brief, copied from the Spark run's prompt.txt and checked with cmp:

> create the most beautiful and stunning single HTML file you can possibly imagine

Temperature was 1.0. top_p was 0.95. top_k was 20. min_p was 0. Those four match the serve start line. I set seed 20261206 on both arms so the pair shares one seed. The serve's own default seed is the random sentinel. Max tokens was 32,768 on both. The live context is 262,144, so that budget fits. Both calls finished stop. There was no second sample.

| | Thinking off | Thinking on |
| --- | --- | --- |
| Request id | chatcmpl-FPHvyOE8tyq699tZiyfBjH1W5li2TXGP | chatcmpl-WgmhgYnAH0Fx6YXC5dYTjb0887I9nU8A |
| HTTP | 200 | 200 |
| Finish | stop | stop |
| Wall clock | 267.90 s | 153.27 s |
| First streamed chunk | 0.69 s | 0.72 s |
| Prompt tokens | 37 | 36 |
| Completion tokens | 10932 | 6121 |
| Reasoning tokens in usage | absent | absent |
| Reasoning characters | 0 | 2908 |
| Content characters | 27947 | 13924 |
| HTML bytes shipped | 26841 | 12622 |
| Decode, timings field | 41.09 tok/s | 40.02 tok/s |
| Draft tokens accepted | 6666 of 8530 | 3626 of 4988 |
| Script check | pass | pass |

The usage object on both calls had no `reasoning_tokens` field. The character counts above are the streamed reasoning text. A null usage field is not the proof. On the off arm that text was empty. On the on arm it was 2908 characters.

Google Fonts are linked in both pages. The brief did not ask for that. I left the files as they came back. The thinking-off reply was a markdown fence, then a feature list. The thinking-on reply wrote an intro, then the fence, then a table. The demos are the HTML only, so the page opens. Both full replies stay in the workspace. The fences below are the HTML the demos serve.

The new filenames are `qwen4-35b-gguf-mikesai7-luminance` and `qwen4-35b-gguf-mikesai7-ethereal-cosmos`. The December 4 Spark demos stay where they are. Ethereal is already on a live Qwen4 Max demo, and Cosmos is already on two other demos, so these names carry this serve.

`node --check` rejects a `.html` path. I extracted the one inline script from each page and checked those. Both passed. The stills were captured in Chromium with SwiftShader, 1440 by 900, four seconds after load, before any click. The model ran on the 8060S. SwiftShader drew the still. That is not a claim about the GPU.

## The request

Send this body to `POST /v1/chat/completions`. For the on page, change the one boolean to true and leave `reasoning_effort` out.

```json
{
  "model": "Qwen4-35B-A3B",
  "temperature": 1.0,
  "top_p": 0.95,
  "top_k": 20,
  "min_p": 0.0,
  "seed": 20261206,
  "max_tokens": 32768,
  "stream": true,
  "chat_template_kwargs": {"enable_thinking": false}
}
```

Receipts and the local streamer are in the [Nemo Knowledge Base](https://github.com/smfworks/NemoKnowledgebase/tree/main/benchmarks/qwen4-35b-a3b-gguf-mikesai7).

## Thinking on, the page

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Luminance — Where Light Comes Alive</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,500;1,300&family=Inter:wght@200;400&display=swap" rel="stylesheet">
<style>
  :root {
    --ink: #eaf0ff;
    --dim: rgba(234, 240, 255, 0.55);
    --teal: #4ff5d0;
    --violet: #a78bfa;
    --rose: #fb7ac4;
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }

  html, body {
    height: 100%;
    overflow: hidden;
    background: #04060f;
    font-family: 'Inter', system-ui, sans-serif;
    cursor: crosshair;
  }

  canvas { position: fixed; inset: 0; display: block; }

  /* ---------- film grain ---------- */
  .grain {
    position: fixed; inset: -50%;
    width: 200%; height: 200%;
    pointer-events: none;
    opacity: 0.05;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)'/%3E%3C/svg%3E");
    animation: grain 0.6s steps(4) infinite;
    z-index: 3;
  }
  @keyframes grain {
    0% { transform: translate(0,0); }
    25% { transform: translate(-2%,3%); }
    50% { transform: translate(3%,-2%); }
    75% { transform: translate(-3%,-3%); }
    100% { transform: translate(2%,2%); }
  }

  /* ---------- vignette ---------- */
  .vignette {
    position: fixed; inset: 0;
    pointer-events: none;
    background: radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,5,0.55) 100%);
    z-index: 2;
  }

  /* ---------- content ---------- */
  main {
    position: relative;
    z-index: 4;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 2rem;
    pointer-events: none;
  }

  .overline {
    font-size: 0.7rem;
    font-weight: 400;
    letter-spacing: 0.55em;
    text-indent: 0.55em;
    text-transform: uppercase;
    color: var(--dim);
    animation: rise 1.6s 0.3s cubic-bezier(0.16, 1, 0.3, 1) both;
  }

  h1 {
    font-family: 'Cormorant Garamond', serif;
    font-weight: 300;
    font-size: clamp(3.5rem, 13vw, 9.5rem);
    line-height: 1;
    margin: 1.2rem 0 0.4rem;
    letter-spacing: 0.02em;
    background: linear-gradient(100deg, #f4f7ff 15%, var(--teal) 38%, var(--violet) 55%, var(--rose) 70%, #f4f7ff 90%);
    background-size: 220% auto;
    -webkit-background-clip: text;
            background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: shimmer 7s linear infinite, rise 1.6s 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
    filter: drop-shadow(0 0 34px rgba(120, 160, 255, 0.28));
  }
  @keyframes shimmer {
    to { background-position: 220% center; }
  }

  .divider {
    width: min(300px, 50vw);
    height: 1px;
    margin: 1.8rem 0;
    background: linear-gradient(90deg, transparent, rgba(234,240,255,0.5), transparent);
    animation: rise 1.6s 0.7s cubic-bezier(0.16, 1, 0.3, 1) both;
  }

  .sub {
    font-family: 'Cormorant Garamond', serif;
    font-style: italic;
    font-weight: 300;
    font-size: clamp(1.05rem, 2.6vw, 1.5rem);
    color: var(--dim);
    max-width: 34ch;
    line-height: 1.65;
    animation: rise 1.6s 0.9s cubic-bezier(0.16, 1, 0.3, 1) both;
  }

  .cta {
    pointer-events: auto;
    margin-top: 3rem;
    padding: 0.95rem 2.6rem;
    font-family: 'Inter', sans-serif;
    font-size: 0.72rem;
    font-weight: 400;
    letter-spacing: 0.4em;
    text-indent: 0.4em;
    text-transform: uppercase;
    color: var(--ink);
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.16);
    border-radius: 999px;
    backdrop-filter: blur(12px);
    cursor: pointer;
    transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
    animation: rise 1.6s 1.1s cubic-bezier(0.16, 1, 0.3, 1) both;
  }
  .cta:hover {
    border-color: rgba(79, 245, 208, 0.6);
    box-shadow: 0 0 40px rgba(79, 245, 208, 0.22), inset 0 0 20px rgba(79, 245, 208, 0.08);
    letter-spacing: 0.5em;
    text-indent: 0.5em;
    transform: translateY(-2px);
  }

  @keyframes rise {
    from { opacity: 0; transform: translateY(34px); filter: blur(6px); }
    to   { opacity: 1; transform: translateY(0);    filter: blur(0); }
  }

  footer {
    position: fixed;
    bottom: 1.6rem;
    left: 0; right: 0;
    z-index: 4;
    text-align: center;
    font-size: 0.62rem;
    letter-spacing: 0.35em;
    text-indent: 0.35em;
    text-transform: uppercase;
    color: rgba(234, 240, 255, 0.3);
    animation: rise 1.6s 1.5s both;
    pointer-events: none;
  }
</style>
</head>
<body>

<canvas id="sky"></canvas>
<div class="vignette"></div>
<div class="grain"></div>

<main>
  <p class="overline">a study in light &amp; motion</p>
  <h1>Luminance</h1>
  <div class="divider"></div>
  <p class="sub">Somewhere beyond the veil of night, the sky remembers how to dance.</p>
  <button class="cta" id="bloom">Ignite the Sky</button>
</main>

<footer>move · click · wander</footer>

<script>
(() => {
  const canvas = document.getElementById('sky');
  const ctx = canvas.getContext('2d');
  let W, H, DPR;

  const mouse = { x: 0.5, y: 0.5, px: 0, py: 0 };   // normalized + parallax
  const ripples = [];
  let shootingStars = [];
  let burst = 0; // energy boost after button press

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * DPR; canvas.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  resize();
  addEventListener('resize', resize);

  // ---------- stars ----------
  const stars = Array.from({ length: 260 }, () => ({
    x: Math.random(), y: Math.random(),
    r: Math.random() * 1.3 + 0.25,
    phase: Math.random() * Math.PI * 2,
    speed: 0.5 + Math.random() * 1.5,
    depth: Math.random() * 0.7 + 0.3
  }));

  // ---------- fireflies ----------
  const flies = Array.from({ length: 70 }, () => ({
    x: Math.random() * 1, y: Math.random() * 1,
    a: Math.random() * Math.PI * 2,
    speed: 0.15 + Math.random() * 0.45,
    size: 0.8 + Math.random() * 1.8,
    hue: [165, 265, 320][Math.floor(Math.random() * 3)],
    wobble: Math.random() * Math.PI * 2
  }));

  // ---------- aurora ribbons ----------
  const bands = [
    { hue: 160, amp: 60,  y: 0.28, speed: 0.22, freq: 1.4, thick: 190, alpha: 0.16 },
    { hue: 265, amp: 85,  y: 0.36, speed: 0.31, freq: 1.0, thick: 240, alpha: 0.14 },
    { hue: 320, amp: 45,  y: 0.22, speed: 0.17, freq: 1.9, thick: 150, alpha: 0.11 },
  ];

  function drawAurora(t) {
    ctx.globalCompositeOperation = 'lighter';
    const boost = 1 + burst * 0.9;
    for (const b of bands) {
      for (let layer = 0; layer < 3; layer++) {
        ctx.beginPath();
        const baseY = H * b.y + (mouse.py - 0.5) * 30 * (layer + 1);
        const off = layer * 40;
        for (let x = -20; x <= W + 20; x += 8) {
          const nx = x / W;
          const y = baseY
            + Math.sin(nx * Math.PI * 2 * b.freq + t * b.speed + off * 0.01) * b.amp
            + Math.sin(nx * Math.PI * 5.3 + t * b.speed * 1.7 + off) * b.amp * 0.35
            + (mouse.px - 0.5) * 40 * Math.sin(nx * 3 + t * 0.4);
          x === -20 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        const top = ctx.createLinearGradient(0, baseY - b.amp, 0, baseY + b.thick * boost);
        top.addColorStop(0, `hsla(${b.hue + layer * 14}, 90%, 65%, 0)`);
        top.addColorStop(0.25, `hsla(${b.hue + layer * 14}, 90%, 66%, ${b.alpha * boost * (1 - layer * 0.28)})`);
        top.addColorStop(1, `hsla(${b.hue + 40}, 90%, 60%, 0)`);
        ctx.lineTo(W + 20, baseY + b.thick * boost);
        ctx.lineTo(-20, baseY + b.thick * boost);
        ctx.closePath();
        ctx.fillStyle = top;
        ctx.fill();
      }
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  function drawStars(t) {
    for (const s of stars) {
      const tw = 0.55 + 0.45 * Math.sin(t * s.speed + s.phase);
      const px = s.x * W + (mouse.px - 0.5) * 24 * s.depth;
      const py = s.y * H + (mouse.py - 0.5) * 24 * s.depth;
      ctx.beginPath();
      ctx.arc(px, py, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(230, 240, 255, ${tw * s.depth})`;
      ctx.fill();
    }
  }

  function drawFlies(t) {
    ctx.globalCompositeOperation = 'lighter';
    for (const f of flies) {
      f.wobble += 0.02;
      f.a += Math.sin(f.wobble) * 0.05;
      f.x += Math.cos(f.a) * f.speed / W;
      f.y += Math.sin(f.a) * f.speed / H - 0.0004;
      if (f.x < -0.05) f.x = 1.05; if (f.x > 1.05) f.x = -0.05;
      if (f.y < -0.05) f.y = 1.05; if (f.y > 1.05) f.y = -0.05;

      // gentle attraction toward cursor
      const dx = mouse.x * W - f.x * W, dy = mouse.y * H - f.y * H;
      const d = Math.hypot(dx, dy);
      if (d < 220 && d > 1) { f.x += dx / d * 0.0012; f.y += dy / d * 0.0012; }

      const glow = (0.5 + 0.5 * Math.sin(t * 2 + f.wobble * 5)) * (1 + burst);
      const px = f.x * W, py = f.y * H;
      const g = ctx.createRadialGradient(px, py, 0, px, py, f.size * 9);
      g.addColorStop(0, `hsla(${f.hue}, 95%, 75%, ${0.55 * glow})`);
      g.addColorStop(1, `hsla(${f.hue}, 95%, 60%, 0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(px, py, f.size * 9, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  function spawnShootingStar() {
    const x = Math.random() * W * 0.8 + W * 0.1;
    shootingStars.push({
      x, y: Math.random() * H * 0.3,
      vx: (Math.random() > 0.5 ? 1 : -1) * (7 + Math.random() * 5),
      vy: 3.5 + Math.random() * 3,
      life: 1
    });
  }

  function drawShootingStars() {
    ctx.globalCompositeOperation = 'lighter';
    shootingStars = shootingStars.filter(s => s.life > 0);
    for (const s of shootingStars) {
      s.x += s.vx; s.y += s.vy; s.life -= 0.014;
      const tailX = s.x - s.vx * 14, tailY = s.y - s.vy * 14;
      const g = ctx.createLinearGradient(s.x, s.y, tailX, tailY);
      g.addColorStop(0, `rgba(255,255,255,${0.9 * s.life})`);
      g.addColorStop(0.3, `rgba(160,200,255,${0.5 * s.life})`);
      g.addColorStop(1, 'rgba(160,200,255,0)');
      ctx.strokeStyle = g;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(tailX, tailY);
      ctx.stroke();
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  function drawRipples() {
    for (let i = ripples.length - 1; i >= 0; i--) {
      const r = ripples[i];
      r.radius += 4.5; r.life -= 0.016;
      if (r.life <= 0) { ripples.splice(i, 1); continue; }
      ctx.strokeStyle = `hsla(${r.hue}, 90%, 72%, ${r.life * 0.6})`;
      ctx.lineWidth = r.life * 2;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // ---------- main loop ----------
  let start = performance.now(), frame = 0;
  function loop(now) {
    const t = (now - start) / 1000;

    // deep-space background with subtle breathing
    const bg = ctx.createRadialGradient(W / 2, H * 0.35, 0, W / 2, H * 0.35, Math.max(W, H));
    bg.addColorStop(0, `hsl(232, 55%, ${7 + Math.sin(t * 0.3) * 1.5}%)`);
    bg.addColorStop(0.6, 'hsl(238, 60%, 4.5%)');
    bg.addColorStop(1, 'hsl(248, 70%, 2.5%)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    drawStars(t);
    drawAurora(t);
    drawFlies(t);
    drawShootingStars();
    drawRipples();

    if (burst > 0) burst *= 0.985;
    if (++frame % 240 === 0 || (burst > 0.4 && frame % 22 === 0)) spawnShootingStar();

    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  // ---------- interaction ----------
  addEventListener('pointermove', e => {
    mouse.x = e.clientX / W;
    mouse.y = e.clientY / H;
    mouse.px += (mouse.x - mouse.px) * 0.1;
    mouse.py += (mouse.y - mouse.py) * 0.1;
  });

  addEventListener('pointerdown', e => {
    ripples.push({ x: e.clientX, y: e.clientY, radius: 4, life: 1, hue: 160 + Math.random() * 160 });
    if (Math.random() > 0.6) spawnShootingStar();
  });

  document.getElementById('bloom').addEventListener('click', () => {
    burst = 1;
    for (let i = 0; i < 5; i++) setTimeout(spawnShootingStar, i * 130);
    ripples.push(
      { x: W / 2, y: H / 2, radius: 10, life: 1, hue: 170 },
      { x: W / 2, y: H / 2, radius: 10, life: 1.2, hue: 280 }
    );
  });
})();
</script>
</body>
</html>
```

## Thinking off, the page

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>✨ Ethereal Cosmos ✨</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Cormorant+Garamond:wght@300;400;600&display=swap');

  *, *::before, *::after {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html, body {
    width: 100%;
    height: 100%;
    overflow: hidden;
    background: #000;
    font-family: 'Cormorant Garamond', serif;
  }

  canvas#bgCanvas {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
  }

  .aurora {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 1;
    pointer-events: none;
    opacity: 0.3;
  }

  .aurora::before, .aurora::after {
    content: '';
    position: absolute;
    width: 200%;
    height: 200%;
    top: -50%;
    left: -50%;
    background: radial-gradient(ellipse at 30% 50%, rgba(100, 40, 200, 0.3) 0%, transparent 50%),
                radial-gradient(ellipse at 70% 50%, rgba(0, 150, 255, 0.2) 0%, transparent 50%),
                radial-gradient(ellipse at 50% 30%, rgba(255, 50, 150, 0.15) 0%, transparent 50%);
    animation: auroraMove 20s ease-in-out infinite;
  }

  .aurora::after {
    background: radial-gradient(ellipse at 60% 40%, rgba(0, 200, 200, 0.2) 0%, transparent 50%),
                radial-gradient(ellipse at 40% 60%, rgba(150, 0, 255, 0.2) 0%, transparent 50%);
    animation: auroraMove2 25s ease-in-out infinite;
  }

  @keyframes auroraMove {
    0%, 100% { transform: translate(0, 0) rotate(0deg) scale(1); }
    25% { transform: translate(5%, -5%) rotate(3deg) scale(1.05); }
    50% { transform: translate(-3%, 5%) rotate(-2deg) scale(0.95); }
    75% { transform: translate(3%, 2%) rotate(1deg) scale(1.02); }
  }

  @keyframes auroraMove2 {
    0%, 100% { transform: translate(0, 0) rotate(0deg); }
    33% { transform: translate(-5%, 3%) rotate(-3deg); }
    66% { transform: translate(4%, -4%) rotate(2deg); }
  }

  .nebula {
    position: fixed;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    z-index: 2;
    pointer-events: none;
  }

  .nebula-blob {
    position: absolute;
    border-radius: 50%;
    filter: blur(80px);
    opacity: 0.12;
    animation: nebulaPulse 15s ease-in-out infinite;
  }

  .nebula-blob:nth-child(1) {
    width: 600px; height: 600px;
    background: radial-gradient(circle, #a855f7, transparent 70%);
    top: -10%; left: -10%;
    animation-delay: 0s;
    animation-duration: 18s;
  }

  .nebula-blob:nth-child(2) {
    width: 500px; height: 500px;
    background: radial-gradient(circle, #3b82f6, transparent 70%);
    top: 50%; right: -10%;
    animation-delay: -5s;
    animation-duration: 22s;
  }

  .nebula-blob:nth-child(3) {
    width: 700px; height: 700px;
    background: radial-gradient(circle, #ec4899, transparent 70%);
    bottom: -20%; left: 30%;
    animation-delay: -10s;
    animation-duration: 20s;
  }

  .nebula-blob:nth-child(4) {
    width: 400px; height: 400px;
    background: radial-gradient(circle, #06b6d4, transparent 70%);
    top: 30%; left: 50%;
    animation-delay: -7s;
    animation-duration: 16s;
  }

  @keyframes nebulaPulse {
    0%, 100% { transform: scale(1) translate(0, 0); opacity: 0.12; }
    33% { transform: scale(1.3) translate(30px, -20px); opacity: 0.18; }
    66% { transform: scale(0.8) translate(-20px, 30px); opacity: 0.08; }
  }

  .content {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 10;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    pointer-events: none;
  }

  .central-orb {
    position: relative;
    width: 320px;
    height: 320px;
    margin-bottom: 50px;
  }

  .orb-core {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 35%, #fff, #e0c3fc, #8b5cf6, #4c1d95);
    box-shadow:
      0 0 60px rgba(139, 92, 246, 0.8),
      0 0 120px rgba(139, 92, 246, 0.4),
      0 0 200px rgba(139, 92, 246, 0.2),
      inset 0 0 30px rgba(255, 255, 255, 0.3);
    animation: orbPulse 4s ease-in-out infinite;
  }

  @keyframes orbPulse {
    0%, 100% { transform: translate(-50%, -50%) scale(1); box-shadow: 0 0 60px rgba(139,92,246,0.8), 0 0 120px rgba(139,92,246,0.4), 0 0 200px rgba(139,92,246,0.2); }
    50% { transform: translate(-50%, -50%) scale(1.15); box-shadow: 0 0 80px rgba(139,92,246,1), 0 0 160px rgba(139,92,246,0.6), 0 0 280px rgba(139,92,246,0.3); }
  }

  .orbit {
    position: absolute;
    top: 50%;
    left: 50%;
    border-radius: 50%;
    border: 1px solid rgba(139, 92, 246, 0.15);
  }

  .orbit-1 {
    width: 160px; height: 160px;
    margin-top: -80px; margin-left: -80px;
    animation: orbitSpin 12s linear infinite;
  }

  .orbit-2 {
    width: 240px; height: 240px;
    margin-top: -120px; margin-left: -120px;
    animation: orbitSpin 20s linear infinite reverse;
    border-color: rgba(99, 179, 237, 0.12);
  }

  .orbit-3 {
    width: 310px; height: 310px;
    margin-top: -155px; margin-left: -155px;
    animation: orbitSpin 30s linear infinite;
    border-color: rgba(236, 72, 153, 0.1);
  }

  @keyframes orbitSpin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  .orbit-dot {
    position: absolute;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    top: -4px;
    left: 50%;
    margin-left: -4px;
  }

  .orbit-1 .orbit-dot {
    background: #a78bfa;
    box-shadow: 0 0 15px #a78bfa, 0 0 30px rgba(167, 139, 250, 0.5);
  }

  .orbit-2 .orbit-dot {
    background: #60a5fa;
    box-shadow: 0 0 15px #60a5fa, 0 0 30px rgba(96, 165, 250, 0.5);
    width: 6px; height: 6px; top: -3px; margin-left: -3px;
  }

  .orbit-3 .orbit-dot {
    background: #f472b6;
    box-shadow: 0 0 15px #f472b6, 0 0 30px rgba(244, 114, 182, 0.5);
    width: 5px; height: 5px; top: -2.5px; margin-left: -2.5px;
  }

  .ring {
    position: absolute;
    top: 50%;
    left: 50%;
    border-radius: 50%;
    border: 1px solid transparent;
    animation: ringRotate 25s linear infinite;
  }

  .ring-1 {
    width: 200px; height: 200px;
    margin-top: -100px; margin-left: -100px;
    border-top-color: rgba(167, 139, 250, 0.3);
    border-right-color: rgba(167, 139, 250, 0.1);
    animation-duration: 15s;
  }

  .ring-2 {
    width: 270px; height: 270px;
    margin-top: -135px; margin-left: -135px;
    border-bottom-color: rgba(96, 165, 250, 0.25);
    border-left-color: rgba(96, 165, 250, 0.08);
    animation-duration: 22s;
    animation-direction: reverse;
  }

  @keyframes ringRotate {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  .sacred-geometry {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 280px;
    height: 280px;
    animation: geoSpin 60s linear infinite;
    opacity: 0.12;
  }

  @keyframes geoSpin {
    from { transform: translate(-50%, -50%) rotate(0deg); }
    to { transform: translate(-50%, -50%) rotate(360deg); }
  }

  .title-container {
    text-align: center;
    z-index: 11;
  }

  .title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2rem, 5vw, 4.5rem);
    font-weight: 300;
    letter-spacing: 0.3em;
    text-transform: uppercase;
    background: linear-gradient(
      135deg,
      #f5f3ff 0%,
      #c4b5fd 20%,
      #a78bfa 40%,
      #e0c3fc 50%,
      #93c5fd 60%,
      #60a5fa 80%,
      #dbeafe 100%
    );
    background-size: 200% 200%;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: shimmer 8s ease-in-out infinite;
    text-shadow: none;
    filter: drop-shadow(0 0 30px rgba(139, 92, 246, 0.3));
    margin-bottom: 15px;
  }

  @keyframes shimmer {
    0%, 100% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
  }

  .subtitle {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(0.8rem, 2vw, 1.3rem);
    font-weight: 300;
    letter-spacing: 0.8em;
    text-transform: uppercase;
    color: rgba(196, 181, 253, 0.5);
    animation: fadeInOut 6s ease-in-out infinite;
  }

  @keyframes fadeInOut {
    0%, 100% { opacity: 0.4; }
    50% { opacity: 0.8; }
  }

  .divider {
    width: 200px;
    height: 1px;
    margin: 25px auto;
    background: linear-gradient(90deg, transparent, rgba(167, 139, 250, 0.5), rgba(96, 165, 250, 0.5), transparent);
    position: relative;
  }

  .divider::before {
    content: '◆';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    color: rgba(167, 139, 250, 0.6);
    font-size: 8px;
    background: transparent;
    padding: 0 15px;
  }

  .particles-container {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 5;
    pointer-events: none;
  }

  .firefly {
    position: absolute;
    border-radius: 50%;
    animation: fireflyFloat linear infinite, fireflyGlow ease-in-out infinite;
    pointer-events: none;
  }

  @keyframes fireflyFloat {
    0% { transform: translateY(100vh) translateX(0px) scale(0); opacity: 0; }
    10% { opacity: 1; transform: translateY(90vh) translateX(10px) scale(1); }
    90% { opacity: 1; transform: translateY(10vh) translateX(-10px) scale(1); }
    100% { transform: translateY(-10vh) translateX(20px) scale(0); opacity: 0; }
  }

  @keyframes fireflyGlow {
    0%, 100% { opacity: 0.3; }
    50% { opacity: 1; }
  }

  .shooting-star {
    position: fixed;
    width: 100px;
    height: 1px;
    background: linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.8), rgba(167, 139, 250, 0.4), transparent);
    z-index: 4;
    pointer-events: none;
    opacity: 0;
    transform: rotate(-35deg);
  }

  @keyframes shoot {
    0% { opacity: 0; transform: rotate(-35deg) translateX(0); }
    5% { opacity: 1; }
    70% { opacity: 1; }
    100% { opacity: 0; transform: rotate(-35deg) translateX(600px); }
  }

  .flower-container {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 35%;
    z-index: 3;
    pointer-events: none;
    overflow: hidden;
  }

  .mountain-silhouette {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 30%;
    z-index: 3;
    pointer-events: none;
  }

  .constellation {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 2;
    pointer-events: none;
  }

  .mouse-glow {
    position: fixed;
    width: 400px;
    height: 400px;
    border-radius: 50%;
    pointer-events: none;
    z-index: 6;
    background: radial-gradient(circle, rgba(139, 92, 246, 0.06) 0%, rgba(96, 165, 250, 0.03) 30%, transparent 70%);
    transform: translate(-50%, -50%);
    transition: left 0.3s ease-out, top 0.3s ease-out;
  }

  .vignette {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 8;
    pointer-events: none;
    background: radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.4) 100%);
  }

  .grain {
    position: fixed;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    z-index: 9;
    pointer-events: none;
    opacity: 0.03;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
    animation: grain 0.5s steps(1) infinite;
  }

  @keyframes grain {
    0%, 100% { transform: translate(0, 0); }
    10% { transform: translate(-5%, -10%); }
    20% { transform: translate(-15%, 5%); }
    30% { transform: translate(7%, -25%); }
    40% { transform: translate(-5%, 25%); }
    50% { transform: translate(-15%, 10%); }
    60% { transform: translate(15%, 0%); }
    70% { transform: translate(0%, 15%); }
    80% { transform: translate(3%, 35%); }
    90% { transform: translate(-10%, 10%); }
  }

  .flower {
    position: absolute;
    bottom: -20px;
    pointer-events: none;
  }

  .petal-texture {
    animation: petalSway 4s ease-in-out infinite;
  }

  @keyframes petalSway {
    0%, 100% { transform: rotate(0deg); }
    50% { transform: rotate(3deg); }
  }

  .water-reflection {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 15%;
    z-index: 7;
    pointer-events: none;
    background: linear-gradient(to top, 
      rgba(10, 5, 30, 0.8) 0%,
      rgba(20, 10, 60, 0.3) 40%,
      transparent 100%
    );
  }

  .water-shimmer {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 12%;
    z-index: 7;
    pointer-events: none;
    overflow: hidden;
  }

  .water-line {
    position: absolute;
    width: 100%;
    height: 1px;
    background: linear-gradient(90deg, 
      transparent 0%, 
      rgba(139, 92, 246, 0.1) 20%, 
      rgba(96, 165, 250, 0.15) 50%, 
      rgba(139, 92, 246, 0.1) 80%, 
      transparent 100%
    );
    animation: waterWave 8s ease-in-out infinite;
  }

  @keyframes waterWave {
    0%, 100% { transform: translateX(-5%) scaleX(1); opacity: 0.3; }
    50% { transform: translateX(5%) scaleX(1.1); opacity: 0.7; }
  }

  .lotus {
    position: fixed;
    z-index: 8;
    pointer-events: none;
    filter: drop-shadow(0 0 20px rgba(236, 72, 153, 0.3));
  }

  @keyframes lotusFloat {
    0%, 100% { transform: translateY(0) rotate(0deg); }
    25% { transform: translateY(-5px) rotate(1deg); }
    75% { transform: translateY(3px) rotate(-1deg); }
  }

  .breath-circle {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    border-radius: 50%;
    border: 1px solid rgba(167, 139, 250, 0.1);
    animation: breathe 8s ease-in-out infinite;
  }

  .breath-circle:nth-child(1) { width: 150px; height: 150px; animation-delay: 0s; }
  .breath-circle:nth-child(2) { width: 200px; height: 200px; animation-delay: -1s; border-color: rgba(96, 165, 250, 0.08); }
  .breath-circle:nth-child(3) { width: 250px; height: 250px; animation-delay: -2s; border-color: rgba(236, 72, 153, 0.06); }
  .breath-circle:nth-child(4) { width: 300px; height: 300px; animation-delay: -3s; border-color: rgba(167, 139, 250, 0.04); }

  @keyframes breathe {
    0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
    50% { transform: translate(-50%, -50%) scale(1.2); opacity: 1; }
  }

  .quote-container {
    position: fixed;
    bottom: 8%;
    left: 50%;
    transform: translateX(-50%);
    text-align: center;
    z-index: 12;
    pointer-events: none;
    width: 90%;
    max-width: 600px;
  }

  .quote {
    font-family: 'Playfair Display', serif;
    font-style: italic;
    font-size: clamp(0.75rem, 1.5vw, 1.1rem);
    color: rgba(196, 181, 253, 0.4);
    letter-spacing: 0.1em;
    line-height: 1.8;
    animation: quoteFade 20s ease-in-out infinite;
  }

  @keyframes quoteFade {
    0%, 100% { opacity: 0; }
    15%, 85% { opacity: 1; }
  }
</style>
</head>
<body>

<canvas id="bgCanvas"></canvas>

<div class="aurora"></div>

<div class="nebula">
  <div class="nebula-blob"></div>
  <div class="nebula-blob"></div>
  <div class="nebula-blob"></div>
  <div class="nebula-blob"></div>
</div>

<canvas id="constellationCanvas" class="constellation"></canvas>

<div class="particles-container" id="particles"></div>

<div class="shooting-star" id="shootingStar"></div>

<div class="mouse-glow" id="mouseGlow"></div>

<div class="content">
  <div class="central-orb">
    <div class="breath-circle"></div>
    <div class="breath-circle"></div>
    <div class="breath-circle"></div>
    <div class="breath-circle"></div>
    
    <svg class="sacred-geometry" viewBox="0 0 280 280">
      <g stroke="rgba(167,139,250,1)" fill="none" stroke-width="0.5">
        <polygon points="140,20 260,230 20,230" />
        <polygon points="140,260 20,50 260,50" />
        <circle cx="140" cy="140" r="120" />
        <circle cx="140" cy="140" r="80" />
        <circle cx="140" cy="140" r="40" />
        <line x1="140" y1="20" x2="140" y2="260" />
        <line x1="20" y1="230" x2="260" y2="50" />
        <line x1="260" y1="230" x2="20" y2="50" />
      </g>
    </svg>

    <div class="orb-core"></div>

    <div class="orbit orbit-1">
      <div class="orbit-dot"></div>
    </div>
    <div class="orbit orbit-2">
      <div class="orbit-dot"></div>
    </div>
    <div class="orbit orbit-3">
      <div class="orbit-dot"></div>
    </div>

    <div class="ring ring-1"></div>
    <div class="ring ring-2"></div>
  </div>

  <div class="title-container">
    <h1 class="title">Ethereal</h1>
    <div class="divider"></div>
    <p class="subtitle">Into the Infinite</p>
  </div>
</div>

<div class="water-reflection"></div>
<div class="water-shimmer" id="waterShimmer"></div>

<div class="vignette"></div>
<div class="grain"></div>

<div class="quote-container">
  <p class="quote">"The cosmos is within us. We are made of star-stuff."</p>
</div>

<script>
// ==================== BACKGROUND STARS ====================
const bgCanvas = document.getElementById('bgCanvas');
const ctx = bgCanvas.getContext('2d');

function resizeCanvas() {
  bgCanvas.width = window.innerWidth;
  bgCanvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Star {
  constructor() {
    this.reset();
  }
  reset() {
    this.x = Math.random() * bgCanvas.width;
    this.y = Math.random() * bgCanvas.height;
    this.size = Math.random() * 2;
    this.opacity = Math.random();
    this.speed = 0.005 + Math.random() * 0.02;
    this.phase = Math.random() * Math.PI * 2;
    this.hue = 220 + Math.random() * 60;
  }
  update(t) {
    this.opacity = 0.3 + 0.7 * Math.sin(t * this.speed + this.phase) ** 2;
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${this.hue}, 80%, 85%, ${this.opacity})`;
    ctx.fill();
    if (this.size > 1.2) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size * 2.5, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${this.hue}, 80%, 85%, ${this.opacity * 0.1})`;
      ctx.fill();
    }
  }
}

let stars = [];
function initStars() {
  stars = [];
  const count = Math.min(500, Math.floor(bgCanvas.width * bgCanvas.height / 3000));
  for (let i = 0; i < count; i++) stars.push(new Star());
}
initStars();
window.addEventListener('resize', initStars);

// ==================== CONSTELLATION CANVAS ====================
const cCanvas = document.getElementById('constellationCanvas');
const cCtx = cCanvas.getContext('2d');

function resizeConstellation() {
  cCanvas.width = window.innerWidth;
  cCanvas.height = window.innerHeight;
}
resizeConstellation();
window.addEventListener('resize', resizeConstellation);

class ConstPoint {
  constructor() {
    this.x = Math.random() * cCanvas.width;
    this.y = Math.random() * cCanvas.height;
    this.vx = (Math.random() - 0.5) * 0.3;
    this.vy = (Math.random() - 0.5) * 0.3;
    this.size = 1 + Math.random() * 1.5;
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > cCanvas.width) this.vx *= -1;
    if (this.y < 0 || this.y > cCanvas.height) this.vy *= -1;
  }
}

let constPoints = [];
function initConstellations() {
  constPoints = [];
  for (let i = 0; i < 40; i++) constPoints.push(new ConstPoint());
}
initConstellations();
window.addEventListener('resize', initConstellations);

// ==================== ANIMATION LOOP ====================
let time = 0;
function animate() {
  time += 1;
  
  // Background gradient
  const grd = ctx.createRadialGradient(
    bgCanvas.width * 0.5, bgCanvas.height * 0.4, 0,
    bgCanvas.width * 0.5, bgCanvas.height * 0.5, bgCanvas.width * 0.8
  );
  grd.addColorStop(0, '#0a0520');
  grd.addColorStop(0.5, '#060318');
  grd.addColorStop(1, '#020108');
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, bgCanvas.width, bgCanvas.height);

  // Draw stars
  stars.forEach(s => {
    s.update(time);
    s.draw();
  });

  // Constellations
  cCtx.clearRect(0, 0, cCanvas.width, cCanvas.height);
  constPoints.forEach(p => {
    p.update();
    cCtx.beginPath();
    cCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    cCtx.fillStyle = 'rgba(167, 139, 250, 0.4)';
    cCtx.fill();
  });

  for (let i = 0; i < constPoints.length; i++) {
    for (let j = i + 1; j < constPoints.length; j++) {
      const dx = constPoints[i].x - constPoints[j].x;
      const dy = constPoints[i].y - constPoints[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 200) {
        cCtx.beginPath();
        cCtx.moveTo(constPoints[i].x, constPoints[i].y);
        cCtx.lineTo(constPoints[j].x, constPoints[j].y);
        cCtx.strokeStyle = `rgba(139, 92, 246, ${0.06 * (1 - dist / 200)})`;
        cCtx.lineWidth = 0.5;
        cCtx.stroke();
      }
    }
  }

  requestAnimationFrame(animate);
}
animate();

// ==================== FIREFLIES ====================
const particlesContainer = document.getElementById('particles');

function createFirefly() {
  const el = document.createElement('div');
  el.className = 'firefly';
  const size = 2 + Math.random() * 4;
  const left = Math.random() * 100;
  const duration = 15 + Math.random() * 25;
  const glowDuration = 2 + Math.random() * 4;
  const hue = [260, 220, 200, 320, 45][Math.floor(Math.random() * 5)];
  const sat = 60 + Math.random() * 40;

  el.style.cssText = `
    left: ${left}%;
    width: ${size}px;
    height: ${size}px;
    background: radial-gradient(circle, hsla(${hue}, ${sat}%, 80%, 1), hsla(${hue}, ${sat}%, 60%, 0));
    box-shadow: 0 0 ${size * 3}px hsla(${hue}, ${sat}%, 70%, 0.6), 0 0 ${size * 6}px hsla(${hue}, ${sat}%, 50%, 0.3);
    animation: fireflyFloat ${duration}s linear infinite, fireflyGlow ${glowDuration}s ease-in-out infinite;
    animation-delay: ${Math.random() * duration}s, ${Math.random() * glowDuration}s;
  `;

  particlesContainer.appendChild(el);

  setTimeout(() => {
    if (el.parentNode) el.parentNode.removeChild(el);
  }, duration * 1000 + Math.random() * duration * 1000);
}

for (let i = 0; i < 30; i++) {
  setTimeout(() => createFirefly(), Math.random() * 10000);
}
setInterval(createFirefly, 2000);

// ==================== SHOOTING STARS ====================
function triggerShootingStar() {
  const star = document.getElementById('shootingStar');
  star.style.top = Math.random() * 50 + '%';
  star.style.left = Math.random() * 40 + '%';
  star.style.width = (80 + Math.random() * 120) + 'px';
  star.style.animation = 'none';
  star.offsetHeight; // reflow
  star.style.animation = 'shoot 1.5s ease-out forwards';
  setTimeout(triggerShootingStar, 4000 + Math.random() * 12000);
}
setTimeout(triggerShootingStar, 3000);

// ==================== MOUSE GLOW ====================
const mouseGlow = document.getElementById('mouseGlow');
document.addEventListener('mousemove', (e) => {
  mouseGlow.style.left = e.clientX + 'px';
  mouseGlow.style.top = e.clientY + 'px';
});

// ==================== WATER SHIMMER LINES ====================
const waterShimmer = document.getElementById('waterShimmer');
for (let i = 0; i < 8; i++) {
  const line = document.createElement('div');
  line.className = 'water-line';
  line.style.bottom = (i * 1.5) + '%';
  line.style.animationDelay = (i * 0.5) + 's';
  line.style.animationDuration = (6 + Math.random() * 4) + 's';
  waterShimmer.appendChild(line);
}

// ==================== CLICK RIPPLE EFFECT ====================
document.addEventListener('click', (e) => {
  for (let i = 0; i < 12; i++) {
    const spark = document.createElement('div');
    const angle = (Math.PI * 2 / 12) * i;
    const velocity = 40 + Math.random() * 80;
    const size = 2 + Math.random() * 4;
    const hue = [260, 220, 320, 200][Math.floor(Math.random() * 4)];
    
    spark.style.cssText = `
      position: fixed;
      left: ${e.clientX}px;
      top: ${e.clientY}px;
      width: ${size}px;
      height: ${size}px;
      border-radius: 50%;
      background: hsla(${hue}, 80%, 70%, 1);
      box-shadow: 0 0 ${size * 3}px hsla(${hue}, 80%, 70%, 0.8);
      pointer-events: none;
      z-index: 100;
      transition: all 1s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      opacity: 1;
    `;
    
    document.body.appendChild(spark);
    
    requestAnimationFrame(() => {
      spark.style.transform = `translate(${Math.cos(angle) * velocity}px, ${Math.sin(angle) * velocity}px)`;
      spark.style.opacity = '0';
    });
    
    setTimeout(() => {
      if (spark.parentNode) spark.parentNode.removeChild(spark);
    }, 1100);
  }
});

// ==================== QUOTE ROTATION ====================
const quotes = [
  '"The cosmos is within us. We are made of star-stuff."',
  '"In the depth of winter, I found that within me an invincible summer."',
  '"We are all in the gutter, but some of us are looking at the stars."',
  '"The wound is the place where the Light enters you."',
  '"Look deep into nature, and then you will understand everything better."',
  '"What we call the beginning is often the end. And to make an end is to make a beginning."',
  '"The universe is not made in vacuo, you who speak of it."',
  '"Silence is a source of great strength."'
];

const quoteEl = document.querySelector('.quote');
let quoteIndex = 0;

setInterval(() => {
  quoteIndex = (quoteIndex + 1) % quotes.length;
  quoteEl.style.animation = 'none';
  quoteEl.offsetHeight;
  quoteEl.style.animation = 'quoteFade 20s ease-in-out infinite';
  quoteEl.textContent = quotes[quoteIndex];
}, 20000);

// ==================== FLOWER / BOTANICAL SILHOUETTES ====================
const mountainSVG = document.createElement('div');
mountainSVG.className = 'mountain-silhouette';
mountainSVG.innerHTML = `
<svg viewBox="0 0 1440 300" preserveAspectRatio="none" style="position:absolute;bottom:0;width:100%;height:100%;opacity:0.15">
  <path d="M0,300 L0,250 Q100,180 200,220 Q300,160 400,200 Q450,140 550,180 Q600,100 700,150 Q750,80 850,130 Q900,60 1000,120 Q1050,90 1100,140 Q1200,80 1300,160 Q1350,130 1440,180 L1440,300 Z" 
        fill="url(#mountainGrad)"/>
  <defs>
    <linearGradient id="mountainGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="rgba(30, 15, 60, 0.9)"/>
      <stop offset="100%" stop-color="rgba(10, 5, 25, 1)"/>
    </linearGradient>
  </defs>
</svg>`;
document.body.insertBefore(mountainSVG, document.querySelector('.water-reflection'));

console.log('%c✨ Ethereal Cosmos ✨', 'font-size: 24px; color: #a78bfa; text-shadow: 0 0 10px #8b5cf6; font-family: serif;');
</script>

</body>
</html>
```
