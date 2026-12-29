// Dragging on a canvas with a finger, the mouse or the arrow keys.

const ARROWS = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
  ' ': [0, 0],
};

// hit(x, y, width, height)          returns false where the page should scroll instead
// move(x, y, width, height, first)  the pointer went down (first) or moved
// up()                              the pointer was lifted
// key(dx, dy)                       an arrow key, or (0, 0) for the space bar
function drag(id, { hit, move, up, key }) {
  const canvas = $(id);
  let isDown = false;

  const position = pointer => {
    const box = canvas.getBoundingClientRect();
    return [pointer.clientX - box.left, pointer.clientY - box.top, box.width, box.height];
  };
  const isHit = pointer => !hit || hit(...position(pointer)) !== false;

  // keeps the page from scrolling under the finger
  canvas.addEventListener(
    'touchstart',
    event => {
      if (isHit(event.touches[0])) {
        event.preventDefault();
      }
    },
    { passive: false },
  );

  canvas.addEventListener('pointerdown', event => {
    if (event.button || !isHit(event)) {
      return;
    }
    isDown = true;
    try {
      canvas.setPointerCapture(event.pointerId);
    } catch {
      // the pointer is gone already: go on without capture
    }
    move(...position(event), true);
  });

  canvas.addEventListener('pointermove', event => {
    if (isDown) {
      move(...position(event), false);
    }
  });

  const release = () => {
    if (isDown) {
      isDown = false;
      up?.();
    }
  };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);

  if (!key) {
    return;
  }
  canvas.tabIndex = 0;
  canvas.addEventListener('keydown', event => {
    const direction = ARROWS[event.key];
    if (!direction) {
      return;
    }
    event.preventDefault();
    key(...direction);
    if (event.key !== ' ') {
      up?.();
    }
  });
}

// number of the point closest to (x, y), or -1 if none is within `reach`
const nearestPoint = (points, x, y, reach) => {
  let nearest = -1;
  let best = reach;
  points.forEach(([a, b], i) => {
    const distance = Math.hypot(a - x, b - y);
    if (distance < best) {
      best = distance;
      nearest = i;
    }
  });
  return nearest;
};
