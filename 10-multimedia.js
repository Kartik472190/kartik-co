/* Tag data — Category 10: Multimedia */
(function (root) {
  'use strict';
  const DATA = root.HTML_TAGS_DATA || (root.HTML_TAGS_DATA = { categories: [], tags: [] });

  DATA.categories.push({
    id: 'multimedia',
    name: 'Multimedia',
    icon: '<svg class="cat-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none"/></svg>',
    description: 'Bonus tags (additional) for adding sound and video to a page.'
  });

  DATA.tags.push(
    {
      id: 'audio',
      name: '<audio>',
      title: 'Audio (sound)',
      category: 'multimedia',
      bonus: true,
      kind: 'paired',
      summary: 'Plays a sound file such as music or a voice recording.',
      explanation: '**Bonus — additional.** `<audio>` adds sound to a page. Give it a `src` (the audio file) and `controls` so the visitor gets play, pause and volume buttons. Without `controls` the player is invisible. Put `<source>` elements inside it to offer the same sound in more than one file format.',
      syntax: '<audio src = "sound.mp3" controls> </audio>',
      attributes: [
        { name: 'src', values: 'path of the audio file', desc: 'The sound file to play.', modern: '' },
        { name: 'controls', values: 'no value needed', desc: 'Shows the play / pause / volume buttons.', modern: '' },
        { name: 'autoplay', values: 'no value needed', desc: 'Starts playing as soon as the page loads (browsers often block this unless the sound is muted).', modern: '' },
        { name: 'loop', values: 'no value needed', desc: 'Plays the sound again and again.', modern: '' },
        { name: 'muted', values: 'no value needed', desc: 'Starts with the sound switched off.', modern: '' }
      ],
      example: `<h3>Listen to this tune</h3>
<audio controls>
  <source src="assets/sample-audio.mp3" type="audio/mpeg">
  <source src="assets/sample-audio.ogg" type="audio/ogg">
  Your browser does not support the audio tag.
</audio>`,
      uses: [
        'Music and podcasts',
        'Pronunciation clips in a dictionary',
        'Sound effects in a game'
      ],
      tip: 'The text written between `<audio>` and `</audio>` is shown only by very old browsers that cannot play sound.',
      quiz: {
        q: 'Which attribute makes the play and pause buttons visible?',
        options: ['src', 'controls', 'loop', 'muted'],
        answer: 1,
        explain: 'The controls attribute shows the player controls.'
      }
    },
    {
      id: 'video',
      name: '<video>',
      title: 'Video',
      category: 'multimedia',
      bonus: true,
      kind: 'paired',
      summary: 'Plays a video clip.',
      explanation: '**Bonus — additional.** `<video>` shows a video with player controls. `width` and `height` set its size, `poster` is a picture shown before the video starts, and `controls` shows the play button and the timeline. Use `<source>` children to provide several formats so the video plays in every browser.',
      syntax: '<video src = "movie.mp4" controls width = "400"> </video>',
      attributes: [
        { name: 'src', values: 'path of the video file', desc: 'The video file to play.', modern: '' },
        { name: 'controls', values: 'no value needed', desc: 'Shows the play button, timeline and volume.', modern: '' },
        { name: 'width', values: 'pixels', desc: 'Width of the video player.', modern: '' },
        { name: 'height', values: 'pixels', desc: 'Height of the video player.', modern: '' },
        { name: 'poster', values: 'path of an image', desc: 'Picture shown before the video starts.', modern: '' },
        { name: 'autoplay', values: 'no value needed', desc: 'Starts playing when the page loads (usually needs `muted` as well).', modern: '' },
        { name: 'loop', values: 'no value needed', desc: 'Plays the video again and again.', modern: '' },
        { name: 'muted', values: 'no value needed', desc: 'Starts with the sound switched off.', modern: '' }
      ],
      example: `<h3>Watch this clip</h3>
<video controls width="400" height="225" poster="assets/everest.svg">
  <source src="assets/sample-video.mp4" type="video/mp4">
  <source src="assets/sample-video.webm" type="video/webm">
  Your browser does not support the video tag.
</video>`,
      uses: [
        'Lessons and tutorials',
        'News clips and product demonstrations',
        'A silent background video (`autoplay muted loop`)'
      ],
      tip: 'Press the play button in the live output. MP4 works in almost every browser; WebM is a good second format.',
      quiz: {
        q: 'Which attribute shows a picture before the video starts?',
        options: ['poster', 'preview', 'alt', 'thumb'],
        answer: 0,
        explain: 'The poster attribute gives the address of an image shown before playback.'
      }
    },
    {
      id: 'source',
      name: '<source>',
      title: 'Media source',
      category: 'multimedia',
      bonus: true,
      kind: 'empty',
      summary: 'Offers one media file (audio or video) in a particular format.',
      explanation: '**Bonus — additional.** `<source>` is an **empty tag** placed inside `<audio>` or `<video>`. List the same sound or video in several formats; the browser plays the first one it understands. The `type` attribute tells the browser the file\'s format so it can skip files it cannot play.',
      syntax: '<source src = "movie.mp4" type = "video/mp4">',
      attributes: [
        { name: 'src', values: 'path of the media file', desc: 'The audio or video file.', modern: '' },
        { name: 'type', values: 'video/mp4, video/webm, audio/mpeg, audio/ogg …', desc: 'The format of the file, so the browser knows whether it can play it.', modern: '' }
      ],
      example: `<video controls width="320" height="180" poster="assets/everest.svg">
  <source src="assets/sample-video.mp4" type="video/mp4">
  <source src="assets/sample-video.webm" type="video/webm">
</video>

<audio controls>
  <source src="assets/sample-audio.mp3" type="audio/mpeg">
</audio>`,
      uses: [
        'Providing MP4 and WebM versions of one video',
        'Providing MP3 and Ogg versions of one sound'
      ],
      tip: 'Put the most widely supported format first. The browser uses the first `<source>` it can play and ignores the rest.',
      quiz: {
        q: 'Where is the <source> tag used?',
        options: ['Inside <head>', 'Inside <audio> or <video>', 'Inside <table>', 'Inside <a>'],
        answer: 1,
        explain: 'A source element is a child of audio or video and names one media file.'
      }
    }
  );
})(typeof globalThis !== 'undefined' ? globalThis : this);
