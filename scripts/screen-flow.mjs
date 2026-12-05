// GeniKYC (filtrage inclus) : comment nous procédons au filtrage (animation SVG, sans nommer de site ni de fournisseur).
import { icon } from './icons.mjs';
const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const T = {
  fr: { fraudCol: 'Le contrôle documentaire', fraud: ['Pièces contrôlées', 'Authenticité, cohérence, validité'], cols: ['La collecte du dossier', 'Les listes interrogées', 'Le résultat'], eyebrow: 'Comment nous procédons', title: 'Le traitement du dossier, étape par étape', intro: 'Les pièces sont collectées selon la check-list, contrôlées par GeniFraud, puis chaque personne est filtrée sur les listes ; le niveau de risque est ensuite calculé par GeniRisk.',
    file: 'Dossier client', people: ['Client', 'Représentant', 'Bénéficiaire effectif'], sources: ['Sanctions · gel des fonds', 'Listes des correspondants', 'Personnes politiquement exposées', 'Listes internes'],
    match: ['Correspondance', 'Similarité 87 %', 'À qualifier'], decide: ['Analyste', 'Homonyme écarté', 'Motif saisi'], trace: 'Décision tracée, transmise à GeniRisk',
    steps: [['Les pièces sont collectées', 'Check-list du dossier : identité, justificatifs, représentants et bénéficiaires effectifs, à l’entrée en relation et à chaque mise à jour.'], ['Les pièces sont contrôlées', 'GeniFraud vérifie l’authenticité et la cohérence des pièces du dossier, avant le filtrage.'], ['Les listes sont interrogées', 'Selon la politique de l’établissement : sanctions, correspondants, PPE, listes internes.'], ['Les noms sont rapprochés', 'En arabe comme en français, variantes d’écriture comprises, avec un taux de similarité.'], ['Un analyste qualifie', 'Faux positif écarté ou cas escaladé : la décision, son auteur et son motif sont conservés.'], ['Le niveau de risque est calculé', 'GeniRisk reprend le dossier et le résultat du filtrage pour fixer le niveau et la vigilance à appliquer.']] },
  en: { fraudCol: 'Document checks', fraud: ['Documents checked', 'Authenticity, consistency, validity'], cols: ['File collection', 'Lists queried', 'The outcome'], eyebrow: 'How we work', title: 'Processing the file, step by step', intro: 'Documents are collected against the checklist, checked by GeniFraud, then each person is screened against the lists; GeniRisk then calculates the risk level.',
    file: 'Customer file', people: ['Customer', 'Representative', 'Beneficial owner'], sources: ['Sanctions · asset freezing', 'Correspondent lists', 'Politically exposed persons', 'Internal lists'],
    match: ['Match', 'Similarity 87%', 'To qualify'], decide: ['Analyst', 'Namesake cleared', 'Reason recorded'], trace: 'Decision recorded, sent to GeniRisk',
    steps: [['Documents are collected', 'File checklist: identity, supporting documents, representatives and beneficial owners, at onboarding and at every update.'], ['Documents are checked', 'GeniFraud checks the authenticity and consistency of the file’s documents, before screening.'], ['The lists are queried', 'According to the institution’s policy: sanctions, correspondents, PEPs, internal lists.'], ['Names are compared', 'In Arabic and French, spelling variants included, with a similarity rate.'], ['An analyst qualifies', 'False positive cleared or case escalated: the decision, its author and reason are kept.'], ['The risk level is calculated', 'GeniRisk takes the file and the screening result to set the level and the due diligence to apply.']] },
  ar: { fraudCol: 'التحقق من الوثائق', fraud: ['وثائق متحقَّق منها', 'الأصالة والاتساق والصلاحية'], cols: ['جمع الملف', 'القوائم المستعلَمة', 'النتيجة'], eyebrow: 'كيف نعمل', title: 'معالجة الملف خطوة بخطوة', intro: 'تُجمع الوثائق وفق قائمة التحقق، ويتحقق منها GeniFraud، ثم يُفحص كل شخص على القوائم، ويحسب GeniRisk بعدها مستوى المخاطر.',
    file: 'ملف العميل', people: ['العميل', 'الممثل', 'المستفيد الفعلي'], sources: ['العقوبات · تجميد الأموال', 'قوائم المراسلين', 'الأشخاص المعرّضون سياسيًا', 'القوائم الداخلية'],
    match: ['تطابق', 'نسبة التشابه 87%', 'للتكييف'], decide: ['المحلل', 'استُبعد تشابه الأسماء', 'السبب مُدوَّن'], trace: 'قرار موثَّق، مُحال إلى GeniRisk',
    steps: [['تُجمع الوثائق', 'قائمة تحقق الملف: الهوية والمستندات الداعمة والممثلون والمستفيدون الفعليون، عند الدخول في العلاقة وعند كل تحديث.'], ['تُفحص الوثائق', 'يتحقق GeniFraud من أصالة وثائق الملف واتساقها، قبل الفحص على القوائم.'], ['تُستعلَم القوائم', 'حسب سياسة المؤسسة: العقوبات والمراسلون والمعرّضون سياسيًا والقوائم الداخلية.'], ['تُقارَب الأسماء', 'بالعربية والفرنسية، مع صيغ الكتابة المختلفة ونسبة تشابه.'], ['يكيّف المحلل الحالة', 'إيجابية خاطئة تُستبعد أو حالة تُصعَّد: يُحتفظ بالقرار وصاحبه وسببه.'], ['يُحسب مستوى المخاطر', 'يأخذ GeniRisk الملف ونتيجة الفحص لتحديد المستوى واليقظة الواجب تطبيقها.']] }
};

// Correspondance bancaire : ce que le filtrage couvre quand l'établissement agit comme banque correspondante.
const CB = {
  fr: { eyebrow: 'Cas particulier', title: 'Correspondance bancaire : ce que le filtrage couvre',
    intro: 'Quand l’établissement agit comme banque correspondante, le filtrage s’étend à la banque cliente et à son environnement.',
    items: [['Pas de banque sans présence physique', 'Le correspondant est vérifié avant l’ouverture : aucun compte pour une banque sans implantation réelle dans son pays.'],
      ['La banque cliente et son entourage filtrés', 'Direction, actionnaires et tiers qui utiliseront les services du correspondant sont confrontés aux listes de sanctions et de PPE.'],
      ['Le pays du correspondant pris en compte', 'Un pays à haut risque, ou jugé non coopératif par le GAFI, entraîne des contrôles préalables plus rigoureux.'],
      ['Les comptes utilisés par des tiers signalés', 'Comptes « payable-through » et opérations pour compte de tiers sont signalés pour un examen renforcé.']],
    note: 'Le dossier KYB du correspondant relève de GeniKYC ; son niveau de risque et la vigilance renforcée, de GeniRisk.' },
  en: { eyebrow: 'Special case', title: 'Correspondent banking: what screening covers',
    intro: 'When the institution acts as a correspondent bank, screening extends to the respondent bank and its surroundings.',
    items: [['No bank without physical presence', 'The respondent is checked before opening: no account for a bank with no real presence in its country.'],
      ['The respondent bank and its circle screened', 'Management, shareholders and third parties who will use the correspondent services are checked against sanctions and PEP lists.'],
      ['The respondent’s country taken into account', 'A high-risk country, or one the FATF deems non-cooperative, triggers stricter prior checks.'],
      ['Accounts used by third parties flagged', '“Payable-through” accounts and transactions on behalf of third parties are flagged for enhanced review.']],
    note: 'The respondent’s KYB file is handled by GeniKYC; its risk level and enhanced due diligence by GeniRisk.' },
  ar: { eyebrow: 'حالة خاصة', title: 'المراسلة المصرفية: ما يشمله الفحص',
    intro: 'عندما تعمل المؤسسة بصفتها بنكًا مراسلًا، يمتد الفحص إلى البنك العميل وإلى محيطه.',
    items: [['لا بنك دون وجود فعلي', 'يُتحقَّق من البنك المراسل قبل الفتح: لا حساب لبنك ليس له وجود فعلي في بلده.'],
      ['فحص البنك العميل ومحيطه', 'تُقارَن الإدارة والمساهمون والأطراف الثالثة التي ستستعمل خدمات المراسلة بقوائم العقوبات والأشخاص المعرضين سياسيًا.'],
      ['مراعاة بلد البنك المراسل', 'يستدعي البلد عالي المخاطر، أو الذي تعتبره مجموعة العمل المالي غير متعاون، تحققات مسبقة أكثر صرامة.'],
      ['الإشارة إلى الحسابات التي يستعملها الغير', 'يُشار إلى حسابات «payable-through» والعمليات لحساب الغير لفحص معزَّز.']],
    note: 'ملف KYB للبنك المراسل من اختصاص GeniKYC، ومستوى مخاطره واليقظة المشددة من اختصاص GeniRisk.' }
};

export function correspondentBlock(locale, band = false) {
  const c = CB[locale];
  const block = `<div class="sf-cb" id="correspondance-bancaire"><p class="eyebrow">${esc(c.eyebrow)}</p><h3 class="sf-cb-title">${esc(c.title)}</h3><p class="sf-cb-intro">${esc(c.intro)}</p>
      <ol class="sf-cb-list">${c.items.map(([h, p], i) => `<li><span class="sf-cb-n" aria-hidden="true">${i + 1}</span><div><h4>${esc(h)}</h4><p>${esc(p)}</p></div></li>`).join('')}</ol>
      <p class="sf-cb-note">${esc(c.note)}</p></div>`;
  return band ? `<section class="band cb-band"><div class="wrap">${block}</div></section>` : block;
}

export function screenFlow(locale, part = 'all') {
  const t = T[locale], rtl = locale === 'ar', W = 560;
  // Schéma vertical : le dossier en haut, les listes au milieu, le résultat en bas. En arabe, miroir horizontal.
  const X = x => rtl ? W - x : x, R = (x, w) => rtl ? W - x - w : x;
  const cx = W / 2, pillY = [324, 376, 428, 480], pw = 400, ph = 40;
  // Tronc commun à gauche, une branche par liste (comme un arbre).
  const paths = pillY.map(y => `M${X(80)} 341 H ${X(46)} V ${y + 130} H ${X(80)}`);
  const toFraud = `M${X(cx)} 252 V 306`;
  const back = `M${X(cx)} 520 L${X(cx)} 570`;
  const label = (y, i) => `<text x="${X(80)}" y="${y}" text-anchor="start" class="sf-col">${esc(t.cols[i])}</text>`;
  const fig = `    <figure class="sf-figure"><svg viewBox="0 0 ${W} 990" role="img" aria-label="${esc(t.title)}">
      ${label(32, 0)}<text x="${X(80)}" y="292" text-anchor="start" class="sf-col">${esc(t.fraudCol)}</text>
      <path class="sf-line" d="${toFraud}"/><circle class="sf-dot" r="5"><animateMotion dur="1.4s" repeatCount="indefinite" path="${toFraud}"/></circle>
      ${paths.map((d, i) => `<path class="sf-line" d="${d}"/><circle class="sf-dot" r="5"><animateMotion dur="2.2s" begin="${(i * 0.35).toFixed(2)}s" repeatCount="indefinite" path="${d}"/></circle>`).join('')}
      <g class="sf-file"><rect x="${R(80, 400)}" y="46" width="400" height="206" rx="18"/>
        <text x="${X(cx)}" y="84" text-anchor="middle" class="sf-h">${esc(t.file)}</text>
        ${t.people.map((p, i) => { const y = 104 + i * 46; return `<rect class="sf-chip sf-chip-${i + 1}" x="${R(104, 352)}" y="${y}" width="352" height="36" rx="18"/><circle class="sf-av" cx="${X(128)}" cy="${y + 18}" r="9"/><circle class="sf-av-h" cx="${X(128)}" cy="${y + 15}" r="3.2"/><path class="sf-av-h" d="M${X(122)} ${y + 24} Q ${X(128)} ${y + 18} ${X(134)} ${y + 24}"/><text x="${X(cx + 10)}" y="${y + 23}" text-anchor="middle" class="sf-chip-t">${esc(p)}</text>`; }).join('')}</g>
      <g class="sf-fraud"><rect x="${R(80, 400)}" y="306" width="400" height="70" rx="16"/>
        <rect class="sf-fraud-ic" x="${R(100, 30)}" y="326" width="30" height="30" rx="8"/><path class="sf-fraud-ck" d="${(o => `M${o} 341 L${o + 5} 346 L${o + 14} 336`)(rtl ? X(122) : X(108))}"/>
        <text x="${X(144)}" y="337" text-anchor="start" class="sf-h">${esc(t.fraud[0])}</text><text x="${X(144)}" y="359" text-anchor="start" class="sf-s">${esc(t.fraud[1])}</text>
        <rect class="sf-tag is-fraud" x="${R(374, 90)}" y="314" width="90" height="24" rx="12"/><text x="${X(419)}" y="331" text-anchor="middle" class="sf-tag-t is-fraud">GeniFraud</text></g>
      <g transform="translate(0 110)">${label(306, 1)}${label(556, 2)}
      <path class="sf-line is-back" d="${back}"/><circle class="sf-dot is-back" r="5"><animateMotion dur="1.6s" begin="1.2s" repeatCount="indefinite" path="${back}"/></circle>
      ${pillY.map((y, i) => `<g class="sf-src sf-src-${i + 1}"><rect x="${R(80, pw)}" y="${y}" width="${pw}" height="${ph}" rx="20"/><circle cx="${X(102)}" cy="${y + 20}" r="6.5" class="sf-ping"/><text x="${X(120)}" y="${y + 25}" text-anchor="start" class="sf-src-t">${esc(t.sources[i])}</text></g>`).join('')}
      <g class="sf-out sf-out-1"><rect x="${R(80, 400)}" y="570" width="400" height="116" rx="16"/>
        <text x="${X(104)}" y="602" text-anchor="start" class="sf-k">${esc(t.match[0])}</text><text x="${X(104)}" y="632" text-anchor="start" class="sf-h">${esc(t.match[1])}</text>
        <rect class="sf-bar-bg" x="${R(104, 352)}" y="648" width="352" height="7" rx="3.5"/><rect class="sf-bar" x="${R(104, 306)}" y="648" width="306" height="7" rx="3.5"/>
        <rect class="sf-tag is-warn" x="${R(352, 104)}" y="612" width="104" height="26" rx="13"/><text x="${X(404)}" y="630" text-anchor="middle" class="sf-tag-t">${esc(t.match[2])}</text></g>
      <g class="sf-out sf-out-2"><rect x="${R(80, 400)}" y="700" width="400" height="108" rx="16"/>
        <text x="${X(104)}" y="732" text-anchor="start" class="sf-k">${esc(t.decide[0])}</text><text x="${X(104)}" y="762" text-anchor="start" class="sf-h">${esc(t.decide[1])}</text>
        <text x="${X(104)}" y="788" text-anchor="start" class="sf-s">${esc(t.decide[2])}</text></g>
      <g class="sf-out sf-out-3"><rect class="sf-trace" x="${R(80, 400)}" y="822" width="400" height="44" rx="22"/><text x="${X(cx)}" y="850" text-anchor="middle" class="sf-trace-t">${esc(t.trace)}</text></g>
      </g>
    </svg></figure>
`;
  if (part === 'figure') return `<div class="screen-flow is-vertical is-hero">${fig}</div>`;
  return `<section class="band screen-flow is-vertical${part === 'steps' ? ' is-steps' : ''}"><div class="wrap">
    <div class="sf-head"><p class="eyebrow">${esc(t.eyebrow)}</p><h2>${esc(t.title)}</h2><p>${esc(t.intro)}</p></div>
    <div class="sf-grid">
${part === 'steps' ? '' : fig}    <ol class="sf-steps">${t.steps.map(([h, p], i) => `<li><span class="sf-ic" aria-hidden="true">${icon(['identity', 'document', 'search', 'layers', 'check', 'chart'][i])}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('')}</ol>
    </div>
    ${part !== 'figure' ? correspondentBlock(locale) : ''}
  </div></section>`;
}
