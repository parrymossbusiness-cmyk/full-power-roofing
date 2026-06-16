const menuButton = document.querySelector('.nav-toggle');
const navigation = document.querySelector('.primary-nav');
const header = document.querySelector('.site-header');
const form = document.querySelector('#service-form');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    navigation.classList.toggle('open', !isOpen);
    document.body.classList.toggle('menu-open', !isOpen);
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      navigation.classList.remove('open');
      document.body.classList.remove('menu-open');
    });
  });
}

if (header) {
  let headerOffset = header.offsetTop;
  window.addEventListener('scroll', () => {
    header.classList.toggle('sticky', window.scrollY > headerOffset + 120);
  });
}

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const success = form.querySelector('.form-success');
    success.hidden = false;
    success.focus();
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
