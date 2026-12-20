/* Tag data — Category 9: Layout & Semantic HTML */
(function (root) {
  'use strict';
  const DATA = root.HTML_TAGS_DATA || (root.HTML_TAGS_DATA = { categories: [], tags: [] });

  DATA.categories.push({
    id: 'semantic',
    name: 'Layout & Semantic HTML',
    icon: '<svg class="cat-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/></svg>',
    description: 'The <div> box from older examples, <nav>, and bonus tags that give a page meaningful parts.'
  });

  DATA.tags.push(
    {
      id: 'div',
      name: '<div>',
      title: 'Division (block container)',
      category: 'semantic',
      kind: 'paired',
      summary: 'A general-purpose box for grouping content, usually to style or position it.',
      explanation: '`<div>` (division) is a **block-level** container: it takes the full width available and starts on a new line. It has no meaning by itself. Give it a `class` or `id`, then style it with CSS to control its size, colour, position and layout. `<div>` elements can be nested inside one another, as in older examples\'s Example 21.',
      syntax: '<div> ... </div>',
      attributes: [
        { name: 'style', values: 'CSS', desc: 'inline CSS for this box.', modern: '' },
        { name: 'class', values: 'a class name', desc: 'groups this div with other elements that share the class.', modern: '' },
        { name: 'id', values: 'a unique name', desc: 'a unique name for this div (used by CSS, JavaScript and links).', modern: '' }
      ],
      example: `<div style="border: 2px solid #000; margin: 10px; padding: 10px;">
  <h2>Main DIV</h2>

  <div style="border: 2px solid #000; margin: 10px; padding: 10px;">
    <p>First Div</p>
  </div>

  <div style="border: 2px solid #000; margin: 10px; padding: 10px;">
    <p>Second Div</p>

    <div style="border: 2px solid #000; margin: 10px; padding: 10px;">
      <p>Third Div (inside the Second Div)</p>
    </div>
  </div>
</div>

<div style="background-color: #fef3c7; margin: 10px; padding: 10px;">
  The height of Sagarmatha is 8848 m.
</div>`,
      uses: [
        'Grouping several elements into one box',
        'Page layouts (header, sidebar, content area)',
        'Styling a block with CSS',
        'A box that JavaScript can find by its `id` or `class`'
      ],
      tip: 'The reference material lists five advantages of `<div>`: grouping content, layout, responsive design, styling with CSS and JavaScript interaction.',
      quiz: {
        q: 'What is a <div>?',
        options: ['A link to another page', 'A block-level container for grouping content', 'A table row', 'A line break'],
        answer: 1,
        explain: 'A div is a block-level box used to group and style content.'
      }
    },
    {
      id: 'header',
      name: '<header>',
      title: 'Header area',
      category: 'semantic',
      bonus: true,
      kind: 'paired',
      summary: 'The top part of a page or section — logo, title, intro.',
      explanation: '**Bonus — additional.** `<header>` is a semantic container for the top area of a page, or of a `<section>` or `<article>`. It usually holds a logo, the site name, a heading or a navigation menu. It tells browsers and screen readers "this is the header".',
      syntax: '<header> ... </header>',
      attributes: [],
      example: `<header style="background-color: #1e3a8a; color: white; padding: 16px;">
  <h1 style="margin: 0;">My School</h1>
  <p style="margin: 4px 0 0;">Learning for a better tomorrow</p>
</header>

<p>The page content starts here.</p>`,
      uses: [
        'The site title and logo',
        'The top of an article: title, author and date'
      ],
      tip: '`<header>` is not the same as `<head>`. `<head>` holds hidden information; `<header>` is a visible part of the page.',
      quiz: {
        q: 'What usually goes inside a <header>?',
        options: ['The page title or logo', 'The copyright notice', 'A table of marks', 'A list of footnotes'],
        answer: 0,
        explain: 'The header is the top area: title, logo, intro or navigation.'
      }
    },
    {
      id: 'main',
      name: '<main>',
      title: 'Main content',
      category: 'semantic',
      bonus: true,
      kind: 'paired',
      summary: 'The main content of the page — the part that is unique to this page.',
      explanation: '**Bonus — additional.** Wrap the central content of a page in `<main>`. There should be only one visible `<main>` on a page. It helps screen readers skip straight to the content and tells search engines which part matters most.',
      syntax: '<main> ... </main>',
      attributes: [],
      example: `<main>
  <h1>About Pokhara</h1>
  <p>Pokhara is a city of lakes in western Nepal.</p>
  <p>It is famous for boating, paragliding and views of the Annapurna range.</p>
</main>`,
      uses: [
        'The central article or the working area of an app',
        'Marking the content that is different on every page'
      ],
      tip: 'Header, sidebar and footer stay outside `<main>`.',
      quiz: {
        q: 'How many <main> elements should a page have?',
        options: ['One for every paragraph', 'Only one visible <main>', 'At least three', 'One per image'],
        answer: 1,
        explain: 'A page has one main content area, so only one visible <main>.'
      }
    },
    {
      id: 'section',
      name: '<section>',
      title: 'Themed section',
      category: 'semantic',
      bonus: true,
      kind: 'paired',
      summary: 'A themed block of content, usually with its own heading.',
      explanation: '**Bonus — additional.** `<section>` groups content that belongs to one theme, such as "About", "Services" or "Contact". A section normally begins with a heading (`<h2>`, for example). If you only need a box for styling, use `<div>` instead.',
      syntax: '<section> ... </section>',
      attributes: [],
      example: `<section>
  <h2>Our subjects</h2>
  <p>We teach Computer Science, Mathematics, Science and English.</p>
</section>

<section>
  <h2>Contact us</h2>
  <p>Phone: 01-5555555</p>
</section>`,
      uses: [
        'Chapters of a long article',
        'Themed blocks on a home page'
      ],
      tip: 'Ask yourself: "Does this block have a heading of its own?" If yes, `<section>` fits. If not, use `<div>`.',
      quiz: {
        q: 'When is <section> a better choice than <div>?',
        options: ['When the block is a themed part of the page with its own heading', 'When you need a line break', 'When you want bold text', 'Never'],
        answer: 0,
        explain: 'A section is a thematic grouping, usually introduced by a heading.'
      }
    },
    {
      id: 'article',
      name: '<article>',
      title: 'Independent piece of content',
      category: 'semantic',
      bonus: true,
      kind: 'paired',
      summary: 'A piece of content that makes sense on its own — a post, news story or comment.',
      explanation: '**Bonus — additional.** `<article>` wraps independent content that could be shared or reused on its own: a blog post, a news item, a forum comment or a product card. An article normally has its own heading.',
      syntax: '<article> ... </article>',
      attributes: [],
      example: `<article style="border: 1px solid #ccc; padding: 12px; margin-bottom: 12px;">
  <h2>School wins coding contest</h2>
  <p>Our team won first prize in the district coding contest.</p>
  <p style="font-size: 12px; color: gray;">Posted on 14 December</p>
</article>

<article style="border: 1px solid #ccc; padding: 12px;">
  <h2>Science fair this Friday</h2>
  <p>All students are invited to visit the science fair.</p>
</article>`,
      uses: [
        'Blog posts and news stories',
        'Forum comments and reviews',
        'Product cards in a shop'
      ],
      tip: 'A simple test: could this block be copied into another website and still make sense? If yes, it is an `<article>`.',
      quiz: {
        q: 'Which tag fits a single news story or blog post?',
        options: ['<aside>', '<article>', '<nav>', '<footer>'],
        answer: 1,
        explain: 'An article is independent content that makes sense on its own.'
      }
    },
    {
      id: 'aside',
      name: '<aside>',
      title: 'Side content',
      category: 'semantic',
      bonus: true,
      kind: 'paired',
      summary: 'Side content related to the main content — a sidebar, tip or related links.',
      explanation: '**Bonus — additional.** `<aside>` holds content that is related to the main content but not essential to it: a sidebar, a "Did you know?" box, an author note or a list of related links.',
      syntax: '<aside> ... </aside>',
      attributes: [],
      example: `<p>Nepal has eight of the world's ten highest mountains.</p>

<aside style="background-color: #fef9c3; border-left: 4px solid #eab308; padding: 10px;">
  <h3 style="margin-top: 0;">Did you know?</h3>
  <p>Mount Everest is 8,848.86 metres high.</p>
</aside>`,
      uses: [
        'Sidebars beside an article',
        'Tips and extra notes',
        'Related links and advertisements'
      ],
      tip: 'If you removed the `<aside>`, the main content should still make complete sense.',
      quiz: {
        q: 'Which tag is meant for a sidebar or a "Did you know?" box?',
        options: ['<aside>', '<main>', '<header>', '<table>'],
        answer: 0,
        explain: 'The aside element holds related but non-essential content.'
      }
    },
    {
      id: 'footer',
      name: '<footer>',
      title: 'Footer area',
      category: 'semantic',
      bonus: true,
      kind: 'paired',
      summary: 'The bottom part of a page or section — copyright, contact, links.',
      explanation: '**Bonus — additional.** `<footer>` is the closing area of a page, article or section. It usually contains the copyright notice, contact details, links to other pages or the author\'s name.',
      syntax: '<footer> ... </footer>',
      attributes: [],
      example: `<p>Page content goes above.</p>

<footer style="background-color: #1e293b; color: white; padding: 12px; text-align: center;">
  <p style="margin: 0;">Copyright 2026 My School. All rights reserved.</p>
</footer>`,
      uses: [
        'Copyright notice at the bottom of a page',
        'Contact details and quick links',
        'The author and date at the end of an article'
      ],
      tip: 'A page can have one main `<footer>`, and each `<article>` or `<section>` may have its own.',
      quiz: {
        q: 'What is usually placed in a <footer>?',
        options: ['The main article', 'Copyright notice and contact details', 'The navigation menu only', 'The page title'],
        answer: 1,
        explain: 'A footer holds closing information such as copyright and contact details.'
      }
    }
  );
})(typeof globalThis !== 'undefined' ? globalThis : this);
