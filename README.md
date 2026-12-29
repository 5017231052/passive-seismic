# Passive seismic

Interactive lessons on passive seismology, ambient noise tomography (ANT) and attenuation tomography (ANAT) for geothermal fields.

Live site: https://5017231052.github.io/passive-seismic/

Plain HTML, CSS and JavaScript, no build step. Spacing, frame width and colours are variables at the top of `css/site.css`.

Equations are LaTeX inside `EQ([...])`, drawn by [KaTeX](https://katex.org) from a CDN. Symbols typed in a sentence, such as `1/Qc` or `D cos θ / c`, are set the same way by `M()` in `js/lang.js`.

The Math page starts in `js/grow.js`: `GROW` holds the stages through which each equation grows (LaTeX, text, slider, live numbers) and the scene for them. `@+{...}` marks the new piece, `@1{...}` to `@6{...}` a coloured symbol. The finished equations are in `js/math.js`: one entry in `EQS` per equation, holding its variables, its derivation, its scene (`draw`) and its challenge (`goal`). `@k{...}` in the LaTeX marks the symbol of variable `k`; `draw` returns the point on the scene that its line should reach.

There is one laptop design (960 px and wider) and one phone design (narrower), both in the last section of `css/site.css`. In every lab the sliders stay docked at the bottom of the screen while their picture is in view. When a phone browser asks for the desktop site, the page shows the laptop design; the short script in each page's head does this for Safari.

Each language has its own page (`en/`, `id/`, …). The text lives in `js/*.js` as `T('English', 'Indonesian')`. Other languages are looked up by the English text in `js/i18n/<language>.js`, so a changed English sentence needs its key changed there too. A missing key shows English.
