// Tableau de bord de l’accueil et schémas explicatifs, en HTML et CSS : le texte se traduit,
// passe à la ligne et s’inverse en arabe sans image à régénérer. Aucun attribut de style en
// ligne, que la CSP du site bloque. Données fictives.
import labels from '../content/diagrams.mjs';
import { families } from '../content/routes.mjs';
import { icon } from './icons.mjs';

const esc = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const arrow = className => `<span class="${className}" aria-hidden="true">${icon('arrow')}</span>`;
// Garde les numéros de textes (« 23-430 ») sur une seule ligne, notamment en arabe.
const codes = value => esc(value).replace(/\d+(?:[-/]\d+)+/g, code => `<span class="nowrap">${code}</span>`);
const items = (list, className = 'dg-items') => `<ul class="${className}">${list.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`;

function figure(className, label, body, caption) {
  return `<figure class="diagram ${className}" role="group" aria-label="${esc(label)}">${body}
    <figcaption><span class="indicator"></span>${esc(caption)}</figcaption></figure>`;
}

const members = (site, family) => site.products.filter(p => p.enabled && p.family === family);

// Puces de modules reliées aux fiches ; les modules de la feuille de route portent leur statut.
function moduleLinks(site, t, family, productHref) {
  return members(site, family).map(product => {
    const upcoming = product.status === 'upcoming';
    return `<a class="dg-module${upcoming ? ' is-upcoming' : ''}" href="${productHref(product.id)}"><bdi>${esc(product.name)}</bdi>${upcoming ? `<small>${esc(t.status.upcoming)}</small>` : ''}</a>`;
  }).join('');
}

export function homeDashboard(site, t, locale) {
  const d = labels[locale].dashboard;
  const icons = { onboarding: 'identity', screening: 'search', monitoring: 'calendar' };
  const cards = d.families.filter(([family]) => members(site, family).length).map(([family, value, unit, note], i) => {
    const extra = family === 'screening'
      ? `<div class="stk-risk"><div class="risk-bar" aria-hidden="true"></div><ul>${d.legend.map((item, k) => `<li><i></i>${esc(item)} <bdi>${[62, 27, 11][k]}%</bdi></li>`).join('')}</ul></div>`
      : family === 'monitoring'
        ? `<ol class="stk-log">${d.entries.map(([time, actor, action, kind]) => `<li><time>${esc(time)}</time><span><b>${esc(actor)}</b> ${esc(action)}</span><span class="pv-chip ${kind === 'human' ? 'ok' : 'muted'}">${esc(d.kinds[kind])}</span></li>`).join('')}</ol>`
        : `<ul class="stk-tasks">${members(site, family).map(p => `<li><span class="stk-dot" aria-hidden="true"></span><bdi>${esc(p.name)}</bdi></li>`).join('')}</ul>`;
    return `<article class="stk-card stk-${i + 1} is-${family}">
        <header><h3>${esc(t.families[family][0])}</h3><p>${esc(t.families[family][1])}</p></header>
        <p class="stk-figure"><b>${esc(value)}</b> <span>${esc(unit)}</span><small>${esc(note)}</small></p>${extra}
      </article><span class="stk-node stk-node-${i + 1}" aria-hidden="true">${icon(icons[family])}</span>`;
  }).join('');
  return `<figure class="dashboard stack" aria-label="${esc(d.title)}">
    <svg class="stk-links" viewBox="0 0 1000 760" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d="M400 30 C560 0 720 80 710 220"/><path d="M710 220 C760 300 960 260 990 372"/></svg>
    ${cards}
    <p class="stk-kpi stk-kpi-1"><small>${esc(d.kpis[0][0])}</small><b>${esc(d.kpis[0][1])}</b></p>
    <p class="stk-kpi stk-kpi-2"><small>${esc(d.kpis[1][0])}</small><b>${esc(d.kpis[1][1])}</b></p>
    <p class="dash-human">${icon('user')}<span><b>${esc(d.human[0])}</b>${esc(d.human[1])}</span></p>
    <figcaption><span class="indicator"></span>${esc(d.caption)}</figcaption>
  </figure>`;
}

export function lifecycleDiagram(site, t, locale, productHref) {
  const l = labels[locale].lifecycle;
  const order = ['onboarding', 'screening', 'decision', 'monitoring']
    .filter(stage => stage === 'decision' || members(site, stage).length);
  const stages = order.map((stage, i) => {
    const [text, output] = l.stages[stage];
    const decision = stage === 'decision';
    const title = decision ? l.decision[0] : t.families[stage][0];
    const extra = decision
      ? `<p class="lc-human">${icon('user')}${esc(l.decision[1])}</p>`
      : `<p class="lc-modules">${moduleLinks(site, t, stage, productHref)}</p>`;
    return `<li class="lc-stage${decision ? ' is-decision' : ''}">${i ? arrow('lc-arrow') : ''}
      <div class="lc-head"><span class="lc-num" aria-hidden="true">${i + 1}</span><h3>${esc(title)}</h3></div>
      <p>${esc(text)}</p>${extra}
      <p class="lc-out"><span>${esc(l.output)}</span>${esc(output)}</p></li>`;
  }).join('');
  const body = `<ol class="lc-stages">${stages}</ol>
    <p class="lc-loop">${icon('loop')}<span>${esc(l.loop)}</span></p>
    <div class="dg-base"><p class="dg-label">${esc(l.base)}</p>${items(l.baseItems)}</div>`;
  return figure('lifecycle', l.label, body, l.caption);
}

export function architectureDiagram(site, t, locale, productHref) {
  const a = labels[locale].architecture;
  const layer = ([title, list], className) => `<div class="arch-layer ${className}"><p class="dg-label">${esc(title)}</p>${items(list)}</div>`;
  const link = text => `<p class="arch-link"><span aria-hidden="true"></span>${esc(text)}<span aria-hidden="true"></span></p>`;
  const engines = families.filter(family => members(site, family).length).map(family => `<div class="arch-family">
          <p>${esc(t.families[family][0])}</p><div class="arch-modules">${moduleLinks(site, t, family, productHref)}</div></div>`).join('');
  const body = `<div class="arch-grid"><div class="arch-main">
      ${layer(a.channels, 'arch-channels')}
      ${link(a.api)}
      <div class="arch-core"><p class="dg-label">${icon('layers')}${esc(a.platform)}</p>
        <div class="arch-families">${engines}</div>
        ${layer(a.services, 'arch-services')}</div>
      ${link(a.connectors)}
      ${layer(a.systems, 'arch-systems')}
    </div>
    <div class="arch-external">${arrow('arch-in')}<p class="dg-label">${icon('globe')}${esc(a.external[0])}</p>${items(a.external[1])}</div></div>`;
  return `<div class="diagram-block" id="architecture"><h2>${esc(a.title)}</h2>${figure('arch-diagram', a.label, body, a.caption)}</div>`;
}

export function rolesDiagram(locale) {
  const r = labels[locale].roles;
  const lines = r.lines.map(([rank, title, who, does, inGeni], i) => `<li class="role-line line-${i + 1}">${i ? arrow('lc-arrow') : ''}
      <p class="role-rank">${esc(rank)}</p><h3>${esc(title)}</h3>
      <p class="role-who">${icon('user')}${esc(who)}</p><p>${esc(does)}</p>
      <p class="role-geni"><span>${esc(r.inGeni)}</span>${esc(inGeni)}</p></li>`).join('');
  const body = `<div class="roles-gov"><span class="icon-box">${icon('bank')}</span><p><b>${esc(r.governance[0])}</b> ${esc(r.governance[1])}</p></div>
    <ol class="roles-lines">${lines}</ol>
    <ul class="roles-rules">${r.rules.map(rule => `<li>${icon('check')}${esc(rule)}</li>`).join('')}</ul>`;
  return `<div class="diagram-block" id="roles"><h2>${esc(r.title)}</h2>${figure('roles', r.label, body, r.caption)}</div>`;
}

export function hierarchyDiagram(locale) {
  const h = labels[locale].hierarchy;
  const levels = h.levels.map(([title, text, split], i) => `<li class="hier-level lvl-${i + 1}">
      <span class="hier-rank" aria-hidden="true">${i + 1}</span><div><strong>${esc(title)}</strong>
      ${split ? `<div class="hier-split">${split.map(([name, detail]) => `<p><b>${esc(name)}</b>${codes(detail)}</p>`).join('')}</div>` : `<p>${codes(text)}</p>`}</div></li>`).join('');
  const body = `<div class="hier-intl"><p class="dg-label">${icon('globe')}${esc(h.intl[0])}</p>
      <ul>${h.intl[1].map(([name, detail]) => `<li><b>${esc(name)}</b><span>${esc(detail)}</span></li>`).join('')}</ul></div>
    <p class="hier-bridge"><span aria-hidden="true">${icon('arrow')}</span>${esc(h.bridge)}</p>
    <ol class="hier-levels">${levels}</ol>
    <p class="hier-geni"><span class="icon-box">${icon('grid')}</span><span><b>${esc(h.geni[0])}</b> ${esc(h.geni[1])}</span></p>`;
  return `<div class="diagram-block"><h3>${esc(h.title)}</h3>${figure('hierarchy', h.label, body, h.caption)}</div>`;
}
