/* Tag data — Category 11: Advanced HTML
   Additional topics that go beyond the core lessons: metadata, embedded
   content, richer text semantics and modern HTML features. */
(function (root) {
  'use strict';
  const DATA = root.HTML_TAGS_DATA || (root.HTML_TAGS_DATA = { categories: [], tags: [] });

  DATA.categories.push({
    id: 'advanced-html',
    name: 'Advanced HTML',
    icon: '<svg class="cat-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5 13.8 9l5.7 1.8-5.7 1.8L12 18.5l-1.8-5.9L4.5 10.8 10.2 9 12 3.5Z"/><path d="M19 3.5v3M17.5 5h3"/></svg>',
    description: 'Beyond the core lessons: metadata, embedded content, richer text and modern HTML features.'
  });

  DATA.tags.push(
    {
      id: 'meta',
      name: '<meta>',
      title: 'Meta tags',
      category: 'advanced-html',
      bonus: true,
      kind: 'empty',
      summary: 'Describes the page for browsers and search engines.',
      explanation: '**Bonus — additional.** `<meta>` tags live inside `<head>` and never appear on the page itself. The `charset` meta sets the character encoding, `viewport` makes the page behave well on phones, and `description` is the short text search engines often show under the title. Social sites read `og:` (Open Graph) metas to build link previews.',
      syntax: '<meta name="description" content="A short summary of the page">',
      attributes: [
        { name: 'charset', values: 'UTF-8 …', desc: 'character encoding of the page.' },
        { name: 'name', values: 'viewport | description | author …', desc: 'which kind of information this meta holds.' },
        { name: 'content', values: 'text', desc: 'the value of the meta.' },
        { name: 'property', values: 'og:title | og:image …', desc: 'Open Graph data used when the link is shared.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="A short summary that search engines can show.">
  <title>Meta tags</title>
</head>
<body>
  <h1>Meta tags are invisible</h1>
  <p>They live in the head — they describe the page instead of showing content.</p>
</body>
</html>`,
      uses: [
        'Setting the character encoding and the mobile viewport',
        'Writing the description that appears in search results',
        'Adding Open Graph data for social media link previews'
      ],
      tip: 'Every page needs `<meta charset="UTF-8">` first in the head, and a `<meta name="viewport" content="width=device-width, initial-scale=1.0">` so it scales correctly on phones.',
      quiz: {
        q: 'Where do <meta> tags go?',
        options: ['Inside the body', 'Inside the head', 'After </html>', 'Inside a paragraph'],
        answer: 1,
        explain: 'Meta tags describe the page, so they sit in the head — they are not shown on the page itself.'
      }
    },
    {
      id: 'link',
      name: '<link>',
      title: 'External files and icons',
      category: 'advanced-html',
      bonus: true,
      kind: 'empty',
      summary: 'Connects the page to an external stylesheet, icon or other resource.',
      explanation: '**Bonus — additional.** `<link>` also lives in `<head>` and connects the page to a file outside it. The most common use is loading a CSS file with `rel="stylesheet"`. The `icon` relation sets the little picture in the browser tab. Unlike `<a>`, the `<link>` tag does not show any clickable text — it is a silent connection.',
      syntax: '<link rel="stylesheet" href="style.css">',
      attributes: [
        { name: 'rel', values: 'stylesheet | icon | canonical | preload …', desc: 'the relationship between the page and the file.' },
        { name: 'href', values: 'path or URL', desc: 'where the file is located.' },
        { name: 'type', values: 'MIME type, e.g. text/css', desc: 'the kind of file being linked (optional).' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>External stylesheet</title>
  <link rel="stylesheet" href="style.css">
  <link rel="icon" href="data:,">
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; }
    h1 { color: #1e3a8a; }
  </style>
</head>
<body>
  <h1>Styles can come from two places</h1>
  <p>The link tag loads an outside file; the style block above also applies.</p>
</body>
</html>`,
      uses: [
        'Loading a shared `.css` file on every page of a site',
        'Setting the favicon shown in the browser tab',
        'Preloading fonts or scripts the page needs early'
      ],
      tip: 'One stylesheet file linked from many pages keeps a whole website looking consistent — change the file once and every page updates.',
      quiz: {
        q: 'Which relation value loads a CSS file?',
        options: ['rel="css"', 'rel="stylesheet"', 'rel="style"', 'rel="design"'],
        answer: 1,
        explain: 'rel="stylesheet" tells the browser the linked file is a CSS stylesheet.'
      }
    },
    {
      id: 'noscript',
      name: '<noscript>',
      title: 'Fallback without JavaScript',
      category: 'advanced-html',
      bonus: true,
      kind: 'paired',
      summary: 'Shows content only when JavaScript is switched off.',
      explanation: '**Bonus — additional.** `<noscript>` holds content that appears **only when JavaScript is disabled**. If scripts run, the browser hides it completely. Use it to explain why a button does nothing, or to offer a simple message or link instead of the interactive version.',
      syntax: '<noscript> Message shown without JavaScript </noscript>',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>noscript</title>
</head>
<body>
  <h1 id="greeting">Hello!</h1>
  <noscript>
    <p>JavaScript is switched off, so the button below will not work.</p>
  </noscript>
  <button onclick="document.getElementById('greeting').textContent = 'Hello from JavaScript!'">
    Click me
  </button>
</body>
</html>`,
      uses: [
        'Warning visitors that a page needs JavaScript to work fully',
        'Offering a plain link when the fancy version cannot run',
        'Keeping a basic message visible for very old browsers'
      ],
      tip: 'Never hide important information inside a script-only view — put the essential content in normal HTML and use `<noscript>` only as a fallback.',
      quiz: {
        q: 'When is the content of <noscript> shown?',
        options: ['Always', 'Only when JavaScript is off', 'Only on phones', 'After the page loads'],
        answer: 1,
        explain: 'noscript is the fallback shown when the browser runs with JavaScript disabled.'
      }
    },
    {
      id: 'figure',
      name: '<figure>',
      title: 'Figure with a caption',
      category: 'advanced-html',
      bonus: true,
      kind: 'paired',
      summary: 'Pairs an image or diagram with its caption.',
      explanation: '**Bonus — additional.** `<figure>` wraps a picture, diagram, code sample or quote **together with** its caption, `<figcaption>`. The pair travels as one unit: the caption belongs to the figure, not to the paragraph before or after it. Screen readers and print layouts can treat the two as a single item.',
      syntax: '<figure> ... <figcaption>Caption</figcaption> </figure>',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Figure</title>
  <style>
    figure { margin: 16px 0; border: 1px solid #cbd5e1; padding: 8px; max-width: 260px; }
    figcaption { font-size: 14px; color: #475569; text-align: center; }
    img { width: 100%; display: block; }
  </style>
</head>
<body>
  <figure>
    <img src="assets/everest.svg" alt="Stylised picture of Mount Everest">
    <figcaption>Mount Everest — a picture with its caption.</figcaption>
  </figure>
</body>
</html>`,
      uses: [
        'Images with a caption underneath',
        'Diagrams, charts and code samples with an explanation',
        'Quotes with their source line'
      ],
      tip: 'There is exactly one `<figcaption>` per `<figure>` — put it first or last inside the figure, not in the middle of unrelated content.',
      quiz: {
        q: 'Which element holds the caption of a <figure>?',
        options: ['<caption>', '<figcaption>', '<label>', '<desc>'],
        answer: 1,
        explain: 'figcaption is the figure caption; <caption> belongs to tables.'
      }
    },
    {
      id: 'details',
      name: '<details>',
      title: 'Expandable content',
      category: 'advanced-html',
      bonus: true,
      kind: 'paired',
      summary: 'A box the reader can open and close without any JavaScript.',
      explanation: '**Bonus — additional.** `<details>` creates a fold the visitor clicks to open. The visible summary line goes inside `<summary>`; everything after it is revealed when the box is open. The first `<details>` can carry the `open` attribute so it starts expanded. It works with zero JavaScript — the browser handles the toggling.',
      syntax: '<details> <summary>Title</summary> Hidden content </details>',
      attributes: [
        { name: 'open', values: 'open', desc: 'starts the box in the open state.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>details</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 24px; }
    details { border: 1px solid #cbd5e1; border-radius: 8px; padding: 8px 12px; max-width: 420px; }
    summary { cursor: pointer; font-weight: bold; }
  </style>
</head>
<body>
  <h1>Frequently asked questions</h1>
  <details open>
    <summary>What is HTML?</summary>
    <p>HTML is the language that structures a web page.</p>
  </details>
  <details>
    <summary>Do I need JavaScript for this?</summary>
    <p>No — the browser opens and closes the box by itself.</p>
  </details>
</body>
</html>`,
      uses: [
        'FAQ sections the reader can flip through',
        'Hiding long explanations until they are needed',
        'Progressive disclosure without any scripting'
      ],
      tip: 'Use `<summary>` as the first child of `<details>` — it becomes the clickable label. Anything after it is the hidden part.',
      quiz: {
        q: 'Which element provides the clickable line of a <details> box?',
        options: ['<summary>', '<title>', '<label>', '<header>'],
        answer: 0,
        explain: 'summary becomes the visible, clickable heading of the details box.'
      }
    },
    {
      id: 'iframe',
      name: '<iframe>',
      title: 'Embedded frame',
      category: 'advanced-html',
      bonus: true,
      kind: 'empty',
      summary: 'Embeds another HTML page inside the current one.',
      explanation: '**Bonus — additional.** `<iframe>` draws a small window that shows another document right inside your page. The `src` attribute names the address; `srcdoc` writes a whole mini page directly in the attribute. Because the frame is **sandboxed** by default, scripts inside it cannot touch the parent page.',
      syntax: '<iframe src="https://example.com" title="Description"></iframe>',
      attributes: [
        { name: 'src', values: 'URL of the page to embed', desc: 'the address shown inside the frame.' },
        { name: 'srcdoc', values: 'a complete HTML document', desc: 'embeds the HTML written in the attribute itself.' },
        { name: 'title', values: 'text', desc: 'describes the frame for screen readers (important for accessibility).' },
        { name: 'width', values: 'pixels', desc: 'width of the frame.' },
        { name: 'height', values: 'pixels', desc: 'height of the frame.' }
      ],
      example: `<h2>A page inside a page</h2>

<iframe srcdoc="&lt;h2&gt;Hello inside the frame!&lt;/h2&gt;&lt;p&gt;This mini page is written with the srcdoc attribute.&lt;/p&gt;"
        title="Mini page" width="330" height="130"
        style="border: 2px solid #1e3a8a; border-radius: 6px;"></iframe>

<p>The frame is sandboxed: scripts inside it stay separate from this page.</p>`,
      uses: [
        'Embedding a map, video or payment form from another site',
        'Showing a live preview next to its source',
        'Sandboxing untrusted or third-party content'
      ],
      tip: 'Always give an iframe a `title` so screen-reader users know what the frame contains, and set `sandbox` when the content is not fully trusted.',
      quiz: {
        q: 'Which attribute embeds HTML written directly inside the iframe tag?',
        options: ['src', 'srcdoc', 'href', 'data'],
        answer: 1,
        explain: 'srcdoc holds a whole HTML document as its value; src points at an outside URL.'
      }
    },
    {
      id: 'picture',
      name: '<picture>',
      title: 'Responsive images',
      category: 'advanced-html',
      bonus: true,
      kind: 'paired',
      summary: 'Offers the browser several images and lets it pick the best one.',
      explanation: '**Bonus — additional.** `<picture>` wraps one or more `<source>` elements plus a normal `<img>` fallback. Each source can carry a `media` condition (screen width) or a `srcset` of resolutions; the browser chooses the first source that matches. The `<img>` inside is what shows if no source matches, so it should always be there.',
      syntax: '<picture> <source srcset="wide.jpg" media="(min-width: 600px)"> <img src="small.jpg" alt="…"> </picture>',
      attributes: [],
      example: `<h3>One picture, two sizes</h3>

<picture>
  <source srcset="assets/pokhara.svg" media="(min-width: 600px)">
  <img src="assets/everest.svg" alt="Landscape shown at different screen widths" width="240" height="156">
</picture>

<p>Wider screens get the first source; smaller screens keep the img fallback.</p>`,
      uses: [
        'Serving a different image to phones and desktops',
        'Offering modern formats (WebP) with an older fallback',
        'Shipping higher-resolution art only on dense screens'
      ],
      tip: 'The `<img>` inside `<picture>` is the fallback — it also supplies the `alt` text, so it must always be present.',
      quiz: {
        q: 'Which element is the fallback inside a <picture>?',
        options: ['<source>', '<img>', '<figure>', '<embed>'],
        answer: 1,
        explain: 'img is the default the browser shows when no source matches; it also carries the alt text.'
      }
    },
    {
      id: 'dialog',
      name: '<dialog>',
      title: 'Dialog box',
      category: 'advanced-html',
      bonus: true,
      kind: 'paired',
      summary: 'A pop-up box built into HTML, with showModal() to open it.',
      explanation: '**Bonus — additional.** `<dialog>` is a native pop-up. Call `showModal()` on it to open it above the page (the rest dims automatically), and `close()` to dismiss it. It supports the `open` attribute for an always-visible box, and the browser handles Escape-to-close for you.',
      syntax: '<dialog> Content </dialog>  →  element.showModal() / element.close()',
      attributes: [
        { name: 'open', values: 'open', desc: 'shows the dialog without calling showModal().' }
      ],
      example: `<button id="openBtn">Open the dialog</button>

<dialog id="tips" style="border: 2px solid #1e3a8a; border-radius: 8px; padding: 16px; max-width: 320px;">
  <h2>Good to know</h2>
  <p>The dialog element sits above the page until you close it.</p>
  <button id="closeBtn">Close</button>
</dialog>

<script>
  const box = document.getElementById('tips');
  document.getElementById('openBtn').addEventListener('click', function () { box.showModal(); });
  document.getElementById('closeBtn').addEventListener('click', function () { box.close(); });
</script>`,
      uses: [
        'Confirmation boxes and simple forms',
        'Cookie notices and small alerts',
        'Modals without pulling in a large library'
      ],
      tip: 'Use `showModal()` rather than the `open` attribute when you want the box to feel modal: it traps focus and dims the page behind it.',
      quiz: {
        q: 'Which method opens a <dialog> as a modal?',
        options: ['open()', 'showModal()', 'display()', 'pop()'],
        answer: 1,
        explain: 'showModal() opens the dialog above the dimmed page; close() dismisses it.'
      }
    },
    {
      id: 'del-ins',
      name: '<del> / <ins>',
      title: 'Deleted and inserted text',
      category: 'advanced-html',
      bonus: true,
      kind: 'paired',
      summary: 'Marks text that was removed or added to the document.',
      explanation: '**Bonus — additional.** `<del>` draws a line through text that is no longer valid, and `<ins>` marks text that was added — both are **semantic**: they tell the browser and the reader that the document changed, not merely that the style should look different. Each can carry `datetime` (when the edit happened) and `cite` (a reason or source).',
      syntax: '<del>old text</del> <ins>new text</ins>',
      attributes: [
        { name: 'datetime', values: 'date and time', desc: 'when the edit was made.' },
        { name: 'cite', values: 'URL or reason', desc: 'why the edit was made.' }
      ],
      example: `<p>Price: <del>Rs. 500</del> <ins>Rs. 399</ins> — today only!</p>
<p>The meeting moved from <del>Tuesday</del> <ins>Wednesday</ins>.</p>
<p style="color: #64748b; font-size: 14px;">
  The browser draws del with a line through and ins underlined.
</p>`,
      uses: [
        'Showing a discounted price beside the original',
        'Documenting edits in a shared document',
        'Marking corrections in legal or news text'
      ],
      tip: 'Do not use `<del>` just to get a line through — that is `text-decoration: line-through`. Use `<del>` only when the text really was removed from the document.',
      quiz: {
        q: 'Which element marks text that has been added?',
        options: ['<del>', '<ins>', '<old>', '<new>'],
        answer: 1,
        explain: 'ins (inserted) marks added text; del (deleted) marks removed text.'
      }
    },
    {
      id: 'entities',
      name: '&amp;',
      title: 'HTML entities',
      category: 'advanced-html',
      bonus: true,
      kind: 'special',
      summary: 'Writes reserved characters and symbols safely.',
      explanation: '**Bonus — additional.** Some characters have a special meaning in HTML, so you cannot type them directly. An **entity** starts with `&` and ends with `;` — for example `&lt;` for a less-than sign, `&amp;` for an ampersand, `&copy;` for the copyright symbol. Numeric forms such as `&#97;` can produce any character at all.',
      syntax: '&amp;lt;  &amp;gt;  &amp;amp;  &amp;copy;  &amp;nbsp;',
      attributes: [],
      example: `<p>Tom &amp; Jerry — the classic cartoon.</p>
<p>To show a tag, write it with entities: &lt;h1&gt;Hello&lt;/h1&gt;</p>
<p>Copyright &copy; 2026 · Registered &reg; · Degrees &deg; · Plus &plusmn;</p>
<p>Two words joined by a non-breaking space:&nbsp;together.</p>`,
      uses: [
        'Displaying <, > and & that are part of the text',
        'Adding symbols such as ©, ®, €, ± without images',
        'Writing HTML examples inside an HTML page'
      ],
      tip: 'In most text you only need three: `&lt;`, `&gt;` and `&amp;`. Everything else can be typed directly in UTF-8 documents — but entities remain the safe, portable way.',
      quiz: {
        q: 'Which entity writes an ampersand (&)?',
        options: ['&amp', '&amp;', '&and;', '&at;'],
        answer: 1,
        explain: '&amp; is the entity for the ampersand character itself.'
      }
    },
    {
      id: 'pre-code',
      name: '<pre> / <code>',
      title: 'Preformatted code text',
      category: 'advanced-html',
      bonus: true,
      kind: 'paired',
      summary: 'Keeps spacing exactly as written — ideal for code.',
      explanation: '**Bonus — additional.** Normal HTML collapses runs of spaces and line breaks. `<pre>` (preformatted) keeps every space, tab and newline exactly as written, and `<code>` marks text as computer code. Together they are the standard way to show a code sample. Remember that `<` and `&` inside must still be written as entities.',
      syntax: '<pre><code> code stays exactly as written </code></pre>',
      attributes: [],
      example: `<h3>A code sample</h3>

<pre><code>&lt;h1&gt;Hello&lt;/h1&gt;
&lt;p&gt;A simple page.&lt;/p&gt;</code></pre>

<p>The line breaks and indentation above are kept exactly as typed.</p>`,
      uses: [
        'Showing code samples and terminal output',
        'Preserving ASCII art or exact spacing',
        'Grouping code semantically for screen readers'
      ],
      tip: 'Inside `<pre>` you must escape `<` as `&lt;` and `&` as `&amp;`, exactly like anywhere else in HTML — the browser still parses markup there.',
      quiz: {
        q: 'Which pair keeps whitespace and line breaks exactly as written?',
        options: ['<p> and <br>', '<pre> and <code>', '<span> and <b>', '<div> and <hr>'],
        answer: 1,
        explain: 'pre preserves whitespace; code marks the text as computer code.'
      }
    },
    {
      id: 'blockquote',
      name: '<blockquote>',
      title: 'Long quotations',
      category: 'advanced-html',
      bonus: true,
      kind: 'paired',
      summary: 'Marks a long quotation from another source.',
      explanation: '**Bonus — additional.** `<blockquote>` marks a **long** quotation, usually indented by the browser. Its `cite` attribute holds the address of the source. For a short quotation inside a sentence use `<q>` (the browser adds quotation marks), and `<cite>` names the work being referenced — a book, song or article.',
      syntax: '<blockquote cite="source URL"> Quoted text </blockquote>',
      attributes: [
        { name: 'cite', values: 'URL', desc: 'where the quotation comes from.' }
      ],
      example: `<blockquote cite="https://example.com/article">
  <p>The best way to learn HTML is to build small pages and break them on purpose.</p>
</blockquote>

<p>She said <q>structure comes before styling</q>, and the article
<cite>"Writing for the Web"</cite> agrees.</p>`,
      uses: [
        'Long quotes from articles, books or interviews',
        'Pull-quotes that stand out from the body text',
        'Citing the source with the cite attribute'
      ],
      tip: 'Use `<blockquote>` for block-level quotes and `<q>` for a short quote inside a paragraph — browsers style and announce them appropriately.',
      quiz: {
        q: 'Which element is meant for a short quotation inside a sentence?',
        options: ['<blockquote>', '<q>', '<pre>', '<quote>'],
        answer: 1,
        explain: 'q is the inline quotation element; blockquote is for long, block-level quotes.'
      }
    },
    {
      id: 'abbr',
      name: '<abbr>',
      title: 'Abbreviations',
      category: 'advanced-html',
      bonus: true,
      kind: 'paired',
      summary: 'Expands an abbreviation with the title attribute.',
      explanation: '**Bonus — additional.** `<abbr>` marks an abbreviation or acronym. The `title` attribute holds the full form, which browsers show as a tooltip. Screen readers can spell the abbreviation letter by letter instead of reading it as a word, which matters for things like `HTML` or `NASA`.',
      syntax: '<abbr title="Full form">ABBR</abbr>',
      attributes: [
        { name: 'title', values: 'the full form', desc: 'the complete words the abbreviation stands for.' }
      ],
      example: `<p>Travel with <abbr title="Nepal Airlines">NA</abbr> to Pokhara.</p>
<p><abbr title="HyperText Markup Language">HTML</abbr> structures the web,
while <abbr title="Cascading Style Sheets">CSS</abbr> styles it.</p>`,
      uses: [
        'First mentions of an abbreviation in an article',
        'Technical terms such as CPU, RAM or API',
        'Making acronyms accessible to screen readers'
      ],
      tip: 'Give the `title` the full phrase on the **first** occurrence only — repeating the tooltip on every mention becomes noisy.',
      quiz: {
        q: 'Which attribute holds the full form of an abbreviation?',
        options: ['value', 'title', 'expand', 'full'],
        answer: 1,
        explain: 'title carries the complete words, shown as a tooltip by most browsers.'
      }
    },
    {
      id: 'mark-time',
      name: '<mark> / <time>',
      title: 'Highlights and dates',
      category: 'advanced-html',
      bonus: true,
      kind: 'paired',
      summary: 'Marks highlighted text and machine-readable times.',
      explanation: '**Bonus — additional.** `<mark>` highlights text for its relevance — the yellow marker effect. `<time>` wraps a date or time so scripts and search engines can read it; the `datetime` attribute gives an unambiguous machine format while the inner text can stay human, like "tomorrow" or "15 March".',
      syntax: '<mark>important</mark>  <time datetime="2027-03-15">15 March 2027</time>',
      attributes: [
        { name: 'datetime', values: 'YYYY-MM-DD or full date-time', desc: 'the machine-readable form of the date or time.' }
      ],
      example: `<p>The exam is on <time datetime="2027-03-15">15 March 2027</time>.</p>
<p>Please arrive <mark>ten minutes early</mark> — seats are limited.</p>
<p>Search results often <mark>highlight the matched words</mark> like this.</p>`,
      uses: [
        'Highlighting search matches or key phrases',
        'Publishing machine-readable dates in articles',
        'Drawing attention to a deadline or notice'
      ],
      tip: 'Use `<time>` with a real `datetime` value even when the visible text is friendly like "next Friday" — machines need the exact date.',
      quiz: {
        q: 'Which element wraps a machine-readable date or time?',
        options: ['<mark>', '<time>', '<date>', '<span>'],
        answer: 1,
        explain: 'time with a datetime attribute gives scripts an unambiguous date while showing friendly text.'
      }
    },
    {
      id: 'fieldset',
      name: '<fieldset>',
      title: 'Grouping form fields',
      category: 'advanced-html',
      bonus: true,
      kind: 'paired',
      summary: 'Groups related inputs inside a bordered box with a legend.',
      explanation: '**Bonus — additional.** `<fieldset>` gathers related form controls into one box, and `<legend>` gives that box its title. Visually it draws a border around the group; for screen readers it announces "group, legend text" before each field — much clearer than a plain div around inputs.',
      syntax: '<fieldset> <legend>Title</legend> ...inputs... </fieldset>',
      attributes: [],
      example: `<form>
  <fieldset>
    <legend>Registration</legend>
    <label>Name: <input type="text" name="name"></label><br>
    <label>Age: <input type="number" name="age" min="13"></label>
  </fieldset>
  <fieldset>
    <legend>Choice</legend>
    <label><input type="radio" name="plan" value="free"> Free</label>
    <label><input type="radio" name="plan" value="pro"> Pro</label>
  </fieldset>
</form>`,
      uses: [
        'Splitting a long form into labelled sections',
        'Radio button groups with a shared question',
        'Making forms easier to navigate with a screen reader'
      ],
      tip: 'Put exactly one `<legend>` right after the opening `<fieldset>` — it becomes the accessible name of the whole group.',
      quiz: {
        q: 'Which element gives a <fieldset> its visible title?',
        options: ['<title>', '<legend>', '<caption>', '<label>'],
        answer: 1,
        explain: 'legend is the caption of a fieldset; caption belongs to tables.'
      }
    },
    {
      id: 'datalist',
      name: '<datalist>',
      title: 'Suggestion list for an input',
      category: 'advanced-html',
      bonus: true,
      kind: 'paired',
      summary: 'Shows a dropdown of suggestions while the user types.',
      explanation: '**Bonus — additional.** `<datalist>` provides a list of suggestions for an `<input>`. Connect them with the input\'s `list` attribute pointing at the datalist\'s `id`. Unlike `<select>`, the visitor can still type any value — the list only offers ideas.',
      syntax: '<input list="browsers"> <datalist id="browsers"> <option value="…"> </datalist>',
      attributes: [],
      example: `<label for="browser">Choose a browser:</label>
<input list="browsers" id="browser" name="browser" placeholder="Type or pick one">

<datalist id="browsers">
  <option value="Chrome">
  <option value="Firefox">
  <option value="Safari">
  <option value="Edge">
</datalist>

<p id="out">Suggestions appear when you focus the box.</p>

<script>
  document.getElementById('browser').addEventListener('input', function (event) {
    document.getElementById('out').textContent = 'You picked: ' + event.target.value;
  });
</script>`,
      uses: [
        'Autocompleting cities, browsers or colours',
        'Suggesting previous search terms',
        'Guiding input without blocking free typing'
      ],
      tip: 'Match the input\'s `list` to the datalist\'s `id` — that single pair of attributes is what connects the two elements.',
      quiz: {
        q: 'How does an input know which datalist to use?',
        options: ['Its name attribute', 'Its list attribute matching the datalist id', 'Its id is copied', 'They must be siblings only'],
        answer: 1,
        explain: 'list="browsers" on the input points at id="browsers" on the datalist.'
      }
    },
    {
      id: 'table-sections',
      name: '<thead>',
      title: 'Table head, body and foot',
      category: 'advanced-html',
      bonus: true,
      kind: 'paired',
      summary: 'Splits a table into header, body and footer groups.',
      explanation: '**Bonus — additional.** Real tables are split into `<thead>`, `<tbody>` and `<tfoot>` groups. They give structure for styling (a sticky header, a bold total row) and for screen readers, which can announce the header row again while scrolling through a long body.',
      syntax: '<table> <thead> … </thead> <tbody> … </tbody> <tfoot> … </tfoot> </table>',
      attributes: [],
      example: `<table style="border-collapse: collapse; width: 100%; max-width: 340px;">
  <thead style="background-color: #e0e7ff;">
    <tr><th style="border: 1px solid #94a3b8; padding: 6px;">Name</th>
        <th style="border: 1px solid #94a3b8; padding: 6px;">Marks</th></tr>
  </thead>
  <tbody>
    <tr><td style="border: 1px solid #94a3b8; padding: 6px;">Asha</td>
        <td style="border: 1px solid #94a3b8; padding: 6px;">88</td></tr>
    <tr><td style="border: 1px solid #94a3b8; padding: 6px;">Bikash</td>
        <td style="border: 1px solid #94a3b8; padding: 6px;">92</td></tr>
  </tbody>
  <tfoot style="background-color: #f1f5f9; font-weight: bold;">
    <tr><td style="border: 1px solid #94a3b8; padding: 6px;">Total</td>
        <td style="border: 1px solid #94a3b8; padding: 6px;">180</td></tr>
  </tfoot>
</table>`,
      uses: [
        'Keeping header rows visible on long tables',
        'Styling total rows differently with tfoot',
        'Making data tables easier to navigate aloud'
      ],
      tip: 'Order in the HTML can be `thead`, `tfoot`, `tbody` if you want the footer early for styling — but the usual readable order is head, body, foot.',
      quiz: {
        q: 'Which section holds the summary row at the bottom of a results table?',
        options: ['<thead>', '<tbody>', '<tfoot>', '<tbottom>'],
        answer: 2,
        explain: 'tfoot groups the footer rows, typically totals or averages.'
      }
    },
    {
      id: 'colgroup',
      name: '<colgroup>',
      title: 'Styling whole columns',
      category: 'advanced-html',
      bonus: true,
      kind: 'paired',
      summary: 'Applies styles to entire columns at once.',
      explanation: '**Bonus — additional.** `<colgroup>` sets the width, background or visibility of **whole columns** without touching every cell. Each `<col>` is one column (or `span="2"` for several), and it must come right after `<caption>` — before any rows exist.',
      syntax: '<colgroup> <col style="width: 30%"> <col span="2"> </colgroup>',
      attributes: [
        { name: 'span', values: 'number of columns', desc: 'how many columns one <col> covers.' },
        { name: 'style', values: 'CSS', desc: 'column width, background, visibility …' }
      ],
      example: `<table style="width: 100%; max-width: 360px; border-collapse: collapse;">
  <colgroup>
    <col style="width: 40%; background-color: #e0e7ff;">
    <col span="2" style="width: 30%;">
  </colgroup>
  <tr>
    <th style="border: 1px solid #94a3b8; padding: 6px;">Item</th>
    <th style="border: 1px solid #94a3b8; padding: 6px;">Qty</th>
    <th style="border: 1px solid #94a3b8; padding: 6px;">Price</th>
  </tr>
  <tr>
    <td style="border: 1px solid #94a3b8; padding: 6px;">Pen</td>
    <td style="border: 1px solid #94a3b8; padding: 6px;">5</td>
    <td style="border: 1px solid #94a3b8; padding: 6px;">Rs. 50</td>
  </tr>
</table>`,
      uses: [
        'Setting column widths once for the whole table',
        'Shading alternating columns',
        'Hiding an obsolete column with visibility: collapse'
      ],
      tip: 'The colgroup must appear before any `<tr>`, directly after `<caption>` — once rows exist, column elements are ignored.',
      quiz: {
        q: 'Where does <colgroup> belong in a table?',
        options: ['After all the rows', 'Before any row, after <caption>', 'Inside <tbody>', 'Anywhere in the table'],
        answer: 1,
        explain: 'colgroup must come before the rows so the browser knows the column structure first.'
      }
    },
    {
      id: 'canvas',
      name: '<canvas>',
      title: 'Drawing canvas',
      category: 'advanced-html',
      bonus: true,
      kind: 'paired',
      summary: 'A blank area you draw on with JavaScript.',
      explanation: '**Bonus — additional.** `<canvas>` gives you a rectangular drawing surface. The HTML only stores the width and height — everything you see inside is painted by JavaScript through the **Canvas API**: rectangles, circles, text, images and animations. If JavaScript is off, the canvas stays empty, so provide fallback content between the tags.',
      syntax: '<canvas id="c" width="300" height="150"> Fallback text </canvas>',
      attributes: [
        { name: 'width', values: 'pixels', desc: 'drawing surface width (default 300).' },
        { name: 'height', values: 'pixels', desc: 'drawing surface height (default 150).' }
      ],
      example: `<canvas id="board" width="300" height="130"
        style="border: 2px solid #1e3a8a; border-radius: 6px;">
  Your browser does not support canvas.
</canvas>

<script>
  const board = document.getElementById('board');
  const ctx = board.getContext('2d');
  ctx.fillStyle = '#4f46e5';
  ctx.fillRect(20, 20, 80, 60);
  ctx.beginPath();
  ctx.arc(190, 55, 35, 0, Math.PI * 2);
  ctx.fillStyle = '#f59e0b';
  ctx.fill();
  ctx.fillStyle = '#0f172a';
  ctx.font = '16px Arial';
  ctx.fillText('Drawn with JavaScript', 20, 115);
</script>`,
      uses: [
        'Games, charts and data visualisations',
        'Painting apps and signature pads',
        'Animated banners and particle effects'
      ],
      tip: 'The `width` and `height` attributes set the **actual pixel size** of the surface — changing them with CSS alone stretches the drawing instead of resizing it.',
      quiz: {
        q: 'How do you get the drawing context of a canvas?',
        options: ['canvas.getContext("2d")', 'canvas.draw()', 'document.paint(canvas)', 'canvas.newContext()'],
        answer: 0,
        explain: 'getContext("2d") returns the 2D API used for rectangles, paths, text and colours.'
      }
    },
    {
      id: 'svg-inline',
      name: '<svg>',
      title: 'Inline SVG graphics',
      category: 'advanced-html',
      bonus: true,
      kind: 'paired',
      summary: 'Draws vector shapes directly inside the page.',
      explanation: '**Bonus — additional.** `<svg>` embeds a **vector** graphic as HTML: circles, rectangles, paths and text drawn with coordinates instead of pixels. Because it is part of the page, CSS and JavaScript can style and animate it, and it stays sharp at any zoom level. The `viewBox` defines the coordinate system the shapes are drawn in.',
      syntax: '<svg viewBox="0 0 100 100"> <circle cx="50" cy="50" r="40"/> </svg>',
      attributes: [
        { name: 'viewBox', values: 'x y width height', desc: 'the coordinate system, e.g. "0 0 200 80".' },
        { name: 'width', values: 'pixels or %', desc: 'display width of the graphic.' },
        { name: 'height', values: 'pixels or %', desc: 'display height of the graphic.' },
        { name: 'role', values: 'img …', desc: 'tells assistive tech this is an image (pair it with aria-label).' }
      ],
      example: `<svg viewBox="0 0 200 80" width="200" height="80" role="img"
     aria-label="Blue circle and orange square">
  <circle cx="40" cy="40" r="30" fill="#4f46e5"></circle>
  <rect x="100" y="15" width="50" height="50" rx="6" fill="#f59e0b"></rect>
  <text x="160" y="45" font-size="12" fill="#0f172a">SVG</text>
</svg>

<p>These shapes are vector graphics drawn with coordinates — they stay crisp when zoomed.</p>`,
      uses: [
        'Logos and icons that must stay sharp at any size',
        'Simple diagrams and illustrations',
        'Icons you want to colour with CSS'
      ],
      tip: 'For decorative SVG mark it `aria-hidden="true"`; for meaningful ones give `role="img"` plus an `aria-label` (or a <title> inside).',
      quiz: {
        q: 'Which attribute defines the coordinate system of an SVG?',
        options: ['coords', 'viewBox', 'area', 'frame'],
        answer: 1,
        explain: 'viewBox sets the x, y, width and height of the drawing space the shapes use.'
      }
    },
    {
      id: 'data-attr',
      name: 'data-*',
      title: 'Custom data attributes',
      category: 'advanced-html',
      bonus: true,
      kind: 'attribute',
      summary: 'Stores extra information on any element.',
      explanation: '**Bonus — additional.** Any attribute whose name starts with `data-` is a **custom data attribute**: it is valid HTML, ignored by the browser, and readable from JavaScript through `element.dataset`. Use it to attach an id, colour or state to an element without inventing non-standard attributes.',
      syntax: '<div data-product-id="101" data-color="blue"> … </div>',
      attributes: [
        { name: 'data-*', values: 'any value', desc: 'your own key/value pair, read in JS as element.dataset.*' }
      ],
      example: `<!-- data-* attributes store custom data on ordinary elements -->
<div id="product" data-product-id="101" data-color="blue"
     style="border: 2px dashed #4f46e5; padding: 10px; cursor: pointer; display: inline-block;">
  Click this box to read its custom data.
</div>
<p id="out">Nothing read yet.</p>

<script>
  const box = document.getElementById('product');
  const out = document.getElementById('out');
  box.addEventListener('click', function () {
    out.textContent = 'Product ' + box.dataset.productId + ' is ' + box.dataset.color + '.';
  });
</script>`,
      uses: [
        'Passing an id from HTML to a script',
        'Keeping state (open/closed, step, colour) on an element',
        'Feeding small values to CSS through attr() or JavaScript'
      ],
      tip: 'Write data keys in lower case with hyphens (`data-user-id`); JavaScript reads them camelCased as `dataset.userId`.',
      quiz: {
        q: 'How does JavaScript read data-color from an element?',
        options: ['el.data.color', 'el.dataset.color', 'el.getColor()', 'el.attrs.color'],
        answer: 1,
        explain: 'The dataset property exposes data-* attributes, with hyphens turned into camelCase.'
      }
    }
  );
})(typeof globalThis !== 'undefined' ? globalThis : this);
