// The menu in the header and the list of languages.
// Laptop: a menu opens under the mouse, one at a time. Phone: the burger opens a list that unfolds.

const menuItems = [...document.querySelectorAll('.menu>li')];
const laptopLayout = matchMedia('(min-width:960px)');

const setMenuOpen = (item, isOpen) => {
  if (laptopLayout.matches) {
    menuItems.filter(other => other !== item).forEach(other => other.classList.remove('open'));
  }
  item?.classList.toggle('open', isOpen);
  for (const { firstElementChild: button, classList } of menuItems) {
    button.setAttribute('aria-expanded', classList.contains('open'));
  }
};

const setPhoneMenuOpen = isOpen => {
  document.body.classList.toggle('nav-on', isOpen);
  $('burger').setAttribute('aria-expanded', isOpen);
};

const closeMenus = () => {
  menuItems.forEach(item => item.classList.remove('open'));
  setMenuOpen();
  setPhoneMenuOpen(false);
};

const isMouseOnLaptop = event => event.pointerType === 'mouse' && laptopLayout.matches;
let leaveTimer;

for (const item of menuItems) {
  const isOpen = () => item.classList.contains('open');
  let openedByHover = 0;

  item.addEventListener('pointerenter', event => {
    if (!isMouseOnLaptop(event)) {
      return;
    }
    clearTimeout(leaveTimer);
    if (!isOpen()) {
      openedByHover = Date.now();
      setMenuOpen(item, true);
    }
  });

  item.addEventListener('pointerleave', event => {
    if (isMouseOnLaptop(event)) {
      clearTimeout(leaveTimer);
      leaveTimer = setTimeout(() => setMenuOpen(), 220);
    }
  });

  item.firstElementChild.onclick = () => {
    // a click right after the mouse arrived must not close what the mouse has just opened
    const justOpened = laptopLayout.matches && Date.now() - openedByHover < 350;
    if (!justOpened) {
      setMenuOpen(item, !isOpen());
    }
  };
}

$('burger').onclick = () => {
  const isOpen = !document.body.classList.contains('nav-on');
  setPhoneMenuOpen(isOpen);
  if (isOpen) {
    root.classList.remove('down');
  }
};

addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeMenus();
  }
});

// ---------- languages ----------

const languageMenu = document.querySelector('.lang');

// the other languages open at the same section
languageMenu.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (link) {
    link.hash = location.hash;
  }
});

addEventListener('pointerdown', event => {
  if (!event.target.closest('.top')) {
    closeMenus();
  }
  if (!languageMenu.contains(event.target)) {
    languageMenu.open = false;
  }
});
