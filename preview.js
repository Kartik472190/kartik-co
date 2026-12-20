/* Live preview: renders the edited HTML inside a sandboxed <iframe>.
   The iframe cannot read or change this page (it has no same-origin access).
   A small bridge script inside the iframe reports link clicks, form submissions
   and JavaScript errors back to the page instead of navigating away. */
(function (root) {
  'use strict';

  var BASE_STYLE = [
    'html{-webkit-text-size-adjust:100%}',
    'body{margin:16px}',
    'img,video{max-width:100%}',
    'button,input,select,textarea{font:inherit}'
  ].join('');

  var BRIDGE_SCRIPT = [
    '(function(){',
    'function send(type,data){try{parent.postMessage({source:"html-playground-preview",type:type,data:data||{}},"*");}catch(e){}}',
    'window.addEventListener("error",function(e){send("error",{message:e.message,line:e.lineno});});',
    'document.addEventListener("click",function(e){',
    'var a=e.target&&e.target.closest?e.target.closest("a[href]"):null;',
    'if(!a)return;',
    'var href=a.getAttribute("href")||"";',
    'if(href.charAt(0)==="#"){',
    // Browsers turn a #link inside an srcdoc frame into about:blank#..., which would wipe the preview.
    // So bookmark links are scrolled by hand.
    'e.preventDefault();',
    'var id="";try{id=decodeURIComponent(href.slice(1));}catch(err){id=href.slice(1);}',
    'var target=id?document.getElementById(id)||document.getElementsByName(id)[0]:null;',
    'if(target)target.scrollIntoView();',
    'else if(!id||id.toLowerCase()==="top")window.scrollTo(0,0);',
    'return;',
    '}',
    'e.preventDefault();',
    'send("link",{href:href,target:a.getAttribute("target")||""});',
    '},true);',
    'document.addEventListener("submit",function(e){',
    'e.preventDefault();',
    'var f=e.target,fields=[];',
    'try{new FormData(f).forEach(function(v,k){fields.push(k+" = "+(typeof v==="string"?v:(v&&v.name)||"[file]"));});}catch(err){}',
    'send("submit",{method:(f.getAttribute("method")||"get").toUpperCase(),action:f.getAttribute("action")||"(this page)",fields:fields});',
    '},true);',
    '})();'
  ].join('\n');

  function isFullDocument(code) {
    return /<!doctype\s|<html[\s>]/i.test(code);
  }

  function escapeAttr(value) {
    return String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  }

  /* When the page is opened from disk (file://), a sandboxed frame may not load local
     files. In that case assets/... paths in src / href / poster attributes are replaced
     by data: URLs taken from js/assets-inline.js (see tools/build-inline-assets.js). */
  var ASSET_ATTR = /\b(src|href|poster)(\s*=\s*)(["'])assets\/([A-Za-z0-9._-]+)\3/g;

  function shouldInlineAssets() {
    return !!root.location && root.location.protocol === 'file:' && !!root.HTML_PLAYGROUND_ASSETS;
  }

  function inlineAssets(code) {
    var map = root.HTML_PLAYGROUND_ASSETS;
    if (!map) return code;
    return code.replace(ASSET_ATTR, function (match, attr, equals, quote, name) {
      return map[name] ? attr + equals + quote + map[name] + quote : match;
    });
  }

  /* Build a complete HTML document from a fragment (or pass a full document through).
     options.baseHref     – absolute URL that relative paths (images, audio) resolve against
     options.bridge       – include the bridge script (used for the live preview only)
     options.inlineAssets – replace assets/... paths with data: URLs (file:// only) */
  function buildDocument(code, options) {
    options = options || {};
    if (options.inlineAssets) code = inlineAssets(code);
    var head = '<meta charset="UTF-8">' +
      '<meta name="viewport" content="width=device-width, initial-scale=1">' +
      (options.baseHref ? '<base href="' + escapeAttr(options.baseHref) + '">' : '') +
      '<style>' + BASE_STYLE + '</style>' +
      (options.bridge ? '<script>' + BRIDGE_SCRIPT + '<\/script>' : '');

    if (isFullDocument(code)) {
      if (/<head[^>]*>/i.test(code)) return code.replace(/<head[^>]*>/i, function (match) { return match + head; });
      if (/<html[^>]*>/i.test(code)) return code.replace(/<html[^>]*>/i, function (match) { return match + '<head>' + head + '</head>'; });
      return head + code;
    }
    return '<!DOCTYPE html><html lang="en"><head>' + head + '</head><body>' + code + '</body></html>';
  }

  function Preview(iframe) {
    this.iframe = iframe;
    this.handlers = [];
    var self = this;
    root.addEventListener('message', function (event) {
      if (event.source !== iframe.contentWindow) return;
      var message = event.data;
      if (!message || message.source !== 'html-playground-preview') return;
      self.handlers.forEach(function (fn) { fn(message.type, message.data || {}); });
    });
  }

  Preview.prototype.render = function (code) {
    this.iframe.srcdoc = buildDocument(code, { bridge: true, inlineAssets: shouldInlineAssets() });
  };

  Preview.prototype.onMessage = function (fn) {
    this.handlers.push(fn);
  };

  root.HtmlPreview = {
    Preview: Preview,
    buildDocument: buildDocument,
    isFullDocument: isFullDocument,
    shouldInlineAssets: shouldInlineAssets
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
