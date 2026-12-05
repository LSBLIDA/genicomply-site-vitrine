// GeniScreen : comment nous procédons au filtrage (animation SVG, sans nommer de site ni de fournisseur).
import { icon } from './icons.mjs';
const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const T = {
  fr: { cols: ['Le dossier', 'Les listes interrogées', 'Le résultat'], eyebrow: 'Comment nous procédons', title: 'Le filtrage, étape par étape', intro: 'Chaque personne du dossier est confrontée aux listes applicables ; les correspondances sont rapprochées, puis qualifiées par un analyste.',
    file: 'Dossier client', people: ['Client', 'Représentant', 'Bénéficiaire effectif'], sources: ['Sanctions · gel des fonds', 'Listes des correspondants', 'Personnes politiquement exposées', 'Listes internes'],
    match: ['Correspondance', 'Similarité 87 %', 'À qualifier'], decide: ['Analyste', 'Homonyme écarté', 'Motif saisi'], trace: 'Décision datée et tracée',
    steps: [['Le dossier part au filtrage', 'Client, représentants et bénéficiaires effectifs, à l’entrée en relation et à chaque mise à jour.'], ['Les listes sont interrogées', 'Selon la politique de l’établissement : sanctions, correspondants, PPE, listes internes.'], ['Les noms sont rapprochés', 'En arabe comme en français, variantes d’écriture comprises, avec un taux de similarité.'], ['Un analyste qualifie', 'Faux positif écarté ou cas escaladé : la décision, son auteur et son motif sont conservés.']] },
  en: { cols: ['The file', 'Lists queried', 'The outcome'], eyebrow: 'How we work', title: 'Screening, step by step', intro: 'Every person in the file is checked against the applicable lists; matches are compared, then qualified by an analyst.',
    file: 'Customer file', people: ['Customer', 'Representative', 'Beneficial owner'], sources: ['Sanctions · asset freezing', 'Correspondent lists', 'Politically exposed persons', 'Internal lists'],
    match: ['Match', 'Similarity 87%', 'To qualify'], decide: ['Analyst', 'Namesake cleared', 'Reason recorded'], trace: 'Decision dated and recorded',
    steps: [['The file goes to screening', 'Customer, representatives and beneficial owners, at onboarding and at every update.'], ['The lists are queried', 'According to the institution’s policy: sanctions, correspondents, PEPs, internal lists.'], ['Names are compared', 'In Arabic and French, spelling variants included, with a similarity rate.'], ['An analyst qualifies', 'False positive cleared or case escalated: the decision, its author and reason are kept.']] },
  ar: { cols: ['الملف', 'القوائم المستعلَمة', 'النتيجة'], eyebrow: 'كيف نعمل', title: 'الفحص خطوة بخطوة', intro: 'يُقارَن كل شخص في الملف بالقوائم المعمول بها، وتُقارَب حالات التطابق ثم يكيّفها محلل.',
    file: 'ملف العميل', people: ['العميل', 'الممثل', 'المستفيد الفعلي'], sources: ['العقوبات · تجميد الأموال', 'قوائم المراسلين', 'الأشخاص المعرّضون سياسيًا', 'القوائم الداخلية'],
    match: ['تطابق', 'نسبة التشابه 87%', 'للتكييف'], decide: ['المحلل', 'استُبعد تشابه الأسماء', 'السبب مُدوَّن'], trace: 'قرار مؤرَّخ وموثَّق',
    steps: [['يُحال الملف إلى الفحص', 'العميل والممثلون والمستفيدون الفعليون، عند الدخول في العلاقة وعند كل تحديث.'], ['تُستعلَم القوائم', 'حسب سياسة المؤسسة: العقوبات والمراسلون والمعرّضون سياسيًا والقوائم الداخلية.'], ['تُقارَب الأسماء', 'بالعربية والفرنسية، مع صيغ الكتابة المختلفة ونسبة تشابه.'], ['يكيّف المحلل الحالة', 'إيجابية خاطئة تُستبعد أو حالة تُصعَّد: يُحتفظ بالقرار وصاحبه وسببه.']] }
};

export function screenFlow(locale) {
  const t = T[locale], rtl = locale === 'ar', W = 980;
  // En arabe, le schéma est en miroir ; « start » suit déjà le sens de lecture (direction rtl).
  const X = x => rtl ? W - x : x, A = a => a;
  const srcY = [70, 150, 230, 310];
  const fileCx = 140, srcX = 470, outX = 800;
  const paths = srcY.map(y => `M${X(fileCx + 110)} 190 C ${X(300)} 190, ${X(310)} ${y}, ${X(srcX - 140)} ${y}`);
  const back = `M${X(srcX + 150)} 70 C ${X(650)} 70, ${X(660)} 150, ${X(outX - 110)} 150`;
  return `<section class="band screen-flow"><div class="wrap">
    <div class="sf-head"><p class="eyebrow">${esc(t.eyebrow)}</p><h2>${esc(t.title)}</h2><p>${esc(t.intro)}</p></div>
    <figure class="sf-figure"><svg viewBox="0 0 ${W} 396" role="img" aria-label="${esc(t.title)}">
      ${[[fileCx, 0], [srcX + 5, 1], [outX, 2]].map(([x, i]) => `<text x="${X(x)}" y="22" text-anchor="middle" class="sf-col">${esc(t.cols[i])}</text>`).join('')}
      <g transform="translate(0 16)">
      ${paths.map((d, i) => `<path class="sf-line" d="${d}"/><circle class="sf-dot" r="5"><animateMotion dur="2.4s" begin="${(i * 0.35).toFixed(2)}s" repeatCount="indefinite" path="${d}"/></circle>`).join('')}
      <path class="sf-line is-back" d="${back}"/><circle class="sf-dot is-back" r="5"><animateMotion dur="2.4s" begin="1.2s" repeatCount="indefinite" path="${back}"/></circle>
      <g class="sf-file"><rect x="${X(fileCx - 110) - (rtl ? 220 : 0)}" y="95" width="220" height="190" rx="18"/>
        <text x="${X(fileCx)}" y="132" text-anchor="middle" class="sf-h">${esc(t.file)}</text>
        ${t.people.map((p, i) => `<rect class="sf-chip sf-chip-${i + 1}" x="${X(fileCx - 90) - (rtl ? 180 : 0)}" y="${150 + i * 40}" width="180" height="30" rx="15"/><circle class="sf-av" cx="${X(fileCx - 72)}" cy="${165 + i * 40}" r="8"/><circle class="sf-av-h" cx="${X(fileCx - 72)}" cy="${162 + i * 40}" r="3"/><path class="sf-av-h" d="M${X(fileCx - 77)} ${170 + i * 40} Q ${X(fileCx - 72)} ${165 + i * 40} ${X(fileCx - 67)} ${170 + i * 40}"/><text x="${X(fileCx + 8)}" y="${170 + i * 40}" text-anchor="middle" class="sf-chip-t">${esc(p)}</text>`).join('')}</g>
      ${srcY.map((y, i) => `<g class="sf-src sf-src-${i + 1}"><rect x="${X(srcX - 140) - (rtl ? 290 : 0)}" y="${y - 24}" width="290" height="48" rx="24"/><circle cx="${X(srcX - 116)}" cy="${y}" r="7" class="sf-ping"/><text x="${X(srcX - 100)}" y="${y + 5}" text-anchor="${A('start')}" class="sf-src-t">${esc(t.sources[i])}</text></g>`).join('')}
      <g class="sf-out sf-out-1"><rect x="${X(outX - 110) - (rtl ? 220 : 0)}" y="96" width="220" height="108" rx="16"/>
        <text x="${X(outX - 90)}" y="126" text-anchor="${A('start')}" class="sf-k">${esc(t.match[0])}</text><text x="${X(outX - 90)}" y="154" text-anchor="${A('start')}" class="sf-h">${esc(t.match[1])}</text>
        <rect class="sf-bar-bg" x="${X(outX - 90) - (rtl ? 180 : 0)}" y="162" width="180" height="6" rx="3"/><rect class="sf-bar" x="${X(outX - 90) - (rtl ? 156.6 : 0)}" y="162" width="156.6" height="6" rx="3"/>
        <rect class="sf-tag is-warn" x="${X(outX - 90) - (rtl ? 110 : 0)}" y="174" width="110" height="24" rx="12"/><text x="${X(outX - 35)}" y="191" text-anchor="middle" class="sf-tag-t">${esc(t.match[2])}</text></g>
      <g class="sf-out sf-out-2"><rect x="${X(outX - 110) - (rtl ? 220 : 0)}" y="218" width="220" height="100" rx="16"/>
        <text x="${X(outX - 90)}" y="248" text-anchor="${A('start')}" class="sf-k">${esc(t.decide[0])}</text><text x="${X(outX - 90)}" y="276" text-anchor="${A('start')}" class="sf-h">${esc(t.decide[1])}</text>
        <text x="${X(outX - 90)}" y="300" text-anchor="${A('start')}" class="sf-s">${esc(t.decide[2])}</text></g>
      <g class="sf-out sf-out-3"><rect class="sf-trace" x="${X(outX - 110) - (rtl ? 220 : 0)}" y="332" width="220" height="34" rx="17"/><text x="${X(outX)}" y="354" text-anchor="middle" class="sf-trace-t">${esc(t.trace)}</text></g>
      </g></svg></figure>
    <ol class="sf-steps">${t.steps.map(([h, p], i) => `<li><span class="sf-ic" aria-hidden="true">${icon(['identity', 'search', 'layers', 'check'][i])}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('')}</ol>
  </div></section>`;
}
