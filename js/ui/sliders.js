// Sliders. The lab follows the thumb smoothly, and the filled part shakes like a plucked string.
// All of them are found by their id, for example 'hg-v'.

const sliderListeners = {};
const shownValues = {}; // where the lab is while it still follows the thumb
const startValues = {}; // where the thumb was when it was grabbed
const chasing = {};

// the value the lab should show now, which can be a little behind the thumb
const sliderValue = id => shownValues[id] ?? +$(id).value;

// calls draw while one of these sliders moves
const onSlide = (ids, draw) => {
  for (const id of ids) {
    if (sliderListeners[id]) {
      sliderListeners[id].push(draw);
    } else {
      sliderListeners[id] = [draw];
      $(id).addEventListener('input', () => followThumb(id));
    }
  }
};

// calls draw once, when the slider is let go
const onSettle = (ids, draw) => {
  for (const id of ids) {
    $(id).addEventListener('change', () => {
      delete shownValues[id];
      delete chasing[id];
      draw();
    });
  }
};

function followThumb(id) {
  const input = $(id);
  const listeners = sliderListeners[id];
  const drawAll = () => listeners.forEach(draw => draw());

  // no smoothing without a known start, or when this lab is too slow for it
  if (reducedMotion || startValues[id] === undefined || listeners.slow > 2) {
    drawAll();
    return;
  }
  if (chasing[id]) {
    return;
  }
  const self = (chasing[id] = {});
  const min = +input.min;
  const step = +input.step || 1;
  let position = startValues[id];
  let drawnValue;

  const follow = () => {
    if (chasing[id] !== self) {
      return;
    }
    const target = +input.value;
    position += (target - position) * 0.26;
    const arrived = Math.abs(target - position) < step * 0.5;
    const value = arrived ? target : min + Math.round((position - min) / step) * step;
    if (arrived) {
      delete shownValues[id];
      delete chasing[id];
      startValues[id] = target;
    } else {
      shownValues[id] = value;
    }

    if (value !== drawnValue) {
      drawnValue = value;
      const start = performance.now();
      drawAll();
      const tookLong = performance.now() - start > 28;
      listeners.slow = tookLong ? (listeners.slow || 0) + 1 : 0;
      if (listeners.slow > 2 && !arrived) {
        delete shownValues[id];
        delete chasing[id];
        drawAll();
        return;
      }
    }
    if (!arrived) {
      requestAnimationFrame(follow);
    }
  };
  follow();
}

const rememberValue = ({ target }) => {
  if (target.type !== 'range') {
    return;
  }
  delete tweens[target.id];
  if (!chasing[target.id]) {
    startValues[target.id] = +target.value;
  }
};
addEventListener('pointerdown', rememberValue, true);
addEventListener('keydown', rememberValue, true);

// a lab moves its own sliders: glideSliders({ id: target, … }, draw)
const glideSliders = (targets, draw, duration = 650) => {
  const moves = Object.entries(targets).map(([id, target]) => [$(id), +$(id).value, target]);
  tween(Object.keys(targets)[0], duration, progress => {
    for (const [input, start, target] of moves) {
      input.value = start + (target - start) * progress;
    }
    draw();
  });
};

// ---------- look of the track ----------

const filledShare = input => (input.value - input.min) / (input.max - input.min);

// --v tells the CSS how much of the track is filled
const fillTrack = input => {
  input.lastFilled = input.value;
  input.style.setProperty('--v', filledShare(input));
};

// also when a lab moves the slider itself
const fillSliderTracks = () => {
  for (const input of document.querySelectorAll(`#p-${currentPage} input[type=range]`)) {
    if (input.lastFilled !== input.value) {
      fillTrack(input);
    }
  }
};

// the slider being moved is a plucked string that shakes and rings out
const pluckedSliders = new Map();

addEventListener('input', ({ target }) => {
  if (reducedMotion || target.type !== 'range') {
    return;
  }
  let string = pluckedSliders.get(target);
  if (!string) {
    const canvas = document.createElement('canvas');
    canvas.className = 'string';
    target.before(canvas);
    target.classList.add('pl');
    string = { canvas, amplitude: 0, time: 0, value: startValues[target.id] ?? +target.value };
    pluckedSliders.set(target, string);
  }
  const jump = Math.abs(target.value - string.value) / (target.max - target.min);
  string.amplitude = Math.min(13, string.amplitude + 2 + 90 * jump);
  string.value = +target.value;
});

function ringSliders(seconds) {
  for (const [input, string] of pluckedSliders) {
    string.amplitude *= Math.exp(-seconds * 3.4);
    string.time += seconds;
    const width = input.clientWidth;
    if (string.amplitude < 0.35 || !width) {
      string.canvas.remove();
      input.classList.remove('pl');
      pluckedSliders.delete(input);
      continue;
    }
    fillTrack(input);
    drawString(input, string, width);
  }
}

function drawString(input, { canvas, amplitude, time }, width) {
  const ratio = Math.min(devicePixelRatio || 1, 2);
  canvas.width = width * ratio;
  canvas.height = 40 * ratio;
  canvas.style.cssText = `width:${width}px;left:${input.offsetLeft}px;top:${input.offsetTop}px`;
  const ctx = canvas.getContext('2d');
  ctx.scale(ratio, ratio);

  // from the left end to the middle of the thumb
  const end = 10 + (width - 20) * filledShare(input);
  ctx.beginPath();
  for (let x = 0; x <= end; x += 1.5) {
    const envelope = Math.sin((Math.PI * x) / end);
    const wave = Math.sin(x * 0.16 - time * 26) * (0.6 + 0.4 * Math.sin(x * 0.043 + time * 9));
    ctx.lineTo(x, 20 + amplitude * envelope * wave);
  }
  ctx.strokeStyle = getComputedStyle(input).color;
  ctx.lineWidth = 3;
  ctx.lineJoin = 'round';
  ctx.stroke();
}
