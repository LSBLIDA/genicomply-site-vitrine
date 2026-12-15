// Parcours « curiosité » : entrée par profil, autodiagnostic, visite guidée, Centre de réponses
// et bas de fiche produit. Le HTML fonctionne sans JavaScript (tout est affiché) ; site.js
// ajoute le calcul du diagnostic, la navigation pas à pas et la recherche.
import { processTabs } from '../content/process-cases.mjs';
// Dossiers d’exemple des modules, proposés seulement dans leur segment (chaque dossier dans son segment).
const PROC_TAB = { particuliers: 'kyc', societes: 'kyb' };
import text from '../content/explore.mjs';
import { icon } from './icons.mjs';
import { blockVisual } from './blocks.mjs';
import aboutText, { fiches, watch, watchSecondary } from '../content/about.mjs';
// Sources secondaires (articles de presse) : ni nom de média ni lien, seulement le texte et son objet.
const isSecondary = id => watchSecondary.includes(id);
export const withoutSource = text => text.replace(/\s*\((?:présentation par|as presented by|summary by|عرض)[^()]*\)/, '');
import { references } from '../content/references.mjs';
import glossary, { glossaryTopics } from '../content/glossary.mjs';
import sectorText, { sectorOrder, sectorModules, sectorExtras, moduleOrder, moduleFallback, kycShort } from '../content/sectors.mjs';
export { sectorOrder, sectorModules, moduleOrder, moduleFallback, kycShort };

const esc = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const fill = (template, values) => template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '');

export const explorePages = locale => text[locale].pages;
export const menuText = locale => text[locale].menus;

export function profileCards(locale, link) {
  const p = text[locale].profiles;
  return `<div class="profile-grid">${p.cards.map(([key, symbol, who, pitch, action]) => `<article class="profile-card">
      <span class="icon-box">${icon(symbol)}</span><h3>${esc(who)}</h3><p>${esc(pitch)}</p>${link(locale, key, `${action}`, 'text-link profile-link')}</article>`).join('')}</div>`;
}
export const profileIntro = locale => text[locale].profiles.intro;

export function diagnosticContent(site, locale, ctx) {
  const d = text[locale].diagnostic;
  const enabled = id => site.products.some(p => p.id === id && p.enabled);
  const total = d.domains.reduce((sum, domain) => sum + domain[4].length, 0);
  let n = 0;
  const domains = d.domains.map(([key, title, , , questions], i) => `<fieldset class="diag-domain">
      <legend><span class="lc-num" aria-hidden="true">${i + 1}</span>${esc(title)}</legend>
      ${questions.map((question, j) => { n += 1; const id = `q-${key}-${j}`; return `<div class="diag-q" role="radiogroup" aria-labelledby="${id}">
        <p id="${id}"><span class="diag-n">${n}.</span> ${esc(question)}</p><div class="diag-options">${d.answers.map(([label, value]) =>
          `<label><input type="radio" name="${key}-${j}" value="${value}" data-domain="${key}"><span>${esc(label)}</span></label>`).join('')}</div></div>`; }).join('')}
    </fieldset>`).join('');
  const rows = d.domains.map(([key, title, modules, advice]) => `<li data-domain="${key}">
      <div class="diag-row"><b>${esc(title)}</b><span class="pv-chip muted" data-level>–</span></div>
      <svg class="pv-meter diag-meter" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><rect class="track" width="100" height="10"/><rect class="fill" width="0" height="10" data-meter/></svg>
      <p>${esc(advice)}</p><p class="diag-mods"><span>${esc(d.modules)} :</span> ${modules.filter(enabled).map(id => ctx.link(locale, id, site.products.find(p => p.id === id).name, 'pill')).join('')}</p></li>`).join('');
  const levels = JSON.stringify(d.levels);
  return `<form class="diag" data-diagnostic data-question-label="${esc(d.questionOf)}" data-levels="${esc(levels)}" data-progress-label="${esc(d.progress)}" data-total="${total}" novalidate>
      <p class="diag-promise">${icon('chart')}${esc(d.promise)}</p>
      <div class="diag-nav" data-diag-nav hidden><span class="diag-count" data-diag-count aria-live="polite"></span>
        <svg class="pv-meter diag-bar" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><rect class="track" width="100" height="10"/><rect class="fill" width="0" height="10" data-diag-bar/></svg>
        <button type="button" class="button button-outline-dark" data-diag-prev>${esc(d.previous)}</button></div>
      <p class="diag-progress" data-progress hidden aria-live="polite"></p>
      ${domains}
      <p class="diag-error" data-error hidden role="alert">${esc(d.required)}</p>
      <div class="actions"><button type="submit" class="button button-primary">${esc(d.submit)}</button></div>
      <p class="note">${icon('lock')} ${esc(d.privacy)}</p>
      <noscript><p class="note">${esc(d.noscript)}</p></noscript>
    </form>
    <section class="diag-result" data-result hidden tabindex="-1">
      <h2>${esc(d.resultTitle)}</h2>
      <div class="diag-overall"><span>${esc(d.overall)}</span><b data-overall>–</b><span class="pv-chip muted" data-overall-level>–</span></div>
      <ul class="diag-domains">${rows}</ul>
      <div class="diag-next"><div><h3>${esc(d.next[0])}</h3><p>${esc(d.next[1])}</p></div>
        <div class="actions">${ctx.link(locale, 'demo', ctx.t.ui.demo, 'button button-primary')}<button type="button" class="button button-outline-dark" data-reset>${esc(d.reset)}</button></div></div>
      <p class="scope">${icon('document')}${esc(d.disclaimer)}</p>
    </section>`;
}

export function tourContent(site, locale, ctx) {
  const tr = text[locale].tour;
  const on = id => site.products.some(p => p.id === id && p.enabled);
  // Le filtrage fait partie de GeniKYC : l'étape « geniscreen » est rattachée à GeniKYC, avec son visuel d'origine.
  const steps = tr.steps.map(([id, index, title, body]) => [id === 'geniscreen' && !on(id) ? 'genikyc' : id, index, title, body, id]).filter(([id]) => on(id));
  const name = id => site.products.find(p => p.id === id).name;
  return `<div class="tour" data-tour>
      <p class="tour-intro"><span class="indicator"></span>${esc(tr.intro)}</p>
      <ol class="tour-nav" data-tour-nav hidden>${steps.map(([, , title], i) => `<li><button type="button" data-goto="${i}" aria-label="${esc(`${tr.step} ${i + 1} : ${title}`)}">${i + 1}</button></li>`).join('')}</ol>
      <ol class="tour-steps">${steps.map(([id, index, title, body, src], i) => `<li class="tour-step" data-step="${i}">
        <div class="tour-text"><p class="tour-meta">${esc(tr.step)} ${i + 1} / ${steps.length} · ${ctx.link(locale, id, name(id), 'pill')}</p>
          <h2>${esc(title)}</h2><p>${esc(body)}</p></div>
        ${blockVisual(locale, src, index, name(id).replace(/^Geni/, '').toUpperCase())}</li>`).join('')}</ol>
      <div class="tour-controls" data-tour-controls hidden>
        <button type="button" class="button button-outline-dark" data-prev>${esc(tr.previous)}</button><span data-tour-count aria-live="polite"></span>
        <button type="button" class="button button-primary" data-next>${esc(tr.next)}</button></div>
      <div class="tour-end"><div><h3>${esc(tr.end[0])}</h3><p>${esc(tr.end[1])}</p></div>
        <div class="actions">${ctx.link(locale, 'demo', ctx.t.ui.demo, 'button button-primary')}<button type="button" class="button button-outline-dark" data-restart hidden>${esc(tr.restart)}</button></div></div>
    </div>`;
}

export function answersContent(site, locale, ctx) {
  const a = text[locale].answers;
  const products = site.products.filter(p => p.enabled);
  const groups = [['general', a.general, a.generalQs], ...products.map(p => [p.id, p.name, ctx.faq(locale, p.id)])];
  const item = (topic, [q, answer]) => `<details class="faq" data-topic="${topic}"><summary>${esc(q)}${icon('chevron')}</summary><p>${esc(answer)}</p></details>`;
  return `<div class="answers" data-answers data-count-label="${esc(a.count)}">
      <div class="answers-tools" data-answers-tools hidden>
        <label class="answers-search">${icon('search')}<span class="sr-only">${esc(a.search)}</span><input type="search" placeholder="${esc(a.placeholder)}" data-answers-input></label>
        <div class="answers-filters" role="group" aria-label="${esc(a.search)}">
          <button type="button" class="filter-chip" data-topic-filter="" aria-pressed="true">${esc(a.all)}</button>
          ${groups.map(([topic, label]) => `<button type="button" class="filter-chip" data-topic-filter="${topic}" aria-pressed="false"><bdi>${esc(label)}</bdi></button>`).join('')}</div>
        <p class="answers-count" data-answers-count aria-live="polite"></p>
      </div>
      ${groups.map(([topic, label, items]) => `<section class="answers-group" data-group="${topic}"><h2><bdi>${esc(label)}</bdi></h2>${items.map(qa => item(topic, qa)).join('')}</section>`).join('')}
      <div class="answers-empty" data-answers-empty hidden><p><b>${esc(a.empty[0])}</b> ${esc(a.empty[1])}</p>${ctx.link(locale, 'contact', a.ask, 'button button-primary')}</div>
    </div>`;
}

const SECTOR_REFS = {
  fr: { eyebrow: 'Par secteur', title: 'Textes de référence par secteur', intro: 'Pour chaque secteur : l’autorité de contrôle et les textes qui encadrent la connaissance client et la LCB-FT.', link: 'Textes de référence de ce secteur (contexte réglementaire)' },
  en: { eyebrow: 'By sector', title: 'Reference texts by sector', intro: 'For each sector: the supervisory authority and the texts governing customer due diligence and AML/CFT.', link: 'Reference texts for this sector (regulatory context)' },
  ar: { eyebrow: 'حسب القطاع', title: 'النصوص المرجعية حسب القطاع', intro: 'لكل قطاع: سلطة الرقابة والنصوص التي تؤطّر معرفة العملاء ومكافحة غسل الأموال وتمويل الإرهاب.', link: 'النصوص المرجعية لهذا القطاع (السياق التنظيمي)' }
};

// Rubrique juridique : textes de référence et autorité de contrôle de chaque secteur (retirés des pages Secteurs).
export function sectorReferences(locale, ctx) {
  const l = sectorText[locale].labels, cards = sectorText[locale].cards, g = SECTOR_REFS[locale];
  return `<section class="band soft" id="textes-secteurs"><div class="wrap"><div class="section-intro"><p class="eyebrow">${esc(g.eyebrow)}</p><h2>${esc(g.title)}</h2><p>${esc(g.intro)}</p></div>
    <div class="sector-refs">${sectorOrder.map(key => { const d = sectorText[locale].detail[key];
      return `<details class="sector-ref" id="textes-${key}"><summary><span class="acc-sign" aria-hidden="true"></span><b>${esc(cards[key][0])}</b><small>${esc(d.regulator)}</small></summary>
        <div class="sector-ref-body"><p class="sector-regulator">${icon('bank')}<span><b>${esc(l.regulator)} :</b> ${esc(d.regulator)}</span></p>
        ${d.legal ? `<aside class="legal-status"><p class="legal-status-title">${icon('bank')}${esc(d.legal[0])}</p><p>${esc(d.legal[1])}</p></aside>` : ''}
        <div class="reference-group"><h3>${esc(l.refs)}</h3>${ctx.refs(sectorExtras[key].refs)}</div></div></details>`; }).join('')}</div>
  </div></section>`;
}

// Section « Ce que GENI change » façon fiche GeniKYC (titre à gauche, cinq points sur une piste) : les quatre secteurs.
const SECTOR_POWER = {
  bank: {
    fr: ["Ce que GENI change pour les banques", "Des dossiers complets dans tout le réseau, et des décisions prouvées lors d’une inspection.", [["Une entrée en relation homogène", "Les mêmes pièces par segment, du particulier à l’entreprise, dans toutes les agences."], ["Des bénéficiaires effectifs identifiés", "Pour chaque société cliente, représentants, associés et bénéficiaires effectifs sont rattachés au dossier."], ["Un filtrage sans délai", "Clients et bénéficiaires effectifs sont confrontés aux listes de sanctions et de PPE, à l’ouverture et à chaque mise à jour."], ["Des révisions pilotées selon le risque", "Avec GeniRevision, à venir : campagnes par niveau de risque et retards visibles par agence avant l’échéance."], ["La preuve pour l’inspection", "Chaque contrôle et chaque décision gardent leur auteur, leur date et leur motif."]]],
    en: ["What GENI changes for banks", "Complete files across the whole network, and decisions you can prove during an inspection.", [["Consistent onboarding", "The same documents by segment, from individuals to companies, in every branch."], ["Beneficial owners identified", "For every corporate customer, representatives, partners and beneficial owners are linked to the file."], ["Screening without delay", "Customers and beneficial owners are checked against sanctions and PEP lists, at onboarding and at every update."], ["Reviews driven by risk", "With GeniRevision, coming soon: campaigns by risk level and delays visible by branch before the due date."], ["Evidence for the inspection", "Every check and every decision keeps its author, date and reason."]]],
    ar: ["ما الذي يغيّره GENI للبنوك", "ملفات مكتملة في كامل الشبكة، وقرارات يمكن إثباتها عند التفتيش.", [["دخول متجانس في العلاقة", "الوثائق نفسها حسب الشريحة، من الفرد إلى المؤسسة، في كل الوكالات."], ["مستفيدون فعليون محدَّدون", "لكل شركة عميلة، يُربط الممثلون والشركاء والمستفيدون الفعليون بالملف."], ["فحص دون تأخير", "يُقارَن العملاء والمستفيدون الفعليون بقوائم العقوبات والمعرّضين سياسيًا، عند الفتح وعند كل تحديث."], ["مراجعات حسب المخاطر", "مع GeniRevision القادم: حملات حسب مستوى المخاطر وتأخيرات ظاهرة لكل وكالة قبل الأجل."], ["الدليل أمام التفتيش", "يحتفظ كل فحص وكل قرار بصاحبه وتاريخه وسببه."]]],
  },
  finance: {
    fr: ["Ce que GENI change pour les établissements financiers", "Leasing et crédit spécialisé : clients entreprises, associés et garants vérifiés avec la même rigueur.", [["Des dossiers entreprises complets", "Statuts, registre du commerce et pièces des dirigeants sont lus et rangés dans un seul dossier."], ["Associés et bénéficiaires effectifs identifiés", "La chaîne de détention et le seuil de 25 % sont pris en compte pour chaque société cliente."], ["Les garants vérifiés eux aussi", "Garants et représentants rattachés au dossier sont confrontés aux listes, au même titre que le client."], ["Un risque noté selon votre grille", "Activité, pays et nature du financement pèsent dans le niveau, expliqué facteur par facteur."], ["La preuve pour l’inspection", "Chaque contrôle et chaque décision gardent leur auteur, leur date et leur motif."]]],
    en: ["What GENI changes for financial institutions", "Leasing and specialised lending: corporate customers, partners and guarantors checked with the same rigour.", [["Complete corporate files", "Articles of association, trade register and directors’ documents are read and filed in a single record."], ["Partners and beneficial owners identified", "The ownership chain and the 25% threshold are taken into account for every corporate customer."], ["Guarantors checked too", "Guarantors and representatives linked to the file are screened against the lists, just like the customer."], ["Risk scored with your grid", "Activity, country and type of financing weigh on the level, explained factor by factor."], ["Evidence for the inspection", "Every check and every decision keeps its author, date and reason."]]],
    ar: ["ما الذي يغيّره GENI للمؤسسات المالية", "الإيجار والقرض المتخصص: عملاء مؤسسات وشركاء وضامنون يُتحقَّق منهم بالصرامة نفسها.", [["ملفات مؤسسات مكتملة", "تُقرأ القوانين الأساسية والسجل التجاري ووثائق المسيّرين وتُرتَّب في ملف واحد."], ["شركاء ومستفيدون فعليون محدَّدون", "تُراعى سلسلة الملكية وعتبة 25% لكل شركة عميلة."], ["الضامنون يُتحقَّق منهم أيضًا", "يُقارَن الضامنون والممثلون المرتبطون بالملف بالقوائم، مثل العميل تمامًا."], ["مخاطر تُقيَّم بشبكتكم", "يؤثر النشاط والبلد وطبيعة التمويل في المستوى، مع شرح عاملًا بعامل."], ["الدليل أمام التفتيش", "يحتفظ كل فحص وكل قرار بصاحبه وتاريخه وسببه."]]],
  },
  insurance: {
    fr: ["Ce que GENI change pour les assurances", "Souscripteurs et bénéficiaires de contrats vérifiés selon les exigences de la Commission de supervision des assurances.", [["Des souscripteurs vérifiés", "Particuliers et entreprises sont identifiés à la souscription, pièces lues en français comme en arabe."], ["Les bénéficiaires des contrats pris en compte", "Bénéficiaires et représentants sont rattachés au dossier et vérifiés eux aussi."], ["Un filtrage à la souscription", "Souscripteurs et bénéficiaires sont confrontés aux listes de sanctions et de PPE."], ["Une grille de risque par type de contrat", "Vie ou dommages : le niveau de risque tient compte du produit souscrit."], ["La preuve pour le contrôle", "Chaque vérification garde son auteur, sa date et son motif, prête pour un contrôle."]]],
    en: ["What GENI changes for insurers", "Policyholders and contract beneficiaries checked in line with the Insurance Supervision Commission’s requirements.", [["Verified policyholders", "Individuals and companies are identified at subscription, with documents read in French and Arabic."], ["Contract beneficiaries covered", "Beneficiaries and representatives are linked to the file and checked as well."], ["Screening at subscription", "Policyholders and beneficiaries are checked against sanctions and PEP lists."], ["A risk grid by contract type", "Life or non-life: the risk level takes the product subscribed into account."], ["Evidence for supervision", "Every check keeps its author, date and reason, ready for an inspection."]]],
    ar: ["ما الذي يغيّره GENI للتأمين", "مكتتبون ومستفيدون من العقود يُتحقَّق منهم وفق متطلبات لجنة الإشراف على التأمينات.", [["مكتتبون متحقَّق منهم", "يُحدَّد الأفراد والمؤسسات عند الاكتتاب، وتُقرأ الوثائق بالعربية والفرنسية."], ["مستفيدو العقود في الحسبان", "يُربط المستفيدون والممثلون بالملف ويُتحقَّق منهم أيضًا."], ["فحص عند الاكتتاب", "يُقارَن المكتتبون والمستفيدون بقوائم العقوبات والمعرّضين سياسيًا."], ["شبكة مخاطر حسب نوع العقد", "تأمين على الحياة أو على الأضرار: يراعي مستوى المخاطر المنتج المكتتب."], ["الدليل أمام الرقابة", "يحتفظ كل تحقق بصاحبه وتاريخه وسببه، جاهزًا للتفتيش."]]],
  },
  fintech: {
    fr: ['Ce que GENI change pour les FinTech', 'Une conformité qui suit le rythme du numérique : fluide pour vos clients, solide face au régulateur.', [
      ['Une entrée en relation en ligne', 'Les pièces sont lues et vérifiées à distance, en français comme en arabe, sans passage en agence.'],
      ['Des contrôles appelés par API', 'Lecture des pièces, filtrage et notation du risque s’intègrent à votre parcours, au moment voulu.'],
      ['Moins de friction pour le client', 'Les dossiers simples avancent sans attente ; seuls les cas à risque partent en revue humaine.'],
      ['Une conformité qui suit votre croissance', 'Grille de risque, filtrage et révisions tiennent le rythme quand le nombre de clients et de commerçants augmente.'],
      ['La preuve pour le régulateur', 'Chaque contrôle et chaque décision gardent leur auteur, leur date et leur motif, prêts pour une inspection.']]],
    en: ['What GENI changes for FinTechs', 'Compliance that keeps pace with digital: smooth for your customers, solid for the regulator.', [
      ['Online onboarding', 'Documents are read and checked remotely, in French and Arabic, with no branch visit.'],
      ['Checks called by API', 'Document reading, screening and risk scoring fit into your journey, exactly when you need them.'],
      ['Less friction for the customer', 'Simple files move ahead without waiting; only risky cases go to human review.'],
      ['Compliance that scales with you', 'Risk grid, screening and reviews keep pace as customers and merchants grow in number.'],
      ['Evidence for the regulator', 'Every check and every decision keeps its author, date and reason, ready for an inspection.']]],
    ar: ['ما الذي يغيّره GENI للتقنية المالية', 'امتثال يواكب إيقاع الرقمنة: سلس لعملائكم، ومتين أمام الجهة الرقابية.', [
      ['الدخول في العلاقة عبر الإنترنت', 'تُقرأ الوثائق ويُتحقَّق منها عن بُعد، بالعربية والفرنسية، دون التنقل إلى الوكالة.'],
      ['ضوابط تُستدعى عبر واجهة برمجية', 'قراءة الوثائق وفحص القوائم وتقييم المخاطر تندمج في مساركم، في الوقت المطلوب.'],
      ['احتكاك أقل مع العميل', 'تتقدم الملفات البسيطة دون انتظار، ولا تُحال إلى المراجعة البشرية إلا الحالات الخطرة.'],
      ['امتثال يواكب نموّكم', 'شبكة المخاطر والفحص والمراجعات تواكب ارتفاع عدد العملاء والتجار.'],
      ['الدليل أمام الجهة الرقابية', 'يحتفظ كل فحص وكل قرار بصاحبه وتاريخه وسببه، جاهزًا للتفتيش.']]]
  }
};

export const hasSectorPower = key => Boolean(SECTOR_POWER[key]);
export function sectorPower(locale, key) {
  const power = SECTOR_POWER[key]?.[locale];
  const powerBlock = power ? `<div class="subsection clm-power sector-power"><div class="clm-power-grid">
      <div class="clm-power-text"><h2>${esc(power[0])}</h2><p>${esc(power[1])}</p></div>
      <ol class="clm-steps">${power[2].map(([title, text], i) => `<li><span class="clm-num">${i + 1}</span><div><h3>${esc(title)}</h3><p>${esc(text)}</p></div></li>`).join('')}</ol>
    </div></div>` : '';
  return powerBlock;
}

// Page Banques : les segments de clientèle (mêmes données que le menu Solutions).
// Présentation inspirée des sélecteurs « Select a topic » : onglets, panneau en deux colonnes
// (trois lignes à icône, fiche de dossier animée), puis le tableau comparatif.
const SEGMENT_TABLE = {
  fr: { eyebrow: 'Banque · segments de clientèle', title: 'Les segments de clientèle de la banque', intro: 'Chaque segment a sa diligence, la base de son dossier et ses points de vigilance. Les pièces exactes, les seuils et les secteurs sensibles sont fixés selon la politique interne de la banque.',
    segment: 'Segment', choose: 'Choisir un segment', file: 'Dossier', checked: 'Vérifié', watched: 'Surveillé', controls: 'Contrôles', modules: 'Modules GENI', compare: 'Comparer les six segments', fiche: 'Voir sur la fiche GeniKYC' },
  en: { eyebrow: 'Banking · customer segments', title: 'The bank’s customer segments', intro: 'Each segment has its own due diligence, file basics and points of attention. The exact documents, thresholds and sensitive sectors are set according to the bank’s internal policy.',
    segment: 'Segment', choose: 'Choose a segment', file: 'File', checked: 'Verified', watched: 'Monitored', controls: 'Checks', modules: 'GENI modules', compare: 'Compare the six segments', fiche: 'See on the GeniKYC page' },
  ar: { eyebrow: 'البنوك · شرائح العملاء', title: 'شرائح عملاء البنك', intro: 'لكل شريحة عنايتها الواجبة وأساس ملفها ونقاط يقظتها. وتُحدَّد الوثائق الدقيقة والعتبات والقطاعات الحساسة وفق السياسة الداخلية للبنك.',
    segment: 'الشريحة', choose: 'اختر شريحة', file: 'الملف', checked: 'مُتحقَّق منه', watched: 'تحت المراقبة', controls: 'التحققات', modules: 'وحدات GENI', compare: 'مقارنة الشرائح الست', fiche: 'عرض في صفحة GeniKYC' }
};
const splitList = text => text.split(/[،,]\s*/).map(x => x.trim()).filter(Boolean).map(x => x.charAt(0).toUpperCase() + x.slice(1));
export function segmentTable(locale, ctx = {}) {
  const g = sectorText[locale].segMenu, T = SEGMENT_TABLE[locale];
  const segs = g.segments.bank.filter(s => s[3]);
  const names = { genikyc: 'GeniKYC', geniscreen: 'GeniKYC', geniocr: 'GeniOCR', genifraud: 'GeniFraud', genirisk: 'GeniRisk', genirevision: 'GeniRevision', geniaml: 'GeniAML' };
  const tabs = segs.map(([name, , , p], i) => `<button type="button" role="tab" class="segx-tab${i ? '' : ' is-active'}" id="segx-tab-${p.id}" aria-controls="segx-${p.id}" aria-selected="${i ? 'false' : 'true'}" tabindex="${i ? '-1' : '0'}">${p.group ? `<small>${esc(g.groups[p.group])}</small>` : '<small>KYB</small>'}<span>${esc(name)}</span></button>`).join('');
  const panels = segs.map(([name, , items, p], i) => {
    const base = splitList(p.base), watch = splitList(p.vigilance);
    const mods = [...new Set(items.map(([, m]) => m).filter(m => names[m]))].map(m => m === 'geniscreen' ? 'genikyc' : m).filter(m => !ctx.enabled || ctx.enabled.has(m));
    const modLinks = [...new Set(mods)].map(m => ctx.route ? `<a class="segx-mod" href="${ctx.route(locale, m)}${PROC_TAB[p.id] && processTabs[m]?.includes(PROC_TAB[p.id]) ? `#traitement-${PROC_TAB[p.id]}` : ''}"><bdi>${esc(p.group === 'kyb' && m === 'genikyc' ? 'GeniKYB' : names[m])}</bdi></a>` : `<span class="segx-mod"><bdi>${esc(p.group === 'kyb' && m === 'genikyc' ? 'GeniKYB' : names[m])}</bdi></span>`).join('');
    const rows = [['document', g.profile[1], `<p>${esc(p.base)}</p>`], ['bell', g.profile[2], `<p>${esc(p.vigilance)}</p>`], ['layers', T.modules, `<p class="segx-mods">${modLinks}</p>`]];
    return `<div class="segx-panel${i ? '' : ' is-active'}" role="tabpanel" id="segx-${p.id}" aria-labelledby="segx-tab-${p.id}"${i ? ' hidden' : ''}>
      <div class="segx-text"><p class="segx-kicker">${esc(p.group ? g.groups[p.group] : 'KYB')}</p><h3>${esc(name)}</h3><p class="segx-dil"><span class="seg-dil">${esc(p.diligence)}</span></p>
        <ul class="segx-rows">${rows.map(([sym, h, body]) => `<li><span class="segx-ico" aria-hidden="true">${icon(sym)}</span><div><h4>${esc(h)}</h4>${body}</div></li>`).join('')}</ul></div>
      <figure class="segx-ui" aria-hidden="true">
        <div class="segx-ui-head"><span class="segx-live"><i></i>${esc(T.file)}</span><b>${esc(name)}</b><span class="seg-dil">${esc(p.diligence)}</span></div>
        <div class="segx-progress"><span>${esc(T.controls)}</span><b>${base.length} / ${base.length}</b><svg viewBox="0 0 100 6" preserveAspectRatio="none"><rect class="bg" width="100" height="6" rx="3"/><rect class="fg" width="100" height="6" rx="3"/></svg></div>
        <ul class="segx-checks">${base.map(x => `<li><span class="segx-tick">${icon('check')}</span><span>${esc(x)}</span><em>${esc(T.checked)}</em></li>`).join('')}</ul>
        <p class="segx-ui-label">${esc(g.profile[2])}</p>
        <ul class="segx-alerts">${watch.map(x => `<li><i></i><span>${esc(x)}</span><em>${esc(T.watched)}</em></li>`).join('')}</ul>
        <p class="segx-ui-foot">${esc(g.policy)}</p><span class="segx-scan"></span>
      </figure></div>`;
  }).join('');
  const rowsTable = segs.map(([name, , , p]) => `<tr><th scope="row">${p.group ? `<small>${esc(g.groups[p.group])}</small>` : ''}${esc(name)}</th><td><span class="seg-dil">${esc(p.diligence)}</span></td><td>${esc(p.base)}</td><td>${esc(p.vigilance)}</td></tr>`).join('');
  return `<div class="subsection segx" id="segments-clientele">
    <header class="segx-head"><p class="eyebrow">${esc(T.eyebrow)}</p><h2>${esc(T.title)}</h2><p>${esc(T.intro)}</p></header>
    <div class="segx-tabs" role="tablist" aria-label="${esc(T.choose)}">${tabs}</div>
    <div class="segx-stage">${panels}</div>
    <details class="segx-compare"><summary><span>${esc(T.compare)}</span>${icon('chevron')}</summary>
      <div class="table-scroll"><table class="seg-table"><thead><tr><th scope="col">${esc(T.segment)}</th><th scope="col">${esc(g.profile[0])}</th><th scope="col">${esc(g.profile[1])}</th><th scope="col">${esc(g.profile[2])}</th></tr></thead><tbody>${rowsTable}</tbody></table></div></details>
  </div>`;
}

export function sectorContent(site, locale, key, ctx) {
  const l = sectorText[locale].labels;
  const d = sectorText[locale].detail[key];
  const [id, index] = sectorExtras[key].visual;
  const product = site.products.find(p => p.id === id && p.enabled);
  return `<div class="subsection"><h2>${esc(l.mapTitle)}</h2>
      <ol class="obligation-map">${d.rows.map(([need, answer]) => `<li><div class="ob-need"><span>${esc(l.need)}</span>${esc(need)}</div>
        <span class="ob-arrow" aria-hidden="true">${icon('arrow')}</span><div class="ob-answer"><span>${esc(l.answer)}</span><bdi>${esc(answer)}</bdi></div></li>`).join('')}</ol></div>
    <div class="subsection sector-case"><div><h2>${esc(ctx.t.ui.use)}</h2><p class="lead">${esc(d.case)}</p>
      ${d.note ? `<p class="scope">${icon('document')}${esc(d.note)}</p>` : ''}</div>
      ${product ? blockVisual(locale, id, index, product.name.replace(/^Geni/, '').toUpperCase()) : ''}</div>
    <p class="sector-texts-link">${icon('document')}<a class="text-link" href="${ctx.regulationHref}#${key === 'insurance' ? 'assurances' : 'banque-algerie'}">${esc(SECTOR_REFS[locale].link)}</a></p>
    <div class="roadmap-cta sector-diag"><p>${esc(l.diagnostic)}</p>${ctx.link(locale, 'diagnostic', l.diagnosticCta, 'button button-primary')}</div>`;
}

export function sectorMatrix(site, locale, ctx) {
  const l = sectorText[locale].labels;
  const products = site.products.filter(p => p.enabled);
  const cards = sectorText[locale].cards;
  return `<div class="subsection" id="matrix"><h2>${esc(l.matrixTitle)}</h2><p>${esc(l.matrixIntro)}</p>
    <div class="matrix-wrap"><table class="sector-matrix"><thead><tr><th scope="col">${esc(l.module)}</th>${sectorOrder.map(key =>
      `<th scope="col">${ctx.link(locale, key, cards[key][0])}</th>`).join('')}</tr></thead>
      <tbody>${products.map(p => `<tr><th scope="row">${ctx.link(locale, p.id, p.name)}</th>${sectorOrder.map(key => sectorModules[key].includes(p.id)
        ? `<td>${p.status === 'upcoming' ? `<span class="matrix-dot is-upcoming" title="${esc(l.roadmap)}">${icon('calendar')}<span class="sr-only">${esc(l.roadmap)}</span></span>` : `<span class="matrix-dot" title="${esc(l.yes)}">${icon('check')}<span class="sr-only">${esc(l.yes)}</span></span>`}</td>`
        : '<td></td>').join('')}</tr>`).join('')}</tbody></table></div>
    <p class="matrix-legend"><span class="matrix-dot" aria-hidden="true">${icon('check')}</span>${esc(l.yes)}<span class="matrix-dot is-upcoming" aria-hidden="true">${icon('calendar')}</span>${esc(l.roadmap)}</p></div>`;
}

export const sectorLabels = locale => sectorText[locale].labels;
export const segMenuText = locale => sectorText[locale].segMenu;
export { sectorModules as segModules };
export const sectorPages = locale => ({ cards: sectorText[locale].cards, pages: sectorText[locale].pages });

const intro = ([eyebrow, title, lead]) => `<header class="section-intro"><p class="eyebrow">${esc(eyebrow)}</p><h2>${esc(title)}</h2>${lead ? `<p>${esc(lead)}</p>` : ''}</header>`;

export function sovereigntyBand(locale, ctx, variant = 'band') {
  const v = aboutText[locale].sovereignty;
  const body = `<div class="sovereignty-head"><p class="section-eyebrow">${icon('lock')}${esc(v.eyebrow)}</p><h2>${esc(v.title)}</h2><p>${esc(v.intro)}</p></div>
    <ul class="sovereignty-points">${v.points.map(([symbol, title, text]) => `<li><span class="icon-box">${icon(symbol)}</span><div><h3>${esc(title)}</h3><p>${esc(text)}</p></div></li>`).join('')}</ul>
    <p class="sovereignty-links"><span>${esc(v.refs)} :</span>${ctx.refs.map(([label, url]) => `<a href="${url}">${esc(label)}</a>`).join('')}${variant === 'band' ? ctx.link(locale, 'security', v.cta, 'text-link') : ''}</p>`;
  return variant === 'band' ? `<section class="band sovereignty"><div class="wrap">${body}</div></section>` : `<div class="sovereignty sovereignty-box">${body}</div>`;
}
export const sovereigntyTag = locale => aboutText[locale].sovereignty.footer;

export function aboutContent(site, locale, ctx) {
  const a = aboutText[locale].about;
  const products = site.products.filter(p => p.enabled);
  return `<div class="mission"><p class="section-eyebrow">${esc(a.mission[0])}</p><p class="mission-text">${esc(a.mission[1])}</p></div>
    ${sovereigntyBand(locale, ctx, 'box')}
    <div class="subsection"><h2>${esc(a.principlesTitle)}</h2><div class="principle-grid">${a.principles.map(([symbol, title, text]) =>
      `<article class="principle"><span class="icon-box">${icon(symbol)}</span><h3>${esc(title)}</h3><p>${esc(text)}</p></article>`).join('')}</div></div>
    <div class="subsection"><h2>${esc(a.frameworkTitle)}</h2><p>${esc(a.frameworkIntro)}</p>
      <ol class="framework-grid">${a.framework.map(([symbol, title, text], i) => `<li><span class="lc-num" aria-hidden="true">${i + 1}</span><div><h3>${esc(title)}</h3><p>${esc(text)}</p></div></li>`).join('')}</ol>
      ${ctx.link(locale, 'regulation', a.frameworkCta, 'text-link')}</div>
    <div class="subsection"><h2>${esc(a.rangeTitle)}</h2><p>${esc(a.rangeIntro)}</p>
      <ul class="range-list">${products.map(p => `<li><span class="icon-box">${icon(p.icon)}</span><span>${ctx.link(locale, p.id, p.name)}<small>${esc(ctx.subtitle(locale, p.id))}</small></span>${ctx.badge(p)}</li>`).join('')}</ul></div>`;
}

export function resourcesContent(site, locale, ctx) {
  const r = aboutText[locale].resources;
  const l = r.labels;
  const enabled = id => site.products.find(p => p.id === id && p.enabled);
  const cards = r.start.map(([key, symbol, text]) => `<a class="resource-card" href="${ctx.route(locale, key)}"><span class="icon-box">${icon(symbol)}</span>
      <span><b>${esc(ctx.label(key))}</b><small>${esc(text)}</small></span>${icon('arrow')}</a>`).join('');
  const fiche = ({ id, symbol, refs, modules }) => {
    const [kicker, title, summary, steps, pitfalls] = r.fiches[id];
    const words = [kicker, title, summary, ...steps, ...pitfalls].join(' ').split(/\s+/).length;
    const minutes = Math.max(1, Math.round(words / 180));
    return `<article class="fiche" id="fiche-${id}" data-search-item><header><span class="icon-box">${icon(symbol)}</span><div><p class="fiche-kicker">${esc(kicker)} · <span class="fiche-read">${minutes} ${esc(aboutText[locale].resources.watch.bar.read)}</span></p><h3>${esc(title)}</h3></div></header>
      <p class="fiche-summary">${esc(summary)}</p>
      <div class="fiche-body"><div><h4>${esc(l.steps)}</h4><ol class="fiche-steps">${steps.map(step => `<li>${esc(step)}</li>`).join('')}</ol></div>
        <div><h4>${esc(l.pitfalls)}</h4><ul class="fiche-pitfalls">${pitfalls.map(item => `<li>${icon('bell')}${esc(item)}</li>`).join('')}</ul></div></div>
      <footer><p class="pill-row"><span>${esc(l.modules)} :</span>${modules.filter(enabled).map(m => ctx.link(locale, m, enabled(m).name, 'pill')).join('')}</p>
        <details class="fiche-refs"><summary>${esc(l.refs)} (${refs.length})${icon('chevron')}</summary>${ctx.refs(refs)}</details></footer></article>`;
  };
  const bar = aboutText[locale].resources.watch.bar;
  const jump = aboutText[locale].resources.watch.jump;
  return `<div class="res-bar" data-res-bar><nav aria-label="${esc(bar.label)}">${jump.map(([id, label]) => `<a href="#${id}">${esc(label)}</a>`).join('')}</nav>
      <div class="res-search" hidden data-res-search data-results="${esc(bar.results)}"><label class="sr-only" for="res-q">${esc(bar.search)}</label>${icon('search')}<input id="res-q" type="search" placeholder="${esc(bar.search)}" autocomplete="off" data-res-input>
        <output data-res-count aria-live="polite"></output></div></div>
    <p class="watch-empty" hidden data-res-empty>${esc(bar.none)}</p>
    <section class="resources-block" id="parcours">${intro(r.startTitle)}<div class="resource-grid">${cards}</div></section>
    <section class="resources-block" id="fiches">${intro(r.fichesTitle)}<div class="fiche-grid">${fiches.map(fiche).join('')}</div>
      <p class="scope">${icon('document')}${esc(l.note)}</p></section>
    ${glossaryContent(locale)}
    ${watchContent(locale)}
    ${ctx.hasArticles ? `<section class="resources-block">${intro(r.articlesTitle)}${ctx.articles}</section>` : ''}`;
}

// Veille réglementaire datée, filtrable par thème et par portée (filtres ajoutés par JS ;
// tout reste visible sans JS). Les échéances futures sont regroupées sous « À venir ».
const dateTag = { fr: 'fr-FR', en: 'en-GB', ar: 'ar-DZ-u-nu-latn' };
function watchDate(locale, value) {
  const [y, m, d] = value.split('-').map(Number);
  if (!m) return String(y);
  const options = d ? { day: 'numeric', month: 'long', year: 'numeric' } : { month: 'long', year: 'numeric' };
  return new Intl.DateTimeFormat(dateTag[locale], { ...options, timeZone: 'UTC' }).format(new Date(Date.UTC(y, m - 1, d || 1)));
}
export function watchContent(locale, today = new Date().toISOString().slice(0, 10)) {
  const w = aboutText[locale].resources.watch;
  const count = (key, value) => watch.filter(entry => entry[key] === value).length;
  const themes = Object.keys(w.themes).filter(theme => count(2, theme));
  const scopes = Object.keys(w.scopes).filter(scope => count(3, scope));
  const isFuture = ([, date]) => (date.length === 4 ? `${date}-12-31` : date.length === 7 ? `${date}-31` : date) > today;
  const groups = [[w.upcoming, watch.filter(isFuture), true],
    ...[...new Set(watch.filter(e => !isFuture(e)).map(([, date]) => date.slice(0, 4)))].map(year => [year, watch.filter(e => !isFuture(e) && e[1].startsWith(year)), false])]
    .filter(([, list]) => list.length);
  const item = ([id, date, theme, scope]) => {
    const [title, use] = references[id][locale];
    return `<li data-theme="${theme}" data-scope="${scope}" data-search-item><time datetime="${date}">${esc(watchDate(locale, date))}</time>
      <div><p class="watch-tags"><span class="watch-scope is-${scope}">${esc(w.scopes[scope])}</span><span class="watch-theme is-${theme}">${esc(w.themes[theme])}</span></p><h4>${esc(title)}</h4><p>${esc(withoutSource(use))}</p>
      ${isSecondary(id) ? '' : `<a class="text-link" href="${references[id].url}" rel="noopener">${esc(w.official)}${icon('arrow')}</a>`}</div></li>`;
  };
  const filterRow = (kind, label, keys, names, index) => `<div class="watch-filter-row" role="group" aria-label="${esc(label)}"><span>${esc(label)}</span>
      <button type="button" aria-pressed="true" data-${kind}="">${esc(w.all)} <span>${watch.length}</span></button>${keys.map(key =>
      `<button type="button" aria-pressed="false" data-${kind}="${key}">${esc(names[key])} <span>${count(index, key)}</span></button>`).join('')}</div>`;
  return `<section class="resources-block watch" id="veille">${intro(w.intro)}
    <p class="watch-intl">${icon('globe')}${esc(w.intl)}</p>
    <div class="watch-filters" hidden data-watch-filters>${filterRow('scope', w.scope, scopes, w.scopes, 3)}${filterRow('theme', w.theme, themes, w.themes, 2)}</div>
    ${groups.map(([label, list, future]) => `<div class="watch-year${future ? ' is-upcoming' : ''}" data-watch-year><h3>${esc(label)}</h3><ol class="watch-list">${list.map(item).join('')}</ol></div>`).join('')}
    <p class="watch-empty" hidden data-watch-empty>${esc(w.none)}</p>
  </section>`;
}

// Page Solutions : entrée par besoin, socle commun (la grille modules × secteurs est ajoutée à part).
export function solutionsContent(site, locale, ctx) {
  const sp = text[locale].solutionsPage;
  const product = id => site.products.find(p => p.id === id && p.enabled);
  const chip = id => {
    const p = product(id);
    return p ? `<li>${ctx.link(locale, id, p.name, 'need-chip')}${p.status === 'upcoming' ? `<small>${esc(sp.upcoming)}</small>` : ''}</li>` : '';
  };
  return `<section class="resources-block">${intro(sp.needs)}
    <ol class="need-list">${sp.needList.map(([title, desc, modules]) => `<li><div><h3>${esc(title)}</h3><p>${esc(desc)}</p></div>
      <ol class="need-chain">${modules.map(chip).join('')}</ol></li>`).join('')}</ol></section>
    <section class="resources-block">${intro(sp.base)}
    <ul class="base-grid">${sp.baseList.map(([symbol, title, desc]) => `<li><span class="icon-box">${icon(symbol)}</span><div><h3>${esc(title)}</h3><p>${esc(desc)}</p></div></li>`).join('')}</ul></section>`;
}

// Haut de la page Ressources : accès rapides et trois dernières évolutions de la veille.
export function resourcesHero(locale, today = new Date().toISOString().slice(0, 10)) {
  const w = aboutText[locale].resources.watch;
  const past = ([, date]) => (date.length === 4 ? `${date}-12-31` : date.length === 7 ? `${date}-31` : date) <= today;
  const latest = watch.filter(past).slice(0, 3);
  return {
    extra: `<nav class="hero-jump" aria-label="${esc(w.latest)}">${w.jump.map(([id, label]) => `<a href="#${id}">${esc(label)}</a>`).join('')}</nav>`,
    aside: `<aside class="hero-latest"><p class="hero-latest-title">${icon('bell')}${esc(w.latest)}</p>
      <ol>${latest.map(([id, date, , scope]) => `<li><time datetime="${date}">${esc(watchDate(locale, date))}</time><span class="watch-scope is-${scope}">${esc(w.scopes[scope])}</span>
        ${isSecondary(id) ? `<span>${esc(references[id][locale][0])}</span>` : `<a href="${references[id].url}" rel="noopener">${esc(references[id][locale][0])}</a>`}</li>`).join('')}</ol>
      <a class="hero-latest-all" href="#veille">${esc(w.seeAll)}${icon('arrow')}</a></aside>`
  };
}

// Glossaire : filtres par thème, index alphabétique (FR, EN), un terme par entrée.
const letterOf = term => term.normalize('NFD').replace(/[\u0300-\u036f]/g, '').charAt(0).toUpperCase();
export function glossaryContent(locale) {
  const g = glossary[locale];
  const entries = [...g.entries].sort(([a], [b]) => a.localeCompare(b, locale));
  const latin = locale !== 'ar';
  const groups = latin ? [...new Set(entries.map(([t]) => letterOf(t)))] : [''];
  const entry = ([term, topic, def]) => `<div class="gloss-term" data-gloss-topic-of="${topic}" data-search-item><dt>${esc(term)}<span class="gloss-topic">${esc(g.topics[topic])}</span></dt><dd>${esc(def)}</dd></div>`;
  return `<section class="resources-block glossary" id="glossaire">${intro(g.intro)}
    <div class="watch-filters" hidden data-gloss-filters><div class="watch-filter-row"><button type="button" aria-pressed="true" data-gloss-topic="">${esc(g.all)} <span>${entries.length}</span></button>${glossaryTopics.map(topic =>
      `<button type="button" aria-pressed="false" data-gloss-topic="${topic}">${esc(g.topics[topic])} <span>${entries.filter(([, t]) => t === topic).length}</span></button>`).join('')}</div></div>
    ${latin ? `<p class="gloss-index">${groups.map(letter => `<a href="#gloss-${letter}">${letter}</a>`).join('')}</p>` : ''}
    <div class="gloss-groups">${groups.map(letter => `<div class="gloss-letter" data-gloss-group${latin ? ` id="gloss-${letter}"` : ''}>${latin ? `<h3>${letter}</h3>` : ''}<dl>${entries.filter(([t]) => !latin || letterOf(t) === letter).map(entry).join('')}</dl></div>`).join('')}</div>
  </section>`;
}

// Accueil : dernières évolutions de la veille, quand aucun article n’est publié.
export function latestWatchCards(locale, count = 3, today = new Date().toISOString().slice(0, 10)) {
  const w = aboutText[locale].resources.watch;
  const past = ([, date]) => (date.length === 4 ? `${date}-12-31` : date.length === 7 ? `${date}-31` : date) <= today;
  return `<ol class="latest-cards">${watch.filter(past).slice(0, count).map(([id, date, theme, scope]) => {
    const [title, use] = references[id][locale];
    return `<li><p class="watch-tags"><span class="watch-scope is-${scope}">${esc(w.scopes[scope])}</span><span class="watch-theme is-${theme}">${esc(w.themes[theme])}</span></p>
      <time datetime="${date}">${esc(watchDate(locale, date))}</time><h3>${isSecondary(id) ? esc(title) : `<a href="${references[id].url}" rel="noopener">${esc(title)}</a>`}</h3><p>${esc(withoutSource(use))}</p></li>`;
  }).join('')}</ol>`;
}
