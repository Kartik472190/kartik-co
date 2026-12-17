# Every tag in the HTML Learning Playground

Generated from `js/data/*.js` by `tools/build-tag-list.js`.

Source: *Computer Science, Grade 9* (Curriculum Development Centre, Nepal), Chapter 4, book pages 92–123.

**60 entries**: 49 from the book and 11 bonus entries that are not in the book.

"Retired" means the tag is no longer part of modern HTML; its lesson shows the CSS to use instead.

## Basics & Structure (7)

| Tag | Name | Type | In the book | What it does |
| --- | --- | --- | --- | --- |
| `<!DOCTYPE html>` | DOCTYPE declaration | Special | p. 93 | Tells the browser which version of HTML the page is written in. |
| `<html>` | Root element | Paired | p. 93 | The container that holds everything else on the page. |
| `<head>` | Document head | Paired | p. 93 | Holds information about the page that is not shown on the page itself. |
| `<title>` | Page title | Paired | p. 93–94 | Sets the title of the page, shown in the browser tab. |
| `<body>` | Document body | Paired | p. 93, 101 | Contains everything the visitor actually sees on the page. |
| `style=""` | style attribute (inline CSS) | Attribute | p. 123 | Lets you apply CSS directly to one element. |
| `<style>` | CSS style block | Paired | Bonus | A block where you write CSS rules for the whole page. |

## Headings (6)

| Tag | Name | Type | In the book | What it does |
| --- | --- | --- | --- | --- |
| `<h1>` | Heading level 1 | Paired | p. 96 | The biggest heading — the main title of a page. |
| `<h2>` | Heading level 2 | Paired | p. 96, 101 | A big section heading, smaller than <h1>. |
| `<h3>` | Heading level 3 | Paired | p. 96, 112 | A sub-section heading, smaller than <h2>. |
| `<h4>` | Heading level 4 | Paired | p. 96 | A small heading for minor sections. |
| `<h5>` | Heading level 5 | Paired | p. 96 | A very small heading. |
| `<h6>` | Heading level 6 | Paired | p. 96 | The smallest heading of all. |

## Text Formatting (14)

| Tag | Name | Type | In the book | What it does |
| --- | --- | --- | --- | --- |
| `<!-- -->` | Comment | Special | p. 94–95 | Adds a note in the source code that the browser does not show. |
| `<p>` | Paragraph | Paired | p. 95 | Creates a paragraph of text. |
| `<br>` | Line break | Empty | p. 92, 95 | Starts a new line without starting a new paragraph. |
| `&nbsp;` | Non-breaking space | Special | p. 95 | Adds an extra space that the browser will not remove. |
| `<b>` | Bold text | Paired | p. 97 | Makes text bold so that it stands out. |
| `<i>` | Italic text | Paired | p. 97 | Makes text slanted (italic). |
| `<u>` | Underlined text | Paired | p. 97 | Draws a line under the text. |
| `<sup>` | Superscript | Paired | p. 97 | Raises text above the line — for powers and ordinals. |
| `<sub>` | Subscript | Paired | p. 97 | Lowers text below the line — for chemical formulas. |
| `<hr>` | Horizontal line | Empty | p. 96–97 | Draws a horizontal line across the page to separate content. |
| `<font>` | Font (retired tag) | Paired | p. 93, 97–98 · Retired | Old tag that changed the face, size and colour of text. Retired — use CSS instead. |
| `<marquee>` | Marquee (retired tag) | Paired | p. 98–99 · Retired | Old tag that made text or images scroll across the page. Retired — use a CSS animation instead. |
| `<center>` | Center (retired tag) | Paired | p. 112 · Retired | Old tag that centred everything inside it. Retired — use CSS text-align: center. |
| `<span>` | Inline container | Paired | Bonus | A small box inside a line of text, used to style a few words. |

## Lists (6)

| Tag | Name | Type | In the book | What it does |
| --- | --- | --- | --- | --- |
| `<ul>` | Unordered list (bullets) | Paired | p. 103–104 | Creates a bulleted list where the order does not matter. |
| `<ol>` | Ordered list (numbering) | Paired | p. 104–105 | Creates a numbered list where the order matters. |
| `<li>` | List item | Paired | p. 103–105 | One item inside a <ul> or <ol> list. |
| `<dl>` | Description list | Paired | p. 105 | Creates a list of terms with their descriptions. |
| `<dt>` | Description term | Paired | p. 105 | The term (the word being explained) in a description list. |
| `<dd>` | Description details | Paired | p. 105 | The description (explanation) of a term in a description list. |

## Links (2)

| Tag | Name | Type | In the book | What it does |
| --- | --- | --- | --- | --- |
| `<a>` | Anchor (hyperlink) | Paired | p. 100–103 | Creates a link to another page, a place on the same page, a file or an email. |
| `<nav>` | Navigation section | Paired | p. 102 | A container for the page’s navigation links. |

## Images (1)

| Tag | Name | Type | In the book | What it does |
| --- | --- | --- | --- | --- |
| `<img>` | Image | Empty | p. 92, 106–107 | Puts a picture on the page. |

## Tables (5)

| Tag | Name | Type | In the book | What it does |
| --- | --- | --- | --- | --- |
| `<table>` | Table | Paired | p. 107–112 | Creates a table made of rows and columns. |
| `<tr>` | Table row | Paired | p. 107–108, 112 | One horizontal row of a table. |
| `<th>` | Table heading cell | Paired | p. 107–108, 114 | A heading cell — its text is bold and centred automatically. |
| `<td>` | Table data cell | Paired | p. 107–114 | One data cell of a table. |
| `<caption>` | Table caption | Paired | p. 109 | Gives a table a short title. |

## Forms (9)

| Tag | Name | Type | In the book | What it does |
| --- | --- | --- | --- | --- |
| `<form>` | Form | Paired | p. 115 | A container that collects data from the visitor and sends it to a server. |
| `<input>` | Input field | Empty | p. 115–120 | Creates an input field — a text box, password box, radio button, checkbox, file picker or button. |
| `<input type="radio">` | Radio button | Empty | p. 117–118 | Lets the visitor choose exactly one option from a group. |
| `<input type="checkbox">` | Checkbox | Empty | p. 118 | Lets the visitor choose several options at once. |
| `<label>` | Label for a field | Paired | p. 116 | Gives an input field a caption; clicking the caption focuses the field. |
| `<textarea>` | Text area (multi-line text box) | Paired | p. 116–117 | A box where the visitor can type several lines of text. |
| `<select>` | Select box (drop-down list) | Paired | p. 119 | Creates a drop-down list from which the visitor picks an option. |
| `<option>` | Option in a select box | Paired | p. 119 | One choice inside a <select> drop-down. |
| `<button>` | Button | Paired | p. 120 | A clickable button that can hold text, images or other tags. |

## Layout & Semantic HTML (7)

| Tag | Name | Type | In the book | What it does |
| --- | --- | --- | --- | --- |
| `<div>` | Division (block container) | Paired | p. 121–122 | A general-purpose box for grouping content, usually to style or position it. |
| `<header>` | Header area | Paired | Bonus | The top part of a page or section — logo, title, intro. |
| `<main>` | Main content | Paired | Bonus | The main content of the page — the part that is unique to this page. |
| `<section>` | Themed section | Paired | Bonus | A themed block of content, usually with its own heading. |
| `<article>` | Independent piece of content | Paired | Bonus | A piece of content that makes sense on its own — a post, news story or comment. |
| `<aside>` | Side content | Paired | Bonus | Side content related to the main content — a sidebar, tip or related links. |
| `<footer>` | Footer area | Paired | Bonus | The bottom part of a page or section — copyright, contact, links. |

## Multimedia (3)

| Tag | Name | Type | In the book | What it does |
| --- | --- | --- | --- | --- |
| `<audio>` | Audio (sound) | Paired | Bonus | Plays a sound file such as music or a voice recording. |
| `<video>` | Video | Paired | Bonus | Plays a video clip. |
| `<source>` | Media source | Empty | Bonus | Offers one media file (audio or video) in a particular format. |
