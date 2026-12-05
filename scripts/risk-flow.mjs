// GeniRisk : comment le niveau de risque est calculé (schéma vertical animé, données fictives).
import { icon } from './icons.mjs';
import { riskDecision } from './risk-decision.mjs';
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

const C = {
  fr: { client: ['Dossier client', 'CL-20481', ['Entreprise', 'Import-export', 'Agence']], level: 'Niveau de risque', kv: [['Facteur le plus élevé', 'Élevé', 'is-high'], ['Risque pondéré', 'Modéré', 'is-warn']],
    hist: [['EV-1042', 'il y a 1 min', 'Pays à haut risque ajouté', 'niveau = élevé'], ['EV-1041', 'il y a 1 min', 'Bénéficiaire effectif modifié', 'niveau = élevé'], ['EV-1040', 'il y a 3 min', 'Nouvelle activité · import', 'niveau = modéré'], ['EV-1039', 'il y a 5 min', 'Revue périodique', 'niveau = faible']],
    rule: ['SI', 'Score de risque', '≥', '60', 'ET', 'Ancienneté', '<', '6 mois', 'ALORS'], acts: ['Valider', 'Revue analyste', 'Refuser'] },
  en: { client: ['Customer file', 'CL-20481', ['Company', 'Import-export', 'Branch']], level: 'Risk level', kv: [['Highest factor', 'High', 'is-high'], ['Weighted risk', 'Medium', 'is-warn']],
    hist: [['EV-1042', '1 min ago', 'High-risk country added', 'level = high'], ['EV-1041', '1 min ago', 'Beneficial owner changed', 'level = high'], ['EV-1040', '3 min ago', 'New activity · import', 'level = medium'], ['EV-1039', '5 min ago', 'Periodic review', 'level = low']],
    rule: ['IF', 'Risk score', '≥', '60', 'AND', 'Relationship age', '<', '6 months', 'THEN'], acts: ['Approve', 'Analyst review', 'Decline'] },
  ar: { client: ['ملف العميل', 'CL-20481', ['شركة', 'استيراد وتصدير', 'وكالة']], level: 'مستوى المخاطر', kv: [['أعلى عامل', 'مرتفع', 'is-high'], ['المخاطر المرجَّحة', 'متوسط', 'is-warn']],
    hist: [['EV-1042', 'منذ دقيقة', 'إضافة بلد عالي المخاطر', 'المستوى = مرتفع'], ['EV-1041', 'منذ دقيقة', 'تغيير المستفيد الفعلي', 'المستوى = مرتفع'], ['EV-1040', 'منذ 3 دقائق', 'نشاط جديد · استيراد', 'المستوى = متوسط'], ['EV-1039', 'منذ 5 دقائق', 'مراجعة دورية', 'المستوى = منخفض']],
    rule: ['إذا', 'درجة المخاطر', '≥', '60', 'و', 'أقدمية العلاقة', '<', '6 أشهر', 'إذن'], acts: ['قبول', 'مراجعة المحلل', 'رفض'] }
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
    <div class="rk-cards">${(() => { const c = C[locale], chev = '<svg class="rk-chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5"/></svg>';
      const tone = v => /élevé|high|مرتفع/.test(v) ? 'is-high' : /modéré|medium|متوسط/.test(v) ? 'is-warn' : 'is-low';
      const ic = ['<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5 6.5 12 13 4.5"/></svg>', '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2.5 14 13H2z"/><path d="M8 6.5v3"/></svg>', '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg>'];
      return `
      <article class="rk-card"><div class="rk-visual">
        <div class="rk-mock rk-client"><p><span class="rk-av" aria-hidden="true"><svg viewBox="0 0 16 16"><circle cx="8" cy="5.5" r="2.6"/><path d="M3 14c.6-2.8 2.6-4.2 5-4.2s4.4 1.4 5 4.2"/></svg></span><b>${esc(c.client[0])}</b><small dir="ltr">${esc(c.client[1])}</small></p>
          <ul>${c.client[2].map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
        <div class="rk-mock rk-gauge"><div class="rk-g"><svg viewBox="0 0 200 120" aria-hidden="true"><g>
          <path class="rk-seg rk-seg-1" d="M20 105 A80 80 0 0 1 180 105" pathLength="100" stroke-dasharray="32 100"/>
          <path class="rk-seg rk-seg-2" d="M20 105 A80 80 0 0 1 180 105" pathLength="100" stroke-dasharray="0 34 32 100"/>
          <path class="rk-seg rk-seg-3" d="M20 105 A80 80 0 0 1 180 105" pathLength="100" stroke-dasharray="0 68 32 100"/>
          <g class="rk-needle"><line x1="100" y1="105" x2="45" y2="105"/><circle cx="100" cy="105" r="6"/></g></g></svg>
          <p><b>${esc(t.cards.levels[1])}</b><span>${esc(c.level)}</span></p></div>
          <ul class="rk-kv">${c.kv.map(([k, v, cl]) => `<li><span>${esc(k)}</span><em class="${cl}">${esc(v)}</em></li>`).join('')}</ul></div></div>
        <h3>${esc(t.steps[0][0])}</h3><p>${esc(t.steps[0][1])}</p></article>
      <article class="rk-card"><div class="rk-visual"><div class="rk-mock rk-hist">${c.hist.map(([id, when, what, lvl], i) => `<div class="rk-row rk-row-${i + 1}"><p><b dir="ltr">${esc(id)}</b> <small>${esc(when)}</small></p><p><span>${esc(what)}</span><em class="${tone(lvl)}">${esc(lvl)}</em></p></div>`).join('')}</div></div>
        <h3>${esc(t.steps[1][0])}</h3><p>${esc(t.steps[1][1])}</p></article>
      <article class="rk-card"><div class="rk-visual"><div class="rk-mock rk-rule">
          <small>${esc(c.rule[0])}</small><p><span class="rk-sel">${esc(c.rule[1])}${chev}</span><span class="rk-op" dir="ltr">${esc(c.rule[2])}${chev}</span><span class="rk-val" dir="ltr">${esc(c.rule[3])}</span></p>
          <small>${esc(c.rule[4])}</small><p><span class="rk-sel">${esc(c.rule[5])}${chev}</span><span class="rk-op" dir="ltr">${esc(c.rule[6])}${chev}</span><span class="rk-val">${esc(c.rule[7])}</span></p></div>
        <small class="rk-then-k">${esc(c.rule[8])}</small><p class="rk-then">${c.acts.map((a, i) => `<span class="rk-act rk-act-${i + 1}">${ic[i]}${esc(a)}</span>`).join('')}</p></div>
        <h3>${esc(t.steps[2][0])}</h3><p>${esc(t.steps[2][1])}</p></article>`; })()}
    </div>
    ${riskDecision(locale)}
  </div></section>`;
}
