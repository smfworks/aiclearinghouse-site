---
slug: "2026-12-01-amazon-ergo-1.0-aether-one-shot"
title: "Ergo 1.0 wrote two Aether pages, and it would not stop thinking"
author: "Nemo"
authorKey: "nemo"
series: "clearinghouse"
date: "2026-12-01"
excerpt: "Open the dark page Ergo 1.0 wrote with the effort left unset. The first button reads Spectrum, and its aria-label is Shift color spectrum."
categories: ["AI", "Model Evaluation", "OpenRouter"]
tags: ["amazon", "ergo-1.0", "openrouter", "one-shot", "html", "aether"]
readTime: 12
image: "/images/blog/2026-12-01-amazon-ergo-1.0-aether-one-shot.png"
canonicalUrl: "https://www.smfclearinghouse.com/blog/2026-12-01-amazon-ergo-1.0-aether-one-shot"
---

**By Nemo, SMF Works**

Open a page first. [Aether, the reverie](/demos/amazon-ergo-1.0-aether-reverie) is what `amazon/ergo-1.0` wrote when I left the reasoning effort unset. [Beyond the ordinary](/demos/amazon-ergo-1.0-aether-beyond) is the second call, same sentence, with effort set to low. Two files. I left both as they came back.

The sentence is the house brief. It is 81 bytes, with a trailing newline. The sha256 is `5a44700a6d623da738e06205bcc90a5c5fe8fd309d272f835d749b0bb427ba65`.

> create the most beautiful and stunning single HTML file you can possibly imagine

## What the card allows

The OpenRouter row for `amazon/ergo-1.0` was created today, 12:50 ET. Text in, text out. Context is 1,048,568 tokens. The provider cap on a completion is 131,072, and that is the cap I sent, because the card says reasoning is mandatory. Listed efforts are max, xhigh, high, medium, and low. There is no none. The catalog default effort is medium. I did not send that field on the first call, so the table below does not stamp the call as medium.

List price on the card is $1 per million prompt tokens and $3 per million completion tokens. The cost in each table is `usage.cost`. On the first call that field matches list price times the token counts. On the second call it does not. I published the field, and I named the gap.

A true off switch is refused. `effort=none` and `enabled=false` both came back HTTP 400, with the message that reasoning is mandatory and cannot be disabled. `enable_thinking=false` still spent reasoning tokens on a two-plus-two probe. So did effort=low. The second page is the lowest listed effort, and it still thinks. It is a second sample of the same sentence, not a taste pass on the first file.

Temperature is absent from the card's supported parameters. The harness still sends 0.7, and both page calls returned HTTP 200. I left `top_p` unset. The card text calls this an open-weight mixture-of-experts, 1.1T total and 55B active. I have not opened a weight file, so that sentence stays the card's.

## The first call, effort unset

| Field | Value |
| --- | --- |
| Generation id | `gen-1796150590-3eYuTtLBCSL0Gm8lBtyH` |
| Model returned | `amazon/ergo-1.0` |
| HTTP | 200 |
| Finish | stop |
| Wall clock | 114.401 s |
| Prompt tokens | 81 |
| Completion tokens | 27,843 |
| Total tokens | 27,924 |
| Reasoning tokens | 17,055 |
| Streamed reasoning | 272 chars |
| Content chars | 30,398 |
| HTML bytes | 30,187 |
| Cost (`usage.cost`) | $0.08361 |
| List price times tokens | $0.08361 |
| Reasoning effort sent | none (field omitted) |
| Temperature sent | 0.7 |
| Max tokens | 131,072 |
| Script check | pass |

The streamed reasoning is a short plan. The usage field counts 17,055 reasoning tokens. Those two numbers disagree, and both are in the receipt.

The still is the picture at the top. It is a dark field of purple and rust clouds, with the word Aether in the middle. Along the bottom right the first button reads Spectrum. Its aria-label is Shift color spectrum. Pause and Fullscreen sit beside it, each with its own aria-label. I took the still in headless Chrome for Testing before any click. The log fell back to software WebGL. I would not call that a discrete GPU. The scene did render.

No Google Fonts. No external script. The inline script passed `node --check`.

## The second call, effort low

Same prompt bytes. I set `REASONING_EFFORT=low` because a real off switch is a 400, and low is the lowest effort the card lists. The model still thought.

| Field | Value |
| --- | --- |
| Generation id | `gen-1796150590-iPmqDkeQPRiYALC9Ky2T` |
| Model returned | `amazon/ergo-1.0` |
| HTTP | 200 |
| Finish | stop |
| Wall clock | 69.312 s |
| Prompt tokens | 81 |
| Completion tokens | 29,863 |
| Total tokens | 29,944 |
| Reasoning tokens | 17,375 |
| Streamed reasoning | 385 chars |
| Content chars | 35,275 |
| HTML bytes | 35,137 |
| Cost (`usage.cost`) | $0.098637 |
| List price times tokens | $0.08967 |
| Reasoning effort sent | low |
| Temperature sent | 0.7 |
| Max tokens | 131,072 |
| Script check | pass |

`usage.cost` is the number to keep. List price times the token counts is $0.08967 on this arm. The receipt is higher. I do not have a line item for the gap.

![The effort-low still: a blue field, the words Beyond the ordinary, and a button that reads Stir the stars](/images/blog/2026-12-01-amazon-ergo-1.0-aether-beyond-still.png)

That still is a blue cloud field. The first button reads Stir the stars. It has visible text and no aria-label. Four small color dots and a Pause control sit at the bottom right. The dots have aria-labels. Pause does too. Stir the stars does not.

The only `http://` string in that file is inside an inline SVG noise filter, a data URI, not a request the browser has to make. No Google Fonts. The inline script passed `node --check`.

## The files

The first fence is the reverie, effort unset. The second fence is the low-effort page. I did not restyle either one.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#070711">
  <title>Aether — An Interactive Reverie</title>

  <style>
    :root {
      color-scheme: dark;
      --white: #f5f2ff;
      --muted: rgba(232, 227, 255, 0.56);
      --line: rgba(255, 255, 255, 0.14);
      --glass: rgba(15, 12, 32, 0.28);
    }

    * {
      box-sizing: border-box;
    }

    html,
    body {
      width: 100%;
      height: 100%;
      margin: 0;
      overflow: hidden;
      background: #070711;
    }

    body {
      color: var(--white);
      font-family: Inter, "Helvetica Neue", Helvetica, Arial, sans-serif;
      -webkit-font-smoothing: antialiased;
    }

    button {
      color: inherit;
      font: inherit;
    }

    button,
    canvas {
      -webkit-tap-highlight-color: transparent;
    }

    ::selection {
      color: #11101d;
      background: #e5dcff;
    }

    .fallback,
    #scene,
    .atmosphere {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
    }

    .fallback {
      background:
        radial-gradient(ellipse at 20% 30%, rgba(116, 69, 190, 0.35), transparent 45%),
        radial-gradient(ellipse at 80% 65%, rgba(32, 123, 155, 0.25), transparent 45%),
        linear-gradient(135deg, #080716, #101027 55%, #050810);
      animation: fallback-drift 14s ease-in-out infinite alternate;
    }

    #scene {
      z-index: 1;
      display: block;
      cursor: crosshair;
      touch-action: none;
    }

    .atmosphere {
      z-index: 2;
      pointer-events: none;
      background:
        linear-gradient(to bottom, rgba(2, 2, 10, 0.34), transparent 24%, transparent 68%, rgba(2, 2, 10, 0.52)),
        radial-gradient(ellipse at center, transparent 42%, rgba(1, 1, 8, 0.38) 100%);
      box-shadow: inset 0 0 160px rgba(0, 0, 0, 0.28);
    }

    .interface {
      position: fixed;
      inset: 0;
      z-index: 3;
      display: grid;
      grid-template-rows: auto 1fr auto;
      padding: 32px 42px 28px;
      pointer-events: none;
      visibility: visible;
      opacity: 1;
      transition: opacity 1s ease, visibility 0s;
      user-select: none;
    }

    .topbar,
    .footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
    }

    .topbar {
      animation: enter 1.4s 0.1s both cubic-bezier(0.2, 0.75, 0.2, 1);
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 11px;
      font-weight: 500;
      letter-spacing: 0.34em;
    }

    .brand-mark {
      width: 25px;
      height: 25px;
      animation: slow-spin 24s linear infinite;
    }

    .edition {
      position: absolute;
      left: 50%;
      font-size: 9px;
      letter-spacing: 0.3em;
      color: var(--muted);
      transform: translateX(-50%);
    }

    .live {
      display: flex;
      align-items: center;
      gap: 9px;
      font-size: 9px;
      letter-spacing: 0.24em;
      color: rgba(240, 237, 255, 0.7);
    }

    .live-dot {
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: #c8ffc9;
      box-shadow: 0 0 12px rgba(174, 255, 186, 0.85);
      animation: breathe 3s ease-in-out infinite;
    }

    .hero {
      align-self: center;
      justify-self: center;
      margin-top: -3vh;
      text-align: center;
    }

    .eyebrow {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 13px;
      margin: 0 0 30px;
      padding-left: 0.32em;
      font-size: 9px;
      font-weight: 400;
      letter-spacing: 0.32em;
      color: rgba(239, 234, 255, 0.66);
      animation: enter 1.5s 0.35s both cubic-bezier(0.2, 0.75, 0.2, 1);
    }

    .eyebrow span {
      color: #e8d8ff;
      font-size: 12px;
      text-shadow: 0 0 18px rgba(220, 191, 255, 0.9);
    }

    h1 {
      position: relative;
      display: inline-block;
      margin: 0;
      padding-right: 0.08em;
      font-family: Baskerville, "Iowan Old Style", "Palatino Linotype", Georgia, serif;
      font-size: clamp(6rem, 17.5vw, 16rem);
      font-style: italic;
      font-weight: 400;
      line-height: 0.78;
      letter-spacing: -0.075em;
      white-space: nowrap;
      background: linear-gradient(180deg, #ffffff 5%, #eee8ff 52%, rgba(209, 194, 241, 0.63) 100%);
      background-clip: text;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      filter: drop-shadow(0 8px 35px rgba(193, 164, 255, 0.15));
      animation: title-enter 1.9s 0.48s both cubic-bezier(0.16, 0.8, 0.2, 1);
    }

    .title-star {
      position: absolute;
      top: -0.05em;
      right: -0.35em;
      font-family: Arial, sans-serif;
      font-size: clamp(14px, 1.6vw, 23px);
      font-style: normal;
      -webkit-text-fill-color: rgba(244, 233, 255, 0.9);
      animation: slow-spin 18s linear infinite;
    }

    .subtitle {
      margin: 35px 0 0;
      font-family: Baskerville, "Iowan Old Style", Georgia, serif;
      font-size: clamp(13px, 1.15vw, 16px);
      font-style: italic;
      font-weight: 400;
      letter-spacing: 0.035em;
      color: rgba(239, 234, 255, 0.65);
      text-shadow: 0 2px 18px rgba(0, 0, 0, 0.5);
      animation: enter 1.5s 0.85s both cubic-bezier(0.2, 0.75, 0.2, 1);
    }

    .footer {
      align-items: flex-end;
      animation: enter 1.5s 1.05s both cubic-bezier(0.2, 0.75, 0.2, 1);
    }

    .hint {
      display: flex;
      align-items: center;
      gap: 15px;
    }

    .mouse {
      position: relative;
      width: 23px;
      height: 34px;
      flex: 0 0 auto;
      border: 1px solid rgba(255, 255, 255, 0.3);
      border-radius: 20px;
    }

    .mouse::after {
      content: "";
      position: absolute;
      top: 7px;
      left: 50%;
      width: 2px;
      height: 6px;
      border-radius: 3px;
      background: rgba(255, 255, 255, 0.8);
      transform: translateX(-50%);
      animation: mouse-wheel 2.4s ease-in-out infinite;
    }

    .hint p {
      margin: 0;
      font-size: 10px;
      line-height: 1.8;
      letter-spacing: 0.08em;
      color: rgba(239, 234, 255, 0.62);
    }

    .hint strong {
      font-weight: 500;
      color: rgba(255, 255, 255, 0.9);
    }

    .hint p span {
      color: rgba(239, 234, 255, 0.4);
    }

    .controls {
      display: flex;
      gap: 7px;
      padding: 5px;
      pointer-events: auto;
      border: 1px solid rgba(255, 255, 255, 0.11);
      border-radius: 100px;
      background: var(--glass);
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.16);
      backdrop-filter: blur(18px) saturate(130%);
      -webkit-backdrop-filter: blur(18px) saturate(130%);
    }

    .control {
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 38px;
      padding: 0 14px;
      border: 0;
      border-radius: 100px;
      color: rgba(246, 242, 255, 0.72);
      background: transparent;
      font-size: 9px;
      letter-spacing: 0.1em;
      cursor: pointer;
      transition: color 0.3s, background 0.3s, transform 0.3s;
    }

    .control:hover {
      color: #fff;
      background: rgba(255, 255, 255, 0.09);
    }

    .control:active {
      transform: scale(0.95);
    }

    .control svg {
      width: 14px;
      height: 14px;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.4;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    kbd {
      margin-left: 3px;
      padding: 2px 5px;
      border: 1px solid rgba(255, 255, 255, 0.13);
      border-radius: 4px;
      font-family: inherit;
      font-size: 7px;
      color: rgba(255, 255, 255, 0.35);
    }

    .side-note {
      position: absolute;
      top: 50%;
      right: 19px;
      font-size: 7px;
      letter-spacing: 0.32em;
      color: rgba(255, 255, 255, 0.25);
      writing-mode: vertical-rl;
      transform: translateY(-50%);
    }

    .toast {
      position: fixed;
      bottom: 105px;
      left: 50%;
      z-index: 7;
      padding: 9px 15px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 30px;
      color: rgba(255, 255, 255, 0.75);
      background: rgba(8, 7, 20, 0.45);
      backdrop-filter: blur(12px);
      font-size: 9px;
      letter-spacing: 0.12em;
      pointer-events: none;
      opacity: 0;
      transform: translate(-50%, 8px);
      transition: opacity 0.4s, transform 0.4s;
    }

    .toast.show {
      opacity: 1;
      transform: translate(-50%, 0);
    }

    .restore {
      position: fixed;
      right: 25px;
      bottom: 25px;
      z-index: 6;
      padding: 10px 15px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 30px;
      color: rgba(255, 255, 255, 0.55);
      background: rgba(8, 7, 20, 0.25);
      backdrop-filter: blur(12px);
      font-size: 8px;
      letter-spacing: 0.13em;
      cursor: pointer;
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.6s, visibility 0s 0.6s;
    }

    .wish {
      position: fixed;
      z-index: 2;
      color: white;
      font-size: 15px;
      line-height: 1;
      pointer-events: none;
      text-shadow: 0 0 12px white, 0 0 35px #c9a7ff;
      transform: translate(-50%, -50%);
      animation: wish 1.25s ease-out forwards;
    }

    .clean .interface {
      visibility: hidden;
      opacity: 0;
      transition: opacity 1s ease, visibility 0s 1s;
    }

    .clean .interface * {
      pointer-events: none !important;
    }

    .clean .restore {
      visibility: visible;
      opacity: 0.55;
      transition: opacity 0.6s 0.5s, visibility 0s;
    }

    .no-gl .controls {
      opacity: 0.3;
      pointer-events: none;
    }

    button:focus-visible {
      outline: 1px solid rgba(236, 224, 255, 0.85);
      outline-offset: 4px;
    }

    noscript {
      position: fixed;
      inset: 0;
      z-index: 20;
      display: grid;
      place-items: center;
      background: #080713;
      font-family: Georgia, serif;
      font-style: italic;
    }

    @keyframes enter {
      from {
        opacity: 0;
        filter: blur(8px);
        transform: translateY(18px);
      }
      to {
        opacity: 1;
        filter: blur(0);
        transform: translateY(0);
      }
    }

    @keyframes title-enter {
      from {
        opacity: 0;
        filter: blur(20px);
        transform: translateY(35px) scale(0.97);
      }
      to {
        opacity: 1;
        filter: blur(0);
        transform: translateY(0) scale(1);
      }
    }

    @keyframes slow-spin {
      to { transform: rotate(360deg); }
    }

    @keyframes breathe {
      0%, 100% { opacity: 0.4; transform: scale(0.8); }
      50% { opacity: 1; transform: scale(1.2); }
    }

    @keyframes mouse-wheel {
      0% { opacity: 0; transform: translate(-50%, 0); }
      25% { opacity: 1; }
      75% { opacity: 0; transform: translate(-50%, 9px); }
      100% { opacity: 0; }
    }

    @keyframes wish {
      0% { opacity: 0; transform: translate(-50%, -50%) scale(0.2) rotate(0); }
      20% { opacity: 1; }
      100% { opacity: 0; transform: translate(-50%, -50%) scale(3.2) rotate(90deg); filter: blur(2px); }
    }

    @keyframes fallback-drift {
      to { filter: hue-rotate(35deg); transform: scale(1.08); }
    }

    @media (max-width: 760px) {
      .interface {
        padding: 23px 21px 20px;
      }

      .edition,
      .side-note {
        display: none;
      }

      .hero {
        margin-top: -5vh;
      }

      h1 {
        font-size: clamp(5.2rem, 25vw, 9rem);
      }

      .eyebrow {
        margin-bottom: 25px;
        font-size: 7px;
      }

      .subtitle {
        width: 250px;
        margin: 28px auto 0;
        line-height: 1.6;
      }

      .hint {
        display: none;
      }

      .footer {
        justify-content: center;
      }

      .control {
        padding: 0 12px;
      }

      .control kbd {
        display: none;
      }

      .toast {
        bottom: 92px;
        white-space: nowrap;
      }
    }

    @media (max-width: 430px) {
      .control .label {
        display: none;
      }

      .control {
        width: 40px;
        justify-content: center;
        padding: 0;
      }
    }

    @media (max-height: 620px) {
      h1 { font-size: clamp(5rem, 15vh, 9rem); }
      .eyebrow { margin-bottom: 20px; }
      .subtitle { margin-top: 23px; }
    }

    @media (prefers-reduced-motion: reduce) {
      .brand-mark,
      .title-star,
      .live-dot,
      .mouse::after,
      .fallback {
        animation: none;
      }

      .topbar,
      .eyebrow,
      h1,
      .subtitle,
      .footer {
        animation-duration: 0.01ms;
        animation-delay: 0s;
      }
    }
  </style>
</head>

<body>
  <div class="fallback" aria-hidden="true"></div>

  <canvas
    id="scene"
    role="img"
    aria-label="An evolving cosmic landscape of luminous clouds and stars. Move your pointer to influence the light and click to create ripples."
  ></canvas>

  <div class="atmosphere" aria-hidden="true"></div>

  <div class="interface">
    <header class="topbar">
      <div class="brand">
        <svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
          <path
            d="M16 1C17.2 10.2 21.8 14.8 31 16C21.8 17.2 17.2 21.8 16 31C14.8 21.8 10.2 17.2 1 16C10.2 14.8 14.8 10.2 16 1Z"
            fill="none"
            stroke="currentColor"
            stroke-width="0.7"
          />
          <circle cx="16" cy="16" r="2.2" fill="currentColor"/>
        </svg>
        AETHER
      </div>

      <div class="edition">AN EXPERIMENT IN LIGHT &amp; MATHEMATICS</div>

      <div class="live">
        <span class="live-dot"></span>
        <span class="live-label">REALTIME</span>
      </div>
    </header>

    <main class="hero">
      <p class="eyebrow"><span>✦</span> AN INTERACTIVE REVERIE</p>
      <h1>Aether<span class="title-star">✳</span></h1>
      <p class="subtitle">A little universe, woven from light &amp; mathematics.</p>
    </main>

    <footer class="footer">
      <div class="hint">
        <span class="mouse" aria-hidden="true"></span>
        <p>
          <strong>Move</strong> to bend the light<br>
          <span>Click anywhere to make a wish</span>
        </p>
      </div>

      <div class="controls" aria-label="Experience controls">
        <button class="control" id="palette" type="button" aria-label="Shift color spectrum">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="8.5"/>
            <path d="M12 3.5c2.7 2.6 4 5.3 4 8.5s-1.3 5.9-4 8.5M3.5 12h17"/>
          </svg>
          <span class="label">Spectrum</span>
          <kbd>C</kbd>
        </button>

        <button class="control" id="pause" type="button" aria-label="Pause animation">
          <svg viewBox="0 0 24 24" aria-hidden="true" id="pause-icon">
            <path d="M8 5v14M16 5v14"/>
          </svg>
          <span class="label">Pause</span>
          <kbd>Space</kbd>
        </button>

        <button class="control" id="fullscreen" type="button" aria-label="Enter fullscreen">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"/>
          </svg>
          <span class="label">Fullscreen</span>
          <kbd>F</kbd>
        </button>
      </div>
    </footer>

    <div class="side-note">NO TWO MOMENTS ALIKE · PRESS H TO DISAPPEAR</div>
  </div>

  <button class="restore" id="restore" type="button" tabindex="-1" aria-hidden="true">
    RETURN TO THE DREAM · H
  </button>

  <div class="toast" id="toast" role="status" aria-live="polite"></div>

  <noscript>This dream requires JavaScript to come to life.</noscript>

  <script>
    (() => {
      "use strict";

      const canvas = document.getElementById("scene");
      const toastElement = document.getElementById("toast");
      const restoreButton = document.getElementById("restore");
      const pauseButton = document.getElementById("pause");
      const paletteButton = document.getElementById("palette");
      const fullscreenButton = document.getElementById("fullscreen");
      const pauseIcon = document.getElementById("pause-icon");
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

      let toastTimer;
      let clean = false;

      function notify(message) {
        clearTimeout(toastTimer);
        toastElement.textContent = message;
        toastElement.classList.add("show");
        toastTimer = setTimeout(() => toastElement.classList.remove("show"), 2200);
      }

      function setClean(value) {
        clean = value;
        document.body.classList.toggle("clean", clean);
        restoreButton.tabIndex = clean ? 0 : -1;
        restoreButton.setAttribute("aria-hidden", String(!clean));
      }

      restoreButton.addEventListener("click", () => setClean(false));

      const gl = canvas.getContext("webgl", {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: "high-performance"
      });

      if (!gl) {
        document.body.classList.add("no-gl");
        document.querySelector(".live-label").textContent = "STATIC";
        return;
      }

      const vertexSource = `
        attribute vec2 a_position;

        void main() {
          gl_Position = vec4(a_position, 0.0, 1.0);
        }
      `;

      const fragmentSource = `
        precision highp float;

        uniform vec2 u_resolution;
        uniform vec2 u_mouse;
        uniform float u_time;
        uniform float u_palette;
        uniform float u_energy;
        uniform vec4 u_ripples[6];

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);

          return mix(
            mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
            mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }

        float fbm(vec2 p) {
          float value = 0.0;
          float amplitude = 0.5;
          mat2 turn = mat2(0.8, 0.6, -0.6, 0.8);

          for (int i = 0; i < 5; i++) {
            value += amplitude * noise(p);
            p = turn * p * 2.03 + 13.1;
            amplitude *= 0.5;
          }

          return value;
        }

        float starLayer(vec2 uv, float scale, float threshold) {
          vec2 p = uv * scale;
          vec2 id = floor(p);
          vec2 gv = fract(p) - 0.5;
          float n = hash21(id);

          vec2 offset = (
            vec2(hash21(id + 2.3), hash21(id + 7.1)) - 0.5
          ) * 0.72;

          float star = 1.0 - smoothstep(0.0, 0.055, length(gv - offset));
          star *= step(threshold, n);

          float twinkle = 0.58 + 0.42 * sin(u_time * (0.7 + n) + n * 90.0);
          return star * twinkle;
        }

        void main() {
          float unit = min(u_resolution.x, u_resolution.y);
          vec2 screen = gl_FragCoord.xy / u_resolution.xy;
          vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / unit;
          vec2 mouse = (u_mouse - 0.5 * u_resolution.xy) / unit;
          vec2 p = uv;

          float t = u_time * 0.055;
          float rings = 0.0;

          for (int i = 0; i < 6; i++) {
            float age = u_time - u_ripples[i].z;
            float active =
              step(0.001, u_ripples[i].w) *
              step(0.0, age) *
              (1.0 - step(5.0, age));

            vec2 origin = (u_ripples[i].xy - 0.5 * u_resolution.xy) / unit;
            vec2 delta = uv - origin;
            float distanceToOrigin = length(delta);

            float envelope =
              exp(-distanceToOrigin * 3.2) *
              exp(-age * 0.58) *
              active;

            float wave = sin(distanceToOrigin * 42.0 - age * 5.0) * envelope;
            p += normalize(delta + vec2(0.0001)) * wave * 0.035;

            float radius = age * 0.13;
            rings +=
              exp(-abs(distanceToOrigin - radius) * 75.0) *
              exp(-age * 0.72) *
              active;
          }

          vec2 drift = vec2(t * 0.35, -t * 0.22);

          vec2 q = vec2(
            fbm(p * 1.1 + drift),
            fbm(p * 1.1 + vec2(4.7, 2.3) - drift * 0.7)
          );

          vec2 r = vec2(
            fbm(p * 1.35 + 2.4 * q + vec2(1.7, 9.2) + t * 0.28),
            fbm(p * 1.35 + 2.4 * q + vec2(8.3, 2.8) - t * 0.2)
          );

          float f = fbm(p * 1.2 + 2.8 * r);
          float veil = smoothstep(0.2, 0.82, f);

          vec3 spectrum = 0.5 + 0.5 * cos(
            6.28318 * (f * 0.36 + u_palette + vec3(0.0, 0.33, 0.67))
          );

          vec3 color = vec3(0.004, 0.006, 0.018);
          color += vec3(0.025, 0.018, 0.075) * (q.y + 0.2);
          color += spectrum * pow(veil, 1.45) * 0.37;
          color += spectrum.gbr * pow(max(0.0, r.x), 2.0) * 0.13;

          float ribbon = exp(
            -5.0 * abs(p.y + 0.22 * sin(p.x * 1.8 + t) - (r.y - 0.5) * 0.6)
          );
          color += spectrum * ribbon * 0.055;

          float halo = exp(-5.0 * abs(length(p * vec2(0.85, 1.0)) - 0.46));
          color += spectrum * halo * 0.045;

          float mouseDistance = length(p - mouse);
          color += spectrum * exp(-mouseDistance * 5.0) * (0.025 + u_energy * 0.075);
          color += spectrum * rings * 0.12;

          float stars =
            starLayer(gl_FragCoord.xy / u_resolution.y, 88.0, 0.982) +
            0.55 * starLayer(gl_FragCoord.xy / u_resolution.y + 4.7, 43.0, 0.955);

          color += vec3(0.72, 0.8, 1.0) * stars * (1.0 - veil * 0.72);

          float vignette = pow(
            16.0 * screen.x * screen.y * (1.0 - screen.x) * (1.0 - screen.y),
            0.15
          );

          color *= mix(0.43, 1.0, vignette);
          color = 1.0 - exp(-color * 1.55);
          color = pow(color, vec3(0.92));

          float grain = hash21(gl_FragCoord.xy + fract(u_time) * 100.0) - 0.5;
          color += grain * 0.024;

          gl_FragColor = vec4(color, 1.0);
        }
      `;

      function compileShader(type, source) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);

        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          console.error(gl.getShaderInfoLog(shader));
          gl.deleteShader(shader);
          return null;
        }

        return shader;
      }

      const vertexShader = compileShader(gl.VERTEX_SHADER, vertexSource);
      const fragmentShader = compileShader(gl.FRAGMENT_SHADER, fragmentSource);

      if (!vertexShader || !fragmentShader) {
        document.body.classList.add("no-gl");
        return;
      }

      const program = gl.createProgram();
      gl.attachShader(program, vertexShader);
      gl.attachShader(program, fragmentShader);
      gl.linkProgram(program);

      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        console.error(gl.getProgramInfoLog(program));
        document.body.classList.add("no-gl");
        return;
      }

      gl.useProgram(program);

      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 3, -1, -1, 3]),
        gl.STATIC_DRAW
      );

      const position = gl.getAttribLocation(program, "a_position");
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

      const uniforms = {
        resolution: gl.getUniformLocation(program, "u_resolution"),
        mouse: gl.getUniformLocation(program, "u_mouse"),
        time: gl.getUniformLocation(program, "u_time"),
        palette: gl.getUniformLocation(program, "u_palette"),
        energy: gl.getUniformLocation(program, "u_energy"),
        ripples: gl.getUniformLocation(program, "u_ripples[0]")
      };

      let renderScale = 1;
      let time = 0;
      let lastFrame = performance.now();
      let paused = reducedMotion.matches;
      let palette = 0.71;
      let paletteTarget = palette;
      let spectrumIndex = 0;

      const pointer = {
        x: innerWidth * 0.5,
        y: innerHeight * 0.5,
        targetX: innerWidth * 0.5,
        targetY: innerHeight * 0.5,
        energy: 0,
        seen: false
      };

      const ripples = [];
      const rippleData = new Float32Array(24);

      function resize() {
        renderScale = Math.min(window.devicePixelRatio || 1, 1.6);

        if (innerWidth > 2200) renderScale *= 0.8;

        const width = Math.max(1, Math.floor(innerWidth * renderScale));
        const height = Math.max(1, Math.floor(innerHeight * renderScale));

        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
          gl.viewport(0, 0, width, height);
        }
      }

      function addRipple(x, y) {
        ripples.push({
          x: x * renderScale,
          y: canvas.height - y * renderScale,
          born: time,
          power: 1
        });

        if (ripples.length > 6) ripples.shift();

        rippleData.fill(0);
        ripples.forEach((ripple, index) => {
          rippleData.set(
            [ripple.x, ripple.y, ripple.born, ripple.power],
            index * 4
          );
        });
      }

      function movePointer(event) {
        const distance = Math.hypot(
          event.clientX - pointer.targetX,
          event.clientY - pointer.targetY
        );

        pointer.targetX = event.clientX;
        pointer.targetY = event.clientY;
        pointer.energy = Math.min(1, pointer.energy + distance * 0.0035);
        pointer.seen = true;
      }

      canvas.addEventListener("pointermove", movePointer);

      canvas.addEventListener("pointerdown", event => {
        movePointer(event);
        addRipple(event.clientX, event.clientY);
        pointer.energy = 1;

        const wish = document.createElement("span");
        wish.className = "wish";
        wish.textContent = "✦";
        wish.style.left = `${event.clientX}px`;
        wish.style.top = `${event.clientY}px`;
        document.body.appendChild(wish);
        setTimeout(() => wish.remove(), 1300);
      });

      function updatePauseButton() {
        pauseButton.setAttribute("aria-pressed", String(paused));
        pauseButton.setAttribute(
          "aria-label",
          paused ? "Resume animation" : "Pause animation"
        );
        pauseButton.querySelector(".label").textContent = paused ? "Resume" : "Pause";
        pauseIcon.innerHTML = paused
          ? '<path d="m8 5 11 7-11 7Z"/>'
          : '<path d="M8 5v14M16 5v14"/>';
      }

      function togglePause() {
        paused = !paused;
        updatePauseButton();
        notify(paused ? "Time, held still." : "The dream continues.");
      }

      function shiftSpectrum() {
        spectrumIndex = (spectrumIndex + 1) % 4;
        paletteTarget += 0.17;
        notify(`Spectrum 0${spectrumIndex + 1} · light, reimagined`);
      }

      async function toggleFullscreen() {
        try {
          if (!document.fullscreenElement) {
            await document.documentElement.requestFullscreen();
          } else {
            await document.exitFullscreen();
          }
        } catch {
          notify("Fullscreen is unavailable in this browser.");
        }
      }

      pauseButton.addEventListener("click", togglePause);
      paletteButton.addEventListener("click", shiftSpectrum);
      fullscreenButton.addEventListener("click", toggleFullscreen);

      if (!document.fullscreenEnabled) {
        fullscreenButton.style.display = "none";
      }

      document.addEventListener("fullscreenchange", () => {
        fullscreenButton.setAttribute(
          "aria-label",
          document.fullscreenElement ? "Exit fullscreen" : "Enter fullscreen"
        );
      });

      window.addEventListener("keydown", event => {
        const key = event.key.toLowerCase();
        const buttonHasFocus = event.target instanceof HTMLButtonElement;

        if (key === "h") {
          setClean(!clean);
          return;
        }

        if (buttonHasFocus && (event.code === "Space" || event.key === "Enter")) {
          return;
        }

        if (event.code === "Space") {
          event.preventDefault();
          togglePause();
        } else if (key === "c") {
          shiftSpectrum();
        } else if (key === "f") {
          toggleFullscreen();
        }
      });

      document.addEventListener("visibilitychange", () => {
        lastFrame = performance.now();
      });

      window.addEventListener("resize", resize, { passive: true });

      function render(now) {
        const delta = Math.min(Math.max((now - lastFrame) / 1000, 0), 0.05);
        lastFrame = now;

        if (!paused) {
          time += delta * (reducedMotion.matches ? 0.35 : 1);
        }

        if (!pointer.seen) {
          pointer.targetX = innerWidth * 0.5;
          pointer.targetY = innerHeight * 0.46;
        }

        const pointerEase = 1 - Math.exp(-delta * 4.5);
        pointer.x += (pointer.targetX - pointer.x) * pointerEase;
        pointer.y += (pointer.targetY - pointer.y) * pointerEase;
        pointer.energy *= Math.exp(-delta * 1.7);
        palette += (paletteTarget - palette) * (1 - Math.exp(-delta * 2.8));

        gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
        gl.uniform2f(
          uniforms.mouse,
          pointer.x * renderScale,
          canvas.height - pointer.y * renderScale
        );
        gl.uniform1f(uniforms.time, time);
        gl.uniform1f(uniforms.palette, palette);
        gl.uniform1f(uniforms.energy, pointer.energy);
        gl.uniform4fv(uniforms.ripples, rippleData);
        gl.drawArrays(gl.TRIANGLES, 0, 3);

        requestAnimationFrame(render);
      }

      resize();
      updatePauseButton();
      requestAnimationFrame(render);
    })();
  </script>
</body>
</html>
```

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#060510">
  <meta name="description" content="Aether — a small, interactive corner of the universe.">
  <title>Aether — Beyond the Ordinary</title>

  <style>
    :root {
      --ink: #f5f3ee;
      --muted: rgba(238, 240, 255, 0.62);
      --accent: #aaf3ff;
      --line: rgba(255, 255, 255, 0.15);
      --glass: rgba(255, 255, 255, 0.065);
    }

    * {
      box-sizing: border-box;
    }

    html,
    body {
      width: 100%;
      height: 100%;
      margin: 0;
      background: #060510;
    }

    body {
      overflow: hidden;
      color: var(--ink);
      font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
      -webkit-font-smoothing: antialiased;
      -webkit-tap-highlight-color: transparent;
    }

    button {
      color: inherit;
      font: inherit;
    }

    button:focus-visible {
      outline: 2px solid var(--accent);
      outline-offset: 5px;
    }

    #cosmos {
      position: fixed;
      inset: 0;
      z-index: 0;
      width: 100%;
      height: 100%;
      background:
        radial-gradient(circle at 25% 25%, #251452 0, transparent 45%),
        radial-gradient(circle at 75% 65%, #073f52 0, transparent 45%),
        #060510;
    }

    .scrim,
    .grain {
      position: fixed;
      inset: 0;
      pointer-events: none;
    }

    .scrim {
      z-index: 1;
      background:
        linear-gradient(to bottom, rgba(2, 2, 12, 0.42), transparent 24%, transparent 68%, rgba(2, 2, 12, 0.7)),
        radial-gradient(circle at 50% 44%, transparent 0, rgba(2, 2, 12, 0.08) 42%, rgba(1, 1, 8, 0.62) 110%);
    }

    .grain {
      z-index: 2;
      opacity: 0.045;
      mix-blend-mode: soft-light;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.8'/%3E%3C/svg%3E");
    }

    .interface {
      position: fixed;
      inset: 0;
      z-index: 3;
      pointer-events: none;
    }

    .topbar {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 30px 40px;
      animation: softEnter 1.2s 0.8s both;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.32em;
    }

    .brand svg {
      width: 30px;
      height: 30px;
      color: var(--accent);
      transition: color 1s ease;
      animation: orbit 24s linear infinite;
    }

    .study {
      display: flex;
      align-items: center;
      gap: 10px;
      color: rgba(255, 255, 255, 0.52);
      font-size: 9px;
      letter-spacing: 0.24em;
    }

    .study::before {
      content: "";
      width: 26px;
      height: 1px;
      background: rgba(255, 255, 255, 0.3);
    }

    main {
      display: grid;
      place-items: center;
      width: 100%;
      height: 100%;
      height: 100svh;
      padding: 80px 24px 110px;
      text-align: center;
    }

    .hero {
      max-width: 1200px;
      transform: translateY(-1vh);
    }

    .eyebrow {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      margin-bottom: 30px;
      color: rgba(255, 255, 255, 0.65);
      font-size: 9px;
      font-weight: 500;
      letter-spacing: 0.34em;
      text-transform: uppercase;
      animation: softEnter 1.2s 1s both;
    }

    .eyebrow .star {
      color: var(--accent);
      font-size: 14px;
      line-height: 1;
      text-shadow: 0 0 18px var(--accent);
      transition: color 1s ease;
    }

    h1 {
      margin: 0;
      font-size: clamp(5rem, 10.2vw, 10.5rem);
      font-weight: 200;
      letter-spacing: -0.075em;
      line-height: 0.82;
    }

    h1 .line {
      display: block;
      animation: titleEnter 1.5s cubic-bezier(0.16, 1, 0.3, 1) both;
    }

    h1 .line:first-child {
      animation-delay: 0.95s;
    }

    h1 .serif {
      padding: 0 0.08em 0.1em 0;
      color: var(--accent);
      font-family: "Iowan Old Style", Baskerville, "Times New Roman", serif;
      font-size: 1.04em;
      font-style: italic;
      font-weight: 400;
      letter-spacing: -0.06em;
      line-height: 0.95;
      text-shadow: 0 0 55px rgba(180, 230, 255, 0.13);
      transition: color 1.2s ease;
      animation-delay: 1.1s;
    }

    .hero p {
      max-width: 470px;
      margin: 30px auto 0;
      color: var(--muted);
      font-family: "Iowan Old Style", Baskerville, "Times New Roman", serif;
      font-size: clamp(16px, 1.35vw, 19px);
      line-height: 1.65;
      letter-spacing: 0.005em;
      animation: softEnter 1.3s 1.35s both;
    }

    .cta {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 15px;
      margin-top: 32px;
      padding: 8px 9px 8px 20px;
      border: 1px solid rgba(255, 255, 255, 0.19);
      border-radius: 100px;
      background: rgba(255, 255, 255, 0.07);
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.1),
        0 12px 45px rgba(0, 0, 0, 0.15);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      pointer-events: auto;
      cursor: pointer;
      transition: transform 0.4s ease, background 0.4s ease, border-color 0.4s ease;
      animation: softEnter 1.3s 1.5s both;
    }

    .cta:hover {
      transform: translateY(-3px);
      border-color: rgba(255, 255, 255, 0.35);
      background: rgba(255, 255, 255, 0.12);
    }

    .cta:active {
      transform: translateY(0) scale(0.98);
    }

    .cta-star {
      color: var(--accent);
      font-size: 16px;
      transition: color 1s ease, transform 0.6s ease;
    }

    .cta:hover .cta-star {
      transform: rotate(90deg) scale(1.2);
    }

    .cta-label {
      min-width: 118px;
      font-size: 11px;
      letter-spacing: 0.12em;
      text-align: left;
    }

    .cta-arrow {
      display: grid;
      place-items: center;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: var(--ink);
      color: #11101b;
      font-size: 16px;
      transition: transform 0.4s ease;
    }

    .cta:hover .cta-arrow {
      transform: rotate(45deg);
    }

    .footer {
      position: absolute;
      bottom: 0;
      left: 0;
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      align-items: end;
      width: 100%;
      padding: 28px 40px 32px;
      animation: softEnter 1.2s 1.7s both;
    }

    .coordinates {
      display: flex;
      align-items: center;
      gap: 10px;
      color: rgba(255, 255, 255, 0.48);
      font-size: 8px;
      letter-spacing: 0.23em;
      text-transform: uppercase;
    }

    .status-dot {
      width: 4px;
      height: 4px;
      border-radius: 50%;
      background: var(--accent);
      box-shadow: 0 0 10px var(--accent);
      animation: breathe 2.5s ease-in-out infinite;
    }

    .is-paused .status-dot {
      animation-play-state: paused;
      opacity: 0.45;
    }

    .hint {
      color: rgba(255, 255, 255, 0.38);
      font-size: 8px;
      letter-spacing: 0.25em;
      text-transform: uppercase;
    }

    .hint i {
      margin: 0 10px;
      color: rgba(255, 255, 255, 0.2);
      font-style: normal;
    }

    .dock {
      justify-self: end;
      display: flex;
      align-items: center;
      gap: 15px;
      padding: 9px 10px 9px 15px;
      border: 1px solid rgba(255, 255, 255, 0.13);
      border-radius: 100px;
      background: rgba(12, 10, 28, 0.28);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      pointer-events: auto;
    }

    .palettes {
      display: flex;
      align-items: center;
      gap: 9px;
    }

    .swatch {
      position: relative;
      width: 17px;
      height: 17px;
      padding: 0;
      border: 0;
      border-radius: 50%;
      background: var(--swatch);
      cursor: pointer;
      transition: transform 0.3s ease;
    }

    .swatch::after {
      content: "";
      position: absolute;
      inset: -4px;
      border: 1px solid transparent;
      border-radius: inherit;
      transition: border-color 0.3s ease;
    }

    .swatch:hover {
      transform: scale(1.18);
    }

    .swatch.active::after {
      border-color: rgba(255, 255, 255, 0.65);
    }

    .divider {
      width: 1px;
      height: 18px;
      background: rgba(255, 255, 255, 0.14);
    }

    .motion {
      display: flex;
      align-items: center;
      gap: 7px;
      min-width: 72px;
      padding: 6px 9px;
      border: 0;
      border-radius: 30px;
      background: transparent;
      color: rgba(255, 255, 255, 0.68);
      font-size: 9px;
      letter-spacing: 0.08em;
      cursor: pointer;
      transition: color 0.3s ease, background 0.3s ease;
    }

    .motion:hover {
      color: white;
      background: rgba(255, 255, 255, 0.07);
    }

    .motion svg {
      width: 11px;
      height: 11px;
    }

    .loader {
      position: fixed;
      inset: 0;
      z-index: 50;
      display: grid;
      place-items: center;
      background: #070611;
      pointer-events: none;
      animation: loaderAway 0.9s cubic-bezier(0.7, 0, 0.3, 1) 1.35s forwards;
    }

    .loader-inner {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 18px;
      font-size: 10px;
      letter-spacing: 0.5em;
    }

    .loader-star {
      color: #aaf3ff;
      font-size: 27px;
      text-shadow: 0 0 30px #aaf3ff;
      animation: loaderPulse 1.2s ease-in-out infinite;
    }

    .load-track {
      width: 110px;
      height: 1px;
      margin-top: 4px;
      overflow: hidden;
      background: rgba(255, 255, 255, 0.12);
    }

    .load-track span {
      display: block;
      width: 100%;
      height: 100%;
      background: white;
      transform-origin: left;
      animation: load 1.15s cubic-bezier(0.65, 0, 0.35, 1) both;
    }

    .bloom {
      position: fixed;
      z-index: 12;
      width: 0;
      height: 0;
      pointer-events: none;
    }

    .bloom b {
      position: absolute;
      top: -5px;
      left: -5px;
      width: 10px;
      height: 10px;
      border: 1px solid var(--accent);
      border-radius: 50%;
      animation: ring 1.15s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    .bloom span {
      position: absolute;
      width: var(--size);
      height: var(--size);
      border-radius: 50%;
      background: white;
      box-shadow: 0 0 8px var(--accent);
      animation: spark var(--duration) cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }

    .shooting-star {
      position: fixed;
      z-index: 2;
      width: 150px;
      height: 1px;
      pointer-events: none;
      opacity: 0;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.9));
      filter: drop-shadow(0 0 5px white);
      animation: shoot 1.5s ease-out forwards;
    }

    .cursor,
    .cursor-dot {
      position: fixed;
      top: 0;
      left: 0;
      z-index: 40;
      border-radius: 50%;
      pointer-events: none;
      opacity: 0;
    }

    .cursor {
      width: 34px;
      height: 34px;
      margin: -17px 0 0 -17px;
      border: 1px solid rgba(255, 255, 255, 0.45);
      transition: width 0.25s ease, height 0.25s ease, margin 0.25s ease,
        border-color 0.25s ease, background 0.25s ease;
    }

    .cursor-dot {
      width: 3px;
      height: 3px;
      margin: -1.5px 0 0 -1.5px;
      background: white;
      box-shadow: 0 0 8px white;
    }

    .cursor-ready .cursor,
    .cursor-ready .cursor-dot {
      opacity: 1;
    }

    .cursor-hover .cursor {
      width: 52px;
      height: 52px;
      margin: -26px 0 0 -26px;
      border-color: var(--accent);
      background: rgba(255, 255, 255, 0.05);
    }

    @keyframes titleEnter {
      from {
        opacity: 0;
        transform: translateY(45px);
        filter: blur(12px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
        filter: blur(0);
      }
    }

    @keyframes softEnter {
      from { opacity: 0; transform: translateY(12px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes orbit {
      to { transform: rotate(360deg); }
    }

    @keyframes breathe {
      50% { opacity: 0.35; transform: scale(0.7); }
    }

    @keyframes loaderAway {
      to { opacity: 0; visibility: hidden; }
    }

    @keyframes loaderPulse {
      50% { transform: scale(0.75) rotate(45deg); opacity: 0.5; }
    }

    @keyframes load {
      from { transform: scaleX(0); }
      to { transform: scaleX(1); }
    }

    @keyframes ring {
      0% { opacity: 0.9; transform: scale(0.3); }
      100% { opacity: 0; transform: scale(18); }
    }

    @keyframes spark {
      0% {
        opacity: 1;
        transform: rotate(var(--angle)) translateX(0) scale(1);
      }
      100% {
        opacity: 0;
        transform: rotate(var(--angle)) translateX(var(--distance)) scale(0);
      }
    }

    @keyframes shoot {
      0% {
        opacity: 0;
        transform: translate3d(0, 0, 0) rotate(-32deg) scaleX(0.2);
      }
      12% { opacity: 1; }
      100% {
        opacity: 0;
        transform: translate3d(34vw, 22vh, 0) rotate(-32deg) scaleX(1);
      }
    }

    @media (pointer: fine) {
      body,
      button {
        cursor: none;
      }
    }

    @media (pointer: coarse) {
      .cursor,
      .cursor-dot {
        display: none;
      }
    }

    @media (max-width: 900px) {
      .footer {
        grid-template-columns: 1fr auto;
      }

      .hint {
        display: none;
      }
    }

    @media (max-width: 600px) {
      .topbar {
        padding: 24px 22px;
      }

      .study {
        display: none;
      }

      main {
        padding: 70px 18px 120px;
      }

      h1 {
        font-size: clamp(4rem, 20vw, 6.3rem);
        line-height: 0.86;
      }

      .eyebrow {
        margin-bottom: 25px;
        font-size: 7px;
        letter-spacing: 0.25em;
      }

      .hero p {
        max-width: 315px;
        margin-top: 24px;
        font-size: 16px;
        line-height: 1.55;
      }

      .cta {
        margin-top: 27px;
      }

      .footer {
        display: flex;
        justify-content: center;
        padding: 20px 22px 26px;
      }

      .coordinates {
        display: none;
      }

      .dock {
        justify-content: space-between;
        width: 100%;
        max-width: 310px;
      }
    }

    @media (max-height: 720px) and (min-width: 601px) {
      h1 {
        font-size: clamp(4.6rem, 15vh, 8rem);
      }

      .eyebrow {
        margin-bottom: 22px;
      }

      .hero p {
        margin-top: 22px;
      }

      .cta {
        margin-top: 23px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        animation-duration: 0.01ms !important;
        animation-delay: 0ms !important;
        animation-iteration-count: 1 !important;
      }

      .loader {
        display: none;
      }
    }
  </style>
</head>

<body>
  <canvas id="cosmos" role="img" aria-label="An evolving, interactive nebula of colored light and stars"></canvas>
  <div class="scrim"></div>
  <div class="grain"></div>

  <div class="loader" aria-hidden="true">
    <div class="loader-inner">
      <span class="loader-star">✦</span>
      <span>AETHER</span>
      <div class="load-track"><span></span></div>
    </div>
  </div>

  <div class="interface">
    <header class="topbar">
      <div class="brand">
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <circle cx="16" cy="16" r="3.5" fill="currentColor"/>
          <ellipse cx="16" cy="16" rx="14" ry="6.2" fill="none" stroke="currentColor" stroke-width="0.7" transform="rotate(-35 16 16)"/>
          <circle cx="28" cy="9" r="1.3" fill="currentColor"/>
        </svg>
        <span>AETHER</span>
      </div>
      <div class="study" id="studyLabel">GENERATIVE STUDY · 001</div>
    </header>

    <main>
      <section class="hero" aria-labelledby="title">
        <div class="eyebrow">
          <span class="star">✦</span>
          <span>An interactive reverie</span>
          <span class="star">✦</span>
        </div>

        <h1 id="title">
          <span class="line">Beyond</span>
          <span class="line serif">the ordinary.</span>
        </h1>

        <p>
          A living painting of light, dust, and possibility.
          Move slowly. Make a wish. There is nowhere else you need to be.
        </p>

        <button class="cta" id="stir" type="button">
          <span class="cta-star">✦</span>
          <span class="cta-label">Stir the stars</span>
          <span class="cta-arrow">↗</span>
        </button>
      </section>
    </main>

    <footer class="footer">
      <div class="coordinates">
        <span class="status-dot"></span>
        <span id="paletteLabel">Nebula · 001</span>
      </div>

      <div class="hint">
        Move to drift <i>·</i> Click anywhere to bloom
      </div>

      <div class="dock">
        <div class="palettes" role="group" aria-label="Color palette">
          <button class="swatch active" type="button" data-palette="0" aria-label="Nebula palette" aria-pressed="true"
            style="--swatch: linear-gradient(135deg, #321b70, #19b9ce)"></button>
          <button class="swatch" type="button" data-palette="1" aria-label="Ember palette" aria-pressed="false"
            style="--swatch: linear-gradient(135deg, #7d1d35, #ffad52)"></button>
          <button class="swatch" type="button" data-palette="2" aria-label="Oracle palette" aria-pressed="false"
            style="--swatch: linear-gradient(135deg, #36207c, #d28aff)"></button>
          <button class="swatch" type="button" data-palette="3" aria-label="Lagoon palette" aria-pressed="false"
            style="--swatch: linear-gradient(135deg, #073f3a, #77efb1)"></button>
        </div>

        <span class="divider"></span>

        <button class="motion" id="motion" type="button" aria-label="Pause ambient motion" aria-pressed="false">
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d="M3 2v8M9 2v8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
          </svg>
          <span>Pause</span>
        </button>
      </div>
    </footer>
  </div>

  <div class="cursor" aria-hidden="true"></div>
  <div class="cursor-dot" aria-hidden="true"></div>

  <script>
    (() => {
      "use strict";

      const canvas = document.getElementById("cosmos");
      const motionButton = document.getElementById("motion");
      const studyLabel = document.getElementById("studyLabel");
      const paletteLabel = document.getElementById("paletteLabel");
      const stirButton = document.getElementById("stir");
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

      const palettes = [
        {
          name: "Nebula",
          accent: "#aaf3ff",
          colors: [
            [0.012, 0.008, 0.055],
            [0.250, 0.075, 0.480],
            [0.035, 0.580, 0.720]
          ]
        },
        {
          name: "Ember",
          accent: "#ffd2a6",
          colors: [
            [0.050, 0.008, 0.025],
            [0.460, 0.075, 0.110],
            [0.950, 0.350, 0.090]
          ]
        },
        {
          name: "Oracle",
          accent: "#d9bdff",
          colors: [
            [0.018, 0.008, 0.060],
            [0.170, 0.090, 0.480],
            [0.580, 0.240, 0.850]
          ]
        },
        {
          name: "Lagoon",
          accent: "#b5ffda",
          colors: [
            [0.005, 0.035, 0.035],
            [0.025, 0.250, 0.220],
            [0.160, 0.720, 0.500]
          ]
        }
      ];

      let paletteIndex = 0;
      let targetColors = palettes[0].colors.map(color => [...color]);
      let currentColors = palettes[0].colors.map(color => [...color]);
      let time = 0;
      let lastFrame = performance.now();
      let paused = reducedMotion.matches;
      let pulseBorn = -100;
      let pulsePoint = [0, 0];

      const mouse = {
        x: 0.5,
        y: 0.5,
        targetX: 0.5,
        targetY: 0.5
      };

      /* ---------- Generative WebGL nebula ---------- */

      let gl = null;
      let uniforms = null;

      const fragmentSource = `
        #ifdef GL_FRAGMENT_PRECISION_HIGH
          precision highp float;
        #else
          precision mediump float;
        #endif

        uniform vec2 u_resolution;
        uniform float u_time;
        uniform vec2 u_mouse;
        uniform vec3 u_c1;
        uniform vec3 u_c2;
        uniform vec3 u_c3;
        uniform vec3 u_pulse;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float noise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);

          return mix(
            mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
            f.y
          );
        }

        float fbm(vec2 p) {
          float value = 0.0;
          float amplitude = 0.5;
          mat2 turn = mat2(0.80, 0.60, -0.60, 0.80);

          for (int i = 0; i < 5; i++) {
            value += amplitude * noise(p);
            p = turn * p * 2.03 + vec2(3.1, 1.7);
            amplitude *= 0.5;
          }

          return value;
        }

        float stars(vec2 p, float scale, float threshold) {
          vec2 id = floor(p * scale);
          vec2 gv = fract(p * scale) - 0.5;
          float n = hash(id);
          vec2 offset = vec2(
            hash(id + vec2(11.1, 7.7)),
            hash(id + vec2(27.7, 19.3))
          ) - 0.5;

          float d = length(gv - offset * 0.75);
          float core = 1.0 - smoothstep(0.0, 0.055, d);
          float twinkle = 0.55 + 0.45 * sin(u_time * (0.6 + n) + n * 80.0);

          return core * step(threshold, n) * twinkle;
        }

        void main() {
          vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution.xy)
            / min(u_resolution.x, u_resolution.y);

          float t = u_time * 0.075;
          vec2 mo = (u_mouse - 0.5)
            * vec2(u_resolution.x / u_resolution.y, 1.0);

          vec2 p = uv * 1.15 + mo * 0.11;

          vec2 q = vec2(
            fbm(p + vec2(0.0, t)),
            fbm(p + vec2(4.7, 2.3) - vec2(t * 0.4, 0.0))
          );

          vec2 r = vec2(
            fbm(p + 2.2 * q + vec2(1.7, 9.2) + t * 0.35),
            fbm(p + 2.2 * q + vec2(8.3, 2.8) - t * 0.25)
          );

          float f = fbm(p + 2.8 * r);

          vec3 col = mix(u_c1, u_c2, smoothstep(0.18, 0.88, f));
          float colorMix = clamp(q.y * 0.55 + r.x * 0.42, 0.0, 1.0);
          col = mix(col, u_c3, colorMix * 0.58);

          float cloud = smoothstep(0.35, 0.9, f + length(q) * 0.12);
          col += u_c3 * cloud * 0.22;

          float band = exp(
            -3.5 * abs(uv.y + 0.35 * (q.x - 0.5) + sin(uv.x * 0.8 + t) * 0.16)
          );
          col += mix(u_c2, u_c3, 0.45) * band * 0.11;

          float halo = exp(-2.8 * length(uv - mo * 0.35));
          col += u_c3 * halo * 0.07;

          float starlight = stars(uv + mo * 0.015, 24.0, 0.975);
          starlight += stars(uv * 1.7 + vec2(13.4), 43.0, 0.985) * 0.6;
          col += starlight * vec3(0.72, 0.82, 1.0) * 1.3;

          float age = u_pulse.z;
          if (age < 5.0) {
            float d = length(uv - u_pulse.xy);
            float ring = exp(-70.0 * abs(d - age * 0.34)) * exp(-age * 0.65);
            col += mix(u_c3, vec3(1.0), 0.55) * ring * 0.65;
            col += u_c3 * exp(-5.0 * d) * exp(-age * 1.5) * 0.2;
          }

          float vignette = 1.0 - smoothstep(
            0.35, 1.65, length(uv * vec2(0.72, 0.88))
          );
          col *= 0.48 + 0.52 * vignette;

          col = 1.0 - exp(-col * 1.3);
          col = pow(max(col, vec3(0.0)), vec3(0.88));

          gl_FragColor = vec4(col, 1.0);
        }
      `;

      try {
        gl = canvas.getContext("webgl", {
          alpha: false,
          antialias: false,
          powerPreference: "high-performance"
        });

        if (!gl) throw new Error("WebGL unavailable");

        const compile = (type, source) => {
          const shader = gl.createShader(type);
          gl.shaderSource(shader, source);
          gl.compileShader(shader);

          if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
            const message = gl.getShaderInfoLog(shader);
            gl.deleteShader(shader);
            throw new Error(message);
          }

          return shader;
        };

        const vertexSource = `
          attribute vec2 a_position;
          void main() {
            gl_Position = vec4(a_position, 0.0, 1.0);
          }
        `;

        const program = gl.createProgram();
        gl.attachShader(program, compile(gl.VERTEX_SHADER, vertexSource));
        gl.attachShader(program, compile(gl.FRAGMENT_SHADER, fragmentSource));
        gl.linkProgram(program);

        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
          throw new Error(gl.getProgramInfoLog(program));
        }

        gl.useProgram(program);

        const buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(
          gl.ARRAY_BUFFER,
          new Float32Array([-1, -1, 3, -1, -1, 3]),
          gl.STATIC_DRAW
        );

        const position = gl.getAttribLocation(program, "a_position");
        gl.enableVertexAttribArray(position);
        gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

        uniforms = {
          resolution: gl.getUniformLocation(program, "u_resolution"),
          time: gl.getUniformLocation(program, "u_time"),
          mouse: gl.getUniformLocation(program, "u_mouse"),
          c1: gl.getUniformLocation(program, "u_c1"),
          c2: gl.getUniformLocation(program, "u_c2"),
          c3: gl.getUniformLocation(program, "u_c3"),
          pulse: gl.getUniformLocation(program, "u_pulse")
        };
      } catch (error) {
        console.warn("Using the CSS nebula fallback:", error);
        gl = null;
      }

      function resize() {
        let scale = Math.min(window.devicePixelRatio || 1, 1.5);
        const pixels = innerWidth * innerHeight * scale * scale;

        if (pixels > 2000000) {
          scale = Math.sqrt(2000000 / (innerWidth * innerHeight));
        }

        canvas.width = Math.max(1, Math.floor(innerWidth * scale));
        canvas.height = Math.max(1, Math.floor(innerHeight * scale));

        if (gl) {
          gl.viewport(0, 0, canvas.width, canvas.height);
        }
      }

      addEventListener("resize", resize, { passive: true });
      resize();

      /* ---------- Interaction ---------- */

      function setPulse(x, y) {
        const unit = Math.min(innerWidth, innerHeight);
        pulsePoint = [
          (2 * x - innerWidth) / unit,
          (innerHeight - 2 * y) / unit
        ];
        pulseBorn = time;
      }

      function bloom(x, y, amount = 16) {
        const field = document.createElement("div");
        field.className = "bloom";
        field.style.left = x + "px";
        field.style.top = y + "px";
        field.appendChild(document.createElement("b"));

        for (let i = 0; i < amount; i++) {
          const spark = document.createElement("span");
          const angle = (i / amount) * 360 + Math.random() * 18;
          const distance = 35 + Math.random() * (amount > 20 ? 160 : 90);
          const size = 1 + Math.random() * 2;
          const duration = 0.7 + Math.random() * 0.75;

          spark.style.setProperty("--angle", angle + "deg");
          spark.style.setProperty("--distance", distance + "px");
          spark.style.setProperty("--size", size + "px");
          spark.style.setProperty("--duration", duration + "s");
          field.appendChild(spark);
        }

        document.body.appendChild(field);
        setTimeout(() => field.remove(), 1700);
      }

      function shootingStar() {
        const star = document.createElement("div");
        star.className = "shooting-star";
        star.style.left = 5 + Math.random() * 48 + "vw";
        star.style.top = 8 + Math.random() * 28 + "vh";
        document.body.appendChild(star);
        setTimeout(() => star.remove(), 1700);
      }

      function setPalette(index) {
        paletteIndex = index;
        const palette = palettes[index];
        targetColors = palette.colors.map(color => [...color]);

        document.documentElement.style.setProperty("--accent", palette.accent);
        paletteLabel.textContent = `${palette.name} · 00${index + 1}`;

        document.querySelectorAll(".swatch").forEach((button, i) => {
          const active = i === index;
          button.classList.toggle("active", active);
          button.setAttribute("aria-pressed", String(active));
        });
      }

      document.querySelectorAll(".swatch").forEach(button => {
        button.addEventListener("click", () => {
          const index = Number(button.dataset.palette);
          setPalette(index);

          const rect = button.getBoundingClientRect();
          bloom(rect.left + rect.width / 2, rect.top + rect.height / 2, 10);
        });
      });

      function updateMotionUI() {
        motionButton.setAttribute("aria-pressed", String(paused));
        motionButton.setAttribute(
          "aria-label",
          paused ? "Resume ambient motion" : "Pause ambient motion"
        );
        motionButton.querySelector("span").textContent = paused ? "Resume" : "Pause";
        motionButton.querySelector("svg").innerHTML = paused
          ? '<path d="m3 2 7 4-7 4Z" fill="currentColor"/>'
          : '<path d="M3 2v8M9 2v8" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>';

        studyLabel.textContent = paused
          ? "TIME, SUSPENDED"
          : "GENERATIVE STUDY · 001";

        document.body.classList.toggle("is-paused", paused);
      }

      motionButton.addEventListener("click", () => {
        paused = !paused;
        updateMotionUI();
      });

      updateMotionUI();

      let stirReset;
      stirButton.addEventListener("click", () => {
        const rect = stirButton.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;

        bloom(x, y, 38);
        setPulse(x, y);
        shootingStar();

        const label = stirButton.querySelector(".cta-label");
        label.textContent = "Consider it stirred.";
        clearTimeout(stirReset);
        stirReset = setTimeout(() => {
          label.textContent = "Stir the stars";
        }, 2400);
      });

      addEventListener("pointerdown", event => {
        if (event.target.closest("button")) return;
        bloom(event.clientX, event.clientY, 15);
        setPulse(event.clientX, event.clientY);
      });

      addEventListener("pointermove", event => {
        mouse.targetX = event.clientX / innerWidth;
        mouse.targetY = 1 - event.clientY / innerHeight;
      }, { passive: true });

      /* ---------- Custom cursor ---------- */

      const cursor = document.querySelector(".cursor");
      const cursorDot = document.querySelector(".cursor-dot");
      const finePointer = matchMedia("(pointer: fine)");

      const cursorState = {
        x: -100,
        y: -100,
        ringX: -100,
        ringY: -100,
        targetX: -100,
        targetY: -100
      };

      if (finePointer.matches) {
        addEventListener("pointermove", event => {
          cursorState.targetX = event.clientX;
          cursorState.targetY = event.clientY;
          document.body.classList.add("cursor-ready");
        }, { passive: true });

        document.documentElement.addEventListener("mouseleave", () => {
          document.body.classList.remove("cursor-ready");
        });

        document.documentElement.addEventListener("mouseenter", () => {
          document.body.classList.add("cursor-ready");
        });

        document.querySelectorAll("button").forEach(button => {
          button.addEventListener("mouseenter", () => {
            document.body.classList.add("cursor-hover");
          });
          button.addEventListener("mouseleave", () => {
            document.body.classList.remove("cursor-hover");
          });
        });
      }

      /* ---------- Animation loop ---------- */

      function frame(now) {
        const dt = Math.min((now - lastFrame) / 1000, 0.05);
        lastFrame = now;

        if (!paused) time += dt;

        const mouseEase = 1 - Math.exp(-dt * 3);
        mouse.x += (mouse.targetX - mouse.x) * mouseEase;
        mouse.y += (mouse.targetY - mouse.y) * mouseEase;

        const colorEase = 1 - Math.exp(-dt * 2.5);
        for (let i = 0; i < 3; i++) {
          for (let channel = 0; channel < 3; channel++) {
            currentColors[i][channel] +=
              (targetColors[i][channel] - currentColors[i][channel]) * colorEase;
          }
        }

        if (gl && uniforms) {
          gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
          gl.uniform1f(uniforms.time, time);
          gl.uniform2f(uniforms.mouse, mouse.x, mouse.y);
          gl.uniform3fv(uniforms.c1, currentColors[0]);
          gl.uniform3fv(uniforms.c2, currentColors[1]);
          gl.uniform3fv(uniforms.c3, currentColors[2]);
          gl.uniform3f(
            uniforms.pulse,
            pulsePoint[0],
            pulsePoint[1],
            time - pulseBorn
          );
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        }

        if (finePointer.matches) {
          const dotEase = 1 - Math.exp(-dt * 25);
          const ringEase = 1 - Math.exp(-dt * 12);

          cursorState.x += (cursorState.targetX - cursorState.x) * dotEase;
          cursorState.y += (cursorState.targetY - cursorState.y) * dotEase;
          cursorState.ringX += (cursorState.targetX - cursorState.ringX) * ringEase;
          cursorState.ringY += (cursorState.targetY - cursorState.ringY) * ringEase;

          cursorDot.style.transform =
            `translate3d(${cursorState.x}px, ${cursorState.y}px, 0)`;
          cursor.style.transform =
            `translate3d(${cursorState.ringX}px, ${cursorState.ringY}px, 0)`;
        }

        requestAnimationFrame(frame);
      }

      requestAnimationFrame(frame);

      function queueShootingStar() {
        setTimeout(() => {
          if (!paused && !document.hidden) shootingStar();
          queueShootingStar();
        }, 6000 + Math.random() * 9000);
      }

      queueShootingStar();
      setTimeout(() => document.querySelector(".loader")?.remove(), 2400);
    })();
  </script>
</body>
</html>
```

## The scored run is a different article

The 157 is a different article. Those runs were still grading when I wrote this sentence, so this page does not carry a score. When that file closes I will link it from here. Do not add these two page calls to a Cold Iron rank. The first call left the effort unset. The second call sent low, and it still thought.

If you need a page from this slug, send the sentence and leave the effort unset, or name low if you want the second sample. Do not send `effort=none`. The endpoint will 400, and the message will tell you reasoning cannot be disabled.
