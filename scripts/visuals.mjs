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

function points(v, id) {
  const [title, desc, items] = v.points[id];
  return `<figure class="pv pv-${id} pv-points">
    <div class="pts-card"><header class="pv-cardhead"><h3>${esc(title)}</h3><p>${esc(desc)}</p></header>
      <ol class="pts">${items.map(([symbol, name, text]) => `<li><span class="pts-node" aria-hidden="true">${icon(symbol)}</span><div><h4>${esc(name)}</h4><p>${esc(text)}</p></div></li>`).join('')}</ol></div>
    <span class="pv-node" aria-hidden="true">${icon(v.deck[id][2])}</span>
    <figcaption><span class="indicator"></span>${esc(v.caption)}</figcaption>
  </figure>`;
}

function revisionStack(v) {
  const r = v.revision3, g = v.genirevision;
  const tiles = `<ul class="stk-tiles">${g.counts.map((label, i) => `<li class="${['', '', 'is-warn', 'is-ok'][i]}"><small>${esc(label)}</small><b>${[6, 12, 4, 20][i]}</b></li>`).join('')}</ul>`;
  const rows = `<ul class="stk-tasks">${g.rows.map(([file, reason, when]) => `<li><span class="stk-dot" aria-hidden="true"></span><bdi>${esc(file)}</bdi><span class="stk-sub">${esc(reason)}</span><span class="pv-chip ${when.match(/\d/) ? 'muted' : 'warn'}">${esc(when)}</span></li>`).join('')}</ul>`;
  const bars = `<ul class="stk-bars">${r.agencies.map(([name, done, total]) => `<li><span>${esc(name)}</span><svg viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true"><rect class="bg" width="100" height="8" rx="4"/><rect class="fg" width="${Math.round(done / total * 100)}" height="8" rx="4"/></svg><b><bdi>${done} / ${total}</bdi></b></li>`).join('')}</ul>`;
  const extras = [tiles, rows, bars], symbols = ['calendar', 'bell', 'chart'];
  const cards = r.cards.map(([title, desc, value, unit, note], i) => `<article class="stk-card stk-${i + 1}"><header><h3>${esc(title)}</h3><p>${esc(desc)}</p></header>
      <p class="stk-figure"><b>${esc(value)}</b> <span>${esc(unit)}</span><small>${esc(note)}</small></p>${extras[i]}</article>
    <span class="stk-node stk-node-${i + 1}" aria-hidden="true">${icon(symbols[i])}</span>`).join('');
  return `<figure class="pv pv-genirevision stack pv-stack3" aria-label="${esc(r.cards[0][0])}">
    <svg class="stk-links" viewBox="0 0 1000 980" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M500 30 C640 10 760 140 740 294"/><path d="M740 294 C800 420 960 400 990 549"/></svg>
    ${cards}
    <p class="stk-kpi stk-kpi-1"><small>${esc(r.kpis[0][0])}</small><b>${esc(r.kpis[0][1])}</b></p>
    <p class="stk-kpi stk-kpi-2"><small>${esc(r.kpis[1][0])}</small><b>${esc(r.kpis[1][1])}</b></p>
    <figcaption><span class="indicator"></span>${esc(v.caption)}</figcaption>
  </figure>`;
}

function amlImage(v) {
  const a = v.amlImg;
  const heights = [22, 30, 18, 26, 34, 20, 28, 24, 31, 19, 27, 35, 23, 29, 21, 33, 25, 30, 18, 26, 32, 22, 28, 24, 30, 27, 96, 132, 118, 150];
  const bars = heights.map((h, i) => `<rect class="${i >= 26 ? 'spike' : ''}" x="${i * 20 + 4}" y="${200 - h}" width="12" height="${h}" rx="2"/>`).join('');
  return `<figure class="pv pv-geniaml pv-aml">
    <div class="aml-card"><header class="pv-cardhead"><h3>${esc(a.title)}</h3><p>${esc(a.desc)}</p></header>
      <div class="aml-screen"><p class="aml-top"><bdi>${esc(a.client)}</bdi><span class="aml-live"><i></i>${esc(a.alert[0])}</span></p>
        <svg class="aml-chart" viewBox="0 0 600 210" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <g class="grid"><line x1="0" y1="50" x2="600" y2="50"/><line x1="0" y1="100" x2="600" y2="100"/><line x1="0" y1="150" x2="600" y2="150"/><line x1="0" y1="200" x2="600" y2="200"/></g>
          <rect class="band" x="0" y="160" width="600" height="26"/><line class="profile" x1="0" y1="173" x2="600" y2="173"/>${bars}
          <circle class="marker" cx="586" cy="44" r="9"/><circle class="marker-core" cx="586" cy="44" r="4"/></svg>
        <p class="aml-legend"><span><i class="l-bar"></i>${esc(a.legend[0])}</span><span><i class="l-profile"></i>${esc(a.legend[1])}</span></p></div>
      <p class="aml-alert">${icon('bell')}<span><b>${esc(a.alert[0])}</b>${esc(a.alert[1])}</span></p>
      <ul class="aml-facts">${a.facts.map(([k, val]) => `<li><small>${esc(k)}</small><b>${esc(val)}</b></li>`).join('')}</ul></div>
    <span class="pv-node" aria-hidden="true">${icon('pulse')}</span>
    <p class="stk-kpi pv-kpi aml-roadmap"><small>GeniAML</small><b>${esc(a.roadmap)}</b></p>
    <figcaption><span class="indicator"></span>${esc(v.caption)}</figcaption>
  </figure>`;
}

function fraudVideo(v) {
  const f = v.fraudVideo;
  return `<figure class="pv pv-genifraud pv-video"><div class="video-frame"><video autoplay muted loop playsinline controls preload="metadata" poster="/assets/video/genifraud-poster.jpg" aria-label="${esc(f.label)}">
      <source src="/assets/video/genifraud-fr.mp4" type="video/mp4"></video></div>
    <figcaption><span class="indicator"></span>${esc(f.note)}</figcaption></figure>`;
}

// GeniScreen : radar des sources confrontées au dossier client.
export function screenRadar(locale, accent = false) {
  const r = labels[locale].screenRadar;
  const cx = 450, cy = 330, R = [80, 150, 215, 280];
  const spots = [[0, 215], [45, 215], [90, 215], [135, 215], [180, 215], [225, 215], [270, 215], [315, 215]];
  const node = ([deg, rad], [title, sub], i) => {
    const a = (deg - 90) * Math.PI / 180, x = cx + rad * Math.cos(a), y = cy + rad * Math.sin(a);
    const side = Math.abs(x - cx) < 5 ? 'middle' : x > cx ? 'start' : 'end';
    const anchor = locale === 'ar' && side !== 'middle' ? (side === 'start' ? 'end' : 'start') : side;
    const tx = side === 'middle' ? x : x + (side === 'start' ? 16 : -16);
    const ty = side === 'middle' ? (y < cy ? y - 56 : y + 40) : (y < cy - 5 ? y - 16 : y > cy + 5 ? y - 16 : y - 10);
    return `<g class="rd-node${i === 7 ? ' is-soon' : ''}"><circle class="rd-halo" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="14"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7.5"/>
      <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="${anchor}" class="rd-title">${esc(title)}</text><text x="${tx.toFixed(1)}" y="${(ty + 31).toFixed(1)}" text-anchor="${anchor}" class="rd-sub">${esc(sub)}</text></g>`;
  };
  return `<section class="band screen-radar${accent ? ' is-accent' : ''}"><div class="wrap rd-layout">
    <div class="rd-text"><p class="eyebrow">${esc(r.eyebrow)}</p><h2>${esc(r.title)}</h2><p>${esc(r.intro)}</p><p class="rd-note">${esc(r.note)}</p></div>
    <figure class="rd-figure"><svg viewBox="-240 0 1380 660" role="img" aria-label="${esc(r.title)}" direction="${locale === 'ar' ? 'rtl' : 'ltr'}">
      <defs><linearGradient id="rd-sweep" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3cc9ad" stop-opacity="0"/><stop offset="1" stop-color="#3cc9ad" stop-opacity=".35"/></linearGradient></defs>
      <g class="rd-sweep"><path d="M${cx} ${cy} L${cx} ${cy - R[3]} A${R[3]} ${R[3]} 0 0 1 ${(cx + R[3] * Math.sin(Math.PI / 4)).toFixed(1)} ${(cy - R[3] * Math.cos(Math.PI / 4)).toFixed(1)} Z" fill="url(#rd-sweep)"/></g>
      <g class="rd-rings">${R.map(rad => `<circle cx="${cx}" cy="${cy}" r="${rad}"/>`).join('')}<line x1="${cx - R[3]}" y1="${cy}" x2="${cx + R[3]}" y2="${cy}"/><line x1="${cx}" y1="${cy - R[3]}" x2="${cx}" y2="${cy + R[3]}"/></g>
      ${spots.map((spot, i) => node(spot, r.nodes[i], i)).join('')}
      <circle class="rd-core" cx="${cx}" cy="${cy}" r="78"/><text class="rd-core-t" x="${cx}" y="${cy - 6}" text-anchor="middle">${esc(r.center[0])}</text><text class="rd-core-t" x="${cx}" y="${cy + 18}" text-anchor="middle">${esc(r.center[1])}</text>
      <text class="rd-core-s" x="${cx}" y="${cy + 40}" text-anchor="middle">${esc(r.center[2])}</text>
    </svg><ul class="rd-list">${r.nodes.map(([title, sub], i) => `<li class="${i === 7 ? 'is-soon' : ''}"><b>${esc(title)}</b><span>${esc(sub)}</span></li>`).join('')}</ul></figure></div></section>`;
}

export function productVisual(locale, id) {
  const v = labels[locale];
  return { genikyc: kyc, geniocr: ocr, genifraud: fraudVideo, geniscreen: v2 => points(v2, 'geniscreen'), genirisk: v2 => points(v2, 'genirisk'), genirevision: revisionStack, geniaml: amlImage }[id](v, locale);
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
