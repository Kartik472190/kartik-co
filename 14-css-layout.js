/* Tag data — Category 14: CSS Layout
   Positioning elements and building responsive pages with float, flex,
   grid and media queries. */
(function (root) {
  'use strict';
  const DATA = root.HTML_TAGS_DATA || (root.HTML_TAGS_DATA = { categories: [], tags: [] });

  DATA.categories.push({
    id: 'css-layout',
    name: 'CSS Layout',
    icon: '<svg class="cat-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/></svg>',
    description: 'Arrange the page: position, flexbox, grid, stacking and responsive rules.'
  });

  DATA.tags.push(
    {
      id: 'css-position',
      name: 'position',
      title: 'Positioning',
      category: 'css-layout',
      bonus: true,
      kind: 'property',
      summary: 'static, relative, absolute, fixed and sticky placement.',
      explanation: '**Bonus — additional.** The `position` property changes how an element is placed. `static` is the normal flow; `relative` offsets it slightly while keeping its space; `absolute` lifts it out of the flow and positions it against the nearest positioned ancestor (or the page); `fixed` pins it to the viewport; and `sticky` behaves like relative until you scroll past a threshold, then sticks. The companions are `top`, `right`, `bottom` and `left`.',
      syntax: 'position: absolute; top: 10px; right: 10px;',
      attributes: [
        { name: 'static', values: '—', desc: 'default flow — offsets are ignored.' },
        { name: 'relative', values: '—', desc: 'moves slightly from its normal spot, keeping the space.' },
        { name: 'absolute', values: '—', desc: 'removed from flow, placed against the nearest positioned ancestor.' },
        { name: 'fixed', values: '—', desc: 'locked to the viewport — it does not scroll.' },
        { name: 'sticky', values: '—', desc: 'relative until a scroll threshold, then sticks.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Positioning</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; }
    .card {
      position: relative;
      width: 300px;
      border: 2px solid #1e3a8a;
          border-radius: 8px;
      padding: 16px;
      background-color: #f8fafc;
    }
    .ribbon {
      position: absolute;
      top: -12px;
      right: -8px;
      background-color: #f59e0b;
      color: #ffffff;
      padding: 3px 10px;
      border-radius: 999px;
      font-size: 13px;
    }
    .sticky-head {
      position: sticky;
      top: 0;
      background-color: #1e3a8a;
      color: #ffffff;
      padding: 8px 12px;
    }
    .relative-demo { position: relative; left: 24px; background-color: #e0e7ff; padding: 6px; display: inline-block; }
  </style>
</head>
<body>
  <h1>Positioning</h1>
  <p class="relative-demo">relative: shifted 24px right, space kept</p>
  <div class="card">
    <span class="ribbon">absolute</span>
    <h3>Card with a corner ribbon</h3>
    <p>The ribbon is taken out of the flow and placed against this card.</p>
  </div>
  <p class="sticky-head">sticky: scroll and this bar sticks to the top</p>
  <p style="color: #64748b;">Fixed elements (position: fixed) never leave the viewport while you scroll.</p>
</body>
</html>`,
      uses: [
        'Corner badges and labels on cards',
        'Sticky headers and navigation bars',
        'Pull-out menus, tooltips and modals'
      ],
      tip: 'An absolutely positioned element looks for the nearest ancestor with `position` other than `static` — if none exists, it positions against the page itself.',
      quiz: {
        q: 'Which position value pins an element to the viewport while scrolling?',
        options: ['absolute', 'fixed', 'relative', 'static'],
        answer: 1,
        explain: 'fixed stays in place on the screen; absolute scrolls with its positioned ancestor.'
      }
    },
    {
      id: 'css-flexbox',
      name: 'flex',
      title: 'Flexbox basics',
      category: 'css-layout',
      bonus: true,
      kind: 'property',
      summary: 'Lays children out in one row or column with even spacing.',
      explanation: '**Bonus — additional.** Put `display: flex` on a container and its children become **flex items** on one line. `flex-direction` chooses row or column, `justify-content` distributes space along the main axis (start, center, space-between …), `align-items` lines items up across it, and `flex-wrap: wrap` lets them spill onto new lines. Flexbox is the standard tool for toolbars, nav bars and card rows.',
      syntax: 'display: flex; justify-content: space-between; align-items: center;',
      attributes: [
        { name: 'display', values: 'flex | inline-flex', desc: 'turns the element into a flex container.' },
        { name: 'flex-direction', values: 'row | column | row-reverse', desc: 'the direction items flow.' },
        { name: 'justify-content', values: 'flex-start | center | flex-end | space-between | space-around', desc: 'distribution along the main axis.' },
        { name: 'align-items', values: 'stretch | center | flex-start | flex-end', desc: 'alignment across the cross axis.' },
        { name: 'flex-wrap', values: 'nowrap | wrap', desc: 'whether items may move to a new line.' },
        { name: 'gap', values: 'length', desc: 'space between items, without margins.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Flexbox</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; }
    .toolbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      background-color: #e0e7ff;
      padding: 10px 14px;
      border-radius: 8px;
    }
    .stack {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-top: 16px;
    }
    .pill { background-color: #1e3a8a; color: #fff; padding: 6px 14px; border-radius: 999px; }
    .centre { display: flex; justify-content: center; gap: 10px; margin-top: 16px; }
    .box { background-color: #f59e0b; padding: 10px 16px; border-radius: 6px; }
  </style>
</head>
<body>
  <h1>Flexbox in one row</h1>
  <div class="toolbar">
    <strong>Logo</strong>
    <span class="pill">Menu</span>
    <span class="pill">Account</span>
  </div>
  <div class="stack">
    <span class="pill">flex-direction: column stacks items</span>
    <span class="pill">gap keeps them evenly spaced</span>
  </div>
  <div class="centre">
    <span class="box">centred</span>
    <span class="box">with</span>
    <span class="box">justify-content</span>
  </div>
</body>
</html>`,
      uses: [
        'Navigation bars and toolbars',
        'Centring a box perfectly in its container',
        'Rows of cards that space themselves evenly'
      ],
      tip: 'The classic centring trick: `display: flex; justify-content: center; align-items: center;` on the parent — the child is centred both ways.',
      quiz: {
        q: 'Which property centres flex items horizontally in a row?',
        options: ['align-items: center', 'justify-content: center', 'text-align: center', 'place: middle'],
        answer: 1,
        explain: 'justify-content works along the main axis (horizontal in a row); align-items handles the cross axis.'
      }
    },
    {
      id: 'css-flex-items',
      name: 'flex-grow',
      title: 'Flex items',
      category: 'css-layout',
      bonus: true,
      kind: 'property',
      summary: 'Controls how items share space and shrink.',
      explanation: '**Bonus — additional.** Each flex item has three knobs: `flex-grow` says how much **extra** space it takes (0 = none, 1 = equal share), `flex-shrink` says how readily it **shrinks** when space is tight, and `flex-basis` is its starting size before any growing. The shorthand `flex: 1` means "grow and shrink evenly". `order` can even rearrange items visually without changing the HTML.',
      syntax: 'flex: 1;   flex-grow: 2;   flex-basis: 120px;   order: -1;',
      attributes: [
        { name: 'flex-grow', values: 'number', desc: 'share of the leftover space (0 = none).' },
        { name: 'flex-shrink', values: 'number', desc: 'how eagerly the item shrinks when space runs out.' },
        { name: 'flex-basis', values: 'length | auto', desc: 'starting size before grow/shrink are applied.' },
        { name: 'flex', values: 'shorthand for the three above', desc: 'e.g. flex: 1 means grow 1, shrink 1, basis 0%.' },
        { name: 'order', values: 'number', desc: 'visual order among siblings — HTML order stays the same.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Flex items</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; }
    .row { display: flex; gap: 8px; }
    .row > div {
      padding: 12px;
      border-radius: 6px;
      background-color: #e0e7ff;
      border: 1px solid #93c5fd;
    }
    .wide { flex: 2; background-color: #1e3a8a; color: #ffffff; }
    .narrow { flex-grow: 1; flex-shrink: 1; }
    .fixed { flex-basis: 110px; background-color: #fef3c7; }
    .first { order: -1; background-color: #dcfce7; }
  </style>
</head>
<body>
  <h1>Sharing the space</h1>
  <div class="row">
    <div class="wide">flex: 2 — twice the share</div>
    <div class="narrow">flex: 1</div>
    <div class="narrow">flex: 1</div>
  </div>
  <div class="row" style="margin-top: 12px;">
    <div class="fixed">flex-basis: 110px</div>
    <div class="first">order: -1 jumps visually first</div>
    <div>normal order</div>
  </div>
</body>
</html>`,
      uses: [
        'Sidebars that share width with the main area',
        'Equal-height columns that fill a row',
        'Reordering items for small screens with order'
      ],
      tip: 'The `order` property changes only what you **see** — screen readers and keyboard tabbing still follow the HTML, so keep the HTML order meaningful.',
      quiz: {
        q: 'What does flex: 1 do to an item?',
        options: ['Fixes it at 1px', 'Lets it grow and shrink to share space evenly', 'Hides it', 'Sets order to 1'],
        answer: 1,
        explain: 'flex: 1 is shorthand for grow 1, shrink 1, basis 0% — the item shares space with its siblings.'
      }
    },
    {
      id: 'css-grid',
      name: 'grid',
      title: 'Grid layout',
      category: 'css-layout',
      bonus: true,
      kind: 'property',
      summary: 'Two-dimensional rows and columns at the same time.',
      explanation: '**Bonus — additional.** `display: grid` on a container lets you control **rows and columns together**. `grid-template-columns` defines the column tracks (`1fr 1fr` = two equal columns, `100px 1fr` = fixed plus flexible), `gap` sets the gutters, and children fill the cells in order — jumping to the next row automatically. One fr unit means "one share of the leftover space".',
      syntax: 'display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px;',
      attributes: [
        { name: 'display', values: 'grid | inline-grid', desc: 'turns the element into a grid container.' },
        { name: 'grid-template-columns', values: 'tracks, e.g. 1fr 2fr 100px', desc: 'the column structure.' },
        { name: 'grid-template-rows', values: 'tracks', desc: 'the row structure (often left to auto).' },
        { name: 'gap', values: 'row-gap column-gap', desc: 'gutters between tracks.' },
        { name: 'fr', values: 'fraction of free space', desc: '1fr is one equal share of the remaining width.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Grid</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; }
    .gallery {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 12px;
    }
    .gallery div {
      background-color: #e0e7ff;
      border: 1px solid #93c5fd;
      border-radius: 6px;
      padding: 14px;
      text-align: center;
    }
    .layout {
      display: grid;
      grid-template-columns: 120px 1fr;
      gap: 10px;
      margin-top: 16px;
    }
    .layout .side { background-color: #fef3c7; padding: 10px; }
    .layout .main { background-color: #dcfce7; padding: 10px; }
  </style>
</head>
<body>
  <h1>Grid: rows and columns together</h1>
  <div class="gallery">
    <div>1fr</div><div>1fr</div><div>1fr</div>
    <div>auto row</div><div>auto row</div><div>auto row</div>
  </div>
  <div class="layout">
    <div class="side">120px sidebar</div>
    <div class="main">1fr main area — the rest of the width</div>
  </div>
</body>
</html>`,
      uses: [
        'Card galleries with even columns',
        'Page shells with a sidebar and a main area',
        'Dashboards that mix fixed and flexible tracks'
      ],
      tip: 'Mix fixed units with `fr`: `grid-template-columns: 240px 1fr` keeps the sidebar at 240px while the content takes everything left over.',
      quiz: {
        q: 'What does 1fr mean in grid-template-columns?',
        options: ['1 pixel', 'One fraction of the free space', 'One row', 'First column only'],
        answer: 1,
        explain: 'fr units split the leftover space proportionally — 1fr 2fr gives the second column twice the width.'
      }
    },
    {
      id: 'css-grid-advanced',
      name: 'grid-template',
      title: 'Grid areas and auto-fit',
      category: 'css-layout',
      bonus: true,
      kind: 'property',
      summary: 'Named areas, minmax() and responsive tracks without media queries.',
      explanation: '**Bonus — additional.** `grid-template-areas` names each cell so you can draw the layout like ASCII art and place children with `grid-area`. For responsive cards, `repeat(auto-fit, minmax(220px, 1fr))` creates as many columns as fit — no media query required. `minmax()` and `fit-content()` bound how a track may grow.',
      syntax: 'grid-template-areas: "nav nav" "side main";   repeat(auto-fit, minmax(220px, 1fr))',
      attributes: [
        { name: 'grid-template-areas', values: 'names in quotes', desc: 'a text map of the layout; each child claims a name with grid-area.' },
        { name: 'grid-area', values: 'area name', desc: 'places an item into the named area.' },
        { name: 'repeat()', values: 'repeat(n, track)', desc: 'repeats a track pattern.' },
        { name: 'auto-fit / auto-fill', values: 'with minmax()', desc: 'creates as many tracks as fit the container.' },
        { name: 'minmax()', values: 'minmax(min, max)', desc: 'a track that grows between two limits.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Grid areas</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; }
    .page {
      display: grid;
      grid-template-areas:
        "nav nav"
        "side main";
      grid-template-columns: 110px 1fr;
      gap: 10px;
    }
    .page .nav { grid-area: nav; background-color: #1e3a8a; color: #fff; padding: 8px; }
    .page .side { grid-area: side; background-color: #fef3c7; padding: 8px; }
    .page .main { grid-area: main; background-color: #e0e7ff; padding: 8px; }

    /* responsive cards: as many 220px+ columns as fit */
    .cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 10px;
      margin-top: 16px;
    }
    .cards div { background-color: #dcfce7; border-radius: 6px; padding: 12px; }
  </style>
</head>
<body>
  <h1>Named areas and auto-fit</h1>
  <div class="page">
    <div class="nav">nav area</div>
    <div class="side">side</div>
    <div class="main">main — resize the window to watch the cards below reflow.</div>
  </div>
  <div class="cards">
    <div>Card one</div>
    <div>Card two</div>
    <div>Card three</div>
  </div>
</body>
</html>`,
      uses: [
        'Page shells you can redraw by editing a text map',
        'Card galleries that wrap with no media queries',
        'Bounding track sizes with minmax()'
      ],
      tip: 'The `grid-template-areas` map must be a complete rectangle — every row needs the same number of names, or the whole declaration is ignored.',
      quiz: {
        q: 'Which function creates as many columns as fit the container?',
        options: ['repeat(auto-fit, minmax(220px, 1fr))', 'columns(all)', 'fit(220px)', 'auto-columns()'],
        answer: 0,
        explain: 'auto-fit with minmax() lays out as many minimum-220px columns as the width allows.'
      }
    },
    {
      id: 'css-float',
      name: 'float',
      title: 'Float and clear',
      category: 'css-layout',
      bonus: true,
      kind: 'property',
      summary: 'The classic way to wrap text around images.',
      explanation: '**Bonus — additional.** `float` pushes an element to the left or right so text wraps around it — the newspaper look. `clear` makes later elements drop below floated ones. Floats were once used for whole page layouts, but flexbox and grid replaced them for that job. Today float still shines for images and columns of text.',
      syntax: 'img { float: left; margin-right: 12px; }   p { clear: both; }',
      attributes: [
        { name: 'float', values: 'left | right | none', desc: 'which side the element hugs while text wraps.' },
        { name: 'clear', values: 'left | right | both', desc: 'pushes the element below any floated siblings.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Float</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; line-height: 1.6; }
    .thumb {
      float: left;
      width: 90px;
      height: 60px;
      background: linear-gradient(135deg, #4f46e5, #9333ea);
      border-radius: 6px;
      margin: 4px 12px 4px 0;
    }
    .after { clear: both; background-color: #fef3c7; padding: 8px; border-radius: 6px; }
  </style>
</head>
<body>
  <h1>Text wraps a float</h1>
  <div class="thumb" aria-hidden="true"></div>
  <p>The coloured block floats left, and this paragraph wraps neatly around it, just like text around a picture in a newspaper. Floats still work well for this kind of effect.</p>
  <p class="after">clear: both sends this box below the floated block.</p>
</body>
</html>`,
      uses: [
        'Wrapping text around images',
        'Simple two-column effects',
        'Containing floated children with clearfix tricks'
      ],
      tip: 'For page layout prefer flexbox or grid — float was never designed for it. Keep float for the classic image-and-text wrap, where it still behaves beautifully.',
      quiz: {
        q: 'Which value makes text flow around an element on its left?',
        options: ['float: left', 'align: left', 'position: left', 'clear: left'],
        answer: 0,
        explain: 'float: left hugs the left edge and lets the text wrap around the opposite side.'
      }
    },
    {
      id: 'css-overflow',
      name: 'overflow',
      title: 'Overflow',
      category: 'css-layout',
      bonus: true,
      kind: 'property',
      summary: 'Decides what happens when content does not fit.',
      explanation: '**Bonus — additional.** When content is bigger than its box, `overflow` decides its fate: `visible` spills out (the default), `hidden` clips it, `scroll` adds scrollbars, and `auto` adds them only when needed. Pair `overflow: hidden` with `text-overflow: ellipsis` and `white-space: nowrap` for the classic one-line "…" truncation.',
      syntax: 'overflow: auto;   text-overflow: ellipsis;',
      attributes: [
        { name: 'overflow', values: 'visible | hidden | auto | scroll', desc: 'what happens to content outside the box.' },
        { name: 'text-overflow', values: 'ellipsis | clip', desc: 'how overflowing inline text is marked.' },
        { name: 'white-space', values: 'nowrap | normal …', desc: 'whether lines may wrap (nowrap keeps one line).' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Overflow</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; }
    .scroll-box {
      width: 260px;
      height: 90px;
      overflow: auto;
      border: 2px solid #1e3a8a;
      border-radius: 6px;
      padding: 8px;
      background-color: #f8fafc;
    }
    .clip-box {
      width: 260px;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
      background-color: #fef3c7;
      padding: 8px;
      border-radius: 6px;
      margin-top: 14px;
    }
  </style>
</head>
<body>
  <h1>Overflow</h1>
  <div class="scroll-box">
    <p>This box is small, but the text keeps going … so overflow: auto adds a scrollbar you can drag to read the rest of the paragraph.</p>
  </div>
  <div class="clip-box">A very long line of text that gets cut off with an ellipsis …</div>
</body>
</html>`,
      uses: [
        'Scrollable panels and code viewers',
        'Truncating long titles with an ellipsis',
        'Clipping decorations that must not spill out'
      ],
      tip: 'The ellipsis trick needs all three: `overflow: hidden`, `white-space: nowrap` and `text-overflow: ellipsis` — miss one and the line simply wraps or spills.',
      quiz: {
        q: 'Which overflow value adds scrollbars only when needed?',
        options: ['visible', 'hidden', 'auto', 'clip'],
        answer: 2,
        explain: 'auto shows scrollbars only when the content actually overflows; scroll always shows them.'
      }
    },
    {
      id: 'css-z-index',
      name: 'z-index',
      title: 'Stacking order',
      category: 'css-layout',
      bonus: true,
      kind: 'property',
      summary: 'Puts overlapping elements in front or behind.',
      explanation: '**Bonus — additional.** When boxes overlap, `z-index` decides which sits on top: higher numbers come forward (negative numbers go behind). It only works on positioned elements (`position` other than static) or flex/grid children. Without a number, later elements naturally paint over earlier ones — `z-index` makes that order explicit.',
      syntax: 'position: relative; z-index: 10;',
      attributes: [
        { name: 'z-index', values: 'integer | auto', desc: 'stacking level; higher paints in front.' },
        { name: 'position', values: 'non-static required', desc: 'z-index has no effect on statically positioned boxes.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>z-index</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; }
    .stage { position: relative; width: 300px; height: 150px; }
    .blob {
      position: absolute;
      width: 110px;
      height: 110px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      font-weight: bold;
    }
    .back { background-color: #4f46e5; top: 0; left: 0; z-index: 1; }
    .front { background-color: #f59e0b; top: 34px; left: 60px; z-index: 2; }
    .bar {
      position: sticky;
      top: 0;
      z-index: 5;
      background-color: #1e3a8a;
      color: #fff;
      padding: 6px 10px;
    }
  </style>
</head>
<body>
  <h1>Stacking order</h1>
  <div class="stage">
    <div class="blob back">z: 1</div>
    <div class="blob front">z: 2</div>
  </div>
  <p class="bar">z-index: 5 keeps this bar above the boxes.</p>
</body>
</html>`,
      uses: [
        'Layering badges, dropdowns and modals',
        'Keeping sticky headers above content',
        'Sending decorative layers behind real content'
      ],
      tip: 'z-index numbers have no built-in ceiling — but huge gaps (1 vs 100000) usually hide a real stacking problem. Prefer small, meaningful numbers within one component.',
      quiz: {
        q: 'On which elements does z-index have an effect?',
        options: ['Every element', 'Only positioned elements (or flex/grid children)', 'Only images', 'Only flex containers'],
        answer: 1,
        explain: 'Statically positioned boxes ignore z-index — give them position: relative first (or make them flex/grid children).'
      }
    },
    {
      id: 'css-media-queries',
      name: '@media',
      title: 'Responsive media queries',
      category: 'css-layout',
      bonus: true,
      kind: 'atrule',
      summary: 'Applies different CSS at different screen sizes.',
      explanation: '**Bonus — additional.** A **media query** wraps rules in a condition about the device: `@media (max-width: 600px) { … }` applies only on narrow screens. The usual approach is **mobile-first**: write the small-screen styles normally, then add a `min-width` query for tablets and desktops. Other conditions include `prefers-color-scheme` for dark mode and `orientation` for portrait versus landscape.',
      syntax: '@media (min-width: 768px) { .grid { display: grid; } }',
      attributes: [
        { name: 'max-width / min-width', values: 'length', desc: 'matches when the viewport is smaller / larger than the value.' },
        { name: 'prefers-color-scheme', values: 'dark | light', desc: 'follows the system theme setting.' },
        { name: 'orientation', values: 'portrait | landscape', desc: 'which way the screen is turned.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Media queries</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; }
    .box { background-color: #e0e7ff; padding: 14px; border-radius: 8px; }

    /* mobile first: stacked cards */
    .cards { display: flex; flex-direction: column; gap: 10px; }

    /* from 640px up: two columns */
    @media (min-width: 640px) {
      .cards { flex-direction: row; }
      .cards div { flex: 1; }
      .box { background-color: #dcfce7; }
    }

    /* very wide screens get extra breathing room */
    @media (min-width: 1100px) {
      body { margin: 48px; }
    }
  </style>
</head>
<body>
  <h1>Resize the window</h1>
  <div class="box">This box changes colour at 640px.</div>
  <div class="cards">
    <div style="background: #fef3c7; padding: 12px;">Card A</div>
    <div style="background: #fef3c7; padding: 12px;">Card B</div>
  </div>
</body>
</html>`,
      uses: [
        'Turning multi-column layouts into single columns on phones',
        'Adjusting font sizes and spacing per device',
        'Following the system dark-mode preference'
      ],
      tip: 'Keep breakpoints where the **design** breaks — not at exact device widths. If the layout looks cramped at 638px too, move the query up a little.',
      quiz: {
        q: 'Which rule applies only on screens wider than 700px?',
        options: ['@media (max-width: 700px)', '@media (min-width: 700px)', '@media (width: 700px)', '@screen wide'],
        answer: 1,
        explain: 'min-width means "at least this wide"; max-width means "at most this wide".'
      }
    },
    {
      id: 'css-object-fit',
      name: 'object-fit',
      title: 'Fitting images in a box',
      category: 'css-layout',
      bonus: true,
      kind: 'property',
      summary: 'Controls how a picture fills (or escapes) its frame.',
      explanation: '**Bonus — additional.** When an `<img>` is forced into a fixed box, `object-fit` decides what happens: `cover` crops to fill, `contain` fits the whole picture inside with gaps, and `fill` stretches it. `object-position` moves the crop window. Together with `aspect-ratio` and `max-width: 100%`, they keep images tidy at every screen size.',
      syntax: 'img { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }',
      attributes: [
        { name: 'object-fit', values: 'fill | contain | cover | none | scale-down', desc: 'how the image is resized inside its box.' },
        { name: 'object-position', values: 'position keywords', desc: 'which part of the image stays in view.' },
        { name: 'aspect-ratio', values: 'width / height', desc: 'the ideal proportion of the box.' },
        { name: 'max-width', values: '100%', desc: 'stops images from ever exceeding their container.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>object-fit</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; }
    .frame {
      width: 220px;
      height: 110px;
      border: 2px solid #1e3a8a;
      border-radius: 6px;
      overflow: hidden;
      margin-bottom: 12px;
    }
    .frame img { width: 100%; height: 100%; display: block; }
    .cover img { object-fit: cover; }
    .contain img { object-fit: contain; background-color: #f1f5f9; }
    .wide { width: 100%; max-width: 320px; aspect-ratio: 16 / 9; border: 2px solid #94a3b8; }
  </style>
</head>
<body>
  <h1>object-fit</h1>
  <div class="frame cover">
    <img src="assets/everest.svg" alt="Everest cropped to fill the frame">
  </div>
  <p style="margin-top: 0;">cover — fills the box, cropping the edges.</p>
  <div class="frame contain">
    <img src="assets/pokhara.svg" alt="Boat scene fitted inside the frame">
  </div>
  <p style="margin-top: 0;">contain — the whole picture fits, with background showing.</p>
  <img class="wide" src="assets/everest.svg" alt="Everest at a 16 to 9 aspect ratio">
</body>
</html>`,
      uses: [
        'Thumbnail grids with uniform sizes',
        'Hero banners that crop to the container',
        'Keeping images from overflowing small screens'
      ],
      tip: 'Almost every image wants `max-width: 100%` somewhere in your stylesheet — it is the one-line guard that prevents horizontal scrolling on phones.',
      quiz: {
        q: 'Which value crops the image to fill the box completely?',
        options: ['contain', 'cover', 'fill', 'none'],
        answer: 1,
        explain: 'cover fills the box and crops the overflow; contain fits the entire image inside instead.'
      }
    }
  );
})(typeof globalThis !== 'undefined' ? globalThis : this);
