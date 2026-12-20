/* Tag data — Category 17: Functions, Arrays & Objects
   The core building blocks of every JavaScript program. */
(function (root) {
  'use strict';
  const DATA = root.HTML_TAGS_DATA || (root.HTML_TAGS_DATA = { categories: [], tags: [] });

  DATA.categories.push({
    id: 'js-core',
    name: 'Functions, Arrays & Objects',
    icon: '<svg class="cat-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="m8.5 7-4.5 5 4.5 5M15.5 7l4.5 5-4.5 5"/><circle cx="12" cy="12" r="1.5"/></svg>',
    description: 'Build with functions, arrays, objects, JSON and error handling.'
  });

  DATA.tags.push(
    {
      id: 'js-functions',
      name: 'function',
      title: 'Functions',
      category: 'js-core',
      bonus: true,
      kind: 'function',
      summary: 'A named block of code you can run whenever you need it.',
      explanation: '**Bonus — additional.** A **function** packages code into a reusable block. You declare it with the `function` keyword, hand it **parameters** inside the parentheses, and it returns a value with `return`. Calling the function runs the body with the arguments you pass — write the logic once, use it anywhere.',
      syntax: 'function greet(name) { return "Hi, " + name; }',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Functions</title>
</head>
<body>
  <p id="out">…</p>

  <script>
    // a function is a reusable block of code
    function greet(name) {
      return 'Hello, ' + name + '!';
    }

    function area(width, height) {
      return width * height;
    }

    const box = area(4, 6);

    document.getElementById('out').innerHTML =
      greet('Asha') + '<br>area(4, 6) = ' + box;
  </script>
</body>
</html>`,
      uses: [
        'Wrapping repeated logic in one place',
        'Turning raw input into a usable value',
        'Breaking a long script into small, testable steps'
      ],
      tip: 'Give functions verb names — `calculateTotal`, `renderList`. If the name reads like a noun, it is probably a value that does not need to be a function.',
      quiz: {
        q: 'Which keyword sends a value back from a function?',
        options: ['output', 'return', 'yield', 'send'],
        answer: 1,
        explain: 'return ends the function and hands the value back to the caller.'
      }
    },
    {
      id: 'js-arrow',
      name: '=>',
      title: 'Arrow functions',
      category: 'js-core',
      bonus: true,
      kind: 'function',
      summary: 'A shorter way to write a function.',
      explanation: '**Bonus — additional.** An **arrow function** compresses the syntax: parameters go before `=>`, and a single-expression body needs no braces or `return` — it is implied. Arrow functions also inherit `this` from the surrounding code, which makes them the natural choice inside callbacks and array methods.',
      syntax: 'const double = n => n * 2;   const sum = (a, b) => a + b;',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Arrow functions</title>
</head>
<body>
  <p id="out">…</p>

  <script>
    // short arrow functions: parameters => expression
    const double = n => n * 2;
    const sum = (a, b) => a + b;
    const describe = name => 'Welcome, ' + name;

    const nums = [1, 2, 3];
    const doubled = nums.map(double);

    document.getElementById('out').innerHTML =
      'double(5) = ' + double(5) + '<br>' +
      'sum(2, 3) = ' + sum(2, 3) + '<br>' +
      describe('Bikash') + '<br>' +
      'map result: ' + doubled.join(', ');
  </script>
</body>
</html>`,
      uses: [
        'Short callbacks for map, filter and addEventListener',
        'One-line transformations inside array methods',
        'Keeping small helpers compact and readable'
      ],
      tip: 'With several statements, use a block body: `n => { … return x; }`. The single-expression shortcut only works when there is exactly one expression.',
      quiz: {
        q: 'When does an arrow function return a value automatically?',
        options: ['Always', 'When the body is a single expression without braces', 'Only with the return keyword', 'Never'],
        answer: 1,
        explain: 'A bare expression body returns its value; block bodies need an explicit return.'
      }
    },
    {
      id: 'js-array',
      name: 'array',
      title: 'Arrays',
      category: 'js-core',
      bonus: true,
      kind: 'concept',
      summary: 'An ordered list of values under one name.',
      explanation: '**Bonus — additional.** An **array** holds an ordered list of values in square brackets. Each item has an index starting at **0** — `fruits[0]` is the first. Arrays are flexible: `push()` appends, `length` counts, `slice()` copies a section, and one array can mix types (though keeping one type is wiser).',
      syntax: 'const fruits = ["apple", "banana"];   fruits.push("mango");',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Arrays</title>
</head>
<body>
  <p id="out">…</p>

  <script>
    // an array is an ordered list of values
    const fruits = ['apple', 'banana'];
    fruits.push('mango');

    const scores = [88, 92, 75];

    document.getElementById('out').innerHTML =
      'first: ' + fruits[0] + '<br>' +
      'length: ' + fruits.length + '<br>' +
      'all: ' + fruits.join(', ') + '<br>' +
      'slice(1): ' + fruits.slice(1).join(', ') + '<br>' +
      'highest: ' + Math.max(scores[0], scores[1], scores[2]);
  </script>
</body>
</html>`,
      uses: [
        'Keeping a list of items under one name',
        'Collecting results from a loop',
        'Feeding data to map, filter and render functions'
      ],
      tip: 'Indexes start at 0: the third item of `list` is `list[2]`. Off-by-one mistakes are the classic array bug — count from zero every time.',
      quiz: {
        q: 'What is the index of the first item in an array?',
        options: ['1', '0', 'It depends on the array', '-1'],
        answer: 1,
        explain: 'JavaScript arrays are zero-based: the first element sits at index 0.'
      }
    },
    {
      id: 'js-array-methods',
      name: '.map()',
      title: 'map, filter and reduce',
      category: 'js-core',
      bonus: true,
      kind: 'method',
      summary: 'Transforms, selects and totals array items in one line.',
      explanation: '**Bonus — additional.** Three array methods replace most manual loops. `map()` builds a **new array** by transforming each item, `filter()` keeps only the items that pass a test, and `reduce()` boils the whole array down to a single value — a sum, a maximum, an object. None of them change the original array.',
      syntax: 'arr.map(fn)   arr.filter(fn)   arr.reduce(fn, start)',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>map, filter, reduce</title>
</head>
<body>
  <p id="out">…</p>

  <script>
    const scores = [88, 42, 95, 61];

    // scores.map() doubles each score into a new array
    const doubled = scores.map(function (n) { return n * 2; });

    // filter keeps the passing marks
    const passed = scores.filter(function (n) { return n >= 50; });

    // reduce totals everything into one number
    const total = scores.reduce(function (sum, n) { return sum + n; }, 0);

    document.getElementById('out').innerHTML =
      'original: ' + scores.join(', ') + '<br>' +
      'map: ' + doubled.join(', ') + '<br>' +
      'filter: ' + passed.join(', ') + '<br>' +
      'reduce total: ' + total;
  </script>
</body>
</html>`,
      uses: [
        'Turning raw data into display-ready values',
        'Selecting rows that match a condition',
        'Calculating totals, averages and counts'
      ],
      tip: 'Chain them: `scores.filter(pass).map(toGrade)` reads top to bottom — first choose the items, then transform them.',
      quiz: {
        q: 'Which method builds a new array by transforming every item?',
        options: ['forEach', 'map', 'push', 'reduce'],
        answer: 1,
        explain: 'map transforms each item and returns a new array of the same length; forEach returns nothing.'
      }
    },
    {
      id: 'js-array-loop',
      name: 'forEach',
      title: 'Looping over arrays',
      category: 'js-core',
      bonus: true,
      kind: 'method',
      summary: 'Runs a function once per array item.',
      explanation: '**Bonus — additional.** `forEach()` calls your function for every item, handing it the value, the index and the whole array. When you need the results, prefer `map`. The modern `for…of` loop walks the values directly with none of the index bookkeeping — both beat a manual `for (let i = 0; …)` for reading lists.',
      syntax: 'items.forEach(function (item, i) { … })   for (const item of items) { … }',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Looping arrays</title>
</head>
<body>
  <p id="out">…</p>

  <script>
    const fruits = ['apple', 'banana', 'mango'];
    const lines = [];

    // forEach runs once per item
    fruits.forEach(function (fruit, index) {
      lines.push(index + ': ' + fruit);
    });

    // for…of walks the values directly
    for (const fruit of fruits) {
      if (fruit === 'banana') continue;
      lines.push('eating ' + fruit);
    }

    document.getElementById('out').innerHTML = lines.join('<br>');
  </script>
</body>
</html>`,
      uses: [
        'Rendering a list item by item',
        'Adding up or logging every value',
        'Walking a list while skipping unwanted entries with continue'
      ],
      tip: 'Use `forEach` for the side effects, `map` when you need a new array, and plain `for…of` when you may need `break` part-way through.',
      quiz: {
        q: 'What does forEach return?',
        options: ['A new array', 'undefined — it only runs a function per item', 'The original array', 'The last item'],
        answer: 1,
        explain: 'forEach is for side effects; when you want a transformed array, use map.'
      }
    },
    {
      id: 'js-objects',
      name: 'object',
      title: 'Objects',
      category: 'js-core',
      bonus: true,
      kind: 'concept',
      summary: 'Groups related values under named keys.',
      explanation: '**Bonus — additional.** An **object** stores data as `key: value` pairs inside curly braces — the JavaScript version of a labelled record. Read with dot notation (`student.name`) or brackets (`student["name"]`), which is also how you use dynamic keys. Objects can nest: a value may itself be an object or an array.',
      syntax: 'const student = { name: "Asha", marks: 92 };   student.name',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Objects</title>
</head>
<body>
  <p id="out">…</p>

  <script>
    // an object stores named values as key:value pairs
    const student = {
      name: 'Asha',
      marks: 92,
      passed: true,
      hobbies: ['reading', 'coding']
    };

    const classList = {
      room: 'A',
      topper: { name: 'Bikash', marks: 96 }
    };

    student.marks = 95;

    document.getElementById('out').innerHTML =
      'name: ' + student.name + '<br>' +
      'bracket access: ' + student['marks'] + '<br>' +
      'hobbies: ' + student.hobbies.join(', ') + '<br>' +
      'nested: ' + classList.topper.name + ' scored ' + classList.topper.marks;
  </script>
</body>
</html>`,
      uses: [
        'Modelling one thing with many properties',
        'Passing several values to a function at once',
        'Shaping API and JSON data for display'
      ],
      tip: 'Dot notation for known keys, brackets for keys built at runtime — `data[userChoice]`. Both read the same value.',
      quiz: {
        q: 'Which symbol separates a key from its value in an object?',
        options: ['=', ':', '=>', ','],
        answer: 1,
        explain: 'Objects use key: value — the arrow => belongs to functions and the equals sign to assignment.'
      }
    },
    {
      id: 'js-object-methods',
      name: 'keys()',
      title: 'Object helpers',
      category: 'js-core',
      bonus: true,
      kind: 'method',
      summary: 'Lists keys, values and entries of any object.',
      explanation: '**Bonus — additional.** When you do not know the keys in advance, three static helpers shine. `Object.keys()` returns the property names, `Object.values()` the values, and `Object.entries()` pairs them as `[key, value]` arrays — perfect for `forEach`, `map` and building tables from data you cannot hard-code.',
      syntax: 'Object.keys(obj)   Object.values(obj)   Object.entries(obj)',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Object helpers</title>
</head>
<body>
  <p id="out">…</p>

  <script>
    const student = { name: 'Asha', marks: 92, passed: true };

    // Object.keys() lists the property names
    const names = Object.keys(student);
    const values = Object.values(student);
    const pairs = Object.entries(student);

    const lines = names.map(function (key, i) {
      return key + ' = ' + values[i];
    });
    lines.push('entries: ' + JSON.stringify(pairs));

    document.getElementById('out').innerHTML = lines.join('<br>');
  </script>
</body>
</html>`,
      uses: [
        'Rendering key-value data you cannot predict',
        'Looping over an object like an array',
        'Converting objects to query strings or tables'
      ],
      tip: '`Object.entries()` gives you pairs, so you can `map` them straight into table rows: `entries.map(pair => pair[0] + "=" + pair[1])`.',
      quiz: {
        q: 'Which helper returns [key, value] pairs?',
        options: ['Object.keys()', 'Object.values()', 'Object.entries()', 'Object.pairs()'],
        answer: 2,
        explain: 'entries() returns arrays of [key, value]; keys() returns names and values() returns values.'
      }
    },
    {
      id: 'js-json',
      name: 'JSON',
      title: 'JSON: stringify and parse',
      category: 'js-core',
      bonus: true,
      kind: 'method',
      summary: 'Converts objects to text and text back to objects.',
      explanation: '**Bonus — additional.** **JSON** (JavaScript Object Notation) is a text format every API understands. `JSON.stringify(obj)` turns an object into a text string; `JSON.parse(text)` turns that text back into an object. The conversion is the bridge between your code and storage, servers and `fetch` responses.',
      syntax: 'const text = JSON.stringify(obj);   const back = JSON.parse(text);',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>JSON</title>
</head>
<body>
  <p id="out">…</p>

  <script>
    const student = { name: 'Asha', marks: 92, tags: ['top', 'lab'] };

    // JSON.stringify: object -> text
    const text = JSON.stringify(student);

    // JSON.parse: text -> object
    const back = JSON.parse(text);
    back.marks = 95;

    document.getElementById('out').innerHTML =
      'as text: ' + text + '<br>' +
      'back.marks: ' + back.marks + '<br>' +
      'still an object: ' + (typeof back === 'object');
  </script>
</body>
</html>`,
      uses: [
        'Sending and receiving API data',
        'Saving a settings object in localStorage',
        'Making a deep copy of simple objects'
      ],
      tip: 'JSON text needs double quotes and no functions or comments — `JSON.stringify` silently drops anything it cannot represent, so check the output when something goes missing.',
      quiz: {
        q: 'Which method converts JSON text into a real object?',
        options: ['JSON.stringify', 'JSON.parse', 'JSON.convert', 'JSON.object'],
        answer: 1,
        explain: 'parse() reads the text; stringify() writes it.'
      }
    },
    {
      id: 'js-truthy',
      name: 'truthy',
      title: 'Truthy and falsy values',
      category: 'js-core',
      bonus: true,
      kind: 'concept',
      summary: 'Which values count as true in a condition.',
      explanation: '**Bonus — additional.** Every value is either **truthy** (counts as true) or **falsy** (counts as false). The complete falsy list is short: `false`, `0`, `""` (empty string), `null`, `undefined`, `NaN` and `document.all`. Everything else — including `[]`, `{}` and the string `"0"` — is truthy, which surprises people: an empty array passes an if test!',
      syntax: 'if (value) { … }   runs when value is truthy',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Truthy and falsy</title>
</head>
<body>
  <p id="out">…</p>

  <script>
    // truthy values pass an if test; falsy values fail it
    const samples = [1, 'hi', [], {}, 0, '', null, undefined, NaN];
    const lines = samples.map(function (value) {
      const label = String(value);
      return (value ? 'truthy  ' : 'falsy   ') + (label === '' ? '(empty string)' : label);
    });

    const count = lines.filter(function (line) {
      return line.indexOf('truthy') === 0;
    }).length;

    document.getElementById('out').innerHTML =
      lines.join('<br>') + '<br><br>truthy count: ' + count;
  </script>
</body>
</html>`,
      uses: [
        'Writing short conditions like if (name)',
        'Guarding with defaults: value || "fallback"',
        'Understanding why some checks behave unexpectedly'
      ],
      tip: 'The falsy club has only seven members — memorise them: `false, 0, "", null, undefined, NaN, document.all`. Everything else is truthy.',
      quiz: {
        q: 'Which of these is falsy?',
        options: ['[]', '"0"', 'NaN', '{}'],
        answer: 2,
        explain: 'NaN (not a number) is falsy; empty arrays, the string "0" and empty objects are all truthy.'
      }
    },
    {
      id: 'js-errors',
      name: 'try',
      title: 'try, catch and throw',
      category: 'js-core',
      bonus: true,
      kind: 'statement',
      summary: 'Handles mistakes without crashing the script.',
      explanation: '**Bonus — additional.** Code inside `try` runs first; if it **throws** an error, control jumps to `catch`, where you can respond gracefully instead of stopping the page. `finally` always runs afterwards — cleanup code lives there. You can also throw your own errors with `throw new Error("message")` when input is invalid.',
      syntax: 'try { … } catch (err) { … } finally { … }',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>try and catch</title>
</head>
<body>
  <p id="out">…</p>

  <script>
    function parseAge(text) {
      const n = Number(text);
      if (Number.isNaN(n)) {
        throw new Error('Not a number: ' + text);
      }
      return n;
    }

    let report = '';
    try {
      report += 'parsing 25 … ' + parseAge('25') + '<br>';
      report += 'parsing abc … ';
      parseAge('abc');
      report += 'never reached';
    } catch (err) {
      report += 'caught: ' + err.message + '<br>';
    } finally {
      report += 'finally always runs';
    }

    document.getElementById('out').innerHTML = report;
  </script>
</body>
</html>`,
      uses: [
        'Parsing user input that may be wrong',
        'Handling failed network or storage operations',
        'Keeping one broken part of a page from stopping everything'
      ],
      tip: 'Catch only what you can actually handle. A bare `catch` that hides every error makes bugs invisible — always surface the message somewhere.',
      quiz: {
        q: 'Which block runs whether or not an error happened?',
        options: ['try', 'catch', 'finally', 'throw'],
        answer: 2,
        explain: 'finally executes after try and any catch — the right place for cleanup.'
      }
    }
  );
})(typeof globalThis !== 'undefined' ? globalThis : this);
