// GeniRisk : du dossier au niveau de risque (schéma horizontal animé, données fictives).
const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const T = {
  fr: { label: 'Du dossier au niveau de risque',
    steps: ['Données du dossier', 'Résultat du filtrage', 'Facteurs de risque', 'Revue de l’analyste', 'Décision'], ok: 'Validé', run: 'En cours',
    branches: ['Faible', 'Modéré', 'Élevé'],
    cards: [['Facteurs à risque faible', ['Ancienneté de la relation · −5', 'Statut PPE : non'], '+1 autre'],
      ['Facteurs à risque modéré', ['Opérations à distance · +12', 'Commerce extérieur'], '+1 autre'],
      ['Facteurs à risque élevé', ['Pays partenaire · +20', 'Activité d’import · +18'], '']],
    result: ['Modéré', 'Niveau de risque · 45 / 100', 'Revue analyste requise'], note: 'Exemple illustratif, données fictives.' },
  en: { label: 'From the file to the risk level',
    steps: ['File data', 'Screening result', 'Risk factors', 'Analyst review', 'Decision'], ok: 'Passed', run: 'In progress',
    branches: ['Low', 'Medium', 'High'],
    cards: [['Low-risk factors', ['Length of relationship · −5', 'PEP status: no'], '+1 more'],
      ['Medium-risk factors', ['Remote operations · +12', 'Foreign trade'], '+1 more'],
      ['High-risk factors', ['Partner country · +20', 'Import activity · +18'], '']],
    result: ['Medium', 'Risk level · 45 / 100', 'Analyst review required'], note: 'Illustrative example, fictitious data.' },
  ar: { label: 'من الملف إلى مستوى المخاطر',
    steps: ['بيانات الملف', 'نتيجة الفحص', 'عوامل المخاطر', 'مراجعة المحلل', 'القرار'], ok: 'مقبول', run: 'قيد المعالجة',
    branches: ['منخفض', 'متوسط', 'مرتفع'],
    cards: [['عوامل منخفضة المخاطر', ['أقدمية العلاقة · 5−', 'شخص معرض سياسيًا: لا'], '+1 أخرى'],
      ['عوامل متوسطة المخاطر', ['عمليات عن بُعد · 12+', 'التجارة الخارجية'], '+1 أخرى'],
      ['عوامل مرتفعة المخاطر', ['البلد الشريك · 20+', 'نشاط الاستيراد · 18+'], '']],
    result: ['متوسط', 'مستوى المخاطر: 45 من 100', 'مراجعة المحلل مطلوبة'], note: 'مثال توضيحي، بيانات وهمية.' }
};

export function riskDecision(locale) {
  const t = T[locale], rtl = locale === 'ar', W = 1300, H = 440;
  const X = x => rtl ? W - x : x, R = (x, w) => rtl ? W - x - w : x, start = 'start';
  const sy = i => 16 + i * 82, mid = sy(2) + 32, by = [mid - 150, mid, mid + 150];
  const kind = ['ok', 'warn', 'ko'];
  const mark = (k, x, y) => k === 'ok' ? (o => `<path class="kf-ic-ok" d="M${o} ${y} L${o + 5} ${y + 5} L${o + 15} ${y - 6}"/>`)(rtl ? X(x + 15) : x)
    : k === 'ko' ? `<path class="kf-ic-ko" d="M${X(x)} ${y - 6} L${X(x + 11)} ${y + 5} M${X(x + 11)} ${y - 6} L${X(x)} ${y + 5}"/>`
    : `<g class="kf-ic-warn"><path d="M${X(x + 7)} ${y - 8} L${X(x + 14)} ${y + 5} L${X(x)} ${y + 5} Z"/><line x1="${X(x + 7)}" y1="${y - 3}" x2="${X(x + 7)}" y2="${y + 1}"/></g>`;
  const curve = (x0, x1, y0, y1) => y0 === y1 ? `M${X(x0)} ${y0} H ${X(x1)}`
    : `M${X(x0)} ${y0} H ${X((x0 + x1) / 2 - 16)} Q ${X((x0 + x1) / 2)} ${y0} ${X((x0 + x1) / 2)} ${y0 + (y1 > y0 ? 16 : -16)} V ${y1 + (y1 > y0 ? -16 : 16)} Q ${X((x0 + x1) / 2)} ${y1} ${X((x0 + x1) / 2 + 16)} ${y1} H ${X(x1)}`;
  const steps = t.steps.map((s, i) => {
    const y = sy(i), state = i < 2 ? 'is-done' : i === 2 ? 'is-run' : 'is-todo';
    const status = i < 2 ? `${mark('ok', 318, y + 33)}<text x="${X(342)}" y="${y + 37}" text-anchor="${start}" class="kf-st kf-st-ok">${esc(t.ok)}</text>`
      : i === 2 ? `<circle class="kf-spin" cx="${X(326)}" cy="${y + 32}" r="8" pathLength="100"/><text x="${X(342)}" y="${y + 37}" text-anchor="${start}" class="kf-st kf-st-run">${esc(t.run)}</text>` : '';
    return `<g class="kf-step ${state}"><text x="${X(16)}" y="${y + 37}" text-anchor="middle" class="kf-n">${i + 1}</text>
      <rect class="kf-box" x="${R(36, 404)}" y="${y}" width="404" height="64" rx="12"/><rect class="kf-ico" x="${R(56, 24)}" y="${y + 20}" width="24" height="24" rx="7"/>
      <text x="${X(94)}" y="${y + 38}" text-anchor="${start}" class="kf-l">${esc(s)}</text>${status}</g>`;
  }).join('');
  const branches = by.map((y, i) => `<path class="sf-line kf-ln kf-ln-${i + 1}" d="${curve(476, 560, mid, y)}"/>
    <g class="kf-pill kf-pill-${i + 1} is-${kind[i]}"><rect x="${R(560, 156)}" y="${y - 22}" width="156" height="44" rx="10"/>
      <circle class="kf-dot is-${kind[i]}" cx="${X(584)}" cy="${y}" r="6"/><text x="${X(600)}" y="${y + 6}" text-anchor="${start}" class="kf-pl">${esc(t.branches[i])}</text></g>
    <path class="sf-line kf-ln kf-ln-${i + 1}" d="M${X(716)} ${y} H ${X(780)}"/><circle class="kf-dot is-${kind[i]}" cx="${X(748)}" cy="${y}" r="5"/>`).join('');
  const cards = t.cards.map(([h, items, more], i) => { const y = by[i] - 62;
    return `<g class="kf-card kf-card-${i + 1}"><rect class="kf-box" x="${R(780, 272)}" y="${y}" width="272" height="124" rx="14"/>
      <text x="${X(802)}" y="${y + 30}" text-anchor="${start}" class="kf-ch">${esc(h)}</text>
      ${items.map((it, k) => `<circle class="kf-dot is-${kind[i]}" cx="${X(806)}" cy="${y + 54 + k * 25}" r="3.5"/><text x="${X(818)}" y="${y + 58 + k * 25}" text-anchor="${start}" class="kf-ci">${esc(it)}</text>`).join('')}
      <text x="${X(802)}" y="${y + 108}" text-anchor="${start}" class="kf-more">${esc(more)}</text></g>`; }).join('');
  const merge = by.map((y, i) => `<path class="sf-line kf-ln kf-ln-${i + 1}" d="${curve(1052, 1086, y, mid)}"/>`).join('');
  const rx = 1086, rw = 208;
  const result = `<g class="kf-result"><rect class="kf-box" x="${R(rx, rw)}" y="${mid - 104}" width="${rw}" height="208" rx="16"/>
      <svg x="${R(rx + 33, 130)}" y="${mid - 86}" width="130" height="78" viewBox="0 0 200 120"><g${rtl ? ' transform="translate(200 0) scale(-1 1)"' : ''}>
        <path class="rk-seg rk-seg-1" d="M20 105 A80 80 0 0 1 180 105" pathLength="100" stroke-dasharray="32 100"/>
        <path class="rk-seg rk-seg-2" d="M20 105 A80 80 0 0 1 180 105" pathLength="100" stroke-dasharray="0 34 32 100"/>
        <path class="rk-seg rk-seg-3" d="M20 105 A80 80 0 0 1 180 105" pathLength="100" stroke-dasharray="0 68 32 100"/>
        <g class="rk-needle"><line x1="100" y1="105" x2="38" y2="105"/><circle cx="100" cy="105" r="7"/></g></g></svg>
      <text x="${X(rx + rw / 2)}" y="${mid + 20}" text-anchor="middle" class="kf-lvl">${esc(t.result[0])}</text>
      <text x="${X(rx + rw / 2)}" y="${mid + 40}" text-anchor="middle" class="kf-ci">${esc(t.result[1])}</text>
      <rect class="kf-alert" x="${R(rx + 12, rw - 24)}" y="${mid + 56}" width="${rw - 24}" height="34" rx="8"/>
      ${mark('warn', rx + 22, mid + 76)}<text x="${X(rx + 44)}" y="${mid + 78}" text-anchor="${start}" class="kf-al">${esc(t.result[2])}</text></g>`;
  return `<figure class="sf-figure kf-figure"><div class="kf-scroll"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(t.label)}">
      ${steps}<path class="sf-line kf-ln" d="M${X(440)} ${mid} H ${X(476)}"/><circle class="kf-node" cx="${X(458)}" cy="${mid}" r="5"/>
      ${branches}${cards}${merge}${result}
    </svg></div><figcaption class="kf-note">${esc(t.note)}</figcaption></figure>`;
}
