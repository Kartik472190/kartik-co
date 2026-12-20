/* Tag data — Category 2: Headings */
(function (root) {
  'use strict';
  const DATA = root.HTML_TAGS_DATA || (root.HTML_TAGS_DATA = { categories: [], tags: [] });

  DATA.categories.push({
    id: 'headings',
    name: 'Headings',
    icon: '<svg class="cat-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5v14M18 5v14M6 12h12"/></svg>',
    description: 'Six levels of headings, from the biggest <h1> to the smallest <h6>.'
  });

  const ALIGN = { name: 'align', values: 'left | center | right', desc: 'alignment of the heading.', modern: 'CSS `text-align`' };

  DATA.tags.push(
    {
      id: 'h1',
      name: '<h1>',
      title: 'Heading level 1',
      category: 'headings',
      kind: 'paired',
      summary: 'The biggest heading — the main title of a page.',
      explanation: 'HTML has six levels of headings. `<h1>` is the **largest** and most important one. All headings are shown in boldface, and the browser adds space above and below them. Use `<h1>` for the main title of the page.',
      syntax: '<h1> This is heading one. </h1>',
      attributes: [ALIGN],
      example: `<h1>My School Website</h1>
<p>Welcome to our school. This is the main heading of the page.</p>`,
      uses: [
        'The main title of a page (usually one per page)',
        'The title of a long article'
      ],
      tip: 'A page normally has only one `<h1>`; smaller sections use `<h2>` to `<h6>`.',
      quiz: {
        q: 'Which heading tag is the largest?',
        options: ['<h6>', '<h1>', '<head>', '<big>'],
        answer: 1,
        explain: '<h1> is the biggest heading; <h6> is the smallest.'
      }
    },
    {
      id: 'h2',
      name: '<h2>',
      title: 'Heading level 2',
      category: 'headings',
      kind: 'paired',
      summary: 'A big section heading, smaller than <h1>.',
      explanation: '`<h2>` is the second level of heading. It is smaller than `<h1>` and bigger than `<h3>`. Use it for the titles of the main sections of a page.',
      syntax: '<h2> This is heading two. </h2>',
      attributes: [ALIGN],
      example: `<h1>Visit Nepal</h1>
<h2>Famous places</h2>
<p>Nepal has many beautiful temples, stupas and national parks.</p>
<h2 style="text-align: center;">Centred heading (modern CSS)</h2>`,
      uses: [
        'Titles of main sections',
        'Chapter or topic titles'
      ],
      tip: 'The reference material centres a heading with `align="center"`. The modern way is `style="text-align: center;"`.',
      quiz: {
        q: 'Which heading is bigger: <h2> or <h4>?',
        options: ['<h4>', '<h2>', 'Both are the same size', 'It depends on the browser'],
        answer: 1,
        explain: 'Lower numbers mean bigger headings: h1 is the biggest and h6 the smallest.'
      }
    },
    {
      id: 'h3',
      name: '<h3>',
      title: 'Heading level 3',
      category: 'headings',
      kind: 'paired',
      summary: 'A sub-section heading, smaller than <h2>.',
      explanation: '`<h3>` is the third level of heading. Use it for a sub-section inside an `<h2>` section, for example a smaller topic under a chapter title.',
      syntax: '<h3> This is heading three. </h3>',
      attributes: [ALIGN],
      example: `<h2>Our subjects</h2>
<h3>Computer Science</h3>
<p>We learn HTML, CSS and JavaScript.</p>
<h3>Mathematics</h3>
<p>We learn algebra and geometry.</p>`,
      uses: [
        'Sub-sections inside a bigger section',
        'Titles of cards or smaller blocks of content'
      ],
      tip: 'Do not skip levels just to get a smaller size. Go in order: `h1`, then `h2`, then `h3`.',
      quiz: {
        q: 'Which heading comes right after <h2> in size?',
        options: ['<h1>', '<h3>', '<h6>', '<head>'],
        answer: 1,
        explain: 'The six levels are h1, h2, h3, h4, h5 and h6, from biggest to smallest.'
      }
    },
    {
      id: 'h4',
      name: '<h4>',
      title: 'Heading level 4',
      category: 'headings',
      kind: 'paired',
      summary: 'A small heading for minor sections.',
      explanation: '`<h4>` is the fourth level of heading — smaller than `<h3>` and bigger than `<h5>`. It is useful for a small topic inside a sub-section.',
      syntax: '<h4> This is heading four. </h4>',
      attributes: [ALIGN],
      example: `<h3>Computer Science</h3>
<h4>HTML</h4>
<p>HTML gives a web page its structure.</p>
<h4>CSS</h4>
<p>CSS controls how the page looks.</p>`,
      uses: [
        'Minor sections inside an `<h3>` block',
        'Small labels above a paragraph or list'
      ],
      tip: 'If you want text that only looks smaller, use CSS `font-size` instead of choosing a deeper heading level.',
      quiz: {
        q: 'How many heading levels does HTML have?',
        options: ['Three', 'Four', 'Six', 'Ten'],
        answer: 2,
        explain: 'HTML has six heading levels: <h1> to <h6>.'
      }
    },
    {
      id: 'h5',
      name: '<h5>',
      title: 'Heading level 5',
      category: 'headings',
      kind: 'paired',
      summary: 'A very small heading.',
      explanation: '`<h5>` is the fifth level of heading. It is only a little bigger than normal text, so it is used for small sub-topics deep inside a long page.',
      syntax: '<h5> This is heading five. </h5>',
      attributes: [ALIGN],
      example: `<h4>Lab work</h4>
<h5>Experiment 1</h5>
<p>Write a page with a heading and a paragraph.</p>
<h5>Experiment 2</h5>
<p>Add an image and a link to the page.</p>`,
      uses: [
        'Small sub-topics in long documents',
        'Labels such as "Note" or "Example" above a short text'
      ],
      tip: 'Headings `<h5>` and `<h6>` are rarely needed. Most pages stop at `<h3>` or `<h4>`.',
      quiz: {
        q: 'Which heading is smaller: <h4> or <h5>?',
        options: ['<h4>', '<h5>', 'They are equal', 'Neither is a heading'],
        answer: 1,
        explain: '<h5> is one level below <h4>, so it is smaller.'
      }
    },
    {
      id: 'h6',
      name: '<h6>',
      title: 'Heading level 6',
      category: 'headings',
      kind: 'paired',
      summary: 'The smallest heading of all.',
      explanation: '`<h6>` is the **smallest** heading. It is still bold and still a heading, so screen readers treat it as the lowest-level heading in the page outline.',
      syntax: '<h6> This is heading six. </h6>',
      attributes: [ALIGN],
      example: `<h1>This is heading one.</h1>
<h2>This is heading two.</h2>
<h3>This is heading three.</h3>
<h4>This is heading four.</h4>
<h5>This is heading five.</h5>
<h6>This is heading six.</h6>`,
      uses: [
        'The lowest level of a long document outline',
        'Comparing heading sizes (as in this example)'
      ],
      tip: 'This example is the same table the reference material shows on . Change the text and watch the sizes stay the same.',
      quiz: {
        q: 'Which heading tag is the smallest?',
        options: ['<h1>', '<h6>', '<small>', '<h0>'],
        answer: 1,
        explain: '<h6> is the smallest of the six heading levels.'
      }
    }
  );
})(typeof globalThis !== 'undefined' ? globalThis : this);
