// ===== DONATION LINK =====
// Put your donation link (for example your Revolut payment link) between the quotes.
// Every "Support this project and donate" button on the site uses it.
// While it is empty, the buttons go to the "Support the project" section of the About page.
const DONATE_URL = 'https://revolut.me/mihain2n2';
// =========================

// Small progressive enhancements. Without JavaScript every menu stays open.
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
  if (DONATE_URL) {
    document.querySelectorAll('a.donate-link').forEach(a => {
      a.href = DONATE_URL;
      a.target = '_blank';
      a.rel = 'noreferrer';
    });
  }

  // Phone menu button.
  const nav = document.querySelector('.top-nav');
  const toggle = nav && nav.querySelector('.nav-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }));
  }

  // Sidebars are <details>: open on wide screens, folded on narrow ones.
  const narrow = window.matchMedia('(max-width: 900px)');
  const boxes = document.querySelectorAll('details.side-box, details.sidebar');
  const sync = () => boxes.forEach(d => { d.open = !narrow.matches; });
  sync();
  narrow.addEventListener('change', sync);
  // On wide screens the summary is a heading, not a toggle.
  boxes.forEach(d => d.querySelector('summary').addEventListener('click', e => {
    if (!narrow.matches) e.preventDefault();
  }));
});
