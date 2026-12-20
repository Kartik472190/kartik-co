/* Syntax highlighting for HTML code (no dependencies).
   highlight(code) returns an HTML string whose text content is exactly `code`,
   so it can be placed under a transparent <textarea> and stay aligned with it. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.HtmlHighlight = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function escapeHtml(text) {
    return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // Comments | doctype / declarations | tags | unfinished tag at the very end | character entities
  var TOKEN = /<!--[\s\S]*?(?:-->|$)|<![a-zA-Z][^>]*>|<\/?[a-zA-Z][^\s\/>]*(?:\s+[^\s"'=<>`\/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*\s*\/?>|<\/?[a-zA-Z][^\s\/>]*\s*$|&[#a-zA-Z0-9]+;/g;
  var ATTR = /([^\s"'=<>`\/]+)(?:\s*=\s*("[^"]*"|'[^']*'|[^\s"'=<>`]+))?/g;
  var TAG_PARTS = /^(\s*<\/?)([a-zA-Z][^\s\/>]*)([\s\S]*?)(\/?>)$/;

  function renderTag(raw) {
    var parts = TAG_PARTS.exec(raw);
    if (!parts) return escapeHtml(raw);
    var out = '<span class="tok-punct">' + escapeHtml(parts[1]) + '</span>' +
      '<span class="tok-tag">' + escapeHtml(parts[2]) + '</span>';
    var rest = parts[3];
    var last = 0;
    var match;
    ATTR.lastIndex = 0;
    while ((match = ATTR.exec(rest)) !== null) {
      out += escapeHtml(rest.slice(last, match.index));
      out += '<span class="tok-attr">' + escapeHtml(match[1]) + '</span>';
      if (match[2] !== undefined) {
        var equals = match[0].slice(match[1].length, match[0].length - match[2].length);
        out += '<span class="tok-punct">' + escapeHtml(equals) + '</span>' +
          '<span class="tok-value">' + escapeHtml(match[2]) + '</span>';
      }
      last = match.index + match[0].length;
    }
    out += escapeHtml(rest.slice(last));
    out += '<span class="tok-punct">' + escapeHtml(parts[4]) + '</span>';
    return out;
  }

  function highlight(code) {
    var out = '';
    var last = 0;
    var match;
    TOKEN.lastIndex = 0;
    while ((match = TOKEN.exec(code)) !== null) {
      out += escapeHtml(code.slice(last, match.index));
      var raw = match[0];
      var first = raw.charAt(1);
      if (raw.indexOf('<!--') === 0) out += '<span class="tok-comment">' + escapeHtml(raw) + '</span>';
      else if (first === '!') out += '<span class="tok-doctype">' + escapeHtml(raw) + '</span>';
      else if (first === '/' || /[a-zA-Z]/.test(first)) out += renderTag(raw);
      else out += '<span class="tok-entity">' + escapeHtml(raw) + '</span>';
      last = match.index + raw.length;
    }
    out += escapeHtml(code.slice(last));
    // A trailing newline would not create an empty last line inside <pre>; add a space.
    if (code.charAt(code.length - 1) === '\n') out += ' ';
    return out;
  }

  return { highlight: highlight, escapeHtml: escapeHtml };
});
