// The clock of the site. Animated canvases run only while they are on the screen.

let clock = 2.2; // seconds, for everything that moves by itself
let lastFrameTime = 0;
let frameCount = 0;

const visible = {};
const animations = [];
const visibilityObserver = new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) {
    visible[target.id] = isIntersecting;
  }
});

// calls draw(seconds since the last frame) while the canvas is on the screen
const animate = (id, draw) => {
  visibilityObserver.observe($(id));
  animations.push([id, draw]);
};

// started by startSite(), when all files are loaded
function tick(now) {
  if (frameCount % 4 === 0) {
    fillSliderTracks();
  }
  if (frameCount % 20 === 0) {
    updateRail();
  }
  // a tab that comes back after a pause must not jump
  const seconds = Math.min(0.05, (now - lastFrameTime) / 1000);
  lastFrameTime = now;
  clock += seconds;
  frameCount++;

  ringSliders(seconds);
  for (const [id, draw] of animations) {
    if (visible[id]) {
      draw(seconds);
    }
  }
  requestAnimationFrame(tick);
}

// Long work in slices, so that the page keeps responding: step() does a little and says whether there is more
const runInSlices = (step, done) => {
  const slice = () => {
    const start = performance.now();
    let more = true;
    while (more && performance.now() - start < 14) {
      more = step();
    }
    if (more) {
      setTimeout(slice, 0);
    } else {
      done?.();
    }
  };
  setTimeout(slice, 0);
};
