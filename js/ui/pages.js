// The pages of the site. The address decides which one is shown: #ant-map opens the ANT page at its map.

// which sections belong to a page, and the colour of the curtain that opens it
const PAGES = {
  home: { curtain: 'mark' },
  basics: { curtain: 'basicsbg', sections: /^(b-|basics|terms$)/ },
  math: { curtain: 'mathbg', sections: /^(m-|math)/ },
  ant: { curtain: 'antbg', sections: /^ant(-|$)/ },
  anat: { curtain: 'anatbg', sections: /^anat(-|$)/ },
  field: { curtain: 'fieldbg', sections: /^(field|read$|cases$|limits$|contact$)/ },
};

const pageOfHash = hash =>
  Object.keys(PAGES).find(page => PAGES[page].sections?.test(hash)) || 'home';

let currentPage = 'home';

// ---------- what a lab tells its page ----------

// adds the text of a lab to the end of a page
const addToPage = (page, html) => $('p-' + page).insertAdjacentHTML('beforeend', html);

// start() runs once, when the page is opened for the first time
const starters = Object.fromEntries(Object.keys(PAGES).map(page => [page, []]));
const onStart = (page, start) => starters[page].push(start);

// draw() runs whenever everything has to be drawn again
const drawers = Object.fromEntries(Object.keys(PAGES).map(page => [page, []]));
const onDraw = (page, ...draw) => drawers[page].push(...draw);

const started = {};

function startPage(page) {
  if (!started[page]) {
    started[page] = true;
    starters[page].forEach(start => start());
  }
}

const redrawPage = () => {
  readTheme();
  if (started[currentPage]) {
    drawers[currentPage].forEach(draw => draw());
  }
};

// ---------- from page to page ----------

const savedScroll = {}; // where the reader left each page
let lastScroll = 0;
let linkClicked = false;

function runCurtain(page) {
  const curtain = $('curtain');
  curtain.style.background = `var(--${PAGES[page].curtain})`;
  curtain.classList.remove('run');
  void curtain.offsetWidth; // lets the animation start again
  curtain.classList.add('run');
}

// shows the page and the section that the address asks for
function route(first) {
  const hash = location.hash.slice(1);
  const page = pageOfHash(hash);
  const changed = page !== currentPage;
  if (!first && changed) {
    savedScroll[currentPage] = lastScroll;
    runCurtain(page);
  }

  currentPage = page;
  root.dataset.page = page;
  readTheme();
  startPage(page);
  redrawPage();
  updateRail();

  // a link opens its section. The back button returns to where the reader was
  const section = hash && hash !== page && hash !== 'home' && $(hash);
  if (section && (linkClicked || first || !changed || savedScroll[page] === undefined)) {
    section.scrollIntoView();
  } else if (changed || linkClicked) {
    scrollTo(0, linkClicked || first ? 0 : savedScroll[page] || 0);
  }
  if (!first && changed) {
    $('p-' + page).focus({ preventScroll: true });
  }
  linkClicked = false;
}

function openLink(event) {
  const link = event.target.closest('a[href^="#"]');
  if (!link) {
    return;
  }
  closeMenus();
  linkClicked = true;
  // the browser reports no change when the address stays the same
  if (link.getAttribute('href') === location.hash) {
    event.preventDefault();
    route();
  }
}

function followScroll() {
  if (pageOfHash(location.hash.slice(1)) === currentPage) {
    lastScroll = scrollY;
  }
  updateRail();
  toggleTopBar();
}

// The last line of every page calls this. Nothing may run before all files are loaded,
// because the clock and the pages need tools from many of them
function startSite() {
  addEventListener('hashchange', () => route());
  addEventListener('click', openLink);
  addEventListener('scroll', followScroll, { passive: true });
  requestAnimationFrame(tick);
  route(true);
}

// ---------- section rail and top bar ----------

// marks the current section in the rail and brings it to the middle
function updateRail() {
  const rail = document.querySelector(`#p-${currentPage} .rail`);
  if (!rail) {
    return;
  }
  let current;
  for (const link of rail.querySelectorAll('a')) {
    const section = $(link.getAttribute('href').slice(1));
    if (section && section.getBoundingClientRect().top < innerHeight * 0.4) {
      current = link;
    }
  }
  if (rail.current === current) {
    return;
  }
  rail.current?.classList.remove('on');
  rail.current = current;
  const strip = rail.firstElementChild;
  if (current) {
    current.classList.add('on');
    strip.scrollLeft = current.offsetLeft - strip.clientWidth / 2 + current.clientWidth / 2;
  } else {
    strip.scrollLeft = 0;
  }
}

// a mouse wheel also moves the rail sideways
document.addEventListener(
  'wheel',
  event => {
    const strip = event.target.closest?.('.rail .in');
    if (!strip || Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
      return;
    }
    const before = strip.scrollLeft;
    strip.scrollLeft += event.deltaY;
    if (strip.scrollLeft !== before) {
      event.preventDefault();
    }
  },
  { passive: false },
);

// phone: the top bar leaves while the page moves down and returns as soon as it moves up
let barScroll = 0;

function toggleTopBar() {
  const moved = scrollY - barScroll;
  const isAway = scrollY > 160;
  if (isAway && Math.abs(moved) < 8) {
    return;
  }
  barScroll = scrollY;
  const isMenuOpen = document.body.classList.contains('nav-on') || languageMenu.open;
  root.classList.toggle('down', isAway && moved > 0 && !isMenuOpen);
}

// ---------- draw again when the size, the theme or the fonts change ----------

let resizeTimer;
addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(redrawPage, 120);
});

new MutationObserver(() => redrawPage()).observe(root, {
  attributes: true,
  attributeFilter: ['data-theme'],
});
matchMedia('(prefers-color-scheme:dark)').addEventListener('change', () => redrawPage());
document.fonts?.ready.then(() => redrawPage());
