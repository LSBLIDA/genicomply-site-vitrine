// Fiches solutions : contenus propres à un segment de la banque, en onglets.
// La partie générale de la fiche reste KYC (particuliers). Onglet Corporate : captures KYB
// (et, pour GeniKYC, le cas d’une SARL, son parcours et la chaîne de détention).
// Onglet Correspondants : le bloc de correspondance bancaire.
import views, { segmentTabs } from '../content/segment-views.mjs';
import { correspondentBlock } from './screen-flow.mjs';
import { uboSection } from './visuals.mjs';
import { featureBlock, blockCaption } from './blocks.mjs';

const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]).replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');

export { segmentTabs };

// Onglet de fiche visé par un segment du menu Banques (aucun pour les segments Retail).
export const segmentGroup = { particuliers: 'kyc', occasionnels: 'kyc', independants: 'corporate', societes: 'corporate', associations: 'corporate', correspondants: 'correspondants' };

export function segmentSection(locale, product, kyc = {}) {
  const tabs = segmentTabs[product.id];
  if (!tabs) return '';
  const v = views[locale];
  const corp = v.corporate[product.id];
  const corporate = () => {
    const vig = corp.vigilance ? (([lvl, h, intro, items, after]) => `<article class="rv-col is-ok seg-rv"><p class="rv-lvl"><i aria-hidden="true"></i>${esc(lvl)}</p><h3>${esc(h)}</h3>
      <p>${esc(intro)}</p><ul>${items.map(it => `<li>${esc(it)}</li>`).join('')}</ul><p class="rv-after">${esc(after)}</p></article>`)(corp.vigilance) : '';
    const block = `<div class="feature-blocks seg-blocks">${featureBlock(locale, product.id, corp)}</div>${blockCaption(locale)}${vig}`;
    if (product.id !== 'genikyc') return block;
    const { use, steps, headings, flowList } = kyc;
    const ubo = uboSection(locale).replace(/^\s*<section class="band ubo" id="beneficiaires"><div class="wrap">/, '<div class="ubo seg-ubo" id="beneficiaires">').replace(/<\/div><\/section>\s*$/, '</div>');
    return `<div class="split seg-case-split"><div><h3>${esc(headings[0])}</h3><p class="lead">${esc(use)}</p></div>
      <div><h3>${esc(headings[1])}</h3>${flowList(steps)}</div></div>${block}${ubo}`;
  };
  // Onglet KYC : le cas d’un particulier (cas d’usage et parcours de la fiche ; pour GeniKYC, cas dédié).
  const kycTab = () => { const { use, steps, headings, flowList } = kyc;
    const [text, flow] = product.id === 'genikyc' ? v.kycCase : [use, steps];
    return `<div class="split seg-case-split"><div><h3>${esc(headings[0])}</h3><p class="lead">${esc(text)}</p></div>
      <div><h3>${esc(headings[1])}</h3>${flowList(flow)}</div></div>`; };
  const html = { kyc: kycTab, corporate, correspondants: () => correspondentBlock(locale) };
  return `<section class="band seg-cases" id="segments"><div class="wrap">
    <header class="section-intro"><p class="eyebrow">${esc(v.eyebrow)}</p><h2>${esc(v.title.replace('{product}', product.name))}</h2></header>
    <div class="seg-case-tabs" role="tablist">${tabs.map((id, i) => `<button type="button" role="tab" class="seg-case-tab${i ? '' : ' is-active'}" id="segment-${id}" aria-controls="segment-panel-${id}" aria-selected="${i ? 'false' : 'true'}" tabindex="${i ? '-1' : '0'}">${esc(v.tabs[id])}</button>`).join('')}</div>
    ${tabs.map((id, i) => `<div class="seg-case-panel" role="tabpanel" id="segment-panel-${id}" aria-labelledby="segment-${id}"${i ? ' hidden' : ''}>${html[id]()}</div>`).join('\n    ')}
  </div></section>`;
}
