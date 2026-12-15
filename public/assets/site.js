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

// Menus du haut (Solutions, Secteurs, Technologie, Ressources) : sur ordinateur, ils s’ouvrent au passage de
// la souris et se referment quand elle s’en éloigne. Un court délai évite les ouvertures involontaires et
// laisse le temps de rejoindre le panneau ; d’un menu à l’autre, le passage est immédiat. Le clic, le clavier
// (Entrée, Échap) et le tactile ne changent pas. Écoute sur le document : vaut aussi pour la maquette.
(() => {
  const desk = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 66.01rem)');
  const menuOf = node => node instanceof Element ? node.closest('.main-nav > details.nav-item') : null;
  const openMenu = menu => {
    for (const other of document.querySelectorAll('details[data-popover][open]')) if (other !== menu && !other.classList.contains('mobile-menu')) other.open = false;
    menu.open = true;
  };
  let openTimer = 0, closeTimer = 0, current = null;
  document.addEventListener('mouseover', event => {
    if (!desk.matches) return;
    const menu = menuOf(event.target);
    if (menu) {
      clearTimeout(closeTimer); closeTimer = 0;
      if (menu !== current || !menu.open) {
        clearTimeout(openTimer);
        const switching = Boolean(document.querySelector('.main-nav > details.nav-item[open]'));
        current = menu;
        openTimer = setTimeout(() => openMenu(menu), switching ? 0 : 90);
      }
      return;
    }
    clearTimeout(openTimer);
    const open = document.querySelector('.main-nav > details.nav-item[open]');
    // Ne referme pas un panneau qu’on parcourt au clavier.
    if (open && !closeTimer && !open.querySelector('.popover :focus-visible')) {
      closeTimer = setTimeout(() => { open.open = false; closeTimer = 0; current = null; }, 250);
    }
  });
  // Un clic de souris sur l’intitulé d’un menu ouvert au survol le laisse ouvert (au clavier, Entrée bascule).
  document.addEventListener('click', event => {
    if (!desk.matches || event.detail === 0) return;
    const summary = event.target instanceof Element ? event.target.closest('.main-nav > details.nav-item > summary') : null;
    if (summary && summary.parentElement.open) event.preventDefault();
  });
})();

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

// Autodiagnostic LCB-FT : calcul local, rien n’est envoyé.
function initDiagnostic(form) {
  const result = form.nextElementSibling;
  const levels = JSON.parse(form.dataset.levels);
  const total = Number(form.dataset.total);
  const progress = form.querySelector('[data-progress]');
  const error = form.querySelector('[data-error]');
  const names = [...new Set(Array.from(form.querySelectorAll('input[type=radio]'), input => input.name))];
  const answered = () => names.filter(name => form.querySelector(`input[name="${name}"]:checked`)).length;
  const level = ratio => ratio >= .8 ? ['good', 'ok'] : ratio >= .45 ? ['mid', 'warn'] : ['low', 'danger'];
  const update = () => { progress.textContent = form.dataset.progressLabel.replace('{n}', answered()).replace('{total}', total); };
  // Une question par écran, avec barre de progression ; sans JavaScript, tout reste affiché.
  const questions = Array.from(form.querySelectorAll('.diag-q'));
  const nav = form.querySelector('[data-diag-nav]');
  const submit = form.querySelector('button[type=submit]').closest('.actions');
  let current = 0;
  const show = index => {
    current = Math.max(0, Math.min(index, questions.length - 1));
    questions.forEach((q, i) => { q.hidden = i !== current; });
    for (const fieldset of form.querySelectorAll('.diag-domain')) fieldset.hidden = !fieldset.contains(questions[current]);
    nav.querySelector('[data-diag-count]').textContent = form.dataset.questionLabel.replace('{n}', current + 1).replace('{total}', questions.length);
    nav.querySelector('[data-diag-bar]').setAttribute('width', String(Math.round(answered() / total * 100)));
    nav.querySelector('[data-diag-prev]').disabled = current === 0;
    submit.hidden = current !== questions.length - 1 || answered() < total;
  };
  form.classList.add('is-stepped');
  nav.hidden = false;
  nav.querySelector('[data-diag-prev]').addEventListener('click', () => show(current - 1));
  form.addEventListener('change', event => {
    update();
    if (answered() === total) error.hidden = true;
    const index = questions.findIndex(q => q.contains(event.target));
    if (index < questions.length - 1) setTimeout(() => { show(index + 1); questions[index + 1].querySelector('input').focus({ preventScroll: true }); }, 220);
    else { show(index); submit.querySelector('button').focus(); }
  });
  show(0);
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (answered() < total) { error.hidden = false; error.focus?.(); return; }
    const scores = {};
    for (const input of form.querySelectorAll('input:checked')) {
      const [sum, max] = scores[input.dataset.domain] ?? [0, 0];
      scores[input.dataset.domain] = [sum + Number(input.value), max + 2];
    }
    let all = 0;
    for (const row of result.querySelectorAll('[data-domain]')) {
      const [sum, max] = scores[row.dataset.domain];
      all += sum;
      const [key, tone] = level(sum / max);
      const chip = row.querySelector('[data-level]');
      chip.textContent = levels[key];
      chip.className = `pv-chip ${tone}`;
      row.querySelector('[data-meter]').setAttribute('width', String(Math.round(sum / max * 100)));
    }
    const ratio = all / (total * 2);
    const [key, tone] = level(ratio);
    result.querySelector('[data-overall]').textContent = `${Math.round(ratio * 100)}${document.documentElement.lang === 'fr' ? ' %' : '%'}`;
    const chip = result.querySelector('[data-overall-level]');
    chip.textContent = levels[key];
    chip.className = `pv-chip ${tone}`;
    result.hidden = false;
    result.focus();
    result.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  });
  result.querySelector('[data-reset]').addEventListener('click', () => {
    form.reset();
    result.hidden = true;
    update();
    show(0);
    form.scrollIntoView({ block: 'start' });
  });
}

// Visite guidée : une étape à la fois ; sans JavaScript, toutes les étapes restent visibles.
function initTour(tour) {
  const steps = Array.from(tour.querySelectorAll('.tour-step'));
  const nav = tour.querySelector('[data-tour-nav]');
  const buttons = Array.from(nav.querySelectorAll('button'));
  const controls = tour.querySelector('[data-tour-controls]');
  const prev = controls.querySelector('[data-prev]');
  const next = controls.querySelector('[data-next]');
  const count = controls.querySelector('[data-tour-count]');
  const restart = tour.querySelector('[data-restart]');
  let current = 0;
  const show = index => {
    current = Math.max(0, Math.min(index, steps.length - 1));
    steps.forEach((step, i) => { step.hidden = i !== current; });
    buttons.forEach((button, i) => {
      button.toggleAttribute('aria-current', i === current);
      if (i === current) button.setAttribute('aria-current', 'step');
      button.classList.toggle('is-done', i < current);
    });
    prev.disabled = current === 0;
    next.hidden = current === steps.length - 1;
    restart.hidden = current !== steps.length - 1;
    count.textContent = `${current + 1} / ${steps.length}`;
  };
  nav.hidden = false;
  controls.hidden = false;
  buttons.forEach((button, i) => button.addEventListener('click', () => show(i)));
  prev.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  restart.addEventListener('click', () => { show(0); buttons[0].focus(); });
  show(0);
}

// Centre de réponses : recherche plein texte (accents et voyelles arabes ignorés) et filtres.
function initAnswers(root) {
  const tools = root.querySelector('[data-answers-tools]');
  const input = tools.querySelector('[data-answers-input]');
  const chips = Array.from(tools.querySelectorAll('[data-topic-filter]'));
  const count = tools.querySelector('[data-answers-count]');
  const empty = root.querySelector('[data-answers-empty]');
  const groups = Array.from(root.querySelectorAll('[data-group]'));
  const items = Array.from(root.querySelectorAll('details[data-topic]'));
  const normalize = value => value.toLowerCase().normalize('NFD').replace(/[̀-ًͯ-ْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
  const haystack = new Map(items.map(item => [item, normalize(item.textContent)]));
  let topic = '';
  const filter = () => {
    const words = normalize(input.value).split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const item of items) {
      const visible = (!topic || item.dataset.topic === topic) && words.every(word => haystack.get(item).includes(word));
      item.hidden = !visible;
      if (visible) shown += 1;
      if (words.length && visible) item.open = true;
    }
    for (const group of groups) group.hidden = !group.querySelector('details:not([hidden])');
    count.textContent = root.dataset.countLabel.replace('{n}', shown);
    empty.hidden = shown > 0;
  };
  tools.hidden = false;
  input.addEventListener('input', filter);
  chips.forEach(chip => chip.addEventListener('click', () => {
    topic = chip.dataset.topicFilter;
    chips.forEach(other => other.setAttribute('aria-pressed', String(other === chip)));
    filter();
  }));
  const query = new URLSearchParams(location.search).get('q');
  if (query) input.value = query;
  filter();
}

function initDemos(root) {
  for (const figure of root.querySelectorAll('[data-scan]')) initScan(figure);
  for (const explorer of root.querySelectorAll('[data-ubo]')) initUbo(explorer);
  for (const form of root.querySelectorAll('[data-diagnostic]')) initDiagnostic(form);
  for (const tour of root.querySelectorAll('[data-tour]')) initTour(tour);
  for (const answers of root.querySelectorAll('[data-answers]')) initAnswers(answers);
}

window.GENI = { initDemos };
initDemos(document);

// Veille réglementaire : filtres par portée et par thème, combinables.
(() => {
  const bar = document.querySelector('[data-watch-filters]');
  if (!bar) return;
  bar.hidden = false;
  const state = { scope: '', theme: '' };
  bar.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const kind = 'scope' in button.dataset ? 'scope' : 'theme';
    state[kind] = button.dataset[kind];
    for (const b of button.parentElement.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b === button));
    for (const item of document.querySelectorAll('.watch-list > li')) {
      item.hidden = (state.scope && item.dataset.scope !== state.scope) || (state.theme && item.dataset.theme !== state.theme);
    }
    for (const year of document.querySelectorAll('[data-watch-year]')) year.hidden = !year.querySelector('li:not([hidden])');
    document.querySelector('[data-watch-empty]').hidden = Boolean(document.querySelector('.watch-list > li:not([hidden])'));
  });
})();

// Ressources : filtre du glossaire et recherche sur toute la page.
(() => {
  const gfilters = document.querySelector('[data-gloss-filters]');
  const search = document.querySelector('[data-res-search]');
  if (!gfilters && !search) return;
  const normalize = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
  const items = Array.from(document.querySelectorAll('[data-search-item]'));
  const text = new Map(items.map(item => [item, normalize(item.textContent)]));
  let topic = '';
  const refresh = () => {
    const words = search ? normalize(search.querySelector('input').value).split(/\s+/).filter(Boolean) : [];
    let shown = 0;
    for (const item of items) {
      const nomatch = words.length > 0 && !words.every(word => text.get(item).includes(word));
      const offTopic = topic && item.dataset.glossTopicOf !== undefined && item.dataset.glossTopicOf !== topic;
      item.classList.toggle('is-nomatch', nomatch || Boolean(offTopic));
      if (!nomatch && !item.hidden && !offTopic) shown += 1;
    }
    const visible = el => !el.hidden && !el.classList.contains('is-nomatch');
    for (const group of document.querySelectorAll('[data-gloss-group], [data-watch-year]')) {
      const kids = group.querySelectorAll('[data-search-item]');
      group.classList.toggle('is-nomatch', kids.length > 0 && !Array.from(kids).some(visible));
    }
    for (const block of document.querySelectorAll('#fiches, #glossaire, #veille')) {
      const kids = block.querySelectorAll('[data-search-item]');
      block.classList.toggle('is-nomatch', words.length > 0 && !Array.from(kids).some(visible));
    }
    document.querySelector('#parcours')?.classList.toggle('is-nomatch', words.length > 0);
    if (search) {
      search.querySelector('[data-res-count]').textContent = words.length ? `${shown} ${search.dataset.results ?? ''}`.trim() : '';
      document.querySelector('[data-res-empty]').hidden = !(words.length && shown === 0);
    }
  };
  if (gfilters) {
    gfilters.hidden = false;
    gfilters.addEventListener('click', event => {
      const button = event.target.closest('[data-gloss-topic]');
      if (!button) return;
      topic = button.dataset.glossTopic;
      for (const b of gfilters.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b === button));
      refresh();
    });
  }
  if (search) {
    search.hidden = false;
    search.querySelector('input').addEventListener('input', refresh);
  }
  document.addEventListener('click', event => { if (event.target.closest('[data-watch-filters]')) setTimeout(refresh); });
})();

// Assistante Lina : questions suggérées et recherche dans les contenus du site, sans serveur.
(() => {
  const root = document.querySelector('[data-lina]');
  if (!root || !window.fetch) return;
  root.hidden = false;
  const launch = root.querySelector('.lina-launch');
  const panel = root.querySelector('.lina-panel');
  const log = root.querySelector('[data-lina-log]');
  const chips = root.querySelector('[data-lina-chips]');
  const form = root.querySelector('[data-lina-form]');
  const input = form.querySelector('input');
  let data = null;
  const stop = new Set('les des une est que qui pour dans avec sur par aux ses son sont the and for with what how are does who where quel quelle quels quelles comment est-ce cest elle ils une un le la de du et ou en au a is of to in do can on what\'s qu\'est-ce faire fait geni ماذا كيف هل من في على عن ما أين'.split(' '));
  const norm = value => value.toLowerCase().normalize('NFD').replace(/[̀-ًͯ-ْـ]/g, '')
    .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[’'?!.,;:«»()\/·-]/g, ' ');
  const words = value => norm(value).split(/\s+/).filter(word => word.length > 2 && !stop.has(word));
  const load = async () => {
    if (data) return data;
    const rows = await (await fetch(root.dataset.src)).json();
    data = rows.map(([q, a, url]) => ({ q, a, url, qw: words(q), aw: words(a) }));
    return data;
  };
  const score = (query, entry) => query.reduce((sum, word) => {
    const stem = word.slice(0, 5);
    if (entry.qw.some(w => w === word)) return sum + 4;
    if (entry.qw.some(w => w.startsWith(stem))) return sum + 3;
    if (entry.aw.some(w => w.startsWith(stem))) return sum + 1;
    return sum;
  }, 0);
  const bubble = (text, who) => {
    const p = document.createElement('p');
    p.className = `lina-msg${who === 'user' ? ' is-user' : ''}`;
    p.textContent = text;
    log.append(p);
    return p;
  };
  const answer = async question => {
    bubble(question, 'user');
    const rows = await load();
    const query = words(question);
    const ranked = rows.map(entry => [score(query, entry), entry]).filter(([s]) => s >= 3).sort((a, b) => b[0] - a[0]);
    if (!ranked.length) { bubble(root.dataset.notFound); }
    else {
      const best = ranked[0][1];
      const reply = bubble(best.a);
      const more = document.createElement('a');
      more.href = best.url; more.className = 'lina-more'; more.textContent = root.dataset.more;
      reply.append(document.createElement('br'), more);
      const related = ranked.slice(1, 3).map(([, entry]) => entry.q);
      chips.replaceChildren(...related.map(q => { const b = document.createElement('button'); b.type = 'button'; b.textContent = q; return b; }));
    }
    log.scrollTop = log.scrollHeight;
  };
  const toggle = open => {
    panel.hidden = !open;
    launch.setAttribute('aria-expanded', String(open));
    root.classList.toggle('is-open', open);
    if (open) { load().catch(() => {}); input.focus(); } else launch.focus();
  };
  launch.addEventListener('click', () => toggle(panel.hidden));
  root.querySelector('[data-lina-close]').addEventListener('click', () => toggle(false));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && !panel.hidden) toggle(false); });
  chips.addEventListener('click', event => { const b = event.target.closest('button'); if (b) answer(b.textContent); });
  const send = () => {
    const q = input.value.trim();
    if (!q) return;
    input.value = '';
    answer(q);
  };
  form.querySelector('[data-lina-send]').addEventListener('click', send);
  input.addEventListener('keydown', event => { if (event.key === 'Enter') { event.preventDefault(); send(); } });
})();

// Vidéos en lecture automatique : arrêtées si l'utilisateur préfère réduire les animations.
(() => {
  if (!window.matchMedia || !matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (const video of document.querySelectorAll('video[autoplay]')) { video.removeAttribute('autoplay'); video.pause(); }
})();

// Fiche GeniKYC : onglets par segment (Corporate, Correspondants bancaires). Le lien du menu ouvre le bon onglet.
(() => {
  const tabs = [...document.querySelectorAll('.seg-case-tab')];
  if (!tabs.length) return;
  const select = (tab, focus) => {
    for (const t of tabs) { const on = t === tab; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls')); if (panel) panel.hidden = !on; }
    if (focus) tab.focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', e => { const dir = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!dir) return;
      e.preventDefault(); const rtl = document.dir === 'rtl' ? -1 : 1; select(tabs[(i + dir * rtl + tabs.length) % tabs.length], true); });
  });
  const open = () => { const id = location.hash && decodeURIComponent(location.hash.slice(1)); const tab = id && tabs.find(t => t.id === id);
    if (tab) { select(tab); tab.closest('.seg-cases').scrollIntoView({ block: 'start' }); } };
  open(); window.addEventListener('hashchange', open);
})();

// Page Banques : explorateur des segments (onglets, fiche animée) et tableau comparatif.
// Tableau croisé des modules : pastilles qui apparaissent quand le tableau devient visible.
(() => {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canWatch = 'IntersectionObserver' in window && !still;
  const replay = el => { el.classList.remove('is-in'); void el.offsetWidth; el.classList.add('is-in'); };
  const onVisible = (el, fn) => { const io = new IntersectionObserver(entries => { if (entries.some(e => e.isIntersecting)) { io.disconnect(); fn(); } }, { threshold: 0.3 }); io.observe(el); };
  for (const box of document.querySelectorAll('.segx')) {
    const tabs = [...box.querySelectorAll('.segx-tab')];
    let seen = !canWatch;
    if (canWatch) box.dataset.anim = '';
    const select = (tab, focus) => {
      for (const t of tabs) {
        const on = t === tab, panel = document.getElementById(t.getAttribute('aria-controls'));
        t.classList.toggle('is-active', on); t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
        if (!panel) continue;
        panel.hidden = !on; panel.classList.toggle('is-active', on);
        if (on && seen) replay(panel);
      }
      if (focus) { tab.focus(); tab.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', e => {
        const dir = { ArrowRight: 1, ArrowLeft: -1, Home: 0, End: 0 }[e.key];
        if (dir === undefined) return;
        e.preventDefault();
        const rtl = document.dir === 'rtl' ? -1 : 1;
        const next = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (i + dir * rtl + tabs.length) % tabs.length;
        select(tabs[next], true);
      });
    });
    // #segx-tab-correspondants (lien du menu Solutions) ouvre directement l'onglet du segment.
    const fromHash = () => { const tab = tabs.find(t => t.id === decodeURIComponent(location.hash.slice(1))); if (tab) { select(tab); box.scrollIntoView({ block: 'start' }); } };
    fromHash(); window.addEventListener('hashchange', fromHash);
    const stage = box.querySelector('.segx-stage');
    if (canWatch && stage) onVisible(stage, () => { seen = true; const p = box.querySelector('.segx-panel.is-active'); if (p) replay(p); });
    else for (const p of box.querySelectorAll('.segx-panel')) p.classList.add('is-in');
    const compare = box.querySelector('.segx-compare');
    if (compare && canWatch) compare.addEventListener('toggle', () => { if (compare.open) replay(compare); });
  }
  if (!canWatch) return;
  for (const wrap of document.querySelectorAll('.matrix-wrap')) { wrap.dataset.anim = ''; onVisible(wrap, () => wrap.classList.add('is-in')); }
})();

// Fiches GeniKYC et GeniRisk : traitement d'un particulier et d'une SARL, sur le modèle du sélecteur
// de thèmes : onglets ; étapes qui avancent seules (barre de progression), écran de dossier synchronisé,
// décision à la fin, puis reprise. Pause au survol, au focus et hors écran ; un clic sur une étape arrête
// l'avancement automatique. Mouvement réduit ou sans JS : tout reste affiché, sans animation.
(() => {
  const RANK = { ok: 0, warn: 1, high: 2 };
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (const box of document.querySelectorAll('.proc-cases')) {
    const root = box.querySelector('.procx');
    const tabs = [...box.querySelectorAll('.procx-tab')];
    const restarts = new Map();
    const picks = new Map(); // étape (id de son texte) → l’afficher, comme un clic
    box.classList.add('is-ready');
    if (!still && root) {
      root.classList.add('is-acc', 'is-auto');
      for (const panel of box.querySelectorAll('.procx-panel')) {
        const steps = [...panel.querySelectorAll('.procx-step')];
        const rows = [...panel.querySelectorAll('.procx-rows > li')];
        const decision = panel.querySelector('.procx-decision');
        const count = panel.querySelector('.procx-count');
        const fill = panel.querySelector('.procx-track i');
        const meter = panel.querySelector('.procx-meter');
        const ui = panel.querySelector('.procx-ui');
        const docs = [...panel.querySelectorAll('.procx-doc')];
        const total = steps.length;
        let manual = false;
        const show = k => {
          steps.forEach((step, i) => {
            step.classList.toggle('is-current', i === k);
            step.classList.toggle('is-done', i < k || k >= total);
            step.querySelector('.procx-step-head').setAttribute('aria-expanded', String(i === k));
          });
          const shown = Math.min(k + 1, total);
          rows.forEach((row, i) => { row.classList.toggle('is-on', i < shown); row.classList.toggle('is-current', i === k); });
          panel.classList.toggle('is-final', k >= total);
          if (decision) decision.classList.toggle('is-current', k >= total);
          if (count) count.textContent = String(shown);
          if (fill) fill.style.transform = `scaleX(${shown / total})`;
          if (meter) {
            const level = rows.slice(0, shown).reduce((max, row) => (RANK[row.dataset.kind] > RANK[max] ? row.dataset.kind : max), 'ok');
            meter.classList.remove('lvl-ok', 'lvl-warn', 'lvl-high');
            meter.classList.add(`lvl-${level}`);
          }
          docs.forEach(doc => doc.classList.toggle('is-shown', Number(doc.dataset.for) === k));
          if (ui) { ui.classList.remove('is-scan'); void ui.offsetWidth; ui.classList.add('is-scan'); }
        };
        const restart = () => {
          manual = false; panel.classList.remove('is-manual');
          steps.forEach(step => step.classList.remove('is-current'));
          if (decision) decision.classList.remove('is-current');
          void panel.offsetWidth;
          show(0);
        };
        steps.forEach((step, i) => {
          const head = step.querySelector('.procx-step-head');
          const body = step.querySelector('.procx-step-body');
          head.setAttribute('role', 'button'); head.tabIndex = 0;
          if (body) head.setAttribute('aria-controls', body.id);
          const pick = () => { manual = true; panel.classList.add('is-manual'); show(i); };
          head.addEventListener('click', pick);
          if (body) picks.set(body.id, pick);
          head.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
          const bar = step.querySelector('.procx-bar i');
          if (bar) bar.addEventListener('animationend', () => { if (!manual) show(i + 1); });
        });
        const endBar = decision && decision.querySelector('.procx-bar i');
        if (endBar) endBar.addEventListener('animationend', () => { if (!manual) restart(); });
        panel.addEventListener('mouseenter', () => panel.classList.add('is-hold'));
        panel.addEventListener('mouseleave', () => panel.classList.remove('is-hold'));
        panel.addEventListener('focusin', () => panel.classList.add('is-hold'));
        panel.addEventListener('focusout', e => { if (!panel.contains(e.relatedTarget)) panel.classList.remove('is-hold'); });
        restarts.set(panel, restart);
        show(0);
      }
      // Hors écran, l'avancement s'arrête ; il reprend quand la section revient à l'écran.
      box.classList.add('is-off');
      if ('IntersectionObserver' in window) new IntersectionObserver(es => { for (const e of es) box.classList.toggle('is-off', !e.isIntersecting); }, { threshold: 0.2 }).observe(box);
      else box.classList.remove('is-off');
    }
    const select = (tab, focus) => {
      for (const t of tabs) {
        const on = t === tab, panel = document.getElementById(t.getAttribute('aria-controls'));
        t.classList.toggle('is-active', on); t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
        if (panel) { panel.classList.toggle('is-active', on); if (on && restarts.has(panel)) restarts.get(panel)(); }
      }
      // Fiche GeniKYC : le titre suit le dossier affiché (GeniKYC pour un particulier, GeniKYB pour une entreprise).
      if (box.contains(document.getElementById('traitement-kyb'))) for (const name of document.querySelectorAll('.kyc-name')) name.classList.toggle('is-kyb', tab.id === 'traitement-kyb');
      if (focus) tab.focus();
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', e => {
        const dir = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!dir || tab.parentElement.classList.contains('is-single')) return;
        e.preventDefault(); const rtl = document.dir === 'rtl' ? -1 : 1;
        select(tabs[(i + dir * rtl + tabs.length) % tabs.length], true);
      });
    });
    // #traitement-kyb ouvre l’onglet ; #traitement-kyb-3 ouvre aussi l’étape 3 (liens du menu Solutions).
    const fromHash = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      const target = id && document.getElementById(id);
      const step = target && box.contains(target) ? target.closest('.procx-step') : null;
      const panel = step && step.closest('.procx-panel');
      const tab = tabs.find(t => t.id === id) || (panel && tabs.find(t => t.getAttribute('aria-controls') === panel.id));
      if (!tab) return;
      select(tab);
      if (step && picks.has(id)) picks.get(id)();
      (step && still ? step : box).scrollIntoView({ block: 'start' });
    };
    fromHash(); window.addEventListener('hashchange', fromHash);
    // À l’ouverture de la page, le navigateur descend ensuite jusqu’au texte de l’étape : on recadre sur le dossier.
    if (document.readyState !== 'complete') window.addEventListener('load', () => { if (picks.has(decodeURIComponent(location.hash.slice(1)))) box.scrollIntoView({ block: 'start' }); }, { once: true });
  }
})();
