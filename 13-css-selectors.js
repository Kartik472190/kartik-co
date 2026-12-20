/* Tag data — Category 13: CSS Selectors & Cascade
   Choosing exactly which elements to style, and how CSS decides which
   rule wins when several apply. */
(function (root) {
  'use strict';
  const DATA = root.HTML_TAGS_DATA || (root.HTML_TAGS_DATA = { categories: [], tags: [] });

  DATA.categories.push({
    id: 'css-selectors',
    name: 'CSS Selectors & Cascade',
    icon: '<svg class="cat-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="3"/></svg>',
    description: 'Aim precisely: combinators, pseudo-classes, custom properties and the cascade.'
  });

  DATA.tags.push(
    {
      id: 'css-combinators',
      name: 'combinator',
      title: 'Combinators',
      category: 'css-selectors',
      bonus: true,
      kind: 'selector',
      summary: 'Joins two selectors to aim by relationship.',
      explanation: '**Bonus — additional.** A **combinator** sits between two selectors and says how they must relate. A space means *descendant* (anywhere inside), `>` means *direct child*, `+` means *immediately next sibling*, and `~` means *any later sibling*. Combinators let one rule reach deep into a structure without adding classes everywhere.',
      syntax: 'nav a { }   li > span { }   h2 + p { }   h2 ~ p { }',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Combinators</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; }

    /* descendant: every a inside a nav */
    nav a { color: #1d4ed8; text-decoration: none; }

    /* direct child: only top-level li items */
    ul > li { font-weight: bold; }

    /* adjacent sibling: the p right after h2 */
    h2 + p { color: #16a34a; }

    /* general sibling: every p after h2 */
    h2 ~ p { font-size: 15px; }

    nav { background-color: #e0e7ff; padding: 10px; border-radius: 6px; }
    ul { list-style-position: inside; }
  </style>
</head>
<body>
  <nav><a href="#one">Home</a> · <a href="#two">About</a></nav>
  <h2>Section title</h2>
  <p>This paragraph is immediately after the heading — green.</p>
  <p>This later sibling paragraph is also styled by h2 ~ p.</p>
  <ul>
    <li>Top-level item (child combinator)
      <span>span inside a nested li — not a direct child of ul</span>
    </li>
  </ul>
</body>
</html>`,
      uses: [
        'Styling links only inside the navigation',
        'Targeting the first paragraph after a heading',
        'Building layouts without extra wrapper divs'
      ],
      tip: 'A space (descendant) is the most permissive; `>` (direct child) is stricter. Reach for the strictest combinator that still hits what you need.',
      quiz: {
        q: 'What does the > combinator require?',
        options: ['Any descendant', 'A direct child', 'The next sibling', 'Any sibling'],
        answer: 1,
        explain: 'A > B matches only elements whose B is a direct child of A — deeper nesting is ignored.'
      }
    },
    {
      id: 'css-attribute-selector',
      name: '[attr]',
      title: 'Attribute selectors',
      category: 'css-selectors',
      bonus: true,
      kind: 'selector',
      summary: 'Selects elements by the attributes they carry.',
      explanation: '**Bonus — additional.** Square brackets select by attribute: `[type="text"]` matches inputs with that exact value, while `[data-color]` matches any element that simply **has** the attribute. Operators extend this — `^=` (starts with), `$=` (ends with), `*=` (contains) — which is perfect for styling external links, required fields or custom data.',
      syntax: '[type="text"] { }   a[href^="https"] { }   [data-color] { }',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Attribute selectors</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; }

    /* exact value */
    input[type="text"] { border: 2px solid #1e3a8a; border-radius: 4px; padding: 6px; }

    /* starts with https: */
    a[href^="https"] { color: #16a34a; }

    /* has the disabled attribute at all */
    button[disabled] { opacity: 0.5; cursor: not-allowed; }

    /* any element carrying data-color */
    [data-color] { border-left: 4px solid currentColor; padding-left: 8px; }

    /* [attr] selects elements with an attribute */
    label { display: block; margin-top: 8px; }
  </style>
</head>
<body>
  <h1>Attribute selectors</h1>
  <label>Name <input type="text" placeholder="text input, framed"></label>
  <p><a href="https://example.com">A secure external link</a> is green.</p>
  <button disabled>Disabled buttons fade</button>
  <p data-color="#4f46e5">This paragraph carries data-color.</p>
</body>
</html>`,
      uses: [
        'Styling external links differently from internal ones',
        'Highlighting required or disabled form fields',
        'Targeting elements with a data-* attribute'
      ],
      tip: 'Wrap the value in quotes — `[type="text"]` — so values with spaces or special characters always work.',
      quiz: {
        q: 'Which selector matches elements whose href starts with "https"?',
        options: ['a[href^="https"]', 'a[href="https*"]', 'a{href=https}', 'a(href~="https")'],
        answer: 0,
        explain: '^= means "starts with"; $= would mean ends with and *= means contains.'
      }
    },
    {
      id: 'css-pseudo-class',
      name: ':hover',
      title: 'Pseudo-classes',
      category: 'css-selectors',
      bonus: true,
      kind: 'selector',
      summary: 'Styles an element by its state — hover, focus, position and more.',
      explanation: '**Bonus — additional.** A **pseudo-class** is a selector with a colon that matches a *state* rather than a fixed element. `:hover` fires when the pointer is over it, `:focus` when the keyboard is inside, `:nth-child(2n)` picks alternating children, and `:not(.special)` excludes a class. States let one element look different without any JavaScript.',
      syntax: 'a:hover { }   button:focus { }   li:nth-child(odd) { }   p:not(.note) { }',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Pseudo-classes</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; }
    .btn {
      display: inline-block;
      padding: 8px 16px;
      border: 2px solid #1e3a8a;
      border-radius: 6px;
      background-color: #e0e7ff;
      cursor: pointer;
    }
    /* hover and focus states */
    .btn:hover { background-color: #1e3a8a; color: #ffffff; }
    .btn:focus { outline: 3px solid #f59e0b; }
    li { padding: 4px 0; }
    li:nth-child(odd) { background-color: #fef3c7; }
    p:not(.keep) { color: #64748b; }
    .keep { color: #16a34a; font-weight: bold; }
  </style>
</head>
<body>
  <h1>Pseudo-classes</h1>
  <button class="btn">Hover or focus me</button>
  <ul>
    <li>Odd rows are shaded with :nth-child(odd)</li>
    <li>Even rows stay plain</li>
    <li>Odd again</li>
  </ul>
  <p class="keep">This paragraph keeps its colour — :not(.keep) skips it.</p>
  <p>Every other paragraph is muted.</p>
</body>
</html>`,
      uses: [
        'Button and link hover effects',
        'Visible keyboard focus rings for accessibility',
        'Striping table rows or list items'
      ],
      tip: 'Never remove the `:focus` style without a replacement — keyboard users need to see where they are. `:focus-visible` shows the ring only for keyboard navigation.',
      quiz: {
        q: 'Which pseudo-class matches every odd-numbered child?',
        options: ['nth-child(odd)', 'nth(2n)', 'odd-child', 'nth-of-type(even)'],
        answer: 0,
        explain: 'nth-child(odd) picks the 1st, 3rd, 5th … children; nth-child(2n) does the same.'
      }
    },
    {
      id: 'css-pseudo-element',
      name: '::before',
      title: 'Pseudo-elements',
      category: 'css-selectors',
      bonus: true,
      kind: 'selector',
      summary: 'Creates an extra box inside an element, fed by content.',
      explanation: '**Bonus — additional.** A **pseudo-element** (two colons) invents a piece of the page that is not in the HTML: `::before` and `::after` wrap a generated fragment around the element\'s content. The `content` property is required — it supplies the text (or `""` for an empty hook you style into a shape). They are perfect for badges, arrows and decorative quotes.',
      syntax: '.tag::before { content: "★ "; }   .tag::after { content: ""; }',
      attributes: [
        { name: 'content', values: 'text | "" | attr()', desc: 'what the generated box contains — required.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Pseudo-elements</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; }
    .badge { position: relative; padding: 6px 12px; background-color: #e0e7ff; display: inline-block; }
    /* a star is generated before the text */
    .badge::before { content: "★ "; color: #f59e0b; }
    /* a decorative bar is generated after */
    .quote { border-left: 4px solid #4f46e5; padding-left: 12px; }
    .quote::after { content: " — generated by CSS"; color: #94a3b8; font-size: 13px; }
    .card::before { content: ""; display: block; height: 6px; background: linear-gradient(90deg, #4f46e5, #9333ea); }
    .card { border: 1px solid #cbd5e1; border-radius: 6px; padding: 10px; max-width: 320px; }
  </style>
</head>
<body>
  <h1>Pseudo-elements</h1>
  <span class="badge">Featured</span>
  <p class="quote">The extra words after this line were never typed in the HTML.</p>
  <div class="card">This card got its coloured top bar from ::before with an empty content.</div>
</body>
</html>`,
      uses: [
        'Adding decorative stars, quotes or counters',
        'Drawing shapes and gradients without extra markup',
        'Inserting icons that must not be selectable text'
      ],
      tip: 'Pseudo-elements are decorative only — screen readers mostly ignore them. Put any meaning that matters in the real HTML.',
      quiz: {
        q: 'Which property is required inside a ::before rule?',
        options: ['display', 'content', 'position', 'color'],
        answer: 1,
        explain: 'Without content (even content: "") the pseudo-element is not generated at all.'
      }
    },
    {
      id: 'css-specificity',
      name: 'specificity',
      title: 'Cascade and specificity',
      category: 'css-selectors',
      bonus: true,
      kind: 'concept',
      summary: 'Which rule wins when several selectors match the same element.',
      explanation: '**Bonus — additional.** When two rules conflict, CSS follows the **cascade**. The winner is decided by **specificity**, counted like a score: id selectors count 1-0-0, class/attribute/pseudo-class selectors 0-1-0, and tag/pseudo-element selectors 0-0-1. The higher score wins; ties go to the rule that comes **later** in the stylesheet. `!important` beats normal declarations — use it rarely, because it is hard to override later.',
      syntax: '#main { } beats .card { } beats p { }   — later wins ties',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Specificity</title>
  <style>
    /* tag selector — score 0-0-1 */
    p { color: #64748b; }

    /* class selector — score 0-1-0, beats the tag rule */
    .intro { color: #16a34a; }

    /* id selector — score 1-0-0, beats everything above */
    #special { color: #1e3a8a; font-weight: bold; }

    /* both match: equal score, so the later rule wins */
    .intro { text-decoration: underline; }
    .intro { text-decoration: none; }
  </style>
</head>
<body>
  <h1>Specificity decides</h1>
  <p>Plain paragraph — the tag rule shows grey.</p>
  <p class="intro">Class rule wins over the tag rule (green, not underlined).</p>
  <p class="intro" id="special">The id rule wins over both — deep blue.</p>
</body>
</html>`,
      uses: [
        'Debugging why a colour or size does not change',
        'Writing overrides that stay small and predictable',
        'Deciding between a class and an id for a rule'
      ],
      tip: 'If you constantly need `!important` to win, the real fix is usually a better selector — and remember ids should be reserved for one-off elements, not styles.',
      quiz: {
        q: 'Which selector has the highest specificity?',
        options: ['p.intro', '#special', '.card .title', 'h1'],
        answer: 1,
        explain: 'An id scores 1-0-0 and beats any number of classes or tags.'
      }
    },
    {
      id: 'css-variables',
      name: 'var()',
      title: 'Custom properties (variables)',
      category: 'css-selectors',
      bonus: true,
      kind: 'property',
      summary: 'Defines a value once and reuses it everywhere.',
      explanation: '**Bonus — additional.** CSS **custom properties** store a value under a `--name` and read it back with `var()`. They are declared like normal properties on a selector — usually `:root` so the whole page can see them — and every `var(--name)` is replaced by the stored value. Change the definition once and every use updates, which is how themes and colour palettes are built.',
      syntax: ':root { --brand: #1e3a8a; }   h1 { color: var(--brand); }',
      attributes: [
        { name: '--name', values: 'any value', desc: 'the variable definition; names must start with two dashes.' },
        { name: 'var()', values: 'var(--name, fallback)', desc: 'reads the variable, with an optional fallback.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Custom properties</title>
  <style>
    :root {
      --brand: #1e3a8a;
      --brand-soft: #e0e7ff;
      --radius: 8px;
    }
    body { font-family: Arial, sans-serif; margin: 24px; }
    h1 { color: var(--brand); }
    .card {
      background-color: var(--brand-soft);
      border-radius: var(--radius);
      padding: 12px;
      max-width: 340px;
      /* var() reads a custom property stored on :root */
    }
    .fallback { color: var(--missing, #16a34a); }
  </style>
</head>
<body>
  <h1>One definition, many uses</h1>
  <div class="card">This card reuses --brand-soft and --radius from :root.</div>
  <p class="fallback">var(--missing, …) falls back to green when the name is undefined.</p>
</body>
</html>`,
      uses: [
        'Sharing a colour palette across a whole site',
        'Building light/dark themes by redefining variables',
        'Keeping spacing and radius values consistent'
      ],
      tip: 'Define variables on `:root` for page-wide use, or on a component (`.theme-dark`) to restyle just that subtree — every `var()` below it picks up the new value.',
      quiz: {
        q: 'Where do custom property names always begin?',
        options: ['With one underscore', 'With two dashes --', 'With a hash #', 'With @'],
        answer: 1,
        explain: 'Names like --brand start with two dashes; var(--brand) then reads the value.'
      }
    },
    {
      id: 'css-inheritance',
      name: 'inherit',
      title: 'Inheritance',
      category: 'css-selectors',
      bonus: true,
      kind: 'concept',
      summary: 'Text properties flow down the tree unless overridden.',
      explanation: '**Bonus — additional.** Many properties **inherit** from parent to child: `color`, `font-family`, `line-height` and `visibility` pass down automatically, which is why setting a font on `body` styles the whole page. Layout properties like `width`, `border` and `margin` do **not** inherit. The `inherit` keyword forces a property to take its parent\'s value; `initial` resets it to the default.',
      syntax: 'child { color: inherit; }   box { width: initial; }',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Inheritance</title>
  <style>
    body {
      font-family: Georgia, serif;
      color: #334155;
      /* colour and font flow down to every child */
    }
    .special { color: #16a34a; }
    .force { color: inherit; }
    .reset { color: initial; }
    .box {
      width: 280px;
      /* width and border never inherit — this only affects .box itself */
      border: 2px solid #1e3a8a;
      padding: 8px;
      background-color: #f8fafc;
    }
  </style>
</head>
<body>
  <h1>Inheritance in action</h1>
  <p>This paragraph inherits body colour and font automatically.</p>
  <p class="special">This one overrides with its own colour.</p>
  <p class="force">color: inherit pulls the value back from the parent.</p>
  <p class="reset">color: initial returns to the browser default (black).</p>
  <div class="box">Width and border stay on this box — they are not inherited.</div>
</body>
</html>`,
      uses: [
        'Styling an entire site from one rule on body',
        'Resetting a child that inherited the wrong look',
        'Understanding why some properties "do nothing" on children'
      ],
      tip: 'Text properties inherit, box properties do not. That is why `font-size` on `body` changes everything, but `width` on `body` does not size every div.',
      quiz: {
        q: 'Which property normally inherits from parent to child?',
        options: ['margin', 'color', 'border', 'padding'],
        answer: 1,
        explain: 'Colour and font properties inherit; margin, border and padding apply box by box.'
      }
    }
  );
})(typeof globalThis !== 'undefined' ? globalThis : this);
