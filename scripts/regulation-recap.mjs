// Contexte réglementaire : chronologie filtrable, autorités en onglets et récapitulatif des textes.
// Présentation inspirée des annuaires de réglementations (filtres, compteur, fiches) et des
// sélecteurs à onglets. Aucun lien externe : chaque texte est cité, avec son objet, sans renvoi.
// Les textes (titres, objets, points) restent ceux de content/references.mjs et content/authorities.mjs.
import { icon } from './icons.mjs';
import { references, referenceGroups } from '../content/references.mjs';
import authorityText, { authorityRefs } from '../content/authorities.mjs';
import sectorText, { sectorExtras, sectorOrder } from '../content/sectors.mjs';

const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export const REG_UI = {
  fr: { jumps: ['Voir la chronologie', 'Voir le récapitulatif des textes'], allYears: 'Toutes les années', byYear: 'Filtrer par année', chooseAuth: 'Choisir une autorité',
    recap: { eyebrow: 'Récapitulatif', title: 'Les textes de référence, en un coup d’œil', intro: 'Chaque texte du cadre de référence de GENI COMPLY, avec son objet, son domaine et les secteurs pour lesquels il est essentiel. Filtrez par secteur ou par domaine.',
      sector: 'Secteur', allSectors: 'Tous les secteurs', domain: 'Domaine', allDomains: 'Tous les domaines', count: ['texte affiché', 'textes affichés'], keyFor: 'Texte clé pour', none: 'Aucun texte pour ce choix.', reset: 'Tout afficher' } },
  en: { jumps: ['See the timeline', 'See the summary of texts'], allYears: 'All years', byYear: 'Filter by year', chooseAuth: 'Choose an authority',
    recap: { eyebrow: 'Summary', title: 'Reference texts at a glance', intro: 'Every text in the GENI COMPLY reference framework, with its purpose, its area and the sectors for which it is key. Filter by sector or by area.',
      sector: 'Sector', allSectors: 'All sectors', domain: 'Area', allDomains: 'All areas', count: ['text shown', 'texts shown'], keyFor: 'Key text for', none: 'No text for this choice.', reset: 'Show all' } },
  ar: { jumps: ['عرض التسلسل الزمني', 'عرض ملخص النصوص'], allYears: 'كل السنوات', byYear: 'تصفية حسب السنة', chooseAuth: 'اختر سلطة',
    recap: { eyebrow: 'ملخص', title: 'النصوص المرجعية في لمحة', intro: 'كل نص من الإطار المرجعي لـGENI COMPLY، مع موضوعه ومجاله والقطاعات التي يُعدّ أساسيًا لها. صفّوا حسب القطاع أو المجال.',
      sector: 'القطاع', allSectors: 'كل القطاعات', domain: 'المجال', allDomains: 'كل المجالات', count: ['نص معروض', 'نصوص معروضة'], keyFor: 'نص أساسي لـ', none: 'لا توجد نصوص لهذا الاختيار.', reset: 'عرض الكل' } }
};

const yearOf = text => text.match(/\b(19|20)\d{2}\b/g)?.pop() ?? '';
const firstYear = text => text.match(/\b(19|20)\d{2}\b/)?.[0] ?? '';

// Chronologie : les dates restent celles du texte ; l’année sert au filtre.
export function regTimeline(locale, r, watchLink) {
  const ui = REG_UI[locale];
  const years = [...new Set(r.timeline.map(([date]) => yearOf(date)).filter(Boolean))];
  return `<div class="reg-tl" data-reg-tl>
      <div class="reg-chips" role="group" aria-label="${esc(ui.byYear)}" hidden><button type="button" class="reg-chip is-active" aria-pressed="true" data-tl-year="">${esc(ui.allYears)}</button>${years.map(y => `<button type="button" class="reg-chip" aria-pressed="false" data-tl-year="${y}">${y}</button>`).join('')}</div>
      <ol class="reg-timeline">${r.timeline.map(([date, text]) => `<li data-tl-year="${yearOf(date)}"><time>${esc(date)}</time><p>${esc(text)}</p></li>`).join('')}</ol>
      ${watchLink}</div>`;
}

// Autorités : liste à gauche, fiche à droite. Sans JavaScript, toutes les fiches restent visibles.
export function regAuthorities(locale) {
  const a = authorityText[locale], ui = REG_UI[locale];
  const short = name => name.match(/\(([^)]+)\)\s*$/)?.[1] ?? (name.includes(':') ? name.split(':').pop().trim().replace(/^./, c => c.toUpperCase()) : name);
  return `<div class="reg-auth" data-reg-auth>
      <div class="reg-auth-list" role="tablist" aria-orientation="vertical" aria-label="${esc(ui.chooseAuth)}" hidden>${a.items.map(([name], i) => `<button type="button" role="tab" class="reg-auth-tab${i ? '' : ' is-active'}" id="auth-tab-${i}" aria-controls="auth-${i}" aria-selected="${i ? 'false' : 'true'}" tabindex="${i ? '-1' : '0'}"><span class="reg-auth-n">${String(i + 1).padStart(2, '0')}</span><span>${esc(short(name))}</span></button>`).join('')}</div>
      <div class="reg-auth-panels">${a.items.map(([name, role, points, ids], i) => `<article class="reg-auth-panel${i === 0 ? ' is-base is-active' : ''}" id="auth-${i}" role="tabpanel" aria-labelledby="auth-tab-${i}">
        <header><span class="reg-auth-ico" aria-hidden="true">${icon(i === 0 ? 'layers' : i === 7 ? 'lock' : i === 4 ? 'shield' : i === 5 ? 'document' : 'bank')}</span><div><h3>${esc(name)}</h3><p class="auth-role">${esc(role)}</p></div></header>
        <ul class="reg-auth-points">${points.map(pt => `<li>${icon('check')}<span>${esc(pt)}</span></li>`).join('')}</ul>
        <p class="reg-auth-texts"><span>${esc(a.textsLabel)}</span>${ids.map(id => `<span class="reg-text-chip">${esc(authorityRefs[id][locale])}</span>`).join('')}</p></article>`).join('')}</div>
    </div>
    <p class="scope">${icon('document')}${esc(a.note)}</p>`;
}

// Récapitulatif : un seul ensemble de fiches, sans lien, filtrable par secteur et par domaine.
export function regRecap(locale, groups, disclaimer) {
  const ui = REG_UI[locale].recap, s = sectorText[locale];
  const keyFor = id => sectorOrder.filter(key => sectorExtras[key]?.refs.includes(id));
  const cards = referenceGroups.flatMap(([group, ids]) => ids.map(id => {
    // Sans lien, la mention de la source d’un article (« présentation par … ») n’a plus d’objet.
    const [title, rawNote] = references[id][locale];
    const note = rawNote.replace(/\s*\((?:présentation par|as presented by|summary by|عرض)[^()]*\)/, '');
    const sectors = keyFor(id), year = firstYear(title);
    return `<article class="reg-card" id="ref-${id}" data-group="${group}" data-sectors="${sectors.join(' ')}">
        <p class="reg-card-top"><span class="reg-tag">${esc(groups[group])}</span>${year ? `<span class="reg-year">${year}</span>` : ''}</p>
        <h3>${esc(title)}</h3><p>${esc(note)}</p>
        ${sectors.length ? `<p class="reg-card-foot"><span>${esc(ui.keyFor)}</span>${sectors.map(key => `<span class="reg-sector">${esc(s.cards[key][0])}</span>`).join('')}</p>` : ''}
      </article>`;
  }));
  const regulators = sectorOrder.map(key => { const d = s.detail[key];
    return `<div class="reg-regulator" data-sector-info="${key}" hidden><p>${icon('bank')}<span><b>${esc(s.labels.regulator)} :</b> ${esc(d.regulator)}</span></p>${d.legal ? `<p class="reg-legal"><b>${esc(d.legal[0])}</b> ${esc(d.legal[1])}</p>` : ''}</div>`; }).join('');
  return `<div class="reg-recap" data-reg-recap>
      <div class="reg-controls" hidden>
        <div class="reg-chips" role="group" aria-label="${esc(ui.sector)}"><button type="button" class="reg-chip is-active" aria-pressed="true" data-sector="">${esc(ui.allSectors)}</button>${sectorOrder.map(key => `<button type="button" class="reg-chip" aria-pressed="false" data-sector="${key}" id="textes-${key}">${esc(s.cards[key][0])}</button>`).join('')}</div>
        <label class="reg-select"><span>${esc(ui.domain)}</span><select data-domain><option value="">${esc(ui.allDomains)}</option>${referenceGroups.map(([group]) => `<option value="${group}">${esc(groups[group])}</option>`).join('')}</select></label>
        <p class="reg-count" aria-live="polite" data-count-one="${esc(ui.count[0])}" data-count-many="${esc(ui.count[1])}"><b>${cards.length}</b> <span>${esc(ui.count[1])}</span></p>
        ${regulators}
      </div>
      <div class="reg-cards">${cards.join('')}</div>
      <p class="reg-empty" hidden>${esc(ui.none)} <button type="button" class="text-link" data-reset>${esc(ui.reset)}</button></p>
      <p class="scope">${icon('document')}${esc(disclaimer)}</p>
    </div>`;
}
