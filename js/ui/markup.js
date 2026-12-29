// Building blocks for the text of the pages: paragraphs, sliders, buttons, numbers and lab sections.
// Texts are given as (English, Indonesian). Everything returns HTML, except the four helpers at the top.

const $ = id => document.getElementById(id);
const reducedMotion = matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

const setText = (id, text) => {
  $(id).textContent = text;
};

// changes an element only when its content is new, and says whether it did
const setHtml = (element, html) => {
  if (element.lastHtml === html) {
    return false;
  }
  element.lastHtml = html;
  element.innerHTML = html;
  return true;
};

// a paragraph
const P = (english, indonesian, className = '') =>
  `<p${className ? ` class="${className}"` : ''}>${TM(english, indonesian)}</p>`;

// a slider with its name and its value. The lab writes the value into the element `${id}o`
const slider = (id, english, indonesian, min, max, step, start) =>
  `<label for="${id}">${TM(english, indonesian)}<output id="${id}o"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${start}"></label>`;

// a group of buttons of which one is chosen: options are [value, English, Indonesian]
const choices = (id, options, chosen) => {
  const button = ([value, english, indonesian]) =>
    `<button data-v="${value}" aria-pressed="${value === chosen}">${TM(english, indonesian ?? english)}</button>`;
  return `<div class="seg" id="${id}">${options.map(button).join('')}</div>`;
};

// a button that acts. Give `on` only when it switches something on and off
const actionButton = (id, english, indonesian, on) => {
  const pressed = on === undefined ? '' : ` aria-pressed="${!!on}"`;
  return `<button class="go${on ? ' on' : ''}" id="${id}"${pressed}>${T(english, indonesian)}</button>`;
};

// the numbers below an instrument: items are [id, English, Indonesian, colour]
const readouts = items => {
  const item = ([id, english, indonesian, color]) =>
    `<div${color ? ` style="color:var(--${color})"` : ''}><b id="${id}"></b>${TM(english, indonesian ?? english)}</div>`;
  return `<div class="read">${items.map(item).join('')}</div>`;
};

// a canvas with a description for screen readers
const canvasTag = (id, style, description, className = '') =>
  `<canvas id="${id}" class="${className}" role="img" aria-label="${translate(description)}" style="${style}"></canvas>`;

// One lab: heading and text on the left, the instrument on the right.
// The task (class "try") moves from the text to the top of the instrument it is about
const labSection = (id, title, text, instrument) => {
  const TASK = /<p class="try">.*?<\/p>/s;
  const task = text.match(TASK)?.[0] ?? '';
  return `<section class="band" id="${id}">
    <div class="in">
      <div class="lab">
        <div>
          <h2>${T(...title)}</h2>
          ${text.replace(TASK, '')}
        </div>
        <div class="plate">
          ${task}
          ${instrument}
        </div>
      </div>
    </div>
  </section>`;
};

// link from a home lesson to its detailed version
const detailLink = section =>
  `<p><a class="deep" href="#${section}">${T('This lesson in detail', 'Pelajaran ini secara rinci')}</a></p>`;

// where a page keeps its sources. js/sources.js fills the list
const sourceList = page =>
  `<section class="band" id="${page}-sources">
    <div class="in">
      <h2>${T('Sources for this page', 'Sumber halaman ini')}</h2>
      <ul class="src" data-p="${page}"></ul>
    </div>
  </section>`;
