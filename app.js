/* HTML Learning Playground — application logic (no frameworks).
   Data comes from js/data/*.js; this file wires the tag list, the lesson panel,
   the code editor, the live preview, search, progress and the theme. */
(function () {
  'use strict';

  var DATA = window.HTML_TAGS_DATA || { categories: [], tags: [] };
  var TAGS = DATA.tags;
  var CATEGORIES = DATA.categories;
  var TAG_BY_ID = {};
  var CATEGORY_BY_ID = {};
  TAGS.forEach(function (tag) { TAG_BY_ID[tag.id] = tag; });
  CATEGORIES.forEach(function (cat) { CATEGORY_BY_ID[cat.id] = cat; });

  var SANDBOX_STARTER = [
    '<!DOCTYPE html>',
    '<html lang="en">',
    '<head>',
    '  <meta charset="UTF-8">',
    '  <title>My page</title>',
    '  <style>',
    '    body { font-family: Arial, sans-serif; }',
    '    h1 { color: #1e3a8a; }',
    '  </style>',
    '</head>',
    '<body>',
    '  <h1>My first web page</h1>',
    '  <p>Change this code and watch the output update.</p>',
    '  <ul>',
    '    <li>Try adding a heading</li>',
    '    <li>Try adding an image</li>',
    '  </ul>',
    '</body>',
    '</html>'
  ].join('\n');

  var KIND_LABEL = { paired: 'Paired tag', empty: 'Empty tag', special: 'Special', attribute: 'Attribute', property: 'CSS property', selector: 'CSS selector', atrule: 'CSS @-rule', concept: 'Concept', 'function': 'Function', statement: 'Statement', method: 'Method', syntax: 'Syntax' };

  /* ------------------------------------------------------------ storage */
  var store = {
    get: function (key, fallback) {
      try {
        var value = localStorage.getItem('hlp.' + key);
        return value === null ? fallback : value;
      } catch (error) { return fallback; }
    },
    set: function (key, value) {
      try { localStorage.setItem('hlp.' + key, value); } catch (error) { /* private mode / file:// */ }
    },
    remove: function (key) {
      try { localStorage.removeItem('hlp.' + key); } catch (error) { /* ignore */ }
    },
    getJson: function (key, fallback) {
      var raw = store.get(key, null);
      if (raw === null) return fallback;
      try {
        var parsed = JSON.parse(raw);
        return parsed === null ? fallback : parsed;
      } catch (error) { return fallback; }
    }
  };

  /* ------------------------------------------------------------ state */
  var state = {
    view: 'home',
    tagId: null,
    filter: store.get('filter', 'all'),
    query: '',
    learned: {},
    collapsed: {},
    layoutPref: store.get('layout', 'auto'),
    mobileTab: 'learn',
    autoRun: store.get('autorun', '1') !== '0',
    problemsOpen: false,
    baseline: '',
    issues: []
  };
  if (['all', 'book', 'bonus'].indexOf(state.filter) === -1) state.filter = 'all';
  if (['auto', 'split', 'stack', 'code', 'preview'].indexOf(state.layoutPref) === -1) state.layoutPref = 'auto';
  (store.getJson('learned', []) || []).forEach(function (id) { if (TAG_BY_ID[id]) state.learned[id] = true; });

  /* ------------------------------------------------------------ dom helpers */
  function $(id) { return document.getElementById(id); }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        var value = attrs[key];
        if (value === null || value === undefined || value === false) return;
        if (key === 'class') node.className = value;
        else if (key === 'text') node.textContent = value;
        else if (key === 'html') node.innerHTML = value; // only used with trusted, built-in markup (icons, highlighted code)
        else if (key.indexOf('on') === 0 && typeof value === 'function') node.addEventListener(key.slice(2), value);
        else node.setAttribute(key, value === true ? '' : value);
      });
    }
    append(node, children);
    return node;
  }

  function append(parent, children) {
    if (children === null || children === undefined || children === false) return;
    if (Array.isArray(children)) children.forEach(function (child) { append(parent, child); });
    else if (children instanceof Node) parent.appendChild(children);
    else parent.appendChild(document.createTextNode(String(children)));
  }

  function escapeRegExp(text) { return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  /* Tiny formatter for lesson text: `code` -> <code>, **bold** -> <strong>. */
  function richText(text) {
    var frag = document.createDocumentFragment();
    String(text).split(/(`[^`]+`|\*\*[^*]+\*\*)/g).forEach(function (part) {
      if (!part) return;
      if (part.length > 2 && part.charAt(0) === '`' && part.charAt(part.length - 1) === '`') {
        frag.appendChild(el('code', { text: part.slice(1, -1) }));
      } else if (part.length > 4 && part.slice(0, 2) === '**' && part.slice(-2) === '**') {
        frag.appendChild(el('strong', { text: part.slice(2, -2) }));
      } else {
        frag.appendChild(document.createTextNode(part));
      }
    });
    return frag;
  }

  /* Turns <tag> and <tag attr="x"> written in plain text into inline code. */
  function codeText(text) {
    var frag = document.createDocumentFragment();
    String(text).split(/(<[^<>]+>)/g).forEach(function (part) {
      if (!part) return;
      if (part.length > 2 && part.charAt(0) === '<' && part.charAt(part.length - 1) === '>') {
        frag.appendChild(el('code', { text: part }));
      } else {
        frag.appendChild(document.createTextNode(part));
      }
    });
    return frag;
  }

  function markedText(text, words) {
    var frag = document.createDocumentFragment();
    if (!words.length) { frag.appendChild(document.createTextNode(text)); return frag; }
    var pattern = new RegExp('(' + words.map(escapeRegExp).join('|') + ')', 'ig');
    var last = 0;
    var match;
    while ((match = pattern.exec(text)) !== null) {
      if (match.index > last) frag.appendChild(document.createTextNode(text.slice(last, match.index)));
      frag.appendChild(el('mark', { text: match[0] }));
      last = match.index + match[0].length;
      if (match[0].length === 0) pattern.lastIndex++;
    }
    if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
    return frag;
  }

  /* ------------------------------------------------------------ search */
  function plain(text) {
    return String(text).toLowerCase().replace(/[<>\/]/g, ' ').replace(/["'=]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function attributesText(tag) {
    return tag.attributes.map(function (a) { return a.name + ' ' + a.values + ' ' + a.desc; }).join(' ');
  }

  function searchFields(tag) {
    return {
      name: plain(tag.name),
      title: tag.title.toLowerCase(),
      summary: tag.summary.toLowerCase(),
      explanation: tag.explanation.toLowerCase(),
      attrs: attributesText(tag).toLowerCase(),
      uses: tag.uses.join(' ').toLowerCase(),
      category: (CATEGORY_BY_ID[tag.category] || { name: '' }).name.toLowerCase(),
      syntax: plain(tag.syntax)
    };
  }

  function scoreTag(tag, words) {
    var f = searchFields(tag);
    var all = [f.name, f.title, f.summary, f.explanation, f.attrs, f.uses, f.category, f.syntax].join(' ');
    if (!words.every(function (word) { return all.indexOf(word) !== -1; })) return 0;
    var score = 0;
    var nameWords = f.name.split(' ');
    words.forEach(function (word) {
      if (f.name === word) score += 100;
      else if (nameWords.indexOf(word) !== -1) score += 60;
      else if (f.name.indexOf(word) !== -1) score += 30;
      if (f.title.indexOf(word) !== -1) score += 20;
      if (f.attrs.split(/\s+/).indexOf(word) !== -1) score += 12;
      else if (f.attrs.indexOf(word) !== -1) score += 6;
      if (f.summary.indexOf(word) !== -1) score += 6;
      if (f.uses.indexOf(word) !== -1) score += 4;
      if (f.category.indexOf(word) !== -1) score += 3;
      if (f.explanation.indexOf(word) !== -1) score += 2;
    });
    return score;
  }

  function firstMatchIndex(text, words) {
    var lower = text.toLowerCase();
    var best = -1;
    words.forEach(function (word) {
      var index = lower.indexOf(word);
      if (index !== -1 && (best === -1 || index < best)) best = index;
    });
    return best;
  }

  function snippetFor(tag, words) {
    var fields = [tag.summary, 'Attributes: ' + attributesText(tag), tag.uses.join(' · '), tag.explanation];
    for (var i = 0; i < fields.length; i++) {
      var clean = fields[i].replace(/[`*]/g, '');
      var index = firstMatchIndex(clean, words);
      if (index === -1) continue;
      var start = Math.max(0, index - 36);
      var end = Math.min(clean.length, index + 96);
      return (start > 0 ? '…' : '') + clean.slice(start, end).trim() + (end < clean.length ? '…' : '');
    }
    return tag.summary;
  }

  function queryWords() {
    return plain(state.query).split(' ').filter(Boolean);
  }

  function matchesFilter(tag) {
    if (state.filter === 'book') return !tag.bonus;
    if (state.filter === 'bonus') return !!tag.bonus;
    return true;
  }

  /* ------------------------------------------------------------ elements */
  var els = {
    main: $('main'),
    home: $('homeView'),
    work: $('workView'),
    sidebar: $('sidebar'),
    backdrop: $('sidebarBackdrop'),
    menuBtn: $('menuBtn'),
    tagList: $('tagList'),
    search: $('searchInput'),
    searchClear: $('searchClear'),
    searchKbd: $('searchKbd'),
    tagName: $('tagName'),
    tagTitle: $('tagTitle'),
    tagSummary: $('tagSummary'),
    badgeKind: $('badgeKind'),
    badgeBook: $('badgeBook'),
    badgeBonus: $('badgeBonus'),
    badgeLegacy: $('badgeLegacy'),
    learnedBtn: $('learnedBtn'),
    backHomeBtn: $('backHomeBtn'),
    mobileTabs: $('mobileTabs'),
    learnPanel: $('learnPanel'),
    workspace: $('workspace'),
    editorRoot: $('editor'),
    runBtn: $('runBtn'),
    autoRunBtn: $('autoRunBtn'),
    resetBtn: $('resetBtn'),
    copyBtn: $('copyBtn'),
    downloadBtn: $('downloadBtn'),
    draftBadge: $('draftBadge'),
    cursorInfo: $('cursorInfo'),
    problemsToggle: $('problemsToggle'),
    problems: $('problems'),
    previewFrame: $('previewFrame'),
    preview: $('preview'),
    deviceBtn: $('deviceBtn'),
    openBtn: $('openBtn'),
    toast: $('toast'),
    themeBtn: $('themeBtn'),
    homeStats: $('homeStats'),
    catGrid: $('catGrid')
  };

  var editor = null;
  var preview = null;
  var runTimer = null;
  var saveTimer = null;
  var pendingSaveKey = null;
  var toastTimer = null;
  var mqNarrow = window.matchMedia('(max-width: 1099px)');
  var mqSmall = window.matchMedia('(max-width: 720px)');
  var mqWide = window.matchMedia('(min-width: 1640px)');

  /* ------------------------------------------------------------ toast */
  function hideToast() {
    clearTimeout(toastTimer);
    els.toast.hidden = true;
  }

  function showToast(message, options) {
    options = options || {};
    var toast = els.toast;
    toast.textContent = '';
    toast.appendChild(el('span', { class: 'toast-text', text: message }));
    if (options.action) {
      toast.appendChild(el('button', {
        type: 'button',
        class: 'toast-action',
        text: options.action,
        onclick: function () { hideToast(); if (options.onAction) options.onAction(); }
      }));
    }
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, options.duration || 3200);
  }

  /* ------------------------------------------------------------ sidebar */
  function tagItem(tag) {
    var item = el('button', {
      type: 'button',
      class: 'tag-item',
      'data-id': tag.id,
      title: tag.title
    });
    if (state.view === 'tag' && state.tagId === tag.id) item.setAttribute('aria-current', 'true');
    item.appendChild(el('code', { class: 'tag-item-name', text: tag.name }));
    item.appendChild(el('span', { class: 'tag-item-title', text: tag.title }));
    if (tag.bonus) item.appendChild(el('span', { class: 'tag-dot bonus', title: 'Additional topic' }));
    if (tag.legacy) item.appendChild(el('span', { class: 'tag-dot legacy', title: 'Retired tag' }));
    if (state.learned[tag.id]) item.appendChild(el('span', { class: 'tag-item-check', text: '✓', title: 'Learned' }));
    return item;
  }

  function resultItem(tag, words) {
    var item = el('button', { type: 'button', class: 'tag-item result-item', 'data-id': tag.id });
    if (state.view === 'tag' && state.tagId === tag.id) item.setAttribute('aria-current', 'true');
    item.appendChild(el('div', { class: 'result-row' }, [
      el('code', { class: 'tag-item-name', text: tag.name }),
      el('span', { class: 'tag-item-title', text: tag.title })
    ]));
    item.appendChild(el('span', { class: 'result-snippet' }, markedText(snippetFor(tag, words), words)));
    return item;
  }

  function renderSidebar() {
    var list = els.tagList;
    var previousScroll = list.scrollTop;
    list.textContent = '';
    var tags = TAGS.filter(matchesFilter);
    var words = queryWords();

    if (words.length) {
      var results = tags
        .map(function (tag) { return { tag: tag, score: scoreTag(tag, words) }; })
        .filter(function (entry) { return entry.score > 0; })
        .sort(function (a, b) { return b.score - a.score; });
      var head = el('div', { class: 'results-head' }, [
        el('strong', { text: String(results.length) }),
        ' ' + (results.length === 1 ? 'result' : 'results') + ' for “' + state.query.trim() + '” · ',
        el('button', { type: 'button', class: 'link-btn', text: 'clear', onclick: clearSearch })
      ]);
      list.appendChild(head);
      if (!results.length) {
        list.appendChild(el('div', { class: 'empty-state' }, [
          el('strong', { text: 'No tag matches that search.' }),
          el('br'),
          'Try a tag name (h1, table, input), what it does (bold, list, link) or an attribute (align, href).'
        ]));
      } else {
        results.forEach(function (entry) { list.appendChild(resultItem(entry.tag, words)); });
      }
      list.scrollTop = 0;
      return;
    }

    CATEGORIES.forEach(function (cat) {
      var catTags = tags.filter(function (tag) { return tag.category === cat.id; });
      if (!catTags.length) return;
      var learnedCount = catTags.filter(function (tag) { return state.learned[tag.id]; }).length;
      var details = el('details', { class: 'cat' });
      details.open = !state.collapsed[cat.id];
      details.addEventListener('toggle', function () { state.collapsed[cat.id] = !details.open; });
      details.appendChild(el('summary', { class: 'cat-summary' }, [
        el('span', { class: 'cat-icon', 'aria-hidden': 'true', html: cat.icon }),
        el('span', { text: cat.name }),
        el('span', { class: 'cat-count', text: learnedCount ? learnedCount + '/' + catTags.length : String(catTags.length) })
      ]));
      catTags.forEach(function (tag) { details.appendChild(tagItem(tag)); });
      list.appendChild(details);
    });

    if (!list.children.length) {
      list.appendChild(el('div', { class: 'empty-state', text: 'No tags in this filter.' }));
    }

    var active = list.querySelector('.tag-item[aria-current="true"]');
    if (active) {
      var parent = active.closest('details');
      if (parent) parent.open = true;
      if (active.offsetTop < previousScroll || active.offsetTop > previousScroll + list.clientHeight) {
        list.scrollTop = Math.max(0, active.offsetTop - list.clientHeight / 2);
      } else {
        list.scrollTop = previousScroll;
      }
    } else {
      list.scrollTop = previousScroll;
    }
  }

  function updateCounts() {
    $('countAll').textContent = String(TAGS.length);
    $('countBook').textContent = String(TAGS.filter(function (t) { return !t.bonus; }).length);
    $('countBonus').textContent = String(TAGS.filter(function (t) { return !!t.bonus; }).length);
    Array.prototype.forEach.call(document.querySelectorAll('.chip[data-filter]'), function (chip) {
      var active = chip.getAttribute('data-filter') === state.filter;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', String(active));
    });
  }

  /* ------------------------------------------------------------ progress */
  function learnedCount() { return Object.keys(state.learned).length; }

  function updateProgress() {
    var total = TAGS.length;
    var done = learnedCount();
    var percent = total ? Math.round((done / total) * 100) : 0;
    $('progressFill').style.width = percent + '%';
    $('progressFillSide').style.width = percent + '%';
    $('progressText').textContent = done + ' / ' + total;
    $('progressTextSide').textContent = done + ' of ' + total + ' learned';
  }

  function updateLearnedButton() {
    var done = !!state.learned[state.tagId];
    els.learnedBtn.setAttribute('aria-pressed', String(done));
    els.learnedBtn.textContent = done ? '✓ Learned' : 'Mark as learned';
  }

  function toggleLearned() {
    if (state.view !== 'tag' || !state.tagId) return;
    if (state.learned[state.tagId]) delete state.learned[state.tagId];
    else state.learned[state.tagId] = true;
    store.set('learned', JSON.stringify(Object.keys(state.learned)));
    updateLearnedButton();
    updateProgress();
    renderSidebar();
    var tag = TAG_BY_ID[state.tagId];
    showToast(state.learned[state.tagId]
      ? 'Marked ' + tag.name + ' as learned. ' + learnedCount() + ' of ' + TAGS.length + ' done.'
      : 'Removed the learned mark from ' + tag.name + '.');
  }

  /* ------------------------------------------------------------ home */
  function renderHome() {
    var bookCount = TAGS.filter(function (t) { return !t.bonus; }).length;
    var bonusCount = TAGS.length - bookCount;
    var stats = [
      [TAGS.length, 'tags to explore'],
      [CATEGORIES.length, 'categories'],
      [bookCount, 'core lesson tags'],
      [bonusCount, 'bonus tags']
    ];
    els.homeStats.textContent = '';
    stats.forEach(function (pair) {
      els.homeStats.appendChild(el('div', { class: 'stat' }, [el('strong', { text: String(pair[0]) }), el('span', { text: pair[1] })]));
    });

    els.catGrid.textContent = '';
    CATEGORIES.forEach(function (cat) {
      var catTags = TAGS.filter(function (tag) { return tag.category === cat.id; });
      if (!catTags.length) return;
      var done = catTags.filter(function (tag) { return state.learned[tag.id]; }).length;
      var card = el('button', { type: 'button', class: 'cat-card' }, [
        el('div', { class: 'cat-card-top' }, [
          el('span', { class: 'cat-card-icon', 'aria-hidden': 'true', html: cat.icon }),
          el('strong', { text: cat.name })
        ]),
        el('p', { text: cat.description }),
        el('span', { class: 'cat-card-meta', text: catTags.length + (catTags.length === 1 ? ' tag' : ' tags') + (done ? ' · ' + done + ' learned' : '') })
      ]);
      card.addEventListener('click', function () { goTag(catTags[0].id); });
      els.catGrid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------ lesson */
  function section(title, children) {
    return el('section', { class: 'lesson-section' }, [el('h2', { class: 'lesson-h', text: title })].concat(children));
  }

  function codeBlock(code, extraClass) {
    var pre = el('pre', { class: 'code-block' + (extraClass ? ' ' + extraClass : '') });
    pre.innerHTML = window.HtmlHighlight.highlight(code);
    return pre;
  }

  function attributeTable(attributes) {
    var showModern = attributes.some(function (a) { return !!a.modern; });
    var table = el('table', { class: 'attr-table' });
    var headRow = el('tr', {}, [el('th', { text: 'Attribute' }), el('th', { text: 'What it does' })]);
    if (showModern) headRow.appendChild(el('th', { text: 'Modern way' }));
    table.appendChild(el('thead', {}, headRow));
    var body = el('tbody');
    attributes.forEach(function (attr) {
      var row = el('tr', {}, [
        el('td', {}, el('code', { text: attr.name })),
        el('td', {}, [
          richText(attr.desc),
          attr.values ? el('span', { class: 'attr-values', text: 'Values: ' + attr.values }) : null
        ])
      ]);
      if (showModern) {
        var isCss = /^(CSS|Use)/.test(attr.modern || '');
        row.appendChild(el('td', {}, attr.modern
          ? el('span', { class: isCss ? 'attr-modern' : '' }, richText(attr.modern))
          : el('span', { class: 'lesson-note', text: 'Still valid' })));
      }
      body.appendChild(row);
    });
    table.appendChild(body);
    return el('div', { class: 'table-wrap' }, table);
  }

  function quizBox(tag) {
    var quiz = tag.quiz;
    var box = el('div', { class: 'quiz' });
    box.appendChild(el('p', { class: 'quiz-q' }, codeText(quiz.q)));
    var options = el('div', { class: 'quiz-options' });
    var feedback = el('p', { class: 'quiz-feedback', 'aria-live': 'polite' });
    quiz.options.forEach(function (option, index) {
      var button = el('button', { type: 'button', class: 'quiz-option' }, [
        el('span', { class: 'quiz-letter', 'aria-hidden': 'true', text: 'ABCD'.charAt(index) }),
        el('span', {}, codeText(option))
      ]);
      button.addEventListener('click', function () {
        var correct = index === quiz.answer;
        Array.prototype.forEach.call(options.children, function (child) {
          child.classList.remove('is-correct', 'is-wrong');
          child.disabled = false;
        });
        button.classList.add(correct ? 'is-correct' : 'is-wrong');
        feedback.className = 'quiz-feedback ' + (correct ? 'is-correct' : 'is-wrong');
        feedback.textContent = '';
        feedback.appendChild(el('strong', { text: correct ? 'Correct! ' : 'Not quite. ' }));
        if (correct) {
          feedback.appendChild(codeText(quiz.explain));
          Array.prototype.forEach.call(options.children, function (child) { child.disabled = true; });
        } else {
          feedback.appendChild(document.createTextNode('Try another answer.'));
        }
      });
      options.appendChild(button);
    });
    box.appendChild(options);
    box.appendChild(feedback);
    return box;
  }

  function lessonNav(tag) {
    var index = TAGS.indexOf(tag);
    var prev = TAGS[(index - 1 + TAGS.length) % TAGS.length];
    var next = TAGS[(index + 1) % TAGS.length];
    var prevBtn = el('button', { type: 'button', class: 'btn btn-ghost', title: 'Previous: ' + prev.title }, ['← ', prev.name]);
    var nextBtn = el('button', { type: 'button', class: 'btn btn-ghost', title: 'Next: ' + next.title }, [next.name, ' →']);
    prevBtn.addEventListener('click', function () { goTag(prev.id); });
    nextBtn.addEventListener('click', function () { goTag(next.id); });
    return el('nav', { class: 'lesson-nav', 'aria-label': 'Other tags' }, [prevBtn, nextBtn]);
  }

  function renderLesson(tag) {
    var panel = els.learnPanel;
    panel.textContent = '';
    panel.appendChild(section('What it does', [el('p', {}, richText(tag.explanation))]));
    panel.appendChild(section('Syntax', [codeBlock(tag.syntax)]));
    if (tag.attributes && tag.attributes.length) {
      panel.appendChild(section('Attributes', [attributeTable(tag.attributes)]));
    }
    panel.appendChild(section('Common use cases', [
      el('ul', { class: 'use-list' }, tag.uses.map(function (use) { return el('li', {}, richText(use)); }))
    ]));
    if (tag.tip) {
      panel.appendChild(el('div', { class: 'tip' }, [el('strong', { text: 'Tip' }), richText(tag.tip)]));
    }
    panel.appendChild(section('Quick check', [quizBox(tag)]));
    panel.appendChild(lessonNav(tag));
    panel.scrollTop = 0;
  }

  /* ------------------------------------------------------------ code + preview */
  function currentDraftKey() {
    return state.view === 'tag' ? 'draft.' + state.tagId : state.view === 'sandbox' ? 'draft.sandbox' : null;
  }

  function saveDraft(key) {
    if (!key) return;
    var code = editor.getValue();
    if (code === state.baseline) store.remove(key);
    else store.set(key, code);
  }

  function flushSave() {
    clearTimeout(saveTimer);
    saveTimer = null;
    if (pendingSaveKey) {
      if (pendingSaveKey === currentDraftKey()) saveDraft(pendingSaveKey);
      pendingSaveKey = null;
    }
  }

  function scheduleSave() {
    var key = currentDraftKey();
    if (!key) return;
    pendingSaveKey = key;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      saveTimer = null;
      if (pendingSaveKey === currentDraftKey()) saveDraft(pendingSaveKey);
      pendingSaveKey = null;
    }, 500);
  }

  function updateDraftBadge() {
    els.draftBadge.hidden = editor.getValue() === state.baseline;
  }

  function renderProblems() {
    var issues = state.issues;
    var errors = issues.filter(function (i) { return i.level === 'error' || i.level === 'warn'; }).length;
    var infos = issues.length - errors;
    var toggle = els.problemsToggle;
    toggle.classList.remove('is-ok', 'is-bad', 'is-info');
    if (errors) {
      toggle.textContent = '⚠ ' + errors + (errors === 1 ? ' problem' : ' problems');
      toggle.classList.add('is-bad');
    } else if (infos) {
      toggle.textContent = 'ℹ ' + infos + (infos === 1 ? ' hint' : ' hints');
      toggle.classList.add('is-info');
    } else {
      toggle.textContent = '✓ No problems';
      toggle.classList.add('is-ok');
    }
    var open = state.problemsOpen && issues.length > 0;
    toggle.setAttribute('aria-expanded', String(open));
    els.problems.hidden = !open;
    els.problems.textContent = '';
    if (open) {
      issues.forEach(function (issue) {
        els.problems.appendChild(el('div', { class: 'problem ' + issue.level }, [
          el('span', { class: 'problem-line', text: 'Line ' + issue.line }),
          el('span', { class: 'problem-text', text: issue.message })
        ]));
      });
    }
  }

  function runCode() {
    clearTimeout(runTimer);
    runTimer = null;
    var code = editor.getValue();
    preview.render(code);
    var issues = window.HtmlChecker.check(code);
    if (!code.trim()) {
      issues.push({ level: 'info', line: 1, message: 'The editor is empty — write some HTML and the output will appear here.' });
    }
    var hadProblems = state.issues.some(function (i) { return i.level !== 'info'; });
    state.issues = issues;
    var hasProblems = issues.some(function (i) { return i.level !== 'info'; });
    if (hasProblems && !hadProblems) state.problemsOpen = true;
    if (!hasProblems) state.problemsOpen = false;
    renderProblems();
  }

  function scheduleRun() {
    if (!state.autoRun) return;
    clearTimeout(runTimer);
    runTimer = setTimeout(runCode, 350);
  }

  function loadCode(code) {
    state.baseline = code;
    editor.setValue(code);
    updateDraftBadge();
    runCode();
  }

  function resetCode() {
    var original = state.view === 'tag' && TAG_BY_ID[state.tagId] ? TAG_BY_ID[state.tagId].example : SANDBOX_STARTER;
    var key = currentDraftKey();
    if (key) store.remove(key);
    clearTimeout(saveTimer);
    pendingSaveKey = null;
    loadCode(original);
    showToast('The original example is back.');
  }

  function copyCode() {
    var text = editor.getValue();
    var active = document.activeElement;
    function done() { showToast('Code copied to the clipboard.'); if (active && active.focus) active.focus(); }
    function fallback() {
      var temp = el('textarea', { 'aria-hidden': 'true' });
      temp.value = text;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (error) { ok = false; }
      document.body.removeChild(temp);
      if (ok) done(); else showToast('Could not copy automatically — select the code and press Ctrl + C.');
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }
  }

  function exportDocument() {
    var base = '';
    try { base = new URL('.', document.baseURI).href; } catch (error) { base = ''; }
    return window.HtmlPreview.buildDocument(editor.getValue(), {
      baseHref: base,
      inlineAssets: window.HtmlPreview.shouldInlineAssets()
    });
  }

  function downloadCode() {
    var name = state.view === 'tag' && state.tagId ? state.tagId.replace(/[^a-z0-9-]+/gi, '-') : 'my-page';
    var blob = new Blob([exportDocument()], { type: 'text/html;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var link = el('a', { href: url, download: 'html-playground-' + name + '.html' });
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
    showToast('Downloaded html-playground-' + name + '.html');
  }

  function openInNewTab() {
    var blob = new Blob([exportDocument()], { type: 'text/html;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    window.open(url, '_blank', 'noopener');
    setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
  }

  function onPreviewMessage(type, data) {
    if (type === 'link') {
      var href = String(data.href || '');
      var absolute;
      try { absolute = new URL(href, document.baseURI); } catch (error) { absolute = null; }
      var safe = absolute && (absolute.protocol === 'http:' || absolute.protocol === 'https:' || absolute.protocol === 'mailto:');
      if (safe && absolute.protocol === 'mailto:') {
        showToast('Email link: ' + href + ' — on a real page this opens your email program.', { duration: 5000 });
      } else if (safe) {
        showToast('Link clicked: ' + href + ' (the preview does not leave this page)', {
          action: 'Open',
          duration: 7000,
          onAction: function () { window.open(absolute.href, '_blank', 'noopener'); }
        });
      } else {
        showToast('This link points to “' + href + '”. It is not opened from the preview.', { duration: 5000 });
      }
    } else if (type === 'submit') {
      var fields = data.fields && data.fields.length ? data.fields.join(', ') : 'no fields';
      showToast('Form submitted (demo — nothing was sent). ' + data.method + ' → ' + data.action + ' · ' + fields, { duration: 7000 });
    } else if (type === 'error') {
      showToast('JavaScript error in the output: ' + data.message + (data.line ? ' (line ' + data.line + ')' : ''), { duration: 6000 });
    }
  }

  /* ------------------------------------------------------------ views */
  function showHome() {
    flushSave();
    hideToast();
    state.view = 'home';
    state.tagId = null;
    els.home.hidden = false;
    els.work.hidden = true;
    document.title = 'HTML Learning Playground · Grade 9 Computer Science';
    renderHome();
    renderSidebar();
    els.main.scrollTop = 0;
    window.scrollTo(0, 0);
  }

  function showTag(tag) {
    flushSave();
    hideToast();
    state.view = 'tag';
    state.tagId = tag.id;
    state.mobileTab = 'learn';
    els.home.hidden = true;
    els.work.hidden = false;
    els.work.classList.remove('is-sandbox');

    els.tagName.textContent = tag.name;
    els.tagTitle.textContent = tag.title;
    els.tagSummary.textContent = tag.summary;
    els.badgeKind.textContent = KIND_LABEL[tag.kind] || 'Tag';
    els.badgeBook.hidden = true;
    els.badgeBook.textContent = '';
    els.badgeBonus.hidden = !tag.bonus;
    els.badgeLegacy.hidden = !tag.legacy;
    els.learnedBtn.hidden = false;
    els.backHomeBtn.hidden = true;
    updateLearnedButton();
    document.title = tag.name + ' ' + tag.title + ' · HTML Learning Playground';

    renderLesson(tag);
    var draft = store.get('draft.' + tag.id, null);
    loadCode(draft !== null ? draft : tag.example);

    applyLayout();
    renderSidebar();
    els.main.scrollTop = 0;
    window.scrollTo(0, 0);
  }

  function showSandbox() {
    flushSave();
    hideToast();
    state.view = 'sandbox';
    state.tagId = null;
    state.mobileTab = 'code';
    els.home.hidden = true;
    els.work.hidden = false;
    els.work.classList.add('is-sandbox');

    els.tagName.textContent = 'Free code';
    els.tagTitle.textContent = 'Free code editor';
    els.tagSummary.textContent = 'Write any HTML here. The output updates while you type, and your work is saved in this browser.';
    els.badgeKind.textContent = 'Sandbox';
    els.badgeBook.hidden = true;
    els.badgeBonus.hidden = true;
    els.badgeLegacy.hidden = true;
    els.learnedBtn.hidden = true;
    els.backHomeBtn.hidden = false;
    document.title = 'Free code editor · HTML Learning Playground';

    var draft = store.get('draft.sandbox', null);
    loadCode(draft !== null ? draft : SANDBOX_STARTER);

    applyLayout();
    renderSidebar();
    els.main.scrollTop = 0;
    window.scrollTo(0, 0);
  }

  /* ------------------------------------------------------------ routing */
  function goTag(id) { window.location.hash = 'tag/' + encodeURIComponent(id); }
  function goSandbox() { window.location.hash = 'sandbox'; }
  function goHome() { window.location.hash = 'home'; }

  function route() {
    var hash = window.location.hash.replace(/^#\/?/, '');
    closeDrawer();
    if (hash === 'sandbox') { showSandbox(); return; }
    if (hash.indexOf('tag/') === 0) {
      var id = decodeURIComponent(hash.slice(4));
      if (TAG_BY_ID[id]) { showTag(TAG_BY_ID[id]); return; }
    }
    showHome();
  }

  /* ------------------------------------------------------------ layout, drawer, tabs */
  function applyLayout() {
    var small = mqSmall.matches;
    var layout;
    if (small) {
      if (state.view === 'sandbox' && state.mobileTab === 'learn') state.mobileTab = 'code';
      layout = state.mobileTab === 'preview' ? 'preview' : 'code';
    } else if (state.layoutPref === 'auto') {
      layout = mqWide.matches ? 'split' : 'stack';
    } else {
      layout = state.layoutPref;
    }
    els.workspace.setAttribute('data-layout', layout);
    els.work.setAttribute('data-tab', state.mobileTab);
    Array.prototype.forEach.call(document.querySelectorAll('.seg [data-layout]'), function (button) {
      var active = button.getAttribute('data-layout') === layout;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    Array.prototype.forEach.call(els.mobileTabs.querySelectorAll('[data-tab]'), function (button) {
      var active = button.getAttribute('data-tab') === state.mobileTab;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-selected', String(active));
    });
  }

  function openDrawer() {
    if (!mqNarrow.matches) return;
    els.sidebar.classList.add('is-open');
    els.backdrop.hidden = false;
    els.menuBtn.setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    els.sidebar.classList.remove('is-open');
    els.backdrop.hidden = true;
    els.menuBtn.setAttribute('aria-expanded', 'false');
  }

  function clearSearch() {
    state.query = '';
    els.search.value = '';
    els.searchClear.hidden = true;
    els.searchKbd.hidden = false;
    renderSidebar();
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    store.set('theme', theme);
    els.themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to the light theme' : 'Switch to the dark theme');
  }

  /* ------------------------------------------------------------ events */
  function bind() {
    // sidebar: filter chips, tag selection
    Array.prototype.forEach.call(document.querySelectorAll('.chip[data-filter]'), function (chip) {
      chip.addEventListener('click', function () {
        state.filter = chip.getAttribute('data-filter');
        store.set('filter', state.filter);
        updateCounts();
        renderSidebar();
      });
    });

    els.tagList.addEventListener('click', function (event) {
      var item = event.target.closest ? event.target.closest('.tag-item') : null;
      if (!item) return;
      if (mqNarrow.matches) {
        closeDrawer();
        if (state.query) clearSearch();
      }
      goTag(item.getAttribute('data-id'));
    });

    // search
    els.search.addEventListener('input', function () {
      state.query = els.search.value;
      var hasQuery = state.query.length > 0;
      els.searchClear.hidden = !hasQuery;
      els.searchKbd.hidden = hasQuery;
      renderSidebar();
      if (hasQuery && mqNarrow.matches && !els.sidebar.classList.contains('is-open')) openDrawer();
    });
    els.search.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') {
        var first = els.tagList.querySelector('.tag-item');
        if (first) {
          event.preventDefault();
          if (mqNarrow.matches) { closeDrawer(); clearSearch(); }
          goTag(first.getAttribute('data-id'));
        }
      } else if (event.key === 'Escape') {
        if (state.query) clearSearch(); else els.search.blur();
      }
    });
    els.searchClear.addEventListener('click', function () { clearSearch(); els.search.focus(); });

    // global keys
    document.addEventListener('keydown', function (event) {
      if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey) {
        var active = document.activeElement;
        var typing = active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable);
        if (!typing) { event.preventDefault(); els.search.focus(); els.search.select(); }
      } else if (event.key === 'Escape' && els.sidebar.classList.contains('is-open')) {
        closeDrawer();
      }
    });

    // drawer
    els.menuBtn.addEventListener('click', function () {
      if (els.sidebar.classList.contains('is-open')) closeDrawer(); else openDrawer();
    });
    els.backdrop.addEventListener('click', closeDrawer);
    var onMediaChange = function () {
      if (!mqNarrow.matches) closeDrawer();
      if (!mqSmall.matches) state.mobileTab = 'learn';
      applyLayout();
    };
    if (mqNarrow.addEventListener) {
      mqNarrow.addEventListener('change', onMediaChange);
      mqSmall.addEventListener('change', onMediaChange);
      mqWide.addEventListener('change', onMediaChange);
    } else {
      mqNarrow.addListener(onMediaChange);
      mqSmall.addListener(onMediaChange);
      mqWide.addListener(onMediaChange);
    }

    // header actions
    $('sandboxBtn').addEventListener('click', goSandbox);
    $('sidebarSandboxBtn').addEventListener('click', function () { closeDrawer(); goSandbox(); });
    $('homeSandboxBtn').addEventListener('click', goSandbox);
    $('startBtn').addEventListener('click', function () { if (TAGS.length) goTag(TAGS[0].id); });
    els.backHomeBtn.addEventListener('click', goHome);
    els.learnedBtn.addEventListener('click', toggleLearned);
    els.themeBtn.addEventListener('click', function () {
      setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    });
    $('resetProgressBtn').addEventListener('click', function () {
      if (!learnedCount()) { showToast('You have not marked any tag as learned yet.'); return; }
      if (window.confirm('Reset your progress? This removes all “learned” marks.')) {
        state.learned = {};
        store.remove('learned');
        updateProgress();
        updateLearnedButton();
        renderSidebar();
        renderHome();
        showToast('Progress reset.');
      }
    });

    // editor + preview
    editor.onChange(function () {
      updateDraftBadge();
      scheduleSave();
      scheduleRun();
    });
    editor.onCursor(function (info) {
      els.cursorInfo.textContent = 'Line ' + info.line + ', Column ' + info.column;
    });
    editor.onRun(runCode);

    els.runBtn.addEventListener('click', function () { runCode(); editor.focus(); });
    els.autoRunBtn.addEventListener('click', function () {
      state.autoRun = !state.autoRun;
      store.set('autorun', state.autoRun ? '1' : '0');
      els.autoRunBtn.setAttribute('aria-pressed', String(state.autoRun));
      if (state.autoRun) runCode();
      showToast(state.autoRun ? 'Auto-run is on: the output updates while you type.' : 'Auto-run is off: press Run (or Ctrl + Enter) to update the output.');
    });
    els.resetBtn.addEventListener('click', resetCode);
    els.copyBtn.addEventListener('click', copyCode);
    els.downloadBtn.addEventListener('click', downloadCode);
    els.openBtn.addEventListener('click', openInNewTab);
    els.problemsToggle.addEventListener('click', function () {
      state.problemsOpen = !state.problemsOpen;
      renderProblems();
    });
    els.deviceBtn.addEventListener('click', function () {
      var phone = !els.previewFrame.classList.contains('is-phone');
      els.previewFrame.classList.toggle('is-phone', phone);
      els.deviceBtn.setAttribute('aria-pressed', String(phone));
    });
    Array.prototype.forEach.call(document.querySelectorAll('.seg [data-layout]'), function (button) {
      button.addEventListener('click', function () {
        state.layoutPref = button.getAttribute('data-layout');
        store.set('layout', state.layoutPref);
        applyLayout();
      });
    });
    els.mobileTabs.addEventListener('click', function (event) {
      var button = event.target.closest ? event.target.closest('[data-tab]') : null;
      if (!button) return;
      state.mobileTab = button.getAttribute('data-tab');
      applyLayout();
    });

    window.addEventListener('hashchange', route);
    window.addEventListener('pagehide', flushSave);
  }

  /* ------------------------------------------------------------ init */
  function start() {
    editor = new window.CodeEditor(els.editorRoot);
    preview = new window.HtmlPreview.Preview(els.preview);
    preview.onMessage(onPreviewMessage);

    els.autoRunBtn.setAttribute('aria-pressed', String(state.autoRun));
    setTheme('dark');
    updateCounts();
    updateProgress();
    bind();
    route();
  }

  function boot() {
    // Opened from disk: load the embedded copies of the sample assets first, so the
    // sandboxed preview can show them (browsers block local files inside such a frame).
    if (window.location.protocol === 'file:' && !window.HTML_PLAYGROUND_ASSETS) {
      var script = document.createElement('script');
      script.src = 'js/assets-inline.js';
      script.onload = start;
      script.onerror = start;
      document.head.appendChild(script);
    } else {
      start();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
