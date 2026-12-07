import visualLabels from '../content/visuals.mjs';
// Blocs « fonctionnalités » illustrés des fiches produits : texte d’un côté, illustration
// de l’autre, en alternance. Illustrations en HTML/CSS et SVG, sans style en ligne (CSP).
import blocks from '../content/blocks.mjs';
import { icon } from './icons.mjs';

const esc = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const pct = (locale, n) => locale === 'fr' ? `${n} %` : `${n}%`;
const chip = (kind, text) => `<span class="pv-chip ${kind}">${esc(text)}</span>`;
// Les noms en écriture arabe gardent leur langue, même sur une page en français ou en anglais.
const name = (value, locale) => /[؀-ۿ]/.test(value) && locale !== 'ar'
  ? `<bdi lang="ar" dir="rtl">${esc(value)}</bdi>` : `<bdi>${esc(value)}</bdi>`;
const meter = value => `<svg class="pv-meter" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><rect class="track" width="100" height="10"/><rect class="fill" width="${value}" height="10"/></svg>`;

const visuals = {
  groups: (v, locale) => `<div class="fbv-groups">${v.groups.map(([kind, title, items]) => `<div class="fbv-group is-${kind}">
      <p class="pv-label">${esc(title)}</p><ul>${items.map(([label, detail, state, tone]) => `<li><b>${name(label, locale)}</b><span>${esc(detail)}</span>${chip(tone, state)}</li>`).join('')}</ul></div>`).join('')}</div>`,

  compare: (v, locale) => {
    const variants = (v.variants ?? []).map(([label, list]) => `<div class="fbv-variants"><span class="fbv-key">${esc(label)}</span>${list.map(n => `<span class="fbv-name">${name(n, locale)}</span>`).join('')}</div>`).join('');
    return `<p class="pv-label">${esc(v.title)}</p>${variants}
      <table class="pv-table fbv-compare">${v.rows.map(([label, score, result, tone]) => `<tr><th scope="row">${esc(label)}</th>
        <td>${score ? `${meter(score)}<bdi>${pct(locale, score)}</bdi>` : ''}</td><td>${chip(tone, result)}</td></tr>`).join('')}</table>
      <p class="fbv-result is-${v.resultKind}">${icon('bell')}${esc(v.result)}</p>`;
  },

  timeline: (v, locale, kinds) => `<ol class="fbv-timeline">${v.steps.map(([time, actor, text, kind, note]) => `<li class="is-${kind}"><time>${esc(time)}</time>
      <div><b>${name(actor, locale)}</b><span>${esc(text)}</span>${note ? `<em>${icon('check')}${esc(note)}</em>` : ''}</div>${chip(kind === 'human' ? 'ok' : 'muted', kinds[kind])}</li>`).join('')}</ol>`,

  pipeline: v => `<ol class="fbv-pipeline">${v.steps.map(([symbol, label, meta, alert]) => `<li${alert ? ' class="is-alert"' : ''}><span class="icon-box">${icon(symbol)}</span>
      <b>${esc(label)}</b><small>${esc(meta)}</small></li>`).join('')}</ol>`,

  checklist: v => `<div class="pv-head"><b>${esc(v.title)}</b>${chip('warn', v.progress)}</div>
    <ul class="pv-list fbv-check">${v.items.map(([label, tone, state]) => `<li>${icon(tone === 'ok' ? 'check' : tone === 'danger' ? 'document' : 'bell')}<span>${esc(label)}</span>${chip(tone, state)}</li>`).join('')}</ul>`,

  bars: v => `<div class="pv-head"><b>${esc(v.title)}</b>${chip('warn', v.level)}</div>
    <ul class="pv-bars fbv-bars">${v.rows.map(([label, value]) => `<li class="${value < 0 ? 'is-neg' : ''}"><span>${esc(label)}</span>${meter(Math.abs(value) * 4)}<bdi dir="ltr">${value > 0 ? '+' : ''}${value}</bdi></li>`).join('')}</ul>`,

  counts: v => `<p class="pv-label">${esc(v.title)}</p>
    <div class="pv-queue pv-queue-4">${v.tiles.map(([label, value, tone]) => `<div class="${tone === 'warn' ? 'is-late' : ''}"><span>${esc(label)}</span><b>${esc(value)}</b></div>`).join('')}</div>
    <div class="pv-card"><p class="pv-label">${esc(v.rowsTitle)}</p><ul class="pv-list">${v.rows.map(([label, value, tone]) => `<li>${icon('bank')}<span>${esc(label)}</span>${chip(tone, value)}</li>`).join('')}</ul></div>`
};

export function blockVisual(locale, id, index, label) {
  const b = blocks[locale];
  const block = b[id][index];
  return `<div class="fbv"><div class="dash-bar"><span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span><span dir="ltr">GENI / ${esc(label)}</span>${icon('lock')}</div>
    <div class="fbv-body">${visuals[block.visual](block.data, locale, b.kinds)}</div></div>`;
}

export const tagline = (locale, id) => blocks[locale]?.taglines?.[id] ?? '';
export const hasBlocks = (locale, id) => Boolean(blocks[locale]?.[id]);

const symbols = { genikyc: 'identity', geniocr: 'scan', genifraud: 'shield', geniscreen: 'search', genirisk: 'chart', genirevision: 'calendar', geniaml: 'pulse' };
const names = { genikyc: 'GeniKYC', geniocr: 'GeniOCR', genifraud: 'GeniFraud', geniscreen: 'GeniScreen', genirisk: 'GeniRisk', genirevision: 'GeniRevision', geniaml: 'GeniAML' };
// Un bloc illustré : texte et points à gauche, capture (données fictives) à droite.
export function featureBlock(locale, id, block, reversed = false, label = '') {
  const b = blocks[locale];
  return `<article class="feature-block${reversed ? ' is-reversed' : ''}">
      <div class="fb-text"><h3>${esc(block.title)}</h3><p>${esc(block.text)}</p>
        <ul class="check-list">${block.points.map(point => `<li>${icon('check')}${esc(point)}</li>`).join('')}</ul></div>
      <div class="fbv"><header class="pv-cardhead fbv-head"><h4>${esc(visualLabels[locale].deck[id]?.[0] ?? label)}</h4><p dir="ltr">${esc(names[id] ?? label)}</p></header><span class="pv-node fbv-node" aria-hidden="true">${icon(symbols[id] ?? 'layers')}</span>
        <div class="fbv-body">${visuals[block.visual](block.data, locale, b.kinds)}</div></div>
    </article>`;
}

export const blockCaption = locale => `<p class="pv-caption"><span class="indicator"></span>${esc(blocks[locale].caption)}</p>`;

export function featureBlocks(locale, id, label) {
  return `<div class="feature-blocks">${blocks[locale][id].map((block, i) => featureBlock(locale, id, block, i % 2 === 1, label)).join('')}</div>
    ${blockCaption(locale)}`;
}

// Bandeau des listes filtrées, en haut de la fiche GeniScreen.
export const listStrip = (locale, id) => {
  const lists = id === 'geniscreen' && blocks[locale].lists;
  return lists ? `<div class="list-strip"><p>${icon('shield')}${esc(lists.label)}</p><ul>${lists.names.map(n => `<li>${esc(n)}</li>`).join('')}</ul></div>` : '';
};
