/* Tag data — Category 4: Lists */
(function (root) {
  'use strict';
  const DATA = root.HTML_TAGS_DATA || (root.HTML_TAGS_DATA = { categories: [], tags: [] });

  DATA.categories.push({
    id: 'lists',
    name: 'Lists',
    icon: '<svg class="cat-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.3" fill="currentColor" stroke="none"/><circle cx="4.5" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="4.5" cy="18" r="1.3" fill="currentColor" stroke="none"/></svg>',
    description: 'Bulleted lists, numbered lists, description lists and nested lists.'
  });

  DATA.tags.push(
    {
      id: 'ul',
      name: '<ul>',
      title: 'Unordered list (bullets)',
      category: 'lists',
      kind: 'paired',
      summary: 'Creates a bulleted list where the order does not matter.',
      explanation: '`<ul>` starts an **unordered list** and `</ul>` ends it. Every item inside starts with `<li>`, and the browser puts a bullet in front of each item. The reference material changes the bullet shape with the `type` attribute; today we use the CSS `list-style-type` property.',
      syntax: '<ul> <li> item </li> </ul>',
      attributes: [
        { name: 'type', values: 'FILLROUND (disc) | SQUARE | CIRCLE', desc: 'shape of the bullet.', modern: 'CSS `list-style-type: disc | square | circle`' }
      ],
      example: `<b>Some of the Heavenly Places of Nepal</b>
<ul style="list-style-type: square;">
  <li>Surma Sarovar</li>
  <li>Aalital</li>
  <li>Ramaroshan</li>
</ul>`,
      uses: [
        'Shopping lists and to-do lists',
        'Navigation menus',
        'Lists of features or ingredients'
      ],
      tip: 'the reference material\'s `FILLROUND` means a solid round bullet. In CSS that is `list-style-type: disc`, which is also the default.',
      quiz: {
        q: 'Which tag starts a bulleted list?',
        options: ['<ol>', '<ul>', '<li>', '<dl>'],
        answer: 1,
        explain: '<ul> is an unordered (bulleted) list; <ol> is an ordered (numbered) list.'
      }
    },
    {
      id: 'ol',
      name: '<ol>',
      title: 'Ordered list (numbering)',
      category: 'lists',
      kind: 'paired',
      summary: 'Creates a numbered list where the order matters.',
      explanation: '`<ol>` starts an **ordered list**. The items are written with `<li>` and the browser numbers them automatically: 1, 2, 3 … The `type` and `start` attributes are still valid in modern HTML, so you can use them as shown here.',
      syntax: '<ol> <li> item </li> </ol>',
      attributes: [
        { name: 'type', values: '1 | A | a | I | i', desc: 'numbering style — numbers, capital letters, small letters, Roman capitals, Roman small letters.', modern: 'Still valid in HTML5' },
        { name: 'start', values: 'a number', desc: 'the number the list starts from.', modern: 'Still valid in HTML5' }
      ],
      example: `<p><b>Steps to make a cup of tea</b></p>
<ol>
  <li>Boil water.</li>
  <li>Add tea leaves.</li>
  <li>Add milk and sugar.</li>
</ol>

<ol type="I" start="3">
  <li>Third step</li>
  <li>Fourth step</li>
</ol>`,
      uses: [
        'Instructions, recipes and steps',
        'Rankings and outlines',
        'Anything where the sequence matters'
      ],
      tip: 'An incorrect example sometimes uses `<UL TYPE="1" START="3">`. That is a printing mistake — a numbered list must use `<ol>`, as shown here.',
      quiz: {
        q: 'Which tag creates a numbered list?',
        options: ['<ul>', '<ol>', '<nl>', '<li>'],
        answer: 1,
        explain: '<ol> is an ordered list: the browser numbers the items.'
      }
    },
    {
      id: 'li',
      name: '<li>',
      title: 'List item',
      category: 'lists',
      kind: 'paired',
      summary: 'One item inside a <ul> or <ol> list.',
      explanation: 'Every item of an unordered or ordered list is wrapped in `<li>` … `</li>`. In an ordered list the `value` attribute can change the number of one item, and the items after it continue from that number. Putting a whole list inside an `<li>` creates a **nested list**.',
      syntax: '<li> item </li>',
      attributes: [
        { name: 'type', values: 'bullet or number style', desc: 'bullet / number style for this item.', modern: 'CSS `list-style-type` (for bullets); `type` is still valid inside `<ol>`' },
        { name: 'value', values: 'a number', desc: 'changes the numbering in the middle of an ordered list.', modern: 'Still valid in HTML5' }
      ],
      example: `<ul>
  <li>Fruits
    <ul>
      <li>Apple</li>
      <li>Banana</li>
    </ul>
  </li>
  <li>Vegetables</li>
</ul>

<ol>
  <li>First</li>
  <li value="10">Tenth</li>
  <li>Eleventh</li>
</ol>`,
      uses: [
        'Every item of a bulleted or numbered list',
        'Nested (sub) lists: put a list inside an `<li>`'
      ],
      tip: 'A nested list goes **inside** an `<li>`, before that item\'s closing tag — never between `</li>` and the next `<li>`.',
      quiz: {
        q: 'Which tag marks one item in a list?',
        options: ['<item>', '<li>', '<ul>', '<dt>'],
        answer: 1,
        explain: '<li> means list item and is used inside both <ul> and <ol>.'
      }
    },
    {
      id: 'dl',
      name: '<dl>',
      title: 'Description list',
      category: 'lists',
      kind: 'paired',
      summary: 'Creates a list of terms with their descriptions.',
      explanation: '`<dl>` (description list) holds pairs: a term written in `<dt>` and its description written in `<dd>`. The browser shows the description slightly indented under the term. The reference material also calls it a **definition list**.',
      syntax: '<dl> <dt> term </dt> <dd> description </dd> </dl>',
      attributes: [],
      example: `<dl>
  <dt>Front End</dt>
  <dd>Where the user interacts with the system.</dd>
  <dt>Back End</dt>
  <dd>Where the logic of the system is written.</dd>
</dl>`,
      uses: [
        'Glossaries and dictionaries',
        'Frequently asked questions (FAQ)',
        'Details such as author, date or price'
      ],
      tip: 'This is the reference material\'s Example 7. The closing tags `</dt>` and `</dd>` are added here so the code is complete.',
      quiz: {
        q: 'Which tag is the container of a description list?',
        options: ['<ul>', '<ol>', '<dl>', '<dd>'],
        answer: 2,
        explain: '<dl> contains <dt> terms and <dd> descriptions.'
      }
    },
    {
      id: 'dt',
      name: '<dt>',
      title: 'Description term',
      category: 'lists',
      kind: 'paired',
      summary: 'The term (the word being explained) in a description list.',
      explanation: '`<dt>` holds the **term** of one entry in a `<dl>` list. It always comes before its `<dd>` description, and one term can have more than one description.',
      syntax: '<dt> term </dt>',
      attributes: [],
      example: `<dl>
  <dt>HTML</dt>
  <dd>HyperText Markup Language - the language of web pages.</dd>
  <dt>CSS</dt>
  <dd>Cascading Style Sheets - controls how a page looks.</dd>
</dl>`,
      uses: [
        'The word being defined in a glossary',
        'A label such as a name or a date'
      ],
      tip: '`<dt>` must be inside a `<dl>`, and it should be followed by a `<dd>`.',
      quiz: {
        q: 'In a description list, which tag holds the term?',
        options: ['<dd>', '<dt>', '<li>', '<th>'],
        answer: 1,
        explain: '<dt> is the description term; <dd> is its description.'
      }
    },
    {
      id: 'dd',
      name: '<dd>',
      title: 'Description details',
      category: 'lists',
      kind: 'paired',
      summary: 'The description (explanation) of a term in a description list.',
      explanation: '`<dd>` holds the **description** that belongs to the `<dt>` term above it. Browsers indent it a little so that the term and its meaning are easy to tell apart.',
      syntax: '<dd> description </dd>',
      attributes: [],
      example: `<dl>
  <dt>Browser</dt>
  <dd>A program such as Chrome, Firefox or Safari that displays web pages.</dd>
  <dt>Server</dt>
  <dd>A computer that stores a website and sends it to visitors.</dd>
</dl>`,
      uses: [
        'The meaning of the term above it',
        'Extra details under a term'
      ],
      tip: 'You can add CSS such as `dd { margin-left: 0; }` if you do not want the description to be indented.',
      quiz: {
        q: 'Which tag holds the explanation of a term in a description list?',
        options: ['<dt>', '<dd>', '<p>', '<li>'],
        answer: 1,
        explain: '<dd> holds the description that follows a <dt> term.'
      }
    }
  );
})(typeof globalThis !== 'undefined' ? globalThis : this);
