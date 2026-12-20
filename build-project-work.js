#!/usr/bin/env node
/* Builds project-work/HTML-Tags-Project-Work.html:
   the whole playground written up as a school project work on A4 paper, in a
   handwriting-style font on ruled pages, ready to print (or to copy by hand).
   Run from the project folder:  node tools/build-project-work.js */
'use strict';

const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const dataDir = path.join(root, 'js', 'data');
fs.readdirSync(dataDir).filter(f => f.endsWith('.js')).sort().forEach(f => require(path.join(dataDir, f)));
const DATA = globalThis.HTML_TAGS_DATA;
const { highlight } = require(path.join(root, 'js', 'highlight.js'));

const fontBase64 = fs.readFileSync(path.join(root, 'assets', 'fonts', 'PatrickHand-Regular.woff2')).toString('base64');
const outDir = path.join(root, 'project-work');
const outFile = path.join(outDir, 'HTML-Tags-Project-Work.html');

const esc = text => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/* Lesson text uses `code` and **bold** markers; on paper they are plain words. */
const plain = text => String(text).replace(/`([^`]*)`/g, '$1').replace(/\*\*([^*]*)\*\*/g, '$1');
const KIND = { paired: 'Paired tag', empty: 'Empty tag', special: 'Special', attribute: 'Attribute', property: 'CSS property', selector: 'CSS selector', atrule: 'CSS @-rule', concept: 'Concept', 'function': 'Function', statement: 'Statement', method: 'Method', syntax: 'Syntax' };
const ascii = text => String(text).replace(/[–—]/g, '-').replace(/[“”]/g, '"').replace(/[‘’]/g, "'");

/* Example CSS is written for a whole page (body { ... }, table { ... }).
   Prefix every selector with the id of the output box so it cannot leak into the document. */
function scopeCss(css, scope) {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
  let out = '';
  let i = 0;
  while (i < clean.length) {
    const open = clean.indexOf('{', i);
    if (open === -1) break;
    const prelude = clean.slice(i, open).trim();
    let depth = 1;
    let j = open + 1;
    while (j < clean.length && depth) {
      if (clean[j] === '{') depth++;
      else if (clean[j] === '}') depth--;
      j++;
    }
    const body = clean.slice(open + 1, j - 1);
    if (/^@(keyframes|-webkit-keyframes)/.test(prelude)) out += prelude + '{' + body + '}';
    else if (/^@(media|supports)/.test(prelude)) out += prelude + '{' + scopeCss(body, scope) + '}';
    else if (prelude.charAt(0) === '@') out += prelude + '{' + body + '}';
    else {
      const selectors = prelude.split(',').map(s => s.trim()).filter(Boolean).map(s => {
        if (s === 'body' || s === 'html' || s === ':root') return '#' + scope;
        const m = /^(body|html)\s+([\s\S]+)$/.exec(s);
        return m ? '#' + scope + ' ' + m[2] : '#' + scope + ' ' + s;
      });
      out += selectors.join(',') + '{' + body + '}';
    }
    i = j;
  }
  return out;
}

const exampleStyles = [];

function renderOutput(tag) {
  let code = tag.example;
  let title = '';
  code = code.replace(/<title[^>]*>([\s\S]*?)<\/title>/gi, (m, t) => { title = t.trim(); return ''; });
  code = code.replace(/<style[^>]*>([\s\S]*?)<\/style>/gi, (m, css) => {
    exampleStyles.push(scopeCss(css, 'out-' + tag.id));
    return '';
  });
  code = code.replace(/<!DOCTYPE[^>]*>/gi, '').replace(/<\/?(html|head)\b[^>]*>/gi, '').replace(/<meta\b[^>]*>/gi, '');
  let bodyAttrs = '';
  code = code.replace(/<body\b([^>]*)>/i, (m, attrs) => { bodyAttrs = attrs; return ''; }).replace(/<\/body>/gi, '');
  code = code.replace(/^\s+/, '').replace(/\s+$/, '');
  const hasAudio = /<audio\b/i.test(code);
  const hasVideo = /<video\b/i.test(code);
  return '<div class="out" data-snap>' +
    '<div class="out-head"><span class="out-label">Output:</span>' +
    (title ? '<span class="out-tab">' + esc(title) + '</span>' : '') + '</div>' +
    '<div class="out-body" id="out-' + tag.id + '"' + bodyAttrs + '>' + code + '</div>' +
    (hasAudio ? '<p class="out-note">This is a sound player. Open the HTML Learning Playground to listen to it.</p>' : '') +
    (hasVideo ? '<p class="out-note">This is a video player; the picture above is shown before the video starts. Open the HTML Learning Playground to watch it.</p>' : '') +
    '</div>';
}

let counter = 0;
function renderTag(tag) {
  counter += 1;
  const meta = [tag.bonus ? 'Bonus tag (not in the book)' : 'Book ' + ascii(tag.book), KIND[tag.kind] || 'Tag'];
  if (tag.legacy) meta.push('Retired tag - the example uses CSS');
  const uses = tag.uses.map((use, i) => '(' + 'abcdefgh'.charAt(i) + ') ' + plain(use)).join('   ');
  return '<section class="tag" id="tag-' + tag.id + '">' +
    '<div class="tag-top">' +
    '<h2><span class="sn">' + counter + '.</span> <code class="tname">' + esc(tag.name) + '</code> - ' + esc(tag.title) + '</h2>' +
    '<p class="meta">' + esc(meta.join('   |   ')) + '</p>' +
    '<p><u>Explanation:</u> ' + esc(plain(tag.summary)) + '</p>' +
    '<p><u>Syntax:</u> <code class="syn">' + esc(ascii(tag.syntax)) + '</code></p>' +
    '<p><u>Example:</u></p>' +
    '<pre class="code' + (tag.example.split('\n').length > 14 ? ' dense" data-snap' : '"') + '>' + highlight(tag.example) + '</pre>' +
    '</div>' +
    '<div class="tag-bottom">' +
    renderOutput(tag) +
    '<p><u>Uses:</u> ' + esc(uses) + '</p>' +
    '</div>' +
    '</section>';
}

const bookCount = DATA.tags.filter(t => !t.bonus).length;
const bonusCount = DATA.tags.length - bookCount;

/* ------------------------------------------------------------ front matter */
const cover = `<section class="sheet cover" id="s-cover">
  <div class="cover-frame">
    <p class="cover-school">______________________________ School</p>
    <p class="cover-small">A</p>
    <p class="cover-big">PROJECT WORK</p>
    <p class="cover-small">ON</p>
    <p class="cover-title">HTML TAGS</p>
    <p class="cover-sub">Computer Science  |  Grade 9</p>
    <p class="cover-gap"></p>
    <p class="cover-label">Submitted by</p>
    <p>Name: ____________________________</p>
    <p>Class: 9 &nbsp;&nbsp; Roll No.: ________ &nbsp;&nbsp; Section: ______</p>
    <p class="cover-gap"></p>
    <p class="cover-label">Submitted to</p>
    <p>Name: ____________________________</p>
    <p>(Subject teacher)</p>
    <p class="cover-gap"></p>
    <p>Date: __________________</p>
  </div>
</section>`;

const certificate = `<section class="sheet" id="s-cert">
  <h1>CERTIFICATE</h1>
  <p class="para">This is to certify that ____________________________, a student of Class 9, Roll No. ________, of ____________________________ School, has successfully completed the project work entitled "HTML TAGS" in Computer Science under my guidance and supervision.</p>
  <p class="para">The work is original and has been done under my supervision. The candidate has fulfilled all the requirements of the project work.</p>
  <table class="plain sign">
    <tr><td>______________________</td><td>______________________</td></tr>
    <tr><td>Signature of the subject teacher</td><td>Signature of the principal</td></tr>
  </table>
  <p class="para">Date: __________________</p>
  <p class="para">School seal:</p>
</section>`;

const acknowledgement = `<section class="sheet" id="s-ack">
  <h1>ACKNOWLEDGEMENT</h1>
  <p class="para">I would like to express my sincere gratitude to my Computer Science teacher, ________________________, for the guidance and support given to me while doing this project work on HTML tags.</p>
  <p class="para">I am also thankful to my parents and friends for their help and encouragement.</p>
  <p class="para">This project work helped me to understand how web pages are made with HTML tags. I learned how to write HTML code, how to run it in a web browser and how to see the output of each tag.</p>
  <p class="para gap">Name: ____________________________</p>
  <p class="para">Class: 9 &nbsp;&nbsp; Roll No.: ________</p>
  <p class="para">Date: __________________</p>
</section>`;

/* Page numbers for the index. They are measured from the real PDF by
   tools/make-project-pdf.js and stored in tools/project-work-pages.json. */
let pageNumbers = {};
try {
  pageNumbers = JSON.parse(fs.readFileSync(path.join(__dirname, 'project-work-pages.json'), 'utf8'));
} catch (error) { /* not measured yet: the index stays blank */ }

const indexRows = [
  ['1.', 'Introduction', '1. INTRODUCTION'],
  ['2.', 'Objectives', '2. OBJECTIVES'],
  ['3.', 'Tools and materials', '3. TOOLS AND MATERIALS'],
  ['4.', 'Procedure', '4. PROCEDURE'],
  ['5.', 'HTML tags and their examples', '5. HTML TAGS AND THEIR EXAMPLES']
];
DATA.categories.forEach((cat, i) => indexRows.push(['5.' + (i + 1), cat.name, '5.' + (i + 1) + '  ' + cat.name]));
indexRows.push(['6.', 'Conclusion', '6. CONCLUSION']);
indexRows.push(['7.', 'Bibliography', '7. BIBLIOGRAPHY']);

const index = `<section class="sheet" id="s-index">
  <h1>INDEX</h1>
  <table class="index" data-snap>
    <tr><th>SN</th><th>Topic</th><th>Page No.</th></tr>
    ${indexRows.map(row => '<tr' + (row[0].length > 2 ? ' class="sub"' : '') + '><td>' + row[0] + '</td><td>' + esc(row[1]) + '</td><td>' + esc(pageNumbers[row[2]] || '') + '</td></tr>').join('\n    ')}
  </table>
</section>`;

const intro = `<section class="sheet" id="s-intro">
  <h1>1. INTRODUCTION</h1>
  <p class="para">HTML stands for HyperText Markup Language. It is the language used to create web pages. A web page is a text file with the extension .html or .htm. It is written in a text editor and opened in a web browser such as Chrome, Firefox or Safari.</p>
  <p class="para">A web page is made of HTML tags. A tag is a predefined command written inside angular brackets, for example &lt;p&gt;. The browser reads the tags and displays the content on the screen. HTML tags are not case sensitive.</p>
  <p class="para">This project work is based on Chapter 4 of the Computer Science book of Grade 9 (pages 92 to 123). It describes ${DATA.tags.length} entries: ${bookCount} tags and related items from the book and ${bonusCount} bonus tags that are not in the book. Every entry shows the explanation, the syntax, an example and the output of the example.</p>
  <h1>2. OBJECTIVES</h1>
  <p class="li">(a) To list all the HTML tags given in the Computer Science book of Grade 9.</p>
  <p class="li">(b) To understand the use of each tag and write its syntax.</p>
  <p class="li">(c) To write an example for each tag and see its output in a web browser.</p>
  <p class="li">(d) To group the tags into categories such as headings, text, lists, links, images, tables and forms.</p>
  <p class="li">(e) To build an interactive HTML Learning Playground in which each example can be edited and the output is shown live.</p>
</section>`;

const tools = `<section class="sheet" id="s-tools">
  <h1>3. TOOLS AND MATERIALS</h1>
  <p class="li">(a) A computer or a laptop.</p>
  <p class="li">(b) A text editor, such as Notepad, Notepad++ or VS Code.</p>
  <p class="li">(c) A web browser, such as Chrome, Firefox or Safari.</p>
  <p class="li">(d) The Computer Science book of Grade 9, Chapter 4.</p>
  <p class="li">(e) The HTML Learning Playground made for this project (HTML, CSS and JavaScript).</p>
  <h1>4. PROCEDURE</h1>
  <p class="li">(a) I read Chapter 4 of the book and collected every HTML tag mentioned in it.</p>
  <p class="li">(b) I grouped the tags into ten categories.</p>
  <p class="li">(c) For each tag I wrote a simple explanation, the syntax and the attributes given in the book.</p>
  <p class="li">(d) I wrote an example for each tag and ran it in the browser to see the output.</p>
  <p class="li">(e) The book uses some old tags and attributes, such as &lt;font&gt;, &lt;marquee&gt;, &lt;center&gt;, bgcolor and align. Modern HTML does not use them, so the examples here use CSS instead. The old way is also shown for reference.</p>
  <p class="li">(f) I built an interactive playground with a search box, a code editor, a live output and a checker for beginners.</p>
  <p class="li">(g) I tested every example and fixed the mistakes.</p>
</section>`;

const structureCode = `<!DOCTYPE html>
<html>
  <head>
    <title>Document</title>
  </head>
  <body>
    Content of the page
  </body>
</html>`;

const theory = `<section class="sheet" id="s-tags">
  <h1>5. HTML TAGS AND THEIR EXAMPLES</h1>
  <p class="para">There are two types of tags. <u>Paired tags</u> (container tags) have an opening tag and a closing tag, such as &lt;b&gt; and &lt;/b&gt;. <u>Empty tags</u> (unpaired tags) have no closing tag, such as &lt;br&gt; and &lt;img&gt;.</p>
  <p class="para">An attribute gives extra information to a tag. It is written inside the opening tag as name="value", for example &lt;p align="center"&gt;. Today the same thing is done with CSS: &lt;p style="text-align: center;"&gt;.</p>
  <p class="para">Every HTML document has the following structure:</p>
  <pre class="code">${highlight(structureCode)}</pre>
  <p class="para">The following pages show every tag with its explanation, syntax, an example and the output. The tags marked "Bonus" are not in the book.</p>
</section>`;

/* ------------------------------------------------------------ tag pages */
let tagPages = '';
DATA.categories.forEach((cat, i) => {
  const tags = DATA.tags.filter(t => t.category === cat.id);
  if (!tags.length) return;
  tagPages += '<div class="cat-start" id="cat-' + cat.id + '">' +
    '<h2 class="cat">5.' + (i + 1) + '  ' + esc(cat.name) + '</h2>' +
    '<p class="cat-desc">' + esc(cat.description) + '</p>' +
    renderTag(tags[0]) + '</div>\n';
  tags.slice(1).forEach(tag => { tagPages += renderTag(tag) + '\n'; });
});

const conclusion = `<section class="sheet" id="s-conclusion">
  <h1>6. CONCLUSION</h1>
  <p class="para">This project work was done to study the HTML tags given in the Computer Science book of Grade 9 and to show how each tag works.</p>
  <p class="para">While doing the project I learned the following:</p>
  <p class="li">(a) How a web page is structured with &lt;html&gt;, &lt;head&gt;, &lt;title&gt; and &lt;body&gt;.</p>
  <p class="li">(b) How to format text, make headings and lists, and add links and images.</p>
  <p class="li">(c) How to make tables and forms to collect information from the user.</p>
  <p class="li">(d) That some old tags such as &lt;font&gt;, &lt;marquee&gt; and &lt;center&gt; are retired, and that CSS is used in their place.</p>
  <p class="li">(e) How to write, run and check HTML code in a web browser.</p>
  <p class="para">I also built an interactive HTML Learning Playground in which every example can be edited and the output is shown live. In the future I would like to learn CSS and JavaScript to make complete websites.</p>
</section>`;

const bibliography = `<section class="sheet" id="s-biblio">
  <h1>7. BIBLIOGRAPHY</h1>
  <p class="li">1. Computer Science, Grade 9. Curriculum Development Centre, Sanothimi, Bhaktapur, Nepal. Chapter 4, pages 92 to 123.</p>
  <p class="li">2. HTML Learning Playground (the interactive version of this project work): html-playground/index.html</p>
  <p class="li">3. W3Schools, HTML Tutorial: https://www.w3schools.com/html/</p>
  <p class="li">4. MDN Web Docs, HTML: https://developer.mozilla.org/en-US/docs/Web/HTML</p>
</section>`;

const zlib = require('zlib');

/* Tiny PNG tiles for the ruled paper (10 px = 1 mm). They are used as repeating
   background images instead of CSS gradients, because gradients are not drawn
   reliably by every PDF viewer. */
function pngTile(width, height, isColored) {
  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = y * (width * 4 + 1) + 1 + x * 4;
      const colored = isColored(x, y);
      raw[i] = colored[0]; raw[i + 1] = colored[1]; raw[i + 2] = colored[2]; raw[i + 3] = 255;
    }
  }
  function chunk(type, data) {
    const length = Buffer.alloc(4);
    length.writeUInt32BE(data.length);
    const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(zlib.crc32(body) >>> 0);
    return Buffer.concat([length, body, crc]);
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width, 0);
  header.writeUInt32BE(height, 4);
  header[8] = 8; header[9] = 6; // 8-bit RGBA
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', header),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0))
  ]).toString('base64');
}
const RULE_TILE = pngTile(10, 70, (x, y) => (y >= 68 ? [185, 205, 240] : [255, 255, 255]));
const MARGIN_TILE = pngTile(2, 10, () => [229, 139, 139]);
const PAPER_BACKGROUND = `background-color: #fff;
  background-image: url(data:image/png;base64,${RULE_TILE}), url(data:image/png;base64,${MARGIN_TILE});
  background-size: 10mm var(--line), 0.5mm 10mm;
  background-position: 0 18mm, 14.5mm 0;
  background-repeat: repeat, repeat-y;`;

/* ------------------------------------------------------------ styles */
const css = `
@font-face {
  font-family: "Patrick Hand";
  src: url(data:font/woff2;base64,${fontBase64}) format("woff2");
  font-display: block;
}
@page {
  size: A4 portrait;
  margin: 18mm 16mm 16mm 22mm;
  @bottom-center {
    content: counter(page);
    font-family: "Patrick Hand", cursive;
    font-size: 12pt;
    color: #17328f;
  }
}
@page :first { @bottom-center { content: ""; } }

:root {
  --line: 7mm;
  --page: 263mm;
  --ink: #17328f;
  --ink-dark: #141414;
  --ink-soft: #6b78a6;
  --rule: #b9cdf0;
  --margin: #e58b8b;
  --hand: "Patrick Hand", "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive;
}
* { box-sizing: border-box; }
html { background: #cbd5e1; }
body {
  margin: 0;
  font-family: var(--hand);
  font-size: 13pt;
  line-height: var(--line);
  color: var(--ink);
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
}
p { margin: 0; }
u { text-decoration-thickness: 1.5px; text-underline-offset: 3px; }
code { font-family: var(--hand); }

.toolbar {
  position: sticky; top: 0; z-index: 5;
  display: flex; align-items: center; gap: 14px; flex-wrap: wrap;
  padding: 10px 18px;
  background: #0f172a; color: #f8fafc;
  font: 14px/1.4 system-ui, sans-serif;
}
.toolbar strong { font-size: 15px; }
.toolbar span { color: #cbd5e1; }
.toolbar button {
  margin-left: auto; padding: 7px 14px; border: 0; border-radius: 8px;
  background: #4f46e5; color: #fff; font: 600 14px system-ui, sans-serif; cursor: pointer;
}

/* One A4 sheet on screen: 210 x 297 mm with the page margins used for printing. */
.paper {
  position: relative;
  width: 210mm; min-height: 297mm;
  margin: 10mm auto;
  padding: 18mm 16mm 16mm 22mm;
  ${PAPER_BACKGROUND}
  box-shadow: 0 4px 18px rgba(15, 23, 42, 0.25);
}
.content {
  background-image: linear-gradient(to bottom, transparent calc(100% - 2px), #94a3b8 calc(100% - 2px));
  background-size: 100% var(--page);
}

.sheet { min-height: var(--page); break-after: page; }
.sheet:last-child { break-after: auto; }
h1 {
  margin: 0 0 var(--line);
  font-size: 19pt; line-height: calc(var(--line) * 2); font-weight: normal;
  text-align: center; text-decoration: underline; text-underline-offset: 4px;
  color: var(--ink-dark);
}
h2 { margin: 0; font-size: 15pt; line-height: var(--line); font-weight: normal; color: var(--ink-dark); }
.para { text-indent: 12mm; text-align: justify; }
.li { padding-left: 12mm; text-indent: -12mm; }
.gap { margin-top: var(--line); }

/* cover */
.cover-frame {
  height: 252mm; padding: 10mm 8mm;
  border: 4px double var(--ink); border-radius: 4px;
  background: #fff;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  text-align: center;
}
.cover-school { font-size: 15pt; color: var(--ink-dark); margin-bottom: var(--line); }
.cover-small { font-size: 14pt; }
.cover-big { font-size: 30pt; line-height: calc(var(--line) * 2); color: var(--ink-dark); letter-spacing: 2px; }
.cover-title { font-size: 34pt; line-height: calc(var(--line) * 2); color: var(--ink-dark); letter-spacing: 3px; text-decoration: underline; text-underline-offset: 6px; }
.cover-sub { font-size: 15pt; }
.cover-label { font-size: 15pt; color: var(--ink-dark); text-decoration: underline; text-underline-offset: 3px; }
.cover-gap { height: calc(var(--line) * 2); }

/* certificate */
table.plain { width: 100%; border-collapse: collapse; margin: calc(var(--line) * 2) 0 var(--line); }
table.plain td { text-align: center; vertical-align: bottom; }
table.sign td { width: 50%; }

/* index */
table.index { width: 100%; border-collapse: separate; border-spacing: 0; background: #fff; }
table.index th, table.index td { border: 1.5px solid var(--ink); padding: 0 3mm; line-height: var(--line); }
table.index th { font-weight: normal; color: var(--ink-dark); text-decoration: underline; text-underline-offset: 3px; }
table.index th:nth-child(1), table.index td:nth-child(1) { width: 18mm; text-align: center; }
table.index th:nth-child(3), table.index td:nth-child(3) { width: 26mm; text-align: center; }
table.index tr.sub td:nth-child(2) { padding-left: 9mm; }

/* tag entries */
.cat-start { display: flow-root; break-inside: avoid; }
h2.cat { font-size: 17pt; line-height: var(--line); text-decoration: underline; text-underline-offset: 4px; }
.cat-desc { color: var(--ink-soft); font-size: 12pt; }
.tag { break-inside: avoid; margin: 0 0 var(--line); }
.tag-top, .tag-bottom { break-inside: avoid; }
.tag .sn { color: var(--ink-dark); }
.tag .tname { font-size: 15pt; color: var(--ink-dark); background: #fff3a8; padding: 0 3px; border-radius: 3px; }
.tag .meta { font-size: 11.5pt; color: var(--ink-soft); }
.tag .syn { background: #fff3a8; padding: 0 3px; border-radius: 3px; }
pre.code {
  margin: 0; padding: 0 0 0 6mm;
  border-left: 2px solid var(--ink);
  font-family: var(--hand); font-size: 12pt; line-height: var(--line);
  white-space: pre; overflow: hidden; color: var(--ink);
}
pre.code span { color: inherit; }
pre.code .tok-comment { color: var(--ink-soft); }
/* Long examples are written in a smaller hand, four lines to three ruled lines. */
pre.code.dense { font-size: 11pt; line-height: calc(var(--line) * 0.75); background: #fff; }

/* output box: the example as a browser shows it */
.out { margin: 0; }
.out-head { display: flex; align-items: flex-end; gap: 6mm; }
.out-label { font-size: 11.5pt; color: var(--ink-soft); }
.out-tab {
  padding: 0 5mm; border: 1px solid #94a3b8; border-bottom: 0; border-radius: 5px 5px 0 0;
  background: #f1f5f9; color: #334155;
  font: 9pt/1.5 "Times New Roman", Times, serif;
}
.out-body {
  display: flow-root;
  border: 1.5px solid var(--ink); padding: 2mm 3mm;
  background: #fff; color: #000;
  font: 11pt/1.3 "Times New Roman", Times, serif;
}
.out-body h1 { font: bold 20pt/1.2 "Times New Roman", Times, serif; text-align: left; text-decoration: none; color: #000; margin: 0 0 4px; }
.out-body h2 { font: bold 16pt/1.2 "Times New Roman", Times, serif; color: #000; margin: 0 0 4px; }
.out-body h3 { font: bold 13pt/1.2 "Times New Roman", Times, serif; margin: 0 0 4px; }
.out-body p { margin: 0 0 6px; }
.out-body img, .out-body video { max-width: 100%; }
.out-body img { max-height: 30mm; }
.out-body * { animation: none !important; }
/* On paper a video is shown as its poster picture; the player's overlay is hidden
   because its translucent shading is not drawn reliably by all PDF viewers. */
.out-body video::-webkit-media-controls, .out-body video::-webkit-media-controls-panel { display: none; }
.out-body video::-moz-media-controls { display: none; }
#out-marquee .marquee span { padding-left: 0; }
.out-note { font-size: 11pt; color: var(--ink-soft); }

@media print {
  html {
    ${PAPER_BACKGROUND}
  }
  .toolbar { display: none; }
  .paper { width: auto; min-height: 0; margin: 0; padding: 0; box-shadow: none; background: none; }
  .content { background: none; }
}
`;

const script = `
(function () {
  var content = document.getElementById('content');
  var MM = 96 / 25.4;
  function lineHeight() { return parseFloat(getComputedStyle(document.body).lineHeight); }

  // Blocks with their own borders (output boxes, the index table) are not a whole number
  // of ruled lines tall. Add a little space under them so the writing that follows
  // continues on the ruled lines.
  function snapToLines() {
    var line = lineHeight();
    var top = content.getBoundingClientRect().top;
    Array.prototype.forEach.call(document.querySelectorAll('[data-snap]'), function (box) {
      box.style.marginBottom = '0px';
      var rest = (box.getBoundingClientRect().bottom - top) % line;
      box.style.marginBottom = (rest > 0.5 ? line - rest : 0) + 'px';
    });
  }

  // Measure only after the handwriting font and the example images are really in
  // place, otherwise the spacing would be worked out with the wrong sizes.
  var pending = 2;
  function done() {
    pending -= 1;
    if (pending > 0) return;
    snapToLines();
    document.documentElement.setAttribute('data-ready', '1');
  }
  if (document.fonts && document.fonts.load) document.fonts.load('13pt "Patrick Hand"').then(done, done);
  else done();
  if (document.readyState === 'complete') done();
  else window.addEventListener('load', done);
  Array.prototype.forEach.call(document.images, function (image) {
    if (!image.complete) image.addEventListener('load', snapToLines);
  });

  var printButton = document.getElementById('printBtn');
  if (printButton) printButton.addEventListener('click', function () { window.print(); });
})();
`;

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>HTML Tags - Project Work (A4)</title>
<base href="../">
<style>${css}</style>
<style>${exampleStyles.join('\n')}</style>
</head>
<body>
<div class="toolbar">
  <strong>HTML Tags - Project Work (A4)</strong>
  <span>To print: paper size A4, scale 100%, "Background graphics" switched on.</span>
  <button type="button" id="printBtn">Print / Save as PDF</button>
</div>
<div class="paper">
  <div class="content" id="content">
${cover}
${certificate}
${acknowledgement}
${index}
${intro}
${tools}
${theory}
${tagPages}${conclusion}
${bibliography}
  </div>
</div>
<script>${script}</script>
</body>
</html>
`;

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, html);
console.log('Wrote ' + path.relative(root, outFile) + ' (' + Math.round(html.length / 1024) + ' KB, ' + counter + ' tag entries)');
