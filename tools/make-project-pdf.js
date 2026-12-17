#!/usr/bin/env node
/* Prints the project work to PDF and fills in the page numbers of the index.
   Needs Playwright (with Chromium) and pdfjs-dist:
     npm i --no-save playwright pdfjs-dist
     npx playwright install chromium
     node tools/make-project-pdf.js
   Steps: build the HTML -> print it -> read which page each heading starts on ->
   save tools/project-work-pages.json -> build the HTML again with the index filled
   in -> print again, until the index and the PDF agree (usually two rounds).
   The final PDF is written to project-work/HTML-Tags-Project-Work.pdf. */
'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const { chromium } = require('playwright');

const root = path.join(__dirname, '..');
const htmlFile = path.join(root, 'project-work', 'HTML-Tags-Project-Work.html');
const pdfFile = path.join(root, 'project-work', 'HTML-Tags-Project-Work.pdf');
const pagesFile = path.join(__dirname, 'project-work-pages.json');
const tempPdf = path.join(os.tmpdir(), 'project-work-pass.pdf');

function build() {
  execFileSync(process.execPath, [path.join(__dirname, 'build-project-work.js')], { stdio: 'inherit' });
}

function indexRows() {
  const html = fs.readFileSync(htmlFile, 'utf8');
  const rows = [];
  const re = /<tr(?: class="sub")?><td>([^<]+)<\/td><td>([^<]+)<\/td><td>([^<]*)<\/td><\/tr>/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    const sn = m[1];
    const topic = m[2].replace(/&amp;/g, '&');
    rows.push({ heading: sn + (sn.length > 2 ? '  ' : ' ') + (sn.length > 2 ? topic : topic.toUpperCase()), printed: m[3] });
  }
  return rows;
}

async function printPdf(browser, file) {
  const page = await browser.newPage();
  await page.goto('file://' + htmlFile, { waitUntil: 'load' });
  await page.waitForSelector('html[data-ready="1"]', { timeout: 15000 });
  await page.pdf({ path: file, format: 'A4', printBackground: true, preferCSSPageSize: true });
  await page.close();
}

async function loadPdfJs() {
  const { createRequire } = require('module');
  const { pathToFileURL } = require('url');
  const from = createRequire(path.join(process.cwd(), 'package.json'));
  let file;
  try {
    file = from.resolve('pdfjs-dist/legacy/build/pdf.mjs');
  } catch (error) {
    file = path.join(path.dirname(from.resolve('pdfjs-dist/package.json')), 'legacy', 'build', 'pdf.mjs');
  }
  return import(pathToFileURL(file).href);
}

async function pageTexts(file) {
  const pdfjs = await loadPdfJs();
  const data = new Uint8Array(fs.readFileSync(file));
  const doc = await pdfjs.getDocument({ data: data, disableFontFace: true, verbosity: 0 }).promise;
  const pages = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    pages.push(content.items.map(item => item.str).join(' '));
  }
  return pages;
}

const squash = text => text.replace(/\s+/g, '').toLowerCase();
const isIndexPage = text => squash(text).indexOf('sntopicpageno.') !== -1;

function measure(pages) {
  const numbers = {};
  const missing = [];
  indexRows().forEach(row => {
    const needle = squash(row.heading);
    const found = pages.findIndex(text => !isIndexPage(text) && squash(text).indexOf(needle) !== -1);
    if (found === -1) missing.push(row.heading);
    else numbers[row.heading] = found + 1;
  });
  if (missing.length) throw new Error('Could not find these headings in the PDF: ' + missing.join(' | '));
  return numbers;
}

(async () => {
  const browser = await chromium.launch();
  let pageCount = 0;
  let ok = false;
  for (let round = 1; round <= 4 && !ok; round++) {
    build();
    await printPdf(browser, tempPdf);
    const numbers = measure(await pageTexts(tempPdf));
    const printed = {};
    indexRows().forEach(row => { printed[row.heading] = row.printed; });
    ok = Object.keys(numbers).every(heading => String(numbers[heading]) === printed[heading]);
    fs.writeFileSync(pagesFile, JSON.stringify(numbers, null, 2) + '\n');
    pageCount = (await pageTexts(tempPdf)).length;
    console.log('Round ' + round + ': ' + pageCount + ' pages, index ' + (ok ? 'already correct' : 'updated'));
  }
  await browser.close();

  if (!ok) {
    fs.unlinkSync(tempPdf);
    console.error('The index and the PDF still disagree after 4 rounds.');
    process.exit(1);
  }
  fs.copyFileSync(tempPdf, pdfFile);
  fs.unlinkSync(tempPdf);
  console.log('Wrote ' + path.relative(root, pdfFile) + ' (' + pageCount + ' pages) and ' + path.relative(root, pagesFile));
})().catch(error => { console.error(error); process.exit(1); });
