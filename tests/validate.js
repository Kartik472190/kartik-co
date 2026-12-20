#!/usr/bin/env node
/* Dependency-free checks for the HTML Learning Playground.
   Run from the project folder:   node tests/validate.js
   (A real-browser test is described in README.md; this file checks the data,
   the example code, the checker, the highlighter and the page skeleton.) */
'use strict';

const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
let failures = 0;
function check(name, ok, detail) {
  if (!ok) {
    failures++;
    console.log('FAIL  ' + name + (detail !== undefined ? '  -> ' + detail : ''));
  }
}

/* ---------- load the data ---------- */
const dataDir = path.join(root, 'js', 'data');
const dataFiles = fs.readdirSync(dataDir).filter(f => f.endsWith('.js')).sort();
dataFiles.forEach(f => require(path.join(dataDir, f)));
const DATA = globalThis.HTML_TAGS_DATA;
const TAGS = DATA.tags;
const CATEGORIES = DATA.categories;
const { highlight } = require(path.join(root, 'js', 'highlight.js'));
const { check: checkHtml } = require(path.join(root, 'js', 'checker.js'));

/* ---------- tags ---------- */
const ids = new Set();
const categoryIds = new Set(CATEGORIES.map(c => c.id));
const kinds = ['paired', 'empty', 'special', 'attribute', 'property', 'selector', 'atrule', 'concept', 'function', 'statement', 'method', 'syntax'];
const problems = [];
function need(tag, ok, message) { if (!ok) problems.push(tag.id + ': ' + message); }

function tokenFor(name) {
  if (name.indexOf('<!--') === 0) return '<!--';
  if (name === 'style=""') return 'style="';
  const gt = name.indexOf('>');
  return gt === -1 ? name : name.slice(0, gt); // e.g. <html, <input type="radio"
}
function textOf(html) {
  return html.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}

TAGS.forEach(tag => {
  need(tag, typeof tag.id === 'string' && tag.id !== '', 'missing id');
  need(tag, !ids.has(tag.id), 'duplicate id');
  ids.add(tag.id);
  ['name', 'title', 'summary', 'explanation', 'syntax', 'example'].forEach(field => {
    need(tag, typeof tag[field] === 'string' && tag[field].trim() !== '', 'missing ' + field);
  });
  need(tag, categoryIds.has(tag.category), 'unknown category ' + tag.category);
  need(tag, kinds.indexOf(tag.kind) !== -1, 'unknown kind ' + tag.kind);
  need(tag, Array.isArray(tag.uses) && tag.uses.length >= 2, 'needs at least two use cases');
  need(tag, Array.isArray(tag.attributes), 'attributes must be an array');
  (tag.attributes || []).forEach(attr => {
    need(tag, attr.name && attr.desc, 'attribute needs a name and a description');
  });
  need(tag, !!tag.quiz && typeof tag.quiz.q === 'string' && Array.isArray(tag.quiz.options) && tag.quiz.options.length === 4, 'quiz needs a question and four options');
  need(tag, tag.quiz && Number.isInteger(tag.quiz.answer) && tag.quiz.answer >= 0 && tag.quiz.answer < 4, 'quiz answer must be 0–3');
  need(tag, tag.quiz && typeof tag.quiz.explain === 'string' && tag.quiz.explain !== '', 'quiz needs an explanation');
  if (tag.bonus) need(tag, !tag.book, 'bonus tag must not have a book page');
  else need(tag, /^p\. \d/.test(tag.book || ''), 'book tag needs a page reference');

  // the example must actually use the tag it teaches (retired tags are shown the modern way)
  const token = tokenFor(tag.name).toLowerCase();
  if (tag.legacy) {
    need(tag, /style="|<style/.test(tag.example), 'modernised example does not use CSS');
  } else {
    need(tag, tag.example.toLowerCase().indexOf(token) !== -1, 'example does not contain ' + token);
  }

  // the example must be clean according to the checker
  const issues = checkHtml(tag.example);
  need(tag, issues.length === 0, 'checker reports ' + JSON.stringify(issues));

  // highlighting must not change the text
  [tag.example, tag.syntax, tag.bookSyntax || ''].forEach(code => {
    const expected = code + (code.endsWith('\n') ? ' ' : '');
    need(tag, textOf(highlight(code)) === expected, 'highlighter changed the text of: ' + code.slice(0, 40));
  });

  // files used by the example must exist
  (tag.example.match(/assets\/[A-Za-z0-9._-]+/g) || []).forEach(file => {
    need(tag, fs.existsSync(path.join(root, file)), 'missing asset ' + file);
  });
});
check('all ' + TAGS.length + ' tag entries are complete and consistent', problems.length === 0, problems.join(' | '));

const bookCount = TAGS.filter(t => !t.bonus).length;
const bonusCount = TAGS.length - bookCount;
check('every category has at least one tag', CATEGORIES.every(c => TAGS.some(t => t.category === c.id)));
check('book and bonus tags are both present', bookCount > 0 && bonusCount > 0, bookCount + '/' + bonusCount);

/* ---------- every tag mentioned in the book is present ---------- */
const BOOK_TAGS = ['<!DOCTYPE html>', '<html>', '<head>', '<title>', '<body>', '<!-- -->', '<br>', '&nbsp;', '<p>',
  '<h1>', '<h2>', '<h3>', '<h4>', '<h5>', '<h6>', '<hr>', '<b>', '<i>', '<u>', '<sup>', '<sub>', '<font>', '<marquee>',
  '<center>', '<ul>', '<ol>', '<li>', '<dl>', '<dt>', '<dd>', '<a>', '<nav>', '<img>', '<table>', '<tr>', '<th>', '<td>',
  '<caption>', '<form>', '<input>', '<label>', '<textarea>', '<select>', '<option>', '<button>', '<div>', 'style=""'];
const names = new Set(TAGS.map(t => t.name));
const missing = BOOK_TAGS.filter(name => !names.has(name));
check('all ' + BOOK_TAGS.length + ' tags found in the book are included', missing.length === 0, missing.join(', '));

/* ---------- checker behaviour ---------- */
const cases = [
  ['<p>hi', 0], ['<b>hi</p>', 2], ['<p>hi</p></div>', 1], ['<!-- open', 1], ['<ul><li>a<li>b</ul>', 0],
  ['<table><tr><td>1<td>2<tr><td>3</table>', 0], ['<p>a<div>b</div>', 0], ['<p>a</p><p>b', 0],
  ['<ul><li>a<ul><li>b</li></ul></li><li>c</li></ul>', 0], ['<br>', 0], ['<div><span>x</div>', 1],
  ['<textarea><b>x</b></textarea>', 0], ['<select><option>a<option>b</select>', 0], ['<dl><dt>a<dd>b</dl>', 0],
  ['<b>bold <i>and italic</b> only</i>', 2]
];
const wrong = cases.filter(([code, expected]) => checkHtml(code).filter(i => i.level !== 'info').length !== expected);
check('checker: ' + cases.length + ' behaviour cases', wrong.length === 0, JSON.stringify(wrong));
const infos = checkHtml('<font color="red">x</font><img src="a.png">').filter(i => i.level === 'info').length;
check('checker: retired tags and missing alt are reported as hints', infos === 2, infos);

/* ---------- page skeleton ---------- */
const html = read('index.html');
const scriptSources = (html.match(/<script src="([^"]+)"/g) || []).map(s => s.slice(13, -1));
dataFiles.forEach(f => {
  const src = 'js/data/' + f;
  check('index.html loads ' + src, scriptSources.indexOf(src) !== -1);
});
scriptSources.concat(['css/styles.css']).forEach(file => {
  check('file exists: ' + file, fs.existsSync(path.join(root, file)));
});
const htmlIds = (html.match(/\sid="([^"]+)"/g) || []).map(s => s.slice(5, -1));
check('index.html has no duplicate ids', new Set(htmlIds).size === htmlIds.length);
const appIds = [...read('js/app.js').matchAll(/\$\('([A-Za-z]+)'\)/g)].map(m => m[1]);
const missingIds = [...new Set(appIds)].filter(id => htmlIds.indexOf(id) === -1);
check('every element id used by app.js exists in index.html', missingIds.length === 0, missingIds.join(', '));

/* ---------- inline assets (used when opened from disk) ---------- */
globalThis.window = globalThis;
require(path.join(root, 'js', 'assets-inline.js'));
const inline = globalThis.HTML_PLAYGROUND_ASSETS;
const assetFiles = fs.readdirSync(path.join(root, 'assets')).filter(f => /\.(svg|png|jpe?g|gif|mp3|ogg|mp4|webm)$/i.test(f));
check('assets-inline.js lists every asset file', assetFiles.every(f => inline[f] && inline[f].indexOf('data:') === 0), assetFiles.join(', '));

/* ---------- summary ---------- */
console.log('');
console.log('Tags: ' + TAGS.length + ' (' + bookCount + ' from the book, ' + bonusCount + ' bonus) in ' + CATEGORIES.length + ' categories');
CATEGORIES.forEach(cat => {
  const n = TAGS.filter(t => t.category === cat.id).length;
  console.log('  ' + String(n).padStart(2) + '  ' + cat.name + ' — ' + TAGS.filter(t => t.category === cat.id).map(t => t.name).join(' '));
});
console.log('');
if (failures) {
  console.log(failures + ' check(s) FAILED');
  process.exit(1);
}
console.log('All checks passed.');
