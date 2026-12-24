const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const destinationButton = document.querySelector('.destination-toggle');
const destinationLinks = document.querySelector('#destination-links');
const smallScreen = matchMedia('(max-width: 1200px)');

function setDestinations(open) {
  destinationButton.setAttribute('aria-expanded', String(open));
  destinationLinks.hidden = !open;
}

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.hidden = smallScreen.matches && !open;
  if (!open) setDestinations(false);
}

function syncMenu() {
  const focusInNav = navigation.contains(document.activeElement);
  menuButton.hidden = !smallScreen.matches;
  setMenu(false);
  if (smallScreen.matches && focusInNav) menuButton.focus();
}

destinationButton.hidden = false;
syncMenu();
smallScreen.addEventListener('change', syncMenu);
menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
destinationButton.addEventListener('click', () => setDestinations(destinationLinks.hidden));

document.addEventListener('pointerdown', (event) => {
  if (!event.target.closest('.nav-destinations')) setDestinations(false);
  if (smallScreen.matches && !event.target.closest('.site-header')) {
    if (menuButton.getAttribute('aria-expanded') === 'true' && navigation.contains(document.activeElement)) menuButton.focus();
    setMenu(false);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (!destinationLinks.hidden) {
    setDestinations(false);
    destinationButton.focus();
  } else if (menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});

document.querySelectorAll('[data-year]').forEach((element) => { element.textContent = new Date().getFullYear(); });
