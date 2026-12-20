/* Tag data — Category 19: Advanced JavaScript
   Deeper language features: scope, closures, classes, promises,
   async/await and modern syntax. */
(function (root) {
  'use strict';
  const DATA = root.HTML_TAGS_DATA || (root.HTML_TAGS_DATA = { categories: [], tags: [] });

  DATA.categories.push({
    id: 'js-advanced',
    name: 'Advanced JavaScript',
    icon: '<svg class="cat-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c2.8 1.6 4.5 4.4 4.5 7.6L14 13.5h-4L7.5 10.6C7.5 7.4 9.2 4.6 12 3Z"/><path d="M9.7 13.5 7.5 20l3.2-1.6M14.3 13.5 16.5 20l-3.2-1.6"/><circle cx="12" cy="9" r="1.4"/></svg>',
    description: 'Go deeper: scope, closures, classes, promises, async code and modern syntax.'
  });

  DATA.tags.push(
    {
      id: 'js-scope',
      name: 'scope',
      title: 'Scope and hoisting',
      category: 'js-advanced',
      bonus: true,
      kind: 'concept',
      summary: 'Where a variable is visible and when it exists.',
      explanation: '**Bonus — additional.** **Scope** decides where a variable can be seen. Variables declared inside a function live only there; outer variables are readable from inner code (the scope chain), but not the other way around. `let` and `const` are block-scoped and exist from their declaration line — before it, touching them throws a temporal dead zone error, unlike the older `var`, which hoists as `undefined`.',
      syntax: 'function f() { const inner = 1; }   // inner is invisible outside f',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Scope</title>
</head>
<body>
  <p id="out">…</p>

  <script>
    const outside = 'visible everywhere in this script';

    function showScope() {
      // scope: this variable only exists inside this function
      const inside = 'visible only inside showScope';
      return outside + '<br>' + inside;
    }

    const lines = [showScope()];
    lines.push('outside still works: ' + outside);
    // lines.push(inside);  would fail — inside is not defined here

    document.getElementById('out').innerHTML = lines.join('<br>');
  </script>
</body>
</html>`,
      uses: [
        'Keeping helper variables private to a function',
        'Avoiding name clashes across a large script',
        'Understanding why some errors say "not defined"'
      ],
      tip: 'Declare variables as close to where they are used as possible — small scopes are easier to reason about and impossible to misuse from far away.',
      quiz: {
        q: 'Where is a variable declared with const inside a function visible?',
        options: ['Everywhere on the page', 'Only inside that function', 'Only in the head', 'In every script file'],
        answer: 1,
        explain: 'Function scope keeps it private; inner functions can still read it through the scope chain.'
      }
    },
    {
      id: 'js-closure',
      name: 'closure',
      title: 'Closures',
      category: 'js-advanced',
      bonus: true,
      kind: 'concept',
      summary: 'Inner functions remember the variables around them.',
      explanation: '**Bonus — additional.** A **closure** is created when a function is defined inside another and keeps a live link to the outer variables — even after the outer function has finished. That remembered memory is what makes counters, private state and event handlers work: the inner function carries its upbringing wherever it goes.',
      syntax: 'function outer() { let n = 0; return function () { return ++n; }; }',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Closures</title>
</head>
<body>
  <p id="out">…</p>

  <script>
    function makeCounter() {
      let count = 0;   // this variable stays alive for the inner function
      // a closure keeps that variable reachable after makeCounter returns
      return function () {
        count += 1;
        return count;
      };
    }

    const next = makeCounter();
    const results = [next(), next(), next()];

    document.getElementById('out').innerHTML =
      'three calls: ' + results.join(', ') + '<br>' +
      'the count survived the outer function';
  </script>
</body>
</html>`,
      uses: [
        'Making private counters and accumulators',
        'Binding data into event handlers',
        'Building factories that return configured functions'
      ],
      tip: 'Each call to `makeCounter` creates its own `count` — two counters never share state, because each closure remembers its own copy.',
      quiz: {
        q: 'What does the inner function keep after the outer function returns?',
        options: ['Nothing — memory is freed', 'A live link to the outer variables', 'Only the return value', 'The whole page'],
        answer: 1,
        explain: 'The closure holds the outer scope, so count can still be read and changed later.'
      }
    },
    {
      id: 'js-this',
      name: 'this',
      title: 'The this keyword',
      category: 'js-advanced',
      bonus: true,
      kind: 'concept',
      summary: 'Refers to the object the code is currently running on.',
      explanation: '**Bonus — additional.** `this` points at the object the function is called **on**. Inside an object method, `this` is that object — `person.greet()` sees `person.name`. In a plain function call `this` is the global object (or `undefined` in strict mode), and arrow functions have no `this` of their own: they borrow the one from around them.',
      syntax: 'person.greet()  →  this === person',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>this</title>
</head>
<body>
  <p id="out">…</p>

  <script>
    const person = {
      name: 'Asha',
      greet: function () {
        return 'Hi, I am ' + this.name;
      },
      rename: function (newName) {
        this.name = newName;
        return this.greet();
      }
    };

    const lines = [person.greet()];
    lines.push(person.rename('Bikash'));
    lines.push('this.name is now: ' + person.name);

    document.getElementById('out').innerHTML = lines.join('<br>');
  </script>
</body>
</html>`,
      uses: [
        'Reading and updating fields of the current object',
        'Building fluent method chains',
        'Understanding callbacks that lose their context'
      ],
      tip: 'Arrow functions do not bind their own `this` — inside a callback where you need the object, use a normal function or store `this` in a variable first.',
      quiz: {
        q: 'In person.greet(), what does this refer to?',
        options: ['The window object', 'The person object', 'The greet function', 'Nothing'],
        answer: 1,
        explain: 'this follows the receiver — the object before the dot when the method is called.'
      }
    },
    {
      id: 'js-classes',
      name: 'class',
      title: 'Classes',
      category: 'js-advanced',
      bonus: true,
      kind: 'statement',
      summary: 'Blueprints for objects with shared behaviour.',
      explanation: '**Bonus — additional.** A `class` packages data (properties set in `constructor`) and behaviour (methods) into one blueprint. `new Student("Asha")` builds an instance from it. Classes also support `extends` for inheritance and `static` for helpers that belong to the class itself rather than to instances — the modern, readable face of object-oriented JavaScript.',
      syntax: 'class Student { constructor(name) { this.name = name; } greet() { … } }',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Classes</title>
</head>
<body>
  <p id="out">…</p>

  <script>
    class Student {
      constructor(name, marks) {
        this.name = name;
        this.marks = marks;
      }

      describe() {
        return this.name + ' scored ' + this.marks;
      }

      static compare(a, b) {
        return a.marks - b.marks;
      }
    }

    const asha = new Student('Asha', 92);
    const bikash = new Student('Bikash', 85);
    const winner = Student.compare(asha, bikash) > 0 ? asha : bikash;

    document.getElementById('out').innerHTML =
      asha.describe() + '<br>' +
      bikash.describe() + '<br>' +
      'higher marks: ' + winner.name;
  </script>
</body>
</html>`,
      uses: [
        'Modelling real things: users, products, cards',
        'Sharing behaviour across many instances',
        'Organising larger programs into clear blueprints'
      ],
      tip: 'Keep the constructor focused on setting up state — move real logic into named methods so each one does one understandable job.',
      quiz: {
        q: 'Which method runs automatically when new creates an instance?',
        options: ['init', 'constructor', 'create', 'start'],
        answer: 1,
        explain: 'constructor sets the properties of each fresh instance.'
      }
    },
    {
      id: 'js-prototype',
      name: 'prototype',
      title: 'Prototypes',
      category: 'js-advanced',
      bonus: true,
      kind: 'concept',
      summary: 'How objects share methods under the hood.',
      explanation: '**Bonus — additional.** Every object has a hidden link to a **prototype** object. When you read a property the object lacks, JavaScript keeps walking up that chain until it finds it — which is how `student.greet()` works when `greet` lives on `Student.prototype`. Sharing one copy of each method on the prototype is why classes are memory-efficient.',
      syntax: 'Student.prototype.greet = function () { … };   Object.getPrototypeOf(obj)',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Prototypes</title>
</head>
<body>
  <p id="out">…</p>

  <script>
    // methods live on the prototype and are shared by every instance
    function Student(name) {
      this.name = name;
    }

    Student.prototype.greet = function () {
      return 'Hi, I am ' + this.name;
    };

    const a = new Student('Asha');
    const b = new Student('Bikash');

    document.getElementById('out').innerHTML =
      a.greet() + '<br>' +
      b.greet() + '<br>' +
      'shared method: ' + (a.greet === b.greet) + '<br>' +
      'prototype found: ' + (Object.getPrototypeOf(a) === Student.prototype);
  </script>
</body>
</html>`,
      uses: [
        'Understanding how class methods are stored',
        'Fixing "method is not a function" confusion',
        'Sharing behaviour without copying code'
      ],
      tip: 'Modern classes are syntax over this same system — knowing the prototype chain explains inheritance, `instanceof`, and where methods come from.',
      quiz: {
        q: 'Where do methods defined in a class body actually live?',
        options: ['Inside every instance', 'On the class prototype', 'In global memory', 'In the constructor'],
        answer: 1,
        explain: 'Instances share one copy stored on the prototype, reached through the hidden link.'
      }
    },
    {
      id: 'js-callbacks',
      name: 'callback',
      title: 'Callbacks and higher-order functions',
      category: 'js-advanced',
      bonus: true,
      kind: 'concept',
      summary: 'Passing functions as values so code can plug in behaviour.',
      explanation: '**Bonus — additional.** A **callback** is a function handed to another function to run at the right moment. Functions that take or return functions are **higher-order functions** — `map`, `sort` and `setTimeout` all are. This is the foundation of every async pattern you will meet: behaviour becomes data you can pass around.',
      syntax: 'items.forEach(function (item) { … });   setTimeout(done, 500);',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Callbacks</title>
</head>
<body>
  <p id="out">…</p>

  <script>
    // a higher-order function runs the callback it is given
    function each(list, callback) {
      const results = [];
      for (const item of list) {
        results.push(callback(item));
      }
      return results;
    }

    const doubled = each([1, 2, 3], function (n) { return n * 2; });
    const labelled = each(['a', 'b'], function (s) { return s.toUpperCase(); });

    document.getElementById('out').innerHTML =
      'each with double: ' + doubled.join(', ') + '<br>' +
      'each with label: ' + labelled.join(', ');
  </script>
</body>
</html>`,
      uses: [
        'Customising what happens per item in a loop',
        'Reacting when an operation finishes',
        'Letting callers decide how to handle a result'
      ],
      tip: 'Name callback parameters for their role — `function (item)`, `function (err, data)` — and remember to call the callback, or the caller waits forever.',
      quiz: {
        q: 'What makes a function higher-order?',
        options: ['It must be async', 'It takes or returns another function', 'It is very long', 'It uses classes'],
        answer: 1,
        explain: 'Accepting or producing functions is the defining trait — map and setTimeout both qualify.'
      }
    },
    {
      id: 'js-promises',
      name: 'Promise',
      title: 'Promises',
      category: 'js-advanced',
      bonus: true,
      kind: 'concept',
      summary: 'A value that arrives later, with success or failure paths.',
      explanation: '**Bonus — additional.** A **Promise** represents a result that does not exist yet. It is *pending*, then *fulfilled* with a value or *rejected* with a reason. Chain `.then()` for success and `.catch()` for failure — the handlers run asynchronously once the promise settles. Promises turn callback pyramids into flat, readable chains.',
      syntax: 'doWork().then(result => …).catch(err => …)',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Promises</title>
</head>
<body>
  <p id="out">…</p>

  <script>
    const out = document.getElementById('out');
    out.textContent = 'waiting for the promise …';

    function wait(ms, message) {
      return new Promise(function (resolve) {
        setTimeout(function () { resolve(message); }, ms);
      });
    }

    wait(700, 'promise fulfilled after 700 ms')
      .then(function (message) {
        out.innerHTML = message + '<br>then() handler ran';
        return wait(400, 'a second step chained with then()');
      })
      .then(function (message) {
        out.innerHTML += '<br>' + message;
      })
      .catch(function (err) {
        out.innerHTML += '<br>something failed: ' + err.message;
      });
  </script>
</body>
</html>`,
      uses: [
        'Waiting for data before updating the page',
        'Chaining steps that must run in order',
        'Routing failures to one catch handler'
      ],
      tip: 'Always attach a `.catch` — an unhandled rejection fails silently in many browsers and becomes a bug you only find later.',
      quiz: {
        q: 'How do you handle the success value of a promise?',
        options: ['.then()', '.catch()', '.done()', '.ok()'],
        answer: 0,
        explain: 'then receives the resolved value; catch receives rejections.'
      }
    },
    {
      id: 'js-async',
      name: 'async',
      title: 'async and await',
      category: 'js-advanced',
      bonus: true,
      kind: 'syntax',
      summary: 'Writes asynchronous code that reads like normal code.',
      explanation: '**Bonus — additional.** Marking a function `async` makes it always return a promise, and `await` pauses it until a promise settles — without blocking the rest of the page. The result arrives like an ordinary value, so error handling falls back to familiar `try / catch`. Under the hood it is still promises; on the surface it is straight-line code.',
      syntax: 'async function load() { const data = await fetchData(); … }',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>async and await</title>
</head>
<body>
  <p id="out">…</p>

  <script>
    const out = document.getElementById('out');

    function wait(ms, value) {
      return new Promise(function (resolve) { setTimeout(function () { resolve(value); }, ms); });
    }

    async function loadDashboard() {
      out.textContent = 'loading …';
      try {
        const user = await wait(500, 'Asha');
        const score = await wait(700, 92);
        out.innerHTML = 'user: ' + user + '<br>score: ' + score +
          '<br>both awaits finished in order';
      } catch (err) {
        out.textContent = 'failed: ' + err.message;
      }
    }

    loadDashboard();
  </script>
</body>
</html>`,
      uses: [
        'Reading several APIs one after another',
        'Keeping loading states tidy around one function',
        'Using try/catch for asynchronous errors'
      ],
      tip: '`await` only works inside an `async` function — and run independent promises in parallel with `Promise.all` instead of awaiting them one by one.',
      quiz: {
        q: 'What does an async function always return?',
        options: ['A plain value', 'A promise', 'undefined only', 'A callback'],
        answer: 1,
        explain: 'async wraps the return value in a promise, which await then unwraps.'
      }
    },
    {
      id: 'js-fetch',
      name: 'fetch',
      title: 'Fetching data',
      category: 'js-advanced',
      bonus: true,
      kind: 'function',
      summary: 'Loads data from a URL and returns a promise.',
      explanation: '**Bonus — additional.** `fetch(url)` requests a resource and returns a promise for the **response**. The response body is not text yet — call `response.json()` (it is also a promise) to parse it. Handle HTTP problems in `catch` or check `response.ok`, because fetch only rejects on network failure, not on 404 or 500 pages.',
      syntax: 'fetch("data.json").then(r => r.json()).then(data => …).catch(err => …)',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>fetch</title>
</head>
<body>
  <p id="out">…</p>

  <script>
    const out = document.getElementById('out');
    out.textContent = 'fetching …';

    fetch('data:application/json,{"msg":"hello from data","n":42}')
      .then(function (response) {
        if (!response.ok) throw new Error('HTTP ' + response.status);
        return response.json();
      })
      .then(function (data) {
        out.innerHTML = 'msg: ' + data.msg + '<br>n: ' + data.n;
      })
      .catch(function (err) {
        out.innerHTML = 'could not load (' + err.message + ')<br>' +
          'a real site would show cached or fallback content here';
      });
  </script>
</body>
</html>`,
      uses: [
        'Loading JSON from an API into the page',
        'Submitting data with POST options',
        'Chaining with async/await for readable flows'
      ],
      tip: '`fetch` resolves even for 404 and 500 responses — always check `response.ok` before parsing, or errors slip through as empty data.',
      quiz: {
        q: 'What does fetch return?',
        options: ['The parsed JSON directly', 'A promise for a response object', 'A string always', 'Nothing'],
        answer: 1,
        explain: 'It promises the response; you then call response.json() to get the parsed body.'
      }
    },
    {
      id: 'js-destructuring',
      name: 'destructuring',
      title: 'Destructuring',
      category: 'js-advanced',
      bonus: true,
      kind: 'syntax',
      summary: 'Unpacks objects and arrays into named variables.',
      explanation: '**Bonus — additional.** **Destructuring** pulls values out of an object or array in one statement: `const { name, marks } = student;` creates both variables at once, and `const [first, second] = list;` does the same for positions. Add defaults for missing values and rename on the fly — it keeps code short when you only need a few pieces of a larger structure.',
      syntax: 'const { name, marks = 0 } = student;   const [a, b] = list;',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Destructuring</title>
</head>
<body>
  <p id="out">…</p>

  <script>
    // destructuring unpacks values into named variables
    const student = { name: 'Asha', marks: 92, grade: 'A' };
    const { name, marks, project = 'none' } = student;

    const [first, second, third = 'default'] = ['x', 'y'];

    function show({ name: studentName, marks: score }) {
      return studentName + ' — ' + score;
    }

    document.getElementById('out').innerHTML =
      'name: ' + name + ', marks: ' + marks + ', project: ' + project + '<br>' +
      'array: ' + first + ', ' + second + ', ' + third + '<br>' +
      'in a function: ' + show(student);
  </script>
</body>
</html>`,
      uses: [
        'Picking a few fields out of API data',
        'Giving parameters clear names at the top of a function',
        'Swapping variables without a temporary'
      ],
      tip: 'The names on the left must match the keys you want — `const { name } = student` only works when the object really has a `name` key (or provide a default).',
      quiz: {
        q: 'What does const { a, b } = obj create?',
        options: ['An array', 'Two variables from matching keys', 'A clone of obj', 'A function'],
        answer: 1,
        explain: 'The braces pull obj.a and obj.b into local variables a and b.'
      }
    },
    {
      id: 'js-spread',
      name: 'spread',
      title: 'Spread and rest',
      category: 'js-advanced',
      bonus: true,
      kind: 'syntax',
      summary: 'Copies collections with … and gathers extra arguments.',
      explanation: '**Bonus — additional.** The `...` operator has two related jobs. As **spread**, it expands a collection: `[...list, extra]` copies an array, `{ ...obj, more: 1 }` copies an object. As **rest**, it gathers the opposite way: `function total(...nums)` collects all remaining arguments into a real array. Same symbol, two directions.',
      syntax: 'const all = [...a, b];   function f(...args) { }',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Spread and rest</title>
</head>
<body>
  <p id="out">…</p>

  <script>
    // spread copies arrays and objects; rest collects the leftovers
    const base = [1, 2, 3];
    const extended = [...base, 4, 5];

    const defaults = { theme: 'dark', size: 'M' };
    const overrides = { ...defaults, size: 'L' };

    function total(...nums) {
      let sum = 0;
      for (const n of nums) sum += n;
      return sum;
    }

    document.getElementById('out').innerHTML =
      'spread array: ' + extended.join(', ') + '<br>' +
      'spread object: theme=' + overrides.theme + ', size=' + overrides.size + ' (overridden)<br>' +
      'rest total(1, 2, 3, 4): ' + total(1, 2, 3, 4);
  </script>
</body>
</html>`,
      uses: [
        'Copying arrays or objects without changing the original',
        'Merging settings with later values winning',
        'Writing functions that accept any number of arguments'
      ],
      tip: 'Spread copies **one level deep** — nested objects are still shared references. For deep copies, use structuredClone or JSON round-tripping.',
      quiz: {
        q: 'In function total(...nums), what does ... do?',
        options: ['Spreads an array out', 'Gathers arguments into an array', 'Copies the function', 'Ends the function'],
        answer: 1,
        explain: 'In parameter position it is rest — it collects the remaining arguments as an array.'
      }
    },
    {
      id: 'js-optional-chaining',
      name: '?.',
      title: 'Optional chaining and ??',
      category: 'js-advanced',
      bonus: true,
      kind: 'syntax',
      summary: 'Safe navigation when a value might be missing.',
      explanation: '**Bonus — additional.** `?.` stops the chain and returns `undefined` when the left side is nullish — so `user?.profile?.name` no longer throws when `user` is missing. The nullish coalescing operator `??` then supplies a default, but only for `null` or `undefined` (unlike `||`, which also treats 0 and "" as empty). Together they replace long existence checks.',
      syntax: 'const city = user?.address?.city ?? "unknown";',
      attributes: [],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Optional chaining</title>
</head>
<body>
  <p id="out">…</p>

  <script>
    const guest = null;
    const member = { name: 'Asha', profile: { city: 'Bharatpur' }, visits: 0 };

    const cityA = guest?.profile?.city ?? 'unknown';
    const cityB = member?.profile?.city ?? 'unknown';
    const visits = member.visits ?? 10;   // 0 is kept, not replaced

    document.getElementById('out').innerHTML =
      'guest city: ' + cityA + '<br>' +
      'member city: ' + cityB + '<br>' +
      'visits with ??: ' + visits + ' (zero stays zero)';
  </script>
</body>
</html>`,
      uses: [
        'Reading deep API fields that may be absent',
        'Replacing chains of if-and-&& guards',
        'Defaulting only real nullish values with ??'
      ],
      tip: 'Use `??` when 0 and "" are meaningful values; use `||` only when any falsy value should trigger the default.',
      quiz: {
        q: 'When does a ?? b fall back to b?',
        options: ['When a is falsy', 'When a is null or undefined', 'When a is 0', 'Never'],
        answer: 1,
        explain: '?? only defaults on nullish values — 0, "" and false are passed through.'
      }
    },
    {
      id: 'js-regex',
      name: 'RegExp',
      title: 'Regular expressions',
      category: 'js-advanced',
      bonus: true,
      kind: 'syntax',
      summary: 'Matches and rewrites text with a compact pattern.',
      explanation: '**Bonus — additional.** A **regular expression** describes a text pattern: `/^[a-z]+$/i` means letters only, ignore case. Test with `.test()`, find with `.match()`, replace with `.replace()`. Character classes like `[0-9]`, anchors `^` and `$`, and the `g` flag cover most everyday validation and parsing jobs.',
      syntax: 'const re = /^[a-z]+$/i;   re.test(text)   text.replace(re, "#")',
      attributes: [
        { name: 'test()', values: 'boolean', desc: 'true when the pattern matches anywhere it should.' },
        { name: 'match()', values: 'array or null', desc: 'returns the pieces that matched.' },
        { name: 'replace()', values: 'new string', desc: 'swaps matches for new text.' },
        { name: 'flags', values: 'g | i | m', desc: 'global, ignore case, multiline behaviour.' }
      ],
      example: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Regular expressions</title>
</head>
<body>
  <p id="out">…</p>

  <script>
    // RegExp tests text against a pattern
    const letters = /^[a-z]+$/i;
    const digits = /[0-9]+/;

    const samples = ['Hello', 'Nepal123', '99', 'ok!'];
    const lines = samples.map(function (text) {
      return text +
        ' → letters:' + letters.test(text) +
        ' digits:' + digits.test(text);
    });

    const cleaned = 'order 42 ready'.replace(/[0-9]+/g, '#');
    lines.push('replace: ' + cleaned);

    document.getElementById('out').innerHTML = lines.join('<br>');
  </script>
</body>
</html>`,
      uses: [
        'Validating emails, names and codes',
        'Extracting numbers or tags from a string',
        'Cleaning up formatting in bulk'
      ],
      tip: 'Start simple and build up — a regex that tries to do everything becomes unreadable. Test tricky patterns in the browser console first.',
      quiz: {
        q: 'What does the i flag do in a regular expression?',
        options: ['Ignores case', 'Replaces instantly', 'Searches globally', 'Makes it multiline'],
        answer: 0,
        explain: 'i means case-insensitive; g means global (all matches) and m changes ^ and $ behaviour.'
      }
    }
  );
})(typeof globalThis !== 'undefined' ? globalThis : this);
