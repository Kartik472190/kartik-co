/* A small HTML checker for beginners (no dependencies).
   check(code) returns a list of hints: { level: 'error' | 'warn' | 'info', line, message }.
   It is not a full validator — it catches the mistakes beginners make most:
   missing or stray closing tags, unclosed comments and retired tags/attributes. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.HtmlChecker = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var VOID_TAGS = ['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr'];
  // Tags whose closing tag may be left out in valid HTML (we stay silent about those).
  var OPTIONAL_END = ['p', 'li', 'dt', 'dd', 'tr', 'td', 'th', 'option', 'optgroup', 'thead', 'tbody', 'tfoot', 'head', 'body', 'html', 'colgroup', 'rt', 'rp'];
  // Tags whose content is text, not markup.
  var RAW_TEXT = ['script', 'style', 'textarea', 'title'];
  var BLOCK_TAGS = ['address', 'article', 'aside', 'blockquote', 'details', 'div', 'dl', 'fieldset', 'figcaption', 'figure', 'footer', 'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'hgroup', 'hr', 'main', 'menu', 'nav', 'ol', 'p', 'pre', 'section', 'table', 'ul'];

  // start tag -> open tags it implicitly closes (only when they are at the top of the stack,
  // i.e. they have no unclosed children). All of these have an optional closing tag.
  var CLOSES = {
    li: ['li'],
    dt: ['dt', 'dd'],
    dd: ['dt', 'dd'],
    td: ['td', 'th'],
    th: ['td', 'th'],
    tr: ['td', 'th', 'tr'],
    thead: ['td', 'th', 'tr', 'thead', 'tbody', 'tfoot'],
    tbody: ['td', 'th', 'tr', 'thead', 'tbody', 'tfoot'],
    tfoot: ['td', 'th', 'tr', 'thead', 'tbody', 'tfoot'],
    option: ['option'],
    optgroup: ['option', 'optgroup'],
    body: ['head']
  };
  BLOCK_TAGS.forEach(function (tag) { if (!CLOSES[tag]) CLOSES[tag] = ['p']; });

  var RETIRED_TAGS = {
    font: 'the <font> tag is retired — style text with CSS (see the <font> page)',
    marquee: 'the <marquee> tag is retired — use a CSS animation (see the <marquee> page)',
    center: 'the <center> tag is retired — use CSS text-align: center (see the <center> page)',
    big: 'the <big> tag is retired — use CSS font-size',
    strike: 'the <strike> tag is retired — use CSS text-decoration: line-through',
    tt: 'the <tt> tag is retired — use CSS font-family: monospace',
    frameset: 'frames are retired — use CSS layout instead',
    frame: 'frames are retired — use CSS layout instead',
    noframes: 'frames are retired — use CSS layout instead',
    acronym: 'the <acronym> tag is retired — use <abbr>',
    applet: 'the <applet> tag is retired — use <object> or <embed>',
    basefont: 'the <basefont> tag is retired — use CSS font-size',
    dir: 'the <dir> tag is retired — use <ul>'
  };

  var RETIRED_ATTRS = {
    body: ['bgcolor', 'background', 'text', 'link', 'vlink', 'alink'],
    h1: ['align'], h2: ['align'], h3: ['align'], h4: ['align'], h5: ['align'], h6: ['align'],
    p: ['align'], div: ['align'], hr: ['align', 'size', 'width', 'color', 'noshade'],
    ul: ['type'], table: ['border', 'bgcolor', 'cellpadding', 'cellspacing', 'align', 'background'],
    tr: ['align', 'valign', 'bgcolor'], th: ['align', 'valign', 'bgcolor', 'width', 'height', 'nowrap'],
    td: ['align', 'valign', 'bgcolor', 'width', 'height', 'nowrap'], caption: ['align'],
    img: ['align', 'border', 'hspace', 'vspace'], a: ['name'], col: ['align', 'valign', 'width'],
    colgroup: ['align', 'valign', 'width'], tbody: ['align', 'valign'], thead: ['align', 'valign'], tfoot: ['align', 'valign']
  };

  var ATTR_RE = /([^\s"'=<>`\/]+)(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?/g;

  function inArray(list, value) { return list.indexOf(value) !== -1; }

  function countNewlines(text, from, to) {
    var count = 0;
    for (var i = from; i < to && i < text.length; i++) if (text.charCodeAt(i) === 10) count++;
    return count;
  }

  function findTagEnd(code, start) {
    var quote = null;
    for (var i = start + 1; i < code.length; i++) {
      var ch = code.charAt(i);
      if (quote) { if (ch === quote) quote = null; }
      else if (ch === '"' || ch === "'") quote = ch;
      else if (ch === '>') return i;
    }
    return -1;
  }

  function attributesOf(raw, name) {
    // raw is the whole tag text; return a map of attribute name -> value ('' when absent)
    var body = raw.replace(/^\s*<\/?[a-zA-Z][^\s\/>]*/, '').replace(/\/?>\s*$/, '');
    var attrs = {};
    var match;
    ATTR_RE.lastIndex = 0;
    while ((match = ATTR_RE.exec(body)) !== null) {
      var value = match[2] === undefined ? '' : match[2].replace(/^["']|["']$/g, '');
      attrs[match[1].toLowerCase()] = value;
    }
    return attrs;
  }

  function scan(code) {
    var tokens = [];
    var i = 0;
    var line = 1;
    while (i < code.length) {
      var lt = code.indexOf('<', i);
      if (lt === -1) break;
      line += countNewlines(code, i, lt);

      if (code.substr(lt, 4) === '<!--') {
        var endComment = code.indexOf('-->', lt + 4);
        var commentEnd = endComment === -1 ? code.length : endComment + 3;
        tokens.push({ type: 'comment', line: line, closed: endComment !== -1 });
        line += countNewlines(code, lt, commentEnd);
        i = commentEnd;
        continue;
      }

      var head = /^<(\/?)([a-zA-Z][^\s\/>]*)/.exec(code.slice(lt, lt + 80));
      if (!head) {
        if (code.charAt(lt + 1) === '!') {
          var declEnd = code.indexOf('>', lt);
          declEnd = declEnd === -1 ? code.length : declEnd + 1;
          tokens.push({ type: 'decl', line: line, raw: code.slice(lt, declEnd) });
          line += countNewlines(code, lt, declEnd);
          i = declEnd;
          continue;
        }
        i = lt + 1;
        continue;
      }

      var name = head[2].toLowerCase();
      var isClosing = head[1] === '/';
      var gt = findTagEnd(code, lt);
      if (gt === -1) {
        tokens.push({ type: 'unfinished', line: line, name: name, closing: isClosing });
        break;
      }
      var raw = code.slice(lt, gt + 1);
      tokens.push({ type: isClosing ? 'close' : 'open', name: name, line: line, raw: raw });
      line += countNewlines(code, lt, gt + 1);
      i = gt + 1;

      if (!isClosing && inArray(RAW_TEXT, name)) {
        var closeRe = new RegExp('</' + name + '\\s*>', 'i');
        var rest = code.slice(i);
        var found = closeRe.exec(rest);
        if (found) {
          line += countNewlines(code, i, i + found.index);
          i += found.index;
        }
      }
    }
    return tokens;
  }

  function check(code) {
    var issues = [];
    var stack = [];
    var tokens = scan(code);

    function add(level, line, message) { issues.push({ level: level, line: line, message: message }); }

    function closeAbove(index, before) {
      // Implicitly close every tag above `index`; report the ones that really need a closing tag.
      while (stack.length - 1 > index) {
        var open = stack.pop();
        if (!inArray(OPTIONAL_END, open.name)) {
          add('error', open.line, '<' + open.name + '> is not closed before ' + before);
        }
      }
    }

    tokens.forEach(function (token) {
      if (token.type === 'comment') {
        if (!token.closed) add('error', token.line, 'This comment is never closed — add --> at the end');
        return;
      }
      if (token.type === 'unfinished') {
        add('warn', token.line, 'This <' + token.name + ' tag is not finished — add > at the end (or you may still be typing)');
        return;
      }
      if (token.type === 'decl') return;

      if (token.type === 'open') {
        var closes = CLOSES[token.name];
        if (closes) {
          while (stack.length && inArray(closes, stack[stack.length - 1].name)) stack.pop();
        }
        var attrs = attributesOf(token.raw, token.name);
        if (RETIRED_TAGS[token.name]) add('info', token.line, RETIRED_TAGS[token.name]);
        var retired = RETIRED_ATTRS[token.name];
        if (retired) {
          Object.keys(attrs).forEach(function (attr) {
            if (inArray(retired, attr)) {
              add('info', token.line, 'The ' + attr + ' attribute of <' + token.name + '> is retired — use CSS instead');
            }
          });
        }
        if (token.name === 'img' && attrs.alt === undefined) {
          add('info', token.line, 'Add an alt attribute to <img> so people who cannot see the image know what it shows');
        }
        var selfClosing = /\/\s*>$/.test(token.raw) || inArray(VOID_TAGS, token.name);
        if (!selfClosing) stack.push({ name: token.name, line: token.line });
        return;
      }

      // closing tag
      var matchIndex = -1;
      for (var j = stack.length - 1; j >= 0; j--) {
        if (stack[j].name === token.name) { matchIndex = j; break; }
      }
      if (matchIndex === -1) {
        add('error', token.line, 'Stray closing tag </' + token.name + '> — there is no matching opening tag');
        return;
      }
      closeAbove(matchIndex, '</' + token.name + '>');
      stack.pop();
    });

    for (var s = stack.length - 1; s >= 0; s--) {
      var open = stack[s];
      if (!inArray(OPTIONAL_END, open.name)) {
        add('error', open.line, 'Missing </' + open.name + '> for the <' + open.name + '> that starts here');
      }
    }

    issues.sort(function (a, b) { return a.line - b.line; });
    return issues;
  }

  function summarize(issues) {
    return {
      errors: issues.filter(function (i) { return i.level === 'error'; }).length,
      warnings: issues.filter(function (i) { return i.level === 'warn'; }).length,
      infos: issues.filter(function (i) { return i.level === 'info'; }).length
    };
  }

  return { check: check, summarize: summarize };
});
