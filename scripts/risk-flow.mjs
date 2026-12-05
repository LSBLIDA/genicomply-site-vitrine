// GeniRisk : comment le niveau de risque est calculé (schéma vertical animé, données fictives).
import { icon } from './icons.mjs';
import { riskDecision } from './risk-decision.mjs';
import { riskVigilance } from './risk-vigilance.mjs';
const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const T = {
  fr: { eyebrow: 'Comment nous procédons', title: 'Le calcul du risque, en mouvement', intro: 'Le dossier reçu de GeniKYC et les résultats du filtrage GeniScreen alimentent le calcul. GeniRisk pondère les facteurs avec la grille de votre établissement, fixe le niveau de risque et en déduit la vigilance à appliquer, avant validation par l’analyste.',
    cols: ['Les facteurs du dossier', 'Votre grille', 'Le résultat'], factors: [['Activité', '+18'], ['Pays et zones', '+12'], ['Produits et canaux', '+9'], ['Ancienneté de la relation', '+15']],
    grid: ['Grille de risque v3', 'Pondérations fixées par votre politique'], score: ['Niveau de risque', '54 / 100', 'Modéré'], decide: ['Analyste', 'Niveau validé', 'Motif saisi'], trace: 'Évaluation datée et historisée',
    cards: { levels: ['Faible', 'Modéré', 'Élevé'], gauge: ['Niveau de risque', 'Modéré', 'Plus haut facteur', 'Pondéré'], hist: [['EV-1042', 'il y a 2 min', 'Nouvelle activité · import', 'Faible → Modéré'], ['EV-1041', 'il y a 1 h', 'Pays à haut risque ajouté', 'Modéré → Élevé'], ['EV-1040', 'hier', 'Revue périodique', 'Inchangé']], rule: ['SI', 'Pays', 'haut risque', 'ET', 'Activité', 'sensible', 'ALORS', ['Vigilance standard', 'Revue analyste', 'Vigilance renforcée']] },
    steps: [['Repérer les clients à risque élevé', 'Activité, pays, produits et ancienneté sont pondérés par votre grille : le niveau ressort, avec le facteur qui pèse le plus.'], ['Une trace de chaque réévaluation', 'Chaque changement dans le dossier déclenche une nouvelle évaluation, datée, avec l’ancien et le nouveau niveau.'], ['Une politique appliquée partout', 'Vos règles décident de la suite : vigilance standard, revue par un analyste ou vigilance renforcée, dans toutes les agences.']] },
  en: { eyebrow: 'How we work', title: 'Risk scoring, in motion', intro: 'The file received from GeniKYC and the GeniScreen screening results feed the calculation. GeniRisk weights the factors with your institution’s grid, sets the risk level and derives the due diligence to apply, before analyst validation.',
    cols: ['Factors in the file', 'Your grid', 'The outcome'], factors: [['Activity', '+18'], ['Countries and areas', '+12'], ['Products and channels', '+9'], ['Length of relationship', '+15']],
    grid: ['Risk grid v3', 'Weights set by your policy'], score: ['Risk level', '54 / 100', 'Medium'], decide: ['Analyst', 'Level approved', 'Reason recorded'], trace: 'Assessment dated and logged',
    cards: { levels: ['Low', 'Medium', 'High'], gauge: ['Risk level', 'Medium', 'Top factor', 'Weighted'], hist: [['EV-1042', '2 min ago', 'New activity · import', 'Low → Medium'], ['EV-1041', '1 h ago', 'High-risk country added', 'Medium → High'], ['EV-1040', 'yesterday', 'Periodic review', 'Unchanged']], rule: ['IF', 'Country', 'high risk', 'AND', 'Activity', 'sensitive', 'THEN', ['Standard', 'Analyst review', 'Enhanced']] },
    steps: [['Spot high-risk customers', 'Activity, countries, products and length of relationship are weighted by your grid: the level stands out, with the factor that weighs most.'], ['A record of every re-scoring', 'Every change in the file triggers a new, dated assessment, with the previous and new level.'], ['One policy, applied everywhere', 'Your rules decide what comes next: standard, analyst review or enhanced due diligence, in every branch.']] },
  ar: { eyebrow: 'كيف نعمل', title: 'حساب المخاطر، في حركة', intro: 'يغذّي الملفُ الوارد من GeniKYC ونتائجُ فحص GeniScreen عمليةَ الحساب. يرجّح GeniRisk العوامل وفق شبكة مؤسستكم، ويحدد مستوى المخاطر ويستنتج اليقظة الواجب تطبيقها، قبل مصادقة المحلل.',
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
    ${riskDecision(locale)}
  </div></section>${riskVigilance(locale)}`;
}
