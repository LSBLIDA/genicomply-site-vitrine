// Fiches GeniKYC et GeniRisk : traitement d’un particulier (KYC) et d’une SARL (KYB).
// Même modèle que l’explorateur des segments de la page Banques (sélecteur de thèmes) :
// onglets ; à gauche, les étapes avec leur icône (l’étape en cours s’ouvre, une barre de
// progression la fait avancer, la décision arrive à la fin) ; à droite, l’écran de dossier
// synchronisé (compteur, lignes cochées une à une, niveau de risque pour GeniRisk).
// Sans JavaScript ou avec mouvement réduit : tout est affiché, l’écran montre l’état final.
import { icon } from './icons.mjs';
import cases, { processTabs, singleView } from '../content/process-cases.mjs';

const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
  .replace(/ ([:;?!»%])/g, ' $1').replace(/« /g, '« ');

export { processTabs };

// Icône de chaque étape (même ordre que les lignes de content/process-cases.mjs).
const ICONS = {
  genikyc: { kyc: ['document', 'scan', 'search', 'user'], kyb: ['document', 'scan', 'layers', 'search', 'shield'] },
  genirisk: { kyc: ['user', 'globe', 'search', 'payment', 'chart'], kyb: ['user', 'globe', 'layers', 'search', 'payment'] }
};
const RANK = { ok: 0, warn: 1, high: 2 };
const tick = kind => `<span class="procx-tick">${kind === 'ok' ? icon('check') : '!'}</span>`;
const ok = `<i class="procx-ok">${icon('check')}</i>`;

// Visuels des pièces (GeniKYC) : à la collecte, les pièces reçues ; au contrôle documentaire, la pièce
// d’identité (image spécimen) pour le particulier, l’extrait du registre du commerce pour la SARL.
// Ils flottent sur l’écran de dossier pendant leur étape (data-for = index de l’étape).
const DOC_STEPS = { genikyc: [0, 1] };
// Flèches sur la pièce d’identité (repère de l’image 380 × 263, libellés dans une colonne à droite :
// boîte 570 × 263). Départ du libellé (x 392, y), coude à x 372, pointe sur le champ.
const ID_ARROWS = [[52, 331, 81], [90, 327, 93], [128, 332, 112], [166, 202, 175], [214, 324, 217]];
const idAnnotations = (labels, locale) => `<svg class="procx-anno-lines" viewBox="0 0 570 263" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <defs><marker id="procx-arrow-${locale}" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z"/></marker></defs>
            ${ID_ARROWS.map(([y, x, fy]) => `<g><path class="halo" d="M392 ${y}H372L${x} ${fy}"/><path class="ln" d="M392 ${y}H372L${x} ${fy}" pathLength="1" marker-end="url(#procx-arrow-${locale})"/><circle cx="392" cy="${y}" r="2.6"/></g>`).join('')}
          </svg><ul class="procx-anno-labels">${labels.map(l => Array.isArray(l) ? `<li><bdi class="is-long">${esc(l[0])}</bdi><bdi class="is-short">${esc(l[1])}</bdi></li>` : `<li><bdi>${esc(l)}</bdi></li>`).join('')}</ul>`;
function docVisuals(c, rows, tab, locale) {
  const d = c.docs;
  const head = n => { const [step, module, , result, kind] = rows[n]; return `<div class="procx-doc-head"><span class="procx-doc-mod"><bdi>${esc(module)}</bdi></span><b>${esc(step)}</b><span class="procx-res is-${kind}">${esc(result)}</span></div>`; };
  const collect = `<div class="procx-doc is-collect" data-for="0">${head(0)}
          <ul class="procx-tiles">${d.collect[tab].map(([sym, label]) => `<li><span class="procx-paper">${icon(sym)}${ok}</span><span>${esc(label)}</span></li>`).join('')}</ul></div>`;
  const check = tab === 'kyc'
    ? `<div class="procx-doc is-check has-anno" data-for="1">${head(1)}
          <div class="procx-anno" dir="ltr"><div class="procx-card"><img src="/assets/solutions/piece-identite-specimen.jpg" alt="" width="380" height="263" loading="lazy" decoding="async"><span class="procx-frame"></span><span class="procx-tag">${esc(d.specimen)}</span><span class="procx-docscan"></span></div>
          ${idAnnotations(d.idLabels, locale)}</div>
          <ul class="procx-checks">${d.idChecks.map(x => `<li>${icon('check')}<span>${esc(x)}</span></li>`).join('')}</ul></div>`
    : `<div class="procx-doc is-check" data-for="1">${head(1)}
          <div class="procx-rc"><div class="procx-rc-top"><b>${esc(d.rcTitle)}</b><span class="procx-tag">${esc(d.specimen)}</span></div>
            <dl>${d.rcFields.map((f, i) => i === 2 ? `<div><dt>${esc(f)}</dt><dd>${esc(d.rcForm)}</dd></div>` : `<div class="is-checked"><dt>${esc(f)}</dt><dd><i></i></dd>${ok}</div>`).join('')}</dl><span class="procx-docscan"></span></div>
          <p class="procx-note">${icon('shield')}<span>${esc(d.note)}</span></p></div>`;
  return collect + check;
}

export function processTables(locale, product) {
  const tabs = processTabs[product.id];
  if (!tabs) return '';
  const c = cases[locale], data = c[product.id], risk = product.id === 'genirisk';
  const colon = locale === 'fr' ? '\u00a0:' : ':';
  const unit = risk ? c.cols.risk[0] : c.cols.kyc[0];
  // Libellés des niveaux de risque (faible, modéré, élevé), repris des résultats des facteurs.
  const levels = {};
  for (const tab of tabs) for (const [, , , result, kind] of data[tab].rows) levels[kind] ??= result;
  const tabLabel = tab => c.tabs[tab].split(' · ');

  const panel = (tab, i) => {
    const { file, who, rows, decision: [decision, state] } = data[tab];
    const [group] = tabLabel(tab);
    const status = c.status[product.id][tab];
    const final = rows.reduce((max, r) => RANK[r[4]] > RANK[max] ? r[4] : max, 'ok');
    const docSteps = DOC_STEPS[product.id] || [];
    const steps = rows.map(([step, module, what, result, kind], n) => `<li class="procx-step is-${kind}${docSteps.includes(n) ? ' has-doc' : ''}">
            <div class="procx-step-head"><span class="procx-ico" aria-hidden="true">${icon(ICONS[product.id][tab][n] || 'check')}</span><span class="procx-step-t"><small>${esc(unit)} ${n + 1} · <bdi>${esc(module)}</bdi></small><b>${esc(step)}</b></span></div>
            <div class="procx-step-body" id="traitement-${tab}-${n + 1}"><p>${esc(what)}</p><span class="procx-res is-${kind}">${esc(result)}</span></div>
            <span class="procx-bar" aria-hidden="true"><i></i></span>
          </li>`).join('\n          ');
    const uiRows = rows.map(([step, , , result, kind]) => `<li class="is-${kind}" data-kind="${kind}">${tick(kind)}<span>${esc(step)}</span><em class="is-${kind}">${esc(result)}</em><em class="procx-wait">${esc(c.side.pending)}</em></li>`).join('');
    const end = risk
      ? `<p class="procx-ui-label">${esc(c.side.level)}</p>
        <div class="procx-meter lvl-${final}"><span class="procx-scale"><i></i><i></i><i></i><b class="procx-marker"></b></span><span class="procx-level">${['ok', 'warn', 'high'].map(k => `<em class="l-${k}">${esc(levels[k] || '')}</em>`).join('')}</span></div>`
      : `<p class="procx-ui-label">${esc(c.decision)}</p>
        <div class="procx-final is-${state}">${tick(state)}<span>${esc(status)}</span><em class="procx-wait">${esc(c.side.pending)}</em></div>`;
    return `<div class="proc-panel procx-panel${i ? '' : ' is-active'}"${tabs.length > 1 ? ' role="tabpanel"' : ''} id="traitement-panel-${tab}" aria-labelledby="traitement-${tab}">
      <div class="procx-text">
        <p class="procx-kicker">${esc(group)}</p><h3>${esc(who)}</h3>
        <p class="procx-meta"><bdi>${esc(file)}</bdi> · ${esc(c.fictive)}</p>
        <ol class="procx-steps">
          ${steps}
        </ol>
        <p class="procx-decision is-${state}">${icon(state === 'ok' ? 'check' : 'shield')}<span><b>${esc(c.decision)}${colon}</b> ${esc(decision)}</span><span class="procx-bar" aria-hidden="true"><i></i></span></p>
      </div>
      <div class="procx-visual" aria-hidden="true"><figure class="procx-ui">
        <div class="procx-ui-head"><span class="procx-live"><i></i><bdi>${esc(file)}</bdi></span><b>${esc(who)}</b><span class="procx-ui-chip">${esc(group)}</span></div>
        <div class="procx-progress"><span>${esc(risk ? c.side.factors : c.side.steps)}</span><b><span class="procx-count">${rows.length}</span> / ${rows.length}</b><span class="procx-track"><i></i></span></div>
        <ul class="procx-rows">${uiRows}</ul>
        ${end}
        <p class="procx-ui-foot">${esc(c.fictive)}</p><span class="procx-scan"></span>
      </figure>${docSteps.length ? docVisuals(c, rows, tab, locale) : ''}</div>
    </div>`;
  };

  return `<section class="band proc-cases${risk ? ' is-risk' : ''}" id="traitement"><div class="wrap"><div class="procx">
    <header class="procx-head"><p class="eyebrow">${esc(c.eyebrow)}</p><h2>${esc(data.title)}</h2><p>${esc(data.intro)}</p></header>
    ${tabs.length > 1 ? `<div class="procx-tabs${singleView[product.id] ? ' is-single' : ''}" role="tablist">${tabs.map((tab, i) => {
      const [small, label] = tabLabel(tab);
      return `<button type="button" role="tab" class="procx-tab${i ? '' : ' is-active'}" id="traitement-${tab}" aria-controls="traitement-panel-${tab}" aria-selected="${i ? 'false' : 'true'}" tabindex="${i ? '-1' : '0'}"><small>${esc(small)}</small><span>${esc(label)}</span></button>`;
    }).join('')}</div>` : `<div class="procx-tabs is-single"><p class="procx-single" id="traitement-${tabs[0]}"><small>${esc(tabLabel(tabs[0])[0])}</small><span>${esc(tabLabel(tabs[0])[1])}</span></p></div>`}
    ${tabs.map(panel).join('\n    ')}
  </div></div></section>`;
}
