/* Tag data — Category 18: DOM & Events
   Making pages interactive: selecting and changing elements, handling
   events, timers and storage. */
(function (root) {
  'use strict';
  const DATA = root.HTML_TAGS_DATA || (root.HTML_TAGS_DATA = { categories: [], tags: [] });

  DATA.categories.push({
    id: 'js-dom',
    name: 'DOM & Events',
    icon: '<svg class="cat-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 3.5 18.5 12l-6.2 1.6L10 20.5 5.5 3.5Z"/><path d="m13.5 15.5 4.5 4.5"/></svg>',
    description: 'Select and change elements, react to clicks and keys, use timers and storage.'
  });

  DATA.tags.push(
    {
      id: 'js-dom-select',
      name: 'querySelector',
      title: 'Selecting elements',
      category: 'js-dom',
      bonus: true,
      kind: 'method',
      summary: 'Grabs elements from the page by id, class or tag.',
      explanation: '**Bonus — additional.** The **DOM** (Document Object Model) is the tree of objects the browser builds from your HTML. To work with an element, first select it: `document.getElementById("box")` for one id, `querySelector` for the first match of any CSS selector, and `querySelectorAll` for every match — it returns a list you can loop over.',
      syntax: 'const box = document.querySelector(".card");   const all = document.querySelectorAll("li");',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Selecting elements</title>
  <style>
    .card { background-color: #e0e7ff; padding: 8px; border-radius: 6px; margin-bottom: 6px; }
  </style>
</head>
<body>
  <div class="card" id="first">First card</div>
  <div class="card">Second card</div>
  <ul>
    <li>Item one</li>
    <li>Item two</li>
    <li>Item three</li>
  </ul>
  <p id="out">…</p>

  <script>
    // by id, by selector, and every match
    const first = document.getElementById('first');
    const card = document.querySelector('.card');
    const items = document.querySelectorAll('li');

    document.getElementById('out').innerHTML =
      'getElementById: ' + first.textContent + '<br>' +
      'querySelector: ' + card.textContent + '<br>' +
      'querySelectorAll: ' + items.length + ' list items, second is "' +
      items[1].textContent + '"';
  </script>
</body>
</html>`,
      uses: [
        'Grabbing the element a button should change',
        'Collecting every list item or table cell',
        'Finding elements inside a component with one selector'
      ],
      tip: 'Put the `<script>` at the end of the body (or wait for `DOMContentLoaded`) — selecting an element before it exists returns null and the next line crashes.',
      quiz: {
        q: 'Which method returns every element matching a CSS selector?',
        options: ['querySelector', 'querySelectorAll', 'getElementById', 'find'],
        answer: 1,
        explain: 'querySelector returns the first match; querySelectorAll returns a list of all matches.'
      }
    },
    {
      id: 'js-dom-change',
      name: 'textContent',
      title: 'Changing the page',
      category: 'js-dom',
      bonus: true,
      kind: 'method',
      summary: 'Updates text, HTML, styles and classes of an element.',
      explanation: '**Bonus — additional.** Once you hold an element, you can change it. `textContent` swaps the plain text safely, `innerHTML` parses markup (never with untrusted input), `element.style.color` sets one CSS property, and `classList.add / remove / toggle` manages CSS classes — the cleanest way to restyle from script.',
      syntax: 'el.textContent = "Hi";   el.classList.toggle("active");   el.style.color = "red";',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Changing elements</title>
  <style>
    .box { padding: 10px; border-radius: 6px; background-color: #f1f5f9; }
    .highlight { background-color: #fef3c7; font-weight: bold; }
  </style>
</head>
<body>
  <p class="box" id="target">Original text</p>
  <button id="changeBtn">Change the box</button>

  <script>
    const target = document.getElementById('target');

    document.getElementById('changeBtn').addEventListener('click', function () {
      target.textContent = 'textContent changed this text';
      target.classList.toggle('highlight');
      target.style.color = '#1e3a8a';
    });
  </script>
</body>
</html>`,
      uses: [
        'Showing results and status messages',
        'Toggling CSS classes for visual state',
        'Updating colours and sizes for feedback'
      ],
      tip: 'Prefer `textContent` over `innerHTML` for plain text — it never parses markup, so user input can never inject HTML into the page.',
      quiz: {
        q: 'Which property safely replaces plain text without parsing HTML?',
        options: ['innerHTML', 'textContent', 'innerTextHTML', 'label'],
        answer: 1,
        explain: 'textContent sets raw text; innerHTML would parse any tags it contains.'
      }
    },
    {
      id: 'js-dom-create',
      name: 'createElement',
      title: 'Creating elements',
      category: 'js-dom',
      bonus: true,
      kind: 'method',
      summary: 'Builds new nodes and adds or removes them live.',
      explanation: '**Bonus — additional.** Pages can grow new content without reloading. `document.createElement("li")` makes an element in memory, `append()` or `prepend()` attaches it inside a parent, and `remove()` takes a node out of the page. Create → configure → attach: that is the routine for lists, cards and notifications.',
      syntax: 'const li = document.createElement("li");   parent.append(li);   li.remove();',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Creating elements</title>
  <style>
    li { background-color: #e0e7ff; margin: 4px 0; padding: 6px 10px; border-radius: 4px; }
  </style>
</head>
<body>
  <ul id="list"><li>Starter item</li></ul>
  <button id="addBtn">Add item</button>
  <button id="clearBtn">Remove all extras</button>

  <script>
    const list = document.getElementById('list');
    let count = 0;

    document.getElementById('addBtn').addEventListener('click', function () {
      count += 1;
      const li = document.createElement('li');
      li.textContent = 'Created item ' + count;
      list.append(li);
    });

    document.getElementById('clearBtn').addEventListener('click', function () {
      const items = list.querySelectorAll('li');
      items.forEach(function (item, index) {
        if (index > 0) item.remove();
      });
    });
  </script>
</body>
</html>`,
      uses: [
        'Adding list items, cards or comments live',
        'Building UI from data returned by an API',
        'Removing dismissed notifications'
      ],
      tip: 'The element exists only in memory until you attach it — `createElement` alone changes nothing visible; `append` is what puts it on the page.',
      quiz: {
        q: 'Which method attaches a new element inside a parent?',
        options: ['createElement', 'append', 'attach', 'new'],
        answer: 1,
        explain: 'append (or appendChild) inserts the node; createElement only makes it.'
      }
    },
    {
      id: 'js-events',
      name: 'addEventListener',
      title: 'Events',
      category: 'js-dom',
      bonus: true,
      kind: 'method',
      summary: 'Runs your code when the user clicks, types or hovers.',
      explanation: '**Bonus — additional.** An **event** is anything that happens on the page — a click, a keypress, a form submit, a finished load. `addEventListener` attaches a function to it: the element, the event name and the handler. Several listeners can share one element, and `removeEventListener` detaches them when they are no longer needed.',
      syntax: 'button.addEventListener("click", function () { … });',
      attributes: [
        { name: 'type', values: "click | input | keydown | submit …", desc: 'which event to listen for.' },
        { name: 'listener', values: 'function', desc: 'the code to run when the event fires.' },
        { name: 'options', values: 'once | capture …', desc: 'optional behaviour such as firing only one time.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Events</title>
  <style>
    button { padding: 8px 14px; border-radius: 6px; border: none; background-color: #1e3a8a; color: #fff; cursor: pointer; }
    #log { background-color: #f1f5f9; padding: 8px; border-radius: 6px; min-height: 20px; }
  </style>
</head>
<body>
  <button id="clickBtn">Click me</button>
  <p id="log">Events will be logged here.</p>

  <script>
    const log = document.getElementById('log');
    let clicks = 0;

    document.getElementById('clickBtn').addEventListener('click', function () {
      clicks += 1;
      log.textContent = 'click event number ' + clicks;
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') log.textContent = 'Escape key pressed';
    });
  </script>
</body>
</html>`,
      uses: [
        'Wiring buttons, menus and form controls',
        'Reacting to keyboard shortcuts',
        'Listening for changes on inputs as the user types'
      ],
      tip: 'Use `addEventListener` instead of the old `onclick =` style — it lets several behaviours share one element and can be removed cleanly later.',
      quiz: {
        q: 'Which method attaches a click handler without overwriting others?',
        options: ['onclick =', 'addEventListener', 'attachEvent', 'onClick()'],
        answer: 1,
        explain: 'addEventListener stacks multiple handlers; assigning onclick replaces any previous one.'
      }
    },
    {
      id: 'js-event-object',
      name: 'event',
      title: 'The event object',
      category: 'js-dom',
      bonus: true,
      kind: 'concept',
      summary: 'Details about the event: target, key, position and more.',
      explanation: '**Bonus — additional.** The handler receives an **event object** packed with details. `event.target` is the element that actually fired, `event.key` holds the pressed key, `event.preventDefault()` stops the default browser action (following a link, submitting a form), and `event.stopPropagation()` stops the event bubbling up to parents.',
      syntax: 'button.addEventListener("click", function (event) { event.preventDefault(); });',
      attributes: [
        { name: 'target', values: 'element', desc: 'the element the event originally fired on.' },
        { name: 'key', values: 'string', desc: 'for keyboard events: the key that was pressed.' },
        { name: 'preventDefault()', values: 'method', desc: 'cancels the default browser behaviour.' },
        { name: 'stopPropagation()', values: 'method', desc: 'keeps the event from reaching outer elements.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>The event object</title>
  <style>
    #zone { background-color: #e0e7ff; padding: 14px; border-radius: 8px; }
    button { padding: 6px 12px; }
  </style>
</head>
<body>
  <div id="zone">
    <button id="btn">Press here, then try a key</button>
  </div>
  <p id="out">…</p>

  <script>
    const out = document.getElementById('out');

    document.getElementById('btn').addEventListener('click', function (event) {
      out.textContent = 'target: ' + event.target.tagName +
        ' · button: ' + event.button;
    });

    document.addEventListener('keydown', function (event) {
      if (event.key.length === 1) {
        out.textContent = 'you typed "' + event.key + '" (key: ' + event.key + ')';
      }
    });
  </script>
</body>
</html>`,
      uses: [
        'Knowing which button or row was clicked',
        'Reading the pressed key for shortcuts and games',
        'Blocking the default action of links and forms'
      ],
      tip: 'With one shared handler on a list, use `event.target` to find which child was clicked — no separate listener per item needed.',
      quiz: {
        q: 'How do you stop a form from submitting the page the normal way?',
        options: ['event.stop()', 'event.preventDefault()', 'event.cancel()', 'return true'],
        answer: 1,
        explain: 'preventDefault() cancels the built-in action; the handler then decides what happens instead.'
      }
    },
    {
      id: 'js-form-validation',
      name: 'validate',
      title: 'Form validation',
      category: 'js-dom',
      bonus: true,
      kind: 'method',
      summary: 'Checks input live and before the form is sent.',
      explanation: '**Bonus — additional.** Validation catches bad input while the user types. Listen to the `input` event, read `value`, test it with plain JavaScript or the built-in `checkValidity()`, and show a message next to the field. On submit, call `event.preventDefault()` first — only send data when every check passes.',
      syntax: 'input.addEventListener("input", function () { … })   field.checkValidity()',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Form validation</title>
  <style>
    label { display: block; margin-top: 10px; }
    #msg { min-height: 20px; font-weight: bold; }
    .bad { color: #dc2626; }
    .good { color: #16a34a; }
  </style>
</head>
<body>
  <form id="signup">
    <label>Email: <input type="email" id="email" placeholder="you@example.com" required></label>
    <label>Age: <input type="number" id="age" min="13" max="120"></label>
    <button type="submit">Join</button>
  </form>
  <p id="msg">Fill the form to see checks.</p>

  <script>
    const msg = document.getElementById('msg');
    const email = document.getElementById('email');

    function validate() {
      if (email.value === '') return 'Email is required';
      if (!email.value.includes('@')) return 'Email needs an @ sign';
      return 'Email looks good';
    }

    email.addEventListener('input', function () {
      const report = validate();
      msg.textContent = report;
      msg.className = report.includes('good') ? 'good' : 'bad';
    });

    document.getElementById('signup').addEventListener('submit', function (event) {
      event.preventDefault();
      const report = validate();
      msg.textContent = report.includes('good')
        ? 'Submitted — nothing was sent, this is a demo'
        : 'Fix the input first: ' + report;
    });
  </script>
</body>
</html>`,
      uses: [
        'Showing errors while the user types',
        'Blocking invalid data before any request',
        'Guiding input with required fields and limits'
      ],
      tip: 'Client-side validation is for friendly, instant feedback — always validate again on the server, because the browser checks can be bypassed.',
      quiz: {
        q: 'Which event fires on an input as the user types?',
        options: ['click', 'input', 'change only', 'keydown only'],
        answer: 1,
        explain: 'The input event fires on every change with a value — ideal for live validation.'
      }
    },
    {
      id: 'js-timers',
      name: 'setTimeout',
      title: 'Timers',
      category: 'js-dom',
      bonus: true,
      kind: 'method',
      summary: 'Runs code after a delay or repeatedly on an interval.',
      explanation: '**Bonus — additional.** `setTimeout(fn, ms)` runs code once after a delay; `setInterval(fn, ms)` repeats it on every tick. Both return an id you pass to `clearTimeout` or `clearInterval` to cancel. Timers power countdowns, auto-hiding messages and game loops — but always clear them when the work is done.',
      syntax: 'const id = setTimeout(fn, 1000);   clearTimeout(id);   const i = setInterval(fn, 500);',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Timers</title>
  <style>
    #out { background-color: #f1f5f9; padding: 10px; border-radius: 6px; min-height: 44px; }
  </style>
</head>
<body>
  <p id="out">Waiting…</p>

  <script>
    const out = document.getElementById('out');
    let ticks = 0;

    // one shot: runs once after 800 ms
    setTimeout(function () {
      out.textContent = 'setTimeout fired after 800 ms';
    }, 800);

    // repeating: stops itself after 3 ticks
    const timer = setInterval(function () {
      ticks += 1;
      out.textContent = 'interval tick ' + ticks + ' of 3';
      if (ticks >= 3) {
        clearInterval(timer);
        out.textContent += ' — cleared';
      }
    }, 1200);
  </script>
</body>
</html>`,
      uses: [
        'Showing a message for a few seconds',
        'Countdowns, clocks and progress ticking',
        'Waiting a moment before retrying an action'
      ],
      tip: 'Store the id the timer returns and clear it — a forgotten `setInterval` keeps running after the user leaves the screen.',
      quiz: {
        q: 'Which function stops a repeating interval?',
        options: ['stopInterval()', 'clearInterval()', 'cancelTimer()', 'clearTimeout only'],
        answer: 1,
        explain: 'clearInterval(id) stops setInterval; clearTimeout(id) stops a pending setTimeout.'
      }
    },
    {
      id: 'js-storage',
      name: 'localStorage',
      title: 'Saving data: localStorage',
      category: 'js-dom',
      bonus: true,
      kind: 'method',
      summary: 'Keeps key-value data in the browser between visits.',
      explanation: '**Bonus — additional.** `localStorage` stores text under a key and keeps it until it is cleared — perfect for preferences, drafts and high scores. Everything is a string: store with `setItem`, read with `getItem`, delete with `removeItem`. Wrap calls in `try / catch`, because storage can be blocked in private modes and sandboxed frames.',
      syntax: 'localStorage.setItem("theme", "dark");   localStorage.getItem("theme");',
      attributes: [
        { name: 'setItem', values: '(key, value)', desc: 'saves a value under a key (both are strings).' },
        { name: 'getItem', values: '(key)', desc: 'returns the value or null when missing.' },
        { name: 'removeItem', values: '(key)', desc: 'deletes one entry.' },
        { name: 'clear()', values: '()', desc: 'removes every entry for the site.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>localStorage</title>
  <style>
    #out { background-color: #f1f5f9; padding: 10px; border-radius: 6px; }
  </style>
</head>
<body>
  <p id="out">…</p>

  <script>
    const out = document.getElementById('out');
    let report = '';

    try {
      // save, read back, then clean up
      localStorage.setItem('demo-visit', '1');
      report = 'saved and read: ' + localStorage.getItem('demo-visit');
      localStorage.removeItem('demo-visit');
      report += '<br>after removeItem: ' + String(localStorage.getItem('demo-visit'));
    } catch (err) {
      report = 'storage is blocked here (' + err.name + ') — use try/catch around storage calls';
    }

    out.innerHTML = report;
  </script>
</body>
</html>`,
      uses: [
        'Remembering theme, language or layout choices',
        'Saving a form draft before the user submits',
        'Keeping scores and progress between sessions'
      ],
      tip: 'localStorage only holds strings — save objects with `JSON.stringify` and read them back with `JSON.parse`, both inside a try/catch.',
      quiz: {
        q: 'What does localStorage.getItem return for a missing key?',
        options: ['undefined only', 'null', 'false', 'An error'],
        answer: 1,
        explain: 'A missing key returns null — check for it before using the value.'
      }
    }
  );
})(typeof globalThis !== 'undefined' ? globalThis : this);
