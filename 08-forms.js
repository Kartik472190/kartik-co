/* Tag data — Category 8: Forms */
(function (root) {
  'use strict';
  const DATA = root.HTML_TAGS_DATA || (root.HTML_TAGS_DATA = { categories: [], tags: [] });

  DATA.categories.push({
    id: 'forms',
    name: 'Forms',
    icon: '<svg class="cat-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
    description: 'Collecting information from visitors: text fields, text areas, radio buttons, checkboxes, select boxes and buttons.'
  });

  DATA.tags.push(
    {
      id: 'form',
      name: '<form>',
      title: 'Form',
      category: 'forms',
      kind: 'paired',
      summary: 'A container that collects data from the visitor and sends it to a server.',
      explanation: '`<form>` groups input fields such as text boxes, radio buttons, checkboxes and buttons. Its `action` attribute is the address of the program that will process the data, and `method` says how to send it: `get` puts the data in the web address (good for searches), `post` sends it hidden in the request (good for passwords and changes). Forms are used for login, registration, contact and search pages.',
      syntax: '<form name = "formName" method = "get or post" action = "URL"> ... </form>',
      attributes: [
        { name: 'name', values: 'a name for the form', desc: 'name of the form.', modern: '' },
        { name: 'method', values: 'get | post', desc: 'how the data is sent to the server.', modern: '' },
        { name: 'action', values: 'URL of the program', desc: 'the script or page that processes the form.', modern: '' }
      ],
      example: `<form>
  <label>Username <input type="text" name="UserName"></label>
  <br><br>
  <label>Password <input type="password" name="UserPass"></label>
  <br><br>
  <button type="submit">Log in</button>
</form>`,
      uses: [
        'Login and registration pages',
        'Contact, feedback and comment forms',
        'Search boxes, online orders and quizzes'
      ],
      tip: 'In this playground a form is never sent anywhere: press **Submit** and a message shows which data would be sent. On a real website, `action` points to the server program.',
      quiz: {
        q: 'Which <form> attribute says where the form data should be sent?',
        options: ['method', 'action', 'name', 'target'],
        answer: 1,
        explain: 'action is the address of the program that processes the form data.'
      }
    },
    {
      id: 'input',
      name: '<input>',
      title: 'Input field',
      category: 'forms',
      kind: 'empty',
      summary: 'Creates an input field — a text box, password box, radio button, checkbox, file picker or button.',
      explanation: '`<input>` is the most flexible form tag. Its `type` attribute decides what kind of field appears. `name` is the key under which the typed value is sent to the server, and `value` is the text shown on a button (or the value sent for a radio button or checkbox). `<input>` is an **empty tag**: it has no closing part.',
      syntax: '<input type = "text" name = "UserName" size = "50">',
      attributes: [
        { name: 'type', values: 'text | password | radio | checkbox | submit | reset | file', desc: 'decides the kind of input field. The default is `text`.', modern: '' },
        { name: 'name', values: 'a name for the field', desc: 'the name that is sent with the typed value.', modern: '' },
        { name: 'size', values: 'number of characters (default 20)', desc: 'length of a text field.', modern: 'Still valid' },
        { name: 'value', values: 'text', desc: 'the text shown on a button, or the value sent for a radio button / checkbox.', modern: '' },
        { name: 'placeholder', values: 'hint text', desc: 'Additional feature: a hint shown inside an empty field.', modern: 'Modern extra' }
      ],
      example: `<form>
  <label>Your name:
    <input type="text" name="UserName" size="30" placeholder="Type your name">
  </label>
  <br><br>
  <label>Password:
    <input type="password" name="UserPass">
  </label>
  <br><br>
  <label>Upload a photo:
    <input type="file" name="photo">
  </label>
  <br><br>
  <input type="submit" value="Submit">
  <input type="reset" value="Reset">
</form>`,
      uses: [
        'Names, emails, passwords and other short text',
        'Choosing one option (radio) or several (checkbox)',
        'Uploading files',
        'Submit and reset buttons'
      ],
      tip: 'A password field hides the characters as dots. See the next pages for the radio button and the checkbox, which are also made with `<input>`.',
      quiz: {
        q: 'Which attribute of <input> decides what kind of field appears?',
        options: ['name', 'size', 'type', 'value'],
        answer: 2,
        explain: 'type decides the field: text, password, radio, checkbox, submit, reset, file and more.'
      }
    },
    {
      id: 'input-radio',
      name: '<input type="radio">',
      title: 'Radio button',
      category: 'forms',
      kind: 'empty',
      summary: 'Lets the visitor choose exactly one option from a group.',
      explanation: 'Radio buttons are round. All buttons that share the same `name` belong to one group, and **only one** of them can be selected at a time — when you click another, the previous one is deselected. The `value` attribute is what gets sent to the server when that button is chosen.',
      syntax: '<input type = "radio" name = "result" value = "PASS"> Pass',
      attributes: [
        { name: 'name', values: 'the same name for every button in the group', desc: 'puts the buttons into one group.', modern: '' },
        { name: 'value', values: 'the value to send', desc: 'the value sent when this button is chosen.', modern: '' },
        { name: 'checked', values: 'no value needed', desc: 'Additional feature: makes this button selected when the page loads.', modern: 'Modern extra' }
      ],
      example: `<form>
  <p><b>Result:</b></p>
  <input type="radio" name="result" value="PASS" checked> Pass
  <input type="radio" name="result" value="Fail"> Fail

  <p><b>Gender:</b></p>
  <input type="radio" name="gender" value="male"> Male
  <input type="radio" name="gender" value="female"> Female
  <input type="radio" name="gender" value="other"> Other
</form>`,
      uses: [
        'Yes / no questions',
        'Choosing a gender, payment method or delivery option',
        'Quiz questions that have one correct answer'
      ],
      tip: 'Try clicking the buttons in the live output: the two groups work separately because each group has its own `name`.',
      quiz: {
        q: 'What happens when you click a second radio button that has the same name as the first?',
        options: ['Both stay selected', 'The first one is deselected', 'The page reloads', 'The button disappears'],
        answer: 1,
        explain: 'Radio buttons with the same name form one group; only one can be selected.'
      }
    },
    {
      id: 'input-checkbox',
      name: '<input type="checkbox">',
      title: 'Checkbox',
      category: 'forms',
      kind: 'empty',
      summary: 'Lets the visitor choose several options at once.',
      explanation: 'Checkboxes are square. Unlike radio buttons, each checkbox can be ticked or unticked **independently**, so a visitor can pick many items. Give each checkbox its own `name` so the server knows which ones were ticked.',
      syntax: '<input type = "checkbox" name = "Rara Lake"> Rara Lake',
      attributes: [
        { name: 'name', values: 'a name for this checkbox', desc: 'the name sent when the box is ticked.', modern: '' },
        { name: 'value', values: 'the value to send', desc: 'the value that is sent. Useful for checkboxes too.', modern: '' },
        { name: 'checked', values: 'no value needed', desc: 'Additional feature: ticks the box when the page loads.', modern: 'Modern extra' }
      ],
      example: `<h3>List of Lakes in Nepal</h3>
<form>
  <input type="checkbox" name="shey_phoksundo" value="yes"> Shey Phoksundo Lake<br>
  <input type="checkbox" name="rara" value="yes"> Rara Lake<br>
  <input type="checkbox" name="goshai_kunda" value="yes"> Goshai Kunda Lake<br>
</form>`,
      uses: [
        'Hobbies, interests and favourite foods',
        '"I agree to the rules" boxes',
        'Selecting several items from a list'
      ],
      tip: 'Use radio buttons when **one** answer is allowed, checkboxes when **many** answers are allowed.',
      quiz: {
        q: 'How many checkboxes in the same list can be ticked at the same time?',
        options: ['Only one', 'As many as the visitor wants', 'None', 'Exactly two'],
        answer: 1,
        explain: 'Checkboxes are independent; any number can be ticked.'
      }
    },
    {
      id: 'label',
      name: '<label>',
      title: 'Label for a field',
      category: 'forms',
      kind: 'paired',
      summary: 'Gives an input field a caption; clicking the caption focuses the field.',
      explanation: '`<label>` tells the visitor what to type in a field. You can wrap the text and the `<input>` together inside `<label>` … `</label>`, or give the label a `for` attribute that matches the field\'s `id`. Clicking the label puts the cursor in its field, which helps a lot on touch screens.',
      syntax: '<label> Username <input type = "text" name = "UserName"> </label>',
      attributes: [
        { name: 'for', values: 'the id of the input field', desc: 'Additional feature: connects the label to a field by its `id`.', modern: 'Modern extra' }
      ],
      example: `<form>
  <label for="fullname">Full name:</label>
  <input type="text" id="fullname" name="fullname">
  <br><br>

  <label>
    Email:
    <input type="text" name="email">
  </label>
</form>`,
      uses: [
        'Captioning every text box, checkbox and radio button',
        'Making forms easier to use, especially on phones'
      ],
      tip: 'Both ways work: wrapping the field inside the label, or linking them with `for` and `id`. Click a label in the live output to see the cursor jump into its field.',
      quiz: {
        q: 'What happens when you click a <label> that is connected to a text field?',
        options: ['The page reloads', 'The cursor moves into that field', 'The text is deleted', 'Nothing'],
        answer: 1,
        explain: 'A label passes the click to its input field, which makes forms easier to use.'
      }
    },
    {
      id: 'textarea',
      name: '<textarea>',
      title: 'Text area (multi-line text box)',
      category: 'forms',
      kind: 'paired',
      summary: 'A box where the visitor can type several lines of text.',
      explanation: 'Unlike a text field, `<textarea>` allows line breaks, so it is good for longer messages, comments or emails. It is a **paired** tag: the text between `<textarea>` and `</textarea>` is the starting content of the box. `rows` sets its height and `cols` its width.',
      syntax: '<textarea name = "BodyArea" rows = "7" cols = "30"> Enter your message here... </textarea>',
      attributes: [
        { name: 'name', values: 'a name for the field', desc: 'the name sent when the form is submitted.', modern: '' },
        { name: 'rows', values: 'number of lines', desc: 'height of the text area.', modern: '' },
        { name: 'cols', values: 'number of characters', desc: 'width of the text area.', modern: '' }
      ],
      example: `<form>
  <b>Comments:</b><br>
  <textarea rows="7" cols="25" name="details">Write your comment here.....</textarea>
</form>`,
      uses: [
        'Comments and feedback',
        'Contact messages and emails',
        'Long answers in an online quiz'
      ],
      tip: 'This is the reference material\'s Example 15. Try typing several lines in the live output — a normal text field would not let you press Enter.',
      quiz: {
        q: 'Which tag creates a multi-line text box?',
        options: ['<input type="text">', '<textarea>', '<select>', '<label>'],
        answer: 1,
        explain: '<textarea> allows several lines of text; rows and cols set its size.'
      }
    },
    {
      id: 'select',
      name: '<select>',
      title: 'Select box (drop-down list)',
      category: 'forms',
      kind: 'paired',
      summary: 'Creates a drop-down list from which the visitor picks an option.',
      explanation: '`<select>` creates the drop-down box, and each `<option>` inside it is one choice. It works like a group of radio buttons (one choice) or checkboxes (several, with the `multiple` attribute), but it takes much less space on the page.',
      syntax: '<select name = "District"> <option value = "MUGU"> Mugu </option> </select>',
      attributes: [
        { name: 'name', values: 'a name for the field', desc: 'the name sent with the chosen option.', modern: '' },
        { name: 'multiple', values: 'no value needed', desc: 'Additional feature: lets the visitor choose more than one option.', modern: 'Modern extra' }
      ],
      example: `<form>
  <p><b>Select a District</b></p>
  <select name="District">
    <option value="MUGU">Mugu</option>
    <option value="Manang">Manang</option>
    <option value="Panchthar">Panchthar</option>
    <option value="Siraha">Siraha</option>
    <option value="Kapilvastu">Kapilvastu</option>
  </select>
</form>`,
      uses: [
        'Choosing a country, district, class or category',
        'Any long list of choices where only one is needed'
      ],
      tip: 'This is the reference material\'s Example 17. Click the box in the live output to open the list.',
      quiz: {
        q: 'Which tag creates a drop-down list?',
        options: ['<option>', '<select>', '<ul>', '<input type="list">'],
        answer: 1,
        explain: '<select> creates the drop-down; the <option> tags inside it are the choices.'
      }
    },
    {
      id: 'option',
      name: '<option>',
      title: 'Option in a select box',
      category: 'forms',
      kind: 'paired',
      summary: 'One choice inside a <select> drop-down.',
      explanation: 'Each `<option>` … `</option>` is one item in a drop-down list. The text between the tags is shown to the visitor; the `value` attribute is what gets sent to the server when that item is chosen. The first option is selected by default.',
      syntax: '<option value = "MUGU"> Mugu </option>',
      attributes: [
        { name: 'value', values: 'the value to send', desc: 'the value sent when this option is chosen.', modern: '' },
        { name: 'selected', values: 'no value needed', desc: 'Additional feature: makes this option selected when the page loads.', modern: 'Modern extra' }
      ],
      example: `<form>
  <label for="job">Occupation:</label>
  <select id="job" name="occupation">
    <option value="student">Student</option>
    <option value="teacher">Teacher</option>
    <option value="engineer">Engineer</option>
    <option value="other">Other</option>
  </select>
</form>`,
      uses: [
        'Every item of a drop-down list',
        'Choosing which item is shown first with `selected`'
      ],
      tip: 'An `<option>` can only be used inside a `<select>` (or `<optgroup>`). It cannot stand alone.',
      quiz: {
        q: 'Where must an <option> tag be placed?',
        options: ['Anywhere in the body', 'Inside a <select> element', 'Inside <head>', 'Inside a <table>'],
        answer: 1,
        explain: 'Options are the children of a select box.'
      }
    },
    {
      id: 'button',
      name: '<button>',
      title: 'Button',
      category: 'forms',
      kind: 'paired',
      summary: 'A clickable button that can hold text, images or other tags.',
      explanation: '`<button>` creates a button. Inside it you can put text, an image or other HTML. The `type` attribute says what it does: `submit` sends the form to the server, `reset` clears the fields, and `button` does nothing until JavaScript is added. The reference material shows submit and reset buttons made with `<input type="submit">`; `<button>` is the more flexible modern way.',
      syntax: '<button type = "submit"> Submit </button>',
      attributes: [
        { name: 'type', values: 'submit | reset | button', desc: 'what the button does (submit and reset).', modern: '' },
        { name: 'name', values: 'a name for the button', desc: 'Additional feature: name sent when the button is pressed.', modern: 'Modern extra' },
        { name: 'value', values: 'a value to send', desc: 'Additional feature: value sent with the name.', modern: 'Modern extra' }
      ],
      example: `<form>
  <label>Your name: <input type="text" name="name"></label>
  <br><br>
  <button type="submit">Submit</button>
  <button type="reset">Reset</button>
</form>`,
      uses: [
        'Sending or clearing a form',
        'Any clickable action on a page: menus, dialogs, games'
      ],
      tip: 'A `<button>` inside a form is a **submit** button unless you write `type="button"`. Type something and press Reset in the live output to see it clear the field.',
      quiz: {
        q: 'Which type of button clears the fields of a form?',
        options: ['submit', 'reset', 'button', 'clear'],
        answer: 1,
        explain: 'A reset button (type="reset") returns the form fields to their starting values.'
      }
    }
  );
})(typeof globalThis !== 'undefined' ? globalThis : this);
