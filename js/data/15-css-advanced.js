/* Tag data — Category 15: Effects & Modern CSS
   Motion, shadows and the newer tools: transitions, transforms,
   animations, calc() and accessible defaults. */
(function (root) {
  'use strict';
  const DATA = root.HTML_TAGS_DATA || (root.HTML_TAGS_DATA = { categories: [], tags: [] });

  DATA.categories.push({
    id: 'css-advanced',
    name: 'Effects & Modern CSS',
    icon: '<svg class="cat-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v4.5M12 15.5V20M4 12h4.5M15.5 12H20"/><path d="m7.5 7.5 2.8 2.8M13.7 13.7l2.8 2.8M16.5 7.5l-2.8 2.8M10.3 13.7l-2.8 2.8"/></svg>',
    description: 'Polish and motion: transitions, transforms, animations, shadows and modern tools.'
  });

  DATA.tags.push(
    {
      id: 'css-transition',
      name: 'transition',
      title: 'Transitions',
      category: 'css-advanced',
      bonus: true,
      kind: 'property',
      summary: 'Smoothly animates a property when it changes.',
      explanation: '**Bonus — additional.** A **transition** says: when this property changes, interpolate between the old and new value over time instead of jumping. You choose **which property** (`transition-property`, or `all`), **how long** (`transition-duration`), the **easing** (`transition-timing-function`) and an optional **delay**. The change still happens in CSS — usually on `:hover` — but it glides.',
      syntax: 'transition: color 0.3s ease, transform 0.3s ease;',
      attributes: [
        { name: 'transition-property', values: 'property name | all', desc: 'which property animates when it changes.' },
        { name: 'transition-duration', values: 'time, e.g. 0.3s', desc: 'how long the change takes.' },
        { name: 'transition-timing-function', values: 'ease | linear | ease-in-out', desc: 'the speed curve inside the transition.' },
        { name: 'transition-delay', values: 'time', desc: 'waits before starting.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Transitions</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; }
    .btn {
      display: inline-block;
      padding: 10px 20px;
      border: none;
      border-radius: 6px;
      background-color: #1e3a8a;
      color: #ffffff;
      font-size: 16px;
      cursor: pointer;
      /* the colour glides over 0.3 seconds */
      transition: background-color 0.3s ease, transform 0.2s ease;
    }
    .btn:hover { background-color: #4f46e5; transform: translateY(-2px); }
    .btn:active { transform: translateY(1px); }
    .bar {
      height: 16px;
      width: 60px;
      background-color: #f59e0b;
      border-radius: 999px;
      transition: width 0.6s ease-in-out, background-color 0.6s ease;
      margin-top: 16px;
    }
    .grow:hover .bar { width: 100%; background-color: #16a34a; }
  </style>
</head>
<body>
  <h1>Transitions</h1>
  <button class="btn">Hover me</button>
  <div class="grow">
    <div class="bar">hover</div>
  </div>
  <p style="color: #64748b;">The button colour and the bar width both glide instead of jumping.</p>
</body>
</html>`,
      uses: [
        'Smooth hover and active states on buttons',
        'Sliding menus, tooltips and accordion panels',
        'Gentle feedback when a value changes'
      ],
      tip: 'Transition the properties you actually change — `transition: color 0.2s` — rather than `all`. Animating everything can cost performance and produce surprises.',
      quiz: {
        q: 'Which part of a transition sets how long it takes?',
        options: ['transition-duration', 'transition-delay', 'transition-name', 'transition-mode'],
        answer: 0,
        explain: 'duration is the length of the change; delay only postpones when it starts.'
      }
    },
    {
      id: 'css-transform',
      name: 'transform',
      title: 'Transforms',
      category: 'css-advanced',
      bonus: true,
      kind: 'property',
      summary: 'Moves, rotates, scales and skews an element visually.',
      explanation: '**Bonus — additional.** `transform` changes how an element is **drawn** without moving it in the layout — neighbours never shift. `translate()` slides it, `rotate()` spins it, `scale()` resizes it and `skew()` tilts it; you can chain several in one declaration. Because transforms are painted by the GPU, they are the smoothest way to add motion, especially combined with a transition.',
      syntax: 'transform: translateX(20px) rotate(5deg) scale(1.1);',
      attributes: [
        { name: 'translate()', values: 'translateX/Y or translate(x, y)', desc: 'slides the element by a length or %.' },
        { name: 'rotate()', values: 'rotate(45deg)', desc: 'turns around the centre (rotateZ).' },
        { name: 'scale()', values: 'scale(1.5)', desc: 'grows or shrinks visually.' },
        { name: 'skew()', values: 'skew(10deg)', desc: 'tilts the element.' },
        { name: 'transform-origin', values: 'position keywords', desc: 'the point transforms happen around (default: centre).' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Transforms</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; }
    .row { display: flex; gap: 16px; align-items: center; }
    .tile {
      width: 90px;
      height: 90px;
      background-color: #1e3a8a;
      color: #fff;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 13px;
      transition: transform 0.3s ease;
    }
    .tile:hover { transform: scale(1.12); }
    .moved { transform: translateX(24px); background-color: #4f46e5; }
    .turned { transform: rotate(8deg); background-color: #f59e0b; }
    .tilted { transform: skewX(-8deg); background-color: #16a34a; }
  </style>
</head>
<body>
  <h1>Transforms</h1>
  <div class="row">
    <div class="tile moved">translate</div>
    <div class="tile turned">rotate</div>
    <div class="tile tilted">skew</div>
    <div class="tile">hover me</div>
  </div>
  <p style="color: #64748b;">The shifted tile still occupies its original space — transforms are visual only.</p>
</body>
</html>`,
      uses: [
        'Hover pop and tilt effects on cards',
        'Sliding panels with translate',
        'Rotating icons, loaders and badges'
      ],
      tip: 'Transforms do not affect layout — a scaled-up element may overlap its neighbours. Use `translate()` for movement, not margins, so nothing else on the page jumps.',
      quiz: {
        q: 'Which transform function turns an element around its centre?',
        options: ['scale()', 'rotate()', 'translate()', 'skew()'],
        answer: 1,
        explain: 'rotate(45deg) spins the element; transform-origin sets the pivot point.'
      }
    },
    {
      id: 'css-animation',
      name: '@keyframes',
      title: 'Animations',
      category: 'css-advanced',
      bonus: true,
      kind: 'atrule',
      summary: 'Runs a multi-step motion on a timer, looping or once.',
      explanation: '**Bonus — additional.** A **keyframe animation** describes the steps — `from`/`to` or any percentage — and the `animation` property runs it. Unlike a transition, it starts on its own, can **loop** (`infinite`), reverse (`alternate`) and delay. The `@keyframes` rule names the sequence; elements opt in with `animation: name duration timing delay iteration direction`. Pause it with `animation-play-state`.',
      syntax: '@keyframes spin { to { transform: rotate(360deg); } }   .icon { animation: spin 2s linear infinite; }',
      attributes: [
        { name: 'animation-name', values: 'keyframes name', desc: 'which @keyframes sequence to run.' },
        { name: 'animation-duration', values: 'time', desc: 'one full cycle length.' },
        { name: 'animation-iteration-count', values: 'number | infinite', desc: 'how many times to repeat.' },
        { name: 'animation-timing-function', values: 'ease | linear | steps()', desc: 'speed curve of each cycle.' },
        { name: 'animation-direction', values: 'normal | alternate | reverse', desc: 'forward, backward or bouncing back and forth.' },
        { name: 'animation-play-state', values: 'running | paused', desc: 'stops or resumes mid-animation.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Animations</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    @keyframes pulse {
      0% { transform: scale(1); background-color: #4f46e5; }
      50% { transform: scale(1.25); background-color: #9333ea; }
      100% { transform: scale(1); background-color: #4f46e5; }
    }
    @keyframes slide {
      from { transform: translateX(-80px); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    .spinner {
      width: 54px;
      height: 54px;
      border: 6px solid #e0e7ff;
      border-top-color: #1e3a8a;
      border-radius: 50%;
      animation: spin 1.1s linear infinite;
    }
    .pulse {
      width: 60px;
      height: 60px;
      border-radius: 12px;
      background-color: #4f46e5;
      animation: pulse 1.6s ease-in-out infinite;
      margin-top: 16px;
    }
    .enter { animation: slide 0.8s ease both; margin-top: 16px; background-color: #fef3c7; padding: 8px; display: inline-block; }
  </style>
</head>
<body>
  <h1>@keyframes animations</h1>
  <div class="spinner" aria-hidden="true"></div>
  <div class="pulse" aria-hidden="true"></div>
  <div class="enter">This box slid in with animation: slide 0.8s ease both.</div>
</body>
</html>`,
      uses: [
        'Loading spinners and progress shimmer',
        'Attention pulses on badges and buttons',
        'Entrance animations when content appears'
      ],
      tip: 'For effects that only change on hover, a **transition** is simpler. Reach for `@keyframes` when the motion runs by itself, loops, or has more than two steps.',
      quiz: {
        q: 'Which at-rule names the steps of a CSS animation?',
        options: ['@keyframes', '@animate', '@motion', '@transition'],
        answer: 0,
        explain: '@keyframes defines the sequence; the animation property on the element runs it.'
      }
    },
    {
      id: 'css-shadow',
      name: 'box-shadow',
      title: 'Shadows',
      category: 'css-advanced',
      bonus: true,
      kind: 'property',
      summary: 'Adds depth with box-shadow and text-shadow.',
      explanation: '**Bonus — additional.** `box-shadow` draws a shadow behind an element\'s box: `offset-x offset-y blur spread color`. Positive spread grows the shadow, `inset` draws it inside the box, and several shadows can be comma-separated for a layered, realistic look. `text-shadow` does the same for text but has no spread or inset.',
      syntax: 'box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);',
      attributes: [
        { name: 'offset-x / offset-y', values: 'length', desc: 'where the shadow is pushed (required).' },
        { name: 'blur', values: 'length', desc: 'softness of the edge — 0 is sharp.' },
        { name: 'spread', values: 'length', desc: 'grows (+) or shrinks (−) the shadow.' },
        { name: 'inset', values: 'keyword', desc: 'draws the shadow inside the border instead.' },
        { name: 'text-shadow', values: 'x y blur color', desc: 'shadow for text only — no spread or inset.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Shadows</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; background-color: #f8fafc; }
    .card {
      width: 240px;
      background-color: #ffffff;
      border-radius: 10px;
      padding: 16px;
      margin-bottom: 16px;
      box-shadow: 0 4px 12px rgba(15, 23, 42, 0.15);
    }
    .pressed {
      width: 240px;
      background-color: #e0e7ff;
      border-radius: 10px;
      padding: 16px;
      box-shadow: inset 0 3px 8px rgba(30, 58, 138, 0.35);
      margin-bottom: 16px;
    }
    .glow { text-shadow: 0 0 8px rgba(79, 70, 229, 0.8); color: #1e3a8a; font-size: 24px; font-weight: bold; }
    .hoverme { transition: box-shadow 0.3s ease; cursor: pointer; }
    .hoverme:hover { box-shadow: 0 10px 24px rgba(15, 23, 42, 0.25); }
  </style>
</head>
<body>
  <h1>Shadows</h1>
  <div class="card hoverme">Drop shadow: 0 4px 12px rgba(… , 0.15) — hover to lift.</div>
  <div class="pressed">Inset shadow carves the box inward.</div>
  <p class="glow">text-shadow gives this line a soft glow.</p>
</body>
</html>`,
      uses: [
        'Lifting cards and dropdowns off the page',
        'Pressed-in wells for inputs and sidebars',
        'Glowing or embossed text'
      ],
      tip: 'Soft, low-opacity shadows look modern: large blur, small offset, and colour with alpha (`rgba(15, 23, 42, 0.15)`) instead of pure black at full strength.',
      quiz: {
        q: 'What does the inset keyword do in box-shadow?',
        options: ['Moves the shadow outside', 'Draws the shadow inside the border', 'Removes the blur', 'Enables text shadow'],
        answer: 1,
        explain: 'inset flips the shadow to the inside of the box — the carved, pressed-in look.'
      }
    },
    {
      id: 'css-math-functions',
      name: 'calc()',
      title: 'calc(), min(), max(), clamp()',
      category: 'css-advanced',
      bonus: true,
      kind: 'function',
      summary: 'Does maths inside any length value.',
      explanation: '**Bonus — additional.** `calc()` mixes units in one declaration — `width: calc(100% - 40px)` is the classic way to keep a margin inside the parent. `min()` and `max()` pick a bound, and `clamp(min, value, max)` locks a value between two limits — perfect for fluid type: `font-size: clamp(16px, 2vw + 12px, 24px)` grows with the screen but never goes too small or too large. Spaces are required around `+` and `-`.',
      syntax: 'width: calc(100% - 32px);   font-size: clamp(16px, 4vw, 32px);',
      attributes: [
        { name: 'calc()', values: 'expression with + − * /', desc: 'computes a value; use spaces around + and −.' },
        { name: 'min()', values: 'min(a, b)', desc: 'the smallest of the values.' },
        { name: 'max()', values: 'max(a, b)', desc: 'the largest of the values.' },
        { name: 'clamp()', values: 'clamp(min, ideal, max)', desc: 'keeps the ideal value inside the two bounds.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Math functions</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; }
    /* calc() does arithmetic on lengths */
    .wide { width: calc(100% - 40px); background-color: #e0e7ff; padding: 10px; border-radius: 6px; }
    .gap { margin-left: calc(20px + 10px); background-color: #fef3c7; padding: 10px; border-radius: 6px; display: inline-block; }
    h1 { font-size: clamp(22px, 5vw, 40px); color: #1e3a8a; margin-bottom: 4px; }
    .bar { width: clamp(80px, 30%, 220px); height: 14px; background: linear-gradient(90deg, #4f46e5, #9333ea); border-radius: 999px; margin-top: 8px; }
  </style>
</head>
<body>
  <h1>Fluid with clamp()</h1>
  <p>Resize the window: this heading scales between 22px and 40px.</p>
  <div class="wide">width: calc(100% - 40px) — the box always leaves 40px of room.</div>
  <div class="gap">margin-left: calc(20px + 10px)</div>
  <div class="bar"></div>
</body>
</html>`,
      uses: [
        'Margins and paddings that mix % and px',
        'Fluid typography that never gets too big or small',
        'Reserving fixed space beside a flexible area'
      ],
      tip: 'Always put spaces around `+` and `-` inside `calc()` — `calc(100%-40px)` is invalid CSS and the whole declaration is dropped.',
      quiz: {
        q: 'Which function keeps a value between a minimum and maximum?',
        options: ['calc()', 'clamp()', 'range()', 'bound()'],
        answer: 1,
        explain: 'clamp(min, ideal, max) returns the ideal value, but never outside the two limits.'
      }
    },
    {
      id: 'css-font-face',
      name: '@font-face',
      title: 'Web fonts with @font-face',
      category: 'css-advanced',
      bonus: true,
      kind: 'atrule',
      summary: 'Loads your own typeface into the page.',
      explanation: '**Bonus — additional.** `@font-face` registers a font family and tells the browser where to get it — usually a `url()` pointing at a `.woff2` file. Once declared, `font-family` can use the name like any system font. Pair it with `font-display: swap` so text stays visible while the file loads, and always include fallbacks for browsers that never download it.',
      syntax: '@font-face { font-family: "MyFont"; src: url("myfont.woff2") format("woff2"); }',
      attributes: [
        { name: 'font-family', values: 'name in quotes', desc: 'the family name you will use in font-family.' },
        { name: 'src', values: 'url() and/or local()', desc: 'where the font file comes from.' },
        { name: 'format()', values: 'woff2 | truetype …', desc: 'the file format, helping the browser skip unusable files.' },
        { name: 'font-display', values: 'swap | block | fallback', desc: 'what to show while the font downloads.' },
        { name: 'font-weight / font-style', values: 'range or keyword', desc: 'which weights and styles this face covers.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>@font-face</title>
  <style>
    /* Register a family; real sites point src at a woff2 file:
       src: url("fonts/playful.woff2") format("woff2"); */
    @font-face {
      font-family: "Playful";
      src: local("Georgia");
      font-weight: 400;
      font-display: swap;
    }
    body { margin: 24px; }
    .custom { font-family: "Playful", Georgia, serif; font-size: 26px; color: #1e3a8a; }
    .fallback { font-family: "NoSuchFont", Arial, sans-serif; }
  </style>
</head>
<body>
  <h1>Custom fonts</h1>
  <p class="custom">This line asks for the "Playful" family.</p>
  <p class="fallback">The fallback list keeps text readable when a font is missing.</p>
</body>
</html>`,
      uses: [
        'Branding a site with a distinctive typeface',
        'Serving different weights of one family',
        'Keeping text visible while fonts load with font-display: swap'
      ],
      tip: 'Ship `.woff2` first — it is the smallest modern format — and always list system fallbacks after your custom family so nothing breaks if the file fails to load.',
      quiz: {
        q: 'Which at-rule registers a new font family?',
        options: ['@import-font', '@font-face', '@typeface', '@font'],
        answer: 1,
        explain: '@font-face maps a family name to its font files; font-family then uses that name.'
      }
    },
    {
      id: 'css-accessibility',
      name: ':focus-visible',
      title: 'Accessible motion and focus',
      category: 'css-advanced',
      bonus: true,
      kind: 'selector',
      summary: 'Keyboard-friendly focus rings and calmer animations.',
      explanation: '**Bonus — additional.** Accessible CSS is invisible CSS done right. `:focus-visible` shows a focus ring only for keyboard navigation, so mouse users keep a clean look while tab users always see where they are. `@media (prefers-reduced-motion: reduce)` turns off heavy animation for visitors who get motion sickness, and good colour contrast keeps text readable for everyone.',
      syntax: ':focus-visible { outline: 3px solid #f59e0b; }   @media (prefers-reduced-motion: reduce) { * { animation: none; } }',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Accessible CSS</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; }
    .btn {
      padding: 8px 16px;
      border: 2px solid #1e3a8a;
      border-radius: 6px;
      background-color: #e0e7ff;
      cursor: pointer;
    }
    /* keyboard users get a clear ring; mouse users do not */
    .btn:focus-visible { outline: 3px solid #f59e0b; outline-offset: 2px; }

    .wiggle { display: inline-block; animation: wiggle 0.6s ease-in-out infinite alternate; margin-left: 12px; }
    @keyframes wiggle { from { transform: rotate(-6deg); } to { transform: rotate(6deg); } }

    /* respect visitors who ask for less motion */
    @media (prefers-reduced-motion: reduce) {
      .wiggle { animation: none; }
      .btn { transition: none; }
    }
    .card { border: 1px solid #cbd5e1; border-radius: 8px; padding: 14px; max-width: 380px; background-color: #f8fafc; }
  </style>
</head>
<body>
  <h1>Focus and motion</h1>
  <button class="btn">Tab to me</button>
  <span class="wiggle" aria-hidden="true">animates</span>
  <div class="card" style="margin-top: 16px;">
    Tab with the keyboard: the orange ring appears only for :focus-visible. The wiggle stops if the system asks for reduced motion.
  </div>
</body>
</html>`,
      uses: [
        'Visible keyboard focus without mouse-click rings',
        'Respecting prefers-reduced-motion settings',
        'Keeping text and background contrast high'
      ],
      tip: 'Never write `outline: none` without a replacement — it removes the only focus cue keyboard users have. Style `:focus-visible` instead.',
      quiz: {
        q: 'When does :focus-visible match?',
        options: ['On every click', 'Only when keyboard navigation would show focus', 'Never', 'Only on touch screens'],
        answer: 1,
        explain: 'Browsers show :focus-visible focus rings for keyboard interaction but not for ordinary mouse clicks.'
      }
    },
    {
      id: 'css-form-styling',
      name: 'appearance',
      title: 'Styling form controls',
      category: 'css-advanced',
      bonus: true,
      kind: 'property',
      summary: 'Reskins inputs, buttons and checkboxes with CSS.',
      explanation: '**Bonus — additional.** Browsers paint form controls with their own look — you can override it. `appearance: none` strips the native skin so you can draw your own checkbox with `::before` and `:checked`, while `accent-color` recolours the native controls in one line. Keep the real `<input>` in the HTML: focus, keyboard and screen-reader behaviour come for free.',
      syntax: 'input[type="checkbox"] { appearance: none; }   button { accent-color: #1e3a8a; }',
      attributes: [
        { name: 'appearance', values: 'none | auto | textfield …', desc: 'removes or restores the native widget skin.' },
        { name: 'accent-color', values: 'colour', desc: 'tints checkboxes, radios and progress bars in one declaration.' },
        { name: '::before / ::after', values: 'generated boxes', desc: 'used to draw a custom checkbox face after appearance: none.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Form styling</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; }
    input[type="text"], input[type="email"] {
      padding: 8px 10px;
      border: 2px solid #cbd5e1;
      border-radius: 6px;
      font-size: 15px;
    }
    input[type="text"]:focus { border-color: #1e3a8a; outline: none; }
    button {
      background-color: #1e3a8a;
      color: #fff;
      border: none;
      border-radius: 6px;
      padding: 8px 18px;
      font-size: 15px;
      cursor: pointer;
      accent-color: #16a34a;
    }
    /* custom checkbox: strip the native skin, draw our own */
    input[type="checkbox"] {
      appearance: none;
      width: 20px;
      height: 20px;
      border: 2px solid #1e3a8a;
      border-radius: 4px;
      vertical-align: middle;
      cursor: pointer;
    }
    input[type="checkbox"]:checked { background-color: #1e3a8a; }
    input[type="checkbox"]:checked::after {
      content: "✓";
      color: #ffffff;
      display: block;
      text-align: center;
      line-height: 16px;
      font-weight: bold;
    }
    label { display: block; margin: 8px 0; }
  </style>
</head>
<body>
  <h1>Form styling</h1>
  <label>Name <input type="text" placeholder="styled input"></label>
  <label><input type="checkbox"> Custom checkbox with appearance: none</label>
  <button type="button">Styled button</button>
</body>
</html>`,
      uses: [
        'Matching inputs and buttons to a design system',
        'Custom checkboxes that keep real input behaviour',
        'Recolouring native controls with accent-color'
      ],
      tip: 'After `appearance: none`, always rebuild the state visuals yourself — `:checked`, `:focus` and `:disabled` — or the control becomes impossible to read.',
      quiz: {
        q: 'What does appearance: none do to a checkbox?',
        options: ['Hides it', 'Removes the native skin so you can draw your own', 'Disables it', 'Checks it'],
        answer: 1,
        explain: 'none strips the browser-drawn widget, letting CSS recreate the look while the real input keeps working.'
      }
    },
    {
      id: 'css-list-table',
      name: 'list-style',
      title: 'Styling lists and tables',
      category: 'css-advanced',
      bonus: true,
      kind: 'property',
      summary: 'Markers, spacing and striped rows for lists and tables.',
      explanation: '**Bonus — additional.** `list-style-type` picks the marker (disc, circle, square, decimal …), `list-style-position` chooses inside or outside, and custom `::marker` or `::before` content can replace bullets entirely. Tables get their rhythm from `border-collapse`, `border-spacing`, striped `nth-child` backgrounds and padding on `th`/`td` — no old HTML attributes needed.',
      syntax: 'ul { list-style-type: square; }   tr:nth-child(even) { background: #f1f5f9; }',
      attributes: [
        { name: 'list-style-type', values: 'disc | circle | square | decimal | none', desc: 'the bullet or number style.' },
        { name: 'list-style-position', values: 'outside | inside', desc: 'whether the marker sits in or out of the text flow.' },
        { name: 'border-collapse', values: 'collapse | separate', desc: 'whether table borders merge into single lines.' },
        { name: 'border-spacing', values: 'length', desc: 'gaps between cells when borders are separate.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Lists and tables</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; }
    .tasks { list-style-type: square; padding-left: 22px; }
    .steps { list-style-type: decimal; }
    .steps li { margin-bottom: 6px; }
    .clean { list-style: none; padding-left: 0; }
    .clean li { background-color: #e0e7ff; margin: 6px 0; padding: 6px 10px; border-radius: 6px; }

    table { border-collapse: collapse; width: 100%; max-width: 380px; margin-top: 8px; }
    th, td { border: 1px solid #94a3b8; padding: 8px; text-align: left; }
    th { background-color: #1e3a8a; color: #ffffff; }
    /* striped rows with the nth-child pseudo-class */
    tbody tr:nth-child(even) { background-color: #e0e7ff; }
    tbody tr:hover { background-color: #fef3c7; }
  </style>
</head>
<body>
  <h1>Lists and tables</h1>
  <ul class="tasks">
    <li>Square markers with list-style-type</li>
    <li>Numbered steps below</li>
  </ul>
  <ol class="steps">
    <li>Write the markup</li>
    <li>Style the markers</li>
  </ol>
  <ul class="clean">
    <li>Bullets removed — cards instead</li>
    <li>Each item gets its own box</li>
  </ul>
  <table>
    <thead><tr><th>Name</th><th>Score</th></tr></thead>
    <tbody>
      <tr><td>Asha</td><td>88</td></tr>
      <tr><td>Bikash</td><td>92</td></tr>
      <tr><td>Chitra</td><td>79</td></tr>
    </tbody>
  </table>
</body>
</html>`,
      uses: [
        'Custom bullet styles for navigation lists',
        'Striped, hoverable data tables',
        'Replacing markers with icons or checkboxes'
      ],
      tip: 'Striping with `tbody tr:nth-child(even)` skips the header row automatically — put the header in `<thead>` so the pattern lines up.',
      quiz: {
        q: 'Which value of list-style-type removes bullets entirely?',
        options: ['none', 'blank', 'hidden', 'zero'],
        answer: 0,
        explain: 'list-style: none removes the marker — then you can add your own with ::marker or ::before.'
      }
    }
  );
})(typeof globalThis !== 'undefined' ? globalThis : this);
