/* Tag data — Category 12: CSS Basics (scratch level)
   The first steps with Cascading Style Sheets: what CSS is, how a rule
   works, and the properties used in almost every page. */
(function (root) {
  'use strict';
  const DATA = root.HTML_TAGS_DATA || (root.HTML_TAGS_DATA = { categories: [], tags: [] });

  DATA.categories.push({
    id: 'css-basics',
    name: 'CSS Basics',
    icon: '<svg class="cat-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5s5.5 6 5.5 10.5a5.5 5.5 0 1 1-11 0C6.5 9.5 12 3.5 12 3.5Z"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5"/></svg>',
    description: 'Start from scratch: what CSS is, how a rule works, and the properties you use every day.'
  });

  DATA.tags.push(
    {
      id: 'css-intro',
      name: 'CSS',
      title: 'What is CSS?',
      category: 'css-basics',
      bonus: true,
      kind: 'concept',
      summary: 'The language that gives a web page its colours, fonts and layout.',
      explanation: '**Bonus — additional.** **CSS** stands for **Cascading Style Sheets**. HTML builds the skeleton of a page — headings, paragraphs, links — and CSS paints it: colours, fonts, spacing, borders and layout. Keeping the two separate means one stylesheet can restyle an entire website at once. You can add CSS in three places: a `style` attribute on one element, a `<style>` block in the head, or — best for real sites — an external `.css` file linked with `<link>`.',
      syntax: 'selector { property: value; }',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>What is CSS?</title>
  <style>
    body { font-family: Arial, sans-serif; background-color: #f8fafc; margin: 24px; }
    h1 { color: #1e3a8a; }
    p { color: #334155; line-height: 1.6; }
    .highlight { background-color: #fef3c7; padding: 8px; border-radius: 6px; }
  </style>
</head>
<body>
  <h1>CSS makes this page colourful</h1>
  <p>The HTML above only says "heading" and "paragraph" — CSS chooses how they look.</p>
  <p class="highlight">This box is styled with a class selector.</p>
</body>
</html>`,
      uses: [
        'Colouring text and backgrounds',
        'Choosing fonts, sizes and spacing',
        'Building layouts that adapt to phones and desktops'
      ],
      tip: 'Remember the split: **HTML is the content, CSS is the presentation**. If you find yourself using `<font>` or `align` attributes, switch to CSS instead.',
      quiz: {
        q: 'What does CSS stand for?',
        options: ['Computer Style System', 'Cascading Style Sheets', 'Created Style Source', 'Central Sheet Styling'],
        answer: 1,
        explain: 'Cascading Style Sheets — "cascading" because rules combine in a defined order.'
      }
    },
    {
      id: 'css-syntax',
      name: 'rule',
      title: 'Anatomy of a CSS rule',
      category: 'css-basics',
      bonus: true,
      kind: 'concept',
      summary: 'A selector, a pair of braces and property:value declarations.',
      explanation: '**Bonus — additional.** Every CSS rule has two parts. The **selector** says *which* elements to style, and inside the curly braces each **declaration** pairs a property with a value, ending in a semicolon: `color: red;`. A missing semicolon can swallow the next declaration, so get into the habit of writing it — even on the last line.',
      syntax: 'p { color: navy; font-size: 18px; }',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>CSS syntax</title>
  <style>
    /* one CSS rule: selector, braces, declarations */
    h1 {
      color: #1e3a8a;
      font-size: 28px;
    }

    p {
      color: #334155;
      line-height: 1.5;
    }
  </style>
</head>
<body>
  <h1>Selector, braces, declarations</h1>
  <p>Each declaration is a property, a colon, a value and a semicolon.</p>
</body>
</html>`,
      uses: [
        'Writing the smallest possible stylesheet',
        'Reading other people\'s CSS with confidence',
        'Spotting the classic missing-semicolon mistake'
      ],
      tip: 'The part before `{` is the **selector**; the pairs inside are **declarations** (`property: value;`). Comments start with `/*` and end with `*/`.',
      quiz: {
        q: 'How is a CSS declaration written?',
        options: ['value : property;', 'property: value;', 'property = value;', 'property value;'],
        answer: 1,
        explain: 'Property first, then a colon, then the value — and a semicolon at the end.'
      }
    },
    {
      id: 'css-selectors',
      name: 'selector',
      title: 'Element, class and id selectors',
      category: 'css-basics',
      bonus: true,
      kind: 'selector',
      summary: 'Chooses elements by tag name, class or id.',
      explanation: '**Bonus — additional.** The selector is how you aim a rule. A **tag selector** (`p`) hits every paragraph, a **class selector** (`.note`) hits every element with `class="note"`, and an **id selector** (`#main`) hits the single element with `id="main"`. You can also group several selectors with commas — `h1, h2 { … }` styles them in one rule.',
      syntax: 'p { }   .note { }   #main { }   h1, h2 { }',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Selectors</title>
  <style>
    /* element selector: every p */
    p { color: #334155; }

    /* class selector: any element with class="note" */
    .note { background-color: #fef3c7; padding: 8px; border-radius: 6px; }

    /* id selector: the one element with id="main-title" */
    #main-title { color: #1e3a8a; text-align: center; }

    /* grouped selector: two tags, one rule */
    h1, h2 { font-family: Georgia, serif; }
  </style>
</head>
<body>
  <h1 id="main-title">Aimed with three kinds of selector</h1>
  <p>An ordinary paragraph.</p>
  <p class="note">This paragraph carries the note class.</p>
  <h2>A grouped heading</h2>
</body>
</html>`,
      uses: [
        'Styling every paragraph or heading at once',
        'Reusing one class on many elements',
        'Targeting one unique element by its id'
      ],
      tip: 'Prefer classes for styling — you can put the same class on many elements, while an id may appear only once per page.',
      quiz: {
        q: 'Which selector hits every element with class="note"?',
        options: ['note', '#note', '.note', '*note'],
        answer: 2,
        explain: 'A dot before the name selects by class; the hash selects by id.'
      }
    },
    {
      id: 'css-shorthand',
      name: 'shorthand',
      title: 'Shorthand properties',
      category: 'css-basics',
      bonus: true,
      kind: 'concept',
      summary: 'Writes several values in one compact declaration.',
      explanation: '**Bonus — additional.** Many properties have a **shorthand** form that sets several values at once. `margin: 10px 20px;` means 10px top and bottom, 20px left and right; `border: 2px solid navy;` sets width, style and colour together. Shorthand keeps stylesheets short — but the order of the values matters, so learn each one\'s pattern.',
      syntax: 'margin: top right bottom left;   border: width style color;',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Shorthand</title>
  <style>
    /* one shorthand sets four margins: top right bottom left */
    .box {
      margin: 10px 24px;
      padding: 8px 16px;
      border: 2px solid #1e3a8a;
      border-radius: 6px;
      background-color: #e0e7ff;
      font: bold 16px Arial, sans-serif;
    }

    /* one value = all four sides; two values = vertical horizontal */
    .tight { margin: 4px; padding: 4px 12px; }
  </style>
</head>
<body>
  <p class="box">This box uses shorthand for margin, padding, border and font.</p>
  <p class="tight">This one shows one-value and two-value forms.</p>
</body>
</html>`,
      uses: [
        'Setting all four margins or paddings in one line',
        'Combining border width, style and colour',
        'Writing font size, family and weight compactly'
      ],
      tip: 'Shorthand values run **clockwise from the top**: `margin: 10px 20px 30px 40px;` is top, right, bottom, left. With two values it is vertical, then horizontal.',
      quiz: {
        q: 'In margin: 10px 20px, what does 20px control?',
        options: ['Top only', 'Left and right', 'Bottom only', 'All four sides'],
        answer: 1,
        explain: 'With two values the first is vertical (top/bottom) and the second is horizontal (left/right).'
      }
    },
    {
      id: 'css-colors',
      name: 'color',
      title: 'Colour values',
      category: 'css-basics',
      bonus: true,
      kind: 'property',
      summary: 'Names, hex codes, rgb() and hsl() for text and backgrounds.',
      explanation: '**Bonus — additional.** The `color` property changes **text** colour; `background-color` changes the surface behind it. You can write colours as names (`red`), hex codes (`#1e3a8a`), `rgb()` components or `hsl()` (hue, saturation, lightness). The `rgb()` and `hsl()` forms add a fourth value for **transparency**: `rgba(0, 0, 0, 0.5)` is 50% see-through black.',
      syntax: 'color: #1e3a8a;   color: rgb(30 58 138);   color: hsl(226 60% 33%);',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Colour values</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; background-color: #f8fafc; }
    .named { color: crimson; }
    .hex { color: #1e3a8a; }
    .rgb { color: rgb(22 163 74); }
    .hsl { color: hsl(45 90% 45%); }
    .fade { background-color: rgba(79, 70, 229, 0.25); padding: 8px; border-radius: 6px; }
  </style>
</head>
<body>
  <h1>Four ways to write a colour</h1>
  <p class="named">Named colour: crimson</p>
  <p class="hex">Hex code: #1e3a8a</p>
  <p class="rgb">RGB components: rgb(22 163 74)</p>
  <p class="hsl">HSL: hsl(45 90% 45%)</p>
  <p class="fade">A translucent background with rgba(… , 0.25)</p>
</body>
</html>`,
      uses: [
        'Setting text, link and heading colours',
        'Painting cards, headers and page backgrounds',
        'Adding translucent overlays with alpha'
      ],
      tip: 'Hex `#rrggbb` is the most common form — the same six digits appear in many colour tools, design systems and even in the `<meta theme-color>` tag.',
      quiz: {
        q: 'Which property changes the colour of the text itself?',
        options: ['background-color', 'color', 'font-color', 'text-color'],
        answer: 1,
        explain: 'color styles the text; background-color paints the surface behind it.'
      }
    },
    {
      id: 'css-background',
      name: 'background',
      title: 'Backgrounds',
      category: 'css-basics',
      bonus: true,
      kind: 'property',
      summary: 'Fills an element with colour, gradients or an image.',
      explanation: '**Bonus — additional.** The `background` shorthand covers a lot: `background-color` paints a flat colour, `background-image` sets a picture or gradient, `background-repeat` decides whether it tiles, `background-size: cover` makes it fill the box, and `background-position` moves it. Modern pages often use a `linear-gradient()` as the background-image — no picture file needed.',
      syntax: 'background: linear-gradient(#4f46e5, #9333ea) no-repeat center;',
      attributes: [
        { name: 'background-color', values: 'colour name, hex, rgb …', desc: 'flat colour behind the content.' },
        { name: 'background-image', values: 'url() or gradient()', desc: 'picture or gradient painted behind the content.' },
        { name: 'background-size', values: 'cover | contain | px | %', desc: 'how large the image is drawn.' },
        { name: 'background-repeat', values: 'repeat | no-repeat', desc: 'whether the image tiles.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Backgrounds</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; }
    .flat { background-color: #e0e7ff; padding: 12px; border-radius: 6px; }
    .gradient {
      background-image: linear-gradient(90deg, #4f46e5, #9333ea);
      color: #ffffff;
      padding: 16px;
      border-radius: 6px;
    }
    .pattern {
      background-image: repeating-linear-gradient(45deg, #fef3c7 0 12px, #ffffff 12px 24px);
      padding: 16px;
      border: 1px solid #fcd34d;
      border-radius: 6px;
    }
  </style>
</head>
<body>
  <h1>Backgrounds</h1>
  <p class="flat">A flat background-color: #e0e7ff</p>
  <p class="gradient">A linear-gradient background-image</p>
  <p class="pattern">A repeating pattern built from gradients</p>
</body>
</html>`,
      uses: [
        'Colouring cards, headers and buttons',
        'Drawing gradients without image files',
        'Repeating patterns for texture'
      ],
      tip: 'The `background` shorthand sets every background sub-property at once — writing `background:` again later **resets** the ones you do not repeat, so prefer the longhand `background-color` when you only need a colour.',
      quiz: {
        q: 'Which value makes a background image fill the whole box?',
        options: ['background-size: contain', 'background-size: cover', 'background-repeat: repeat', 'background-position: center'],
        answer: 1,
        explain: 'cover scales the image to fill the box; contain fits it inside instead.'
      }
    },
    {
      id: 'css-font',
      name: 'font',
      title: 'Font properties',
      category: 'css-basics',
      bonus: true,
      kind: 'property',
      summary: 'Controls the typeface, size, weight and style of text.',
      explanation: '**Bonus — additional.** `font-family` lists the typefaces to try, in order — the browser uses the first one installed. `font-size` sets how big the text is (px, rem or %), `font-weight` makes it bold (`bold` or a number like 700), and `font-style: italic` slants it. The `font` shorthand can set them all in one line, but its value order is strict.',
      syntax: 'font: italic 700 18px/1.5 Arial, sans-serif;',
      attributes: [
        { name: 'font-family', values: 'font name list', desc: 'typefaces to use, comma-separated with fallbacks.' },
        { name: 'font-size', values: 'px | rem | em | %', desc: 'how large the text is.' },
        { name: 'font-weight', values: 'normal | bold | 100–900', desc: 'how heavy the strokes are.' },
        { name: 'font-style', values: 'normal | italic', desc: 'upright or slanted text.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Font properties</title>
  <style>
    body { margin: 24px; }
    .serif { font-family: Georgia, serif; font-size: 22px; }
    .sans { font-family: Arial, sans-serif; font-size: 18px; }
    .bold { font-weight: bold; }
    .italic { font-style: italic; }
    .small-caps { font-variant: small-caps; letter-spacing: 1px; }
  </style>
</head>
<body>
  <h1>Font properties</h1>
  <p class="serif">Serif family, 22px — Georgia, serif</p>
  <p class="sans">Sans-serif family, 18px — Arial, sans-serif</p>
  <p class="bold">Bold weight (font-weight: bold)</p>
  <p class="italic">Italic style (font-style: italic)</p>
  <p class="small-caps">Small caps with letter spacing</p>
</body>
</html>`,
      uses: [
        'Choosing a readable body font for the whole site',
        'Making headings heavier and larger',
        'Adding fallbacks for devices without your first font'
      ],
      tip: 'Always give `font-family` a fallback list — `Georgia, serif` or `Arial, sans-serif` — so text still displays if your first choice is missing.',
      quiz: {
        q: 'Why list several fonts in font-family?',
        options: ['To mix them randomly', 'So the browser falls back to the next one if the first is missing', 'To make the page load faster', 'It is required by HTML'],
        answer: 1,
        explain: 'The browser tries each font in order and uses the first one it can find.'
      }
    },
    {
      id: 'css-text',
      name: 'text',
      title: 'Text properties',
      category: 'css-basics',
      bonus: true,
      kind: 'property',
      summary: 'Alignment, decoration, spacing and case of text.',
      explanation: '**Bonus — additional.** Beyond colour and font, CSS controls how text behaves: `text-align` lines it up (left, center, right, justify), `text-decoration` adds underlines or strikes them out, `text-transform` changes case, and `line-height` and `letter-spacing` tune the breathing room. Together these decide whether a block of text is pleasant to read.',
      syntax: 'text-align: center; text-decoration: underline; line-height: 1.6;',
      attributes: [
        { name: 'text-align', values: 'left | center | right | justify', desc: 'horizontal alignment inside the box.' },
        { name: 'text-decoration', values: 'none | underline | line-through', desc: 'lines drawn through the text.' },
        { name: 'text-transform', values: 'none | uppercase | lowercase | capitalize', desc: 'forces the case of the letters.' },
        { name: 'line-height', values: 'number | px', desc: 'height of each line of text.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Text properties</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; line-height: 1.6; }
    .centre { text-align: center; background-color: #e0e7ff; padding: 8px; }
    .upper { text-transform: uppercase; letter-spacing: 2px; }
    .struck { text-decoration: line-through; color: #64748b; }
    .link-look { text-decoration: none; color: #1d4ed8; font-weight: bold; }
    .spaced { line-height: 2; letter-spacing: 1px; }
  </style>
</head>
<body>
  <h1>Text properties</h1>
  <p class="centre">Centred with text-align: center</p>
  <p class="upper">Forced to capitals</p>
  <p class="struck">Struck through with line-through</p>
  <a class="link-look" href="#top">A link with no underline</a>
  <p class="spaced">Loose line-height and letter-spacing make this easy to read.</p>
</body>
</html>`,
      uses: [
        'Centring headings and call-out boxes',
        'Removing the underline from styled links',
        'Improving readability with line-height'
      ],
      tip: 'For long paragraphs aim for `line-height` between 1.5 and 1.8 — cramped lines tire the eye, and huge gaps break the flow.',
      quiz: {
        q: 'Which property removes the underline from a link?',
        options: ['text-decoration: none', 'text-decoration: off', 'underline: false', 'text-style: plain'],
        answer: 0,
        explain: 'text-decoration: none clears the default underline browsers draw on links.'
      }
    },
    {
      id: 'css-box-model',
      name: 'box model',
      title: 'The box model',
      category: 'css-basics',
      bonus: true,
      kind: 'concept',
      summary: 'Every element is a box of content, padding, border and margin.',
      explanation: '**Bonus — additional.** Every element on a page is a rectangular **box** built from four layers: the **content** in the middle, **padding** inside the border (breathing room around the content), the **border** itself, and **margin** outside — the gap between this box and its neighbours. By default `width` sets only the content, so `box-sizing: border-box` makes width include padding and border, which is far easier to reason about.',
      syntax: 'box-sizing: border-box;   width + padding + border + margin',
      attributes: [
        { name: 'width / height', values: 'px | % | rem', desc: 'the content area size.' },
        { name: 'padding', values: 'length', desc: 'space inside the border, around the content.' },
        { name: 'border', values: 'width style color', desc: 'the line drawn around the padding.' },
        { name: 'margin', values: 'length | auto', desc: 'space outside the border, between boxes.' },
        { name: 'box-sizing', values: 'content-box | border-box', desc: 'whether width includes padding and border.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>The box model</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; }
    * { box-sizing: border-box; }
    .box {
      width: 320px;
      padding: 20px;
      border: 6px solid #1e3a8a;
      margin: 16px 0;
      background-color: #fef3c7;
      /* the box above: content + padding + border = 320px total */
    }
    .label { color: #334155; font-size: 14px; margin: 4px 0 0 0; }
  </style>
</head>
<body>
  <h1>The box model</h1>
  <div class="box">Content sits here, wrapped in padding, a border and margin.</div>
  <p class="label">20px padding · 6px border · 16px margin — all visible around the text.</p>
</body>
</html>`,
      uses: [
        'Sizing cards and buttons predictably',
        'Spacing sections of a page apart',
        'Debugging why an element is wider than expected'
      ],
      tip: 'Put `box-sizing: border-box` on every element early (often with the `*` selector) — then `width: 320px` really means the box is 320px wide, padding included.',
      quiz: {
        q: 'With box-sizing: border-box, what does width include?',
        options: ['Content only', 'Content and padding, plus border', 'Margin too', 'Nothing else'],
        answer: 1,
        explain: 'border-box makes width cover content, padding and border; margin always stays outside.'
      }
    },
    {
      id: 'css-units',
      name: 'units',
      title: 'Length units',
      category: 'css-basics',
      bonus: true,
      kind: 'concept',
      summary: 'px, %, em, rem, vw and vh — when to use which.',
      explanation: '**Bonus — additional.** CSS measures lengths in many units. `px` is absolute; `%` is relative to the **parent**; `em` is relative to the **element\'s own** font size, while `rem` is relative to the **root** (`html`) font size; `vw` and `vh` are shares of the **viewport** width and height. Responsive pages lean on relative units so text and boxes scale with the device.',
      syntax: 'width: 80%;   font-size: 1rem;   padding: 2vh 1vw;',
      attributes: [
        { name: 'px', values: 'absolute pixels', desc: 'fixed size that never scales.' },
        { name: '%', values: 'percent of the parent', desc: 'relative to the containing box.' },
        { name: 'em', values: 'multiple of own font-size', desc: 'grows with the element (or its parent, when inherited).' },
        { name: 'rem', values: 'multiple of root font-size', desc: 'relative to html — predictable everywhere.' },
        { name: 'vw / vh', values: 'viewport width / height share', desc: '1vw is 1% of the screen width; 1vh is 1% of its height.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Length units</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 16px; }
    html { font-size: 16px; }
    .percent { width: 80%; background-color: #e0e7ff; padding: 8px; }
    .rem { font-size: 1.5rem; color: #1e3a8a; }
    .em { font-size: 0.85em; color: #475569; }
    .viewport { width: 50vw; height: 12vh; background-color: #fef3c7; border: 2px solid #f59e0b; }
  </style>
</head>
<body>
  <h1>Length units</h1>
  <p class="percent">width: 80% — relative to the parent.</p>
  <p class="rem">1.5rem — relative to the root font size (24px here).</p>
  <p class="em">0.85em — relative to this element's font size.</p>
  <div class="viewport">50vw × 12vh — half the screen wide, 12% of its height.</div>
</body>
</html>`,
      uses: [
        'Making layouts adapt to any screen width',
        'Scaling text consistently across a site',
        'Sizing full-screen heroes with vw and vh'
      ],
      tip: 'Use `rem` for font sizes and `px` for borders — rem keeps your type scale consistent, while a 1px hairline should never grow on a big screen.',
      quiz: {
        q: 'Which unit is relative to the root (html) font size?',
        options: ['em', 'rem', '%', 'vw'],
        answer: 1,
        explain: 'rem = root em; it always refers to html font-size, unlike em which refers to the element itself.'
      }
    },
    {
      id: 'css-display',
      name: 'display',
      title: 'Display types',
      category: 'css-basics',
      bonus: true,
      kind: 'property',
      summary: 'Decides whether an element is a block, inline or hidden.',
      explanation: '**Bonus — additional.** The `display` property decides how an element participates in the page flow. `block` elements (div, p) take the full width and start a new line; `inline` elements (span, a) only take the width of their content and flow with the text; `inline-block` sits between the two — and `display: none` removes the element completely. Modern layout with flex and grid also starts with `display`.',
      syntax: 'display: block | inline | inline-block | none | flex | grid;',
      attributes: [
        { name: 'block', values: '—', desc: 'full-width box that starts a new line.' },
        { name: 'inline', values: '—', desc: 'flows inside text, width of its content.' },
        { name: 'inline-block', values: '—', desc: 'inline flow, but width/height and margins apply.' },
        { name: 'none', values: '—', desc: 'hides the element entirely — it takes no space.' },
        { name: 'flex / grid', values: '—', desc: 'modern one-dimensional / two-dimensional layout.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Display</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; }
    .block { background-color: #e0e7ff; padding: 8px; margin: 6px 0; }
    .inline { background-color: #fef3c7; padding: 4px 8px; }
    .inline-block { background-color: #dcfce7; padding: 6px 10px; margin: 6px; }
    .hidden { display: none; }
  </style>
</head>
<body>
  <h1>Display types</h1>
  <div class="block">A block box takes the whole line.</div>
  <p>These <span class="inline">inline spans</span> flow inside the text.</p>
  <span class="inline-block">inline-block: sized and spaced</span>
  <span class="inline-block">but still flows inline</span>
  <div class="hidden">You will never see this div.</div>
</body>
</html>`,
      uses: [
        'Hiding elements with display: none',
        'Making a link behave like a button (inline-block or flex)',
        'Starting flex or grid layouts'
      ],
      tip: 'Unlike `visibility: hidden`, `display: none` removes the element from the flow completely — it takes up no space and is skipped by screen readers.',
      quiz: {
        q: 'Which display value hides an element and removes it from the layout?',
        options: ['display: hidden', 'display: none', 'display: off', 'display: invisible'],
        answer: 1,
        explain: 'display: none removes the element and its space; visibility: hidden keeps the space.'
      }
    }
  );
})(typeof globalThis !== 'undefined' ? globalThis : this);
