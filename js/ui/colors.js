// Colours of the current page, read from the CSS variables so that the canvases follow light and dark mode.
// theme.ink is the colour of --ink, theme.w1 that of --w1, and so on.

const THEME_COLORS = [
  ...['bg', 'ink', 'soft', 'line', 'pan', 'hot', 'key'],
  ...['sun', 'sunink', 'isle', 'isleline', 'ant', 'anat'],
  ...['w1', 'w2', 'w3', 'w4', 'w5', 'w6'],
];
const theme = {};

// the browser works out a colour only for a real element
const colorProbe = document.body.appendChild(document.createElement('i'));
colorProbe.hidden = true;

const readTheme = () => {
  for (const name of THEME_COLORS) {
    colorProbe.style.color = `var(--${name})`;
    theme[name] = getComputedStyle(colorProbe).color;
  }
};

// 'rgb(1, 2, 3)' → [1, 2, 3]
const parseRgb = color => {
  const [red, green, blue] = color.match(/[\d.]+/g).map(Number);
  return [red, green, blue];
};

// share 0 gives the first colour, 1 the second
const mixColors = (from, to, share) => {
  const target = parseRgb(to);
  const part = clamp(share, 0, 1);
  const mixed = parseRgb(from).map((value, i) => Math.round(value + (target[i] - value) * part));
  return `rgb(${mixed})`;
};

const isDark = () => parseRgb(theme.bg)[0] < 128;

// red for slow, blue for fast. 1 is a full slow anomaly, −1 a full fast one
const velocityColor = anomaly => {
  const neutral = isDark() ? 'rgb(40,40,36)' : 'rgb(247,246,240)';
  const slow = isDark() ? 'rgb(255,96,72)' : 'rgb(204,32,24)';
  const fast = isDark() ? 'rgb(110,145,255)' : 'rgb(21,57,196)';
  return mixColors(neutral, anomaly > 0 ? slow : fast, Math.abs(anomaly));
};

// from pale (−1, clear rock) to strong magenta (1, absorbing rock)
const attenuationColor = anomaly => {
  const clear = isDark() ? 'rgb(34,30,30)' : 'rgb(252,240,246)';
  const absorbing = isDark() ? 'rgb(255,124,184)' : 'rgb(150,8,78)';
  return mixColors(clear, absorbing, (anomaly + 1) / 2);
};
