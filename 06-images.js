/* Tag data — Category 6: Images */
(function (root) {
  'use strict';
  const DATA = root.HTML_TAGS_DATA || (root.HTML_TAGS_DATA = { categories: [], tags: [] });

  DATA.categories.push({
    id: 'images',
    name: 'Images',
    icon: '<svg class="cat-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="m21 16-5-5L6 20"/></svg>',
    description: 'Adding pictures to a page and controlling their size, position and spacing.'
  });

  DATA.tags.push(
    {
      id: 'img',
      name: '<img>',
      title: 'Image',
      category: 'images',
      kind: 'empty',
      summary: 'Puts a picture on the page.',
      explanation: '`<img>` is an **empty (self-closing) tag** — it has no closing tag. The `src` attribute tells the browser which image file to show, and `alt` gives a text description for people who cannot see the image. Common picture formats are `.jpg`, `.png`, `.gif` and `.svg`. The old `align`, `border`, `hspace` and `vspace` attributes are replaced by CSS.',
      syntax: '<img src = "Path of Image / Source of Image">',
      attributes: [
        { name: 'src', values: 'path and file name, e.g. images/photo.jpg', desc: 'Where the image file is stored.', modern: '' },
        { name: 'alt', values: 'a short text', desc: 'text shown if the image cannot be displayed.', modern: 'Still required — good for accessibility' },
        { name: 'width', values: 'pixels or percentage', desc: 'width of the image.', modern: 'Still valid (CSS `width` also works)' },
        { name: 'height', values: 'pixels or percentage', desc: 'height of the image.', modern: 'Still valid (CSS `height` also works)' },
        { name: 'align', values: 'left | center | right', desc: 'position of the image.', modern: 'CSS `float: left | right`, or `display: block; margin: 0 auto` to centre' },
        { name: 'border', values: 'pixels', desc: 'thickness of the border around the image.', modern: 'CSS `border`' },
        { name: 'hspace', values: 'pixels', desc: 'space to the left and right of the image.', modern: 'CSS `margin-left` / `margin-right`' },
        { name: 'vspace', values: 'pixels', desc: 'space above and below the image.', modern: 'CSS `margin-top` / `margin-bottom`' }
      ],
      example: `<h2>Inserting an image in an HTML document</h2>

<img src="assets/everest.svg" alt="Mount Everest" width="200" height="130">

<img src="assets/pokhara.svg" alt="Boat on a lake in Pokhara"
     style="border: 5px solid #1e3a8a; margin: 10px;">

<p>
  <img src="assets/everest.svg" alt="Mount Everest" width="80" height="52"
       style="float: left; margin: 0 12px 4px 0;">
  This picture floats on the left and the text wraps around it.
</p>`,
      uses: [
        'Photos, logos and banners',
        'Icons, diagrams and maps',
        'Pictures inside table cells or inside a link'
      ],
      tip: 'Always write `alt`. If the image cannot load, the visitor sees that text instead. Check the path too: a file inside a folder named `images` is written `images/photo.jpg`.',
      quiz: {
        q: 'Which attribute tells the browser which image file to display?',
        options: ['href', 'alt', 'src', 'name'],
        answer: 2,
        explain: 'src (source) holds the path and name of the image file.'
      }
    }
  );
})(typeof globalThis !== 'undefined' ? globalThis : this);
