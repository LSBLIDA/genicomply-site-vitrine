// Fiche GeniKYC : contenus propres à deux segments de la banque.
// Corporate : cas d’une SARL, parcours et chaîne de détention. Correspondants bancaires : bloc de correspondance.
import { correspondentBlock } from './screen-flow.mjs';
import { uboSection } from './visuals.mjs';

const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const S = {
  fr: { eyebrow: 'Banque · par segment', title: 'Ce que GeniKYC change selon le segment', tabs: ['Banque Corporate', 'Correspondants bancaires (KYB)'] },
  en: { eyebrow: 'Banking · by segment', title: 'What GeniKYC changes by segment', tabs: ['Corporate banking', 'Correspondent banks (KYB)'] },
  ar: { eyebrow: 'البنوك · حسب الشريحة', title: 'ما يغيّره GeniKYC حسب الشريحة', tabs: ['بنوك المؤسسات', 'البنوك المراسلة (KYB)'] }
};

// Ancres partagées avec le menu (index du segment de la banque → ancre).
export const segmentAnchors = { 1: 'corporate', 2: 'correspondants' };

export function segmentCases(locale, { use, steps, headings, flowList }) {
  const s = S[locale];
  const ubo = uboSection(locale).replace(/^\s*<section class="band ubo" id="beneficiaires"><div class="wrap">/, '<div class="ubo seg-ubo" id="beneficiaires">').replace(/<\/div><\/section>\s*$/, '</div>');
  const corporate = `<div class="split seg-case-split"><div><h3>${esc(headings[0])}</h3><p class="lead">${esc(use)}</p></div>
      <div><h3>${esc(headings[1])}</h3>${flowList(steps)}</div></div>${ubo}`;
  const panels = [['corporate', corporate], ['correspondants', correspondentBlock(locale)]];
  return `<section class="band seg-cases" id="segments"><div class="wrap">
    <header class="section-intro"><p class="eyebrow">${esc(s.eyebrow)}</p><h2>${esc(s.title)}</h2></header>
    <div class="seg-case-tabs" role="tablist">${panels.map(([id], i) => `<button type="button" role="tab" class="seg-case-tab${i ? '' : ' is-active'}" id="segment-${id}" aria-controls="segment-panel-${id}" aria-selected="${i ? 'false' : 'true'}" tabindex="${i ? '-1' : '0'}">${esc(s.tabs[i])}</button>`).join('')}</div>
    ${panels.map(([id, html], i) => `<div class="seg-case-panel" role="tabpanel" id="segment-panel-${id}" aria-labelledby="segment-${id}"${i ? ' hidden' : ''}>${html}</div>`).join('\n    ')}
  </div></section>`;
}
