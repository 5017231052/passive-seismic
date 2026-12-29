// Groups of buttons of which one is chosen, and buttons that switch something on and off.

// marks one button of a group as chosen
const pressChoice = (groupId, value) => {
  for (const button of $(groupId).querySelectorAll('button')) {
    button.setAttribute('aria-pressed', button.dataset.v === String(value));
  }
};

// calls use(value) with the value of the button that was pressed
const onChoice = (groupId, use) => {
  $(groupId).addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button) {
      pressChoice(groupId, button.dataset.v);
      use(button.dataset.v);
    }
  });
};

const toggleButton = (id, on) => {
  $(id).classList.toggle('on', on);
  $(id).setAttribute('aria-pressed', on);
};
