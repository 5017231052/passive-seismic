// Movement that answers the reader: transitions, rings under the pointer and the sweep over a changed picture.

const tweens = {};

// calls draw(progress) from 0 to 1 within `duration` milliseconds. A new tween with the same name replaces the old one
const tween = (name, duration, draw) => {
  if (reducedMotion) {
    draw(1);
    return;
  }
  const self = (tweens[name] = {});
  const start = performance.now();
  const step = now => {
    if (tweens[name] !== self) {
      return;
    }
    const progress = clamp((now - start) / duration, 0, 1);
    draw(1 - (1 - progress) ** 3);
    if (progress < 1) {
      requestAnimationFrame(step);
    }
  };
  requestAnimationFrame(step);
};

// ---------- every press is a small source: rings run out from the pointer ----------
addEventListener('pointerdown', event => {
  const pressable = 'button,a,summary,canvas[role],svg[role],input[type=range]';
  if (reducedMotion || !event.target.closest(pressable)) {
    return;
  }
  const ring = document.createElement('i');
  ring.className = 'rip';
  ring.style.left = event.clientX + 'px';
  ring.style.top = event.clientY + 'px';
  document.body.append(ring);
  setTimeout(() => ring.remove(), 900);
});

// ---------- a button changed a picture: a line sweeps the old one away, maps fade into each other ----------

// these canvases bring their own movement
const SELF_ANIMATED = new Set(['cc', 'f1', 's1', 's2']);

const copyCanvas = canvas => {
  const copy = document.createElement('canvas');
  copy.width = canvas.width;
  copy.height = canvas.height;
  copy.getContext('2d').drawImage(canvas, 0, 0);
  return copy;
};

const thumbnail = canvas => {
  const small = document.createElement('canvas');
  small.width = small.height = 40;
  const ctx = small.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(canvas, 0, 0, 40, 40);
  return ctx.getImageData(0, 0, 40, 40).data;
};

const looksDifferent = (before, after) => {
  const a = thumbnail(before);
  const b = thumbnail(after);
  return a.reduce((sum, value, i) => sum + Math.abs(value - b[i]), 0) >= 400;
};

// the colour that shines through a transparent canvas
const backgroundBehind = element => {
  const isClear = /^(transparent|rgba\(0, 0, 0, 0\))$/;
  let parent = element.parentElement;
  while (parent && isClear.test(getComputedStyle(parent).backgroundColor)) {
    parent = parent.parentElement;
  }
  return parent ? getComputedStyle(parent).backgroundColor : '';
};

const sweepAway = (old, canvas) => {
  const isSquare = Math.abs(canvas.clientWidth - canvas.clientHeight) < 4;
  const cover = document.createElement('div');
  cover.className = 'old' + (isSquare ? ' fade' : '');
  cover.style.cssText = `left:${canvas.offsetLeft}px;top:${canvas.offsetTop}px;width:${canvas.clientWidth}px;height:${canvas.clientHeight}px`;
  old.style.background = backgroundBehind(canvas);
  cover.append(old, document.createElement('i'));
  canvas.after(cover);
  setTimeout(() => cover.remove(), 720);
};

addEventListener(
  'click',
  event => {
    const button = event.target.closest('.seg button');
    const instrument = button?.closest('.plate,.stage,.poster');
    if (reducedMotion || !instrument) {
      return;
    }
    for (const canvas of instrument.querySelectorAll('canvas[role]')) {
      const isMoving = animations.some(([id]) => id === canvas.id);
      if (!canvas.width || isMoving || SELF_ANIMATED.has(canvas.id)) {
        continue;
      }
      const old = copyCanvas(canvas);
      requestAnimationFrame(() => {
        if (looksDifferent(old, canvas) && canvas.width === old.width) {
          sweepAway(old, canvas);
        }
      });
    }
  },
  true,
);
