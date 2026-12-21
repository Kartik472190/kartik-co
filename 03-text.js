/* Tag data — Category 3: Text Formatting */
(function (root) {
  'use strict';
  const DATA = root.HTML_TAGS_DATA || (root.HTML_TAGS_DATA = { categories: [], tags: [] });

  DATA.categories.push({
    id: 'text',
    name: 'Text Formatting',
    icon: '<svg class="cat-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4Z"/><path d="m13.5 6.5 4 4"/></svg>',
    description: 'Paragraphs, line breaks, bold, italic, underline, superscript, subscript, lines and colour.'
  });

  DATA.tags.push(
    {
      id: 'comment',
      name: '<!-- -->',
      title: 'Comment',
      category: 'text',
      kind: 'special',
      summary: 'Adds a note in the source code that the browser does not show.',
      explanation: 'A comment lets you leave notes, explanations or reminders inside your HTML code. The browser ignores it, so nothing appears on the page — but anyone who reads the source sees it. A comment starts with `<!--` and ends with `-->`, and it can be on one line or spread over several lines.',
      syntax: '<!-- Your Comment Here...... -->',
      attributes: [],
      example: `<!-- This is a single-line comment: it is not shown on the page -->

<!--
  This comment has several lines.
  It is useful for longer explanations.
-->

<p>There are two types of comments:</p>
<p>1. Single-line comment<br>2. Multi-line comment</p>`,
      uses: [
        'Explaining what a part of the code does',
        'Leaving a reminder for yourself or your team',
        'Temporarily hiding a piece of code without deleting it'
      ],
      tip: 'The exclamation mark after the opening bracket is required: write `<!--`, not `<!-`.',
      quiz: {
        q: 'What does the browser do with an HTML comment?',
        options: ['Shows it in bold', 'Ignores it — it is not displayed', 'Shows it at the bottom of the page', 'Turns it into a heading'],
        answer: 1,
        explain: 'Comments are only for people reading the source code; the browser does not display them.'
      }
    },
    {
      id: 'p',
      name: '<p>',
      title: 'Paragraph',
      category: 'text',
      kind: 'paired',
      summary: 'Creates a paragraph of text.',
      explanation: 'A paragraph is a group of sentences about one topic. The browser adds a little space above and below it automatically, so you do not need blank lines. By default the text is aligned to the left. The reference material changes that with the `align` attribute; today we use CSS `text-align`.',
      syntax: '<p> This is a paragraph. </p>',
      attributes: [
        { name: 'align', values: 'LEFT | CENTER | RIGHT', desc: 'alignment of the paragraph (left by default).', modern: 'CSS `text-align: left | center | right`' }
      ],
      example: `<p>Nepal is a beautiful country. It has the highest mountain in the world.</p>
<p style="text-align: center;">This paragraph is centred with CSS.</p>
<p style="text-align: right;">This paragraph is right-aligned.</p>`,
      uses: [
        'The body text of articles, notes and stories',
        'Separating blocks of text with a small gap'
      ],
      tip: 'Pressing Enter inside a paragraph does **not** start a new line in the browser. Use `<br>` for a new line, or a new `<p>` for a new paragraph.',
      quiz: {
        q: 'Which CSS property replaces the old align attribute of a paragraph?',
        options: ['float', 'text-align', 'position', 'font-align'],
        answer: 1,
        explain: 'Use style="text-align: center;" instead of align="center".'
      }
    },
    {
      id: 'br',
      name: '<br>',
      title: 'Line break',
      category: 'text',
      kind: 'void',
      summary: 'Starts a new line without starting a new paragraph.',
      explanation: '`<br>` is an **void (unpaired) element**: it has no closing tag. Use it when the next words should start on a new line, for example in an address or a poem. It works like pressing Enter on your keyboard.',
      syntax: '<br>',
      attributes: [],
      example: `<p>
  Curriculum Development Centre<br>
  Sanothimi, Bhaktapur<br>
  Nepal
</p>`,
      uses: [
        'Addresses and signatures',
        'Poems and song lyrics',
        'Breaking a line without adding paragraph spacing'
      ],
      tip: 'Do not use `<br>` again and again to push content down the page — use CSS `margin` for that.',
      quiz: {
        q: 'What is special about the <br> tag?',
        options: ['It must be written in capitals', 'It is an empty tag with no closing tag', 'It makes text bold', 'It creates a new page'],
        answer: 1,
        explain: '<br> is a self-closing (empty) tag: nothing is written after it.'
      }
    },
    {
      id: 'nbsp',
      name: '&nbsp;',
      title: 'Non-breaking space',
      category: 'text',
      kind: 'special',
      summary: 'Adds an extra space that the browser will not remove.',
      explanation: 'HTML shows only **one** space between words, even if you type ten. `&nbsp;` (non-breaking space) forces one space to appear. Write it once for one space, twice for two spaces, and so on. It is a character entity, not a tag.',
      syntax: '&nbsp;',
      attributes: [],
      example: `<p>Typed spaces:      these collapse into one.</p>
<p>With entities:&nbsp;&nbsp;&nbsp;&nbsp;these spaces stay.</p>
<p>Name:&nbsp;Sita&nbsp;Sharma</p>`,
      uses: [
        'Keeping two words together on the same line (for example a number and its unit)',
        'Adding a small gap between words'
      ],
      tip: 'For a large gap, use CSS `margin` or `padding` instead of a long row of `&nbsp;`.',
      quiz: {
        q: 'What does &nbsp; do?',
        options: ['Starts a new paragraph', 'Adds one space that the browser keeps', 'Makes text bold', 'Inserts an image'],
        answer: 1,
        explain: '&nbsp; is a non-breaking space: one space that is not collapsed.'
      }
    },
    {
      id: 'b',
      name: '<b>',
      title: 'Bold text',
      category: 'text',
      kind: 'paired',
      summary: 'Makes text bold so that it stands out.',
      explanation: 'Text between `<b>` and `</b>` is shown in **bold**. Use it when you want words to catch the eye but the meaning of the sentence does not change — for example keywords, names or labels.',
      syntax: '<b> This text is bold. </b>',
      attributes: [],
      example: `<p><b>This text is bold.</b></p>
<p>Our school teaches <b>Computer Science</b> in Grade 9.</p>
<p><b>Some of the Heavenly Places of Nepal</b></p>`,
      uses: [
        'Keywords and important names',
        'Labels, product names and short titles'
      ],
      tip: 'For text that is really important (like a warning), professionals use `<strong>`; older examples use `<b>`.',
      quiz: {
        q: 'Which tag makes text bold?',
        options: ['<bold>', '<b>', '<i>', '<u>'],
        answer: 1,
        explain: '<b> ... </b> makes text bold.'
      }
    },
    {
      id: 'i',
      name: '<i>',
      title: 'Italic text',
      category: 'text',
      kind: 'paired',
      summary: 'Makes text slanted (italic).',
      explanation: 'Text between `<i>` and `</i>` is shown in italics (slanted). It is used for foreign words, book titles, technical terms or a word that is stressed in a different way.',
      syntax: '<i> This text is italicized. </i>',
      attributes: [],
      example: `<p><i>This text is italicized.</i></p>
<p>The word <i>computer</i> comes from a Latin word.</p>
<p>We read the reference material <i>Shirish ko Phool</i> in class.</p>`,
      uses: [
        'Book, film and song titles',
        'Foreign or technical words',
        'A word that needs gentle emphasis'
      ],
      tip: 'Italic text is slightly harder to read on screens, so use it for short pieces only.',
      quiz: {
        q: 'Which tag makes text italic?',
        options: ['<i>', '<b>', '<u>', '<slanted>'],
        answer: 0,
        explain: '<i> ... </i> makes text italic.'
      }
    },
    {
      id: 'u',
      name: '<u>',
      title: 'Underlined text',
      category: 'text',
      kind: 'paired',
      summary: 'Draws a line under the text.',
      explanation: 'Text between `<u>` and `</u>` is underlined. It is useful for words that are misspelt on purpose or for a line where someone should sign, but use it carefully: visitors may think underlined text is a link.',
      syntax: '<u> This text is underlined. </u>',
      attributes: [],
      example: `<p><u>This text is underlined.</u></p>
<p>Please <u>sign here</u> before leaving.</p>`,
      uses: [
        'A signature line',
        'Marking a word that needs attention'
      ],
      tip: 'Because links are underlined by default, avoid underlining ordinary text. For emphasis, prefer `<b>` or `<i>`.',
      quiz: {
        q: 'Which tag underlines text?',
        options: ['<line>', '<u>', '<b>', '<underline>'],
        answer: 1,
        explain: '<u> ... </u> underlines text.'
      }
    },
    {
      id: 'sup',
      name: '<sup>',
      title: 'Superscript',
      category: 'text',
      kind: 'paired',
      summary: 'Raises text above the line — for powers and ordinals.',
      explanation: 'Text between `<sup>` and `</sup>` is shown smaller and **raised** above the normal line. It is used for powers in mathematics (E = mc²), for ordinal numbers like 1st, and for footnote marks.',
      syntax: 'E = mc <sup> 2 </sup>',
      attributes: [],
      example: `<p>E = mc<sup>2</sup></p>
<p>10<sup>3</sup> = 1000</p>
<p>Nepal became a republic on 28<sup>th</sup> May 2008.</p>`,
      uses: [
        'Powers and exponents in maths and science',
        'Ordinal numbers such as 1st, 2nd, 3rd',
        'Footnote references'
      ],
      tip: 'The reference material writes `A<sup>2</sup> B <sup>2</sup>`. Try typing your own maths formula in the editor.',
      quiz: {
        q: 'How do you write "x squared" in HTML?',
        options: ['x <sub>2</sub>', 'x <sup>2</sup>', 'x <b>2</b>', 'x <top>2</top>'],
        answer: 1,
        explain: '<sup> raises the text, giving x².'
      }
    },
    {
      id: 'sub',
      name: '<sub>',
      title: 'Subscript',
      category: 'text',
      kind: 'paired',
      summary: 'Lowers text below the line — for chemical formulas.',
      explanation: 'Text between `<sub>` and `</sub>` is shown smaller and **lowered** below the normal line. It is used in chemical formulas such as H₂O and CO₂, and in mathematics for indices.',
      syntax: 'H <sub> 2 </sub> O',
      attributes: [],
      example: `<p>H<sub>2</sub>O</p>
<p>CO<sub>2</sub> is carbon dioxide.</p>
<p>a<sub>1</sub> + a<sub>2</sub> = a<sub>3</sub></p>`,
      uses: [
        'Chemical formulas',
        'Indices in mathematics',
        'Footnote numbers at the bottom of a word'
      ],
      tip: '`<sub>` lowers text, `<sup>` raises it. The two are easy to mix up — remember: **sub** = "below".',
      quiz: {
        q: 'Which tag writes the "2" in H₂O?',
        options: ['<sup>', '<sub>', '<small>', '<i>'],
        answer: 1,
        explain: '<sub> lowers the text below the line, giving H₂O.'
      }
    },
    {
      id: 'hr',
      name: '<hr>',
      title: 'Horizontal line',
      category: 'text',
      kind: 'empty',
      summary: 'Draws a horizontal line across the page to separate content.',
      explanation: '`<hr>` (horizontal rule) is a self-closing tag. It draws a line from left to right, like a ruler, to separate one block of content from the next. The reference material changes its look with the old `align`, `size`, `width` and `color` attributes; today the same things are done with CSS.',
      syntax: '<hr>',
      attributes: [
        { name: 'align', values: 'LEFT | CENTER | RIGHT', desc: 'position of the line (centre by default).', modern: 'CSS `margin-left` / `margin-right` (use `margin: 0 auto` to centre)' },
        { name: 'size', values: 'a number (pixels)', desc: 'thickness of the line.', modern: 'CSS `height`' },
        { name: 'width', values: 'pixels or percentage', desc: 'how long the line is.', modern: 'CSS `width`' },
        { name: 'color', values: 'colour name or #hex', desc: 'colour of the line.', modern: 'CSS `background-color` (with `border: none`)' }
      ],
      example: `<h2>About my school</h2>
<p>Our school was founded in 1985.</p>

<hr style="height: 3px; background-color: blue; border: none;">

<h2>Contact</h2>
<p>Visit us between 9 am and 4 pm.</p>`,
      uses: [
        'Separating two sections of a page',
        'A decorative divider under a heading'
      ],
      tip: 'To make the line visible and coloured with CSS, set `border: none` and give it a `height` and a `background-color`.',
      quiz: {
        q: 'What does the <hr> tag draw?',
        options: ['A new paragraph', 'A horizontal line', 'A table row', 'A hyperlink'],
        answer: 1,
        explain: '<hr> means horizontal rule — a line across the page.'
      }
    },
    {
      id: 'font',
      name: '<font>',
      title: 'Font (retired tag)',
      category: 'text',
      kind: 'paired',
      legacy: true,
      summary: 'Old tag that changed the face, size and colour of text. Retired — use CSS instead.',
      explanation: 'Older examples use `<font>` with `face`, `size` and `color` to style text. **`<font>` is no longer part of modern HTML.** The modern way is to put the text in a `<span>` (or style the whole paragraph) with CSS. The table shows what to write instead of each attribute.',
      syntax: '<font face="Arial" size="5" color="red"> text </font>',
      attributes: [
        { name: 'face', values: 'font name, e.g. "Times New Roman"', desc: 'sets the font family.', modern: 'CSS `font-family`' },
        { name: 'size', values: '1 to 7 (default 3)', desc: 'sets the size of the text.', modern: 'CSS `font-size` (for example `32px`)' },
        { name: 'color', values: 'colour name or #hex code', desc: 'sets the colour of the text.', modern: 'CSS `color`' }
      ],
      example: `<p>
  <span style="font-family: 'Times New Roman', serif; font-size: 32px; color: red;">
    Talent is not what you have, talent is what you do.
  </span>
</p>
<p style="font-family: Arial, sans-serif; font-size: 20px; color: #00cc00;">
  Green text in Arial.
</p>`,
      uses: [
        'Only for reading old websites and older websites',
        'In new pages, use CSS `font-family`, `font-size` and `color` instead'
      ],
      tip: 'Some common colour codes: `#FF0000` red, `#00CC00` green, `#0000FF` blue, `#800000` maroon, `#808080` gray. The six characters mean red, green and blue.',
      quiz: {
        q: 'The reference material writes <FONT color="Red">. What should you write in a new page?',
        options: ['<font color="Red"> again', '<span style="color: red;">', '<color>Red</color>', '<text red>'],
        answer: 1,
        explain: 'The font tag is retired. Use a span with the CSS color property.'
      }
    },
    {
      id: 'marquee',
      name: '<marquee>',
      title: 'Marquee (retired tag)',
      category: 'text',
      kind: 'paired',
      legacy: true,
      summary: 'Old tag that made text or images scroll across the page. Retired — use a CSS animation instead.',
      explanation: '`<marquee>` made text, images or graphics move or scroll on a page. **It is not part of modern HTML**, although browsers still display it. Today the same effect comes from a CSS animation: put the text in a `<div>`, hide what overflows, and move the inner `<span>` with `@keyframes`.',
      syntax: '<marquee behavior="scroll" direction="left"> text </marquee>',
      attributes: [
        { name: 'behavior', values: 'scroll | slide | alternate', desc: 'how the text moves.', modern: 'CSS `animation-iteration-count` (`infinite`, `1`) and `animation-direction: alternate`' },
        { name: 'direction', values: 'left | right | up | down', desc: 'direction of movement.', modern: 'CSS `transform: translateX()` / `translateY()` inside `@keyframes`' },
        { name: 'bgcolor', values: 'colour name or #hex', desc: 'background colour of the strip.', modern: 'CSS `background-color`' },
        { name: 'scrolldelay', values: 'milliseconds', desc: 'delay between each step.', modern: 'CSS `animation-duration` (bigger = slower)' },
        { name: 'height', values: 'pixels', desc: 'height of the scroll area.', modern: 'CSS `height`' },
        { name: 'width', values: 'pixels', desc: 'width of the scroll area.', modern: 'CSS `width`' }
      ],
      example: `<style>
  .marquee {
    overflow: hidden; white-space: nowrap;
    background: #ccff00; padding: 6px;
  }
  .marquee span {
    display: inline-block; padding-left: 100%;
    animation: slide 8s linear infinite;
  }
  .marquee .bounce {
    padding-left: 0;
    animation: bounce 2s ease-in-out infinite alternate;
  }
  @keyframes slide { to { transform: translateX(-100%); } }
  @keyframes bounce { to { transform: translateX(120px); } }
</style>

<div class="marquee">
  <span>I am a modern marquee - I scroll from right to left!</span>
</div>

<div class="marquee">
  <span class="bounce">I move right, then back again (alternate).</span>
</div>`,
      uses: [
        'News tickers and announcements — build them with a CSS animation',
        'Reading old pages that still use `<marquee>`'
      ],
      tip: 'Moving text is hard to read. Keep it short, slow, and do not make important information scroll.',
      quiz: {
        q: 'Which tag did the reference material use to create scrolling text or images?',
        options: ['<scroll>', '<animate>', '<marquee>', '<slide>'],
        answer: 2,
        explain: 'the reference material\'s answer is <marquee>. It is retired in modern HTML, so today we use a CSS animation.'
      }
    },
    {
      id: 'center',
      name: '<center>',
      title: 'Center (retired tag)',
      category: 'text',
      kind: 'paired',
      legacy: true,
      summary: 'Old tag that centred everything inside it. Retired — use CSS text-align: center.',
      explanation: 'Older examples use `<center>` in its table example. **`<center>` has been removed from modern HTML.** To centre text, put it in a container such as `<div>`, `<p>` or `<h3>` and give that container `text-align: center`.',
      syntax: '<center> ... </center>',
      attributes: [],
      example: `<div style="text-align: center;">
  <h3>Table without cellspacing</h3>
  <p>This text is centred the modern way.</p>
</div>`,
      uses: [
        'Only for reading old code',
        'Modern replacement: `text-align: center` on a container'
      ],
      tip: '`text-align: center` centres the **text** inside an element. To centre a whole block (like a table), use `margin: 0 auto`.',
      quiz: {
        q: 'The reference material writes <CENTER>Hello</CENTER>. What is the modern replacement?',
        options: ['<middle>Hello</middle>', '<div style="text-align: center;">Hello</div>', '<p align="middle">Hello</p>', '<center> is still the best way'],
        answer: 1,
        explain: 'The center tag is retired. Use CSS text-align: center on a container.'
      }
    },
    {
      id: 'span',
      name: '<span>',
      title: 'Inline container',
      category: 'text',
      bonus: true,
      kind: 'paired',
      summary: 'A small box inside a line of text, used to style a few words.',
      explanation: '**Bonus — additional.** `<span>` is an **inline** container: unlike `<div>`, it does not start a new line and takes only as much width as its content. It has no meaning by itself. Use it with `style` or `class` to change the look of a few words — it is the modern replacement for the retired `<font>` tag.',
      syntax: '<span style = "color: red;"> text </span>',
      attributes: [],
      example: `<p>Nepal is
  <span style="color: #c0392b; font-weight: bold;">beautiful</span>
  and welcoming.
</p>
<p>The price is
  <span style="background-color: #fef08a;">Rs. 500</span>
  only.
</p>`,
      uses: [
        'Styling a few words inside a sentence',
        'Marking a word so that JavaScript or CSS can find it',
        'The modern replacement for `<font>`'
      ],
      tip: '`<div>` is a block (it starts on a new line); `<span>` stays inside the line.',
      quiz: {
        q: 'How does <span> differ from <div>?',
        options: ['<span> stays inside the line; <div> starts a new line', '<span> makes text bold', '<div> cannot be styled', 'There is no difference'],
        answer: 0,
        explain: 'span is an inline container; div is a block-level container.'
      }
    }
  );
})(typeof globalThis !== 'undefined' ? globalThis : this);
