#!/usr/bin/env node
/* Writes TAGS.md — the list of every tag in the playground, grouped by category.
   Run from the project folder:  node tools/build-tag-list.js */
'use strict';

const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const dataDir = path.join(root, 'js', 'data');
fs.readdirSync(dataDir).filter(f => f.endsWith('.js')).sort().forEach(f => require(path.join(dataDir, f)));
const DATA = globalThis.HTML_TAGS_DATA;

const KIND = { paired: 'Paired', empty: 'Empty', special: 'Special', attribute: 'Attribute', property: 'CSS property', selector: 'CSS selector', atrule: 'CSS @-rule', concept: 'Concept', 'function': 'Function', statement: 'Statement', method: 'Method', syntax: 'Syntax' };
const lines = [];
lines.push('# Every tag in the HTML Learning Playground');
lines.push('');
lines.push('Generated from `js/data/*.js` by `tools/build-tag-list.js`.');
lines.push('');
lines.push('Source: *Computer Science, Grade 9* (Curriculum Development Centre, Nepal), Chapter 4, book pages 92–123.');
lines.push('');
const book = DATA.tags.filter(t => !t.bonus).length;
const bonus = DATA.tags.length - book;
lines.push('**' + DATA.tags.length + ' entries**: ' + book + ' from the book and ' + bonus + ' bonus entries that are not in the book.');
lines.push('');
lines.push('"Retired" means the tag is no longer part of modern HTML; its lesson shows the CSS to use instead.');
lines.push('');

DATA.categories.forEach(cat => {
  const tags = DATA.tags.filter(t => t.category === cat.id);
  lines.push('## ' + cat.name + ' (' + tags.length + ')');
  lines.push('');
  lines.push('| Tag | Name | Type | In the book | What it does |');
  lines.push('| --- | --- | --- | --- | --- |');
  tags.forEach(tag => {
    const where = tag.bonus ? 'Bonus' : tag.book + (tag.legacy ? ' · Retired' : '');
    const cell = text => text.replace(/\|/g, '\\|').replace(/`/g, '');
    lines.push('| `' + tag.name + '` | ' + cell(tag.title) + ' | ' + KIND[tag.kind] + ' | ' + where + ' | ' + cell(tag.summary) + ' |');
  });
  lines.push('');
});

fs.writeFileSync(path.join(root, 'TAGS.md'), lines.join('\n'));
console.log('Wrote TAGS.md (' + DATA.tags.length + ' tags)');
