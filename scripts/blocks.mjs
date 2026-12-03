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
  lists: (v, locale) => `<div class="fbv-groups">${v.groups.map(([kind, title, items]) => `<div class="fbv-group is-${kind}">
      <p class="pv-label">${esc(title)}</p><ul>${items.map(([label, detail]) => `<li><b>${name(label, locale)}</b><span>${esc(detail)}</span>${chip('ok', v.updated)}</li>`).join('')}</ul></div>`).join('')}</div>`,

  matching: (v, locale) => {
    const kinds = ['ok', 'danger', 'muted'];
    const variants = (label, list) => `<div class="fbv-variants"><span class="fbv-key">${esc(label)}</span>${list.map(n => `<span class="fbv-name">${name(n, locale)}</span>`).join('')}</div>`;
    return `<p class="pv-label">${esc(v.title)}</p>${variants(v.firstLabel, v.first)}${variants(v.lastLabel, v.last)}
      <table class="pv-table fbv-compare">${v.rows.map(([label, score, result], i) => `<tr><th scope="row">${esc(label)}</th>
        <td>${score ? `${meter(score)}<bdi>${pct(locale, score)}</bdi>` : ''}</td><td>${chip(kinds[i], result)}</td></tr>`).join('')}</table>
      <p class="fbv-result">${icon('bell')}${esc(v.result)}</p>`;
  },

  decision: (v, locale) => `<ol class="fbv-timeline">${v.steps.map(([time, actor, text, kind], i) => `<li class="is-${kind}"><time>${esc(time)}</time>
      <div><b>${name(actor, locale)}</b><span>${esc(text)}</span>${i === 1 ? `<em>${icon('check')}${esc(v.reason)}</em>` : ''}</div>${chip(kind === 'human' ? 'ok' : 'muted', v.kinds[kind])}</li>`).join('')}</ol>`,

  rescreen: v => `<ol class="fbv-pipeline">${v.steps.map(([symbol, label, meta]) => `<li><span class="icon-box">${icon(symbol)}</span>
      <b>${esc(label)}</b><small>${esc(meta)}</small></li>`).join('')}</ol>`
};

export const hasBlocks = (locale, id) => Boolean(blocks[locale]?.[id]);

export function featureBlocks(locale, id, label) {
  const b = blocks[locale];
  return `<div class="feature-blocks">${b[id].map((block, i) => `<article class="feature-block${i % 2 ? ' is-reversed' : ''}">
      <div class="fb-text"><h3>${esc(block.title)}</h3><p>${esc(block.text)}</p>
        <ul class="check-list">${block.points.map(point => `<li>${icon('check')}${esc(point)}</li>`).join('')}</ul></div>
      <div class="fbv"><div class="dash-bar"><span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span><span dir="ltr">GENI / ${esc(label)}</span>${icon('lock')}</div>
        <div class="fbv-body">${visuals[block.visual](b.visuals[block.visual], locale)}</div></div>
    </article>`).join('')}</div>
    <p class="pv-caption"><span class="indicator"></span>${esc(b.caption)}</p>`;
}
