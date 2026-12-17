/* Tag data — Category 7: Tables */
(function (root) {
  'use strict';
  const DATA = root.HTML_TAGS_DATA || (root.HTML_TAGS_DATA = { categories: [], tags: [] });

  DATA.categories.push({
    id: 'tables',
    name: 'Tables',
    icon: '<svg class="cat-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16"/></svg>',
    description: 'Rows, columns, heading cells, captions and cells that span several rows or columns.'
  });

  const TABLE_CSS = `<style>
  table { border-collapse: collapse; }
  th, td { border: 1px solid #333; padding: 6px 12px; }
  th { background-color: #e0f2fe; }
</style>`;

  DATA.tags.push(
    {
      id: 'table',
      name: '<table>',
      title: 'Table',
      category: 'tables',
      kind: 'paired',
      summary: 'Creates a table made of rows and columns.',
      explanation: 'A table is built from rows (`<tr>`) and cells (`<td>` for data, `<th>` for headings), all placed inside `<table>` … `</table>`. Tables are meant for **data** such as marks, prices or timetables. The reference material styles tables with the old `border`, `bgcolor`, `cellpadding`, `cellspacing` and `align` attributes; today we use CSS.',
      syntax: '<table> <tr> <td> data </td> </tr> </table>',
      attributes: [
        { name: 'border', values: 'pixels (default 0)', desc: 'thickness of the table border.', modern: 'CSS `border` on the table **and** its cells' },
        { name: 'bgcolor', values: 'colour name or #hex', desc: 'background colour of the table.', modern: 'CSS `background-color`' },
        { name: 'width', values: 'pixels or percentage', desc: 'width of the table.', modern: 'CSS `width`' },
        { name: 'height', values: 'pixels or percentage', desc: 'height of the table.', modern: 'CSS `height`' },
        { name: 'align', values: 'LEFT | CENTER | RIGHT', desc: 'horizontal position of the table.', modern: 'CSS `margin: 0 auto` (centre) or `float`' },
        { name: 'cellpadding', values: 'pixels', desc: 'space between the cell content and its border.', modern: 'CSS `padding` on `th` and `td`' },
        { name: 'cellspacing', values: 'pixels', desc: 'space between the cells.', modern: 'CSS `border-spacing` (when `border-collapse` is `separate`)' },
        { name: 'background', values: 'image file', desc: 'background image of the table.', modern: 'CSS `background-image`' }
      ],
      example: `${TABLE_CSS}

<table>
  <tr>
    <th>Sunday</th>
    <th>Monday</th>
    <th>Tuesday</th>
    <th>Wednesday</th>
  </tr>
  <tr>
    <td>5</td>
    <td>7</td>
    <td>10</td>
    <td>21</td>
  </tr>
  <tr>
    <td>11</td>
    <td>13</td>
    <td>3</td>
    <td>4</td>
  </tr>
</table>`,
      uses: [
        'Marksheets, attendance and timetables',
        'Price lists and comparison charts',
        'Any information that fits into rows and columns'
      ],
      tip: 'Use tables for data, not for laying out a whole page. For page layout use `<div>` and the semantic tags.',
      quiz: {
        q: 'The reference material writes <TABLE BORDER="1">. How do you draw table borders today?',
        options: ['<table border="1"> is the only way', 'With CSS: table, th, td { border: 1px solid #333; }', 'With the <border> tag', 'With <table line="1">'],
        answer: 1,
        explain: 'The border attribute is retired. CSS border on the table and its cells draws the lines.'
      }
    },
    {
      id: 'tr',
      name: '<tr>',
      title: 'Table row',
      category: 'tables',
      kind: 'paired',
      summary: 'One horizontal row of a table.',
      explanation: 'Every row starts with `<tr>` and ends with `</tr>`. Inside a row you place `<th>` heading cells or `<td>` data cells. Each row should have the same number of cells as the other rows, unless a cell uses `colspan` or `rowspan`.',
      syntax: '<tr> <td> data </td> <td> data </td> </tr>',
      attributes: [
        { name: 'align', values: 'left | center | right', desc: 'horizontal alignment of the cells in this row.', modern: 'CSS `text-align`' },
        { name: 'valign', values: 'top | middle | bottom', desc: 'vertical alignment of the cells in this row.', modern: 'CSS `vertical-align`' }
      ],
      example: `<style>
  table { border-collapse: collapse; }
  th, td { border: 1px solid #333; padding: 6px 12px; }
</style>

<table>
  <tr>
    <th>Name</th>
    <th>Age</th>
  </tr>
  <tr style="background-color: #fef3c7;">
    <td>Krishna</td>
    <td>25</td>
  </tr>
  <tr style="text-align: center;">
    <td>Shiva</td>
    <td>30</td>
  </tr>
  <tr>
    <td>Ram</td>
    <td>22</td>
  </tr>
</table>`,
      uses: [
        'Each line of data in a table',
        'Grouping the cells that belong to the same record'
      ],
      tip: '`<tr>` goes directly inside `<table>` (or inside `<thead>`, `<tbody>`, `<tfoot>`). It can never contain another `<tr>`.',
      quiz: {
        q: 'Which tag creates one row of a table?',
        options: ['<td>', '<tr>', '<th>', '<row>'],
        answer: 1,
        explain: '<tr> means table row.'
      }
    },
    {
      id: 'th',
      name: '<th>',
      title: 'Table heading cell',
      category: 'tables',
      kind: 'paired',
      summary: 'A heading cell — its text is bold and centred automatically.',
      explanation: '`<th>` is used instead of `<td>` for the cells of the **header row**. Browsers show its text in bold and centred. `colspan` and `rowspan` work on it just as they do on `<td>`, so one heading can cover several columns or rows.',
      syntax: '<tr> <th> Heading </th> </tr>',
      attributes: [
        { name: 'colspan', values: 'number of columns', desc: 'the cell stretches across several columns.', modern: 'Still valid' },
        { name: 'rowspan', values: 'number of rows', desc: 'the cell stretches down several rows.', modern: 'Still valid' },
        { name: 'align', values: 'left | center | right', desc: 'horizontal alignment inside the cell.', modern: 'CSS `text-align`' },
        { name: 'valign', values: 'top | middle | bottom', desc: 'vertical alignment inside the cell.', modern: 'CSS `vertical-align`' }
      ],
      example: `<style>
  table { border-collapse: collapse; }
  th, td { border: 1px solid #333; padding: 6px 12px; }
  th { background-color: #bae6fd; }
</style>

<table>
  <tr>
    <th rowspan="2">Name</th>
    <th colspan="3">Marks</th>
  </tr>
  <tr>
    <th>Java</th>
    <th>Python</th>
    <th>Flutter</th>
  </tr>
  <tr>
    <td>Biwash</td>
    <td>80</td>
    <td>90</td>
    <td>85</td>
  </tr>
  <tr>
    <td>Bidhya</td>
    <td>75</td>
    <td>85</td>
    <td>90</td>
  </tr>
</table>`,
      uses: [
        'Column titles in the first row of a table',
        'Row titles in the first column',
        'A heading that covers several columns (`colspan`) or rows (`rowspan`)'
      ],
      tip: 'This is the reference material\'s "Working with rowspan and colspan" table, with the rows put in the right order.',
      quiz: {
        q: 'How does the browser show text inside <th>?',
        options: ['In italics', 'Bold and centred', 'Underlined', 'In a different colour'],
        answer: 1,
        explain: 'Table heading cells are bold and centred by default.'
      }
    },
    {
      id: 'td',
      name: '<td>',
      title: 'Table data cell',
      category: 'tables',
      kind: 'paired',
      summary: 'One data cell of a table.',
      explanation: '`<td>` holds one piece of data inside a row. The text is left-aligned by default. You can put other tags inside a cell — for example `<b>`, `<a>` or `<img>` — and you can make a cell wider with `colspan` or taller with `rowspan`.',
      syntax: '<tr> <td> data </td> </tr>',
      attributes: [
        { name: 'colspan', values: 'number of columns', desc: 'the cell stretches across several columns.', modern: 'Still valid' },
        { name: 'rowspan', values: 'number of rows', desc: 'the cell stretches down several rows.', modern: 'Still valid' },
        { name: 'align', values: 'left | center | right', desc: 'horizontal alignment inside the cell.', modern: 'CSS `text-align`' },
        { name: 'valign', values: 'top | middle | bottom', desc: 'vertical alignment inside the cell.', modern: 'CSS `vertical-align`' }
      ],
      example: `<style>
  table { border-collapse: collapse; }
  th, td { border: 1px solid #333; padding: 6px 12px; }
</style>

<table>
  <tr>
    <th>Place</th>
    <th>Description</th>
  </tr>
  <tr>
    <td>Pashupatinath Temple</td>
    <td>Hindu temple in Kathmandu</td>
  </tr>
  <tr>
    <td colspan="2" style="text-align: center;">One cell across two columns</td>
  </tr>
  <tr>
    <td>
      <img src="assets/everest.svg" alt="Mount Everest" width="80" height="52">
    </td>
    <td style="vertical-align: middle;">An image inside a cell</td>
  </tr>
</table>`,
      uses: [
        'Every ordinary cell of data in a table',
        'Cells that span several columns or rows',
        'Holding an image, a link or even a small list'
      ],
      tip: 'the reference material\'s Examples 9 and 10 show `valign` and `align` on `<td>`. The modern equivalents are `vertical-align` and `text-align` in a `style` attribute.',
      quiz: {
        q: 'Which attribute makes a cell stretch across two columns?',
        options: ['rowspan="2"', 'colspan="2"', 'width="2"', 'span="2"'],
        answer: 1,
        explain: 'colspan joins columns horizontally; rowspan joins rows vertically.'
      }
    },
    {
      id: 'caption',
      name: '<caption>',
      title: 'Table caption',
      category: 'tables',
      kind: 'paired',
      summary: 'Gives a table a short title.',
      explanation: '`<caption>` is written right after the opening `<table>` tag. Its text is shown centred above the table. To place it below the table older examples use `align="bottom"`; today we use the CSS `caption-side: bottom` property.',
      syntax: '<table> <caption> Title </caption> ... </table>',
      attributes: [
        { name: 'align', values: 'TOP | BOTTOM', desc: 'places the caption above or below the table.', modern: 'CSS `caption-side: top | bottom`' }
      ],
      example: `<style>
  table { border-collapse: collapse; }
  th, td { border: 1px solid #333; padding: 6px 12px; }
  caption { font-weight: bold; padding: 6px; }
</style>

<table>
  <caption>Visit Nepal - Famous Places</caption>
  <tr>
    <th>Place</th>
    <th>Highlights</th>
  </tr>
  <tr>
    <td>Pashupatinath Temple</td>
    <td>Ancient architecture</td>
  </tr>
  <tr>
    <td>Boudhanath Stupa</td>
    <td>Religious rituals</td>
  </tr>
</table>`,
      uses: [
        'The title of a marksheet, price list or timetable',
        'Explaining in one line what the table shows'
      ],
      tip: 'The caption must be the **first** child of `<table>`, before the first `<tr>`.',
      quiz: {
        q: 'Where is the <caption> tag placed?',
        options: ['After </table>', 'Right after the opening <table> tag', 'Inside a <td>', 'Inside <head>'],
        answer: 1,
        explain: 'The caption is the first child of the table element.'
      }
    }
  );
})(typeof globalThis !== 'undefined' ? globalThis : this);
