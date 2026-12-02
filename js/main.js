// ===== Mobile menu =====
const menuBtn = document.querySelector('.menu_btn');
const navMenu = document.querySelector('.nav_menu');

const setMenu = (isOpen) => {
  navMenu.classList.toggle('open', isOpen);
  menuBtn.setAttribute('aria-expanded', String(isOpen));
};

menuBtn.addEventListener('click', () => setMenu(!navMenu.classList.contains('open')));

navMenu.addEventListener('click', (e) => {
  if (e.target.closest('a')) setMenu(false);
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || !navMenu.classList.contains('open')) return;
  setMenu(false);
  menuBtn.focus();
});

// ===== Links with no page (showcase site) =====
const toast = document.querySelector('.demo_toast');
let toastTimer;

document.addEventListener('click', (e) => {
  if (!e.target.closest('a[href="#"]')) return;
  e.preventDefault();
  toast.textContent = 'This is a showcase site, so that page does not exist.';
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
});

// ===== Clients filter: fade the cards outside the chosen category =====
const clientTabs = document.querySelectorAll('.clients_tabs button');
const clientCards = document.querySelectorAll('.client_card');

const setActive = (buttons, chosen) => {
  buttons.forEach((button) => {
    button.classList.toggle('active', button === chosen);
    button.setAttribute('aria-pressed', String(button === chosen));
  });
};

clientTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    setActive(clientTabs, tab);
    clientCards.forEach((card) => {
      card.classList.toggle('dim', !card.dataset.cat.split(' ').includes(tab.dataset.filter));
    });
  });
});

// ===== Hosting tabs change the plan prices =====
const hostTabs = document.querySelectorAll('.host_tabs button');
const priceTags = document.querySelectorAll('.plan_price strong');

hostTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    setActive(hostTabs, tab);
    tab.dataset.prices.split(',').forEach((price, i) => {
      priceTags[i].textContent = price;
    });
  });
});

// ===== Newsletter (showcase: nothing is sent) =====
const newsForm = document.querySelector('.news_form');
const newsMsg = newsForm.querySelector('.news_msg');

newsForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const fields = Array.from(newsForm.querySelectorAll('input'));
  fields.forEach((field) => {
    const bad = !field.value.trim() || !field.checkValidity();
    field.setAttribute('aria-invalid', String(bad));
  });
  const firstBad = fields.find((field) => field.getAttribute('aria-invalid') === 'true');

  if (firstBad) {
    newsMsg.textContent = 'Please enter your name and a valid email.';
    firstBad.focus();
    return;
  }

  newsMsg.textContent = 'This is a showcase site, so nothing was sent.';
  newsForm.reset();
});

// ===== Back to top button =====
const toTop = document.querySelector('.to_top');
const toggleToTop = () => toTop.classList.toggle('show', window.scrollY > 600);

window.addEventListener('scroll', toggleToTop, { passive: true });
toggleToTop();
