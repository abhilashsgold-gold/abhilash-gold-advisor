const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');
const mobileLayout = window.matchMedia('(max-width: 760px)');

function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

header.classList.add('is-enhanced');
menuToggle.hidden = false;
menuToggle.addEventListener('click', () => {
  setMenu(menuToggle.getAttribute('aria-expanded') === 'false');
});

navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!link || !mobileLayout.matches) return;

  setMenu(false);
  const destination = document.getElementById(link.hash.slice(1));
  if (destination) {
    destination.setAttribute('tabindex', '-1');
    destination.focus({ preventScroll: true });
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuToggle.focus();
  }
});

document.addEventListener('click', (event) => {
  if (!header.contains(event.target) && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
  }
});

mobileLayout.addEventListener('change', () => setMenu(false));

const inquiry = document.querySelector('#inquiry-form');
const nameField = inquiry.elements.namedItem('name');
const phoneField = inquiry.elements.namedItem('phone');
const whatsapp = document.querySelector('.mobile-contact a[href^="https://wa.me/"]');

for (const field of [nameField, phoneField]) {
  field.addEventListener('input', () => field.setCustomValidity(''));
}

inquiry.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = nameField.value.trim();
  const phone = phoneField.value.trim();
  const digitCount = phone.replace(/\D/g, '').length;
  if (!name) nameField.setCustomValidity('Please enter your name.');
  if (digitCount < 7 || digitCount > 15 || !/^\+?[\d().\s-]+$/.test(phone)) {
    phoneField.setCustomValidity('Enter a valid phone number, including your country code if needed.');
  }
  if (!inquiry.reportValidity()) return;

  const budget = inquiry.elements.namedItem('budget').value.trim();
  const question = inquiry.elements.namedItem('message').value.trim();
  const message = [
    'Hello Abhilash, I’d like to ask about gold jewellery savings plans.',
    `Name: ${name}`,
    `Phone: ${phone}`,
    budget && `Monthly budget: ${budget}`,
    question && `Question: ${question}`,
  ].filter(Boolean).join('\n');

  const destination = new URL(whatsapp.href);
  destination.searchParams.set('text', message);
  window.location.assign(destination.href);
});

document.querySelector('#inquiry-panel').hidden = false;
