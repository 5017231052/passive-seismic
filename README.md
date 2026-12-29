# Passive seismic

Interactive lessons on passive seismology, ambient noise tomography (ANT) and attenuation tomography (ANAT) for geothermal fields.

Live site: https://5017231052.github.io/passive-seismic/

Plain HTML, CSS and JavaScript, with no framework and no build step for the code.

## Where to find what

```
index.html              opens the language of the reader
en/ id/ ar/ …           one page per language, written by tools/build-pages.py
tools/build-pages.py    the list of all files, and the pages of all languages

css/
  tokens.css            colours and sizes: start here to change the look
  base.css              type and equations
  layout.css            bands, labs, columns, lists
  controls.css          sliders, buttons, numbers
  frame.css             header, menu, section rail, footer
  posters.css           the coloured top of a page
  motion.css            animations
  pages/                what only one page needs
  languages.css         right to left
  devices.css           phone and laptop design

js/
  text/                 languages and formulas
  i18n/                 translations, looked up by the English text
  physics/              the models behind the labs, no drawing
  ui/                   tools for every page: markup, canvas, sliders, dragging, menu, …
  pages/                the content: one folder per page, one file per lab
    math/equations/     The Math: one file per equation
  sources.js            all references
```

## How a lab is built

A lab is one file in `js/pages/<page>/`. It adds its text to the page, then defines its instrument:

```js
{
  addToPage('ant', labSection('ant-plan', [title], text, instrument));

  function drawArrayPlan() {
    const [ctx, width, height] = openCanvas('n1');
    // …
  }

  onSlide(['n-z', 'n-v'], () => drawArrayPlan()); // while a slider moves
  onStart('ant', () => {}); // once, when the page is opened
  onDraw('ant', drawArrayPlan); // whenever everything is drawn again
}
```

The outer braces keep the names of a lab to itself.

A few names are short because they stand on nearly every line:

| name                      | meaning                                      |
| ------------------------- | -------------------------------------------- |
| `$('id')`                 | the element with this id                     |
| `T(English, Indonesian)`  | text for the page                            |
| `TM(English, Indonesian)` | the same, with its symbols drawn as formulas |
| `L(English, Indonesian)`  | plain text for canvases                      |
| `P(English, Indonesian)`  | a paragraph                                  |
| `M(html)`                 | draws the symbols in a sentence              |

Inside a drawing, `toX` and `toY` turn a value into a position on the canvas.

## Common changes

- **Look:** colours and sizes are variables in `css/tokens.css`.
- **Text:** change it in the lab. Other languages are looked up by the English text, so a changed English sentence needs its key changed in `js/i18n/` too. A missing key shows English.
- **Equation:** each file in `js/pages/math/equations/` holds the finished equation, its symbols with their sliders, the derivation, the challenge, the scene and the stages through which it grows. `@name{…}` in the LaTeX marks the symbol of a variable, `@+{…}` the new piece of a stage, `@1{…}` to `@6{…}` a coloured symbol.
- **New file:** add it to the list in `tools/build-pages.py`.

Run `python3 tools/build-pages.py` after any change to a script or a style. It renews the version in the links, so that browsers fetch the new files.

## Devices

There is one laptop design (960 px and wider) and one phone design (narrower), both in `css/devices.css`. In every lab the sliders stay docked at the bottom of the screen while their picture is in view. When a phone browser asks for the desktop site, the page shows the laptop design; the short script in each page's head does this for Safari.

The code is formatted with [Prettier](https://prettier.io) (`.prettierrc`).
