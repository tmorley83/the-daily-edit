// Shared functionality for every page. No external libraries needed.
document.documentElement.classList.add('js');
const date = document.querySelector('#edition-date');
if (date) date.textContent = new Intl.DateTimeFormat('en-US', {weekday:'long',month:'long',day:'numeric',year:'numeric'}).format(new Date());
const toggle = document.querySelector('#menu-toggle');
const nav = document.querySelector('#site-nav');
if (toggle && nav) {
  function setMenu(open) { nav.classList.toggle('open', open); toggle.setAttribute('aria-expanded', String(open)); }
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); } });
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
}
