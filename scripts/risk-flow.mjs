// GeniRisk : comment le niveau de risque est calculé (schéma vertical animé, données fictives).
import { icon } from './icons.mjs';
const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const T = {
  fr: { eyebrow: 'Comment nous procédons', title: 'Le calcul du risque, étape par étape', intro: 'Les facteurs du dossier sont pondérés par la grille de votre établissement ; le niveau obtenu est expliqué, puis validé par un analyste.',
    cols: ['Les facteurs du dossier', 'Votre grille', 'Le résultat'], factors: [['Activité', '+18'], ['Pays et zones', '+12'], ['Produits et canaux', '+9'], ['Ancienneté de la relation', '+15']],
    grid: ['Grille de risque v3', 'Pondérations fixées par votre politique'], score: ['Niveau de risque', '54 / 100', 'Modéré'], decide: ['Analyste', 'Niveau validé', 'Motif saisi'], trace: 'Évaluation datée et historisée',
    cards: { levels: ['Faible', 'Modéré', 'Élevé'], gauge: ['Niveau de risque', 'Modéré', 'Plus haut facteur', 'Pondéré'], hist: [['EV-1042', 'il y a 2 min', 'Nouvelle activité · import', 'Faible → Modéré'], ['EV-1041', 'il y a 1 h', 'Pays à haut risque ajouté', 'Modéré → Élevé'], ['EV-1040', 'hier', 'Revue périodique', 'Inchangé']], rule: ['SI', 'Pays', 'haut risque', 'ET', 'Activité', 'sensible', 'ALORS', ['Vigilance standard', 'Revue analyste', 'Vigilance renforcée']] },
    steps: [['Repérer les clients à risque élevé', 'Activité, pays, produits et ancienneté sont pondérés par votre grille : le niveau ressort, avec le facteur qui pèse le plus.'], ['Une trace de chaque réévaluation', 'Chaque changement dans le dossier déclenche une nouvelle évaluation, datée, avec l’ancien et le nouveau niveau.'], ['Une politique appliquée partout', 'Vos règles décident de la suite : vigilance standard, revue par un analyste ou vigilance renforcée, dans toutes les agences.']] },
  en: { eyebrow: 'How we work', title: 'Risk scoring, step by step', intro: 'The file’s factors are weighted by your institution’s grid; the resulting level is explained, then approved by an analyst.',
    cols: ['Factors in the file', 'Your grid', 'The outcome'], factors: [['Activity', '+18'], ['Countries and areas', '+12'], ['Products and channels', '+9'], ['Length of relationship', '+15']],
    grid: ['Risk grid v3', 'Weights set by your policy'], score: ['Risk level', '54 / 100', 'Medium'], decide: ['Analyst', 'Level approved', 'Reason recorded'], trace: 'Assessment dated and logged',
    cards: { levels: ['Low', 'Medium', 'High'], gauge: ['Risk level', 'Medium', 'Top factor', 'Weighted'], hist: [['EV-1042', '2 min ago', 'New activity · import', 'Low → Medium'], ['EV-1041', '1 h ago', 'High-risk country added', 'Medium → High'], ['EV-1040', 'yesterday', 'Periodic review', 'Unchanged']], rule: ['IF', 'Country', 'high risk', 'AND', 'Activity', 'sensitive', 'THEN', ['Standard', 'Analyst review', 'Enhanced']] },
    steps: [['Spot high-risk customers', 'Activity, countries, products and length of relationship are weighted by your grid: the level stands out, with the factor that weighs most.'], ['A record of every re-scoring', 'Every change in the file triggers a new, dated assessment, with the previous and new level.'], ['One policy, applied everywhere', 'Your rules decide what comes next: standard, analyst review or enhanced due diligence, in every branch.']] },
  ar: { eyebrow: 'كيف نعمل', title: 'حساب المخاطر خطوة بخطوة', intro: 'تُرجَّح عوامل الملف وفق شبكة مؤسستكم، ويُشرح المستوى الناتج ثم يصادق عليه محلل.',
    cols: ['عوامل الملف', 'شبكتكم', 'النتيجة'], factors: [['النشاط', '+18'], ['البلدان والمناطق', '+12'], ['المنتجات والقنوات', '+9'], ['أقدمية العلاقة', '+15']],
    grid: ['شبكة المخاطر v3', 'أوزان تحددها سياستكم'], score: ['مستوى المخاطر', '54 / 100', 'متوسط'], decide: ['المحلل', 'المستوى مُصادَق عليه', 'السبب مُدوَّن'], trace: 'تقييم مؤرَّخ ومؤرشف',
    cards: { levels: ['منخفض', 'متوسط', 'مرتفع'], gauge: ['مستوى المخاطر', 'متوسط', 'أعلى عامل', 'مرجَّح'], hist: [['EV-1042', 'منذ دقيقتين', 'نشاط جديد · استيراد', 'منخفض ← متوسط'], ['EV-1041', 'منذ ساعة', 'إضافة بلد عالي المخاطر', 'متوسط ← مرتفع'], ['EV-1040', 'أمس', 'مراجعة دورية', 'دون تغيير']], rule: ['إذا', 'البلد', 'عالي المخاطر', 'و', 'النشاط', 'حساس', 'إذن', ['يقظة عادية', 'مراجعة المحلل', 'يقظة مشددة']] },
    steps: [['رصد العملاء ذوي المخاطر المرتفعة', 'يُرجَّح النشاط والبلدان والمنتجات وأقدمية العلاقة وفق شبكتكم: يظهر المستوى مع العامل الأكثر تأثيرًا.'], ['أثر لكل إعادة تقييم', 'كل تغيير في الملف يطلق تقييمًا جديدًا مؤرَّخًا، مع المستوى السابق والجديد.'], ['سياسة تُطبَّق في كل مكان', 'تحدد قواعدكم الخطوة التالية: يقظة عادية أو مراجعة المحلل أو يقظة مشددة، في كل الوكالات.']] }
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
    <div class="rk-cards">
      <article class="rk-card"><span class="rk-badge" aria-hidden="true">${icon('chart')}</span>
        <div class="rk-mock rk-gauge"><svg viewBox="0 0 200 120" aria-hidden="true">
          <path class="rk-seg rk-seg-1" d="M20 105 A80 80 0 0 1 180 105" pathLength="100" stroke-dasharray="32 100"/>
          <path class="rk-seg rk-seg-2" d="M20 105 A80 80 0 0 1 180 105" pathLength="100" stroke-dasharray="0 34 32 100"/>
          <path class="rk-seg rk-seg-3" d="M20 105 A80 80 0 0 1 180 105" pathLength="100" stroke-dasharray="0 68 32 100"/>
          <g class="rk-needle"><line x1="100" y1="105" x2="38" y2="105"/><circle cx="100" cy="105" r="6"/></g></svg>
          <div class="rk-gauge-c"><b>54</b><span>${esc(t.cards.gauge[1])}</span></div>
          <ul class="rk-levels">${t.cards.levels.map((lv, i) => `<li class="rk-lv rk-lv-${i + 1}${i === 1 ? ' is-on' : ''}"><i></i>${esc(lv)}</li>`).join('')}</ul></div>
        <h3>${esc(t.steps[0][0])}</h3><p>${esc(t.steps[0][1])}</p></article>
      <article class="rk-card"><span class="rk-badge" aria-hidden="true">${icon('calendar')}</span>
        <div class="rk-mock rk-hist">${t.cards.hist.map(([id, when, what, lvl], i) => `<div class="rk-row rk-row-${i + 1}"><p><b dir="ltr">${esc(id)}</b> <small>${esc(when)}</small></p><p><span>${esc(what)}</span><em class="${i === 1 ? 'is-high' : i === 0 ? 'is-warn' : ''}">${esc(lvl)}</em></p></div>`).join('')}</div>
        <h3>${esc(t.steps[1][0])}</h3><p>${esc(t.steps[1][1])}</p></article>
      <article class="rk-card"><span class="rk-badge" aria-hidden="true">${icon('layers')}</span>
        <div class="rk-mock rk-rule"><small>${esc(t.cards.rule[0])}</small><p><span class="rk-sel">${esc(t.cards.rule[1])}</span><span class="rk-op">=</span><span class="rk-val">${esc(t.cards.rule[2])}</span></p>
          <small>${esc(t.cards.rule[3])}</small><p><span class="rk-sel">${esc(t.cards.rule[4])}</span><span class="rk-op">=</span><span class="rk-val">${esc(t.cards.rule[5])}</span></p>
          <small>${esc(t.cards.rule[6])}</small><p class="rk-then">${t.cards.rule[7].map((a, i) => `<span class="rk-act rk-act-${i + 1}">${esc(a)}</span>`).join('')}</p></div>
        <h3>${esc(t.steps[2][0])}</h3><p>${esc(t.steps[2][1])}</p></article>
    </div>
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
        ${[0, 1, 2].map(k => `<rect class="sf-lvl sf-lvl-${k + 1}" x="${R(104 + k * 119, 114)}" y="524" width="114" height="8" rx="4"/><text x="${X(104 + k * 119 + 57)}" y="549" text-anchor="middle" class="sf-lvl-t${k === 1 ? ' is-on' : ''}">${esc(t.cards.levels[k])}</text>`).join('')}
        <path class="sf-mark" d="M${X(294)} 520 l-6 -9 h12 z"/></g>
      <g class="sf-out sf-out-2"><rect x="${R(80, 400)}" y="574" width="400" height="104" rx="16"/>
        <text x="${X(104)}" y="606" text-anchor="start" class="sf-k">${esc(t.decide[0])}</text><text x="${X(104)}" y="636" text-anchor="start" class="sf-h">${esc(t.decide[1])}</text>
        <text x="${X(104)}" y="660" text-anchor="start" class="sf-s">${esc(t.decide[2])}</text></g>
      <g class="sf-out sf-out-3"><rect class="sf-trace" x="${R(80, 400)}" y="692" width="400" height="44" rx="22"/><text x="${X(cx)}" y="720" text-anchor="middle" class="sf-trace-t">${esc(t.trace)}</text></g>
    </svg></figure>
    </div>
  </div></section>`;
}
