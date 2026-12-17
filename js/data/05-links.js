/* Tag data — Category 5: Links */
(function (root) {
  'use strict';
  const DATA = root.HTML_TAGS_DATA || (root.HTML_TAGS_DATA = { categories: [], tags: [] });

  DATA.categories.push({
    id: 'links',
    name: 'Links',
    icon: '<svg class="cat-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>',
    description: 'Hyperlinks to other websites, to places on the same page, and to email.'
  });

  DATA.tags.push(
    {
      id: 'a',
      name: '<a>',
      title: 'Anchor (hyperlink)',
      category: 'links',
      kind: 'paired',
      summary: 'Creates a link to another page, a place on the same page, a file or an email.',
      explanation: 'The **anchor tag** turns text or an image into a hyperlink. The `href` attribute gives the address to go to. By default a link is blue and underlined, and the mouse pointer becomes a pointing hand. There are two kinds: **external links** to another website, and **internal links** to a place on the same page.',
      syntax: '<a href = "URL / path of page or document"> text displayed on page </a>',
      attributes: [
        { name: 'href', values: 'URL, file path, #name or mailto:address', desc: 'The page, document or place the link goes to.', modern: '' },
        { name: 'target', values: '_blank | _self | _parent | _top', desc: 'where to open the linked page. `_blank` opens a new tab; `_self` (the default) opens it in the same tab.', modern: '' },
        { name: 'name', values: 'a name such as "top"', desc: 'marks a point on the page that a link can jump to.', modern: 'Use the `id` attribute on any element instead' }
      ],
      example: `<p><a href="https://www.ntb.gov.np">Nepal Tourism Board Website</a></p>
<p><a href="https://www.explorenepal.com" target="_blank">
  Explore Nepal (opens in a new tab)</a></p>
<p><a href="mailto:info@moecdc.gov.np">
  Email the Curriculum Development Centre</a></p>

<p><a href="#news">Jump to the news</a></p>
<h3 id="news">News</h3>
<p>Our school won the coding contest!</p>
<p><a href="#">Back to top</a></p>`,
      uses: [
        'Linking to another website (external link)',
        'Jumping to a section of the same page (bookmark)',
        'Opening the email program with `mailto:`',
        'Linking to a file such as a PDF or an image'
      ],
      tip: 'In this playground a clicked link does not leave the page — a small message shows where it would go. To make a bookmark, give the target an `id` and link to `href="#that-id"`.',
      quiz: {
        q: 'Which attribute of <a> holds the address the link points to?',
        options: ['src', 'href', 'target', 'name'],
        answer: 1,
        explain: 'href (hypertext reference) holds the URL or file path.'
      }
    },
    {
      id: 'nav',
      name: '<nav>',
      title: 'Navigation section',
      category: 'links',
      kind: 'paired',
      summary: 'A container for the page’s navigation links.',
      explanation: '`<nav>` is a **semantic** (meaningful) container for a group of links that helps visitors move around the website: a menu, a table of contents or a breadcrumb trail. older examples\'s Example 3 puts a list of internal links inside `<nav>`. It looks like an ordinary block; its value is that it tells browsers and screen readers "this is the navigation".',
      syntax: '<nav> ... </nav>',
      attributes: [],
      example: `<nav id="top">
  <ul>
    <li><a href="#section1">Section 1</a></li>
    <li><a href="#section2">Section 2</a></li>
  </ul>
</nav>

<h2 id="section1">Section 1</h2>
<p>This is the content of Section 1.</p>
<p><a href="#top">Back to Top</a></p>

<h2 id="section2">Section 2</h2>
<p>This is the content of Section 2.</p>
<p><a href="#top">Back to Top</a></p>`,
      uses: [
        'The main menu of a website',
        'A table of contents at the top of a long page',
        'Breadcrumb trails and "Back to top" link groups'
      ],
      tip: 'Give the target an `id` (for example `<h2 id="section1">`) and link to it with `href="#section1"`. Older books used `<a name="section1">`; `id` is the modern way.',
      quiz: {
        q: 'What is the purpose of the <nav> tag?',
        options: ['To make text bold', 'To hold the navigation links of a page', 'To insert an image', 'To create a table'],
        answer: 1,
        explain: '<nav> marks a block of navigation links.'
      }
    }
  );
})(typeof globalThis !== 'undefined' ? globalThis : this);
