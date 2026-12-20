/* Tag data — Category 1: Basics & Document Structure
   Learning topics are informed by the Grade 9 Computer Science curriculum.
   Examples use modern HTML and CSS approaches where appropriate. */
(function (root) {
  'use strict';
  const DATA = root.HTML_TAGS_DATA || (root.HTML_TAGS_DATA = { categories: [], tags: [] });

  DATA.categories.push({
    id: 'structure',
    name: 'Basics & Structure',
    icon: '<svg class="cat-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 3 8l9 5 9-5-9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 16 9 5 9-5"/></svg>',
    description: 'The skeleton every web page needs: doctype, html, head, title, body and styling.'
  });

  DATA.tags.push(
    {
      id: 'doctype',
      name: '<!DOCTYPE html>',
      title: 'DOCTYPE declaration',
      category: 'structure',
      kind: 'special',
      summary: 'Tells the browser which version of HTML the page is written in.',
      explanation: '`<!DOCTYPE html>` is the very first line of an HTML document. It says "this page uses modern HTML (HTML5)". Without it the browser may switch to **quirks mode** and display the page in an old, unpredictable way. It is a declaration, not a tag, so it has no closing part.',
      syntax: '<!DOCTYPE html>',
      attributes: [],
      example: `<!DOCTYPE html>
<html>
  <head>
    <title>My first page</title>
  </head>
  <body>
    <p>This page starts with a DOCTYPE declaration.</p>
  </body>
</html>`,
      uses: [
        'The first line of every HTML document',
        'Makes the browser draw the page in standards mode'
      ],
      tip: 'Write it once, at the very top, before `<html>`. Older books show a long DOCTYPE line for HTML 4 — HTML5 needs only this short one.',
      quiz: {
        q: 'Where must <!DOCTYPE html> be written?',
        options: ['Anywhere inside the body', 'As the very first line of the document', 'Inside the <head>', 'At the end of the file'],
        answer: 1,
        explain: 'The DOCTYPE declaration comes first, before the <html> tag.'
      }
    },
    {
      id: 'html',
      name: '<html>',
      title: 'Root element',
      category: 'structure',
      kind: 'paired',
      summary: 'The container that holds everything else on the page.',
      explanation: '`<html>` is the **root** (top-most) element. Everything you write — the `<head>` and the `<body>` — goes inside it. It starts right after the DOCTYPE and ends with `</html>`, which marks the end of the document.',
      syntax: '<html> ... </html>',
      attributes: [
        { name: 'lang', values: 'en, ne, hi …', desc: 'Language of the page. A useful modern habit.', modern: '' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
  <head>
    <title>About Nepal</title>
  </head>
  <body>
    <p>Everything on this page is inside the html element.</p>
  </body>
</html>`,
      uses: [
        'Wraps the whole document',
        'With `lang`, it tells browsers and screen readers which language the page uses'
      ],
      tip: 'There is exactly one `<html>` element on a page, and it contains exactly one `<head>` and one `<body>`.',
      quiz: {
        q: 'Which element contains all the other elements of a page?',
        options: ['<body>', '<head>', '<html>', '<title>'],
        answer: 2,
        explain: '<html> is the root element; head and body sit inside it.'
      }
    },
    {
      id: 'head',
      name: '<head>',
      title: 'Document head',
      category: 'structure',
      kind: 'paired',
      summary: 'Holds information about the page that is not shown on the page itself.',
      explanation: 'The `<head>` sits between `<html>` and `<body>`. It contains the page title, the character encoding, styles and scripts. None of this appears in the visible page — it is information **about** the page.',
      syntax: '<head> ... </head>',
      attributes: [],
      example: `<!DOCTYPE html>
<html>
  <head>
    <title>My school website</title>
    <style>
      p { color: #1e3a8a; }
    </style>
  </head>
  <body>
    <p>The title is shown in the browser tab. The style makes this line blue.</p>
  </body>
</html>`,
      uses: [
        'Giving the page a title',
        'Adding CSS styles and JavaScript',
        'Storing information for search engines'
      ],
      tip: 'Real websites also put `<meta charset="UTF-8">` here so that all characters (including Nepali letters) display correctly.',
      quiz: {
        q: 'Does text written directly inside <head> appear on the page?',
        options: ['Yes, in large letters', 'No — the head holds information about the page', 'Only in dark mode', 'Only on mobile phones'],
        answer: 1,
        explain: 'The head is not displayed. Visible content belongs in the body.'
      }
    },
    {
      id: 'title',
      name: '<title>',
      title: 'Page title',
      category: 'structure',
      kind: 'paired',
      summary: 'Sets the title of the page, shown in the browser tab.',
      explanation: 'The text between `<title>` and `</title>` appears in the browser tab (or title bar). It is also used as the name when someone bookmarks the page and as the headline in search results. It must be placed inside `<head>`.',
      syntax: '<title> Page title </title>',
      attributes: [],
      example: `<!DOCTYPE html>
<html>
  <head>
    <title>Visit Nepal - Famous Places</title>
  </head>
  <body>
    <p>Look at the tab of this preview: its title comes from the title tag.</p>
  </body>
</html>`,
      uses: [
        'Naming the browser tab',
        'Bookmark and search-result title'
      ],
      tip: 'The `<title>` is not shown inside the page. To put a heading on the page itself, use `<h1>`.',
      quiz: {
        q: 'Where does the text inside <title> appear?',
        options: ['At the top of the page, in big bold letters', 'In the browser tab', 'At the bottom of the page', 'Inside an address bar only'],
        answer: 1,
        explain: 'The title names the browser tab; it is not part of the visible page content.'
      }
    },
    {
      id: 'body',
      name: '<body>',
      title: 'Document body',
      category: 'structure',
      kind: 'paired',
      summary: 'Contains everything the visitor actually sees on the page.',
      explanation: 'All visible content — headings, paragraphs, images, tables, forms — goes inside `<body>`. A page has only one `<body>`. The reference material colours the page with the old `bgcolor` attribute; today we use the CSS `background-color` property instead.',
      syntax: '<body> ... </body>',
      attributes: [
        { name: 'bgcolor', values: 'colour name or #hex', desc: 'background colour of the page.', modern: 'CSS `background-color` on `<body>`' },
        { name: 'background', values: 'image file', desc: 'background image (not in the HTML5 standard).', modern: 'CSS `background-image`' },
        { name: 'text', values: 'colour name or #hex', desc: 'colour of the page text.', modern: 'CSS `color`' }
      ],
      example: `<!DOCTYPE html>
<html>
  <head>
    <title>Welcome</title>
  </head>
  <body style="background-color: skyblue;">
    <h1>Hello, Nepal!</h1>
    <p>Everything you can see on a page is written inside the body.</p>
  </body>
</html>`,
      uses: [
        'Holding all visible content of a page',
        'Setting the page background colour or image with CSS'
      ],
      tip: 'Older HTML used `bgcolor` to colour the page. In modern code write `<body style="background-color: skyblue;">`.',
      quiz: {
        q: 'The reference material writes <BODY BGCOLOR="SkyBlue">. What is the modern way to colour the page?',
        options: ['<body color="SkyBlue">', '<body style="background-color: skyblue;">', '<bgcolor>SkyBlue</bgcolor>', '<body paint="SkyBlue">'],
        answer: 1,
        explain: 'bgcolor is retired. Use the CSS background-color property.'
      }
    },
    {
      id: 'style-attr',
      name: 'style=""',
      title: 'style attribute (inline CSS)',
      category: 'structure',
      kind: 'attribute',
      summary: 'Lets you apply CSS directly to one element.',
      explanation: 'The `style` **attribute** is written inside an opening tag. Its value is CSS written as `property: value;` pairs separated by semicolons. It is the modern replacement for old attributes such as `align`, `bgcolor`, `border` and for the `<font>` tag.',
      syntax: '<p style="color: red; font-size: 20px;">Text</p>',
      attributes: [],
      example: `<p style="color: #ff0000; font-weight: bold;">
  This paragraph is styled with the style attribute.
</p>
<p style="text-align: center; background-color: #ffff00;">
  This one is centred on a yellow background.
</p>`,
      uses: [
        'Quick styling of a single element',
        'Replacing retired attributes like `align`, `bgcolor`, `border` and the `<font>` tag'
      ],
      tip: 'For bigger projects put CSS in a `<style>` block or a separate `.css` file, so one rule can style many elements.',
      quiz: {
        q: 'Which attribute lets you write CSS directly inside an opening tag?',
        options: ['css', 'format', 'style', 'design'],
        answer: 2,
        explain: 'The style attribute holds inline CSS, for example style="color: red;".'
      }
    },
    {
      id: 'style',
      name: '<style>',
      title: 'CSS style block',
      category: 'structure',
      bonus: true,
      kind: 'paired',
      summary: 'A block where you write CSS rules for the whole page.',
      explanation: '**Bonus — additional.** `<style>` usually goes inside `<head>`. Inside it you write CSS rules such as `p { color: red; }`. One rule can style many elements, and it keeps the HTML clean. It is the modern way to do what `<font>` and `<center>` used to do.',
      syntax: '<style> selector { property: value; } </style>',
      attributes: [],
      example: `<style>
  body { font-family: Arial, sans-serif; }
  h1 { color: #800000; }
  .note { background-color: #fff3cd; padding: 8px; }
</style>

<h1>Styled heading</h1>
<p class="note">A paragraph that belongs to the class "note".</p>
<p>An ordinary paragraph.</p>`,
      uses: [
        'Page-wide styling in one place',
        'CSS animations (the modern replacement for `<marquee>`)',
        'Keeping HTML structure and design separate'
      ],
      tip: 'The part before the braces is a **selector**: `h1` selects every heading 1, `.note` selects every element with `class="note"`.',
      quiz: {
        q: 'What goes inside a <style> block?',
        options: ['Plain text for the page', 'CSS rules', 'Image files', 'HTML tags only'],
        answer: 1,
        explain: 'A <style> block contains CSS rules such as p { color: red; }.'
      }
    }
  );
})(typeof globalThis !== 'undefined' ? globalThis : this);
