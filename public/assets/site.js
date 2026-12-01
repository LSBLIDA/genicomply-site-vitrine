'use strict';

const popovers = Array.from(document.querySelectorAll('[data-popover]'));

function closeOutside(target) {
  for (const panel of popovers) {
    const mobileNav = panel.classList.contains('mobile-menu') && panel.nextElementSibling.contains(target);
    if (panel.open && !panel.contains(target) && !mobileNav) panel.open = false;
  }
}

document.addEventListener('click', event => closeOutside(event.target));
document.addEventListener('focusin', event => closeOutside(event.target));
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const active = event.target.closest('[data-popover][open]')
    || (event.target.closest('.main-nav') && document.querySelector('.mobile-menu[open]'));
  if (active) {
    active.open = false;
    active.querySelector('summary').focus();
  }
});

for (const node of document.querySelectorAll('[data-year]')) {
  node.textContent = String(new Date().getFullYear());
}

for (const button of document.querySelectorAll('[data-copy]')) {
  if (!navigator.clipboard) continue;
  button.hidden = false;
  button.addEventListener('click', async () => {
    const status = button.closest('.contact-box').querySelector('[data-copy-status]');
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      status.textContent = button.dataset.success;
    } catch {
      status.textContent = button.dataset.failure;
    }
  });
}

const filters = document.querySelector('[data-filters]');
if (filters) {
  const select = filters.querySelector('select');
  const articles = Array.from(document.querySelectorAll('[data-category]'));
  const empty = document.querySelector('[data-empty-category]');
  const filter = () => {
    for (const article of articles) {
      article.hidden = Boolean(select.value && article.dataset.category !== select.value);
    }
    empty.hidden = articles.some(article => !article.hidden);
  };
  filters.hidden = false;
  select.addEventListener('change', filter);
  filter();
}
