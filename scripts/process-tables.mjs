// Fiches GeniKYC et GeniRisk : traitement d’un particulier (KYC) et d’une SARL (KYB).
// Présentation en écran de dossier : barre d’application, parcours des étapes reliées
// (points d’attention mis en avant), panneau de synthèse (jauge de risque pour GeniRisk,
// barre des étapes pour GeniKYC), décision. L’animation est pilotée par site.js.
import { icon } from './icons.mjs';
import cases, { processTabs } from '../content/process-cases.mjs';

const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
  .replace(/ ([:;?!»])/g, ' $1').replace(/« /g, '« ');

export { processTabs };

// Jauge en demi-cercle : trois zones (faible, modéré, élevé) et une aiguille.
const gauge = (state, label, value) => `<div class="proc-gauge is-${state}" role="img" aria-label="${esc(label)} : ${esc(value)}">
          <svg viewBox="0 0 120 68" aria-hidden="true" focusable="false"><path class="z-ok" d="M10.03 58.26A50 50 0 0 1 33.5 17.6"/><path class="z-warn" d="M36.53 15.85A50 50 0 0 1 83.47 15.85"/><path class="z-high" d="M86.5 17.6A50 50 0 0 1 109.97 58.26"/><g class="proc-needle"><line x1="60" y1="60" x2="60" y2="20"/><circle cx="60" cy="60" r="5"/></g></svg>
          <p><small>${esc(label)}</small><b>${esc(value)}</b></p>
        </div>`;

export function processTables(locale, product) {
  const tabs = processTabs[product.id];
  if (!tabs) return '';
  const c = cases[locale], data = c[product.id], risk = product.id === 'genirisk';
  const panel = (tab, i) => {
    const { file, who, rows, decision: [decision, state] } = data[tab];
    const status = c.status[product.id][tab];
    const alerts = rows.filter(r => risk ? r[4] === 'high' : r[4] !== 'ok').length;
    const steps = rows.map(([step, module, what, result, kind], n) => `<li class="is-${kind}">
            <span class="proc-node" aria-hidden="true">${kind === 'ok' ? icon('check') : n + 1}</span>
            <div class="proc-step"><p class="proc-step-h"><b>${esc(step)}</b><span class="proc-mod"><bdi>${esc(module)}</bdi></span></p><p>${esc(what)}</p></div>
            <span class="proc-pill is-${kind}">${esc(result)}</span>
          </li>`).join('\n          ');
    const meter = risk ? gauge(state, c.side.level, status)
      : `<div class="proc-meter"><small>${esc(c.side.path)}</small><span class="proc-track" aria-hidden="true">${rows.map(r => `<i class="is-${r[4]}"></i>`).join('')}</span></div>`;
    return `<div class="proc-panel${i ? '' : ' is-active'}" role="tabpanel" id="traitement-panel-${tab}" aria-labelledby="traitement-${tab}">
      <figure class="proc-app">
        <header class="proc-bar"><span class="proc-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="proc-live"><i aria-hidden="true"></i><bdi>${esc(file)}</bdi></span><b>${esc(who)}</b><span class="proc-fictive">${esc(c.fictive)}</span></header>
        <div class="proc-body">
          <div class="proc-main">
            <p class="proc-label">${esc(risk ? c.side.factorsPath : c.side.path)}</p>
            <ol class="proc-steps">
          ${steps}
            </ol>
          </div>
          <aside class="proc-side" aria-label="${esc(c.side.summary)}">
            <p class="proc-label">${esc(c.side.summary)}</p>
            <div class="proc-client"><span class="proc-avatar" aria-hidden="true">${icon(tab === 'kyb' ? 'building' : 'user')}</span><span><b>${esc(who)}</b><bdi>${esc(file)}</bdi></span></div>
            ${meter}
            <dl class="proc-stats"><div><dt>${esc(risk ? c.side.factors : c.side.steps)}</dt><dd>${rows.length}</dd></div><div class="${alerts ? 'is-alert' : ''}"><dt>${esc(risk ? c.side.high : c.side.alerts)}</dt><dd>${alerts}</dd></div></dl>
            ${risk ? '' : `<p class="proc-status is-${state}"><small>${esc(c.side.status)}</small><b>${esc(status)}</b></p>`}
          </aside>
        </div>
        <p class="proc-decision is-${state}">${icon(state === 'ok' ? 'check' : 'shield')}<span><b>${esc(c.decision)} :</b> ${esc(decision)}</span></p>
      </figure></div>`;
  };
  return `<section class="band proc-cases${risk ? ' is-risk' : ''}" id="traitement"><div class="wrap">
    <header class="section-intro"><p class="eyebrow">${esc(c.eyebrow)}</p><h2>${esc(data.title)}</h2><p>${esc(data.intro)}</p></header>
    <div class="proc-tabs" role="tablist">${tabs.map((tab, i) => `<button type="button" role="tab" class="proc-tab${i ? '' : ' is-active'}" id="traitement-${tab}" aria-controls="traitement-panel-${tab}" aria-selected="${i ? 'false' : 'true'}" tabindex="${i ? '-1' : '0'}">${esc(c.tabs[tab])}</button>`).join('')}</div>
    ${tabs.map(panel).join('\n    ')}
  </div></section>`;
}
