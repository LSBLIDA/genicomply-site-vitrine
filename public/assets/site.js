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

// Démo de scan documentaire (GeniFraud) : le HTML affiche l’état final ; le script rejoue l’analyse.
function initScan(figure) {
  const checks = Array.from(figure.querySelectorAll('.scan-checks li'));
  const targets = Array.from(figure.querySelectorAll('.scan-target'));
  const replay = figure.querySelector('[data-scan-replay]');
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timers = [];
  const flagsOf = target => target.dataset.flags.split(' ').map(Number);
  function reset() {
    timers.forEach(clearTimeout);
    timers = [];
    figure.classList.remove('scan-complete');
    figure.classList.add('scan-running');
    for (const check of checks) check.classList.remove('is-done', 'is-active');
    for (const target of targets) target.classList.remove('is-flagged');
    for (const badge of figure.querySelectorAll('.scan-badge')) badge.classList.remove('is-on');
  }
  function finish() {
    figure.classList.remove('scan-running');
    figure.classList.add('scan-complete');
  }
  function run() {
    reset();
    let flag = 0;
    checks.forEach((check, i) => {
      timers.push(setTimeout(() => check.classList.add('is-active'), 250 + i * 750));
      timers.push(setTimeout(() => {
        check.classList.remove('is-active');
        check.classList.add('is-done');
        if (check.classList.contains('is-flag')) {
          flag += 1;
          const current = flag;
          for (const target of targets) if (flagsOf(target).includes(current)) target.classList.add('is-flagged');
          for (const badge of figure.querySelectorAll('.scan-badge')) if (Number(badge.textContent) === current) badge.classList.add('is-on');
        }
      }, 800 + i * 750));
    });
    timers.push(setTimeout(finish, 900 + checks.length * 750));
  }
  for (const badge of figure.querySelectorAll('.scan-badge')) badge.classList.add('is-on');
  if (replay) {
    replay.hidden = false;
    replay.addEventListener('click', () => (still ? finish() : run()));
  }
  if (still || !('IntersectionObserver' in window)) return;
  const watcher = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      watcher.disconnect();
      run();
    }
  }, { threshold: 0.4 });
  watcher.observe(figure);
}

// Bénéficiaires effectifs (GeniKYC) : seuil réglable, recalcul des bénéficiaires.
function initUbo(explorer) {
  const control = explorer.querySelector('[data-ubo-control]');
  const input = control?.querySelector('input');
  if (!input) return;
  const output = control.querySelector('output');
  const summary = explorer.querySelector('[data-ubo-summary]');
  const templates = JSON.parse(explorer.dataset.summary);
  const fr = explorer.dataset.locale === 'fr';
  const people = Array.from(explorer.querySelectorAll('.ubo-person'));
  function update() {
    const threshold = Number(input.value);
    let count = 0;
    for (const person of people) {
      const yes = Number(person.dataset.share) >= threshold;
      if (yes) count += 1;
      for (const node of explorer.querySelectorAll(`[data-person="${person.dataset.person}"]`)) node.classList.toggle('is-ubo', yes);
      const mark = person.querySelector('.mark');
      mark.setAttribute('x1', threshold);
      mark.setAttribute('x2', threshold);
    }
    output.textContent = fr ? `${threshold} %` : `${threshold}%`;
    summary.textContent = templates[Math.min(count, 2)].replace('{n}', count).replace('{t}', threshold);
  }
  control.hidden = false;
  input.addEventListener('input', update);
  update();
}

function initDemos(root) {
  for (const figure of root.querySelectorAll('[data-scan]')) initScan(figure);
  for (const explorer of root.querySelectorAll('[data-ubo]')) initUbo(explorer);
}

window.GENI = { initDemos };
initDemos(document);
