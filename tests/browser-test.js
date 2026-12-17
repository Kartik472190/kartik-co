#!/usr/bin/env node
/* Real-browser test for the HTML Learning Playground (uses Playwright + Chromium).
   From the project folder:
     npm i --no-save playwright && npx playwright install chromium
     node tests/browser-test.js                      (opens index.html from disk)
     node tests/browser-test.js http://localhost:8080/   (when a local server is running)
   Optional second argument: a folder to save screenshots into. */
const { chromium } = require('playwright');
const path = require('path');
const BASE = process.argv[2] || 'file://' + path.join(__dirname, '..', 'index.html');
const SHOTS = process.argv[3] || '';
let fails = 0;
function check(name, cond, detail) {
  if (!cond) fails++;
  console.log((cond ? 'PASS  ' : 'FAIL  ') + name + (!cond && detail !== undefined ? '  -> ' + JSON.stringify(detail) : ''));
}
async function shot(page, name) {
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name) });
}
async function frameEval(page, fn, arg) {
  let lastErr;
  for (let i = 0; i < 40; i++) {
    const frame = page.frames().find(f => f !== page.mainFrame());
    if (frame) { try { return await frame.evaluate(fn, arg); } catch (e) { lastErr = e; } }
    await page.waitForTimeout(75);
  }
  throw lastErr || new Error('preview frame not available');
}
const sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true });
  try { await context.grantPermissions(['clipboard-read', 'clipboard-write']); } catch (e) {}
  const page = await context.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('requestfailed', r => errors.push('requestfailed: ' + r.url() + ' ' + (r.failure() && r.failure().errorText)));

  await page.goto(BASE, { waitUntil: 'load' });
  await sleep(200);

  // ---------- home ----------
  check('home: stats 60/10/49/11', (await page.$$eval('.stat strong', e => e.map(x => x.textContent).join(','))) === '60,10,49,11');
  check('home: 10 category cards', (await page.$$eval('.cat-card', e => e.length)) === 10);
  check('home: category icons are SVG', (await page.$$eval('.cat-card svg.cat-svg', e => e.length)) === 10);
  check('sidebar: 60 tag items', (await page.$$eval('#tagList .tag-item', e => e.length)) === 60);
  check('sidebar: chips 60/49/11', (await page.$$eval('.chip span', e => e.map(x => x.textContent).join(','))) === '60,49,11');
  check('home: no horizontal overflow', await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
  await shot(page, 'home-1440.png');

  // ---------- every tag ----------
  const tags = await page.evaluate(() => HTML_TAGS_DATA.tags.map(t => ({ id: t.id, name: t.name, title: t.title, example: t.example, bonus: !!t.bonus, book: t.book, legacy: !!t.legacy })));
  const bad = [];
  for (const tag of tags) {
    await page.click('#tagList .tag-item[data-id="' + tag.id + '"]');
    await sleep(130);
    const r = await page.evaluate(() => ({
      name: document.getElementById('tagName').textContent,
      title: document.getElementById('tagTitle').textContent,
      code: document.getElementById('codeInput').value,
      problems: document.getElementById('problemsToggle').textContent,
      sections: Array.from(document.querySelectorAll('#learnPanel .lesson-h')).map(e => e.textContent),
      bookBadge: document.getElementById('badgeBook').hidden ? '' : document.getElementById('badgeBook').textContent,
      bonusBadge: !document.getElementById('badgeBonus').hidden,
      legacyBadge: !document.getElementById('badgeLegacy').hidden,
      current: document.querySelector('#tagList .tag-item[aria-current="true"]') && document.querySelector('#tagList .tag-item[aria-current="true"]').getAttribute('data-id'),
      hash: location.hash
    }));
    const problems = [];
    if (r.name !== tag.name) problems.push('name ' + r.name);
    if (r.title !== tag.title) problems.push('title ' + r.title);
    if (r.code !== tag.example) problems.push('code mismatch');
    if (r.problems !== '✓ No problems') problems.push('checker: ' + r.problems);
    for (const s of ['What it does', 'Syntax', 'Common use cases', 'Quick check']) if (!r.sections.includes(s)) problems.push('missing section ' + s);
    if (r.bookBadge !== (tag.book ? 'Book ' + tag.book : '')) problems.push('book badge ' + r.bookBadge);
    if (r.bonusBadge !== tag.bonus) problems.push('bonus badge');
    if (r.legacyBadge !== tag.legacy) problems.push('legacy badge');
    if (r.current !== tag.id) problems.push('sidebar current ' + r.current);
    if (r.hash !== '#tag/' + tag.id) problems.push('hash ' + r.hash);
    let body = '';
    try {
      body = await frameEval(page, () => ({ html: document.body.innerHTML.trim().length, text: document.body.innerText.trim().length, imgs: Array.from(document.images).map(i => i.complete && i.naturalWidth > 0), media: Array.from(document.querySelectorAll('audio,video')).map(m => ({ d: m.duration, r: m.readyState, err: m.error && m.error.code })) }));
    } catch (e) { problems.push('frame error ' + e.message); }
    if (typeof body === 'object') {
      if (!(body.html > 0)) problems.push('empty preview');
      if (body.imgs.some(ok => !ok)) problems.push('image not loaded');
      for (const m of body.media) if (!(m.d > 0) || m.err) problems.push('media not loaded ' + JSON.stringify(m));
    }
    if (problems.length) bad.push(tag.id + ': ' + problems.join('; '));
  }
  check('all ' + tags.length + ' tags: lesson, editor, checker and preview OK', bad.length === 0, bad);

  // ---------- search ----------
  await page.fill('#searchInput', 'bold');
  await sleep(80);
  let ids = await page.$$eval('#tagList .tag-item', e => e.map(x => x.getAttribute('data-id')));
  check('search "bold" finds <b> first', ids[0] === 'b', ids);
  check('search shows highlighted snippet', (await page.$$eval('#tagList mark', e => e.length)) > 0);
  await page.fill('#searchInput', 'h1');
  ids = await page.$$eval('#tagList .tag-item', e => e.map(x => x.getAttribute('data-id')));
  check('search "h1" finds h1', ids[0] === 'h1', ids);
  await page.fill('#searchInput', '<input type="radio">');
  ids = await page.$$eval('#tagList .tag-item', e => e.map(x => x.getAttribute('data-id')));
  check('search with angle brackets finds radio', ids.includes('input-radio'), ids);
  await page.fill('#searchInput', 'table border');
  ids = await page.$$eval('#tagList .tag-item', e => e.map(x => x.getAttribute('data-id')));
  check('search "table border" finds table first', ids[0] === 'table' && ids.includes('img'), ids);
  await page.fill('#searchInput', 'zzzqqq');
  check('search with no match shows empty state', (await page.$$eval('#tagList .empty-state', e => e.length)) === 1);
  await page.fill('#searchInput', 'marquee');
  await page.press('#searchInput', 'Enter');
  await sleep(150);
  check('search + Enter opens first result', (await page.textContent('#tagName')) === '<marquee>');
  await page.click('#searchClear');
  check('clear search restores full list', (await page.$$eval('#tagList .tag-item', e => e.length)) === 60);

  // ---------- editing, auto-run, drafts ----------
  await page.click('#tagList .tag-item[data-id="p"]');
  await sleep(150);
  await page.click('#codeInput');
  await page.keyboard.press('Control+A');
  await page.keyboard.type('<p style="color: red;">Edited in the test</p>');
  await sleep(650);
  let color = await frameEval(page, () => getComputedStyle(document.querySelector('p')).color);
  check('auto-run: preview updates after typing', color === 'rgb(255, 0, 0)', color);
  check('edited badge shown', await page.evaluate(() => !document.getElementById('draftBadge').hidden));
  check('no problems after valid edit', (await page.textContent('#problemsToggle')) === '✓ No problems');
  await page.reload({ waitUntil: 'load' });
  await sleep(300);
  check('draft survives reload', (await page.inputValue('#codeInput')).includes('Edited in the test'));
  check('route restored after reload', (await page.textContent('#tagName')) === '<p>');
  await page.click('#resetBtn');
  await sleep(200);
  const pTag = tags.find(t => t.id === 'p');
  check('reset restores the example', (await page.inputValue('#codeInput')) === pTag.example);
  check('edited badge hidden after reset', await page.evaluate(() => document.getElementById('draftBadge').hidden));

  // ---------- checker ----------
  await page.click('#codeInput');
  await page.keyboard.press('Control+A');
  await page.keyboard.type('<p>Hello <b>world</p>');
  await sleep(650);
  check('checker: reports a problem', (await page.textContent('#problemsToggle')).includes('1 problem'), await page.textContent('#problemsToggle'));
  check('checker: problems panel opens', await page.evaluate(() => !document.getElementById('problems').hidden));
  const msg = await page.textContent('#problems .problem-text');
  check('checker: message names <b>', msg.includes('<b>'), msg);
  await shot(page, 'checker.png');
  await page.click('#resetBtn');
  await sleep(200);
  check('checker: clean again after reset', (await page.textContent('#problemsToggle')) === '✓ No problems');

  // ---------- editor keys ----------
  await page.click('#codeInput');
  await page.keyboard.press('Control+A');
  await page.keyboard.type('  <p>x</p>');
  await page.keyboard.press('Tab');
  let v = await page.inputValue('#codeInput');
  check('Tab inserts two spaces', v.endsWith('  <p>x</p>  '), v);
  await page.keyboard.press('Control+A');
  await page.keyboard.type('    <p>x</p>');
  await page.keyboard.press('Home');
  await page.keyboard.press('End');
  await page.keyboard.press('Enter');
  v = await page.inputValue('#codeInput');
  check('Enter keeps indentation', v === '    <p>x</p>\n    ', JSON.stringify(v));
  await page.keyboard.press('Escape');
  check('Escape leaves the editor', await page.evaluate(() => document.activeElement.id !== 'codeInput'));
  await page.click('#resetBtn');
  await sleep(150);

  // ---------- auto-run off + Run button ----------
  await page.click('#autoRunBtn');
  await page.click('#codeInput');
  await page.keyboard.press('Control+A');
  await page.keyboard.type('<p>Manual run text</p>');
  await sleep(600);
  let txt = await frameEval(page, () => document.body.innerText);
  check('auto-run off: output unchanged', !txt.includes('Manual run text'), txt);
  await page.click('#runBtn');
  await sleep(250);
  txt = await frameEval(page, () => document.body.innerText);
  check('Run button updates output', txt.includes('Manual run text'), txt);
  await page.keyboard.press('Control+Enter');
  await sleep(100);
  await page.click('#autoRunBtn');
  await page.click('#resetBtn');
  await sleep(150);

  // ---------- quiz ----------
  await page.click('#learnPanel .quiz-option:nth-child(2)');
  check('quiz: correct answer gives feedback', (await page.textContent('#learnPanel .quiz-feedback')).startsWith('Correct!'), await page.textContent('#learnPanel .quiz-feedback'));
  await page.click('#tagList .tag-item[data-id="h1"]');
  await sleep(150);
  await page.click('#learnPanel .quiz-option:nth-child(1)');
  check('quiz: wrong answer gives feedback', (await page.textContent('#learnPanel .quiz-feedback')).startsWith('Not quite.'), await page.textContent('#learnPanel .quiz-feedback'));

  // ---------- learned + progress ----------
  await page.click('#learnedBtn');
  check('learned: progress text updates', (await page.textContent('#progressText')) === '1 / 60', await page.textContent('#progressText'));
  check('learned: sidebar tick', (await page.$$eval('#tagList .tag-item[data-id="h1"] .tag-item-check', e => e.length)) === 1);
  await page.reload({ waitUntil: 'load' });
  await sleep(300);
  check('learned: persists after reload', (await page.textContent('#progressText')) === '1 / 60');
  await page.click('#learnedBtn');
  check('learned: can be removed', (await page.textContent('#progressText')) === '0 / 60');

  // ---------- theme ----------
  await page.click('#themeBtn');
  check('theme: switches to dark', (await page.getAttribute('html', 'data-theme')) === 'dark');
  await page.reload({ waitUntil: 'load' });
  await sleep(300);
  check('theme: persists after reload', (await page.getAttribute('html', 'data-theme')) === 'dark');
  await shot(page, 'dark-1440.png');
  await page.click('#themeBtn');
  check('theme: switches back to light', (await page.getAttribute('html', 'data-theme')) === 'light');

  // ---------- layout ----------
  await page.click('#tagList .tag-item[data-id="table"]');
  await sleep(200);
  check('layout: default at 1440 is stack', (await page.getAttribute('#workspace', 'data-layout')) === 'stack');
  check('layout: editor visible, preview visible', await page.evaluate(() => { const e = document.querySelector('.pane-editor'), p = document.querySelector('.pane-preview'); return e.offsetParent !== null && p.offsetParent !== null && e.offsetWidth > 500; }));
  await page.click('.seg [data-layout="code"]');
  check('layout: code only hides preview', await page.evaluate(() => document.querySelector('.pane-preview').offsetParent === null && document.querySelector('.pane-editor').offsetParent !== null));
  await page.click('.seg [data-layout="preview"]');
  check('layout: output only hides editor', await page.evaluate(() => document.querySelector('.pane-editor').offsetParent === null && document.querySelector('.pane-preview').offsetParent !== null));
  await page.click('.seg [data-layout="split"]');
  check('layout: split shows both', await page.evaluate(() => document.querySelector('.pane-editor').offsetParent !== null && document.querySelector('.pane-preview').offsetParent !== null));
  await shot(page, 'split-1440.png');
  await page.click('.seg [data-layout="stack"]');
  await page.click('#deviceBtn');
  check('device: phone preview width 375', await page.evaluate(() => Math.round(document.getElementById('preview').getBoundingClientRect().width) === 375));
  await page.click('#deviceBtn');

  // ---------- preview bridge: links, bookmarks, forms ----------
  await page.click('#tagList .tag-item[data-id="a"]');
  await sleep(250);
  await frameEval(page, () => { document.querySelector('a[href^="https://www.ntb"]').click(); });
  await sleep(200);
  let toast = await page.textContent('#toast');
  check('link click shows a toast with the URL', toast.includes('https://www.ntb.gov.np'), toast);
  check('link click does not navigate the preview', await frameEval(page, () => !!document.querySelector('a[href^="https://www.ntb"]')));
  const before = await frameEval(page, () => { const h = document.getElementById('news'); const s = document.createElement('div'); s.style.height = '900px'; h.parentNode.insertBefore(s, h); return window.scrollY; });
  await frameEval(page, () => { document.querySelector('a[href="#news"]').click(); });
  await sleep(400);
  const scrolled = await frameEval(page, () => { const n = document.getElementById('news'); return { y: window.scrollY, top: n ? n.getBoundingClientRect().top : null, ih: innerHeight, url: location.href }; });
  check('bookmark link scrolls inside the preview', before === 0 && scrolled.y > 0 && scrolled.top !== null && scrolled.top >= 0 && scrolled.top < scrolled.ih, { before, scrolled });
  await page.click('#tagList .tag-item[data-id="form"]');
  await sleep(250);
  await frameEval(page, () => { document.querySelector('input[name="UserName"]').value = 'Sita'; document.querySelector('form').requestSubmit(); });
  await sleep(200);
  toast = await page.textContent('#toast');
  check('form submit shows a toast with the data', toast.includes('Form submitted') && toast.includes('UserName = Sita'), toast);
  await page.click('#tagList .tag-item[data-id="input"]');
  await sleep(250);
  await frameEval(page, () => { document.querySelector('input[name="UserName"]').value = 'Ram'; document.querySelector('input[type="reset"]').click(); });
  check('reset button clears the field', await frameEval(page, () => document.querySelector('input[name="UserName"]').value === ''));

  // ---------- sandbox ----------
  await page.click('#sandboxBtn');
  await sleep(250);
  check('sandbox: opens', (await page.textContent('#tagTitle')) === 'Free code editor');
  check('sandbox: learn panel hidden', await page.evaluate(() => document.getElementById('learnPanel').offsetParent === null));
  check('sandbox: starter page renders', (await frameEval(page, () => document.body.innerText)).includes('My first web page'));
  await page.click('#backHomeBtn');
  await sleep(150);
  check('sandbox: back to home', await page.evaluate(() => !document.getElementById('homeView').hidden && document.getElementById('workView').hidden));

  // ---------- filters ----------
  await page.click('.chip[data-filter="book"]');
  check('filter Book shows 49', (await page.$$eval('#tagList .tag-item', e => e.length)) === 49);
  await page.click('.chip[data-filter="bonus"]');
  check('filter Bonus shows 11', (await page.$$eval('#tagList .tag-item', e => e.length)) === 11);
  await page.click('.chip[data-filter="all"]');
  check('filter All shows 60', (await page.$$eval('#tagList .tag-item', e => e.length)) === 60);

  // ---------- routing ----------
  await page.evaluate(() => { location.hash = 'tag/does-not-exist'; });
  await sleep(150);
  check('unknown hash falls back to home', await page.evaluate(() => !document.getElementById('homeView').hidden));
  await page.evaluate(() => { location.hash = 'tag/ul'; });
  await sleep(200);
  check('hash routing opens a tag', (await page.textContent('#tagName')) === '<ul>');
  await page.click('#brandLink');
  await sleep(150);
  check('brand link goes home', await page.evaluate(() => !document.getElementById('homeView').hidden));

  // ---------- copy / download / new tab ----------
  await page.click('#startBtn');
  await sleep(250);
  await page.click('#copyBtn');
  await sleep(200);
  const clip = await page.evaluate(() => navigator.clipboard.readText().catch(e => 'ERR ' + e.message));
  check('copy puts the code on the clipboard', clip === tags[0].example, String(clip).slice(0, 60));
  const [download] = await Promise.all([page.waitForEvent('download'), page.click('#downloadBtn')]);
  check('download file name', download.suggestedFilename() === 'html-playground-doctype.html', download.suggestedFilename());
  const [popup] = await Promise.all([page.waitForEvent('popup'), page.click('#openBtn')]);
  await popup.waitForLoadState('load');
  check('new tab shows the page', (await popup.textContent('body')).includes('This page starts with a DOCTYPE declaration'));
  await popup.close();

  // ---------- sandbox security ----------
  const titleBefore = await page.title();
  await page.click('#codeInput');
  await page.keyboard.press('Control+A');
  await page.keyboard.type('<img src="x" onerror="parent.document.title=\'HACKED\'"><script>parent.document.title="HACKED2"</script>');
  await sleep(700);
  check('preview cannot change the parent page', (await page.title()) === titleBefore, await page.title());

  // ---------- keyboard shortcuts ----------
  await page.keyboard.press('Escape');
  await page.evaluate(() => document.activeElement.blur());
  await page.keyboard.press('/');
  check('"/" focuses the search box', await page.evaluate(() => document.activeElement.id === 'searchInput'));
  await page.keyboard.press('Escape');

  // ---------- wide screen ----------
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.evaluate(() => localStorage.removeItem('hlp.layout'));
  await page.reload({ waitUntil: 'load' });
  await sleep(300);
  await page.click('#tagList .tag-item[data-id="th"]');
  await sleep(250);
  check('1920: auto layout is split', (await page.getAttribute('#workspace', 'data-layout')) === 'split');
  await shot(page, 'split-1920.png');

  // ---------- medium screen ----------
  await page.setViewportSize({ width: 900, height: 800 });
  await sleep(250);
  check('900: menu button visible', await page.evaluate(() => getComputedStyle(document.getElementById('menuBtn')).display !== 'none'));
  check('900: sidebar hidden by default', await page.evaluate(() => !document.getElementById('sidebar').classList.contains('is-open')));
  await page.click('#menuBtn');
  await sleep(250);
  check('900: drawer opens', await page.evaluate(() => document.getElementById('sidebar').classList.contains('is-open')));
  await shot(page, 'medium-drawer.png');
  await page.click('#tagList .tag-item[data-id="ol"]');
  await sleep(250);
  check('900: drawer closes after choosing a tag', await page.evaluate(() => !document.getElementById('sidebar').classList.contains('is-open')));
  check('900: no horizontal overflow', await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), await page.evaluate(() => document.documentElement.scrollWidth));
  await shot(page, 'medium-tag.png');

  // ---------- phone ----------
  await page.setViewportSize({ width: 375, height: 667 });
  await sleep(250);
  check('375: no horizontal overflow (tag view)', await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), await page.evaluate(() => document.documentElement.scrollWidth));
  check('375: mobile tabs visible', await page.evaluate(() => getComputedStyle(document.getElementById('mobileTabs')).display === 'grid'));
  check('375: learn tab shows lesson, hides workspace', await page.evaluate(() => document.getElementById('learnPanel').offsetParent !== null && document.getElementById('workspace').offsetParent === null));
  await page.click('#mobileTabs [data-tab="code"]');
  await sleep(150);
  check('375: code tab shows editor only', await page.evaluate(() => document.querySelector('.pane-editor').offsetParent !== null && document.querySelector('.pane-preview').offsetParent === null && document.getElementById('learnPanel').offsetParent === null));
  await shot(page, 'phone-code.png');
  await page.click('#mobileTabs [data-tab="preview"]');
  await sleep(150);
  check('375: output tab shows preview only', await page.evaluate(() => document.querySelector('.pane-preview').offsetParent !== null && document.querySelector('.pane-editor').offsetParent === null));
  await shot(page, 'phone-output.png');
  await page.click('#menuBtn');
  await sleep(250);
  await page.fill('#searchInput', 'video');
  await sleep(150);
  ids = await page.$$eval('#tagList .tag-item', e => e.map(x => x.getAttribute('data-id')));
  check('375: search in drawer finds video', ids[0] === 'video', ids);
  await shot(page, 'phone-search.png');
  await page.press('#searchInput', 'Enter');
  await sleep(250);
  check('375: Enter opens the result and closes the drawer', await page.evaluate(() => !document.getElementById('sidebar').classList.contains('is-open') && document.getElementById('tagName').textContent === '<video>'));
  check('375: search cleared after choosing', (await page.inputValue('#searchInput')) === '');
  await page.evaluate(() => { location.hash = 'home'; });
  await sleep(250);
  check('375: home has no horizontal overflow', await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), await page.evaluate(() => document.documentElement.scrollWidth));
  await shot(page, 'phone-home.png');

  // ---------- errors ----------
  // The one error we expect is from the deliberate attack above: its broken image (…/x) cannot load.
  const realErrors = errors.filter(e => !/Blocked a frame with origin/.test(e) && !/\/x( |$)/.test(e));
  check('no console errors, page errors or failed requests', realErrors.length === 0, realErrors);

  await browser.close();
  console.log('\n' + (fails ? 'FAILED: ' + fails + ' check(s)' : 'ALL CHECKS PASSED') + '  [' + BASE + ']');
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error('TEST CRASH', e); process.exit(2); });
