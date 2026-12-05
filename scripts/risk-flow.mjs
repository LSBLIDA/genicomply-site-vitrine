// GeniRisk : comment le niveau de risque est calculé (schéma vertical animé, données fictives).
import { icon } from './icons.mjs';
const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const T = {
  fr: { eyebrow: 'Comment nous procédons', title: 'Le calcul du risque, étape par étape', intro: 'Les facteurs du dossier sont pondérés par la grille de votre établissement ; le niveau obtenu est expliqué, puis validé par un analyste.',
    cols: ['Les facteurs du dossier', 'Votre grille', 'Le résultat'], factors: [['Activité', '+18'], ['Pays et zones', '+12'], ['Produits et canaux', '+9'], ['Ancienneté de la relation', '+15']],
    grid: ['Grille de risque v3', 'Pondérations fixées par votre politique'], score: ['Niveau de risque', '54 / 100', 'Modéré'], decide: ['Analyste', 'Niveau validé', 'Motif saisi'], trace: 'Évaluation datée et historisée',
    steps: [['Des facteurs pondérés par votre grille', 'Activité, pays, produits et ancienneté sont lus dans le dossier, puis pondérés selon votre politique, dans une version datée.'], ['Un niveau expliqué, facteur par facteur', 'Faible, modéré ou élevé : la contribution de chaque facteur est visible pour l’analyste et l’inspection.'], ['Une décision validée et historisée', 'L’analyste confirme ou ajuste le niveau avec un motif ; chaque évaluation est conservée.']] },
  en: { eyebrow: 'How we work', title: 'Risk scoring, step by step', intro: 'The file’s factors are weighted by your institution’s grid; the resulting level is explained, then approved by an analyst.',
    cols: ['Factors in the file', 'Your grid', 'The outcome'], factors: [['Activity', '+18'], ['Countries and areas', '+12'], ['Products and channels', '+9'], ['Length of relationship', '+15']],
    grid: ['Risk grid v3', 'Weights set by your policy'], score: ['Risk level', '54 / 100', 'Medium'], decide: ['Analyst', 'Level approved', 'Reason recorded'], trace: 'Assessment dated and logged',
    steps: [['Factors weighted by your grid', 'Activity, countries, products and length of relationship are read from the file, then weighted by your policy, in a dated version.'], ['A level explained, factor by factor', 'Low, medium or high: each factor’s contribution is visible to the analyst and the inspection.'], ['A decision approved and logged', 'The analyst confirms or adjusts the level with a reason; every assessment is kept.']] },
  ar: { eyebrow: 'كيف نعمل', title: 'حساب المخاطر خطوة بخطوة', intro: 'تُرجَّح عوامل الملف وفق شبكة مؤسستكم، ويُشرح المستوى الناتج ثم يصادق عليه محلل.',
    cols: ['عوامل الملف', 'شبكتكم', 'النتيجة'], factors: [['النشاط', '+18'], ['البلدان والمناطق', '+12'], ['المنتجات والقنوات', '+9'], ['أقدمية العلاقة', '+15']],
    grid: ['شبكة المخاطر v3', 'أوزان تحددها سياستكم'], score: ['مستوى المخاطر', '54 / 100', 'متوسط'], decide: ['المحلل', 'المستوى مُصادَق عليه', 'السبب مُدوَّن'], trace: 'تقييم مؤرَّخ ومؤرشف',
    steps: [['عوامل ترجّحها شبكتكم', 'يُقرأ النشاط والبلدان والمنتجات وأقدمية العلاقة من الملف، ثم تُرجَّح وفق سياستكم في نسخة مؤرَّخة.'], ['مستوى مشروح عاملًا بعامل', 'منخفض أو متوسط أو مرتفع: مساهمة كل عامل ظاهرة للمحلل وللتفتيش.'], ['قرار مُصادَق عليه ومؤرشف', 'يؤكد المحلل المستوى أو يعدّله مع ذكر السبب، ويُحفظ كل تقييم.']] }
};

export function riskFlow(locale) {
  const t = T[locale], rtl = locale === 'ar', W = 560;
  const X = x => rtl ? W - x : x, R = (x, w) => rtl ? W - x - w : x;
  const cx = W / 2, fy = [50, 102, 154, 206];
  const paths = fy.map(y => `M${X(80)} ${y + 20} H ${X(46)} V 341 H ${X(80)}`);
  const down = `M${X(cx)} 376 L${X(cx)} 436`;
  const label = (y, i) => `<text x="${X(80)}" y="${y}" text-anchor="start" class="sf-col">${esc(t.cols[i])}</text>`;
  return `<section class="band screen-flow is-vertical risk-flow"><div class="wrap">
    <div class="sf-head"><p class="eyebrow">${esc(t.eyebrow)}</p><h2>${esc(t.title)}</h2><p>${esc(t.intro)}</p></div>
    <ul class="rk-cols">${t.steps.map(([h, p], i) => `<li><span class="rk-ic" aria-hidden="true">${icon(['layers', 'chart', 'check'][i])}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('')}</ul>
    <div class="rk-stage">
    <figure class="sf-figure"><svg viewBox="0 0 ${W} 770" role="img" aria-label="${esc(t.title)}">
      ${label(32, 0)}${label(292, 1)}${label(422, 2)}
      ${paths.map((d, i) => `<path class="sf-line" d="${d}"/><circle class="sf-dot" r="5"><animateMotion dur="2.2s" begin="${(i * 0.35).toFixed(2)}s" repeatCount="indefinite" path="${d}"/></circle>`).join('')}
      <path class="sf-line is-back" d="${down}"/><circle class="sf-dot is-back" r="5"><animateMotion dur="1.4s" begin="1.2s" repeatCount="indefinite" path="${down}"/></circle>
      ${fy.map((y, i) => `<g class="sf-src sf-src-${i + 1}"><rect x="${R(80, 400)}" y="${y}" width="400" height="40" rx="20"/><circle cx="${X(102)}" cy="${y + 20}" r="6.5" class="sf-ping"/>
        <text x="${X(120)}" y="${y + 25}" text-anchor="start" class="sf-src-t">${esc(t.factors[i][0])}</text><text x="${X(460)}" y="${y + 25}" text-anchor="${rtl ? 'start' : 'end'}" direction="ltr" class="sf-w">${esc(t.factors[i][1])}</text></g>`).join('')}
      <g class="sf-file"><rect x="${R(80, 400)}" y="306" width="400" height="70" rx="16"/>
        <text x="${X(cx)}" y="336" text-anchor="middle" class="sf-h">${esc(t.grid[0])}</text><text x="${X(cx)}" y="360" text-anchor="middle" class="sf-s">${esc(t.grid[1])}</text></g>
      <g class="sf-out sf-out-1"><rect x="${R(80, 400)}" y="436" width="400" height="124" rx="16"/>
        <text x="${X(104)}" y="466" text-anchor="start" class="sf-k">${esc(t.score[0])}</text><text x="${X(104)}" y="504" text-anchor="${rtl ? 'end' : 'start'}" direction="ltr" class="sf-big">${esc(t.score[1])}</text>
        <rect class="sf-tag is-warn" x="${R(364, 92)}" y="482" width="92" height="28" rx="14"/><text x="${X(410)}" y="501" text-anchor="middle" class="sf-tag-t">${esc(t.score[2])}</text>
        <rect class="sf-bar-bg" x="${R(104, 352)}" y="526" width="352" height="8" rx="4"/><rect class="sf-bar sf-bar-risk" x="${R(104, 190)}" y="526" width="190" height="8" rx="4"/></g>
      <g class="sf-out sf-out-2"><rect x="${R(80, 400)}" y="574" width="400" height="104" rx="16"/>
        <text x="${X(104)}" y="606" text-anchor="start" class="sf-k">${esc(t.decide[0])}</text><text x="${X(104)}" y="636" text-anchor="start" class="sf-h">${esc(t.decide[1])}</text>
        <text x="${X(104)}" y="660" text-anchor="start" class="sf-s">${esc(t.decide[2])}</text></g>
      <g class="sf-out sf-out-3"><rect class="sf-trace" x="${R(80, 400)}" y="692" width="400" height="44" rx="22"/><text x="${X(cx)}" y="720" text-anchor="middle" class="sf-trace-t">${esc(t.trace)}</text></g>
    </svg></figure>
    </div>
  </div></section>`;
}
