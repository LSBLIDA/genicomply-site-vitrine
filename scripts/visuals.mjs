// Maquettes d’écran des fiches produits (données fictives), section « Bénéficiaires effectifs »
// et démo de scan documentaire. Le HTML rendu affiche l’état final sans JavaScript ;
// public/assets/site.js ajoute l’animation du scan et le seuil réglable.
import labels from '../content/visuals.mjs';
import { icon } from './icons.mjs';

const esc = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const pct = (locale, n) => locale === 'fr' ? `${n} %` : `${n}%`;
const chip = (kind, text) => `<span class="pv-chip ${kind}">${esc(text)}</span>`;
// Barre de mesure en SVG : pas d’attribut de style en ligne, que la CSP du site bloque.
const meter = (value, mark) => `<svg class="pv-meter" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><rect class="track" width="100" height="10"/><rect class="fill" width="${value}" height="10"/>${mark === undefined ? '' : `<line class="mark" x1="${mark}" x2="${mark}" y1="-5" y2="15"/>`}</svg>`;

function frame(v, id, label, body, attrs = '') {
  const [title, desc, symbol, kpiLabel, kpiValue] = v.deck[id];
  return `<figure class="pv pv-${id} pv-deck"${attrs}>
    <svg class="pv-link" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M92 4 C100 30 98 60 88 96"/></svg>
    <div class="pv-window"><header class="pv-cardhead"><h3>${esc(title)}</h3><p>${esc(desc)}</p></header>
    <div class="pv-body">${body}</div></div>
    <span class="pv-node" aria-hidden="true">${icon(symbol)}</span>
    <p class="stk-kpi pv-kpi"><small>${esc(kpiLabel)}</small><b>${esc(kpiValue)}</b></p>
    <figcaption><span class="indicator"></span>${esc(v.caption)}</figcaption>
  </figure>`;
}

function kyc(v) {
  const k = v.genikyc;
  const docs = k.items.map((item, i) => {
    const state = i === k.items.length - 1 ? 'missing' : 'ok';
    return `<li>${icon(state === 'ok' ? 'check' : 'bell')}<span>${esc(item)}</span>${chip(state === 'ok' ? 'ok' : 'warn', v.state[state])}</li>`;
  }).join('');
  const steps = k.steps.map((step, i) => {
    const state = ['done', 'current', 'todo'][i];
    return `<li class="is-${state}"><i aria-hidden="true"></i><span>${esc(step)}</span><small>${esc(v.state[state])}</small></li>`;
  }).join('');
  return frame(v, 'genikyc', 'KYC', `<div class="pv-head"><div><b>${esc(k.title)}</b><small>${esc(k.subtitle)}</small></div>${chip('warn', k.progress)}</div>
    <div class="pv-cols"><div class="pv-card"><p class="pv-label">${esc(k.docs)}</p><ul class="pv-list">${docs}</ul></div>
    <div class="pv-stack"><div class="pv-card"><p class="pv-label">${esc(k.flow)}</p><ol class="pv-steps">${steps}</ol></div>
      <div class="pv-card pv-kv"><span>${esc(k.ubo)}</span><b>${esc(k.uboValue)}</b></div>
      <div class="pv-card pv-kv"><span>${esc(k.next)}</span><b>${esc(k.nextValue)}</b></div></div></div>`);
}

function ocr(v, locale) {
  const o = v.geniocr;
  const values = locale === 'ar'
    ? ['ب•••••', 'ك•••', 'B•••••', '12/04/19••', '10•• ••• •42', 'ا•••']
    : ['B•••••', 'K•••', 'ب•••••', '12/04/19••', '10•• ••• •42', 'A•••'];
  const confidence = [98, 97, 95, 96, 71, 88];
  const rows = o.rows.map((label, i) => {
    const low = confidence[i] < 80;
    return `<tr class="${low ? 'is-low' : ''}"><th scope="row">${esc(label)}</th><td><bdi>${esc(values[i])}</bdi></td>
      <td>${meter(confidence[i])}<bdi>${pct(locale, confidence[i])}</bdi></td>
      <td>${chip(low ? 'warn' : 'ok', low ? o.check : o.ok)}</td></tr>`;
  }).join('');
  return frame(v, 'geniocr', 'OCR', `<div class="pv-head"><b>${esc(o.title)}</b></div>
    <div class="pv-cols pv-cols-doc"><div class="pv-card"><p class="pv-label">${esc(o.source)}</p>${idCard('', ['', '', '', ''], [])}</div>
    <div class="pv-card"><p class="pv-label">${esc(o.fields)} · ${esc(o.confidence)}</p><table class="pv-table">${rows}</table></div></div>`);
}

// Pièce d’identité générique (aucune reproduction d’un document réel).
function idCard(title, fields, flags, specimen = '') {
  const flagged = (index, body) => {
    const own = flags.filter(([target]) => target === index).map(([, n]) => n);
    return own.length ? `<span class="scan-target is-flagged" data-flags="${own.join(' ')}">${body}${own.map(n => `<b class="scan-badge">${n}</b>`).join('')}</span>` : body;
  };
  const lines = fields.map((label, i) => `<div class="idcard-line">${label ? `<span>${esc(label)}</span>` : ''}${flagged(i, `<i class="idcard-value w${i}"></i>`)}</div>`).join('');
  return `<div class="idcard">${title ? `<div class="idcard-head">${esc(title)}</div>` : '<div class="idcard-head"></div>'}
    <div class="idcard-main">${flagged('photo', `<span class="idcard-photo" aria-hidden="true"><svg viewBox="0 0 40 48"><circle cx="20" cy="17" r="8"/><path d="M5 46c1-11 8-16 15-16s14 5 15 16"/></svg></span>`)}
    <div class="idcard-lines">${lines}</div></div>
    ${specimen ? `<span class="idcard-specimen" aria-hidden="true">${esc(specimen)}</span>` : ''}<span class="scan-line" aria-hidden="true"></span></div>`;
}

function fraud(v) {
  const f = v.genifraud;
  // Chaque contrôle signalé allume un repère numéroté sur la pièce.
  const targets = [[3, 1], [3, 2], [2, 3], ['photo', 4]];
  let n = 0;
  const checks = f.checks.map(([label, result], i) => {
    const number = result === 'flag' ? ++n : '';
    return `<li class="is-done is-${result}" data-step="${i}"><span class="scan-num">${number || icon('check')}</span><span>${esc(label)}</span>
      <span class="scan-state">${chip('muted state-pending', f.pending)}${chip('ok state-ok', f.okLabel)}${chip('danger state-flag', f.flagLabel)}</span></li>`;
  }).join('');
  return frame(v, 'genifraud', 'FRAUD', `<div class="scan-body"><div class="scan-doc">${idCard(f.card, f.cardFields, targets, f.specimen)}
      <p class="scan-status" aria-live="polite"><span class="scan-running">${esc(f.scanning)}</span></p></div>
    <div class="scan-panel"><p class="pv-label">${esc(f.title)}</p><ol class="scan-checks">${checks}</ol>
      <div class="scan-result"><b>${esc(f.result)}</b>${chip('danger', f.priority)}</div>
      <div class="pv-actions">${f.actions.map((a, i) => `<span class="pv-btn${i === 1 ? ' primary' : ''}">${esc(a)}</span>`).join('')}</div>
      <p class="scan-note">${esc(f.note)}</p>
      <button type="button" class="scan-replay" data-scan-replay hidden>${icon('scan')}${esc(f.replay)}</button></div></div>`, ' data-scan');
}

function screen(v, locale) {
  const s = v.geniscreen;
  const kinds = ['warn', 'ok', 'warn'];
  return frame(v, 'geniscreen', 'SCREEN', `<div class="pv-head"><b>${esc(s.title)}</b>${chip('warn', s.status)}</div>
    <div class="pv-queue">${s.queue.map(([label, count]) => `<div><span>${esc(label)}</span><b>${count}</b></div>`).join('')}</div>
    <div class="pv-sources"><span class="pv-label">${esc(s.sources)}</span>${s.sourceNames.map(name => chip('ok', name)).join('')}</div>
    <div class="pv-card"><div class="pv-pair"><div><span class="pv-label">${esc(s.client)}</span><b><bdi>K. B•••••</bdi></b></div>
      <div class="pv-sim"><span>${esc(s.similarity)}</span><b><bdi>${pct(locale, 87)}</bdi></b></div>
      <div><span class="pv-label">${esc(s.entry)}</span><b><bdi>K. B•••••i</bdi></b><small>${esc(s.list)}</small></div></div>
      <table class="pv-table">${s.rows.map(([label, result], i) => `<tr><th scope="row">${esc(label)}</th><td>${chip(kinds[i], result)}</td></tr>`).join('')}</table>
      <div class="pv-actions">${s.actions.map((a, i) => `<span class="pv-btn${i ? ' primary' : ''}">${esc(a)}</span>`).join('')}</div></div>`);
}

function risk(v, locale) {
  const r = v.genirisk;
  const values = [20, 18, 12, 9, 0, 0, -5];
  const bars = r.rows.map((label, i) => `<li class="${values[i] < 0 ? 'is-neg' : ''}"><span>${esc(label)}</span>
    ${meter(Math.abs(values[i]) * 5)}<bdi>${values[i] > 0 ? '+' : ''}${values[i]}</bdi></li>`).join('');
  return frame(v, 'genirisk', 'RISK', `<div class="pv-head"><b>${esc(r.title)}</b><small>${esc(r.version)}</small></div>
    <div class="pv-cols"><div class="pv-card pv-score"><p><b class="pv-big"><bdi>54</bdi></b><span>/100</span></p><p class="pv-level">${esc(r.level)}</p>
      <svg class="pv-gauge" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><rect class="low" width="40" height="10"/><rect class="mid" x="40" width="35" height="10"/><rect class="high" x="75" width="25" height="10"/><line class="mark" x1="54" x2="54" y1="-6" y2="16"/></svg><div class="pv-scale">${r.scale.map(s => `<span>${esc(s)}</span>`).join('')}</div></div>
    <div class="pv-card"><p class="pv-label">${esc(r.factors)}</p><ul class="pv-bars">${bars}</ul></div></div>`);
}

function revision(v) {
  const r = v.genirevision;
  const counts = [6, 12, 4, 20];
  return frame(v, 'genirevision', 'REVISION', `<div class="pv-head"><b>${esc(r.title)}</b></div>
    <div class="pv-queue pv-queue-4">${r.counts.map((label, i) => `<div class="${i === 2 ? 'is-late' : ''}"><span>${esc(label)}</span><b>${counts[i]}</b></div>`).join('')}</div>
    <div class="pv-card"><p class="pv-label">${esc(r.list)}</p><ul class="pv-list">${r.rows.map(([file, reason, due], i) =>
      `<li>${icon('document')}<span><bdi>${esc(file)}</bdi> · ${esc(reason)}</span>${chip(i === 1 ? 'warn' : 'muted', due)}</li>`).join('')}</ul></div>`);
}

function aml(v) {
  const a = v.geniaml;
  const series = [22, 25, 21, 27, 24, 26, 23, 28, 25, 24, 27, 22, 26, 25, 29, 24, 23, 27, 26, 25, 28, 24, 26, 23, 27, 25, 26, 24, 27, 92];
  const points = series.map((y, i) => `${(i * 300 / 29).toFixed(1)},${(78 - y * 0.75).toFixed(1)}`).join(' ');
  return frame(v, 'geniaml', 'AML', `<div class="pv-head"><b>${esc(a.title)}</b>${chip('muted', a.roadmap)}</div>
    <div class="pv-card"><p class="pv-label">${esc(a.chart)}</p><div class="pv-chart" dir="ltr"><svg viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true">
      <line x1="0" y1="59" x2="300" y2="59" class="avg"/><polyline points="${points}"/><circle cx="300" cy="${(78 - 92 * 0.75).toFixed(1)}" r="4"/></svg></div>
      <p class="pv-rule">${icon('bell')}${esc(a.rule)}</p></div>
    <div class="pv-queue">${a.facts.map(([label, value]) => `<div><span>${esc(label)}</span><b>${esc(value)}</b></div>`).join('')}</div>`);
}

export function productVisual(locale, id) {
  const v = labels[locale];
  return { genikyc: kyc, geniocr: ocr, genifraud: fraud, geniscreen: screen, genirisk: risk, genirevision: revision, geniaml: aml }[id](v, locale);
}

// Structure de détention fictive : la détention effective est calculée ici, pas saisie.
const ownership = { a: 35, b: 50, e: 15, viaB: { c: 60, d: 40 } };
export const uboThreshold = 25; // Seuil de référence cité par le GAFI (note interprétative de la R.24), paramétrable.

export function uboSection(locale) {
  const u = labels[locale].ubo;
  const people = [
    ['a', ownership.a, u.direct, 'clear'],
    ['c', ownership.b * ownership.viaB.c / 100, u.indirect, 'pep'],
    ['d', ownership.b * ownership.viaB.d / 100, u.indirect, 'clear'],
    ['e', ownership.e, u.direct, 'clear']
  ];
  const isUbo = share => share >= uboThreshold;
  const count = people.filter(([, share]) => isUbo(share)).length;
  const summary = u.summary[Math.min(count, 2)].replace('{n}', count).replace('{t}', pct(locale, uboThreshold).replace(/ ?%$/, ''));
  const node = (id, share, extra = '') => {
    const person = people.find(([p]) => p === id);
    return `<div class="ubo-node${person ? ' person' : ''}${person && isUbo(person[1]) ? ' is-ubo' : ''}"${person ? ` data-person="${id}"` : ''}>
      ${icon(person ? 'identity' : 'bank')}<span>${esc(u.names[id])}</span><b><bdi>${pct(locale, share)}</bdi></b>${extra}</div>`;
  };
  const effective = id => {
    const share = people.find(([p]) => p === id)[1];
    return `<small class="ubo-eff">→ <bdi>${pct(locale, share)}</bdi></small>`;
  };
  const tree = `<div class="ubo-root">${icon('bank')}<span>${esc(u.company)}</span></div>
    <ul class="ubo-tree"><li>${node('a', ownership.a)}</li>
      <li><div class="ubo-node holding">${icon('layers')}<span>${esc(u.names.b)}</span><b><bdi>${pct(locale, ownership.b)}</bdi></b></div>
        <ul class="ubo-tree"><li>${node('c', ownership.viaB.c, effective('c'))}</li><li>${node('d', ownership.viaB.d, effective('d'))}</li></ul></li>
      <li>${node('e', ownership.e)}</li></ul>`;
  const list = people.map(([id, share, path, screening]) => `<li class="ubo-person${isUbo(share) ? ' is-ubo' : ''}" data-person="${id}" data-share="${share}">
      <div class="ubo-row"><b>${esc(u.names[id])}</b><span>${esc(path)}</span></div>
      <div class="ubo-bar">${meter(share, uboThreshold)}<bdi>${pct(locale, share)}</bdi></div>
      <div class="ubo-tags">${chip('ok ubo-yes', u.isUbo)}${chip('muted ubo-no', u.below)}${chip(screening === 'pep' ? 'warn ubo-screen' : 'ok ubo-screen', u.screening[screening])}</div></li>`).join('');
  return `<section class="band ubo" id="beneficiaires"><div class="wrap">
    <header class="section-intro"><p class="eyebrow">${esc(u.eyebrow)}</p><h2>${esc(u.title)}</h2><p>${esc(u.intro)}</p></header>
    <div class="ubo-explorer" data-ubo data-locale="${locale}" data-summary='${esc(JSON.stringify(u.summary))}'>
      <div class="ubo-panel"><p class="pv-label">${esc(u.tree)}</p>${tree}
        <ul class="check-list ubo-points">${u.points.map(p => `<li>${icon('check')}${esc(p)}</li>`).join('')}</ul></div>
      <div class="ubo-panel"><p class="pv-label">${esc(u.result)}</p>
        <div class="ubo-threshold" data-ubo-control hidden><label for="ubo-threshold-${locale}">${esc(u.threshold)}</label>
          <input type="range" id="ubo-threshold-${locale}" min="10" max="50" step="5" value="${uboThreshold}">
          <output for="ubo-threshold-${locale}"><bdi>${pct(locale, uboThreshold)}</bdi></output><small>${esc(u.thresholdNote)}</small></div>
        <p class="ubo-summary" data-ubo-summary aria-live="polite">${esc(summary)}</p>
        <ul class="ubo-people">${list}</ul></div>
    </div>
    <p class="pv-caption"><span class="indicator"></span>${esc(labels[locale].caption)}</p>
  </div></section>`;
}
