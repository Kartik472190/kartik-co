/* Code editor: a <textarea> with line numbers and syntax highlighting.
   The textarea text is transparent and sits on top of a <pre> that shows the
   highlighted copy, so the caret and selection line up with the coloured code. */
(function (root) {
  'use strict';

  function CodeEditor(rootEl) {
    this.root = rootEl;
    this.textarea = rootEl.querySelector('.editor-textarea');
    this.highlightEl = rootEl.querySelector('.editor-highlight');
    this.gutterEl = rootEl.querySelector('.editor-gutter');
    this.changeHandlers = [];
    this.cursorHandlers = [];
    this.runHandlers = [];
    this._bind();
    this.refresh();
  }

  CodeEditor.prototype._bind = function () {
    var self = this;
    var ta = this.textarea;

    ta.addEventListener('input', function () {
      self.refresh();
      self.changeHandlers.forEach(function (fn) { fn(ta.value); });
    });

    ta.addEventListener('scroll', function () { self._syncScroll(); });

    ['keyup', 'click', 'select', 'focus'].forEach(function (type) {
      ta.addEventListener(type, function () { self._emitCursor(); });
    });

    ta.addEventListener('keydown', function (event) { self._onKeyDown(event); });
  };

  CodeEditor.prototype._onKeyDown = function (event) {
    var ta = this.textarea;
    var key = event.key;

    if ((event.ctrlKey || event.metaKey) && key === 'Enter') {
      event.preventDefault();
      this.runHandlers.forEach(function (fn) { fn(); });
      return;
    }

    if (key === 'Escape') {
      // Let keyboard users leave the editor (Tab is used for indentation inside it).
      ta.blur();
      return;
    }

    if (event.ctrlKey || event.metaKey || event.altKey) return;

    if (key === 'Tab') {
      event.preventDefault();
      this._insert('  ');
      return;
    }

    if (key === 'Enter') {
      var value = ta.value;
      var start = ta.selectionStart;
      var end = ta.selectionEnd;
      if (start !== end) return;
      var lineStart = value.lastIndexOf('\n', start - 1) + 1;
      var indent = /^[ \t]*/.exec(value.slice(lineStart, start))[0];
      var before = value.slice(0, start);
      var after = value.slice(start);

      if (indent === '' && !/>\s*$/.test(before)) return; // nothing to keep

      event.preventDefault();
      if (/>$/.test(before) && /^<\//.test(after)) {
        // The caret sits between an opening tag and its closing tag: put them on separate lines.
        this._insert('\n' + indent + '  \n' + indent);
        var caret = ta.value.length - (indent.length + 1);
        ta.setSelectionRange(caret, caret);
      } else {
        this._insert('\n' + indent);
      }
      this._emitCursor();
    }
  };

  CodeEditor.prototype._insert = function (text) {
    var ta = this.textarea;
    ta.focus();
    var before = ta.value;
    var inserted = false;
    try {
      // execCommand keeps the browser's undo history working.
      inserted = document.execCommand('insertText', false, text);
    } catch (error) {
      inserted = false;
    }
    if (!inserted || ta.value === before) {
      var start = ta.selectionStart;
      var end = ta.selectionEnd;
      ta.setRangeText(text, start, end, 'end');
      ta.dispatchEvent(new Event('input', { bubbles: true }));
    }
  };

  CodeEditor.prototype._syncScroll = function () {
    var ta = this.textarea;
    this.highlightEl.scrollTop = ta.scrollTop;
    this.highlightEl.scrollLeft = ta.scrollLeft;
    this.gutterEl.scrollTop = ta.scrollTop;
  };

  CodeEditor.prototype._cursor = function () {
    var value = this.textarea.value;
    var pos = this.textarea.selectionStart;
    var line = 1;
    for (var i = value.indexOf('\n'); i !== -1 && i < pos; i = value.indexOf('\n', i + 1)) line++;
    var lineStart = value.lastIndexOf('\n', pos - 1) + 1;
    return { line: line, column: pos - lineStart + 1 };
  };

  CodeEditor.prototype._emitCursor = function () {
    var info = this._cursor();
    this.cursorHandlers.forEach(function (fn) { fn(info); });
  };

  CodeEditor.prototype.getValue = function () {
    return this.textarea.value;
  };

  CodeEditor.prototype.setValue = function (code) {
    var ta = this.textarea;
    ta.value = code;
    ta.setSelectionRange(0, 0);
    ta.scrollTop = 0;
    ta.scrollLeft = 0;
    this.refresh();
  };

  CodeEditor.prototype.refresh = function () {
    var code = this.textarea.value;
    this.highlightEl.innerHTML = root.HtmlHighlight.highlight(code);
    var lines = code.split('\n').length;
    var numbers = new Array(lines);
    for (var i = 0; i < lines; i++) numbers[i] = i + 1;
    this.gutterEl.textContent = numbers.join('\n');
    this._syncScroll();
    this._emitCursor();
  };

  CodeEditor.prototype.focus = function () {
    this.textarea.focus();
  };

  CodeEditor.prototype.onChange = function (fn) { this.changeHandlers.push(fn); };
  CodeEditor.prototype.onCursor = function (fn) { this.cursorHandlers.push(fn); };
  CodeEditor.prototype.onRun = function (fn) { this.runHandlers.push(fn); };

  root.CodeEditor = CodeEditor;
})(typeof globalThis !== 'undefined' ? globalThis : this);
