/* Course Outline and Renderer */

// Define course topics with a list of lessons for HTML, CSS, and JavaScript.
const COURSE = {
  HTML: [
    { id: 'html-elements-browser', title: 'Elements and Browser', learn: `
      <h3>📘 Learn and Code Examples</h3>
      <h3>1. What are Elements in Web Development?</h3>
      <p>In web development, <strong>elements</strong> are the fundamental building blocks of web pages. An element usually starts with an opening tag, might contain content and/or other elements, and ends with a closing tag.</p>
      <p><strong>Example:</strong></p>
      <pre><code>&lt;p&gt;This is a paragraph element.&lt;/p&gt;</code></pre>
      <p>Here:</p>
      <ul>
        <li><code>&lt;p&gt;</code> = opening tag</li>
        <li><code>This is a paragraph element.</code> = element content</li>
        <li><code>&lt;/p&gt;</code> = closing tag</li>
      </ul>
      <p>So the full element is: <code>&lt;p&gt;...&lt;/p&gt;</code></p>

      <h3>2. Types of HTML Elements</h3>
      <h4>a) Block-level elements</h4>
      <ul>
        <li>Always start on a new line.</li>
        <li>Take up the full width of their parent container.</li>
        <li>Examples: <code>&lt;div&gt;</code>, <code>&lt;h1&gt;</code>-<code>&lt;h6&gt;</code>, <code>&lt;p&gt;</code>, <code>&lt;ul&gt;</code>, <code>&lt;ol&gt;</code></li>
      </ul>
      <pre><code>&lt;h1&gt;This is a Heading&lt;/h1&gt;
&lt;p&gt;This is a paragraph. It starts on a new line.&lt;/p&gt;</code></pre>
      <h4>b) Inline elements</h4>
      <ul>
        <li>Do <em>not</em> start on a new line.</li>
        <li>Only take the necessary width of their content.</li>
        <li>Examples: <code>&lt;span&gt;</code>, <code>&lt;a&gt;</code>, <code>&lt;strong&gt;</code>, <code>&lt;em&gt;</code></li>
      </ul>
      <pre><code>&lt;p&gt;This is a &lt;strong&gt;bold&lt;/strong&gt; word and this is &lt;em&gt;italic&lt;/em&gt;.&lt;/p&gt;</code></pre>
      <h4>c) Void (empty) elements</h4>
      <ul>
        <li>Do <em>not</em> have closing tags or content.</li>
        <li>Examples: <code>&lt;br&gt;</code>, <code>&lt;img&gt;</code>, <code>&lt;hr&gt;</code>, <code>&lt;input&gt;</code></li>
      </ul>
      <pre><code>&lt;p&gt;This is a line with a break.&lt;br&gt;This is after the break.&lt;/p&gt;</code></pre>

      <h3>3. Attributes of Elements</h3>
      <p>Elements can have <strong>attributes</strong> to provide extra information. Attributes are always written in the opening tag.</p>
      <pre><code>&lt;a href="https://www.example.com" target="_blank"&gt;Visit Example&lt;/a&gt;</code></pre>
      <p>Here:</p>
      <ul>
        <li><code>href</code> = attribute name (link destination)</li>
        <li><code>"https://www.example.com"</code> = attribute value</li>
        <li><code>target="_blank"</code> = opens the link in a new tab</li>
      </ul>

      <h3>4. How the Browser Works with Elements</h3>
      <p>A web browser (Chrome, Firefox, Safari, Edge) interprets HTML elements and displays them visually.</p>
      <ol>
        <li>Parse HTML – reads code and identifies elements</li>
        <li>Build DOM (Document Object Model) – a tree of elements</li>
        <li>Apply CSS – styles attached to elements</li>
        <li>Run JavaScript – makes elements interactive</li>
        <li>Render to Screen – displays the final webpage</li>
      </ol>
      <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
  &lt;title&gt;My First Page&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1&gt;Hello Browser!&lt;/h1&gt;
  &lt;p&gt;This is how the browser renders elements.&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>

      <h3>5. DOM (Document Object Model)</h3>
      <p>The DOM is how the browser structures elements. Every element is a <strong>node</strong> in the tree. JavaScript can change these nodes dynamically.</p>
      <pre><code>&lt;p id="demo"&gt;Hello!&lt;/p&gt;

&lt;script&gt;
  document.getElementById("demo").innerHTML = "Hello, World!";
&lt;/script&gt;</code></pre>
      <p>➡️ The browser first shows "Hello!", then the script changes it to "Hello, World!".</p>

      <h3>✅ Summary</h3>
      <ul>
        <li>Elements are HTML building blocks.</li>
        <li>They can be block, inline, or void.</li>
        <li>Elements may have attributes.</li>
        <li>Browsers read elements, create the DOM, and render the page.</li>
        <li>Developers use CSS for styling and JS for interactivity.</li>
      </ul>
    `, quizzes: [
      { q: 'Which of the following is a block-level element?', options: ['<span>','<div>','<strong>','<em>'], answer: 1 },
      { q: 'Which element does not require a closing tag?', options: ['<p>','<h1>','<br>','<div>'], answer: 2 },
      { q: 'The attribute used in <a> to define the link destination is:', options: ['src','href','alt','id'], answer: 1 },
      { q: 'What does a browser do first when it loads a webpage?', options: ['Apply CSS styling','Render the screen immediately','Parse HTML elements','Run JavaScript functions'], answer: 2 },
      { q: 'In the DOM, elements are represented as:', options: ['Colors','Strings','Nodes in a tree structure','Java methods'], answer: 2 },
      { q: 'Which tag is used for inserting an image into a webpage?', options: ['<a>','<img>','<src>','<image>'], answer: 1 }
    ], tryit: {
      prompt: 'Create a page with an <h1> and a <p> that says "Hello Don Bosco!"',
      starter: '<!doctype html>\n<html>\n  <head><meta charset="utf-8"><title>Try It</title></head>\n  <body>\n    <!-- Add your elements here -->\n  </body>\n</html>'
    }},
    { id: 'html-head-nested', title: 'Head and Nested Elements', learn: `
      <h3>📘 Learn and Code Examples</h3>
      <h3>1. The &lt;head&gt; Element in HTML</h3>
      <p>The <code>&lt;head&gt;</code> element is a container for <strong>metadata</strong> (data about the webpage). It contains information that is <em>not</em> directly displayed on the page, but helps the browser and search engines understand your website.</p>
      <p><strong>Common contents of &lt;head&gt;:</strong></p>
      <h4>Title of the page</h4>
      <pre><code>&lt;head&gt;
  &lt;title&gt;My Web Page&lt;/title&gt;
&lt;/head&gt;</code></pre>
      <p>This defines the title shown in the <strong>browser tab</strong> and when users bookmark your site.</p>
      <h4>Meta information</h4>
      <pre><code>&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;meta name="description" content="Learning web development with examples"&gt;
  &lt;meta name="keywords" content="HTML, CSS, JavaScript, learning"&gt;
  &lt;meta name="author" content="John Doe"&gt;
  &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
&lt;/head&gt;</code></pre>
      <ul>
        <li><code>charset</code> defines character encoding (UTF-8 is standard).</li>
        <li><code>description</code> and <code>keywords</code> help with SEO.</li>
        <li><code>author</code> defines page author.</li>
        <li><code>viewport</code> makes the page responsive on mobile devices.</li>
      </ul>
      <h4>Linking CSS</h4>
      <pre><code>&lt;head&gt;
  &lt;link rel="stylesheet" href="styles.css"&gt;
&lt;/head&gt;</code></pre>
      <h4>Importing JavaScript</h4>
      <pre><code>&lt;head&gt;
  &lt;script src="app.js"&gt;&lt;/script&gt;
&lt;/head&gt;</code></pre>
      <h4>Favicon (icon shown in browser tab)</h4>
      <pre><code>&lt;head&gt;
  &lt;link rel="icon" type="image/png" href="favicon.png"&gt;
&lt;/head&gt;</code></pre>
      <p>⚡ Key takeaway: The <code>&lt;head&gt;</code> acts like the “settings” and “information panel” for your webpage.</p>

      <h3>2. Nested Elements in HTML</h3>
      <p><strong>Nesting</strong> means placing an element inside another element. This is extremely common in building structured web pages.</p>
      <p>Example of nested elements:</p>
      <pre><code>&lt;div&gt;
  &lt;h1&gt;Welcome to My Page&lt;/h1&gt;
  &lt;p&gt;This is a paragraph inside a div.&lt;/p&gt;
&lt;/div&gt;</code></pre>
      <p>➡️ The <code>&lt;h1&gt;</code> and <code>&lt;p&gt;</code> are nested inside the <code>&lt;div&gt;</code>.</p>
      <h4>Correct vs Incorrect Nesting</h4>
      <p>✅ Correct Nesting:</p>
      <pre><code>&lt;p&gt;This is &lt;strong&gt;nested correctly&lt;/strong&gt;.&lt;/p&gt;</code></pre>
      <p>❌ Incorrect Nesting:</p>
      <pre><code>&lt;p&gt;This is &lt;strong&gt;not nested properly.&lt;/p&gt;&lt;/strong&gt;</code></pre>
      <p>👉 Always make sure <em>tags open and close in the correct order</em> (like stacking boxes).</p>

      <h3>3. Hierarchy in Nested Elements (Parent &amp; Child)</h3>
      <p><strong>Parent element</strong>: The element that contains others. <strong>Child elements</strong>: The elements nested inside the parent.</p>
      <pre><code>&lt;ul&gt;
  &lt;li&gt;Item 1&lt;/li&gt;
  &lt;li&gt;Item 2&lt;/li&gt;
&lt;/ul&gt;</code></pre>
      <p><code>&lt;ul&gt;</code> = parent element. <code>&lt;li&gt;</code> elements = children.</p>

      <h3>4. Nesting inside &lt;head&gt; and &lt;body&gt;</h3>
      <ul>
        <li><code>&lt;head&gt;</code> contains metadata and links.</li>
        <li><code>&lt;body&gt;</code> contains visible/nested elements displayed in the browser.</li>
      </ul>
      <p>Example of full structure:</p>
      <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
  &lt;title&gt;Nested Example&lt;/title&gt;
  &lt;meta charset="UTF-8"&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;div&gt;
    &lt;h1&gt;Hello World&lt;/h1&gt;
    &lt;p&gt;This paragraph is nested inside a div.&lt;/p&gt;
  &lt;/div&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>

      <h3>✅ Summary</h3>
      <ul>
        <li><code>&lt;head&gt;</code> defines metadata like title, meta tags, CSS/JS links, and favicon.</li>
        <li><strong>Nested elements</strong> help structure HTML. Elements can be parent/child.</li>
        <li>Always nest tags properly to avoid errors.</li>
      </ul>
    `, quizzes: [
      { q: 'Which element defines the title shown in the browser tab?', options: ['<h1>','<meta>','<title>','<head>'], answer: 2 },
      { q: 'Which <meta> attribute makes a website responsive on mobile devices?', options: ['name="keywords"','charset="UTF-8"','name="description"','name="viewport"'], answer: 3 },
      { q: 'Where should metadata information go in an HTML document?', options: ['Inside the <body>','Inside the <title>','Inside the <head>','After the <!DOCTYPE>'], answer: 2 },
      { q: 'Which of the following is an example of correct nesting?', options: ['<p><strong>Hello</p></strong>','<p><em>Hello</em></p>','<div><h1>Hello</div></h1>','<ul><li>Item 1</ul></li>'], answer: 1 },
      { q: 'In HTML nesting, which term refers to the element that contains other elements?', options: ['Child','Parent','Sibling','Attribute'], answer: 1 },
      { q: 'Which of the following can be placed inside the <head>?', options: ['<title>','<meta>','<link>','All of the above'], answer: 3 }
    ], tryit: { prompt: 'Add a <link> to a stylesheet in <head> and nest a <strong> inside a <p>.', starter: '<!doctype html>\n<html>\n  <head>\n    <meta charset="utf-8">\n    <title>Nesting</title>\n    <!-- TODO: link stylesheet here -->\n  </head>\n  <body>\n    <p>Make <strong>this part</strong> bold using nesting.</p>\n  </body>\n</html>' }},
    { id: 'html-doctype', title: 'Doctype (Standards and Quirks)', learn: `
      <h3>📘 Learn and Code Examples</h3>
      <h3>1. What is a Doctype?</h3>
      <p><strong>Doctype</strong> (Document Type Declaration) tells the browser which version of HTML the page is written in. It is <em>not</em> an HTML tag, but an instruction at the very top of an HTML file. A DOCTYPE declaration ensures that the browser renders the page correctly, avoiding unexpected layout issues.</p>
      <p><strong>Example:</strong></p>
      <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
  &lt;title&gt;Doctype Example&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1&gt;Hello Doctype!&lt;/h1&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>

      <h3>2. Why is Doctype Important?</h3>
      <p>Web browsers can render pages in different modes:</p>
      <ul>
        <li><strong>Standards Mode</strong> → Browser follows official web standards from W3C.</li>
        <li><strong>Quirks Mode</strong> → Browser emulates old, non‑standard behavior (like older browsers such as IE5).</li>
        <li><strong>Almost Standards Mode</strong> → Renders mostly standards, but has quirks for specific cases (like table cell heights).</li>
      </ul>
      <p>➡ The doctype declaration determines which mode the browser chooses.</p>

      <h3>3. Standards Mode</h3>
      <p>With a valid modern doctype (<code>&lt;!DOCTYPE html&gt;</code>), browsers render in <strong>Standards Mode</strong>.</p>
      <ul>
        <li>Best practice</li>
        <li>Consistent layout across modern browsers</li>
        <li>Allows modern HTML5, CSS, and JS features</li>
      </ul>
      <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;title&gt;Standards Mode&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h2&gt;This page is in Standards Mode!&lt;/h2&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>

      <h3>4. Quirks Mode</h3>
      <p>The browser switches into <strong>Quirks Mode</strong> if:</p>
      <ul>
        <li>The doctype is missing</li>
        <li>The doctype is written incorrectly</li>
        <li>Or a very old/broken doctype is used</li>
      </ul>
      <p>In Quirks Mode the browser behaves like old browsers (especially IE5), which ignored modern CSS box models and standards.</p>
      <p><strong>Example (no doctype = quirks mode):</strong></p>
      <pre><code>&lt;html&gt;
&lt;head&gt;
  &lt;title&gt;Quirks Mode Page&lt;/title&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h2&gt;This page may render with quirks!&lt;/h2&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
      <p><strong>Problems in Quirks Mode:</strong></p>
      <ul>
        <li><strong>Box Model differences:</strong> Width calculations include padding &amp; borders incorrectly.</li>
        <li><strong>Inconsistent rendering</strong> across browsers.</li>
        <li><strong>Legacy CSS behavior</strong> may break designs.</li>
      </ul>

      <h3>5. Almost Standards Mode</h3>
      <p>Triggered by some older doctypes (like XHTML transitional or HTML 4.01 transitional). Acts like Standards Mode, except for a few quirks (mainly vertical alignment of images inside tables). Modern websites rarely use this; best practice is full Standards Mode.</p>

      <h3>6. Modern Doctype (HTML5)</h3>
      <p>The recommended doctype today is simple and future‑proof:</p>
      <pre><code>&lt;!DOCTYPE html&gt;</code></pre>
      <ul>
        <li>Easy to remember</li>
        <li>Tells all browsers to use Standards Mode</li>
      </ul>

      <h3>✅ Summary</h3>
      <ul>
        <li>Doctype sets how the browser interprets HTML.</li>
        <li><strong>Standards Mode</strong> = modern, correct rendering.</li>
        <li><strong>Quirks Mode</strong> = old, broken legacy layout.</li>
        <li><strong>Almost Standards Mode</strong> = mix of both, rarely used.</li>
        <li>Always use <code>&lt;!DOCTYPE html&gt;</code> for modern HTML5 projects.</li>
      </ul>
    `, quizzes: [
      { q: 'Which of the following is the correct modern HTML5 doctype?', options: ['<doctype html>','<!DOCTYPE html>','<DOCTYPE HTML5>','<html doctype>'], answer: 1 },
      { q: 'What happens if an HTML document has no doctype declared?', options: ['The browser refuses to load it','The browser automatically adds one','The browser renders the page in Quirks Mode','The page is rendered in Standards Mode by default'], answer: 2 },
      { q: 'Which of the following is true about Standards Mode?', options: ['It emulates old browsers like Internet Explorer 5','It follows the W3C web standards strictly','It allows incorrect HTML to render without issues','It is only available in Firefox'], answer: 1 },
      { q: 'Which mode mostly follows standards but has quirks in table/image rendering?', options: ['Standards Mode','Quirks Mode','Almost Standards Mode','Transitional Mode'], answer: 2 },
      { q: 'The main issue with Quirks Mode is:', options: ['JavaScript does not work','CSS box model behaves incorrectly','Images do not load','The browser crashes'], answer: 1 },
      { q: 'Where must the doctype declaration appear in an HTML document?', options: ['At the very top before <html>','Inside <head>','Inside <body>','At the end of the document'], answer: 0 }
    ], tryit: { prompt: 'Add <!DOCTYPE html> to the top of the document and include a heading in the body.', starter: '<html>\n  <head><meta charset="utf-8"><title>Doctype</title></head>\n  <body><h1>Missing doctype!</h1></body>\n</html>' }},
    { id: 'html-headings-paragraph', title: 'Headings and Paragraphs', learn: `
      <h3>📘 Learn and Code Examples</h3>
      <h3>1. Headings in HTML</h3>
      <p>Headings are used to define <strong>titles and subtitles</strong> in a webpage. They give structure, improve readability, and help with SEO (search engines use them to understand page content).</p>
      <p>HTML offers six levels of headings:</p>
      <ul>
        <li><code>&lt;h1&gt;</code> → Most important heading (used once, usually the page title)</li>
        <li><code>&lt;h2&gt;</code> → Sub-heading under <code>&lt;h1&gt;</code></li>
        <li><code>&lt;h3&gt;</code> → Sub-sub-heading under <code>&lt;h2&gt;</code></li>
        <li><code>&lt;h4&gt;</code> → Smaller section heading</li>
        <li><code>&lt;h5&gt;</code> → Minor subsection heading</li>
        <li><code>&lt;h6&gt;</code> → Least important heading</li>
      </ul>
      <p><strong>Example:</strong></p>
      <pre><code>&lt;h1&gt;Main Title of the Page&lt;/h1&gt;
&lt;h2&gt;Section Title&lt;/h2&gt;
&lt;h3&gt;Sub-section Title&lt;/h3&gt;
&lt;h4&gt;Sub-sub-section Title&lt;/h4&gt;
&lt;h5&gt;Smaller Heading&lt;/h5&gt;
&lt;h6&gt;Least Important Heading&lt;/h6&gt;</code></pre>
      <p>➡️ Rendering difference: <code>&lt;h1&gt;</code> text appears largest, <code>&lt;h6&gt;</code> text appears smallest.</p>

      <h3>2. Best Practices for Headings</h3>
      <ul>
        <li>Only <strong>one</strong> <code>&lt;h1&gt;</code> per page (main title).</li>
        <li>Headings should <strong>follow order</strong> (don’t jump from <code>&lt;h1&gt;</code> to <code>&lt;h4&gt;</code> without <code>&lt;h2&gt;</code> or <code>&lt;h3&gt;</code>).</li>
        <li>Search engines use headings for <strong>SEO ranking</strong>, so use them meaningfully.</li>
      </ul>
      <p>Example of proper structure:</p>
      <pre><code>&lt;h1&gt;Learning Web Development&lt;/h1&gt;
&lt;h2&gt;HTML Basics&lt;/h2&gt;
&lt;h3&gt;Headings&lt;/h3&gt;
&lt;h3&gt;Paragraphs&lt;/h3&gt;
&lt;h2&gt;CSS Basics&lt;/h2&gt;</code></pre>

      <h3>3. Paragraphs in HTML</h3>
      <p>Paragraphs are defined with the <code>&lt;p&gt;</code> element. They group sentences into readable blocks of text. Browsers automatically add <strong>space before and after</strong> paragraphs.</p>
      <pre><code>&lt;p&gt;This is my first paragraph. It describes something important.&lt;/p&gt;
&lt;p&gt;This is my second paragraph. Notice the spacing between the two.&lt;/p&gt;</code></pre>

      <h3>4. Line Breaks inside Paragraphs</h3>
      <p>To force a line break without ending the paragraph, use the <code>&lt;br&gt;</code> tag (a void element).</p>
      <pre><code>&lt;p&gt;
  This is the first line.&lt;br&gt;
  And this is the second line within the same paragraph.
&lt;/p&gt;</code></pre>

      <h3>5. Horizontal Rule Between Paragraphs</h3>
      <p>The <code>&lt;hr&gt;</code> tag inserts a horizontal line to separate content.</p>
      <pre><code>&lt;p&gt;This is the first topic.&lt;/p&gt;
&lt;hr&gt;
&lt;p&gt;This is the next topic, divided by a horizontal rule.&lt;/p&gt;</code></pre>

      <h3>6. Nesting and Combining Headings &amp; Paragraphs</h3>
      <p>Headings and paragraphs are often used together:</p>
      <pre><code>&lt;h1&gt;My Blog&lt;/h1&gt;

&lt;h2&gt;Introduction&lt;/h2&gt;
&lt;p&gt;This blog is about web development basics.&lt;/p&gt;

&lt;h2&gt;HTML Lesson&lt;/h2&gt;
&lt;p&gt;HTML stands for HyperText Markup Language.&lt;/p&gt;

&lt;h3&gt;Headings&lt;/h3&gt;
&lt;p&gt;Headings define structure.&lt;/p&gt;

&lt;h3&gt;Paragraphs&lt;/h3&gt;
&lt;p&gt;Paragraphs hold readable text content.&lt;/p&gt;</code></pre>

      <h3>✅ Summary</h3>
      <ul>
        <li>Headings (<code>&lt;h1&gt;</code> to <code>&lt;h6&gt;</code>) define importance levels.</li>
        <li>A page should have one <code>&lt;h1&gt;</code> and structured headings.</li>
        <li>Paragraphs (<code>&lt;p&gt;</code>) represent blocks of text.</li>
        <li><code>&lt;br&gt;</code> forces line breaks, <code>&lt;hr&gt;</code> creates visual separators.</li>
      </ul>
    `, quizzes: [
      { q: 'Which heading tag is the most important and should usually appear only once per page?', options: ['<h6>','<h3>','<h1>','<h2>'], answer: 2 },
      { q: 'Which heading tag is the smallest in size and importance?', options: ['<h2>','<h4>','<h1>','<h6>'], answer: 3 },
      { q: 'What HTML element is used for a block of text?', options: ['<p>','<h1>','<div>','<br>'], answer: 0 },
      { q: 'Which tag is used to create a line break inside a paragraph?', options: ['<p>','<br>','<hr>','<span>'], answer: 1 },
      { q: 'Which tag would you use to place a horizontal line between two paragraphs?', options: ['<line>','<break>','<hr>','<border>'], answer: 2 },
      { q: 'Which of the following is a best practice for headings?', options: ['Use multiple <h1> per page','Skip heading levels (jump from <h1> to <h4>)','Use headings to organize content hierarchy','Avoid headings, just use bold text'], answer: 2 },
      { q: 'Browsers automatically add which of the following between paragraphs?', options: ['Background color','Extra white space','Images','Borders'], answer: 1 }
    ], tryit: { prompt: 'Create a small article: an <h1> title, two <h2> sections each with an explanatory <p>, and use <hr> to separate the sections.', starter: '<!doctype html>\n<html>\n<head><meta charset="utf-8"><title>Headings & Paragraphs</title></head>\n<body>\n  <!-- Build your headings and paragraphs here -->\n</body>\n</html>' }},
    { id: 'html-attributes', title: 'Attributes in HTML', learn: `
      <h3>📘 Learn and Code Examples</h3>
      <h3>1. What Are Attributes?</h3>
      <p><strong>Attributes</strong> provide additional information about HTML elements. They are defined <em>inside the opening tag</em>, usually written as <code>name="value"</code>.</p>
      <pre><code>&lt;a href="https://www.example.com"&gt;Visit Example&lt;/a&gt;</code></pre>
      <p>Here: <code>href</code> → attribute name, <code>"https://www.example.com"</code> → attribute value.</p>

      <h3>2. General Rules About Attributes</h3>
      <ul>
        <li>Attributes always appear in the <strong>opening tag</strong>.</li>
        <li>Most attributes use the format: <code>name="value"</code>.</li>
        <li>Attribute names are case-insensitive (use <strong>lowercase</strong> best practice).</li>
        <li>Some attributes are <strong>boolean</strong>; their presence implies “true” (e.g., <code>disabled</code>).</li>
      </ul>

      <h3>3. Common HTML Attributes</h3>
      <h4>a) id</h4>
      <pre><code>&lt;p id="intro"&gt;This paragraph has an ID.&lt;/p&gt;</code></pre>
      <h4>b) class</h4>
      <pre><code>&lt;p class="highlight important"&gt;This paragraph has classes.&lt;/p&gt;</code></pre>
      <h4>c) style</h4>
      <pre><code>&lt;p style="color: blue; font-size: 18px;"&gt;This text is styled inline.&lt;/p&gt;</code></pre>
      <h4>d) title</h4>
      <pre><code>&lt;p title="This is a tooltip"&gt;Hover over this paragraph!&lt;/p&gt;</code></pre>
      <h4>e) href (on &lt;a&gt;)</h4>
      <pre><code>&lt;a href="https://google.com"&gt;Google&lt;/a&gt;</code></pre>
      <h4>f) src (on &lt;img&gt;, &lt;script&gt;)</h4>
      <pre><code>&lt;img src="image.jpg" alt="A beautiful scenery"&gt;
&lt;script src="script.js"&gt;&lt;/script&gt;</code></pre>
      <h4>g) alt (on &lt;img&gt;)</h4>
      <pre><code>&lt;img src="logo.png" alt="Company Logo"&gt;</code></pre>
      <h4>h) disabled (boolean)</h4>
      <pre><code>&lt;input type="text" disabled&gt;</code></pre>
      <h4>i) readonly vs disabled</h4>
      <pre><code>&lt;input type="text" value="Read Only" readonly&gt;
&lt;input type="text" value="Disabled" disabled&gt;</code></pre>
      <p><strong>readonly</strong>: visible and cannot be changed but will submit value. <strong>disabled</strong>: cannot interact and value won’t submit.</p>
      <h4>j) name (forms)</h4>
      <pre><code>&lt;input type="text" name="username"&gt;</code></pre>
      <h4>k) placeholder</h4>
      <pre><code>&lt;input type="email" placeholder="Enter your email"&gt;</code></pre>
      <h4>l) required (boolean)</h4>
      <pre><code>&lt;input type="email" required&gt;</code></pre>

      <h3>4. Global vs Specific Attributes</h3>
      <ul>
        <li><strong>Global Attributes</strong> → can be applied to any element (e.g., <code>id</code>, <code>class</code>, <code>style</code>, <code>title</code>, <code>hidden</code>).</li>
        <li><strong>Specific Attributes</strong> → only on certain elements (e.g., <code>src</code> on <code>&lt;img&gt;</code>/<code>&lt;script&gt;</code>, <code>href</code> on <code>&lt;a&gt;</code>, <code>alt</code> on <code>&lt;img&gt;</code>).</li>
      </ul>

      <h3>5. Multiple Attributes in One Tag</h3>
      <pre><code>&lt;a href="https://outlier.org" target="_blank" title="Visit Outlier"&gt;Go to Outlier&lt;/a&gt;</code></pre>

      <h3>✅ Summary</h3>
      <ul>
        <li>Attributes give extra meaning to elements.</li>
        <li>Written as <code>name="value"</code> in the opening tag.</li>
        <li>Some are boolean (e.g., <code>disabled</code>, <code>required</code>).</li>
        <li>There are <strong>global</strong> and <strong>specific</strong> attributes.</li>
        <li>Multiple attributes can be combined on the same element.</li>
      </ul>
    `, quizzes: [
      { q: 'Which of the following is the correct format of an HTML attribute?', options: ['name:value','name=value','name="value"','(name=value)'], answer: 2 },
      { q: 'Which attribute uniquely identifies an HTML element within a page?', options: ['class','id','title','style'], answer: 1 },
      { q: 'Which attribute is used to define the link destination in an <a> tag?', options: ['alt','href','src','target'], answer: 1 },
      { q: 'Which attribute provides alternative text if an image cannot load?', options: ['alt','src','title','name'], answer: 0 },
      { q: 'Difference between disabled and readonly?', options: ['Both are the same','disabled hides the field, readonly shows it','disabled prevents input/submission, readonly submits but can’t be edited','readonly makes the field red, disabled makes it grey'], answer: 2 },
      { q: 'What appears when hovering this element: <p title="Tooltip text">Hover on me!</p>?', options: ['The text “Tooltip text” as a hover hint','Nothing','The paragraph disappears','Browser opens dev tools'], answer: 0 },
      { q: 'Which of the following are global attributes?', options: ['id','class','title','All of the above'], answer: 3 },
      { q: 'Where are attributes generally placed?', options: ['Only inside <head>','Only inside <body>','In the closing tag','In the opening tag'], answer: 3 }
    ], tryit: { prompt: 'Create an <a> link with href to https://example.com, target="_blank", and title. Add an <img> with alt text. Include one input with placeholder and required.', starter: '<!doctype html>\n<html><head><meta charset="utf-8"><title>Attributes</title></head><body>\n  <!-- Build elements with attributes here -->\n</body></html>' }},
    { id: 'html-media', title: 'Images, Links, and Anchors', learn: `
      <h3>📘 Learn and Code Examples</h3>
      <h3>1. Images in HTML</h3>
      <p>Images are inserted with the <code>&lt;img&gt;</code> tag. The <code>&lt;img&gt;</code> element is a <strong>void element</strong> (self-closing) — it doesn’t need a closing tag.</p>
      <p><strong>Key attributes:</strong></p>
      <ul>
        <li><code>src</code> → source file path of the image (URL or relative path)</li>
        <li><code>alt</code> → alternative text if image doesn’t load (important for accessibility & SEO)</li>
        <li><code>width</code> and <code>height</code> → can control size (better to use CSS)</li>
      </ul>
      <pre><code>&lt;img src="cat.jpg" alt="Cute cat" width="300" height="200"&gt;</code></pre>
      <p>If the picture is missing, the text <em>"Cute cat"</em> will display instead.</p>
      <h4>Relative vs Absolute Paths</h4>
      <p><strong>Relative Path</strong> (image in same folder):</p>
      <pre><code>&lt;img src="image.png" alt="Relative path example"&gt;</code></pre>
      <p><strong>Absolute Path</strong> (full web address):</p>
      <pre><code>&lt;img src="https://example.com/image.png" alt="Absolute path example"&gt;</code></pre>
      <p>⚡ <strong>Best practice:</strong> Always include <code>alt</code>.</p>

      <h3>2. Links in HTML</h3>
      <p>Links are created using the <code>&lt;a&gt;</code> (anchor) element. The <code>href</code> attribute specifies the destination URL. Links can open in the same or new tab with the <code>target</code> attribute.</p>
      <pre><code>&lt;!-- Open in the same tab --&gt;
&lt;a href="https://www.google.com"&gt;Google&lt;/a&gt;

&lt;!-- Open in a new tab --&gt;
&lt;a href="https://www.google.com" target="_blank"&gt;Google in new tab&lt;/a&gt;</code></pre>
      <p><strong>Other attributes:</strong> <code>title</code> → tooltip text on hover; <code>rel="noopener noreferrer"</code> → security best practice when using <code>target="_blank"</code>.</p>
      <pre><code>&lt;a href="https://outlier.org" target="_blank" rel="noopener noreferrer" title="Visit Outlier"&gt;
  Outlier Website
&lt;/a&gt;</code></pre>

      <h3>3. Anchors (Linking Inside the Same Page)</h3>
      <p>Anchors allow navigation within the <strong>same webpage</strong> by linking to <strong>element IDs</strong>.</p>
      <p>Assign an <code>id</code> to an element:</p>
      <pre><code>&lt;h2 id="contact"&gt;Contact Us&lt;/h2&gt;</code></pre>
      <p>Link to it with <code>#id</code>:</p>
      <pre><code>&lt;a href="#contact"&gt;Go to Contact Section&lt;/a&gt;</code></pre>
      <p>➡ Clicking this will jump to the “Contact Us” heading.</p>

      <h3>4. Linking to Email, Phone, and Files</h3>
      <p><strong>Email</strong> link:</p>
      <pre><code>&lt;a href="mailto:info@example.com"&gt;Send Email&lt;/a&gt;</code></pre>
      <p><strong>Phone</strong> link (mobile devices):</p>
      <pre><code>&lt;a href="tel:+123456789"&gt;Call Us&lt;/a&gt;</code></pre>
      <p><strong>Downloadable file</strong>:</p>
      <pre><code>&lt;a href="file.pdf" download&gt;Download PDF&lt;/a&gt;</code></pre>

      <h3>5. Image as a Link</h3>
      <p>An image can also be wrapped inside an <code>&lt;a&gt;</code> link:</p>
      <pre><code>&lt;a href="https://www.example.com"&gt;
  &lt;img src="logo.png" alt="Website Logo" width="150"&gt;
&lt;/a&gt;</code></pre>
      <p>➡ Clicking the image works as a hyperlink.</p>

      <h3>✅ Summary</h3>
      <ul>
        <li><code>&lt;img&gt;</code> inserts images (<code>src</code>, <code>alt</code>, <code>width</code>, <code>height</code>).</li>
        <li><code>&lt;a&gt;</code> creates links (<code>href</code>, <code>target</code>, <code>title</code>, etc.).</li>
        <li>Anchors (<code>#id</code>) allow internal page navigation.</li>
        <li>Links can point to emails, phone numbers, files, or even wrap around images.</li>
      </ul>
    `, quizzes: [
      { q: 'What attribute is required for an <img> element to display an image?', options: ['href','src','alt','link'], answer: 1 },
      { q: 'Why should the alt attribute always be used in an <img> tag?', options: ['Makes the image clickable','Provides alternative text for accessibility and SEO','Helps browser find the image','Controls the size of the image'], answer: 1 },
      { q: 'Which of the following opens a link in a new tab?', options: ['<a href="page.html">','<a href="page.html" target="_self">','<a href="page.html" target="_blank">','<a href="page.html" newtab>'], answer: 2 },
      { q: 'What happens with this code: <a href="#section2">Go to Section 2</a>?', options: ['Opens a new page called section2','Scrolls to element with id="section2" on the same page','Opens a blank page','Does nothing'], answer: 1 },
      { q: 'Which attribute in <a> tags creates a tooltip when you hover?', options: ['alt','title','hint','tooltip'], answer: 1 },
      { q: 'Which of the following is used to create an email link?', options: ['<a href="email:someone@example.com">','<a href="mailto:someone@example.com">','<a href="sendto:someone@example.com">','<a target="someone@example.com">'], answer: 1 },
      { q: 'How do you make an image clickable as a hyperlink?', options: ['Add href directly inside <img>','Wrap <img> inside an <a> tag','Add onclick attribute to <img>','Use <link> instead of <img>'], answer: 1 },
      { q: 'Which attribute ensures that links opened in a new tab are more secure?', options: ['title','rel="noopener noreferrer"','download','alt'], answer: 1 }
    ], tryit: { prompt: 'Add: (1) an <img> with alt text, (2) an external link opening in a new tab with rel="noopener noreferrer" and title, (3) an internal anchor link to #contact, and (4) an email link. Include a section with id="contact" to navigate to.', starter: '<!doctype html>\n<html><head><meta charset="utf-8"><title>Images, Links, Anchors</title></head><body>\n  <h2 id="contact">Contact</h2>\n  <!-- Add your elements above -->\n</body></html>' }},
    { id: 'html-lists-tables', title: 'Lists and Tables', learn: `
      <h3>📘 Learn and Code Examples</h3>
      <h3>1. Lists in HTML</h3>
      <p>Lists allow grouping items in a structured way. HTML supports <strong>three main types</strong> of lists:</p>
      <h4>a) Ordered List (&lt;ol&gt;)</h4>
      <p>Displays items with a <strong>numbered sequence</strong> (1, 2, 3 …). Each item is defined with <code>&lt;li&gt;</code>.</p>
      <pre><code>&lt;ol&gt;
  &lt;li&gt;HTML&lt;/li&gt;
  &lt;li&gt;CSS&lt;/li&gt;
  &lt;li&gt;JavaScript&lt;/li&gt;
&lt;/ol&gt;</code></pre>
      <p><strong>List types</strong> with the <code>type</code> attribute:</p>
      <ul>
        <li>Numbers (default): <code>&lt;ol type="1"&gt;</code> → 1, 2, 3 …</li>
        <li>Letters: <code>&lt;ol type="A"&gt;</code> → A, B, C …</li>
        <li>Lowercase letters: <code>&lt;ol type="a"&gt;</code> → a, b, c …</li>
        <li>Roman numerals: <code>&lt;ol type="I"&gt;</code> → I, II, III …</li>
        <li>Lowercase Roman numerals: <code>&lt;ol type="i"&gt;</code> → i, ii, iii …</li>
      </ul>
      <pre><code>&lt;ol type="A"&gt;
  &lt;li&gt;First&lt;/li&gt;
  &lt;li&gt;Second&lt;/li&gt;
&lt;/ol&gt;</code></pre>
      <h4>b) Unordered List (&lt;ul&gt;)</h4>
      <p>Displays items with <strong>bullets</strong>.</p>
      <pre><code>&lt;ul&gt;
  &lt;li&gt;Apples&lt;/li&gt;
  &lt;li&gt;Bananas&lt;/li&gt;
  &lt;li&gt;Oranges&lt;/li&gt;
&lt;/ul&gt;</code></pre>
      <p>Bullet style can be changed with CSS: <code>list-style-type: square | disc | circle;</code>.</p>
      <h4>c) Description List (&lt;dl&gt;)</h4>
      <p>Consists of a list of <strong>terms and their descriptions</strong>. Uses <code>&lt;dt&gt;</code> (definition term) and <code>&lt;dd&gt;</code> (definition description).</p>
      <pre><code>&lt;dl&gt;
  &lt;dt&gt;HTML&lt;/dt&gt;
  &lt;dd&gt;HyperText Markup Language&lt;/dd&gt;
  
  &lt;dt&gt;CSS&lt;/dt&gt;
  &lt;dd&gt;Cascading Style Sheets&lt;/dd&gt;
&lt;/dl&gt;</code></pre>
      <h4>d) Nested Lists</h4>
      <p>Lists can be placed inside list items.</p>
      <pre><code>&lt;ul&gt;
  &lt;li&gt;Front-end
    &lt;ul&gt;
      &lt;li&gt;HTML&lt;/li&gt;
      &lt;li&gt;CSS&lt;/li&gt;
    &lt;/ul&gt;
  &lt;/li&gt;
  &lt;li&gt;Back-end&lt;/li&gt;
&lt;/ul&gt;</code></pre>

      <h3>2. Tables in HTML</h3>
      <p>Tables display data in <strong>rows</strong> and <strong>columns</strong>.</p>
      <p><strong>Basic Structure</strong></p>
      <ul>
        <li><code>&lt;table&gt;</code> → container</li>
        <li><code>&lt;tr&gt;</code> → table row</li>
        <li><code>&lt;th&gt;</code> → table header cell (bold, centered by default)</li>
        <li><code>&lt;td&gt;</code> → table data cell</li>
      </ul>
      <pre><code>&lt;table border="1"&gt;
  &lt;tr&gt;
    &lt;th&gt;Name&lt;/th&gt;
    &lt;th&gt;Age&lt;/th&gt;
    &lt;th&gt;Course&lt;/th&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;Alice&lt;/td&gt;
    &lt;td&gt;21&lt;/td&gt;
    &lt;td&gt;HTML&lt;/td&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;Bob&lt;/td&gt;
    &lt;td&gt;22&lt;/td&gt;
    &lt;td&gt;CSS&lt;/td&gt;
  &lt;/tr&gt;
&lt;/table&gt;</code></pre>
      <h4>Attributes for Tables</h4>
      <ul>
        <li><code>border</code> → adds borders (better with CSS)</li>
        <li><code>colspan</code> → cell spans across multiple columns</li>
        <li><code>rowspan</code> → cell spans across multiple rows</li>
      </ul>
      <pre><code>&lt;table border="1"&gt;
  &lt;tr&gt;
    &lt;th colspan="2"&gt;Student Info&lt;/th&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td rowspan="2"&gt;Alice&lt;/td&gt;
    &lt;td&gt;HTML&lt;/td&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;CSS&lt;/td&gt;
  &lt;/tr&gt;
&lt;/table&gt;</code></pre>
      <h4>Table Sections (Grouping)</h4>
      <ul>
        <li><code>&lt;thead&gt;</code> → header rows</li>
        <li><code>&lt;tbody&gt;</code> → body rows</li>
        <li><code>&lt;tfoot&gt;</code> → footer rows</li>
      </ul>
      <pre><code>&lt;table border="1"&gt;
  &lt;thead&gt;
    &lt;tr&gt;
      &lt;th&gt;Course&lt;/th&gt;
      &lt;th&gt;Duration&lt;/th&gt;
    &lt;/tr&gt;
  &lt;/thead&gt;
  &lt;tbody&gt;
    &lt;tr&gt;
      &lt;td&gt;HTML&lt;/td&gt;
      &lt;td&gt;2 Weeks&lt;/td&gt;
    &lt;/tr&gt;
    &lt;tr&gt;
      &lt;td&gt;CSS&lt;/td&gt;
      &lt;td&gt;3 Weeks&lt;/td&gt;
    &lt;/tr&gt;
  &lt;/tbody&gt;
  &lt;tfoot&gt;
    &lt;tr&gt;
      &lt;td colspan="2"&gt;End of Courses&lt;/td&gt;
    &lt;/tr&gt;
  &lt;/tfoot&gt;
&lt;/table&gt;</code></pre>

      <h3>✅ Summary</h3>
      <ul>
        <li>Lists: <code>&lt;ol&gt;</code> (ordered), <code>&lt;ul&gt;</code> (unordered), <code>&lt;dl&gt;</code> (description list). Lists can be nested.</li>
        <li>Tables: use <code>&lt;table&gt;</code>, <code>&lt;tr&gt;</code>, <code>&lt;th&gt;</code>, <code>&lt;td&gt;</code>, with support for <code>rowspan</code>, <code>colspan</code>, <code>&lt;thead&gt;</code>, <code>&lt;tbody&gt;</code>, <code>&lt;tfoot&gt;</code>.</li>
      </ul>
    `, quizzes: [
      { q: 'Which tag is used for a numbered list?', options: ['<ul>','<dl>','<ol>','<list>'], answer: 2 },
      { q: 'Which tag represents a list item?', options: ['<li>','<dt>','<dd>','<tr>'], answer: 0 },
      { q: 'Which tag is used for a definition term in a description list?', options: ['<li>','<dt>','<dd>','<th>'], answer: 1 },
      { q: 'What does the <td> tag represent inside a table?', options: ['Table description','Table row','Table header cell','Table data cell'], answer: 3 },
      { q: 'Which attribute allows a table cell to span multiple rows?', options: ['colspan','rowspan','span','mergerows'], answer: 1 },
      { q: 'What is the difference between <th> and <td>?', options: ['<th> is bold and a header; <td> is a normal cell','<th> aligns left; <td> is centered','<th> cannot be in rows; <td> can','Both are identical'], answer: 0 },
      { q: 'Which element groups the footer inside a table?', options: ['<tfoot>','<tfooters>','<tfooting>','<footer>'], answer: 0 },
      { q: 'Which of the following is a nested list example?', options: ['<ul>\n  <li>Item 1</li>\n  <li>Item 2</li>\n</ul>','<ul>\n  <li>Item 1\n    <ul>\n      <li>Nested Item 1</li>\n    </ul>\n  </li>\n</ul>','<ol>\n  <ol>\n    <li>Nested</li>\n  </ol>\n</ol>','Both b and c'], answer: 3 }
    ], tryit: { prompt: 'Create: (1) an ordered list (type="I") with 3 items, (2) an unordered list with a nested list, (3) a description list with 2 terms, and (4) a table using thead/tbody/tfoot where header spans 2 columns and one cell uses rowspan.', starter: '<!doctype html>\n<html><head><meta charset="utf-8"><title>Lists & Tables</title></head><body>\n  <!-- Build lists and table here -->\n</body></html>' }},
    { id: 'html-span-div', title: 'Span and Div', learn: `
      <h3>📘 Learn and Code Examples</h3>
      <h3>1. What is &lt;div&gt;?</h3>
      <p><code>&lt;div&gt;</code> stands for division. It is a <strong>block-level</strong> element — starts on a new line and takes up the full width available. Used as a <strong>container</strong> for grouping other elements, applying CSS styles, or working with JavaScript. Commonly used for page layout, sections, and structural grouping.</p>
      <pre><code>&lt;div style="background-color: lightblue; padding: 10px;"&gt;
  &lt;h2&gt;This is inside a div&lt;/h2&gt;
  &lt;p&gt;Div groups block-level and inline elements together.&lt;/p&gt;
&lt;/div&gt;</code></pre>
      <p>➡ Here the <code>&lt;h2&gt;</code> and <code>&lt;p&gt;</code> are grouped inside a styled <code>&lt;div&gt;</code>.</p>

      <h3>2. What is &lt;span&gt;?</h3>
      <p><code>&lt;span&gt;</code> is an <strong>inline</strong> element — it does NOT start on a new line and only takes up the width of its content. Used to style or manipulate small portions of text or inline elements. Unlike <code>&lt;div&gt;</code>, <code>&lt;span&gt;</code> doesn’t provide structural meaning; it’s mainly for applying styles within text.</p>
      <pre><code>&lt;p&gt;This text has a &lt;span style="color: red;"&gt;red word&lt;/span&gt; inside.&lt;/p&gt;</code></pre>
      <p>➡ Only the word inside <code>&lt;span&gt;</code> turns red; the rest remains normal.</p>

      <h3>3. Differences Between &lt;div&gt; and &lt;span&gt;</h3>
      <ul>
        <li><strong>Layout behavior</strong>: &lt;div&gt; starts on a new line (block), &lt;span&gt; stays inline with text.</li>
        <li><strong>Usage</strong>: &lt;div&gt; for layout/sections/grouping larger chunks; &lt;span&gt; for styling specific words or short inline parts.</li>
        <li><strong>Default display</strong>: &lt;div&gt; = block; &lt;span&gt; = inline.</li>
      </ul>

      <h3>4. Nesting with &lt;div&gt; and &lt;span&gt;</h3>
      <p>You can nest <code>&lt;span&gt;</code> inside a <code>&lt;div&gt;</code> or multiple <code>&lt;div&gt;</code>s inside each other.</p>
      <pre><code>&lt;div style="border: 1px solid black; padding: 10px;"&gt;
  &lt;p&gt;Hello, my name is &lt;span style="font-weight: bold; color: green;"&gt;Alice&lt;/span&gt;.&lt;/p&gt;
&lt;/div&gt;</code></pre>
      <p>➡ The <code>&lt;div&gt;</code> provides structure and border, while <code>&lt;span&gt;</code> highlights just the word “Alice.”</p>

      <h3>5. Using class and id with Div &amp; Span</h3>
      <p>Attributes like <code>class</code> and <code>id</code> are often combined with <code>&lt;div&gt;</code> and <code>&lt;span&gt;</code> for styling and scripting.</p>
      <p>Example with <code>class</code>:</p>
      <pre><code>&lt;style&gt;
  .highlight { color: blue; font-weight: bold; }
&lt;/style&gt;

&lt;p&gt;This is a &lt;span class="highlight"&gt;highlighted word&lt;/span&gt;.&lt;/p&gt;</code></pre>
      <p>Example with <code>id</code>:</p>
      <pre><code>&lt;style&gt;
  #container { background: lightgray; padding: 15px; }
&lt;/style&gt;

&lt;div id="container"&gt;
  &lt;p&gt;This div has an ID called 'container'.&lt;/p&gt;
&lt;/div&gt;</code></pre>

      <h3>6. Real-life Usage of &lt;div&gt; and &lt;span&gt;</h3>
      <ul>
        <li><strong>&lt;div&gt;</strong>: wrapping sections like headers, footers, articles, sidebars; page layout grids with CSS.</li>
        <li><strong>&lt;span&gt;</strong>: highlighting text, coloring a single word, adding tooltips.</li>
      </ul>
      <p>Example combining layout & inline styling:</p>
      <pre><code>&lt;div style="background-color: beige; padding: 20px;"&gt;
  &lt;h2&gt;About Me&lt;/h2&gt;
  &lt;p&gt;Hello, I'm &lt;span style="color: purple;"&gt;John&lt;/span&gt;, a web developer.&lt;/p&gt;
&lt;/div&gt;</code></pre>

      <h3>✅ Summary</h3>
      <ul>
        <li><code>&lt;div&gt;</code> is a <strong>block-level</strong> container for grouping big sections.</li>
        <li><code>&lt;span&gt;</code> is an <strong>inline</strong> container for styling text or small parts.</li>
        <li>&lt;div&gt; = structure/layout, &lt;span&gt; = inline styling; both are powerful with CSS and JavaScript.</li>
      </ul>
    `, quizzes: [
      { q: 'Which of the following is true about <div>?', options: ['It is an inline element used for styling words.','It is a block-level element used for grouping large sections.','It provides semantic meaning like <header> or <footer>.','It replaces headings tags.'], answer: 1 },
      { q: 'Which of the following is true about <span>?', options: ['It forces new lines like <p>.','It is a block element, like <div>.','It is an inline element used to style or highlight part of the text.','It structures the page layout.'], answer: 2 },
      { q: 'How do <div> and <span> differ in display behavior by default?', options: ['<div> is inline, <span> is block.','Both are block-level.','<div> is block-level, <span> is inline.','Both are inline.'], answer: 2 },
      { q: 'Which is a proper usage of <span>?', options: ['Wrapping an entire webpage section.','Making a single word bold using CSS.','Creating a table row.','Defining a footer.'], answer: 1 },
      { q: 'Which is the correct way to nest <span> inside <div>?', options: ['<span>\n  <div>Wrong</div>\n</span>','<div>\n  <p>Hello <span>World</span></p>\n</div>','<div><span></div></span>','None of the above'], answer: 1 },
      { q: 'Which attributes are commonly used with <div> and <span> to apply CSS styles?', options: ['src and href','id and class','alt and title','width and height'], answer: 1 },
      { q: 'If you want to group a sidebar section of a webpage, which should you use?', options: ['<div>','<span>','<strong>','<ul>'], answer: 0 },
      { q: 'If you want to highlight just the word “Important” in red within a sentence, what should you use?', options: ['<div> with red background.','<span> with style="color:red".','<p> with red color.','<h1> tag in red.'], answer: 1 }
    ], tryit: { prompt: 'Use a <div> with an id and class to wrap a section (heading + paragraph). Inside the paragraph, wrap a single word with a <span> and color it red using inline style or a CSS class.', starter: '<!doctype html>\n<html><head><meta charset="utf-8"><title>Span vs Div</title></head><body>\n  <!-- Create a div container with id/class and a span highlighting one word -->\n</body></html>' }},
    { id: 'html-av', title: 'Audio and Video in HTML', learn: `
      <h3>📘 Learn and Code Examples</h3>
      <h3>1. The &lt;audio&gt; Element</h3>
      <p>Introduced in <strong>HTML5</strong> to embed audio files directly in webpages. ✅ Does <strong>not</strong> require plugins (e.g., Flash).</p>
      <p><strong>Attributes:</strong></p>
      <ul>
        <li><code>src</code> → defines the audio source file</li>
        <li><code>controls</code> → displays play, pause, volume controls</li>
        <li><code>autoplay</code> → plays automatically when webpage loads (not recommended for UX)</li>
        <li><code>loop</code> → makes audio restart after finishing</li>
        <li><code>muted</code> → starts with sound off</li>
        <li><code>preload</code> → hints how the browser loads the audio (<code>auto</code>, <code>metadata</code>, <code>none</code>)</li>
      </ul>
      <p><strong>Example (basic):</strong></p>
      <pre><code>&lt;audio src="music.mp3" controls&gt;
  Your browser does not support the audio element.
&lt;/audio&gt;</code></pre>
      <p>➡ If the file cannot play, fallback text appears.</p>
      <p><strong>Example (multiple sources):</strong></p>
      <pre><code>&lt;audio controls&gt;
  &lt;source src="music.mp3" type="audio/mpeg"&gt;
  &lt;source src="music.ogg" type="audio/ogg"&gt;
  Your browser does not support the audio element.
&lt;/audio&gt;</code></pre>
      <p>➡ Browser chooses the first supported format.</p>

      <h3>2. The &lt;video&gt; Element</h3>
      <p>Used to embed video in webpages.</p>
      <p><strong>Attributes:</strong></p>
      <ul>
        <li><code>src</code> → video source</li>
        <li><code>controls</code> → enables play, pause, volume, fullscreen</li>
        <li><code>autoplay</code>, <code>loop</code>, <code>muted</code> → same behavior as in <code>&lt;audio&gt;</code></li>
        <li><code>width</code> and <code>height</code> → define video size (better with CSS)</li>
        <li><code>poster</code> → an image shown before playing</li>
      </ul>
      <p><strong>Example (basic):</strong></p>
      <pre><code>&lt;video src="movie.mp4" width="400" controls&gt;
  Your browser does not support the video tag.
&lt;/video&gt;</code></pre>
      <p><strong>Example (multiple sources):</strong></p>
      <pre><code>&lt;video width="500" controls&gt;
  &lt;source src="movie.mp4" type="video/mp4"&gt;
  &lt;source src="movie.ogg" type="video/ogg"&gt;
  Your browser does not support the video tag.
&lt;/video&gt;</code></pre>
      <p><strong>Example (with poster image):</strong></p>
      <pre><code>&lt;video width="400" controls poster="thumbnail.jpg"&gt;
  &lt;source src="movie.mp4" type="video/mp4"&gt;
  &lt;source src="movie.webm" type="video/webm"&gt;
  Video not supported.
&lt;/video&gt;</code></pre>

      <h3>3. Supported Audio/Video Formats</h3>
      <p>🔊 <strong>Audio</strong>: MP3 (.mp3) — widely supported; OGG (.ogg) — open, smaller support; WAV (.wav) — uncompressed, large.</p>
      <p>🎥 <strong>Video</strong>: MP4 (.mp4) — most widely supported (preferred); WebM (.webm) — open-source; Ogg/Theora (.ogv) — older.</p>

      <h3>4. Advanced: Autoplay with Muted</h3>
      <p>Many modern browsers block autoplay unless the video/audio is muted.</p>
      <pre><code>&lt;video src="intro.mp4" autoplay muted loop&gt;&lt;/video&gt;</code></pre>
      <p>➡ This plays automatically because it starts muted.</p>

      <h3>5. Accessibility &amp; Best Practices</h3>
      <ul>
        <li>Always provide <code>controls</code> unless autoplaying silently.</li>
        <li>Always include fallback text (or alternative content).</li>
        <li>Use captions/subtitles with <code>&lt;track&gt;</code> for accessibility.</li>
      </ul>
      <p><strong>Example with subtitles:</strong></p>
      <pre><code>&lt;video width="500" controls&gt;
  &lt;source src="lesson.mp4" type="video/mp4"&gt;
  &lt;track src="captions.vtt" kind="subtitles" srclang="en" label="English"&gt;
&lt;/video&gt;</code></pre>

      <h3>✅ Summary</h3>
      <ul>
        <li><code>&lt;audio&gt;</code> for sound, <code>&lt;video&gt;</code> for motion.</li>
        <li>Use <code>controls</code>, <code>autoplay</code>, <code>loop</code>, <code>muted</code>, <code>poster</code>.</li>
        <li>Use <code>&lt;source&gt;</code> to provide multiple formats.</li>
        <li>Always include fallback text for unsupported browsers.</li>
        <li>Add <code>&lt;track&gt;</code> for captions.</li>
      </ul>
    `, quizzes: [
      { q: 'Which HTML tag is used to embed audio?', options: ['<music>','<sound>','<audio>','<media>'], answer: 2 },
      { q: 'Which attribute is required to display play/pause buttons on an <audio> or <video> element?', options: ['src','controls','play','show'], answer: 1 },
      { q: 'Which attribute plays the media file again automatically after it finishes?', options: ['autoplay','loop','restart','repeat'], answer: 1 },
      { q: 'What is the purpose of the poster attribute in a <video> tag?', options: ['Displays a background image for the entire page','Displays an image before the video starts playing','Replaces the video if it fails to load','Sets a video watermark'], answer: 1 },
      { q: 'Which video format is supported by most browsers and is generally preferred?', options: ['.avi','.mp4','.wmv','.mov'], answer: 1 },
      { q: 'Which attribute must be added along with autoplay to ensure a video plays automatically in modern browsers?', options: ['width','poster','muted','title'], answer: 2 },
      { q: 'Which element is used inside <video> or <audio> to offer multiple file formats?', options: ['<link>','<source>','<file>','<track>'], answer: 1 },
      { q: 'How do you add captions/subtitles to a video in HTML5?', options: ['Use <caption> inside <video>','Use <track> with .vtt','Use <sub> inside <video>','Add title="captions"'], answer: 1 },
      { q: 'If the browser does not support <audio> or <video>, what should you do?', options: ['The page breaks','Provide fallback text inside the tag','Force-update the browser','Do nothing'], answer: 1 }
    ], tryit: { prompt: 'Add: (1) an <audio> with controls and two <source> formats, (2) a <video> with controls, a poster, and a <track> captions file, and (3) a short autoplay muted loop <video>.', starter: '<!doctype html>\n<html><head><meta charset="utf-8"><title>Audio & Video</title></head><body>\n  <!-- Build audio and video examples here -->\n</body></html>' }},
    { id: 'html-forms', title: 'Forms in HTML', learn: `
      <h3>📘 Learn and Code Examples</h3>
      <h3>1. What are Forms?</h3>
      <p>HTML <strong>forms</strong> are used to <strong>collect user input</strong> (e.g., login info, search queries). Forms are created with the <code>&lt;form&gt;</code> element.</p>
      <p><strong>Basic structure:</strong></p>
      <pre><code>&lt;form action="/submit" method="post"&gt;
  &lt;!-- Input elements go here --&gt;
&lt;/form&gt;</code></pre>
      <ul>
        <li><code>action</code> → URL where the form data will be sent.</li>
        <li><code>method</code> → HTTP method:
          <ul>
            <li><strong>GET</strong>: form data appended to URL (good for searches, not sensitive).</li>
            <li><strong>POST</strong>: data sent in HTTP body (used for login, registration, etc.).</li>
          </ul>
        </li>
      </ul>

      <h3>2. Common Form Elements</h3>
      <h4>a) Text Input</h4>
      <pre><code>&lt;input type="text" name="username" placeholder="Enter username"&gt;</code></pre>
      <p><code>type="text"</code> → plain text; <code>name</code> → identifies input; <code>placeholder</code> → hint.</p>

      <h4>b) Password Input</h4>
      <pre><code>&lt;input type="password" name="password" placeholder="Enter password"&gt;</code></pre>
      <p>➡ Text is hidden with dots/asterisks.</p>

      <h4>c) Email &amp; Number Input</h4>
      <pre><code>&lt;input type="email" name="useremail" required&gt;
&lt;input type="number" name="age" min="18" max="100"&gt;</code></pre>
      <p>Email ensures valid format. Number can enforce <code>min</code>/<code>max</code>.</p>

      <h4>d) Radio Buttons (choose one option)</h4>
      <pre><code>&lt;p&gt;Choose gender:&lt;/p&gt;
&lt;input type="radio" name="gender" value="male"&gt; Male
&lt;input type="radio" name="gender" value="female"&gt; Female</code></pre>
      <p>➡ Same <code>name</code> groups them; only one can be chosen.</p>

      <h4>e) Checkboxes (multiple choices)</h4>
      <pre><code>&lt;p&gt;Choose your skills:&lt;/p&gt;
&lt;input type="checkbox" name="skill" value="html"&gt; HTML
&lt;input type="checkbox" name="skill" value="css"&gt; CSS
&lt;input type="checkbox" name="skill" value="javascript"&gt; JavaScript</code></pre>
      <p>➡ Users can select multiple.</p>

      <h4>f) Dropdown (Select)</h4>
      <pre><code>&lt;select name="country"&gt;
  &lt;option value="us"&gt;United States&lt;/option&gt;
  &lt;option value="uk"&gt;United Kingdom&lt;/option&gt;
  &lt;option value="in"&gt;India&lt;/option&gt;
&lt;/select&gt;</code></pre>

      <h4>g) Textarea (Multi-line Input)</h4>
      <pre><code>&lt;textarea name="message" rows="5" cols="30"&gt;Type your message here...&lt;/textarea&gt;</code></pre>

      <h4>h) File Upload</h4>
      <pre><code>&lt;input type="file" name="resume"&gt;</code></pre>

      <h4>i) Submit &amp; Reset Buttons</h4>
      <pre><code>&lt;input type="submit" value="Submit"&gt;
&lt;input type="reset" value="Reset Form"&gt;</code></pre>
      <p><strong>Submit</strong> → sends data. <strong>Reset</strong> → clears inputs.</p>

      <h3>3. Additional Attributes for Form Inputs</h3>
      <ul>
        <li><code>required</code> → input must be filled before submitting.</li>
        <li><code>readonly</code> → input visible but cannot be modified.</li>
        <li><code>disabled</code> → input disabled, cannot be used or sent.</li>
        <li><code>value</code> → pre-fills a default value.</li>
        <li><code>maxlength</code> → limit number of characters.</li>
      </ul>
      <pre><code>&lt;input type="text" name="code" value="ABC123" readonly&gt;
&lt;input type="text" name="nickname" maxlength="10" required&gt;</code></pre>

      <h3>4. Forms with Labels</h3>
      <p>Labels improve accessibility. Use <code>&lt;label&gt;</code> with <code>for</code> matching input <code>id</code>.</p>
      <pre><code>&lt;label for="email"&gt;Email:&lt;/label&gt;
&lt;input type="email" id="email" name="useremail"&gt;</code></pre>

      <h3>5. Form Example (Complete)</h3>
      <pre><code>&lt;form action="/register" method="post"&gt;
  &lt;h3&gt;Registration Form&lt;/h3&gt;
  
  &lt;label for="username"&gt;Username:&lt;/label&gt;
  &lt;input type="text" id="username" name="username" required&gt;&lt;br&gt;&lt;br&gt;
  
  &lt;label for="password"&gt;Password:&lt;/label&gt;
  &lt;input type="password" id="password" name="password" required&gt;&lt;br&gt;&lt;br&gt;
  
  &lt;p&gt;Gender:&lt;/p&gt;
  &lt;input type="radio" name="gender" value="male"&gt; Male
  &lt;input type="radio" name="gender" value="female"&gt; Female&lt;br&gt;&lt;br&gt;
  
  &lt;label for="country"&gt;Country:&lt;/label&gt;
  &lt;select id="country" name="country"&gt;
    &lt;option value="us"&gt;United States&lt;/option&gt;
    &lt;option value="uk"&gt;United Kingdom&lt;/option&gt;
    &lt;option value="in"&gt;India&lt;/option&gt;
  &lt;/select&gt;&lt;br&gt;&lt;br&gt;
  
  &lt;label for="resume"&gt;Upload Resume:&lt;/label&gt;
  &lt;input type="file" id="resume" name="resume"&gt;&lt;br&gt;&lt;br&gt;
  
  &lt;input type="submit" value="Register"&gt;
&lt;/form&gt;</code></pre>

      <h3>✅ Summary</h3>
      <ul>
        <li>Forms collect user input inside <code>&lt;form&gt;</code> with <code>method</code> and <code>action</code>.</li>
        <li>Input types: text, password, email, number, radio, checkbox, file, textarea, dropdown.</li>
        <li>Attributes like <code>required</code>, <code>readonly</code>, <code>disabled</code> improve control.</li>
        <li>Always use <code>&lt;label&gt;</code> for accessibility.</li>
      </ul>
    `, quizzes: [
      { q: 'Which tag is used to create a form in HTML?', options: ['<input>','<form>','<field>','<label>'], answer: 1 },
      { q: 'Which method should be used for sending sensitive information like passwords?', options: ['GET','POST','PUT','SEND'], answer: 1 },
      { q: 'Which input type hides characters typed by the user?', options: ['type="hidden"','type="text"','type="password"','type="secure"'], answer: 2 },
      { q: 'Which form element allows multiple selections from a list?', options: ['<input type="radio">','<input type="checkbox">','<select>','<textarea>'], answer: 1 },
      { q: 'Which element is used for multi-line text input?', options: ['<input type="text">','<textarea>','<input type="longtext">','<textbox>'], answer: 1 },
      { q: 'What does the required attribute do in a form input?', options: ['Makes input invisible','Prevents user from editing','Forces input before submission','Submits form automatically'], answer: 2 },
      { q: 'Difference between disabled and readonly?', options: ['Both behave the same','readonly is for passwords only','readonly allows submission, disabled does not','disabled makes input invisible'], answer: 2 },
      { q: 'Which element connects a label to an input for accessibility?', options: ['<caption>','<id>','<label for="id">','<connect>'], answer: 2 },
      { q: 'Which attribute defines the URL where form data should be sent?', options: ['method','action','target','src'], answer: 1 },
      { q: 'Which form element lets users upload files?', options: ['<input type="document">','<upload>','<input type="file">','<fileinput>'], answer: 2 }
    ], tryit: { prompt: 'Build a registration form with: username (text, required), password (password, required), gender (radio), skills (3 checkboxes), country (select), message (textarea), resume (file), and a submit button. Use proper <label for> with matching ids.', starter: '<!doctype html>\n<html><head><meta charset="utf-8"><title>Forms</title></head><body>\n  <!-- Build your form here -->\n</body></html>' }},
    { id: 'html-q-blockquote-wbr-button', title: 'Q, Blockquote, WBR, Buttons', learn: `
      <h3>📘 Learn and Code Examples</h3>
      <h3>1. The &lt;q&gt; Element (Inline Quotation)</h3>
      <p>The <code>&lt;q&gt;</code> tag defines a <strong>short, inline quotation</strong>. Browsers usually render it with quotation marks automatically. Use it inside sentences when quoting a phrase.</p>
      <pre><code>&lt;p&gt;He said, &lt;q&gt;This is awesome!&lt;/q&gt; and smiled.&lt;/p&gt;</code></pre>
      <p>➡ Output: He said, “This is awesome!” and smiled.</p>

      <h3>2. The &lt;blockquote&gt; Element (Block Quotation)</h3>
      <p>Used for <strong>long quotations</strong>. It is a block-level element (starts on a new line, usually indented). Often used with the <code>cite</code> attribute for the source reference.</p>
      <pre><code>&lt;blockquote cite="https://www.example.com/article"&gt;
  Web development is the art of building websites and web applications
  that combine structure, style, and interactivity.
&lt;/blockquote&gt;</code></pre>
      <p>➡ Displays as an indented block of quoted text.</p>

      <h3>3. The &lt;wbr&gt; Element (Word Break Opportunity)</h3>
      <p>Defines a <strong>possible line break</strong> opportunity. The browser will break the text here only if necessary (e.g., the word is too long for the line). Useful for long words, URLs, or technical strings.</p>
      <pre><code>&lt;p&gt;ThisIsAVeryLongWord&lt;wbr&gt;ThatCanBreakHere.&lt;/p&gt;</code></pre>
      <p>➡ The browser may break after “Word” if the text doesn’t fit.</p>
      <p>Another use case for URLs:</p>
      <pre><code>&lt;p&gt;www.example&lt;wbr&gt;.com/longurladdress&lt;/p&gt;</code></pre>

      <h3>4. The &lt;button&gt; Element</h3>
      <p>Creates <strong>clickable buttons</strong> inside forms or pages.</p>
      <ul>
        <li><code>type="submit"</code> → submits the form.</li>
        <li><code>type="reset"</code> → resets form fields.</li>
        <li><code>type="button"</code> → general-purpose button (used with JavaScript).</li>
      </ul>
      <p><strong>Example (submit button):</strong></p>
      <pre><code>&lt;form&gt;
  &lt;label for="name"&gt;Name:&lt;/label&gt;
  &lt;input type="text" id="name" name="name"&gt;&lt;br&gt;&lt;br&gt;
  &lt;button type="submit"&gt;Submit Form&lt;/button&gt;
&lt;/form&gt;</code></pre>
      <p><strong>Example (reset button):</strong></p>
      <pre><code>&lt;form&gt;
  &lt;input type="text" placeholder="Enter something"&gt;
  &lt;button type="reset"&gt;Clear&lt;/button&gt;
&lt;/form&gt;</code></pre>
      <p><strong>Example (JavaScript button):</strong></p>
      <pre><code>&lt;button type="button" onclick="alert('Hello!')"&gt;Click Me&lt;/button&gt;</code></pre>
      <p>✅ Tip: Prefer <code>&lt;button&gt;</code> over <code>&lt;input type="button"&gt;</code> because <code>&lt;button&gt;</code> can contain text, HTML, or images.</p>

      <h3>✅ Summary</h3>
      <ul>
        <li><code>&lt;q&gt;</code> = short <strong>inline</strong> quotes (auto quotation marks).</li>
        <li><code>&lt;blockquote&gt;</code> = long <strong>block-level</strong> quotes (often indented).</li>
        <li><code>&lt;wbr&gt;</code> = safe <strong>word break opportunity</strong> for long strings.</li>
        <li><code>&lt;button&gt;</code> = interactive buttons (<code>submit</code>, <code>reset</code>, <code>button</code> types).</li>
      </ul>
    `, quizzes: [
      { q: 'Which element is best for a short inline quotation?', options: ['<blockquote>','<q>','<cite>','<quote>'], answer: 1 },
      { q: 'Which element is best for a long quotation block?', options: ['<q>','<blockquote>','<quote>','<span>'], answer: 1 },
      { q: 'Which attribute is commonly used with <blockquote> to reference the source?', options: ['href','cite','src','alt'], answer: 1 },
      { q: 'What does <wbr> stand for?', options: ['Word Break Reset','Web Browser Reference','Word Break Opportunity','Wide Break Rule'], answer: 2 },
      { q: 'Why would you use a <wbr> element?', options: ['Create a page break','Force bold text','Define a word break opportunity in long text','Insert quotation marks'], answer: 2 },
      { q: 'Which type of button submits a form?', options: ['<button type="button">','<button type="submit">','<button type="reset">','<button type="action">'], answer: 1 },
      { q: 'Which button type clears values in a form?', options: ['type="clear"','type="reset"','type="null"','type="delete"'], answer: 1 },
      { q: 'Why is <button> preferred over <input type="button">?', options: ['<button> can contain HTML (text, images, etc.)','<input type="button"> is not supported','<button> loads faster','<input> is deprecated'], answer: 0 },
      { q: 'How to alert “Hello World” without submitting a form?', options: ['<button>Hello World</button>','<button type="submit" onclick="alert(\'Hello World\')">Click</button>','<button type="button" onclick="alert(\'Hello World\')">Click</button>','<input type="text" onclick="alert(\'Hello World\')">'], answer: 2 },
      { q: 'What will this render as? <p>He said, <q>Hello there!</q></p>', options: ['He said, Hello there!','He said, \'Hello there!\'','He said, “Hello there!”','Error: <q> is not valid'], answer: 2 }
    ], tryit: { prompt: 'Use <q> and <blockquote> (with a cite attribute) in a small page, add a longWord<wbr>Break example, and include three buttons: submit, reset, and a JS button that alerts.', starter: '<!doctype html>\n<html><head><meta charset="utf-8"><title>Quotes & Buttons</title></head><body>\n  <!-- Add q, blockquote (with cite), wbr, and three buttons here -->\n</body></html>' }},
    { id: 'html-datalist', title: 'Datalist in HTML', learn: `
      <h3>📘 Learn and Code Examples</h3>
      <h3>1. What is &lt;datalist&gt;?</h3>
      <p>The <code>&lt;datalist&gt;</code> element provides a list of <strong>predefined options</strong> for an <code>&lt;input&gt;</code> element. It works with the input’s <code>list</code> attribute. Users can either <strong>choose suggestions</strong> or <strong>type their own value</strong>.</p>

      <h3>2. Basic Syntax</h3>
      <pre><code>&lt;input list="browsers" name="browser"&gt;

&lt;datalist id="browsers"&gt;
  &lt;option value="Google Chrome"&gt;
  &lt;option value="Firefox"&gt;
  &lt;option value="Safari"&gt;
  &lt;option value="Microsoft Edge"&gt;
  &lt;option value="Opera"&gt;
&lt;/datalist&gt;</code></pre>
      <ul>
        <li>The <code>&lt;input&gt;</code> has <code>list="browsers"</code> → connects it to <code>&lt;datalist id="browsers"&gt;</code>.</li>
        <li>The <code>&lt;datalist&gt;</code> contains <code>&lt;option&gt;</code> values.</li>
        <li>The user sees suggestions but can also type freely.</li>
      </ul>

      <h3>3. Difference Between &lt;datalist&gt; and &lt;select&gt;</h3>
      <ul>
        <li><strong>Free typing allowed</strong>: <code>&lt;datalist&gt;</code> ✅ | <code>&lt;select&gt;</code> ❌</li>
        <li><strong>Predefined options</strong>: both ✅</li>
        <li><strong>Use case</strong>: <code>&lt;datalist&gt;</code> for autocomplete suggestions; <code>&lt;select&gt;</code> for fixed choices only.</li>
      </ul>
      <p>Example with <code>&lt;select&gt;</code> (no typing):</p>
      <pre><code>&lt;select&gt;
  &lt;option value="Chrome"&gt;Chrome&lt;/option&gt;
  &lt;option value="Firefox"&gt;Firefox&lt;/option&gt;
&lt;/select&gt;</code></pre>
      <p>Example with <code>&lt;datalist&gt;</code> (typing allowed):</p>
      <pre><code>&lt;input list="browsers"&gt;
&lt;datalist id="browsers"&gt;
  &lt;option value="Chrome"&gt;
  &lt;option value="Firefox"&gt;
&lt;/datalist&gt;</code></pre>

      <h3>4. Attributes Used With &lt;datalist&gt;</h3>
      <ul>
        <li><code>id</code> → must match the <code>list</code> attribute of <code>&lt;input&gt;</code>.</li>
        <li><code>value</code> on <code>&lt;option&gt;</code> → sets suggestion values.</li>
        <li>You can add <code>placeholder</code> on <code>&lt;input&gt;</code> for hints.</li>
      </ul>
      <pre><code>&lt;input list="languages" placeholder="Choose or type..."&gt;
&lt;datalist id="languages"&gt;
  &lt;option value="JavaScript"&gt;
  &lt;option value="Python"&gt;
  &lt;option value="Java"&gt;
  &lt;option value="C++"&gt;
&lt;/datalist&gt;</code></pre>

      <h3>5. Use Cases of &lt;datalist&gt;</h3>
      <ul>
        <li>Search boxes with autofill.</li>
        <li>Forms where most answers are common but not limited.</li>
        <li>Suggestions like city names, browsers, programming languages, etc.</li>
      </ul>
      <p><strong>Example: Choose a Car Brand</strong></p>
      <pre><code>&lt;label for="cars"&gt;Choose a car:&lt;/label&gt;
&lt;input list="cars" name="cars" id="cars"&gt;

&lt;datalist id="cars"&gt;
  &lt;option value="BMW"&gt;
  &lt;option value="Mercedes"&gt;
  &lt;option value="Audi"&gt;
  &lt;option value="Tesla"&gt;
&lt;/datalist&gt;</code></pre>

      <h3>6. Browser Support ⚠️</h3>
      <p><code>&lt;datalist&gt;</code> is supported in <strong>all modern browsers</strong> (Chrome, Firefox, Edge, Opera, Safari). Very old browsers may not style it nicely.</p>

      <h3>✅ Summary</h3>
      <ul>
        <li><code>&lt;datalist&gt;</code> works with <code>&lt;input&gt;</code> to provide autocomplete suggestions.</li>
        <li>Unlike <code>&lt;select&gt;</code>, it <strong>allows free typing</strong>.</li>
        <li>Useful for search boxes, form hints, and common input values.</li>
        <li>Requires: <code>&lt;input list="x"&gt;</code> + <code>&lt;datalist id="x"&gt;</code> with <code>&lt;option&gt;</code> values.</li>
      </ul>
    `, quizzes: [
      { q: 'Which element is used to provide autocomplete suggestions for an input field?', options: ['<select>','<option>','<datalist>','<dropdown>'], answer: 2 },
      { q: 'Which attribute links an <input> field to a <datalist>?', options: ['id','list','for','value'], answer: 1 },
      { q: 'Which tag must be used inside <datalist> to define the available options?', options: ['<input>','<item>','<option>','<value>'], answer: 2 },
      { q: 'What is the main difference between <datalist> and <select>?', options: ['<select> allows free typing','<datalist> allows free typing','Both allow free typing','Neither allow typing'], answer: 1 },
      { q: 'What happens if the <input> has no list attribute when using <datalist>?', options: ['Options connect automatically','Browser shows error','Datalist won\'t be connected','Typing is disabled'], answer: 2 },
      { q: 'Which is correct usage of <datalist>?', options: ['<input datalist="cars"><datalist><option>BMW</option></datalist>','<input list="cars"><datalist id="cars"><option value="BMW"><option value="Audi"></datalist>','<datalist name="cars"><option>BMW</option></datalist>','<select list="cars"><option value="BMW"></select>'], answer: 1 },
      { q: 'Which attribute gives a hint in the input box with <datalist>?', options: ['title','placeholder','hint','suggest'], answer: 1 },
      { q: 'Which is NOT true about <datalist>?', options: ['Allows typing and selecting','Supported by modern browsers','Uses <option> values','Prevents values outside the list'], answer: 3 }
    ], tryit: { prompt: 'Create an input with list="languages" and a matching <datalist id="languages"> containing at least 4 language options. Add a placeholder hint.', starter: '<!doctype html>\n<html><head><meta charset="utf-8"><title>Datalist</title></head><body>\n  <!-- Build your input[list] + datalist[id] here -->\n</body></html>' }},
    { id: 'html-target-novalidate-blank', title: 'target, novalidate, _blank', learn: `
      <h3>📘 Learn and Code Examples</h3>
      <h3>1. The <code>target</code> Attribute</h3>
      <p>The <code>target</code> attribute in an <code>&lt;a&gt;</code> (anchor) tag or a <code>&lt;form&gt;</code> tag specifies <strong>where</strong> to open a linked document or where to display a form submission response.</p>
      <p><strong>Common target values:</strong></p>
      <ul>
        <li><code>_self</code>: (default) opens in the same tab/window.</li>
        <li><code>_blank</code>: opens in a new tab/window.</li>
        <li><code>_parent</code>: opens in parent browsing context (used with frames/iframes).</li>
        <li><code>_top</code>: opens in full body of the window, removing any frames.</li>
        <li><em>Frame name</em>: opens link in a specific named frame.</li>
      </ul>
      <p><strong>Example with links:</strong></p>
      <pre><code>&lt;a href="https://www.example.com" target="_self"&gt;Open in Same Tab&lt;/a&gt;&lt;br&gt;
&lt;a href="https://www.example.com" target="_blank"&gt;Open in New Tab&lt;/a&gt;&lt;br&gt;
&lt;a href="https://www.example.com" target="_parent"&gt;Open in Parent Frame&lt;/a&gt;&lt;br&gt;
&lt;a href="https://www.example.com" target="_top"&gt;Open in Full Window&lt;/a&gt;</code></pre>

      <h3>2. The <code>_blank</code> Value in Detail</h3>
      <p><code>target="_blank"</code> is commonly used to open links in a new tab.</p>
      <pre><code>&lt;a href="https://www.google.com" target="_blank"&gt;Visit Google in new tab&lt;/a&gt;</code></pre>
      <p>➡ When clicked, the link opens in a new tab, leaving the current page open.</p>
      <p>⚠️ <strong>Best Practice:</strong> Always pair <code>_blank</code> with <code>rel="noopener noreferrer"</code> for security.</p>
      <pre><code>&lt;a href="https://outlier.org" target="_blank" rel="noopener noreferrer"&gt;
  Outlier Website
&lt;/a&gt;</code></pre>

      <h3>3. The <code>target</code> Attribute in Forms</h3>
      <p><code>target</code> also works in <code>&lt;form&gt;</code> to control where the response appears.</p>
      <pre><code>&lt;form action="submit.php" method="post" target="_blank"&gt;
  &lt;input type="text" name="username" placeholder="Enter Name"&gt;
  &lt;button type="submit"&gt;Submit&lt;/button&gt;
&lt;/form&gt;</code></pre>
      <p>➡ This form submission result will open in a new tab.</p>

      <h3>4. The <code>novalidate</code> Attribute in Forms</h3>
      <p>By default, forms with inputs like <code>email</code>, <code>number</code>, <code>required</code> are <strong>validated by the browser</strong> before submission. Adding <code>novalidate</code> to <code>&lt;form&gt;</code> disables this automatic validation.</p>
      <pre><code>&lt;form action="submit.php" method="post" novalidate&gt;
  &lt;input type="email" name="useremail" required&gt;
  &lt;button type="submit"&gt;Submit Without Validation&lt;/button&gt;
&lt;/form&gt;</code></pre>
      <p>➡ Even if the user doesn’t enter a valid email, the form submits.</p>
      <p><strong>With validation (default):</strong></p>
      <pre><code>&lt;form action="submit.php" method="post"&gt;
  &lt;input type="email" name="useremail" required&gt;
  &lt;button type="submit"&gt;Submit With Validation&lt;/button&gt;
&lt;/form&gt;</code></pre>
      <p>➡ The form won’t submit unless a valid email is entered.</p>

      <h3>✅ Summary</h3>
      <ul>
        <li><code>target</code> defines where to open linked docs or form submissions.</li>
        <li><code>_blank</code> opens in a new tab (pair with <code>rel="noopener noreferrer"</code>).</li>
        <li><code>novalidate</code> disables the browser’s built‑in validation for forms.</li>
        <li><code>target</code> applies to both <code>&lt;a&gt;</code> and <code>&lt;form&gt;</code>; <code>novalidate</code> is form‑exclusive.</li>
      </ul>
    `, quizzes: [
      { q: 'What does target="_blank" do in an <a> tag?', options: ['Opens in same tab','Opens in a new tab/window','Opens in a popup','Opens inside a div'], answer: 1 },
      { q: 'What is the default target value if target is not specified?', options: ['_blank','_top','_self','_parent'], answer: 2 },
      { q: 'Why use rel="noopener noreferrer" with target="_blank"?', options: ['Style the link','Improve accessibility','Prevent security risks (tab hijacking)','Load faster'], answer: 2 },
      { q: 'Which forces a form response to open in a new tab?', options: ['<form target="_self">','<form target="_parent">','<form target="_blank">','<form target="_top">'], answer: 2 },
      { q: 'What does the novalidate attribute do?', options: ['Validates automatically','Disables browser validation','Hides errors but blocks submit','Makes input required'], answer: 1 },
      { q: 'Which is correct usage of novalidate?', options: ['<input type="text" novalidate>','<form novalidate>\n  <input type="email" required>\n</form>','<label novalidate>Email</label>','<option novalidate>'], answer: 1 },
      { q: 'Which target opens in the full window, replacing frames?', options: ['_parent','_top','_self','_main'], answer: 1 },
      { q: 'Which target opens a document in the parent frame (with iframes)?', options: ['_blank','_self','_parent','_window'], answer: 2 }
    ], tryit: { prompt: 'Create: (1) two links using target _self and _blank (with rel on _blank), (2) a form that submits in a new tab with target="_blank", and (3) the same form again with novalidate to bypass email required.', starter: '<!doctype html>\n<html><head><meta charset="utf-8"><title>Target & Validation</title></head><body>\n  <!-- Add links with target, and two forms (with and without novalidate) here -->\n</body></html>' }},

    { id: 'html-iframe', title: 'Iframe in HTML', learn: `
      <h3>📘 Learn and Code Examples</h3>
      <h3>1. What is an &lt;iframe&gt;?</h3>
      <p><code>&lt;iframe&gt;</code> stands for <strong>Inline Frame</strong>. It allows embedding another HTML page, document, or resource inside the current webpage.</p>
      <p><strong>Common use:</strong></p>
      <ul>
        <li>Embedding another webpage</li>
        <li>Displaying Google Maps, YouTube videos, ads, or third‑party content</li>
      </ul>

      <h3>2. Basic Syntax</h3>
      <pre><code>&lt;iframe src="https://www.example.com"&gt;&lt;/iframe&gt;</code></pre>
      <p>➡ This loads the example.com page inside the frame.</p>
      <ul>
        <li>By default, some browsers show <em>no border</em>.</li>
        <li>Iframe size can be controlled with attributes or CSS.</li>
      </ul>

      <h3>3. Important Attributes of &lt;iframe&gt;</h3>
      <h4>a) src</h4>
      <pre><code>&lt;iframe src="page.html"&gt;&lt;/iframe&gt;</code></pre>
      <h4>b) width and height</h4>
      <pre><code>&lt;iframe src="page.html" width="600" height="400"&gt;&lt;/iframe&gt;</code></pre>
      <h4>c) title (Accessibility)</h4>
      <pre><code>&lt;iframe src="doc.html" title="Embedded document"&gt;&lt;/iframe&gt;</code></pre>
      <h4>d) frameborder (deprecated) → use CSS</h4>
      <pre><code>&lt;iframe src="page.html" style="border:none;"&gt;&lt;/iframe&gt;</code></pre>
      <h4>e) allowfullscreen</h4>
      <pre><code>&lt;iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ"
        width="560" height="315" allowfullscreen&gt;&lt;/iframe&gt;</code></pre>
      <h4>f) loading="lazy"</h4>
      <pre><code>&lt;iframe src="map.html" loading="lazy"&gt;&lt;/iframe&gt;</code></pre>
      <h4>g) sandbox</h4>
      <p>Adds extra restrictions for security.</p>
      <ul>
        <li><code>sandbox</code> → applies all restrictions</li>
        <li><code>allow-scripts</code> → permits JavaScript</li>
        <li><code>allow-same-origin</code> → allows same-origin content</li>
        <li><code>allow-popups</code> → allows popups in frame</li>
      </ul>
      <pre><code>&lt;iframe src="unsafe-page.html" sandbox&gt;&lt;/iframe&gt;
&lt;iframe src="script-page.html" sandbox="allow-scripts allow-same-origin"&gt;&lt;/iframe&gt;</code></pre>
      <h4>h) name + target</h4>
      <p>If an iframe is given a <code>name</code>, links/forms outside can use <code>target</code> to open inside it.</p>
      <pre><code>&lt;iframe src="about.html" name="myFrame" width="400" height="300" title="About section"&gt;&lt;/iframe&gt;

&lt;a href="contact.html" target="myFrame"&gt;Load Contact Page in the iframe&lt;/a&gt;</code></pre>

      <h3>4. Combining with CSS</h3>
      <pre><code>&lt;iframe src="content.html" style="width:100%; height:400px; border:2px solid black;" title="Responsive content"&gt;&lt;/iframe&gt;</code></pre>

      <h3>5. Real‑World Use Cases</h3>
      <ul>
        <li>Embedding YouTube videos</li>
        <li>Embedding Google Maps</li>
        <li>Embedding 3rd‑party widgets (forms, payment systems, ads)</li>
      </ul>
      <p><strong>Example (YouTube Embed):</strong></p>
      <pre><code>&lt;iframe width="560" height="315"
  src="https://www.youtube.com/embed/ScMzIvxBSi4"
  title="YouTube video player"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  allowfullscreen&gt;
&lt;/iframe&gt;</code></pre>

      <h3>✅ Summary</h3>
      <ul>
        <li><code>&lt;iframe&gt;</code> embeds external or internal documents.</li>
        <li>Key attributes: <code>src</code>, <code>width</code>, <code>height</code>, <code>title</code>, <code>loading</code>, <code>sandbox</code>, <code>allowfullscreen</code>.</li>
        <li>Can be styled with CSS; use carefully for performance and security.</li>
      </ul>
    `, quizzes: [
      { q: 'What does <iframe> stand for?', options: ['Inline File','International Frame','Inline Frame','Inner Frame'], answer: 2 },
      { q: 'Which attribute sets the document URL inside an <iframe>?', options: ['href','src','link','target'], answer: 1 },
      { q: 'Which attribute in an <iframe> improves accessibility for screen readers?', options: ['name','title','alt','caption'], answer: 1 },
      { q: 'How do you make an iframe fullscreen capable?', options: ['fullscreen="true"','allow="fullscreen"','allowfullscreen','target="_blank"'], answer: 2 },
      { q: 'Which attribute allows lazy loading of iframes?', options: ['delay','loading="lazy"','async','defer'], answer: 1 },
      { q: 'What does the sandbox attribute do on an <iframe>?', options: ['Adds border styling','Provides accessibility text','Applies restrictions for security','Resizes automatically'], answer: 2 },
      { q: 'If you want a link to open inside an iframe, what should you assign to it?', options: ['Its src','Its id','Its name','Its href'], answer: 2 },
      { q: 'Which is the correct HTML to embed an external website?', options: ['<a src="https://example.com"></a>','<embed url="https://example.com"></embed>','<iframe src="https://example.com"></iframe>','<frame src="https://example.com"></frame>'], answer: 2 },
      { q: 'Which attribute is deprecated for iframe borders?', options: ['frameborder','border','no-border','outline'], answer: 0 },
      { q: 'Main drawback of using <iframe> excessively?', options: ['Makes HTML invalid','Increases accessibility','Can impact performance and security','Hides other content'], answer: 2 }
    ], tryit: { prompt: 'Add: (1) an <iframe> embedding https://example.com with title and loading="lazy"; (2) a named iframe (name="viewer") and a link that targets it; (3) a YouTube embed with allowfullscreen; and (4) a sandboxed iframe allowing only scripts and same-origin.', starter: '<!doctype html>\n<html><head><meta charset="utf-8"><title>Iframes</title></head><body>\n  <!-- Build iframe examples here -->\n</body></html>' }},

  ],

  CSS: [
    { id: 'css-styling', title: 'Elements Styling in HTML & CSS', learn: `
      <h3>📘 Learn and Code Examples</h3>

      <h3>1. What is Styling?</h3>
      <p>Styling in web development means controlling how elements look (colors, fonts, spacing, sizes, borders, etc.) using <strong>CSS</strong> (Cascading Style Sheets). HTML structures content, but CSS adds design.</p>
      <p><strong>Example (HTML without CSS):</strong></p>
      <pre><code>&lt;p&gt;Hello, I am plain text.&lt;/p&gt;</code></pre>
      <p><strong>With CSS styling:</strong></p>
      <pre><code>&lt;p style="color: blue; font-size: 20px; font-weight: bold;"&gt;
  Hello, I am styled text!
&lt;/p&gt;</code></pre>

      <h3>2. Ways to Apply Styling</h3>
      <h4>a) Inline Styling (inside the element, style attribute)</h4>
      <pre><code>&lt;h1 style="color:red; text-align:center;"&gt;This is inline styled&lt;/h1&gt;</code></pre>
      <p>➡ Quick, but not recommended for large projects.</p>

      <h4>b) Internal Styling (inside &lt;style&gt; in the same HTML file)</h4>
      <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
  &lt;style&gt;
    p {
      color: green;
      font-size: 18px;
    }
  &lt;/style&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;p&gt;This paragraph uses internal CSS.&lt;/p&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>

      <h4>c) External Styling (in a separate .css file)</h4>
      <pre><code>/* style.css */
h1 {
  color: purple;
  text-decoration: underline;
}

/* index.html */
&lt;link rel="stylesheet" href="style.css"&gt;
&lt;h1&gt;Styled with external CSS&lt;/h1&gt;</code></pre>
      <p>➡ <strong>Best practice</strong> for scalability.</p>

      <h3>3. Basic Styling Properties</h3>
      <h4>a) Text Styling</h4>
      <pre><code>&lt;p style="color: blue; font-size: 20px; font-weight: bold; font-style: italic; text-align: center;"&gt;
  Styled text example
&lt;/p&gt;</code></pre>
      <ul>
        <li><code>color</code> → text color</li>
        <li><code>font-size</code> → text size (px, em, rem, %)</li>
        <li><code>font-weight</code> → boldness (normal, bold, 100–900)</li>
        <li><code>font-style</code> → italic/normal</li>
        <li><code>text-align</code> → left, center, right, justify</li>
      </ul>

      <h4>b) Background Styling</h4>
      <pre><code>&lt;div style="background-color: lightyellow; padding: 20px;"&gt;
  This div has a background color.
&lt;/div&gt;

&lt;div style="background-image: url('pattern.png'); background-size: cover;"&gt;
  This div uses a background image.
&lt;/div&gt;</code></pre>

      <h4>c) Borders &amp; Radius</h4>
      <pre><code>&lt;p style="border: 2px solid black; border-radius: 10px; padding: 10px;"&gt;
  This has a border with rounded corners.
&lt;/p&gt;</code></pre>

      <h4>d) Spacing (Margin &amp; Padding)</h4>
      <pre><code>&lt;div style="margin:20px; padding:15px; background-color:lightblue;"&gt;
  Box with margin (outside space) and padding (inside space).
&lt;/div&gt;</code></pre>

      <h4>e) Width, Height &amp; Display</h4>
      <pre><code>&lt;div style="width:200px; height:100px; background:orange; display:inline-block;"&gt;
  Fixed size box
&lt;/div&gt;</code></pre>

      <h4>f) Hover &amp; Pseudo-classes</h4>
      <pre><code>&lt;style&gt;
  button {
    background: blue;
    color: white;
    padding: 10px;
  }
  button:hover {
    background: darkblue;
    cursor: pointer;
  }
&lt;/style&gt;

&lt;button&gt;Hover me&lt;/button&gt;</code></pre>

      <h4>g) Responsive Styling</h4>
      <pre><code>&lt;style&gt;
  img {
    max-width: 100%;
    height: auto;
  }
&lt;/style&gt;
&lt;img src="image.jpg" alt="Responsive image"&gt;</code></pre>

      <h3>4. Combining Multiple Properties</h3>
      <pre><code>&lt;div style="background: lightpink; color: white; font-size: 18px;\n            border: 2px dashed black; padding: 20px; margin: 15px;"&gt;
  Styled box with multiple properties
&lt;/div&gt;</code></pre>

      <h3>5. Real-World Use Cases of Styling</h3>
      <ul>
        <li>Creating beautiful UI/UX (buttons, menus, layouts).</li>
        <li>Making websites responsive on different screen sizes.</li>
        <li>Improving readability and accessibility.</li>
        <li>Branding: applying colors, fonts, and themes consistently.</li>
      </ul>

      <h3>✅ Summary</h3>
      <ul>
        <li>Inline, internal, and external CSS are the main ways to style.</li>
        <li>Key properties: text, background, border, spacing, size, display.</li>
        <li>Styling improves usability, design, and responsiveness.</li>
      </ul>
    `, quizzes: [
      { q: 'Which of the following is not a way to apply CSS?', options: ['Inline CSS','Internal CSS','External CSS','Background CSS'], answer: 3 },
      { q: 'What is the best practice for styling large projects?', options: ['Inline CSS','Internal CSS','External CSS','Using style on every element'], answer: 2 },
      { q: 'Which property changes the text color?', options: ['text-color','color','font-color','text-style'], answer: 1 },
      { q: 'What does margin control?', options: ['Space inside an element','Space outside an element','Font size','Border width'], answer: 1 },
      { q: 'Which CSS property makes text italic?', options: ['font-style','font-weight','text-align','text-transform'], answer: 0 },
      { q: 'How do you round the corners of a box?', options: ['border-style','border-radius','corner-round','border-curve'], answer: 1 },
      { q: 'What does display:inline-block; do?', options: ['Hides the element','Makes block element behave like inline but keep box model','Makes text bold','Adds hover effect'], answer: 1 },
      { q: 'Which CSS pseudo-class changes the style when hovering?', options: [':hover',':focus',':active',':checked'], answer: 0 },
      { q: 'What does max-width: 100%; ensure for an image?', options: ['Image is hidden','Image is always 100px wide','Image scales responsively within parent','Image becomes a background'], answer: 2 },
      { q: 'What is the difference between padding and margin?', options: ['Padding is outside, margin is inside','Margin is outside, padding is inside','Both are outside','Both are inside'], answer: 1 }
    ], tryit: { prompt: 'Create a mini page that demonstrates: (1) inline style on a heading, (2) internal <style> that styles paragraphs and a button with :hover, (3) a box with background color, border and border-radius, and margin/padding, (4) a responsive image with max-width:100%.', starter: '<!doctype html>\n<html><head><meta charset="utf-8"><title>Elements Styling</title>\n  <style>\n    /* Internal CSS: style paragraphs and button hover */\n    p { color: green; font-size: 18px; }\n    button { background: #2563eb; color:#fff; padding:10px 14px; border:0; border-radius:8px; }\n    button:hover { background:#1e40af; cursor:pointer; }\n    .card { background: #ffe4e6; color:#111827; font-size:18px; border:2px dashed #111827; padding:20px; margin:15px; border-radius:12px; }\n    img.responsive { max-width:100%; height:auto; }\n    .inline-box { width:200px; height:100px; background:#fb923c; display:inline-block; }\n  </style>\n</head><body>\n  <!-- 1) Inline style on heading -->\n  <h1 style="color:purple; text-decoration:underline; text-align:center;">Inline styled heading</h1>\n\n  <!-- 2) Paragraph styled by internal CSS -->\n  <p>This paragraph uses internal CSS.</p>\n  <button>Hover me</button>\n\n  <!-- 3) Background, border, radius, margin, padding -->\n  <div class="card">Styled box with multiple properties</div>\n  <div class="inline-box">Fixed size box</div>\n\n  <!-- 4) Responsive image -->\n  <p>Responsive image below:</p>\n  <img class="responsive" src="https://picsum.photos/600/300" alt="Responsive image"/>\n</body></html>' }},
    { id: 'css-naming', title: 'Naming Conventions in Web Development', learn: `
      <h3>📘 Learn and Code Examples</h3>

      <h3>1. What are Naming Conventions?</h3>
      <p>Naming conventions are rules and best practices for choosing names for:</p>
      <ul>
        <li>HTML elements (IDs, classes)</li>
        <li>CSS selectors</li>
        <li>JavaScript variables and functions</li>
        <li>Files and folders</li>
      </ul>
      <p><strong>Good naming conventions:</strong></p>
      <ul>
        <li>✔ Make code readable and maintainable</li>
        <li>✔ Avoid conflicts</li>
        <li>✔ Improve collaboration in teams</li>
      </ul>

      <h3>2. General Rules of Naming</h3>
      <ul>
        <li>Names should be <strong>meaningful</strong> (describe their purpose).</li>
        <li>Avoid special characters (<code>!@#$%^&*</code>) and spaces.</li>
        <li>Use letters, numbers, hyphens, underscores.</li>
        <li>Names <strong>cannot start with a number</strong> in most cases.</li>
        <li>Use <strong>lowercase consistently</strong> (especially for HTML & CSS).</li>
      </ul>
      <p>❌ Bad:</p>
      <pre><code>&lt;div id="1box!"&gt;&lt;/div&gt;</code></pre>
      <p>✅ Good:</p>
      <pre><code>&lt;div id="main-box"&gt;&lt;/div&gt;</code></pre>

      <h3>3. Naming in HTML &amp; CSS</h3>
      <h4>a) IDs</h4>
      <ul>
        <li>Must be <strong>unique</strong> in a page.</li>
        <li>Use <strong>camelCase</strong> or <strong>hyphen-case</strong>.</li>
      </ul>
      <pre><code>&lt;div id="headerSection"&gt;&lt;/div&gt;
&lt;div id="main-content"&gt;&lt;/div&gt;</code></pre>

      <h4>b) Classes</h4>
      <ul>
        <li>Reusable across multiple elements.</li>
        <li>Common styles → <strong>hyphen-case</strong> (kebab-case).</li>
      </ul>
      <pre><code>&lt;p class="highlight-text"&gt;Important text&lt;/p&gt;
&lt;p class="highlight-text"&gt;Another highlight&lt;/p&gt;</code></pre>

      <h4>c) CSS Selectors</h4>
      <pre><code>.highlight-text { color: red; }
#headerSection { background: blue; }</code></pre>

      <h3>4. Naming in JavaScript</h3>
      <h4>a) Variables and Functions</h4>
      <ul>
        <li>Use <strong>camelCase</strong>.</li>
        <li>Start with a letter (not number).</li>
        <li>Be descriptive.</li>
      </ul>
      <pre><code>let userName = "John";
function calculateTotal(price, tax) {
  return price + tax;
}</code></pre>

      <h4>b) Constants</h4>
      <pre><code>const MAX_USERS = 100;
const API_KEY = "abc123";</code></pre>

      <h3>5. Naming Files and Folders</h3>
      <ul>
        <li>Use <strong>lowercase</strong> and <strong>hyphen-separated</strong> words.</li>
        <li>Avoid spaces.</li>
        <li>Use meaningful names.</li>
      </ul>
      <p>✅ Good:</p>
      <pre><code>about-us.html
main-style.css
user-profile.js</code></pre>
      <p>❌ Bad:</p>
      <pre><code>About Us.html
mainStyle.CSS
script1.js</code></pre>

      <h3>6. Popular Naming Conventions</h3>
      <h4>a) camelCase → first word lowercase, next words capitalized.</h4>
      <p>Used in JavaScript variables &amp; functions.</p>
      <pre><code>let totalPrice = 100;</code></pre>

      <h4>b) PascalCase → every word capitalized.</h4>
      <p>Used in JavaScript classes.</p>
      <pre><code>class UserProfile {}</code></pre>

      <h4>c) snake_case → words separated by underscores.</h4>
      <p>Used in some back-end languages.</p>
      <pre><code>user_name = "Alice"</code></pre>

      <h4>d) kebab-case → words separated by hyphens.</h4>
      <p>Common in CSS classes and filenames.</p>
      <pre><code>.main-header { color:#0b1224; font-weight:700; }</code></pre>

      <h3>7. Why Naming Conventions Matter</h3>
      <ul>
        <li>Improves team collaboration</li>
        <li>Makes code readable</li>
        <li>Avoids errors with IDs, selectors, or variables</li>
        <li>Helps maintain large projects</li>
      </ul>

      <h3>✅ Summary</h3>
      <ul>
        <li>Use consistent naming (camelCase, PascalCase, snake_case, kebab-case).</li>
        <li>HTML: IDs unique, classes reusable.</li>
        <li>CSS: kebab-case for class and file names.</li>
        <li>JS: camelCase for variables/functions, PascalCase for classes, UPPERCASE for constants.</li>
        <li>Files: lowercase + hyphens, no spaces.</li>
      </ul>
    `, quizzes: [
      { q: 'Which naming convention is recommended for JavaScript variables?', options: ['PascalCase','camelCase','snake_case','kebab-case'], answer: 1 },
      { q: 'Which of the following is NOT valid as an HTML ID?', options: ['mainContent','header-section','1header','footer_box'], answer: 2 },
      { q: 'What naming convention is most commonly used for CSS classes?', options: ['camelCase','PascalCase','snake_case','kebab-case'], answer: 3 },
      { q: 'Which is correct for a JavaScript constant?', options: ['const maxUsers = 50;','const MAX_USERS = 50;','const MaxUsers = 50;','const max_users = 50;'], answer: 1 },
      { q: 'What is the main rule for HTML IDs?', options: ['They can repeat multiple times','They must be unique','They must be uppercase','They must start with a number'], answer: 1 },
      { q: 'Which convention is typically used for class names in JavaScript (OOP)?', options: ['camelCase','PascalCase','snake_case','kebab-case'], answer: 1 },
      { q: 'Which filename follows best practice?', options: ['MainStyle.CSS','user profile.js','user-profile.js','Script1.js'], answer: 2 },
      { q: 'Which of the following is NOT a valid convention in programming?', options: ['camelCase','PascalCase','snake_case','mix-case-hybrid_case'], answer: 3 },
      { q: 'Which convention is often used in Python variables?', options: ['PascalCase','snake_case','camelCase','kebab-case'], answer: 1 },
      { q: 'Why are naming conventions important?', options: ['To make code slower but prettier','To confuse other developers','To improve readability and teamwork','To save storage space'], answer: 2 }
    ], tryit: { prompt: 'Build a small page demonstrating good naming: (1) HTML IDs (unique) and reusable classes in kebab-case, (2) CSS rules targeting those classes, (3) JS variables/functions in camelCase and a constant in UPPER_SNAKE, and (4) include a comment showing good filenames. Avoid spaces and leading numbers.', starter: '<!doctype html>\n<html><head><meta charset="utf-8"><title>Naming Conventions</title>\n  <style>\n    /* 2) CSS: kebab-case classes */\n    .main-header { color:#0b1224; font-weight:700; }\n    .highlight-text { color:#dc2626; }\n    #headerSection { background:#eef2ff; }\n  </style>\n</head><body>\n  <!-- 1) HTML: unique ID and reusable classes -->\n  <header id="headerSection" class="main-header">Welcome</header>\n  <p class="highlight-text">Important text</p>\n  <p class="highlight-text">Another highlight</p>\n\n  <!-- 3) JS: camelCase variables/functions and UPPER_SNAKE constant -->\n  <script>\n    const MAX_USERS = 100;\n    let userName = "John";\n    function calculateTotal(price, tax) { return price + tax; }\n    console.log(MAX_USERS, userName, calculateTotal(10, 2));\n  </script>\n\n  <!-- 4) Filenames (good examples): about-us.html, main-style.css, user-profile.js -->\n</body></html>' }},
    { id: 'css-bg', title: 'Backgrounds in HTML & CSS', learn: `
      <h3>📘 Learn and Code Examples</h3>

      <h3>1. What are Backgrounds?</h3>
      <p>Backgrounds in CSS control how the <strong>back layer</strong> of an element looks. They can be a <strong>solid color</strong>, an <strong>image</strong>, a <strong>gradient</strong>, or a <strong>combination</strong> of these. Background styling makes elements visually appealing and improves UI/UX.</p>

      <h3>2. Background Color</h3>
      <p>Set a solid color behind an element.</p>
      <pre><code>&lt;div style="background-color: lightblue; padding: 20px;"&gt;
  This has a light blue background.
&lt;/div&gt;</code></pre>
      <p><strong>Common color values:</strong></p>
      <ul>
        <li>Named colors → <code>red</code>, <code>blue</code>, <code>green</code></li>
        <li>HEX → <code>#ff5733</code></li>
        <li>RGB → <code>rgb(255, 87, 51)</code></li>
        <li>RGBA (with transparency) → <code>rgba(255, 87, 51, 0.5)</code></li>
      </ul>

      <h3>3. Background Image</h3>
      <pre><code>&lt;div style="background-image: url('background.jpg'); height: 200px;"&gt;
  Background image example
&lt;/div&gt;</code></pre>
      <h4>Properties:</h4>
      <h5>background-repeat</h5>
      <p><code>repeat</code> (default), <code>no-repeat</code>, <code>repeat-x</code>, <code>repeat-y</code></p>
      <pre><code>div {
  background-image: url("pattern.png");
  background-repeat: repeat-x;
}</code></pre>

      <h5>background-position</h5>
      <p>Use keywords like <code>left top</code>, <code>center</code>, <code>right bottom</code>, or coordinates like <code>50px 100px</code>.</p>
      <pre><code>div {
  background-image: url("flower.png");
  background-repeat: no-repeat;
  background-position: center;
}</code></pre>

      <h5>background-size</h5>
      <p><code>auto</code>, <code>cover</code>, <code>contain</code>, or custom (e.g., <code>100px 200px</code>).</p>
      <pre><code>div {
  background-image: url("nature.jpg");
  background-size: cover; /* fills area */
}</code></pre>

      <h5>background-attachment</h5>
      <ul>
        <li><code>scroll</code> (default) → moves with page</li>
        <li><code>fixed</code> → stays fixed while scrolling</li>
        <li><code>local</code> → scrolls with element content</li>
      </ul>
      <pre><code>div {
  background-image: url("sky.jpg");
  background-attachment: fixed;
}</code></pre>

      <h3>4. Background Gradient</h3>
      <p>Gradients are <strong>images generated by CSS</strong> (no file needed).</p>
      <h4>a) Linear Gradient</h4>
      <pre><code>div {
  background: linear-gradient(to right, red, yellow);
  height: 150px;
}</code></pre>
      <p><strong>Direction</strong> → <code>to right</code>, <code>to bottom</code>, <code>45deg</code></p>
      <h4>b) Radial Gradient</h4>
      <pre><code>div {
  background: radial-gradient(circle, blue, white);
  height: 150px;
}</code></pre>
      <h4>c) Conic Gradient</h4>
      <pre><code>div {
  background: conic-gradient(red, yellow, green);
  height: 150px;
}</code></pre>

      <h3>5. Multiple Backgrounds</h3>
      <p>You can layer multiple backgrounds.</p>
      <pre><code>div {
  background-image: url("pattern.png"), linear-gradient(to right, pink, purple);
  background-repeat: repeat, no-repeat;
  background-size: auto, cover;
}</code></pre>

      <h3>6. Shorthand Property</h3>
      <p>Instead of writing many properties, use <strong>background</strong> shorthand:</p>
      <pre><code>div {
  background: url("image.jpg") no-repeat center/cover fixed;
}</code></pre>
      <p><strong>Order:</strong> color | image | repeat | position/size | attachment</p>

      <h3>7. Real-World Use Cases</h3>
      <ul>
        <li>Solid colors → simple sections</li>
        <li>Images → banners, headers, hero sections</li>
        <li>Gradients → buttons, cards, modern effects</li>
        <li>Fixed backgrounds → parallax scrolling effects</li>
        <li>Multiple layers → stylish UI backgrounds</li>
      </ul>

      <h3>✅ Summary</h3>
      <ul>
        <li><code>background-color</code> → solid color</li>
        <li><code>background-image</code> → image backgrounds</li>
        <li>Control with → <code>repeat</code>, <code>position</code>, <code>size</code>, <code>attachment</code></li>
        <li>Gradients → linear, radial, conic</li>
        <li>Multiple backgrounds possible</li>
        <li>Shorthand saves code</li>
      </ul>
    `, quizzes: [
      { q: 'Which property sets a solid background color?', options: ['color','background','background-color','background-style'], answer: 2 },
      { q: 'What is the default value of background-repeat?', options: ['no-repeat','repeat','repeat-x','repeat-y'], answer: 1 },
      { q: 'Which value makes a background image fill the entire container?', options: ['cover','contain','auto','full'], answer: 0 },
      { q: 'Which property keeps a background image fixed while scrolling?', options: ['background-position','background-attachment','background-repeat','background-size'], answer: 1 },
      { q: 'Which gradient type spreads out in a circle or ellipse?', options: ['linear-gradient','radial-gradient','conic-gradient','spiral-gradient'], answer: 1 },
      { q: 'Which shorthand background example is correct?', options: ['background: url("img.jpg") center/cover no-repeat fixed;','background: fixed cover center url("img.jpg");','background: image("img.jpg") no-repeat fixed cover;','background: url("img.jpg") color red;'], answer: 0 },
      { q: 'What happens with background-size: contain;?', options: ['Image stretches beyond container','Image fills entire area, may crop','Image fits inside without cropping','Image disappears'], answer: 2 },
      { q: 'How do you apply two backgrounds on the same element?', options: ['Use two background properties','Use background-layer property','List them separated by commas','It’s not possible'], answer: 2 },
      { q: 'Which CSS creates a diagonal gradient?', options: ['linear-gradient(45deg, red, blue)','radial-gradient(45deg, red, blue)','conic-gradient(45deg, red, blue)','gradient-diagonal(red, blue)'], answer: 0 },
      { q: 'Why is background: linear-gradient() often used instead of an image?', options: ['To make code slower','To confuse users','It saves server storage and loads faster','It prevents scrolling'], answer: 2 }
    ], tryit: { prompt: 'Create a demo page showing (1) a section with background-color, (2) a box with a non-repeating centered background image sized cover, (3) three gradient boxes (linear, radial, conic), (4) a multiple-background banner combining a pattern image and a gradient, and (5) a fixed-attachment hero area that stays put when scrolling.', starter: '<!doctype html>\n<html><head><meta charset="utf-8"><title>Backgrounds</title>\n  <style>\n    body { font-family: system-ui, Arial, sans-serif; margin:0; }\n    .color-section { background-color:#bfdbfe; padding:20px; }\n    .img-box { height:180px; background: url(https://picsum.photos/400/250) no-repeat center/cover; margin:16px; border-radius:12px; }\n    .grid { display:grid; grid-template-columns: repeat(3, 1fr); gap:12px; padding:16px; }\n    .lin { height:120px; background: linear-gradient(45deg, #ef4444, #3b82f6); border-radius:12px; }\n    .rad { height:120px; background: radial-gradient(circle, #60a5fa, #ffffff); border-radius:12px; }\n    .con { height:120px; background: conic-gradient(#22c55e, #facc15, #ef4444, #22c55e); border-radius:12px; }\n    .banner { height:160px; background-image: url(https://www.transparenttextures.com/patterns/asfalt-dark.png), linear-gradient(to right, #f472b6, #8b5cf6); background-repeat: repeat, no-repeat; background-size: auto, cover; display:flex; align-items:center; justify-content:center; color:#fff; font-weight:700; }\n    .hero { height:240px; background: url(https://picsum.photos/1200/800?blur=2) center/cover fixed; display:flex; align-items:center; justify-content:center; color:#fff; font-size:28px; text-shadow:0 2px 8px rgba(0,0,0,.5); }\n    .spacer { height:600px; }\n  </style>\n</head><body>\n  <section class="color-section">This has a light blue background.</section>\n  <div class="img-box" aria-label="Cover background image"></div>\n  <div class="grid">\n    <div class="lin"></div>\n    <div class="rad"></div>\n    <div class="con"></div>\n  </div>\n  <div class="banner">Multiple Backgrounds</div>\n  <div class="hero">Fixed Attachment Hero</div>\n  <div class="spacer"></div>\n</body></html>' }},
    { id: 'css-spacing', title: 'Padding and Margin', learn: 'Use padding for inner space; margin for outer space.', quiz: { q: 'Which adds inner space?', options: ['margin','padding','gap','offset'], answer: 1 }, tryit: { prompt: 'Add margin to <h1> and padding to .box.', starter: '<!doctype html>\n<html><head><style>.box{background:#eee;}</style></head><body><h1>Hi</h1><div class="box">Box</div></body></html>' }},
    { id: 'css-borders', title: 'Border and Outline in CSS', learn: `
      <h3>📘 Lesson: Border and Outline in CSS</h3>

      <h3>🔹 Part 1: Learn</h3>
      <p>When styling elements in web development, we often want to make them stand out. Two important CSS properties for this are <strong>border</strong> and <strong>outline</strong>.</p>

      <h4>1. What is a Border?</h4>
      <ul>
        <li>A border is the line that goes <strong>around the padding and content</strong> of an element.</li>
        <li>It is part of the <strong>box model</strong> (content → padding → border → margin).</li>
        <li>Borders can have <strong>width</strong>, <strong>style</strong>, and <strong>color</strong>.</li>
      </ul>
      <p><strong>Border Properties:</strong></p>
      <ul>
        <li><code>border-width</code> → thickness of border (<code>thin</code>, <code>medium</code>, <code>thick</code>, or exact value like <code>5px</code>)</li>
        <li><code>border-style</code> → type of line (must be set to make a border visible): <code>none</code>, <code>solid</code>, <code>dashed</code>, <code>dotted</code>, <code>double</code>, <code>groove</code>, <code>ridge</code>, <code>inset</code>, <code>outset</code></li>
        <li><code>border-color</code> → border color (named, hex, rgb, etc.)</li>
        <li><code>border-radius</code> → makes rounded corners</li>
      </ul>
      <p><strong>Shorthand:</strong></p>
      <pre><code>border: 2px solid red; /* width = 2px, style = solid, color = red */</code></pre>
      <p>You can also set each side separately:</p>
      <pre><code>border-top: 5px dashed blue;
border-right: 2px solid green;
border-bottom: 4px double black;
border-left: 3px dotted orange;</code></pre>

      <h4>2. What is an Outline?</h4>
      <ul>
        <li>An outline is a line drawn <strong>outside the border</strong>, around the element.</li>
        <li>It <strong>does not take space</strong> (not part of the box model).</li>
        <li>It is often used to <strong>highlight elements</strong> (like focus on inputs).</li>
      </ul>
      <p><strong>Outline Properties:</strong></p>
      <ul>
        <li><code>outline-width</code> → thickness of outline</li>
        <li><code>outline-style</code> → similar to border styles</li>
        <li><code>outline-color</code> → outline color</li>
        <li><code>outline-offset</code> → space between border and outline</li>
      </ul>
      <p><strong>Shorthand:</strong></p>
      <pre><code>outline: 3px dashed purple; /* width = 3px, style = dashed, color = purple */</code></pre>

      <h4>3. Difference Between Border and Outline</h4>
      <ul>
        <li><strong>Location</strong> — Border: surrounds padding & content | Outline: drawn outside the border</li>
        <li><strong>Affects element size?</strong> — Border: <em>Yes</em>, increases total box size | Outline: <em>No</em>, does not change box size</li>
        <li><strong>Can be different per side?</strong> — Border: <em>Yes</em> | Outline: <em>No</em> (applies to all sides equally)</li>
        <li><strong>Common use</strong> — Border: decorative/separators | Outline: highlighting/accessibility (focus indicators)</li>
      </ul>

      <h4>4. Special Notes on Outline</h4>
      <ul>
        <li>Outlines are often automatically applied by browsers for <strong>accessibility</strong> (e.g., when a button or input is focused).</li>
        <li>Use <code>outline: none;</code> with caution because it can hurt accessibility.</li>
        <li>Instead, customize it with <code>outline-color</code>, <code>outline-offset</code>, etc.</li>
      </ul>

      <h3>🔹 Part 2: Code Examples</h3>
      <h4>Example 1: Simple Border</h4>
      <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
&lt;style&gt;
.box {
  border: 4px solid blue;
  padding: 20px;
  margin: 20px;
}
&lt;/style&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;div class="box"&gt;This box has a solid blue border.&lt;/div&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>

      <h4>Example 2: Different Borders on Each Side</h4>
      <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
&lt;style&gt;
.box {
  border-top: 5px dashed red;
  border-right: 3px solid green;
  border-bottom: 6px double blue;
  border-left: 4px dotted orange;
  padding: 20px;
}
&lt;/style&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;div class="box"&gt;Different border styles on each side!&lt;/div&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>

      <h4>Example 3: Rounded Borders</h4>
      <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
&lt;style&gt;
.circle {
  width: 150px;
  height: 150px;
  border: 5px solid purple;
  border-radius: 50%; /* makes circle */
  text-align: center;
  line-height: 150px;
}
&lt;/style&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;div class="circle"&gt;Circle!&lt;/div&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>

      <h4>Example 4: Outline Highlight</h4>
      <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;head&gt;
&lt;style&gt;
button {
  border: 2px solid gray;
  padding: 10px 20px;
  outline: none; /* remove default */
}

button:focus {
  outline: 3px solid orange;
  outline-offset: 4px;
}
&lt;/style&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;button&gt;Click or Tab to Focus&lt;/button&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>
    `, quizzes: [
      { q: 'Which statement about border is true?', options: ['Border is drawn outside the element and does not affect size','Border is inside padding and outside content','Border is part of the box model and increases element size','Border is always dotted'], answer: 2 },
      { q: 'Which CSS property allows rounded corners?', options: ['border-radius','outline-offset','padding-radius','margin-round'], answer: 0 },
      { q: 'What happens if you set outline: 2px solid red;?', options: ['A red outline appears inside the element','A red outline appears outside the border and does not change size','The border changes to red','It removes padding'], answer: 1 },
      { q: 'Which of the following cannot be applied differently to each side?', options: ['border','outline','padding','margin'], answer: 1 },
      { q: 'What does outline-offset: 5px; do?', options: ['Moves the outline closer to content','Pushes the outline away from the border by 5px','Expands the border by 5px','Removes the outline'], answer: 1 }
    ], tryit: { prompt: 'Create: (1) a card with border and rounded corners, (2) a box with each side using a different border style, (3) a button with a custom focus outline using outline-offset for accessibility.', starter: '<!doctype html>\n<html><head><meta charset="utf-8"><title>Border & Outline</title>\n  <style>\n    .card { border:3px solid #1d4ed8; border-radius:12px; padding:16px; margin:12px; }\n    .sides { padding:16px; margin:12px; border-top:5px dashed #ef4444; border-right:3px solid #22c55e; border-bottom:6px double #3b82f6; border-left:4px dotted #f59e0b; }\n    button { border:2px solid #9ca3af; padding:10px 16px; outline:none; }\n    button:focus { outline:3px solid #f97316; outline-offset:4px; }\n  </style>\n</head><body>\n  <div class="card">Card with border & rounded corners</div>\n  <div class="sides">Different border styles on each side</div>\n  <button>Focus me (Tab)</button>\n</body></html>' }},
    { id: 'css-display', title: 'Display Modes in CSS', learn: `
      <h3>📘 Lesson: Display Modes in CSS</h3>

      <h3>🔹 Part 1: Learn</h3>
      <p>In CSS, the <code>display</code> property determines how an element is displayed on a webpage. It defines the <strong>layout behavior</strong> of an element and how it interacts with other elements.</p>

      <h4>1. Common Display Modes</h4>
      <h5>a) block</h5>
      <ul>
        <li>Element takes the full width available.</li>
        <li>Always starts on a new line.</li>
        <li>You can set width, height, margin, and padding.</li>
        <li>Examples: <code>&lt;div&gt;</code>, <code>&lt;p&gt;</code>, <code>&lt;h1&gt;</code>–<code>&lt;h6&gt;</code>.</li>
      </ul>
      <pre><code>div {\n  display: block;\n}</code></pre>

      <h5>b) inline</h5>
      <ul>
        <li>Element does <em>not</em> start on a new line.</li>
        <li>Takes only as much width as its content.</li>
        <li><strong>Width and height cannot be set.</strong></li>
        <li>Examples: <code>&lt;span&gt;</code>, <code>&lt;a&gt;</code>, <code>&lt;strong&gt;</code>.</li>
      </ul>
      <pre><code>span {\n  display: inline;\n}</code></pre>

      <h5>c) inline-block</h5>
      <ul>
        <li>Behaves like inline (stays in line), but <strong>allows width and height</strong> to be set.</li>
        <li>Useful for buttons and navigation links.</li>
      </ul>
      <pre><code>button {\n  display: inline-block;\n}</code></pre>

      <h5>d) none</h5>
      <ul>
        <li>Element is removed from the page layout (not visible and takes no space).</li>
        <li>Different from <code>visibility: hidden;</code> which hides but keeps space.</li>
      </ul>
      <pre><code>.hidden {\n  display: none;\n}</code></pre>

      <h4>2. Advanced Display Modes</h4>
      <h5>a) flex</h5>
      <ul>
        <li>Makes a flex container for flexible layouts; its children become flex items.</li>
        <li>Allows alignment (row/column), spacing, wrapping.</li>
      </ul>
      <pre><code>.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}</code></pre>

      <h5>b) grid</h5>
      <ul>
        <li>Makes a grid container; elements are arranged in rows and columns.</li>
        <li>Very powerful for 2D layouts.</li>
      </ul>
      <pre><code>.container {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n}</code></pre>

      <h5>c) inline-flex and inline-grid</h5>
      <p>Similar to flex and grid, but the container itself behaves like an inline element.</p>

      <h5>d) table, table-row, table-cell</h5>
      <p>Mimics HTML table behavior using CSS. Rarely used now, but still supported.</p>
      <pre><code>div {\n  display: table;\n}</code></pre>

      <h4>3. Difference Between Display Modes</h4>
      <ul>
        <li><strong>block</strong> — Starts new line: ✅ | Width/Height: ✅ | Use: sections, containers</li>
        <li><strong>inline</strong> — Starts new line: ❌ | Width/Height: ❌ | Use: links, text spans</li>
        <li><strong>inline-block</strong> — Starts new line: ❌ | Width/Height: ✅ | Use: buttons, menus</li>
        <li><strong>none</strong> — Hidden completely (no space)</li>
        <li><strong>flex</strong> — 1D layouts (row or column), width/height customizable</li>
        <li><strong>grid</strong> — 2D layouts (rows and columns), width/height customizable</li>
      </ul>

      <h4>4. Real-World Use Cases</h4>
      <ul>
        <li><strong>block</strong> → <code>&lt;div&gt;</code>, <code>&lt;p&gt;</code> containers</li>
        <li><strong>inline</strong> → <code>&lt;span&gt;</code>, inline links inside text</li>
        <li><strong>inline-block</strong> → Navigation buttons</li>
        <li><strong>none</strong> → Hide dropdown menus, modals</li>
        <li><strong>flex</strong> → Navigation bars, center alignment</li>
        <li><strong>grid</strong> → Full page layouts, dashboards</li>
      </ul>
    `, quizzes: [
      { q: 'Which display mode makes an element take the full width and start on a new line?', options: ['inline','inline-block','block','none'], answer: 2 },
      { q: 'Which display mode allows setting width and height but keeps elements in line?', options: ['inline','block','inline-block','flex'], answer: 2 },
      { q: 'What is the difference between display: none; and visibility: hidden;?', options: ['Both hide the element and remove its space','none removes element & space, hidden hides but keeps space','hidden removes element, none hides but keeps space','No difference'], answer: 1 },
      { q: 'Which display mode is best for one-dimensional layouts (row or column)?', options: ['block','grid','flex','table'], answer: 2 },
      { q: 'Which display mode is best for two-dimensional layouts (rows and columns)?', options: ['block','flex','grid','inline-block'], answer: 2 },
      { q: 'Can you apply different display modes on different sides of an element?', options: ['Yes, using display-top, display-bottom','No, display applies to the entire element','Yes, but only with inline and block','Only with pseudo-elements'], answer: 1 },
      { q: 'What is the effect of display: inline; on an element?', options: ['It stretches across the full page width.','It allows width/height to be changed.','It stays in line with text and only takes content width.','It hides the element completely.'], answer: 2 }
    ], tryit: { prompt: 'Build small demos that show: (1) block vs inline behavior, (2) two inline-block boxes with set sizes, (3) difference between display:none and visibility:hidden, (4) a simple flex row with centered items, and (5) a 3-column grid.', starter: '<!doctype html>\n<html><head><meta charset="utf-8"><title>Display Modes</title>\n  <style>\n    .block { display:block; background:#bfdbfe; margin:5px; }\n    .inline { display:inline; background:#fbcfe8; margin:5px; }\n    .ib { display:inline-block; width:100px; height:50px; background:#bbf7d0; margin:5px; }\n    .none { display:none; }\n    .hidden { visibility:hidden; }\n    .flex { display:flex; justify-content:space-around; align-items:center; background:#e5e7eb; height:100px; margin-top:10px; }\n    .box { width:50px; height:50px; background:#93c5fd; }\n    .grid { display:grid; grid-template-columns:1fr 1fr 1fr; gap:10px; margin-top:10px; }\n    .item { background:#fb923c; padding:20px; }\n  </style>\n</head><body>\n  <!-- 1) Block vs Inline -->\n  <div class="block">Block Element 1</div>\n  <div class="block">Block Element 2</div>\n  <span class="inline">Inline 1</span>\n  <span class="inline">Inline 2</span>\n\n  <!-- 2) Inline-block boxes with size -->\n  <div class="ib">Box 1</div>\n  <div class="ib">Box 2</div>\n\n  <!-- 3) display:none vs visibility:hidden -->\n  <p>Visible Paragraph</p>\n  <p class="none">This is removed (no space).</p>\n  <p class="hidden">This is hidden (but space remains).</p>\n\n  <!-- 4) Flex row -->\n  <div class="flex">\n    <div class="box"></div>\n    <div class="box"></div>\n    <div class="box"></div>\n  </div>\n\n  <!-- 5) Grid -->\n  <div class="grid">\n    <div class="item">1</div>\n    <div class="item">2</div>\n    <div class="item">3</div>\n  </div>\n</body></html>' }},
    { id: 'css-grouping', title: 'Grouping Multiple Selectors in CSS', learn: `
      <h3>📘 Lesson: Grouping Multiple Selectors in CSS</h3>

      <h3>🔹 Part 1: Learn</h3>
      <p>When styling a webpage, you often need to apply the <strong>same CSS styles</strong> to multiple elements. Instead of repeating the same rule, CSS allows you to <strong>group selectors</strong> using a comma (<code>,</code>).</p>
      <ul>
        <li><strong>Code efficiency</strong> → Less repetition</li>
        <li><strong>Maintainability</strong> → Easier to update styles</li>
        <li><strong>Readability</strong> → Cleaner CSS code</li>
      </ul>

      <h4>1. Basic Grouping</h4>
      <pre><code>h1, h2, h3 {
  color: blue;
  text-align: center;
}</code></pre>
      <p>➡ Applies the same style to all <code>&lt;h1&gt;</code>, <code>&lt;h2&gt;</code>, and <code>&lt;h3&gt;</code> elements.</p>

      <h4>2. Grouping Elements of Different Types</h4>
      <pre><code>p, li, a {
  font-family: Arial, sans-serif;
  font-size: 16px;
}</code></pre>
      <p>➡ Applies the same font style to paragraphs, list items, and links.</p>

      <h4>3. Grouping Classes and IDs</h4>
      <pre><code>.title, .subtitle, #main-heading {
  font-weight: bold;
  color: darkgreen;
}</code></pre>

      <h4>4. Grouping with Pseudo-classes and States</h4>
      <pre><code>a:link, a:visited, a:hover, a:active {
  text-decoration: none;
  color: navy;
}</code></pre>
      <p>➡ All link states share consistent styling.</p>

      <h4>5. Nested Grouping (Selector Lists)</h4>
      <pre><code>div p, div span, section p {
  color: gray;
}</code></pre>

      <h4>6. Grouping vs. Writing Separately</h4>
      <p>❌ Bad (repetitive):</p>
      <pre><code>h1 { color: red; }
h2 { color: red; }
h3 { color: red; }</code></pre>
      <p>✅ Good (grouped):</p>
      <pre><code>h1, h2, h3 { color: red; }</code></pre>

      <h4>7. Best Practices</h4>
      <ul>
        <li>Group only when the style is <strong>identical</strong>.</li>
        <li>Don’t group if future changes will differ for some selectors.</li>
        <li>Use grouping with pseudo-classes for consistency (e.g., form controls).</li>
      </ul>
    `, quizzes: [
      { q: 'What is the correct way to group multiple selectors in CSS?', options: ['h1 h2 h3 { color: red; }','h1, h2, h3 { color: red; }','h1+h2+h3 { color: red; }','h1:h2:h3 { color: red; }'], answer: 1 },
      { q: 'Which statement is true about grouping selectors?', options: ['Grouping selectors increases code duplication','Grouping selectors applies the same style to all listed selectors','Grouping selectors only works with IDs','Grouping selectors removes inheritance'], answer: 1 },
      { q: 'What does this CSS do? a:link, a:visited, a:hover { color: green; }', options: ['Applies green color to links only when hovered','Applies green color only to visited links','Applies green color to links in multiple states','Does nothing'], answer: 2 },
      { q: 'Which of the following is NOT a good use of grouping?', options: ['p, li, span { font-family: Arial; }','h1, h2, h3 { color: red; }','#header, .menu, footer { background: black; }','h1, .title, p { different-styles-here; }'], answer: 3 },
      { q: 'What is the benefit of grouping selectors?', options: ['Makes CSS invalid','Saves time, reduces repetition, keeps code clean','Applies different styles to each selector automatically','Forces inheritance on all elements'], answer: 1 },
      { q: 'What is the effect of .title, #main, p { font-weight: bold; }?', options: ['Applies bold to only .title','Applies bold only to #main','Applies bold to .title, #main, and all <p> tags','Invalid syntax'], answer: 2 }
    ], tryit: { prompt: 'Create a page that demonstrates grouping: (1) group h1, h2, h3 to center and color them; (2) group p, li, span to share font styles; (3) group .title, .highlight, #main for a shared background; (4) group a:link, a:visited, a:hover, a:active for consistent link styles; (5) group nested selectors like section p, section h2, article p.', starter: '<!doctype html>\n<html><head><meta charset="utf-8"><title>Grouping Selectors</title>\n  <style>\n    /* Add grouped rules here */\n  </style>\n</head><body>\n  <h1 id="main">Main Title</h1>\n  <h2 class="title">Sub Title</h2>\n  <h3 class="subtitle">Section Heading</h3>\n  <p class="highlight">This is a paragraph.</p>\n  <ul><li>First item</li><li>Second item</li></ul>\n  <span>Inline text</span>\n  <p><a href="#">A sample link</a></p>\n  <section>\n    <h2>Section Title</h2>\n    <p>Paragraph inside section.</p>\n  </section>\n  <article>\n    <p>Paragraph inside article.</p>\n  </article>\n</body></html>' }},
    { id: 'css-nesting', title: 'Nesting in CSS', learn: `
      <h3>📘 Lesson: Nesting in CSS</h3>

      <h3>🔹 What is Nesting?</h3>
      <p>In CSS, <strong>nesting</strong> refers to writing styles inside the scope of another selector. This helps organize your styles and shows the relationship between elements.</p>
      <ul>
        <li>In <strong>plain CSS</strong>, traditional nesting is not directly supported — you write full selectors each time.</li>
        <li>In preprocessors like <strong>SCSS/LESS</strong>, nesting is supported and widely used.</li>
        <li>In <strong>modern CSS</strong> (2023+ specs), native nesting is <em>starting</em> to be supported by browsers.</li>
      </ul>

      <h4>🔹 Without Nesting (Plain CSS Example)</h4>
      <pre><code>nav ul {
  list-style: none;
}

nav ul li {
  display: inline-block;
  margin-right: 15px;
}

nav ul li a {
  text-decoration: none;
  color: blue;
}</code></pre>
      <p>This works but is repetitive.</p>

      <h4>🔹 With Nesting (SCSS Example)</h4>
      <pre><code>nav {
  ul {
    list-style: none;

    li {
      display: inline-block;
      margin-right: 15px;

      a {
        text-decoration: none;
        color: blue;
      }
    }
  }
}</code></pre>
      <p>👉 Each rule is placed inside its parent selector, making code cleaner, structured, and easier to read.</p>

      <h4>🔹 Nesting with Pseudo-classes (SCSS)</h4>
      <pre><code>button {
  background: blue;
  color: white;

  &:hover {
    background: darkblue;
  }

  &:active {
    background: navy;
  }
}
// & refers to the parent selector (button)</code></pre>

      <h4>🔹 Nesting with Media Queries (SCSS)</h4>
      <pre><code>.card {
  padding: 20px;
  background: lightgray;

  @media (max-width: 600px) {
    padding: 10px;
  }
}</code></pre>
      <p>Keeps related styles inside the same block.</p>

      <h4>🔹 When NOT to Use Nesting</h4>
      <p>Don’t nest too deeply (3+ levels) — it makes code hard to maintain.</p>
      <pre><code>body {
  main {
    section {
      div {
        p {
          span {
            color: red; // too deep, hard to manage
          }
        }
      }
    }
  }
}</code></pre>

      <h3>✅ Key Takeaways</h3>
      <ul>
        <li>Nesting makes CSS organized and readable.</li>
        <li><code>&amp;</code> is used to reference the parent selector.</li>
        <li>Use nesting wisely (avoid going too deep).</li>
        <li>Supported fully in SCSS/LESS, and gradually in modern CSS.</li>
      </ul>
    `, quizzes: [
      { q: 'What is nesting in CSS?', options: ['A way to group multiple selectors','Writing selectors inside another selector','Combining inline and block styles','Using @import to connect stylesheets'], answer: 1 },
      { q: 'Which symbol is used in nesting to reference the parent selector?', options: ['@','#','&','*'], answer: 2 },
      { q: 'What is the main advantage of nesting?', options: ['It reduces CSS performance','It makes CSS more repetitive','It makes code more readable and structured','It removes the need for selectors'], answer: 2 },
      { q: 'Which is a correct SCSS nesting example for hover?', options: ['button {\\n  hover {\\n    background: red;\\n  }\\n}','button {\\n  &:hover {\\n    background: red;\\n  }\\n}','button:hover {\\n  background: red;\\n}','Both b and c'], answer: 3 },
      { q: 'What is a potential drawback of excessive nesting?', options: ['Code becomes too simple','Code becomes hard to maintain','It reduces readability','Both b and c'], answer: 3 }
    ], tryit: { prompt: 'Demonstrate: (1) a nav styled with plain CSS selectors (no nesting), (2) the equivalent SCSS using nested rules (as a code block), (3) a button with nested pseudo-classes using &:hover and &:active (SCSS), and (4) a card with a nested @media rule (SCSS).', starter: '<!doctype html>\n<html><head><meta charset="utf-8"><title>Nesting Demo</title>\n  <style>\n    /* Plain CSS version */\n    nav ul { list-style: none; padding:0; }\n    nav ul li { display:inline-block; margin-right:15px; }\n    nav ul li a { text-decoration:none; color:blue; }\n  </style>\n</head><body>\n  <nav>\n    <ul><li><a href="#">Home</a></li><li><a href="#">About</a></li><li><a href="#">Contact</a></li></ul>\n  </nav>\n  <section class="notes">\n    <h3>SCSS Examples (shown as code)</h3>\n    <pre><code>button {\n  background: blue;\n  color: white;\n  &:hover { background: darkblue; }\n  &:active { background: navy; }\n}\n\n.card {\n  padding: 20px;\n  background: lightgray;\n  @media (max-width: 600px) { padding: 10px; }\n}</code></pre>\n  </section>\n</body></html>' }},
    { id: 'css-overflow', title: 'Overflow in CSS', learn: `
      <h3>📘 Lesson: Overflow in CSS</h3>

      <h4>1. What is Overflow?</h4>
      <p>The <code>overflow</code> property in CSS controls what happens when the content of an element exceeds its box size (width or height).</p>
      <p>By default, content that overflows may:</p>
      <ul>
        <li>Expand the box</li>
        <li>Be clipped</li>
        <li>Add scrollbars</li>
      </ul>

      <h4>2. Overflow Property Values</h4>
      <ul>
        <li><strong>visible</strong> — Default. Content overflows the box and is visible outside the element.</li>
        <li><strong>hidden</strong> — Content that overflows is clipped. No scrollbars appear.</li>
        <li><strong>scroll</strong> — Adds scrollbars whether or not content fits. Always shows scrollbars.</li>
        <li><strong>auto</strong> — Adds scrollbars only if necessary.</li>
        <li><strong>clip</strong> — Similar to hidden, but newer syntax.</li>
      </ul>

      <h4>3. Overflow-X and Overflow-Y</h4>
      <p><code>overflow-x</code> controls horizontal overflow. <code>overflow-y</code> controls vertical overflow.</p>
      <pre><code>div {\n  width: 200px;\n  height: 100px;\n  overflow-x: scroll; /* horizontal scrollbar only */\n  overflow-y: hidden; /* hide vertical overflow */\n}</code></pre>

      <h4>4. Real-World Use Cases</h4>
      <ul>
        <li>Preventing content from breaking layouts.</li>
        <li>Creating scrollable areas (like modals, chat boxes).</li>
        <li>Hiding overflowing text with ellipsis (<code>text-overflow: ellipsis;</code>).</li>
      </ul>

      <h4>5. Common Patterns</h4>
      <p><strong>a) Overflow Visible (default)</strong></p>
      <pre><code>&lt;div style="width: 150px; height: 50px; border: 1px solid black; overflow: visible;"&gt;\n  This text is too long for the box and overflows outside the box.\n&lt;/div&gt;</code></pre>

      <p><strong>b) Overflow Hidden</strong></p>
      <pre><code>&lt;div style="width: 150px; height: 50px; border: 1px solid black; overflow: hidden;"&gt;\n  This text is too long and will be clipped inside the box.\n&lt;/div&gt;</code></pre>

      <p><strong>c) Overflow Scroll</strong></p>
      <pre><code>&lt;div style="width: 150px; height: 50px; border: 1px solid black; overflow: scroll;"&gt;\n  This text is too long. Scrollbars appear for both axes.\n&lt;/div&gt;</code></pre>

      <p><strong>d) Overflow Auto</strong></p>
      <pre><code>&lt;div style="width: 150px; height: 50px; border: 1px solid black; overflow: auto;"&gt;\n  This text is too long. Scrollbars appear only if needed.\n&lt;/div&gt;</code></pre>

      <h4>6. Text Overflow (Optional)</h4>
      <p>Use <code>text-overflow</code> with <code>overflow: hidden</code> and <code>white-space: nowrap</code> to create ellipsis.</p>
      <pre><code>div {\n  width: 150px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n&lt;div&gt;This is a very long text that will be truncated with ellipsis.&lt;/div&gt;</code></pre>

      <h3>✅ Key Takeaways</h3>
      <ul>
        <li><code>overflow</code> controls content that exceeds element boundaries.</li>
        <li>Use <code>visible</code>, <code>hidden</code>, <code>scroll</code>, or <code>auto</code> depending on needs.</li>
        <li>Use <code>overflow-x</code> and <code>overflow-y</code> for axis-specific control.</li>
        <li>Combine with <code>text-overflow</code> for neat text truncation.</li>
      </ul>
    `, quizzes: [
      { q: 'What is the default value of the overflow property?', options: ['hidden','scroll','visible','auto'], answer: 2 },
      { q: 'Which overflow value clips content but does not add scrollbars?', options: ['scroll','hidden','auto','visible'], answer: 1 },
      { q: 'What does overflow: auto; do?', options: ['Always shows scrollbars','Never shows scrollbars','Shows scrollbars only if content overflows','Clips content and removes visibility'], answer: 2 },
      { q: 'Which property controls horizontal overflow separately?', options: ['overflow-x','overflow-y','overflow-left','overflow-horizontal'], answer: 0 },
      { q: 'What is required to show ellipsis for overflowing text?', options: ['overflow: visible;','overflow: hidden; + white-space: nowrap; + text-overflow: ellipsis;','overflow: scroll;','overflow: auto;'], answer: 1 },
      { q: 'Which overflow value always shows scrollbars, even if content fits?', options: ['hidden','visible','auto','scroll'], answer: 3 }
    ], tryit: { prompt: 'Build a page to compare overflow modes: (1) visible vs hidden vs scroll vs auto, (2) axis control with overflow-x and overflow-y, and (3) a text-ellipsis example.', starter: '<!doctype html>\n<html><head><meta charset="utf-8"><title>Overflow Demo</title>\n  <style>\n    .demo { display:grid; grid-template-columns: repeat(2, 1fr); gap:12px; }\n    .box { width: 180px; height: 70px; border: 1px solid #333; padding:6px; background:#f9fafb; }\n    .w200h80 { width:200px; height:80px; border:1px solid #555; margin-top:8px; }\n    .ellipsis { width: 180px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; border:1px dashed #888; padding:6px; }\n    small { color:#555 }\n  </style>\n</head><body>\n  <h2>Overflow modes</h2>\n  <div class="demo">\n    <div>\n      <small>visible (default)</small>\n      <div class="box" style="overflow:visible;">This text is too long and will overflow outside the box boundary.</div>\n    </div>\n    <div>\n      <small>hidden</small>\n      <div class="box" style="overflow:hidden;">This text is too long and will be clipped inside this container.</div>\n    </div>\n    <div>\n      <small>scroll</small>\n      <div class="box" style="overflow:scroll;">This text is too long. Scrollbars appear for both axes.</div>\n    </div>\n    <div>\n      <small>auto</small>\n      <div class="box" style="overflow:auto;">This text is too long. Scrollbars appear only if needed.</div>\n    </div>\n  </div>\n\n  <h2>Axis control</h2>\n  <div class="w200h80" style="overflow-x: scroll; overflow-y: hidden;">\n    A very very very very very very very very long single line that should force a horizontal scrollbar only.\n  </div>\n\n  <h2>Text ellipsis</h2>\n  <div class="ellipsis">This is a very long text that will be truncated with an ellipsis at the end.</div>\n</body></html>' }},
    { id: 'css-position', title: 'Position in CSS', learn: `
      <h3>📘 Lesson: Position in CSS</h3>

      <h4>1. What is position?</h4>
      <p>The <code>position</code> property in CSS specifies how an element is positioned in the document. It affects the element’s location and stacking order.</p>

      <h4>2. Values of position</h4>
      <ul>
        <li><strong>static</strong> — Default value. The element follows the normal document flow. <code>top</code>, <code>bottom</code>, <code>left</code>, <code>right</code> do not affect it.</li>
        <li><strong>relative</strong> — Element is positioned relative to its normal position. Other elements are not affected.</li>
        <li><strong>absolute</strong> — Element is positioned relative to the nearest positioned ancestor (relative, absolute, fixed, or sticky). Removed from normal flow.</li>
        <li><strong>fixed</strong> — Element is positioned relative to the viewport. Stays in place when scrolling.</li>
        <li><strong>sticky</strong> — Element toggles between relative and fixed based on scroll position.</li>
      </ul>

      <h4>3. static Position (Default)</h4>
      <pre><code>&lt;div style="position: static; top: 20px; left: 20px; border: 1px solid black;"&gt;
  Static position (top &amp; left have no effect)
&lt;/div&gt;</code></pre>
      <p>Normal flow, top/left/right/bottom are ignored.</p>

      <h4>4. relative Position</h4>
      <pre><code>&lt;div style="position: relative; top: 20px; left: 30px; border: 1px solid red;"&gt;
  Relative position (moves relative to normal spot)
&lt;/div&gt;</code></pre>
      <p>Element moves from its normal location but still occupies original space.</p>

      <h4>5. absolute Position</h4>
      <pre><code>&lt;div style="position: relative; width: 300px; height: 150px; border: 1px solid blue;"&gt;
  &lt;div style="position: absolute; top: 20px; left: 40px; background: yellow;"&gt;
    Absolute inside relative parent
  &lt;/div&gt;
&lt;/div&gt;</code></pre>
      <p>Positioned relative to nearest ancestor with position other than static. Removed from normal flow.</p>

      <h4>6. fixed Position</h4>
      <pre><code>&lt;div style="position: fixed; bottom: 10px; right: 10px; background: pink;"&gt;
  Fixed element (stays on screen while scrolling)
&lt;/div&gt;</code></pre>
      <p>Stays in viewport regardless of scroll.</p>

      <h4>7. sticky Position</h4>
      <pre><code>&lt;div style="height: 200px; overflow: auto; border: 1px solid black;"&gt;
  &lt;div style="position: sticky; top: 0; background: orange;"&gt;
    Sticky element (sticks at top when scrolling)
  &lt;/div&gt;
  &lt;p&gt;Content scrolls here...&lt;/p&gt;
  &lt;p&gt;More content...&lt;/p&gt;
  &lt;p&gt;More content...&lt;/p&gt;
&lt;/div&gt;</code></pre>
      <p>Acts like relative until a threshold (top/bottom) is reached, then acts like fixed.</p>

      <h4>8. Z-Index</h4>
      <p><code>z-index</code> controls stacking order of positioned elements. Works with relative, absolute, fixed, and sticky.</p>
      <pre><code>div {\n  position: absolute;\n  z-index: 10; /* higher value = on top */\n}</code></pre>

      <h3>✅ Key Takeaways</h3>
      <ul>
        <li><code>position</code> controls element location and layout behavior.</li>
        <li><strong>static</strong> → normal flow.</li>
        <li><strong>relative</strong> → relative to normal spot.</li>
        <li><strong>absolute</strong> → relative to nearest positioned ancestor.</li>
        <li><strong>fixed</strong> → relative to viewport.</li>
        <li><strong>sticky</strong> → hybrid of relative &amp; fixed.</li>
        <li><strong>z-index</strong> controls stacking.</li>
      </ul>
    `, quizzes: [
      { q: 'What is the default position of all elements?', options: ['relative','absolute','static','fixed'], answer: 2 },
      { q: 'Which position moves the element relative to its normal location?', options: ['static','relative','absolute','fixed'], answer: 1 },
      { q: 'Which position removes the element from normal flow and positions relative to nearest positioned ancestor?', options: ['relative','absolute','static','sticky'], answer: 1 },
      { q: 'Which position keeps the element visible in viewport when scrolling?', options: ['relative','absolute','fixed','static'], answer: 2 },
      { q: 'What does sticky do?', options: ['Always acts like relative','Always acts like fixed','Acts like relative until scroll threshold, then fixed','Removes element from flow'], answer: 2 },
      { q: 'Which property controls stacking order of positioned elements?', options: ['overflow','z-index','float','display'], answer: 1 },
      { q: 'Can z-index work on elements with position: static?', options: ['Yes','No'], answer: 1 }
    ], tryit: { prompt: 'Demonstrate static vs relative, absolute inside relative, a fixed header, a sticky element in a scrollable container, and a z-index overlap example.', starter: '<!doctype html>\n<html><head><meta charset="utf-8"><title>Position Demo</title>\n  <style>\n    body{margin:0;padding:0;font:14px/1.4 system-ui;}\n    .box{border:1px solid #333; padding:8px; margin:8px 0;}\n    header.fixed{position:fixed; top:0; left:0; right:0; background:#e5e7eb; padding:10px; z-index:10;}\n    main{margin-top:60px;}\n    .rel{position:relative; width:220px; height:120px; border:1px solid #2563eb; margin:8px 0;}\n    .abs{position:absolute; top:10px; right:10px; background:#fde68a; padding:4px 6px;}\n    .scroll{height:180px; overflow:auto; border:1px solid #000; padding:6px;}\n    .sticky{position:sticky; top:0; background:#fb923c; padding:4px 6px;}\n    .zwrap{position:relative; height:120px;}\n    .z1{position:relative; z-index:1; background:red; width:120px; height:120px; opacity:.8;}\n    .z5{position:relative; z-index:5; background:blue; width:70px; height:70px; margin-top:-70px; margin-left:25px; opacity:.8;}\n  </style>\n</head><body>\n  <div class="box">Static (top/left ignored): <span style="position:static; top:20px; left:20px;">I stay in normal flow</span></div>\n  <div class="box" style="position:relative; top:10px; left:15px; border-color:#ef4444;">Relative: moved from normal spot</div>\n  <div class="rel">Relative parent\n    <div class="abs">Absolute child</div>\n  </div>\n  <header class="fixed">Fixed Header (stays while scrolling)</header>\n  <main>\n    <p>Scrollable page content...</p>\n    <p>More content...</p>\n  </main>\n  <div class="scroll">\n    <div class="sticky">Sticky element</div>\n    <p>Scroll down content...</p>\n    <p>More content...</p>\n    <p>More content...</p>\n  </div>\n  <div class="zwrap">\n    <div class="z1">Box 1 (z-index:1)</div>\n    <div class="z5">Box 2 (z-index:5)</div>\n  </div>\n</body></html>' }},
    { id: 'css-pseudo', title: 'Pseudo-classes and Pseudo-elements in CSS', learn: `
      <h3>📘 Lesson: Pseudo-classes and Pseudo-elements in CSS</h3>

      <h4>1. What are Pseudo-classes?</h4>
      <p>A <strong>pseudo-class</strong> is a keyword added to a selector that specifies a special state of the selected element.</p>
      <p>Common uses:</p>
      <ul>
        <li>Styling links in different states (<code>:hover</code>, <code>:active</code>, <code>:visited</code>)</li>
        <li>Styling first/last child elements</li>
        <li>Styling elements when focused or checked</li>
      </ul>

      <h4>2. Common Pseudo-classes</h4>
      <ul>
        <li><code>:hover</code> — When the mouse pointer is over the element</li>
        <li><code>:active</code> — When the element is being clicked</li>
        <li><code>:focus</code> — When an element (input, textarea) has focus</li>
        <li><code>:visited</code> — Links that have been visited</li>
        <li><code>:first-child</code> — First child element of its parent</li>
        <li><code>:last-child</code> — Last child element of its parent</li>
        <li><code>:nth-child(n)</code> — Selects the nth child element</li>
        <li><code>:not(selector)</code> — Selects elements not matching the selector</li>
        <li><code>:checked</code> — Radio/checkbox input is checked</li>
      </ul>

      <h5>Example: Link States</h5>
      <pre><code>a:link {
  color: blue;
}

a:visited {
  color: purple;
}

a:hover {
  color: red;
}

a:active {
  color: green;
}</code></pre>

      <h4>3. What are Pseudo-elements?</h4>
      <p>A <strong>pseudo-element</strong> allows you to style specific parts of an element, such as the first letter, first line, or inserting content.</p>
      <ul>
        <li><code>::before</code> — Insert content before an element</li>
        <li><code>::after</code> — Insert content after an element</li>
        <li><code>::first-letter</code> — Style the first letter</li>
        <li><code>::first-line</code> — Style the first line of text</li>
      </ul>

      <h4>4. Syntax Difference</h4>
      <p>Pseudo-classes use single colon <code>:</code>. Pseudo-elements use double colon <code>::</code> (CSS3 standard), though single colon works for older browsers.</p>
      <pre><code>p:first-child { color: red; }       /* pseudo-class */
p::first-letter { font-size: 24px; } /* pseudo-element */</code></pre>

      <h4>5. Examples of Pseudo-elements</h4>
      <h5>a) ::before and ::after</h5>
      <pre><code>p::before {
  content: "★ ";
  color: orange;
}

p::after {
  content: " ★";
  color: orange;
}</code></pre>
      <p>➡ Adds stars before and after the paragraph content.</p>

      <h5>b) ::first-letter</h5>
      <pre><code>p::first-letter {
  font-size: 30px;
  font-weight: bold;
  color: red;
}</code></pre>

      <h5>c) ::first-line</h5>
      <pre><code>p::first-line {
  font-style: italic;
  color: blue;
}</code></pre>

      <h4>6. Combining Pseudo-classes and Pseudo-elements</h4>
      <pre><code>p:first-child::first-letter {
  font-size: 40px;
  color: green;
}</code></pre>
      <p>Styles the first letter of the first paragraph inside a parent.</p>

      <h3>✅ Key Takeaways</h3>
      <ul>
        <li>Pseudo-classes → style elements in a specific state (<code>:hover</code>, <code>:focus</code>, <code>:nth-child()</code>).</li>
        <li>Pseudo-elements → style parts of elements (<code>::before</code>, <code>::after</code>, <code>::first-letter</code>).</li>
        <li>Use pseudo-elements with <code>content</code> to insert text/icons.</li>
        <li>Can combine pseudo-classes and pseudo-elements for precise styling.</li>
      </ul>
    `, quizzes: [
      { q: 'What is a pseudo-class?', options: ['Styles applied to the first element only','Styles applied to a specific state of an element','Styles applied to parts of an element','Inline styles'], answer: 1 },
      { q: 'What is a pseudo-element?', options: ['A class assigned in HTML','A special element inserted into the DOM','A way to style specific parts of an element','A hover effect'], answer: 2 },
      { q: 'Which of these is a pseudo-class?', options: ['::before',':hover','::first-letter','::after'], answer: 1 },
      { q: 'Which of these is a pseudo-element?', options: [':active','::after',':nth-child(2)',':focus'], answer: 1 },
      { q: 'Which property is required for ::before or ::after to display content?', options: ['display','content','position','visibility'], answer: 1 },
      { q: 'How do you style the first letter of a paragraph?', options: ['p:first-child','p::first-letter','p:first-letter','p::first-child'], answer: 1 },
      { q: 'Can pseudo-classes and pseudo-elements be combined?', options: ['Yes','No'], answer: 0 }
    ], tryit: { prompt: 'Demonstrate: (1) link states (:link, :visited, :hover, :active), (2) first/last-child styling in a list, (3) ::before and ::after adding icons, (4) ::first-letter and ::first-line styling, and (5) combining p:first-child::first-letter.', starter: '<!doctype html>\n<html><head><meta charset="utf-8"><title>Pseudo Classes & Elements</title>\n  <style>\n    a:link{color:blue} a:visited{color:purple} a:hover{color:red} a:active{color:green}\n    ul li:first-child{color:red} ul li:last-child{color:green}\n    p.star::before{content:"★ ";color:orange} p.star::after{content:" ★";color:orange}\n    p::first-letter{font-size:24px;color:#dc2626} p::first-line{font-weight:bold}\n  </style>\n</head><body>\n  <p><a href="#">Hover me!</a></p>\n  <ul><li>Item 1</li><li>Item 2</li><li>Item 3</li></ul>\n  <p class="star">Starred text</p>\n  <p>This is a paragraph demonstrating first letter and first line styling.</p>\n  <p>Important paragraph</p>\n  <style>p:first-child::first-letter{font-size:30px;color:blue}</style>\n</body></html>' }},
    { id: 'css-flex', title: 'Flexbox in CSS', learn: `
      <h3>📘 Lesson: Flexbox in CSS</h3>

      <h4>1. What is Flexbox?</h4>
      <p><strong>Flexbox</strong> (Flexible Box Layout) is a CSS layout model designed to arrange elements efficiently in one dimension (row or column). It helps distribute space, align items, and handle dynamic sizing, especially for responsive designs.</p>

      <h4>2. Flex Container vs Flex Items</h4>
      <ul>
        <li><strong>Flex Container</strong> → the parent element with <code>display: flex;</code></li>
        <li><strong>Flex Items</strong> → the direct children of the flex container</li>
      </ul>
      <pre><code>.container {\n  display: flex;\n}</code></pre>

      <h4>3. Flex Container Properties</h4>
      <ul>
        <li><code>flex-direction</code> — Defines the main axis: <code>row</code>, <code>row-reverse</code>, <code>column</code>, <code>column-reverse</code></li>
        <li><code>flex-wrap</code> — Controls wrapping: <code>nowrap</code> (default), <code>wrap</code>, <code>wrap-reverse</code></li>
        <li><code>flex-flow</code> — Shorthand for <code>flex-direction</code> + <code>flex-wrap</code></li>
        <li><code>justify-content</code> — Aligns items along the main axis: <code>flex-start</code>, <code>flex-end</code>, <code>center</code>, <code>space-between</code>, <code>space-around</code>, <code>space-evenly</code></li>
        <li><code>align-items</code> — Aligns items along the cross axis: <code>flex-start</code>, <code>flex-end</code>, <code>center</code>, <code>baseline</code>, <code>stretch</code></li>
        <li><code>align-content</code> — Aligns rows when there are multiple lines: <code>flex-start</code>, <code>flex-end</code>, <code>center</code>, <code>space-between</code>, <code>space-around</code>, <code>stretch</code></li>
      </ul>

      <h4>4. Flex Item Properties</h4>
      <ul>
        <li><code>order</code> — Changes the visual order of items (default: <code>0</code>)</li>
        <li><code>flex-grow</code> — Defines how much an item grows relative to others (default: <code>0</code>)</li>
        <li><code>flex-shrink</code> — Defines how much an item shrinks relative to others (default: <code>1</code>)</li>
        <li><code>flex-basis</code> — Initial main size of an item (can be px, %, etc.)</li>
        <li><code>flex</code> — Shorthand for <code>flex-grow</code>, <code>flex-shrink</code>, and <code>flex-basis</code></li>
        <li><code>align-self</code> — Overrides container’s <code>align-items</code> for an individual item</li>
      </ul>

      <h4>5. Basic Examples</h4>
      <h5>a) Row Flex</h5>
      <pre><code>&lt;div class="container"&gt;\n  &lt;div&gt;Item 1&lt;/div&gt;\n  &lt;div&gt;Item 2&lt;/div&gt;\n  &lt;div&gt;Item 3&lt;/div&gt;\n&lt;/div&gt;\n\n&lt;style&gt;\n.container {\n  display: flex;\n  flex-direction: row;\n  justify-content: space-around;\n  align-items: center;\n  height: 100px;\n  border: 1px solid black;\n}\n.container div {\n  width: 50px;\n  height: 50px;\n  background: lightblue;\n  text-align: center;\n  line-height: 50px;\n}\n&lt;/style&gt;</code></pre>

      <h5>b) Column Flex</h5>
      <pre><code>.container {\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  height: 200px;\n}</code></pre>

      <h5>c) Flex Wrap</h5>
      <pre><code>.container {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 10px;\n}\n.container div {\n  width: 100px;\n  height: 50px;\n}</code></pre>
      <p>Items wrap to new line if container space is insufficient.</p>

      <h5>d) Flex Grow, Shrink, Basis</h5>
      <pre><code>.item1 { flex: 2; } /* grows twice as much */\n.item2 { flex: 1; }\n.item3 { flex: 1; }</code></pre>

      <h5>e) Align Self</h5>
      <pre><code>.item2 {\n  align-self: flex-end; /* overrides align-items */\n}</code></pre>

      <h3>✅ Key Takeaways</h3>
      <ul>
        <li>Flexbox is 1D layout (row or column).</li>
        <li>Flex container properties control alignment and spacing.</li>
        <li>Flex item properties control size and order.</li>
        <li>Useful for responsive, dynamic layouts.</li>
      </ul>
    `, quizzes: [
      { q: 'What does display: flex; do?', options: ['Makes child elements block','Makes child elements inline','Makes parent a flex container','Makes child elements hidden'], answer: 2 },
      { q: 'Which property defines the main axis direction?', options: ['align-items','flex-direction','justify-content','flex-wrap'], answer: 1 },
      { q: 'Which value of justify-content distributes space evenly between items?', options: ['flex-start','center','space-between','space-around'], answer: 2 },
      { q: 'Which property allows flex items to wrap onto multiple lines?', options: ['flex-wrap','flex-flow','align-items','order'], answer: 0 },
      { q: 'What does flex: 2; mean for a flex item?', options: ['Shrinks twice as much','Grows twice as much relative to others','Has width of 2px','Cannot move'], answer: 1 },
      { q: 'Which property overrides align-items for a single item?', options: ['align-self','flex-shrink','order','flex-basis'], answer: 0 },
      { q: 'What is flex-basis?', options: ['Minimum width of container','Initial size of flex item along main axis','Distance between items','Item stacking order'], answer: 1 },
      { q: 'Which property changes the visual order of flex items?', options: ['order','flex-grow','align-self','flex-wrap'], answer: 0 }
    ], tryit: { prompt: 'Build: (1) a row flex container with 3 boxes centered and spaced, (2) a column flex stack, (3) a wrapping container with many items, (4) demonstrate flex: 2 vs flex: 1 growth, and (5) align-self overriding align-items.', starter: '<!doctype html>\n<html><head><meta charset="utf-8"><title>Flexbox Demo</title>\n  <style>\n    .row{display:flex;justify-content:space-around;align-items:center;border:1px solid #111;height:100px;margin:8px 0}\n    .row .box{width:50px;height:50px;background:#93c5fd;display:flex;align-items:center;justify-content:center}\n    .col{display:flex;flex-direction:column;justify-content:space-between;border:1px solid #aaa;height:160px;margin:8px 0;padding:6px}\n    .wrap{display:flex;flex-wrap:wrap;gap:10px;border:1px solid #aaa;margin:8px 0;padding:6px}\n    .wrap .w{width:100px;height:50px;background:#fde68a;display:flex;align-items:center;justify-content:center}\n    .grow{display:flex;border:1px solid #aaa;margin:8px 0}\n    .grow .g1{flex:2;background:#bbf7d0;padding:8px}\n    .grow .g2{flex:1;background:#a7f3d0;padding:8px}\n    .align{display:flex;align-items:center;border:1px solid #aaa;height:100px;margin:8px 0}\n    .align .a{width:50px;height:50px;background:#fecaca;margin:0 6px;display:flex;align-items:center;justify-content:center}\n    .align .a2{align-self:flex-end}\n  </style>\n</head><body>\n  <div class="row">\n    <div class="box">1</div><div class="box">2</div><div class="box">3</div>\n  </div>\n  <div class="col">\n    <div>Top</div><div>Middle</div><div>Bottom</div>\n  </div>\n  <div class="wrap">\n    <div class="w">A</div><div class="w">B</div><div class="w">C</div><div class="w">D</div><div class="w">E</div><div class="w">F</div>\n  </div>\n  <div class="grow">\n    <div class="g1">flex:2</div><div class="g2">flex:1</div>\n  </div>\n  <div class="align">\n    <div class="a a1">A1</div><div class="a a2">A2</div><div class="a a3">A3</div>\n  </div>\n</body></html>' }},
    { id: 'css-grid', title: 'CSS Grid Layout', learn: `
      <h3>📘 Lesson: CSS Grid Layout</h3>

      <h4>1. What is CSS Grid?</h4>
      <p><strong>CSS Grid Layout</strong> is a 2D layout system that allows you to design web pages in rows and columns. It provides precise control over placement, alignment, and sizing of elements.</p>

      <h4>2. Grid Container vs Grid Items</h4>
      <ul>
        <li><strong>Grid Container</strong> → The parent element with <code>display: grid;</code></li>
        <li><strong>Grid Items</strong> → The direct children of the grid container</li>
      </ul>
      <pre><code>.container {\n  display: grid;\n}</code></pre>

      <h4>3. Grid Container Properties</h4>
      <ul>
        <li><code>grid-template-columns</code> — Defines the number & width of columns</li>
        <li><code>grid-template-rows</code> — Defines the number & height of rows</li>
        <li><code>grid-template-areas</code> — Assigns names to areas in the grid</li>
        <li><code>gap</code> / <code>row-gap</code> / <code>column-gap</code> — Defines spacing between grid items</li>
        <li><code>justify-items</code> — Aligns items horizontally in their cell</li>
        <li><code>align-items</code> — Aligns items vertically in their cell</li>
        <li><code>justify-content</code> — Aligns the whole grid horizontally inside container</li>
        <li><code>align-content</code> — Aligns the whole grid vertically inside container</li>
      </ul>

      <h4>4. Grid Item Properties</h4>
      <ul>
        <li><code>grid-column-start</code> / <code>grid-column-end</code> — Start and end column lines</li>
        <li><code>grid-row-start</code> / <code>grid-row-end</code> — Start and end row lines</li>
        <li><code>grid-column</code> / <code>grid-row</code> — Shorthand for start/end</li>
        <li><code>grid-area</code> — Assign the item to a named area</li>
        <li><code>justify-self</code> — Align item horizontally in its cell</li>
        <li><code>align-self</code> — Align item vertically in its cell</li>
      </ul>

      <h4>5. Basic Examples</h4>
      <h5>a) Simple Grid</h5>
      <pre><code>&lt;div class="container simple"&gt;\n  &lt;div&gt;1&lt;/div&gt;\n  &lt;div&gt;2&lt;/div&gt;\n  &lt;div&gt;3&lt;/div&gt;\n  &lt;div&gt;4&lt;/div&gt;\n&lt;/div&gt;\n\n&lt;style&gt;\n.container.simple {\n  display: grid;\n  grid-template-columns: 100px 100px; /* 2 columns */\n  grid-template-rows: 50px 50px;      /* 2 rows */\n  gap: 10px;\n}\n.container.simple div {\n  background: lightblue; text-align: center; line-height: 50px;\n}\n&lt;/style&gt;</code></pre>

      <h5>b) Using Fractional Units</h5>
      <pre><code>.container.fr {\n  display: grid;\n  grid-template-columns: 1fr 2fr 1fr; /* flexible widths */\n  gap: 10px;\n}</code></pre>

      <h5>c) Named Areas</h5>
      <pre><code>.container.areas {\n  display: grid;\n  grid-template-areas:\n    "header header"\n    "sidebar main"\n    "footer footer";\n  gap: 10px;\n}\n.header { grid-area: header; background: lightgreen; }\n.sidebar { grid-area: sidebar; background: lightcoral; }\n.main { grid-area: main; background: lightblue; }\n.footer { grid-area: footer; background: lightyellow; }</code></pre>
      <pre><code>&lt;div class="container areas"&gt;\n  &lt;div class="header"&gt;Header&lt;/div&gt;\n  &lt;div class="sidebar"&gt;Sidebar&lt;/div&gt;\n  &lt;div class="main"&gt;Main&lt;/div&gt;\n  &lt;div class="footer"&gt;Footer&lt;/div&gt;\n&lt;/div&gt;</code></pre>

      <h5>d) Grid Item Span</h5>
      <pre><code>.item1 {\n  grid-column: 1 / 3; /* spans 2 columns */\n  grid-row: 1 / 2;    /* spans 1 row */\n}</code></pre>

      <h5>e) Aligning Items</h5>
      <pre><code>.container.align {\n  display: grid;\n  justify-items: center; /* horizontal alignment inside cell */\n  align-items: end;      /* vertical alignment inside cell */\n}</code></pre>

      <h3>✅ Key Takeaways</h3>
      <ul>
        <li>CSS Grid is a <strong>2D</strong> layout system (rows + columns).</li>
        <li>Container properties control the grid structure and alignment.</li>
        <li>Item properties control placement inside the grid.</li>
        <li><code>fr</code> units and <code>gap</code> make responsive layouts easy.</li>
        <li>Grid is ideal for complex, structured layouts like dashboards.</li>
      </ul>
    `, quizzes: [
      { q: 'What does display: grid; do?', options: ['Makes elements block','Makes elements inline','Makes parent a grid container','Hides child elements'], answer: 2 },
      { q: 'Which property defines the number and width of columns?', options: ['grid-template-columns','grid-template-rows','grid-area','justify-items'], answer: 0 },
      { q: 'What does gap do in a grid?', options: ['Sets margin outside container','Sets spacing between grid items','Changes row height only','Changes column width only'], answer: 1 },
      { q: 'Which property places a grid item into a named area?', options: ['grid-area','grid-column','align-self','justify-items'], answer: 0 },
      { q: 'What does 1fr mean in grid-template-columns?', options: ['1 pixel','Fractional unit of remaining space','1 fixed row','Full width of container'], answer: 1 },
      { q: 'How do you span a grid item across multiple columns?', options: ['grid-row: 1 / 3;','grid-column: 1 / 3;','grid-area: 1 / 3;','align-self: span;'], answer: 1 },
      { q: 'Which property aligns all items horizontally inside their cells?', options: ['justify-items','align-items','justify-content','align-content'], answer: 0 },
      { q: 'Which property aligns the whole grid vertically inside the container?', options: ['align-content','align-items','justify-content','justify-items'], answer: 0 }
    ], tryit: { prompt: 'Create: (1) a 2x2 simple grid with gap, (2) a grid with 1fr 2fr 1fr columns, (3) a named-areas layout (header/sidebar/main/footer), (4) an item spanning two columns, and (5) a grid demonstrating justify-items and align-items.', starter: '<!doctype html>\n<html><head><meta charset="utf-8"><title>CSS Grid Demo</title>\n  <style>\n    .simple{display:grid;grid-template-columns:100px 100px;grid-template-rows:50px 50px;gap:10px;margin:8px 0}\n    .simple div{background:#93c5fd;text-align:center;line-height:50px}\n    .fr{display:grid;grid-template-columns:1fr 2fr 1fr;gap:10px;margin:8px 0}\n    .fr div{background:#bbf7d0;padding:10px;text-align:center}\n    .areas{display:grid;grid-template-areas:"header header" "sidebar main" "footer footer";gap:10px;margin:8px 0}\n    .areas .header{grid-area:header;background:#86efac;padding:10px}\n    .areas .sidebar{grid-area:sidebar;background:#fca5a5;padding:10px}\n    .areas .main{grid-area:main;background:#93c5fd;padding:10px}\n    .areas .footer{grid-area:footer;background:#fde68a;padding:10px}\n    .span{display:grid;grid-template-columns:repeat(3, 1fr);gap:10px;margin:8px 0}\n    .span .item1{grid-column:1/3;grid-row:1/2;background:#f9a8d4;padding:10px}\n    .span .item{background:#e5e7eb;padding:10px}\n    .align{display:grid;grid-template-columns:repeat(3,100px);grid-template-rows:repeat(2,60px);gap:10px;justify-items:center;align-items:end;margin:8px 0}\n    .align div{background:#ddd;padding:10px}\n  </style>\n</head><body>\n  <div class="simple"><div>1</div><div>2</div><div>3</div><div>4</div></div>\n  <div class="fr"><div>A</div><div>B (wider)</div><div>C</div></div>\n  <div class="areas"><div class="header">Header</div><div class="sidebar">Sidebar</div><div class="main">Main</div><div class="footer">Footer</div></div>\n  <div class="span"><div class="item1">Span 2 cols</div><div class="item">X</div><div class="item">Y</div><div class="item">Z</div></div>\n  <div class="align"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div></div>\n</body></html>' }},
    { id: 'css-transforms', title: '2D and 3D Transform in CSS', learn: `
      <h3>📘 Lesson: 2D and 3D Transform in CSS</h3>

      <h4>1. What is CSS Transform?</h4>
      <p>The <code>transform</code> property allows you to apply 2D or 3D transformations to an element, such as <strong>rotate</strong>, <strong>scale</strong>, <strong>translate</strong>, or <strong>skew</strong>. Transforms do not affect the normal flow of the document, but they affect how elements are displayed visually.</p>

      <h4>2. 2D Transforms</h4>
      <ul>
        <li><code>translate(x, y)</code> — Moves the element horizontally (x) and vertically (y)</li>
        <li><code>translateX(x)</code> / <code>translateY(y)</code> — Moves element along a single axis</li>
        <li><code>rotate(angle)</code> — Rotates the element clockwise (positive values)</li>
        <li><code>scale(x, y)</code> — Scales width (x) and height (y)</li>
        <li><code>scaleX(x)</code> / <code>scaleY(y)</code> — Scale along a single axis</li>
        <li><code>skew(x-angle, y-angle)</code> — Skews element along x and y axes</li>
        <li><code>skewX(angle)</code> / <code>skewY(angle)</code> — Skews along a single axis</li>
      </ul>

      <h5>Example 1: Translate</h5>
      <pre><code>div {\n  transform: translate(50px, 20px);\n}</code></pre>
      <p>Moves element 50px right and 20px down.</p>

      <h5>Example 2: Rotate</h5>
      <pre><code>div {\n  transform: rotate(45deg);\n}</code></pre>
      <p>Rotates element 45 degrees clockwise.</p>

      <h5>Example 3: Scale</h5>
      <pre><code>div {\n  transform: scale(1.5, 2);\n}</code></pre>
      <p>Increases width 1.5× and height 2×.</p>

      <h5>Example 4: Skew</h5>
      <pre><code>div {\n  transform: skew(20deg, 10deg);\n}</code></pre>
      <p>Skews element horizontally and vertically.</p>

      <h4>3. 3D Transforms</h4>
      <p>3D transforms allow depth and perspective using the transform property along X, Y, and Z axes.</p>
      <ul>
        <li><code>rotateX(angle)</code> — Rotates element around the X-axis</li>
        <li><code>rotateY(angle)</code> — Rotates element around the Y-axis</li>
        <li><code>rotateZ(angle)</code> — Rotates element around the Z-axis</li>
        <li><code>translateZ(z)</code> — Moves element along Z-axis (depth)</li>
        <li><code>scaleZ(z)</code> — Scales element along Z-axis</li>
        <li><code>perspective(length)</code> — Adds depth perspective for 3D transforms</li>
      </ul>

      <h5>Example 5: 3D Rotate</h5>
      <pre><code>div {\n  transform: rotateX(45deg) rotateY(30deg);\n}</code></pre>
      <p>Rotates element around X and Y axes simultaneously.</p>

      <h5>Example 6: Perspective</h5>
      <pre><code>.container {\n  perspective: 500px;\n}\n.container .box {\n  transform: rotateY(45deg);\n}</code></pre>
      <p>Adds 3D depth effect, making rotation appear realistic.</p>

      <h4>4. Combining Multiple Transforms</h4>
      <pre><code>div {\n  transform: translate(50px, 20px) rotate(30deg) scale(1.2);\n}</code></pre>
      <p>Apply translate, rotate, and scale in a single transform property.</p>

      <h4>5. Transform Origin</h4>
      <p><code>transform-origin</code> sets the point around which transformations occur. Default: <code>50% 50%</code> (center).</p>
      <pre><code>div {\n  transform: rotate(45deg);\n  transform-origin: top left;\n}</code></pre>

      <h3>✅ Key Takeaways</h3>
      <ul>
        <li>2D transforms: translate, rotate, scale, skew</li>
        <li>3D transforms: rotateX/Y/Z, translateZ, scaleZ, perspective</li>
        <li><code>transform-origin</code> sets the pivot point</li>
        <li><code>perspective</code> is required for realistic 3D effects</li>
        <li>Multiple transforms can be combined in one property</li>
      </ul>
    `, quizzes: [
      { q: 'Which property applies 2D or 3D transformations to an element?', options: ['transform','translate','perspective','rotate'], answer: 0 },
      { q: 'What does translate(50px, 20px) do?', options: ['Moves element 50px down and 20px right','Moves element 50px right and 20px down','Rotates element 50 degrees','Scales element width 50px'], answer: 1 },
      { q: 'Which function rotates element around Y-axis?', options: ['rotateX()','rotateY()','rotateZ()','rotate()'], answer: 1 },
      { q: 'Which property sets the pivot point of a transform?', options: ['transform-point','transform-origin','perspective','rotate-origin'], answer: 1 },
      { q: 'Which property adds depth perspective for 3D transforms?', options: ['perspective','transform-origin','translateZ','scaleZ'], answer: 0 },
      { q: 'Can you combine multiple transforms on a single element?', options: ['No','Yes'], answer: 1 },
      { q: 'What is the default transform origin?', options: ['top left','bottom right','center (50% 50%)','0 0'], answer: 2 }
    ], tryit: { prompt: 'Build demos: (1) translate+rotate on a box, (2) scale+skew on another box, (3) 3D rotate with perspective, (4) transform-origin pivot change, (5) a combined transform chain.', starter: '<!doctype html>\n<html><head><meta charset="utf-8"><title>Transforms Demo</title>\n  <style>\n    .row{display:flex;gap:16px;flex-wrap:wrap}\n    .box{width:100px;height:100px;display:flex;align-items:center;justify-content:center;color:#111;font:14px/1.2 system-ui;border:1px solid #333}\n    .b1{background:#bfdbfe;transform: translate(50px,20px) rotate(30deg)}\n    .b2{background:#bbf7d0;transform: scale(1.5,2) skew(10deg,5deg)}\n    .scene{perspective:600px}\n    .b3{background:#fca5a5;transform: rotateY(45deg) rotateX(30deg)}\n    .b4{background:#fde68a;transform: rotate(45deg); transform-origin: top left}\n    .b5{background:#c7d2fe;transform: translate(20px,10px) rotate(15deg) scale(1.2)}\n  </style>\n</head><body>\n  <div class="row">\n    <div class="box b1">1</div>\n    <div class="box b2">2</div>\n    <div class="scene"><div class="box b3">3D</div></div>\n    <div class="box b4">Origin</div>\n    <div class="box b5">Combo</div>\n  </div>\n</body></html>' }}
  ],

  JS: [
    { id: 'js-fundamentals', title: 'JS Fundamentals & Syntax', learn: `
      <h3>📘 Learn and Code Examples: JavaScript Fundamentals & Syntax</h3>
      <p><strong>JavaScript (JS)</strong> is a programming language for the web, used to add <em>logic</em>, <em>interactivity</em>, and <em>functionality</em> to webpages.</p>

      <h4>1. How to Include JavaScript</h4>
      <p>Inside <code>&lt;script&gt;</code> tags in HTML:</p>
      <pre><code>&lt;script&gt;
  alert("Hello, World!");
&lt;/script&gt;</code></pre>
      <p>External JS file:</p>
      <pre><code>&lt;script src="script.js"&gt;&lt;/script&gt;</code></pre>

      <h4>2. Variables in JavaScript</h4>
      <p>Variables store data values.</p>
      <pre><code>var name = "John";      // old way (function-scoped)
let age = 25;           // modern way (block-scoped)
const pi = 3.14;        // constants (cannot be reassigned)</code></pre>
      <ul>
        <li><strong>var</strong>: function scope, hoisted (less used now).</li>
        <li><strong>let</strong>: block scope, can change value.</li>
        <li><strong>const</strong>: block scope, value cannot change.</li>
      </ul>

      <h4>3. Data Types</h4>
      <p>JavaScript is <strong>dynamically typed</strong> → variable type is auto-detected.</p>
      <p><strong>Primitive Types</strong>: String, Number, Boolean, Null, Undefined, Symbol (ES6)</p>
      <p><strong>Objects</strong>: Arrays, Functions, Objects</p>
      <pre><code>let name = "Alice";  // String
let age = 22;        // Number
let isOnline = true; // Boolean
let emptyValue = null; 
let notAssigned;      // Undefined</code></pre>

      <h4>4. Operators</h4>
      <p><strong>Arithmetic</strong>: + - * / % **</p>
      <p><strong>Assignment</strong>: = += -= *= /=</p>
      <p><strong>Comparison</strong>: == != === !== &lt; &gt; &lt;= &gt;=</p>
      <p><strong>Logical</strong>: && || !</p>
      <p><strong>String Concatenation</strong>: "Hello " + "World"</p>
      <pre><code>let x = 10;
let y = 5;
console.log(x + y);        // 15
console.log(x == "10");   // true (type coercion)
console.log(x === "10");  // false (strict equality)</code></pre>

      <h4>5. Conditional Statements</h4>
      <pre><code>let score = 85;

if (score &gt;= 90) {
  console.log("Excellent");
} else if (score &gt;= 50) {
  console.log("Pass");
} else {
  console.log("Fail");
}</code></pre>

      <h4>6. Loops</h4>
      <p><strong>For loop:</strong></p>
      <pre><code>for (let i = 0; i &lt; 5; i++) {
  console.log("Count: " + i);
}</code></pre>
      <p><strong>While loop:</strong></p>
      <pre><code>let count = 0;
while (count &lt; 3) {
  console.log(count);
  count++;
}</code></pre>
      <p><strong>For…of (arrays):</strong></p>
      <pre><code>let fruits = ["apple", "banana", "cherry"];
for (let fruit of fruits) {
  console.log(fruit);
}</code></pre>

      <h4>7. Functions</h4>
      <p>Functions help reuse code.</p>
      <p><strong>Function Declaration:</strong></p>
      <pre><code>function greet(name) {
  return "Hello " + name;
}

console.log(greet("Alice"));</code></pre>
      <p><strong>Function Expression:</strong></p>
      <pre><code>const greet = function(name) {
  return "Hi " + name;
}</code></pre>
      <p><strong>Arrow Function (ES6):</strong></p>
      <pre><code>const greet = (name) =&gt; "Hello " + name;</code></pre>

      <h4>8. Arrays and Objects</h4>
      <p><strong>Array</strong>: ordered collection.</p>
      <pre><code>let colors = ["red", "green", "blue"];
console.log(colors[0]); // red</code></pre>
      <p><strong>Object</strong>: key-value pairs.</p>
      <pre><code>let person = {
  name: "Bob",
  age: 30,
  isAdmin: true
};

console.log(person.name);   // Bob
console.log(person["age"]); // 30</code></pre>

      <h4>9. Comments</h4>
      <pre><code>// Single-line comment
/* Multi-line 
   comment */</code></pre>

      <h4>10. Console Output</h4>
      <p>Using <code>console.log()</code> for debugging:</p>
      <pre><code>console.log("Debug message");</code></pre>

      <h3>✅ Summary</h3>
      <ul>
        <li>JavaScript is embedded via <code>&lt;script&gt;</code>.</li>
        <li>Variables: <code>var</code>, <code>let</code>, <code>const</code>.</li>
        <li>Data types: String, Number, Boolean, Null, Undefined, Object.</li>
        <li>Operators, conditionals, loops, functions form the building blocks.</li>
        <li>Arrays and objects manage collections of data.</li>
        <li>Use <code>console.log()</code> for outputs.</li>
      </ul>
    `, quizzes: [
      { q: 'Which keyword is recommended for declaring variables in modern JavaScript?', options: ['var','let','define','static'], answer: 1 },
      { q: 'What is the output of: console.log(2 == "2");', options: ['true','false','Error','Undefined'], answer: 0 },
      { q: 'What is the difference between == and ===?', options: ['Both are the same','== checks value only, === checks value and type','=== allows coercion, == doesn’t','== works only for numbers'], answer: 1 },
      { q: 'Which is the correct way to declare a constant in JavaScript?', options: ['const pi = 3.14;','let pi = constant 3.14;','constant pi = 3.14;','var pi = 3.14 constant;'], answer: 0 },
      { q: 'Which loop is best for iterating over an array of values?', options: ['for…of','while','switch','if'], answer: 0 },
      { q: 'What is the output of this code? let x = 5; let y = "5"; console.log(x === y);', options: ['true','false','undefined','error'], answer: 1 },
      { q: 'Which one is a valid JavaScript function?', options: ['function myFunc { return 1; }','function myFunc() { return 1; }','function: myFunc() { return 1; }','myFunc function() { return 1; }'], answer: 1 },
      { q: 'What will the following produce? let fruits = ["apple", "banana"]; console.log(fruits[1]);', options: ['apple','banana','undefined','error'], answer: 1 },
      { q: 'Which is NOT a primitive data type in JS?', options: ['String','Number','Object','Boolean'], answer: 2 },
      { q: 'What is used to output messages to the console?', options: ['print()','echo()','console.log()','write.log()'], answer: 2 }
    ], tryit: { prompt: 'Write small JS demos: (1) alert from a button, (2) declare let/const and log, (3) compare == vs ===, (4) loop an array with for…of and log items, (5) define a greet(name) and log result.', starter: `<!doctype html>\n<html><head><meta charset="utf-8"><title>JS Fundamentals</title>\n  <style>body{font:14px/1.4 system-ui;padding:12px} button{margin:4px}</style>\n</head><body>\n  <h2>JS Fundamentals Playground</h2>\n  <button id="btn-alert">Show Alert</button>\n  <button id="btn-vars">Log Variables</button>\n  <button id="btn-compare">Compare == vs ===</button>\n  <button id="btn-loop">Loop Fruits</button>\n  <button id="btn-greet">Greet</button>\n  <pre id="log" style="background:#f8fafc;border:1px solid #cbd5e1;padding:8px;min-height:120px"></pre>\n\n  <script>\n    const log = (msg) => { document.getElementById("log").textContent += String(msg) + "\\n"; }\n    document.getElementById("btn-alert").onclick = () => alert("Hello, World!");\n    document.getElementById("btn-vars").onclick = () => {\n      let age = 25; const pi = 3.14; var legacy = 'var';\n      log('age=' + age + ', pi=' + pi + ', legacy=' + legacy);\n    };\n    document.getElementById("btn-compare").onclick = () => {\n      const x = 2; const y = '2';\n      log('x == y -> ' + (x == y));\n      log('x === y -> ' + (x === y));\n    };\n    document.getElementById("btn-loop").onclick = () => {\n      const fruits = ['apple','banana','cherry'];\n      for (const f of fruits) log(f);\n    };\n    document.getElementById("btn-greet").onclick = () => {\n      function greet(name){ return 'Hello ' + name; }\n      log(greet('Alice'));\n    };\n  </script>\n</body></html>` },
  },
    { id: 'js-ds-oop-fn', title: 'Data Structures, OOP, Functions', learn: `
      <h3>📘 Learn and Code Examples</h3>

      <h3>1. Data Structures in JavaScript</h3>
      <p>Data structures allow us to <strong>store and organize data</strong> efficiently.</p>

      <h4>a) Arrays</h4>
      <ul>
        <li>Ordered collections of values.</li>
        <li>Indexed (start at 0).</li>
      </ul>
      <pre><code>let fruits = ["apple", "banana", "cherry"];
console.log(fruits[0]); // apple
fruits.push("orange"); // add at end
fruits.pop();          // remove last element

// Array methods:
// push(), pop(), shift(), unshift() (add/remove items)
// map(), filter(), reduce() (data processing)</code></pre>

      <h4>b) Objects</h4>
      <p>Key-value pairs.</p>
      <pre><code>let person = {
  name: "Alice",
  age: 25,
  isStudent: true
};
console.log(person.name); // Alice</code></pre>

      <h4>c) Sets (ES6)</h4>
      <p>Collections of <strong>unique</strong> values.</p>
      <pre><code>let numbers = new Set([1, 2, 2, 3]);
console.log(numbers); // Set {1, 2, 3}</code></pre>

      <h4>d) Maps (ES6)</h4>
      <p>Store <strong>key-value pairs</strong> where keys can be any type.</p>
      <pre><code>let capitals = new Map();
capitals.set("USA", "Washington");
capitals.set("France", "Paris");
console.log(capitals.get("USA")); // Washington</code></pre>

      <h3>2. Functions in JavaScript</h3>
      <p>Functions = reusable blocks of code.</p>

      <h4>a) Function Declaration</h4>
      <pre><code>function greet(name) {
  return "Hello " + name;
}</code></pre>

      <h4>b) Function Expression</h4>
      <pre><code>const greet = function(name) {
  return "Hi " + name;
};</code></pre>

      <h4>c) Arrow Functions (ES6)</h4>
      <pre><code>const greet = (name) =&gt; "Hello " + name;</code></pre>

      <h4>d) Default Parameters</h4>
      <pre><code>function add(a, b = 5) {
  return a + b;
}
console.log(add(10)); // 15</code></pre>

      <h4>e) Higher-Order Functions</h4>
      <p>Functions that take/return another function.</p>
      <pre><code>function multiplier(factor) {
  return function(number) {
    return number * factor;
  };
}
let double = multiplier(2);
console.log(double(5)); // 10</code></pre>

      <h3>3. OOP (Object-Oriented Programming) in JS</h3>
      <p>JavaScript uses <strong>prototypal inheritance</strong>, but ES6 introduced <strong>class</strong> syntax.</p>

      <h4>a) Defining a Class</h4>
      <pre><code>class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  greet() {
    console.log('Hi, I\u2019m ' + this.name);
  }
}
let john = new Person("John", 30);
john.greet();</code></pre>

      <h4>b) Inheritance</h4>
      <pre><code>class Student extends Person {
  constructor(name, age, course) {
    super(name, age);
    this.course = course;
  }
  study() {
    console.log(this.name + ' is studying ' + this.course);
  }
}

let tom = new Student("Tom", 22, "Math");
tom.greet();  // from Person
tom.study();  // from Student</code></pre>

      <h4>c) Encapsulation with getter / setter</h4>
      <pre><code>class User {
  constructor(username, password) {
    this._password = password;
    this.username = username;
  }
  get password() {
    return "*****"; // hide password
  }
  set password(newPassword) {
    this._password = newPassword;
  }
}
let user = new User("alice", "1234");
console.log(user.password);   // *****
user.password = "abcd";</code></pre>

      <h4>d) Polymorphism</h4>
      <p>Methods in subclasses <strong>override</strong> parent methods.</p>
      <pre><code>class Animal {
  speak() {
    console.log("Animal speaks");
  }
}

class Dog extends Animal {
  speak() {
    console.log("Dog barks");
  }
}
let d = new Dog();
d.speak(); // Dog barks</code></pre>

      <h3>✅ Summary</h3>
      <ul>
        <li><strong>Data Structures</strong>: Arrays, Objects, Sets, Maps.</li>
        <li><strong>Functions</strong>: declaration, expression, arrow functions, default values, higher-order functions.</li>
        <li><strong>OOP</strong>: Classes, inheritance, encapsulation, polymorphism.</li>
      </ul>
    `, quizzes: [
      { q: 'Which method adds an element to the end of an array?', options: ['push()','pop()','shift()','unshift()'], answer: 0 },
      { q: 'What type of keys does a Map support in JavaScript?', options: ['Only strings','Only numbers','Any data type (objects, numbers, strings)','Only booleans'], answer: 2 },
      { q: 'What is the main difference between a Set and an Array?', options: ['Sets allow duplicates, Arrays don’t','Arrays allow duplicates, Sets don’t','Both disallow duplicates','Both require keys'], answer: 1 },
      { q: 'Which is the correct arrow function syntax to return "Hello"?', options: ['let hello = () => "Hello";','let hello = [] => "Hello";','let hello = <> "Hello";','let hello = {} => "Hello";'], answer: 0 },
      { q: 'If add(2) is called with: function add(a, b = 5) { return a + b; } What is the result?', options: ['5','7','NaN','Undefined'], answer: 1 },
      { q: 'Which keyword is used for inheritance in classes?', options: ['extends','prototype','superclass','inherits'], answer: 0 },
      { q: 'Which keyword calls the parent class constructor inside a subclass?', options: ['this()','parent()','super()','base()'], answer: 2 },
      { q: 'What output will this code produce? class Animal { speak() { console.log("Animal speaks"); } } class Dog extends Animal { speak() { console.log("Dog barks"); } } let d = new Dog(); d.speak();', options: ['Animal speaks','Dog barks','Error','Undefined'], answer: 1 },
      { q: 'What is the purpose of a getter method in OOP?', options: ['To set private attributes','To compute or safely return attribute values','To destroy object values','To call parent functions'], answer: 1 },
      { q: 'Which of these is an example of a higher-order function?', options: ['A function that adds two numbers','A function that returns another function','A function that only prints value','A function with no return value'], answer: 1 }
    ], tryit: { prompt: 'Create an array of 3 names and log them.', starter: '<!doctype html>\n<html><head></head><body><script>// JS here</script></body></html>' }},
    { id: 'js-edit-dom', title: 'Edit HTML/CSS using JS', learn: `
      <h3>📘 Learn and Code Examples</h3>

      <h3>1. The DOM (Document Object Model)</h3>
      <p>The browser represents the webpage as a <strong>tree</strong> of objects called the <strong>DOM</strong>.
      With JavaScript, you can <strong>select elements</strong> and <strong>modify HTML content</strong> or <strong>CSS styles</strong> dynamically.</p>

      <h3>2. Selecting Elements in the DOM</h3>
      <p>JavaScript provides different ways to select HTML elements:</p>
      <pre><code>// By ID
let heading = document.getElementById("main-title");

// By class
let items = document.getElementsByClassName("list-item");

// By tag
let paragraphs = document.getElementsByTagName("p");

// Query selector (first match)
let firstDiv = document.querySelector("div");

// Query selector all (NodeList)
let allDivs = document.querySelectorAll("div");</code></pre>

      <h3>3. Editing HTML Content</h3>
      <h4>a) innerHTML</h4>
      <p>Changes the <strong>HTML content</strong> inside an element.</p>
      <pre><code>&lt;h1 id="title"&gt;Hello&lt;/h1&gt;
&lt;script&gt;
  document.getElementById("title").innerHTML = "Hello &lt;em&gt;World!&lt;/em&gt;";
&lt;/script&gt;</code></pre>

      <h4>b) textContent</h4>
      <p>Changes only the <strong>text</strong> (ignores HTML tags).</p>
      <pre><code>&lt;p id="demo"&gt;Original&lt;/p&gt;
&lt;script&gt;
  document.getElementById("demo").textContent = "New Text Only";
&lt;/script&gt;</code></pre>

      <h3>4. Editing Attributes</h3>
      <pre><code>&lt;img id="logo" src="logo1.png" alt="Old Logo"&gt;
&lt;script&gt;
  document.getElementById("logo").setAttribute("src", "logo2.png");
  document.getElementById("logo").alt = "New Logo"; // direct property method
&lt;/script&gt;</code></pre>

      <h3>5. Editing CSS Styles</h3>
      <p>You can modify <strong>inline styles</strong> via <code>.style.propertyName</code>.</p>
      <pre><code>&lt;p id="para"&gt;This is a paragraph.&lt;/p&gt;
&lt;script&gt;
  let p = document.getElementById("para");
  p.style.color = "red";
  p.style.fontSize = "20px";
  p.style.backgroundColor = "yellow";
&lt;/script&gt;</code></pre>

      <h3>6. Adding / Removing Classes</h3>
      <pre><code>&lt;p id="myText" class="highlight"&gt;Stylish Text&lt;/p&gt;
&lt;script&gt;
  let el = document.getElementById("myText");
  // Add a class
  el.classList.add("big");
  // Remove a class
  el.classList.remove("highlight");
  // Toggle a class
  el.classList.toggle("underline");
&lt;/script&gt;</code></pre>
      <p><strong>CSS for reference:</strong></p>
      <pre><code>.highlight { color: green; }
.big { font-size: 30px; }
.underline { text-decoration: underline; }</code></pre>

      <h3>7. Adding / Removing HTML Elements</h3>
      <pre><code>&lt;ul id="list"&gt;
  &lt;li&gt;Item 1&lt;/li&gt;
&lt;/ul&gt;

&lt;script&gt;
  let list = document.getElementById("list");
  // Create new element
  let newItem = document.createElement("li");
  newItem.textContent = "Item 2";
  list.appendChild(newItem); // adds to end

  // Remove element
  list.removeChild(list.firstElementChild);
&lt;/script&gt;</code></pre>

      <h3>8. Event-based Editing (Dynamic changes)</h3>
      <pre><code>&lt;button onclick="changeStyle()"&gt;Click Me&lt;/button&gt;
&lt;p id="text"&gt;Watch my style change!&lt;/p&gt;

&lt;script&gt;
function changeStyle() {
  let t = document.getElementById("text");
  t.innerHTML = "Text Changed!";
  t.style.color = "blue";
  t.style.fontWeight = "bold";
}
&lt;/script&gt;</code></pre>
      <p>➡ Clicking the button updates both <strong>HTML</strong> and <strong>CSS</strong>.</p>

      <h3>✅ Summary</h3>
      <ul>
        <li><strong>HTML editing</strong>: <code>innerHTML</code>, <code>textContent</code>, <code>setAttribute</code>, property assignment.</li>
        <li><strong>CSS editing</strong>: <code>.style</code>, <code>.classList.add/remove/toggle</code>.</li>
        <li><strong>Structural editing</strong>: <code>createElement</code>, <code>appendChild</code>, <code>removeChild</code>.</li>
        <li><strong>Events</strong> trigger DOM edits dynamically.</li>
      </ul>
    `, quizzes: [
      { q: 'Which method sets the HTML content of an element?', options: ['innerText','innerHTML','textContent','setAttribute'], answer: 1 },
      { q: 'What is the difference between innerHTML and textContent?', options: ['Both act the same','textContent includes HTML while innerHTML includes only plain text','innerHTML interprets HTML tags, textContent shows raw text','innerHTML is faster than textContent'], answer: 2 },
      { q: 'Which method changes an element\'s attribute value?', options: ['getAttribute()','setAttribute()','updateAttribute()','modify()'], answer: 1 },
      { q: 'How do you change an element\'s CSS color in JavaScript?', options: ['element.css.color="red";','element.style.color="red";','element.style("color:red");','element.css("red");'], answer: 1 },
      { q: 'Which of the following will add a class to an element?', options: ['classAdd("name")','element.style.add("name")','element.classList.add("name")','element.addClass("name")'], answer: 2 },
      { q: 'What will this code do? let p = document.getElementById("para"); p.classList.toggle("highlight");', options: ['Always adds highlight','Always removes highlight','Adds if it exists, removes if it doesn\'t','Throws error'], answer: 2 },
      { q: 'Which is the correct way to dynamically create a new element in JavaScript?', options: ['document.append("p")','document.createElement("p")','document.addElement("p")','document.buildElement("p")'], answer: 1 },
      { q: 'Which function will remove the first child of a list? let list = document.getElementById("myList");', options: ['list.deleteFirst();','list.remove(list.firstChild);','list.removeChild(list.firstElementChild);','list.clear();'], answer: 2 },
      { q: 'If you want to update HTML content on button click, which attribute is useful?', options: ['id','onclick','class','src'], answer: 1 },
      { q: 'What is the correct way to change an element\'s content safely without executing malicious code?', options: ['innerHTML','textContent','executeJS','addScript'], answer: 1 }
    ], tryit: { prompt: 'Change the text of an <h1> to "Don Bosco" with JS.', starter: '<!doctype html>\n<html><head></head><body><h1>Old</h1><script>// JS here</script></body></html>' }},
    { id: 'js-animations', title: 'Animations in JavaScript', learn: `
      <h3>📘 Learn and Code Examples</h3>

      <h3>1. Introduction</h3>
      <p>JavaScript animations allow you to <strong>move</strong>, <strong>transform</strong>, or <strong>style</strong> elements over time. They can be created using:</p>
      <ul>
        <li>JavaScript DOM style manipulation with <code>setInterval()</code> or <code>setTimeout()</code></li>
        <li>The modern <code>requestAnimationFrame()</code> API (more efficient)</li>
        <li>CSS animations triggered or controlled by JS</li>
      </ul>

      <h3>2. Changing CSS Styles Dynamically over Time</h3>
      <p><strong>Example with <code>setInterval()</code>:</strong></p>
      <pre><code>&lt;div id="box" style="width:50px;height:50px;background:red;position:absolute;"&gt;&lt;/div&gt;

&lt;script&gt;
let box = document.getElementById("box");
let position = 0;

let interval = setInterval(() => {
  if (position &gt;= 300) {
    clearInterval(interval); // stop the animation
  } else {
    position++;
    box.style.left = position + "px"; // move right
  }
}, 5);
&lt;/script&gt;</code></pre>
      <p>➡ A red box moves smoothly to the right until it reaches 300 pixels.</p>

      <h3>3. Using <code>requestAnimationFrame()</code> (Better Performance)</h3>
      <p>Synchronizes with screen refresh (smoother animation, saves battery).</p>
      <pre><code>&lt;div id="circle" style="width:50px;height:50px;border-radius:50%;background:blue;position:absolute;"&gt;&lt;/div&gt;

&lt;script&gt;
let circle = document.getElementById("circle");
let pos = 0;

function move() {
  if (pos &lt; 300) {
    pos++;
    circle.style.left = pos + "px";
    requestAnimationFrame(move); // repeat until done
  }
}
requestAnimationFrame(move);
&lt;/script&gt;</code></pre>

      <h3>4. Animating Multiple Properties</h3>
      <pre><code>&lt;div id="box2" style="width:50px;height:50px;background:green;position:absolute;top:100px;"&gt;&lt;/div&gt;

&lt;script&gt;
let box2 = document.getElementById("box2");
let size = 50;

function grow() {
  if (size &lt; 200) {
    size++;
    box2.style.width = size + "px";
    box2.style.height = size + "px";
    box2.style.backgroundColor = size % 2 === 0 ? "green" : "orange";
    requestAnimationFrame(grow);
  }
}
grow();
&lt;/script&gt;</code></pre>
      <p>➡ Changes <strong>width</strong>, <strong>height</strong>, and <strong>color</strong> dynamically.</p>

      <h3>5. Using CSS Transitions with JavaScript</h3>
      <p>JS can trigger <strong>CSS transitions</strong>.</p>
      <pre><code>&lt;style&gt;
#ball {
  width: 50px; height: 50px; background: purple;
  position: absolute; top: 50px;
  transition: all 2s ease; /* CSS handles animation */
}
&lt;/style&gt;

&lt;div id="ball"&gt;&lt;/div&gt;

&lt;script&gt;
document.getElementById("ball").onclick = function() {
  this.style.left = "300px";
  this.style.background = "pink";
};
&lt;/script&gt;</code></pre>
      <p>➡ On click, the ball moves right and changes color smoothly due to CSS transitions.</p>

      <h3>6. Using CSS Keyframes Triggered by JS</h3>
      <p>JS can <strong>add and remove classes</strong> that trigger a CSS animation.</p>
      <pre><code>&lt;style&gt;
@keyframes bounce {
  0% { top: 0; }
  50% { top: 200px; }
  100% { top: 0; }
}
.bouncing {
  position: absolute;
  width: 50px; height: 50px;
  background: gold;
  animation: bounce 1s infinite;
}
&lt;/style&gt;

&lt;div id="ball"&gt;&lt;/div&gt;

&lt;script&gt;
document.getElementById("ball").onclick = function() {
  this.classList.toggle("bouncing");
};
&lt;/script&gt;</code></pre>
      <p>➡ Clicking toggles the <strong>bouncing</strong> animation using keyframes.</p>

      <h3>7. Best Practices for JS Animations</h3>
      <ul>
        <li>✅ Prefer <code>requestAnimationFrame()</code> over <code>setInterval()</code>.</li>
        <li>✅ Use CSS transitions/animations for simple effects.</li>
        <li>✅ Use JS when you need dynamic control (user input, physics, chaining).</li>
        <li>✅ Avoid animating expensive properties (like <code>width</code>, <code>height</code>) too often — prefer <code>transform: translate()</code> for smoother GPU-accelerated animations.</li>
      </ul>
    `, quizzes: [
      { q: 'Which method is better for smooth animations in JavaScript?', options: ['setInterval()','requestAnimationFrame()','setTimeout()','window.animate()'], answer: 1 },
      { q: 'Which property of DOM elements is modified to move or resize an element?', options: ['.src','.href','.style','.innerHTML'], answer: 2 },
      { q: 'Which statement is true about requestAnimationFrame()? ', options: ['It runs at a fixed interval independent of screen refresh.','It syncs with screen refresh and is more efficient.','It cannot loop animations.','It is deprecated.'], answer: 1 },
      { q: 'What does element.classList.toggle("animate") do?', options: ['Always adds animate','Always removes animate','Adds class if missing, removes it if present','Creates a new element'], answer: 2 },
      { q: 'Which CSS rule animates an element smoothly when its style changes?', options: ['transition','keyframes','animate','hover'], answer: 0 },
      { q: 'How do you stop a setInterval() animation?', options: ['interval.stop();','clearInterval(intervalId);','cancelFrame(intervalId);','stopAnimation();'], answer: 1 },
      { q: 'What is a drawback of using setInterval() for animations?', options: ['It runs only once.','Timers may drift and not sync with screen refresh → choppy animations.','It cannot be stopped.','It cannot change CSS.'], answer: 1 },
      { q: 'Which CSS property is best for smooth animations?', options: ['width and height','left and top','transform: translate()','background-image'], answer: 2 },
      { q: 'What does setting box.style.transition = "all 2s" then box.style.left = "300px" do?', options: ['Moves instantly to 300px.','Moves smoothly over 2 seconds.','Throws an error.','Creates a new box.'], answer: 1 },
      { q: 'What do CSS keyframes provide compared to transitions?', options: ['Runs only on hover','Define multiple stages of animation (start, mid, end)','Cannot loop animations','Works only in JavaScript'], answer: 1 }
    ], tryit: { prompt: 'Move a box across the screen using JS.', starter: '<!doctype html>\n<html><head><style>.box{width:50px;height:50px;background:#0bf;position:relative}</style></head><body><div class="box" id="box"></div><script>// JS here</script></body></html>' }},
    { id: 'js-backend-supabase', title: 'Add Backend (Supabase)', learn: `
      <h3>📘 Learn and Code Examples</h3>

      <h3>1. What is Supabase?</h3>
      <p>Supabase is an open-source backend-as-a-service (BaaS) that provides:</p>
      <ul>
        <li>A <strong>PostgreSQL database</strong> (with real-time updates)</li>
        <li><strong>Authentication</strong> (users can sign up &amp; log in securely)</li>
        <li><strong>APIs</strong> auto-generated for the database</li>
        <li><strong>File storage</strong> (for images, files, etc.)</li>
        <li><strong>Edge functions</strong> (serverless functions)</li>
      </ul>
      <p>Supabase is often called "the open-source Firebase alternative."</p>

      <h3>2. Getting Started with Supabase</h3>
      <ol>
        <li><strong>Sign Up</strong>: Go to <a href="https://supabase.com" target="_blank" rel="noopener noreferrer">https://supabase.com</a> → Sign up free.</li>
        <li><strong>Create a Project</strong>: Create a new project and Supabase will spin up a Postgres database for you.</li>
        <li><strong>Copy Project API Keys</strong>: In Dashboard → Settings → API, get the <em>URL</em> and <em>anon public API key</em>.</li>
      </ol>

      <h3>3. Installing Supabase Client in Your Project</h3>
      <p><strong>With NPM/Node.js:</strong></p>
      <pre><code>npm install @supabase/supabase-js</code></pre>
      <p><strong>Or include via CDN (script tag) in HTML:</strong></p>
      <pre><code>&lt;script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"&gt;&lt;/script&gt;</code></pre>

      <h3>4. Initialize Supabase Connection</h3>
      <pre><code>// Create a client
const { createClient } = supabase;

// Replace with your project values
const SUPABASE_URL = "https://xyzcompany.supabase.co";
const SUPABASE_KEY = "public-anon-key";

const supabaseClient = createClient(SUPABASE_URL, SUPABASE_KEY);</code></pre>

      <h3>5. Working with Database</h3>
      <h4>a) Insert Data in Table</h4>
      <p>Suppose we have a table <code>profiles(id, name, age)</code>.</p>
      <pre><code>async function addProfile() {
  let { data, error } = await supabaseClient
    .from("profiles")
    .insert([{ name: "Alice", age: 25 }]);

  console.log(data, error);
}
addProfile();</code></pre>

      <h4>b) Fetch Data from Table</h4>
      <pre><code>async function getProfiles() {
  let { data, error } = await supabaseClient
    .from("profiles")
    .select("*"); // get all rows

  console.log(data, error);
}
getProfiles();</code></pre>

      <h4>c) Update Data</h4>
      <pre><code>async function updateProfile() {
  let { data, error } = await supabaseClient
    .from("profiles")
    .update({ age: 30 })
    .eq("name", "Alice");

  console.log(data, error);
}
updateProfile();</code></pre>

      <h4>d) Delete Data</h4>
      <pre><code>async function deleteProfile() {
  let { data, error } = await supabaseClient
    .from("profiles")
    .delete()
    .eq("name", "Alice");

  console.log(data, error);
}
deleteProfile();</code></pre>

      <h3>6. Authentication (Sign Up / Sign In)</h3>
      <h4>Sign Up New User</h4>
      <pre><code>async function signUp() {
  let { data, error } = await supabaseClient.auth.signUp({
    email: "test@example.com",
    password: "mypassword123"
  });
  console.log(data, error);
}
signUp();</code></pre>
      <h4>Sign In Existing User</h4>
      <pre><code>async function signIn() {
  let { data, error } = await supabaseClient.auth.signInWithPassword({
    email: "test@example.com",
    password: "mypassword123"
  });
  console.log(data, error);
}
signIn();</code></pre>
      <h4>Sign Out User</h4>
      <pre><code>async function signOut() {
  let { error } = await supabaseClient.auth.signOut();
  console.log("Signed out", error);
}
signOut();</code></pre>

      <h3>7. Real-Time Subscriptions</h3>
      <p>Listen for real-time changes in a table.</p>
      <pre><code>supabaseClient
  .channel("realtime:profiles")
  .on("postgres_changes", { event: "*", schema: "public", table: "profiles" }, 
    (payload) => {
      console.log("Change received!", payload);
    }
  )
  .subscribe();</code></pre>

      <h3>8. File Storage</h3>
      <p>Upload files (e.g., profile pics):</p>
      <pre><code>async function uploadFile() {
  const file = document.querySelector('input[type="file"]').files[0];

  let { data, error } = await supabaseClient
    .storage
    .from("avatars") // create a bucket named 'avatars'
    .upload("user1.png", file);

  console.log(data, error);
}</code></pre>

      <h3>9. Edge Functions</h3>
      <p>Edge functions are <strong>serverless functions</strong> deployed globally on the edge (similar to AWS Lambda / Cloudflare Workers).</p>
      <p>Useful for:</p>
      <ul>
        <li>Custom APIs</li>
        <li>Secure ops (like payment integration or sending emails)</li>
        <li>Data transformation before returning to frontend</li>
      </ul>
      <p><strong>Example for function code:</strong></p>
      <pre><code>// hello-world function (Deno)
import { serve } from "https://deno.land/std/http/server.ts";

serve(async (_req) => {
  return new Response(
    JSON.stringify({ message: "Hello from Edge Function!" }),
    { headers: { "Content-Type": "application/json" } }
  );
});</code></pre>
      <p><strong>Call the Function from JS Client</strong></p>
      <pre><code>const { data, error } = await supabaseClient.functions.invoke("hello-world", {
  body: { name: "Alice" }
});
console.log(data); // { message: "Hello from Edge Function!" }</code></pre>

      <h3>✅ Summary</h3>
      <ul>
        <li>Supabase provides an <strong>instant backend</strong> → DB, Auth, Storage, Realtime.</li>
        <li>Use the <code>supabase-js</code> client to insert, update, delete, and fetch data.</li>
        <li>Authentication is easy → <code>signUp</code>, <code>signIn</code>, <code>signOut</code>.</li>
        <li>Edge Functions → Deploy <strong>serverless functions</strong> for custom logic.</li>
        <li>Can also handle <strong>Realtime</strong> events and <strong>file uploads</strong>.</li>
      </ul>
    `, quizzes: [
      { q: 'Supabase is mainly used for:', options: ['Styling web pages','Hosting images only','Providing backend services like DB, Auth, APIs','Running only frontend frameworks'], answer: 2 },
      { q: 'What database does Supabase use under the hood?', options: ['MongoDB','MySQL','PostgreSQL','Firebase'], answer: 2 },
      { q: 'Which JavaScript library is required to connect with Supabase?', options: ['supabase-js','react-supabase','firebase','axios'], answer: 0 },
      { q: 'What method is used to fetch all rows from a Supabase table?', options: ['.get("*")','.choose("*")','.select("*")','.fetch("*")'], answer: 2 },
      { q: 'Which code inserts new data into table "profiles"?', options: ['.from("profiles").set()','.insert([{ name:"Alice", age:25 }])','.add([{ name:"Alice" }])','.save("profiles")'], answer: 1 },
      { q: 'Which auth method is correct for signing up users?', options: ['.auth.createUser()','.auth.signUp()','.auth.login()','.auth.addUser()'], answer: 1 },
      { q: 'In Supabase, signInWithPassword() is used for:', options: ['Signing in with email and password','Logging in with Google only','Resetting password','Signing up new users'], answer: 0 },
      { q: 'What method removes a row from a table in Supabase?', options: ['.remove()','.delete()','.destroy()','.dropRow()'], answer: 1 },
      { q: 'Supabase real-time feature lets you:', options: ['Stream YouTube videos','Listen to social media notifications','Subscribe to database table changes events','Automatically refresh CSS'], answer: 2 },
      { q: 'Which Supabase service would you use to store profile pictures?', options: ['Database rows','Authentication service','Storage bucket','Realtime API'], answer: 2 }
    ], tryit: { prompt: 'Sketch code to insert a record with Supabase JS client (pseudo, no keys).', starter: '<!doctype html>\n<html><head></head><body><script>// Pseudo-code here</script></body></html>' }}
  ]
};

function renderCourseView(mountEl) {
  const tabs = ['HTML','CSS','JS'];
  const hashLesson = new URLSearchParams(location.search).get('lesson') || '';
  let activeTab = localStorage.getItem('courseTab') || 'HTML';
  if (!tabs.includes(activeTab)) activeTab = 'HTML';

  function renderLessonList() {
    const list = COURSE[activeTab];
    return `
      <ul class="clean">
        ${list.map((l, i) => `<li><a href="#lesson/${l.id}" class="lesson-link">${i+1}. ${l.title}</a></li>`).join('')}
      </ul>
    `;
  }

  function renderLessonSlides(lesson) {
    // 3 slides: Learn, Quiz, Try It
    return `
      <div class="row" style="justify-content: space-between;">
        <h2 style="margin:0">${lesson.title}</h2>
        <div class="tabbar" role="tablist">
          <button class="tab-btn active" data-tab="learn">${I18N.t('slidesLearn')}</button>
          <button class="tab-btn" data-tab="quiz">${I18N.t('slidesQuiz')}</button>
          <button class="tab-btn" data-tab="try">${I18N.t('slidesTry')}</button>
        </div>
      </div>
      <div class="slides" data-active="learn">
        <div class="slide" data-slide="learn">
          <section class="card">
            <div class="prose">${lesson.learn}</div>
          </section>
        </div>
        <div class="slide" data-slide="quiz" style="display:none">
          <section class="card">
            ${lesson.quizzes ? `
              <div class="prose">
                <h3>${I18N.t('slidesQuiz')}</h3>
              </div>
              <div class="checks" id="quiz-list">
                ${lesson.quizzes.map((qq, qi) => `
                  <div class="card" style="margin:8px 0; padding:10px;">
                    <p style="margin:0 0 6px;"><strong>Q${qi+1}.</strong> ${escapeHtml(qq.q)}</p>
                    <div class="grid cols-2">
                      ${qq.options.map((opt, oi) => `
                        <label style="display:flex;gap:8px;align-items:center;">
                          <input type="radio" name="quiz-${qi}" value="${oi}" />
                          <span>${escapeHtml(opt)}</span>
                        </label>
                      `).join('')}
                    </div>
                  </div>
                `).join('')}
              </div>
              <div class="row" style="margin-top:12px;">
                <button class="btn" id="submit-quiz">${I18N.t('quizSubmit')}</button>
                <span id="quiz-result" class="badge" aria-live="polite"></span>
              </div>
            ` : `
              <p><strong>${I18N.t('slidesQuiz')}:</strong> ${lesson.quiz.q}</p>
              <div class="grid cols-2" style="margin-top:10px;">
                ${lesson.quiz.options.map((opt, idx) => `
                  <label class="card" style="display:flex;gap:8px;align-items:center;">
                    <input type="radio" name="quiz" value="${idx}" />
                    <span>${escapeHtml(opt)}</span>
                  </label>
                `).join('')}
              </div>
              <div class="row" style="margin-top:12px;">
                <button class="btn" id="submit-quiz">${I18N.t('quizSubmit')}</button>
                <span id="quiz-result" class="badge" aria-live="polite"></span>
              </div>
            `}
          </section>
        </div>
        <div class="slide" data-slide="try" style="display:none">
          <section class="card">
            <p><strong>${I18N.t('slidesTry')}:</strong> ${escapeHtml(lesson.tryit.prompt)}</p>
            <div class="grid cols-2" style="margin-top:10px;">
              <textarea class="code" id="try-editor">${lesson.tryit.starter}</textarea>
              <iframe class="preview" id="try-preview"></iframe>
            </div>
            <div class="row" style="margin-top:10px;">
              <button class="btn" id="try-run">${I18N.t('btnRun')}</button>
              <button class="btn secondary" id="try-reset">${I18N.t('btnReset')}</button>
            </div>
          </section>
        </div>
      </div>
    `;
  }

  function attachSlideEvents(root, lesson) {
    const tabs = root.querySelectorAll('.tab-btn');
    tabs.forEach(btn => btn.addEventListener('click', () => {
      tabs.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      root.querySelectorAll('.slide').forEach(s => s.style.display = 'none');
      const t = btn.dataset.tab;
      root.querySelector(`.slide[data-slide="${t}"]`).style.display = '';
    }));

    const quizBtn = root.querySelector('#submit-quiz');
    if (quizBtn) {
      quizBtn.addEventListener('click', () => {
        const res = root.querySelector('#quiz-result');
        // Multi-question quizzes
        if (lesson.quizzes && Array.isArray(lesson.quizzes)) {
          let total = lesson.quizzes.length;
          let ok = 0;
          lesson.quizzes.forEach((q, i) => {
            const chosen = root.querySelector(`input[name="quiz-${i}"]:checked`);
            if (chosen && Number(chosen.value) === Number(q.answer)) ok++;
          });
          if (ok === total) { res.textContent = `${ok}/${total} ${I18N.t('quizCorrect')}`; res.className = 'badge'; }
          else if (ok === 0) { res.textContent = `${ok}/${total} ${I18N.t('quizTryAgain')}`; res.className = 'badge warn'; }
          else { res.textContent = `${ok}/${total} ${I18N.t('slidesQuiz')}`; res.className = 'badge'; }
          return;
        }
        // Single-question fallback
        const val = root.querySelector('input[name="quiz"]:checked');
        if (!val) { res.textContent = I18N.t('quizChoose'); res.className = 'badge warn'; return; }
        const correct = Number(val.value) === Number(lesson.quiz.answer);
        res.textContent = correct ? I18N.t('quizCorrect') : I18N.t('quizTryAgain');
        res.className = correct ? 'badge' : 'badge warn';
      });
    }

    const runBtn = root.querySelector('#try-run');
    const resetBtn = root.querySelector('#try-reset');
    const editor = root.querySelector('#try-editor');
    const preview = root.querySelector('#try-preview');
    if (runBtn && editor && preview) {
      const run = () => preview.srcdoc = editor.value;
      runBtn.addEventListener('click', run);
      run();
    }
    if (resetBtn && editor) {
      resetBtn.addEventListener('click', () => editor.value = lesson.tryit.starter);
    }
  }

  function render() {
    mountEl.innerHTML = `
      <section class="card">
        <div class="row" style="justify-content:space-between; align-items:center;">
          <div class="row">
            <h1 style="margin:0">${I18N.t('courseTitle')}</h1>
            <span class="badge">${tabs.join(' • ')}</span>
          </div>
          <div class="tabbar">
            ${tabs.map(t => `<button class="${t===activeTab?'active':''}" data-tab="${t}">${t}</button>`).join('')}
          </div>
        </div>
      </section>
      <section class="card" style="margin-top:14px;">
        <h3>${activeTab} ${I18N.t('lessonsTitle')}</h3>
        <div class="table">
          ${COURSE[activeTab].map((l,i)=>`
            <a class="table-row" href="#lesson/${l.id}">
              <span class="cell index">${i+1}</span>
              <span class="cell title">${l.title}</span>
              <span class="cell action">›</span>
            </a>
          `).join('')}
        </div>
      </section>
    `;

    // Tab buttons
    mountEl.querySelectorAll('.tabbar button').forEach(btn => btn.addEventListener('click', () => {
      activeTab = btn.dataset.tab;
      localStorage.setItem('courseTab', activeTab);
      render();
    }));
  }

  function findLessonById(id) {
    for (const group of Object.values(COURSE)) {
      const found = group.find(l => l.id === id);
      if (found) return found;
    }
    return null;
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;');
  }

  render();
}

// Global helper to wire slide interactions (tabs, quiz, try-it)
function wireLessonSlides(root, lesson) {
  const tabs = root.querySelectorAll('.tab-btn');
  tabs.forEach(btn => btn.addEventListener('click', () => {
    tabs.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    root.querySelectorAll('.slide').forEach(s => s.style.display = 'none');
    const t = btn.dataset.tab;
    const target = root.querySelector(`.slide[data-slide="${t}"]`);
    if (target) target.style.display = '';
  }));

  const quizBtn = root.querySelector('#submit-quiz');
  if (quizBtn) {
    quizBtn.addEventListener('click', () => {
      const res = root.querySelector('#quiz-result');
      if (lesson.quizzes && Array.isArray(lesson.quizzes)) {
        let total = lesson.quizzes.length;
        let ok = 0;
        lesson.quizzes.forEach((q, i) => {
          const chosen = root.querySelector(`input[name="quiz-${i}"]:checked`);
          if (chosen && Number(chosen.value) === Number(q.answer)) ok++;
        });
        if (ok === total) { res.textContent = `${ok}/${total} ${I18N.t('quizCorrect')}`; res.className = 'badge'; }
        else if (ok === 0) { res.textContent = `${ok}/${total} ${I18N.t('quizTryAgain')}`; res.className = 'badge warn'; }
        else { res.textContent = `${ok}/${total} ${I18N.t('slidesQuiz')}`; res.className = 'badge'; }
        return;
      }
      const val = root.querySelector('input[name="quiz"]:checked');
      if (!val) { res.textContent = I18N.t('quizChoose'); res.className = 'badge warn'; return; }
      const correct = Number(val.value) === Number(lesson.quiz.answer);
      res.textContent = correct ? I18N.t('quizCorrect') : I18N.t('quizTryAgain');
      res.className = correct ? 'badge' : 'badge warn';
    });
  }

  const runBtn = root.querySelector('#try-run');
  const resetBtn = root.querySelector('#try-reset');
  const editor = root.querySelector('#try-editor');
  const preview = root.querySelector('#try-preview');
  if (runBtn && editor && preview) {
    const run = () => preview.srcdoc = editor.value;
    runBtn.addEventListener('click', run);
    run();
  }
  if (resetBtn && editor) {
    resetBtn.addEventListener('click', () => editor.value = lesson.tryit.starter);
  }
}

// Detail route renderer used by app router: #lesson/<id>
function renderLessonDetail(mountEl, id) {
  const lesson = (function() {
    for (const group of Object.values(COURSE)) {
      const found = group.find(l => l.id === id);
      if (found) return found;
    }
    return null;
  })();
  if (!lesson) {
    mountEl.innerHTML = `<section class="card alert warn">Lesson not found.</section>`;
    return;
  }
  mountEl.innerHTML = `
    <nav class="row" style="margin-bottom:10px;"><a class="btn ghost" href="#course">← ${I18N.t('courseTitle')}</a></nav>
    <section class="card" id="lesson-detail-area">
      ${(() => {
        // Reuse slide renderer
        const tmp = document.createElement('div');
        tmp.innerHTML = '';
        return `
          <div class="row" style="justify-content: space-between;">
            <h2 style="margin:0">${lesson.title}</h2>
            <div class="tabbar" role="tablist">
              <button class="tab-btn active" data-tab="learn">${I18N.t('slidesLearn')}</button>
              <button class="tab-btn" data-tab="quiz">${I18N.t('slidesQuiz')}</button>
              <button class="tab-btn" data-tab="try">${I18N.t('slidesTry')}</button>
            </div>
          </div>
          <div class="slides" data-active="learn">
            <div class="slide" data-slide="learn">
              <section class="card">
                <div class="prose">${lesson.learn}</div>
              </section>
            </div>
            <div class="slide" data-slide="quiz" style="display:none">
              <section class="card">
                ${lesson.quizzes ? `
                  <div class="prose">
                    <h3>${I18N.t('slidesQuiz')}</h3>
                  </div>
                  <div class="checks" id="quiz-list">
                    ${lesson.quizzes.map((qq, qi) => `
                      <div class="card" style="margin:8px 0; padding:10px;">
                        <p style="margin:0 0 6px;"><strong>Q${qi+1}.</strong> ${qq.q.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}</p>
                        <div class="grid cols-2">
                          ${qq.options.map((opt, oi) => `
                            <label style="display:flex;gap:8px;align-items:center;">
                              <input type="radio" name="quiz-${qi}" value="${oi}" />
                              <span>${opt.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}</span>
                            </label>
                          `).join('')}
                        </div>
                      </div>
                    `).join('')}
                  </div>
                  <div class="row" style="margin-top:12px;">
                    <button class="btn" id="submit-quiz">${I18N.t('quizSubmit')}</button>
                    <span id="quiz-result" class="badge" aria-live="polite"></span>
                  </div>
                ` : `
                  <p><strong>${I18N.t('slidesQuiz')}:</strong> ${lesson.quiz.q}</p>
                  <div class="grid cols-2" style="margin-top:10px;">
                    ${lesson.quiz.options.map((opt, idx) => `
                      <label class="card" style="display:flex;gap:8px;align-items:center;">
                        <input type="radio" name="quiz" value="${idx}" />
                        <span>${opt.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}</span>
                      </label>
                    `).join('')}
                  </div>
                  <div class="row" style="margin-top:12px;">
                    <button class="btn" id="submit-quiz">${I18N.t('quizSubmit')}</button>
                    <span id="quiz-result" class="badge" aria-live="polite"></span>
                  </div>
                `}
              </section>
            </div>
            <div class="slide" data-slide="try" style="display:none">
              <section class="card">
                <p><strong>${I18N.t('slidesTry')}:</strong> ${lesson.tryit.prompt.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')}</p>
                <div class="grid cols-2" style="margin-top:10px;">
                  <textarea class="code" id="try-editor">${lesson.tryit.starter}</textarea>
                  <iframe class="preview" id="try-preview"></iframe>
                </div>
                <div class="row" style="margin-top:10px;">
                  <button class="btn" id="try-run">${I18N.t('btnRun')}</button>
                  <button class="btn secondary" id="try-reset">${I18N.t('btnReset')}</button>
                </div>
              </section>
            </div>
          </div>
        `;
      })()}
    </section>
  `;
  wireLessonSlides(mountEl, lesson);
}
