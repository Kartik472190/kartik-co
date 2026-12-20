/* Tag data — Category 16: JavaScript Basics (scratch level)
   The first steps with JavaScript: values, variables, conditions and
   loops — everything written so it runs live in the output pane. */
(function (root) {
  'use strict';
  const DATA = root.HTML_TAGS_DATA || (root.HTML_TAGS_DATA = { categories: [], tags: [] });

  DATA.categories.push({
    id: 'js-basics',
    name: 'JavaScript Basics',
    icon: '<svg class="cat-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 4C8 4 7.5 5 7.5 6.5V9c0 1.5-.8 2.3-2.3 2.3 1.5 0 2.3.7 2.3 2.2v2.5c0 1.5-.5 2.5-2 2.5M14.5 4c1.5 0 2 1 2 2.5V9c0 1.5.8 2.3 2.3 2.3-1.5 0-2.3.7-2.3 2.2v2.5c0 1.5.5 2.5 2 2.5"/></svg>',
    description: 'Start from scratch: variables, types, operators, conditions and loops in JavaScript.'
  });

  DATA.tags.push(
    {
      id: 'js-intro',
      name: 'JavaScript',
      title: 'What is JavaScript?',
      category: 'js-basics',
      bonus: true,
      kind: 'concept',
      summary: 'The programming language that makes pages interactive.',
      explanation: '**Bonus — additional.** **JavaScript** is the third language of the web: HTML gives structure, CSS gives style, and JavaScript gives **behaviour** — reacting to clicks, changing content, validating forms, fetching data. It runs right in the browser, and the same code can also run on a server with Node.js. Scripts go in a `<script>` tag, usually at the end of the body so the elements exist before the code touches them.',
      syntax: '<script> console.log("Hello!"); </script>',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>What is JavaScript?</title>
</head>
<body>
  <h1 id="headline">Static heading</h1>
  <p id="message">Nothing has happened yet.</p>
  <button id="magicBtn">Make JavaScript work</button>

  <script>
    // JavaScript reads elements and changes them
    const headline = document.getElementById('headline');
    const message = document.getElementById('message');

    document.getElementById('magicBtn').addEventListener('click', function () {
      headline.textContent = 'Hello from JavaScript!';
      message.textContent = 'The button click ran a script — this is behaviour, not just markup.';
    });
  </script>
</body>
</html>`,
      uses: [
        'Reacting to clicks, taps and keystrokes',
        'Updating the page without reloading it',
        'Validating form input before it is sent'
      ],
      tip: 'Place `<script>` just before `</body>` (or listen for the `DOMContentLoaded` event) — otherwise the script may run before the elements it needs exist.',
      quiz: {
        q: 'Which language adds behaviour and interactivity to a page?',
        options: ['HTML', 'CSS', 'JavaScript', 'SQL'],
        answer: 2,
        explain: 'HTML structures, CSS styles, JavaScript programs the behaviour.'
      }
    },
    {
      id: 'js-comments',
      name: '//',
      title: 'Comments',
      category: 'js-basics',
      bonus: true,
      kind: 'syntax',
      summary: 'Notes for humans that the computer ignores.',
      explanation: '**Bonus — additional.** A **comment** is text the JavaScript engine skips completely. `//` starts a single-line comment; `/* … */` wraps a multi-line one. Comments explain *why* the code exists, mark TODOs, and can temporarily switch off a line while you debug — which is often faster than deleting and retyping.',
      syntax: '// single line\n/* several lines */',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Comments</title>
</head>
<body>
  <p id="out">Run the script below and read the source.</p>

  <script>
    // This is a single-line comment — the engine ignores it.
    const total = 4 + 4; // comments can trail a line too

    /* This block spans
       several lines and is
       also ignored. */
    document.getElementById('out').textContent = '4 + 4 = ' + total;

    // const hidden = "this line is commented out, so it never runs";
  </script>
</body>
</html>`,
      uses: [
        'Explaining tricky logic to your future self',
        'Leaving TODO notes for later',
        'Turning a line off while debugging'
      ],
      tip: 'Comment the **why**, not the what. "Add 1 to i" is obvious from the code; "skip the header row" is information the code cannot show.',
      quiz: {
        q: 'Which pair starts a multi-line comment?',
        options: ['// … //', '/* … */', '<!-- … -->', '# …'],
        answer: 1,
        explain: '/* begins the block and */ ends it. (HTML uses <!-- … --> and Python uses #.)'
      }
    },
    {
      id: 'js-variables',
      name: 'let',
      title: 'Variables: let, const and var',
      category: 'js-basics',
      bonus: true,
      kind: 'statement',
      summary: 'Stores values in named boxes you can reuse.',
      explanation: '**Bonus — additional.** A **variable** gives a value a name. `const` creates a binding that cannot be reassigned — use it by default. `let` can be reassigned when the value changes over time. The older `var` is function-scoped and can leak in surprising ways, so modern code avoids it. Variable names conventionally use lower camelCase: `totalMarks`, `isReady`.',
      syntax: 'const site = "Kartik Co";   let count = 0;   count = count + 1;',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Variables</title>
</head>
<body>
  <p id="out">Loading…</p>

  <script>
    // const cannot be reassigned — perfect for fixed values
    const site = 'Kartik Co';

    // let can be reassigned when the value changes
    let count = 0;
    count = count + 1;
    count += 5;

    const lines = [
      'The site is ' + site,
      'count became ' + count,
      'types: ' + typeof site + ' and ' + typeof count
    ];
    document.getElementById('out').innerHTML = '<strong>' + lines.join('</strong><br><strong>') + '</strong>';
  </script>
</body>
</html>`,
      uses: [
        'Keeping scores, totals and names for later use',
        'Storing element references from the DOM',
        'Making values reusable instead of retyping them'
      ],
      tip: 'Reach for `const` first; switch to `let` only when the value truly changes. If you catch yourself writing `var`, use `let` instead.',
      quiz: {
        q: 'Which keyword declares a value that cannot be reassigned?',
        options: ['var', 'let', 'const', 'static'],
        answer: 2,
        explain: 'const fixes the binding — you cannot point it at another value later.'
      }
    },
    {
      id: 'js-types',
      name: 'types',
      title: 'Data types',
      category: 'js-basics',
      bonus: true,
      kind: 'concept',
      summary: 'string, number, boolean, null and undefined explained.',
      explanation: '**Bonus — additional.** Every value in JavaScript has a **type**. The primitives you meet first are **string** (`"hi"`), **number** (`42`, `3.14`), **boolean** (`true` / `false`), **null** (an intentional empty value) and **undefined** (a declared variable nobody assigned). Objects, arrays and functions are their own kinds of object types. `typeof` tells you which one you are holding.',
      syntax: 'typeof value   →  "string" | "number" | "boolean" | "object" | "undefined"',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Data types</title>
</head>
<body>
  <ul id="out"></ul>

  <script>
    // the main types: string, number, boolean, null, undefined
    const samples = [
      ['"Kartik"', 'Kartik'],
      ['42', 42],
      ['3.14', 3.14],
      ['true', true],
      ['null', null],
      ['undefined (declared, never assigned)', undefined]
    ];

    const list = document.getElementById('out');
    samples.forEach(function (pair) {
      const row = document.createElement('li');
      row.textContent = pair[0] + ' → typeof ' + typeof pair[1];
      list.appendChild(row);
    });
  </script>
</body>
</html>`,
      uses: [
        'Checking input before calculating with it',
        'Choosing the right comparison for a value',
        'Avoiding classic bugs like "5" + 1 = "51"'
      ],
      tip: 'Arrays and null both report `typeof "object"` — use `Array.isArray(value)` when you truly need to know.',
      quiz: {
        q: 'What does typeof "42" return?',
        options: ['"number"', '"string"', '"boolean"', '"text"'],
        answer: 1,
        explain: 'Quotes make it a string; typeof reports the type, not the digits inside.'
      }
    },
    {
      id: 'js-operators',
      name: 'operators',
      title: 'Operators',
      category: 'js-basics',
      bonus: true,
      kind: 'concept',
      summary: 'Arithmetic, assignment, comparison and logical operators.',
      explanation: '**Bonus — additional.** **Operators** compute values. Arithmetic ones are `+ - * / %` (percent = remainder). Assignment operators pack a calculation: `count += 5` is short for `count = count + 5`. Comparison operators (`>`, `>=`, `===`) produce booleans, and logical operators `&&` (and), `||` (or) and `!` (not) combine them — the plumbing behind every `if` condition.',
      syntax: 'a + b   count += 1   score >= 50   age > 18 && hasTicket',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Operators</title>
</head>
<body>
  <pre id="out"></pre>

  <script>
    // arithmetic and assignment operators
    const sum = 7 + 3;
    const remainder = 17 % 5;
    let count = 10;
    count += 5;

    // comparison and logical operators
    const passed = sum >= 10;
    const both = passed && count > 12;

    document.getElementById('out').textContent = [
      '7 + 3 = ' + sum,
      '17 % 5 = ' + remainder + ' (the remainder)',
      'count += 5 → ' + count,
      'sum >= 10 → ' + passed,
      'passed && count > 12 → ' + both
    ].join('\\n');
  </script>
</body>
</html>`,
      uses: [
        'Calculating totals, averages and remainders',
        'Building yes/no conditions for decisions',
        'Shorthand updates like += and -='
      ],
      tip: 'The `%` (remainder) operator is a hidden gem: `n % 2 === 0` tests for even numbers, and it wraps counters with `n % length`.',
      quiz: {
        q: 'What does 17 % 5 evaluate to?',
        options: ['3.4', '2', '12', '3'],
        answer: 1,
        explain: '% is the remainder: 17 = 5 × 3 + 2, so the result is 2.'
      }
    },
    {
      id: 'js-equality',
      name: '===',
      title: 'Equality: == versus ===',
      category: 'js-basics',
      bonus: true,
      kind: 'concept',
      summary: 'Why strict equality is the safe default.',
      explanation: '**Bonus — additional.** `==` (loose equality) **converts** the values first — `"5" == 5` is true because the string becomes a number, which can hide bugs. `===` (strict equality) checks value **and** type with no conversion: `"5" === 5` is false. Modern JavaScript always uses `===` (and `!==`) unless you deliberately want the conversion.',
      syntax: '"5" == 5   → true    "5" === 5   → false',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Equality</title>
</head>
<body>
  <pre id="out"></pre>

  <script>
    // loose equality converts types before comparing
    const looseNumber = ('5' == 5);   // true — string converted
    const looseEmpty = ('' == 0);     // true — also converted

    // strict equality refuses to convert
    const strictNumber = ('5' === 5); // false — types differ
    const strictSame = (5 === 5);     // true — same value and type

    document.getElementById('out').textContent = [
      "'5' == 5   → " + looseNumber,
      "''  == 0   → " + looseEmpty,
      "'5' === 5  → " + strictNumber,
      "5   === 5  → " + strictSame
    ].join('\\n');
  </script>
</body>
</html>`,
      uses: [
        'Comparing input from a form with a real number',
        'Avoiding surprises with null, undefined and 0',
        'Writing predictable conditions and tests'
      ],
      tip: 'Make `===` your habit. The only common place for `==` is the quick null check `value == null`, which matches both null and undefined on purpose.',
      quiz: {
        q: 'What is the result of "5" === 5?',
        options: ['true', 'false', 'null', 'It throws an error'],
        answer: 1,
        explain: '=== compares type as well as value; a string is never strictly equal to a number.'
      }
    },
    {
      id: 'js-strings',
      name: 'strings',
      title: 'Working with strings',
      category: 'js-basics',
      bonus: true,
      kind: 'concept',
      summary: 'Building, cutting and inspecting text values.',
      explanation: '**Bonus — additional.** Strings are sequences of characters — single quotes, double quotes or backticks all work. They are **immutable**: every method returns a new string instead of changing the original. Everyday tools: `.length`, `.toUpperCase()`, `.trim()`, `.slice(0, 5)`, `.includes("x")`, and joining arrays with `.join(", ")`.',
      syntax: 'text.length   text.toUpperCase()   text.slice(0, 4)   text.includes("a")',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Strings</title>
</head>
<body>
  <pre id="out"></pre>

  <script>
    // strings: quoting, length and common methods
    const name = '  Asha  ';
    const greeting = 'Hello, ' + name.trim() + '!';

    const rows = [
      'greeting: ' + greeting,
      'length: ' + greeting.length,
      'upper: ' + greeting.toUpperCase(),
      'slice(0, 5): ' + greeting.slice(0, 5),
      'includes("Asha"): ' + greeting.includes('Asha'),
      'repeat: ' + 'ha! '.repeat(2)
    ];
    document.getElementById('out').textContent = rows.join('\\n');
  </script>
</body>
</html>`,
      uses: [
        'Cleaning user input with trim()',
        'Building messages by joining parts',
        'Checking whether text contains a keyword'
      ],
      tip: 'Strings never change in place — `name.trim()` gives you a **new** string, so you must use its result: `name = name.trim()`.',
      quiz: {
        q: 'Which method returns the number of characters in a string?',
        options: ['count()', 'length', 'size()', 'chars()'],
        answer: 1,
        explain: 'length is a property, not a method: greeting.length — no parentheses.'
      }
    },
    {
      id: 'js-template',
      name: 'template',
      title: 'Template literals',
      category: 'js-basics',
      bonus: true,
      kind: 'syntax',
      summary: 'Backtick strings with ${} holes for values.',
      explanation: '**Bonus — additional.** A **template literal** is written with backticks. Any `${expression}` inside is evaluated and inserted, so messages stay readable: `` `Hello, ${name}!` `` beats endless `+` chains. Template literals also keep line breaks — handy for generating multi-line text without `\\n`.',
      syntax: 'const line = `Score: ${marks} / ${total}`;',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Template literals</title>
</head>
<body>
  <p id="out">…</p>

  <script>
    const name = 'Asha';
    const marks = 92;

    // template literals use backticks and \${ } for values
    const line = \`Hello, \${name}! You scored \${marks}%.\`;
    const tip = marks >= 90 ? 'Top marks!' : 'Keep practising.';

    document.getElementById('out').innerHTML =
      '<strong>' + line + '</strong><br>' + tip;
  </script>
</body>
</html>`,
      uses: [
        'Inserting variables into messages cleanly',
        'Generating HTML fragments from data',
        'Writing readable conditions with values inside'
      ],
      tip: 'Backticks allow both nesting and multi-line text — but `${}` runs real code, so keep the expressions inside small and side-effect free.',
      quiz: {
        q: 'Which characters start a template literal?',
        options: ['Single quotes', 'Backticks', 'Double quotes', 'Square brackets'],
        answer: 1,
        explain: 'Backticks mark a template literal, which also supports ${} interpolation.'
      }
    },
    {
      id: 'js-condition',
      name: 'if',
      title: 'Conditions: if, else, else if',
      category: 'js-basics',
      bonus: true,
      kind: 'statement',
      summary: 'Runs different code depending on a true/false test.',
      explanation: '**Bonus — additional.** An `if` statement runs its block only when the condition is truthy. Chain `else if` for more branches and finish with an optional `else` for the fallback. Conditions use the same expressions as before — comparisons, logical operators, function calls — and anything can be tested for truthiness (covered in its own lesson).',
      syntax: 'if (score >= 50) { pass } else { retry }',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Conditions</title>
</head>
<body>
  <p id="out">…</p>

  <script>
    const score = 78;
    let verdict;

    if (score >= 90) {
      verdict = 'Distinction';
    } else if (score >= 50) {
      verdict = 'Pass';
    } else {
      verdict = 'Try again';
    }

    // the ternary operator is a compact if-else
    const remark = score >= 50 ? 'well done' : 'keep going';

    document.getElementById('out').textContent =
      'Score ' + score + ' → ' + verdict + ' (' + remark + ')';
  </script>
</body>
</html>`,
      uses: [
        'Validating input before processing it',
        'Choosing UI text based on state',
        'Routing between different outcomes'
      ],
      tip: 'Braces `{}` are optional for a single line but are easy to forget later — always write them; it prevents the classic bug of adding a second line that runs unconditionally.',
      quiz: {
        q: 'Which keyword starts the fallback branch of a condition?',
        options: ['otherwise', 'else', 'default', 'catch'],
        answer: 1,
        explain: 'else handles every case the previous if and else if conditions missed.'
      }
    },
    {
      id: 'js-switch',
      name: 'switch',
      title: 'switch statement',
      category: 'js-basics',
      bonus: true,
      kind: 'statement',
      summary: 'Picks one branch from many exact values.',
      explanation: '**Bonus — additional.** When one value is compared against many **exact** matches, `switch` reads better than a tower of `else if`. Each `case` holds a value, execution **falls through** unless you end it with `break`, and `default` covers everything else. For ranges or complex conditions, `if / else if` is still the clearer tool.',
      syntax: 'switch (day) { case "Mon": … break; default: … }',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>switch</title>
</head>
<body>
  <p id="out">…</p>

  <script>
    const day = new Date().getDay();
    let plan;

    switch (day) {
      case 0:
      case 6:
        plan = 'Weekend — time for a project!';
        break;
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        plan = 'School day';
        break;
      default:
        plan = 'Weekday — study HTML, CSS and JavaScript';
    }

    document.getElementById('out').textContent = 'Today: ' + plan;
  </script>
</body>
</html>`,
      uses: [
        'Menu and command selection by exact value',
        'Turning numeric day/month codes into labels',
        'Replacing long else-if chains of equality checks'
      ],
      tip: 'Always `break` at the end of a case — otherwise execution **falls through** into the next one. Grouping cases (weekend above) is the one time falling through is useful.',
      quiz: {
        q: 'What does break do inside a switch?',
        options: ['Starts over', 'Exits the switch', 'Skips the whole script', 'Converts the value'],
        answer: 1,
        explain: 'break stops fall-through so only the matched case runs.'
      }
    },
    {
      id: 'js-loop-for',
      name: 'for',
      title: 'The for loop',
      category: 'js-basics',
      bonus: true,
      kind: 'statement',
      summary: 'Repeats a block a known number of times.',
      explanation: '**Bonus — additional.** A `for` loop has three parts: a **counter** (`let i = 0`), a **condition** that must stay true (`i < 5`), and an **update** run after each pass (`i++`). Together they repeat the block a predictable number of times. `break` exits immediately; `continue` skips to the next pass.',
      syntax: 'for (let i = 0; i < 5; i++) { … }',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>for loop</title>
</head>
<body>
  <pre id="out"></pre>

  <script>
    const lines = [];

    // count from 1 to 5
    for (let i = 1; i <= 5; i++) {
      lines.push('pass ' + i);
    }

    // continue skips even numbers, break stops early
    for (let n = 1; n <= 10; n++) {
      if (n % 2 === 0) continue;
      if (n > 7) break;
      lines.push('odd: ' + n);
    }

    document.getElementById('out').textContent = lines.join('\\n');
  </script>
</body>
</html>`,
      uses: [
        'Processing every item in a list',
        'Building output line by line',
        'Retrying an action a fixed number of times'
      ],
      tip: 'If you know how many times to run, use `for`; if you run **until** something changes, use `while`. For arrays, `.forEach()` or `for…of` reads even better.',
      quiz: {
        q: 'Which part of a for loop runs after every pass?',
        options: ['The condition', 'The update (i++)', 'The body block', 'The braces'],
        answer: 1,
        explain: 'The third slot — i++ — advances the counter so the condition can eventually end the loop.'
      }
    },
    {
      id: 'js-loop-while',
      name: 'while',
      title: 'while and do…while',
      category: 'js-basics',
      bonus: true,
      kind: 'statement',
      summary: 'Repeats while a condition stays true.',
      explanation: '**Bonus — additional.** A `while` loop keeps running as long as its condition is truthy — ideal when you do **not** know the count in advance (waiting for a valid guess, draining a queue). `do…while` runs the body **at least once** before testing. Both need an update inside the body or they spin forever.',
      syntax: 'while (n > 0) { … }   do { … } while (condition);',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>while loop</title>
</head>
<body>
  <pre id="out"></pre>

  <script>
    const lines = [];

    // while: repeats while the condition is true
    let remaining = 3;
    while (remaining > 0) {
      lines.push('remaining: ' + remaining);
      remaining--;
    }

    // do…while always runs the body at least once
    let attempts = 0;
    do {
      attempts++;
    } while (attempts < 1);

    lines.push('do…while ran ' + attempts + ' time(s)');

    document.getElementById('out').textContent = lines.join('\\n');
  </script>
</body>
</html>`,
      uses: [
        'Waiting until a condition becomes true',
        'Validating input with a retry loop',
        'Processing items until a list is empty'
      ],
      tip: 'Check the body for something that **moves toward** the condition — a missing `remaining--` style update is the classic infinite-loop cause. If in doubt, add a safety counter.',
      quiz: {
        q: 'How many times does do…while run if the condition is false from the start?',
        options: ['Zero', 'Exactly once', 'Forever', 'It throws'],
        answer: 1,
        explain: 'The body runs first, then the condition is tested — so it always executes at least once.'
      }
    }
  );
})(typeof globalThis !== 'undefined' ? globalThis : this);
