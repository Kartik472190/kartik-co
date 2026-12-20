# HTML Learning Playground

An interactive website for learning the HTML tags in **Computer Science, Grade 9**
(Curriculum Development Centre, Nepal), Chapter 4, pages 92–123.

Every tag has a short lesson, its syntax, the attributes the book lists (with the modern
replacement where the book uses a retired one), a ready-made example, and a live output
that updates while you edit the code.

## How to open it

- **Double-click `index.html`.** It works offline, straight from disk.
- Or serve this folder and open the address in a browser, for example
  `python3 -m http.server 8080` and then `http://localhost:8080/`.

No build step and no frameworks: plain HTML, CSS and JavaScript.

## What is inside

**60 entries in 10 categories** — 49 from the book and 11 bonus entries that are not in the
book. The full list with book pages is in [`TAGS.md`](TAGS.md).

| Category | Entries |
| --- | --- |
| Basics & Structure | `<!DOCTYPE html>`, `<html>`, `<head>`, `<title>`, `<body>`, `style=""`, `<style>` (bonus) |
| Headings | `<h1>` … `<h6>` |
| Text Formatting | `<!-- -->`, `<p>`, `<br>`, `&nbsp;`, `<b>`, `<i>`, `<u>`, `<sup>`, `<sub>`, `<hr>`, `<font>`, `<marquee>`, `<center>`, `<span>` (bonus) |
| Lists | `<ul>`, `<ol>`, `<li>`, `<dl>`, `<dt>`, `<dd>` |
| Links | `<a>`, `<nav>` |
| Images | `<img>` |
| Tables | `<table>`, `<tr>`, `<th>`, `<td>`, `<caption>` |
| Forms | `<form>`, `<input>`, radio, checkbox, `<label>`, `<textarea>`, `<select>`, `<option>`, `<button>` |
| Layout & Semantic HTML | `<div>`, `<header>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>` (the last six: bonus) |
| Multimedia (bonus) | `<audio>`, `<video>`, `<source>` |

Each lesson shows: what the tag does in simple words · syntax · the line as the book writes it ·
attributes table · common use cases · a tip · a quick-check question.

## Features

- **Tag list** grouped by category, with filters *All / Book / Bonus* and a tick beside each tag you have learned.
- **Search** by tag name, by what the tag does, or by an attribute (try `bold`, `h1`, `href`, `<input type="radio">`). Press `/` to jump to the search box; Enter opens the first result.
- **Code editor** with line numbers, syntax highlighting, Tab = 2 spaces, automatic indentation, and `Ctrl + Enter` to run.
- **Live output** that updates while you type (auto-run can be switched off), plus a *Phone* view.
- **Beginner checker** that points out unclosed or stray tags, unclosed comments and retired tags/attributes.
- **Your edits are kept** in the browser, so an example is still there after a reload. *Reset* brings the original back.
- **Mark as learned** with a progress bar; **light and dark themes**.
- **Free code editor** for any HTML, plus *Copy*, *Download* (`.html`) and *New tab*.
- Works on desktop, tablet and phone (on phones: *Learn / Code / Output* tabs).

## About the examples

- **The examples are modernised.** The book teaches `<font>`, `<marquee>`, `<center>` and attributes
  such as `bgcolor`, `align` and `border`, which modern HTML has retired. Each lesson still shows the
  book's own line under "Your book writes it like this", but the code you run uses CSS instead.
  The attribute tables have a *Modern way* column.
- **Bonus tags** carry a *Bonus* badge. They are not in the book.
- The preview runs in a sandboxed frame: scripts inside it cannot read or change the playground page.
  Links and forms in the preview do not leave the page; a small message shows where a link would go
  or which form data would be sent.

## Project structure

```
index.html              page skeleton (tag list, lesson, editor, preview)
css/styles.css          all styling, light and dark themes, responsive layout
js/data/01-structure.js … 10-multimedia.js   one file per category: categories + tag lessons
js/highlight.js         HTML syntax highlighter used by the editor
js/checker.js           beginner HTML checker
js/editor.js            code editor (line numbers, Tab / Enter handling)
js/preview.js           builds the document for the live output and bridges links / forms
js/app.js               application logic: routing, search, lessons, progress, theme
js/assets-inline.js     generated: sample assets as data: URLs (used only when opened from disk)
assets/                 sample image (SVG), sound (MP3, Ogg) and video (MP4, WebM)
assets/fonts/           Patrick Hand (handwriting font, SIL Open Font License) for the project work
project-work/           the project work on A4 paper: HTML-Tags-Project-Work.pdf and .html
tools/                  scripts that regenerate the helper files, the project work and the PDF
tests/                  automated checks (see below)
TAGS.md                 every tag with its category, type and book page
```

## Project work on A4 paper (handwriting style)

`project-work/HTML-Tags-Project-Work.pdf` is the whole project written up as a school
project work: 59 A4 pages with ruled lines and a handwriting-style font. It has a cover page,
certificate, acknowledgement, index with page numbers, introduction, objectives, tools,
procedure, all 60 tag entries (explanation, syntax, example, output, uses), conclusion and
bibliography. Name, class, roll number, school and teacher are left blank to fill in.

`project-work/HTML-Tags-Project-Work.html` is the same document as a web page with a
*Print / Save as PDF* button. Keep it inside this folder so the example pictures load.

To rebuild after changing the lessons:

```
node tools/build-project-work.js   # the HTML only
node tools/make-project-pdf.js     # HTML + PDF with the index page numbers filled in
                                   # (needs: npm i --no-save playwright pdfjs-dist)
```

## Testing

Data, examples, checker, highlighter and page skeleton (no dependencies):

```
node tests/validate.js
```

Real-browser test of all features (needs Playwright with Chromium):

```
npm i --no-save playwright
npx playwright install chromium
node tests/browser-test.js
```

It opens `index.html` from disk and runs 82 checks: every one of the 60 lessons (editor content,
clean checker result, output rendered, images and media loaded), search, editing and auto-run,
saved edits, the checker, keyboard shortcuts, quiz, progress, theme, layouts, link and form
handling in the preview, the free editor, downloads, phone and tablet layouts, and that the
sandboxed output cannot change the page. Pass a different address as the first argument to test a
served copy, and a folder as the second argument to save screenshots.

## Regenerating helper files

```
node tools/build-inline-assets.js   # after changing files in assets/
node tools/build-tag-list.js        # after changing js/data/*.js
```
When the page is opened from disk, browsers do not let a sandboxed frame load local files, so the
sample image, sound and video are embedded as data: URLs for that case. When the page is served
over http, the files in `assets/` are used directly.
