// Fiches GeniKYC et GeniRisk : tableaux de traitement, un particulier (KYC) et une SARL (KYB).
// Présentation en fiche de dossier (en-tête, étapes numérotées, résultat de chaque étape,
// décision finale), en onglets. Les lignes apparaissent l’une après l’autre (site.js).
import { icon } from './icons.mjs';
import cases, { processTabs } from '../content/process-cases.mjs';

const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
  .replace(/ ([:;?!»])/g, ' $1').replace(/« /g, '« ');

export { processTabs };

export function processTables(locale, product) {
  const tabs = processTabs[product.id];
  if (!tabs) return '';
  const c = cases[locale], data = c[product.id];
  const cols = product.id === 'genirisk' ? c.cols.risk : c.cols.kyc;
  const panel = (tab, i) => {
    const { file, who, rows, decision: [decision, state] } = data[tab];
    return `<div class="proc-panel${i ? '' : ' is-active'}" role="tabpanel" id="traitement-panel-${tab}" aria-labelledby="traitement-${tab}">
      <figure class="proc-card">
        <header class="proc-head"><span class="proc-live"><i aria-hidden="true"></i><bdi>${esc(file)}</bdi></span><b>${esc(who)}</b><span class="proc-fictive">${esc(c.fictive)}</span></header>
        <div class="proc-scroll"><table class="proc-table">
          <thead><tr><th scope="col" class="proc-n"><span class="sr-only">#</span></th>${cols.map(col => `<th scope="col">${esc(col)}</th>`).join('')}</tr></thead>
          <tbody>${rows.map(([step, module, what, result, kind], n) => `<tr class="is-${kind}"><td class="proc-n"><span>${n + 1}</span></td><th scope="row"><b>${esc(step)}</b><span class="proc-mod"><bdi>${esc(module)}</bdi></span></th><td>${esc(what)}</td><td><span class="proc-pill is-${kind}">${esc(result)}</span></td></tr>`).join('')}</tbody>
        </table></div>
        <p class="proc-decision is-${state}">${icon(state === 'ok' ? 'check' : 'shield')}<span><b>${esc(c.decision)} :</b> ${esc(decision)}</span></p>
      </figure></div>`;
  };
  return `<section class="band proc-cases" id="traitement"><div class="wrap">
    <header class="section-intro"><p class="eyebrow">${esc(c.eyebrow)}</p><h2>${esc(data.title)}</h2><p>${esc(data.intro)}</p></header>
    <div class="proc-tabs" role="tablist">${tabs.map((tab, i) => `<button type="button" role="tab" class="proc-tab${i ? '' : ' is-active'}" id="traitement-${tab}" aria-controls="traitement-panel-${tab}" aria-selected="${i ? 'false' : 'true'}" tabindex="${i ? '-1' : '0'}">${esc(c.tabs[tab])}</button>`).join('')}</div>
    ${tabs.map(panel).join('\n    ')}
  </div></section>`;
}
