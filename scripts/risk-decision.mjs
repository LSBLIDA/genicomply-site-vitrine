// GeniRisk : analyse en mouvement. Le dossier (GeniKYC) et le filtrage (GeniScreen) alimentent le calcul ;
// trois clients fictifs défilent, l'aiguille suit le niveau et la vigilance adaptée s'allume (allégée, standard, renforcée/EDD).
const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const T = {
  fr: { label: 'Du dossier à la vigilance adaptée',
    steps: [['Dossier client', 'GeniKYC'], ['Filtrage des listes', 'GeniScreen'], ['Facteurs de risque', 'GeniRisk'], ['Contrôle documentaire', 'GeniFraud'], ['Révision du dossier', 'GeniRevision']], ok: 'Reçu', run: 'Analyse', soon: 'À venir',
    levels: ['Faible', 'Modéré', 'Élevé'],
    cards: [['Vigilance allégée', ['Vérifications simplifiées', 'Exonération possible du BE']],
      ['Vigilance standard', ['Client et BE identifiés', 'Vérifiés avant l’entrée en relation']],
      ['Vigilance renforcée · EDD', ['Suivi régulier et formalisé', 'PPE, pays à haut risque, FATCA']]],
    clients: [['Client S-0412', 'Score 18 / 100'], ['Client P-1187', 'Score 45 / 100'], ['Client E-0931', 'Score 78 / 100']],
    result: 'Niveau de risque', swipe: 'Faites défiler pour voir le résultat', note: 'Exemple illustratif, données fictives.' },
  en: { label: 'From the file to matching due diligence',
    steps: [['Customer file', 'GeniKYC'], ['List screening', 'GeniScreen'], ['Risk factors', 'GeniRisk'], ['Document checks', 'GeniFraud'], ['File review', 'GeniRevision']], ok: 'Received', run: 'Analysing', soon: 'Coming soon',
    levels: ['Low', 'Medium', 'High'],
    cards: [['Simplified due diligence', ['Simplified checks', 'BO exemption possible']],
      ['Standard due diligence', ['Customer and BO identified', 'Verified before onboarding']],
      ['Enhanced due diligence · EDD', ['Regular, formal monitoring', 'PEP, high-risk countries, FATCA']]],
    clients: [['Customer S-0412', 'Score 18 / 100'], ['Customer P-1187', 'Score 45 / 100'], ['Customer E-0931', 'Score 78 / 100']],
    result: 'Risk level', swipe: 'Scroll to see the result', note: 'Illustrative example, fictitious data.' },
  ar: { label: 'من الملف إلى اليقظة الملائمة',
    steps: [['ملف العميل', 'GeniKYC'], ['الفحص على القوائم', 'GeniScreen'], ['عوامل المخاطر', 'GeniRisk'], ['التحقق من الوثائق', 'GeniFraud'], ['مراجعة الملف', 'GeniRevision']], ok: 'مستلم', run: 'تحليل', soon: 'قادم',
    levels: ['منخفض', 'متوسط', 'مرتفع'],
    cards: [['يقظة مخففة', ['تحققات مبسطة', 'إعفاء ممكن من تحديد المستفيد']],
      ['يقظة عادية', ['تحديد العميل والمستفيد الفعلي', 'التحقق قبل الدخول في العلاقة']],
      ['يقظة مشددة · EDD', ['متابعة منتظمة وموثّقة', 'معرض سياسيًا وFATCA']]],
    clients: [['العميل S-0412', 'الدرجة 18 من 100'], ['العميل P-1187', 'الدرجة 45 من 100'], ['العميل E-0931', 'الدرجة 78 من 100']],
    result: 'مستوى المخاطر', swipe: 'مرّر لرؤية النتيجة', note: 'مثال توضيحي، بيانات وهمية.' }
};

export function riskDecision(locale) {
  const t = T[locale], rtl = locale === 'ar', W = 1300, H = 440;
  const X = x => rtl ? W - x : x, R = (x, w) => rtl ? W - x - w : x, start = 'start';
  const sy = i => 16 + i * 82, mid = sy(2) + 32, by = [mid - 150, mid, mid + 150];
  const kind = ['ok', 'warn', 'ko'];
  const check = (x, y) => (o => `<path class="kf-ic-ok" d="M${o} ${y} L${o + 5} ${y + 5} L${o + 15} ${y - 6}"/>`)(rtl ? X(x + 15) : X(x));
  const curve = (x0, x1, y0, y1) => y0 === y1 ? `M${X(x0)} ${y0} H ${X(x1)}`
    : `M${X(x0)} ${y0} H ${X((x0 + x1) / 2 - 16)} Q ${X((x0 + x1) / 2)} ${y0} ${X((x0 + x1) / 2)} ${y0 + (y1 > y0 ? 16 : -16)} V ${y1 + (y1 > y0 ? -16 : 16)} Q ${X((x0 + x1) / 2)} ${y1} ${X((x0 + x1) / 2 + 16)} ${y1} H ${X(x1)}`;
  const steps = t.steps.map(([s, mod], i) => {
    const y = sy(i), engine = i === 2, upcoming = mod === 'GeniRevision', state = engine ? 'is-run' : upcoming ? 'is-soon' : 'is-done';
    const status = engine ? `<circle class="kf-spin" cx="${X(338)}" cy="${y + 32}" r="8" pathLength="100"/><text x="${X(352)}" y="${y + 37}" text-anchor="${start}" class="kf-st kf-st-run">${esc(t.run)}</text>`
      : upcoming ? `<text x="${X(330)}" y="${y + 37}" text-anchor="${start}" class="kf-st kf-st-soon">${esc(t.soon)}</text>`
      : `${check(330, y + 33)}<text x="${X(352)}" y="${y + 37}" text-anchor="${start}" class="kf-st kf-st-ok">${esc(t.ok)}</text>`;
    return `<g class="kf-step ${state}"><text x="${X(16)}" y="${y + 37}" text-anchor="middle" class="kf-n">${i + 1}</text>
      <rect class="kf-box" x="${R(36, 404)}" y="${y}" width="404" height="64" rx="12"/>
      <text x="${X(58)}" y="${y + 29}" text-anchor="${start}" class="kf-l">${esc(s)}</text>
      <text x="${X(58)}" y="${y + 50}" text-anchor="${start}" class="kf-mod is-${mod.toLowerCase()}">${esc(mod)}</text>${status}</g>`;
  }).join('');
  // Entrées : GeniKYC, GeniScreen, GeniFraud et GeniRevision alimentent le calcul de GeniRisk (ligne du milieu).
  const feed = [0, 1, 3, 4].map((r, k) => { const y = sy(r) + 32, d = `M${X(440)} ${y} H ${X(458)} V ${mid} H ${X(476)}`;
    return `<path class="sf-line kf-ln" d="${d}"/><circle class="kf-flow kf-flow-${r + 1}" r="5"><animateMotion dur="1.8s" begin="-${k * 0.45}s" repeatCount="indefinite" path="${d}"/></circle>`; }).join('') + `<path class="sf-line kf-ln" d="M${X(440)} ${mid} H ${X(476)}"/>`;
  // Acheminement : des points parcourent chaque branche, du calcul jusqu'au résultat (sous les cartes).
  const route = y => `${curve(476, 560, mid, y)} H ${X(1070)} ${curve(1070, 1100, y, mid).replace(/^M[^H]*H/, 'H').replace(/^M\S+ \S+ /, '')}`;
  const branches = by.map((y, i) => `<g class="kf-br kf-br-${i + 1}"><path class="sf-line kf-ln" d="${curve(476, 560, mid, y)}"/>
    ${[0, 1].map(k => `<circle class="kf-run is-${kind[i]}" r="4.5"><animateMotion dur="3s" begin="-${(k * 1.5).toFixed(1)}s" repeatCount="indefinite" path="${route(y)}"/></circle>`).join('')}
    <g class="kf-pill is-${kind[i]}"><rect x="${R(560, 156)}" y="${y - 22}" width="156" height="44" rx="10"/>
      <circle class="kf-dot is-${kind[i]}" cx="${X(584)}" cy="${y}" r="6"/><text x="${X(600)}" y="${y + 6}" text-anchor="${start}" class="kf-pl">${esc(t.levels[i])}</text></g>
    <path class="sf-line kf-ln" d="M${X(716)} ${y} H ${X(780)}"/>
    <g class="kf-card is-${kind[i]}"><rect class="kf-box" x="${R(780, 290)}" y="${y - 52}" width="290" height="104" rx="14"/>
      <text x="${X(802)}" y="${y - 22}" text-anchor="${start}" class="kf-ch">${esc(t.cards[i][0])}</text>
      ${t.cards[i][1].map((it, k) => `<circle class="kf-dot is-${kind[i]}" cx="${X(806)}" cy="${y + 4 + k * 25}" r="3.5"/><text x="${X(818)}" y="${y + 8 + k * 25}" text-anchor="${start}" class="kf-ci">${esc(it)}</text>`).join('')}</g>
    <path class="sf-line kf-ln" d="${curve(1070, 1100, y, mid)}"/></g>`).join('');
  const rx = 1100, rw = 192;
  const result = `<g class="kf-result"><rect class="kf-box" x="${R(rx, rw)}" y="${mid - 110}" width="${rw}" height="220" rx="16"/>
      <text x="${X(rx + rw / 2)}" y="${mid - 86}" text-anchor="middle" class="kf-k">${esc(t.result)}</text>
      <svg x="${R(rx + 31, 130)}" y="${mid - 76}" width="130" height="78" viewBox="0 0 200 120"><g${rtl ? ' transform="translate(200 0) scale(-1 1)"' : ''}>
        <path class="rk-seg rk-seg-1" d="M20 105 A80 80 0 0 1 180 105" pathLength="100" stroke-dasharray="32 100"/>
        <path class="rk-seg rk-seg-2" d="M20 105 A80 80 0 0 1 180 105" pathLength="100" stroke-dasharray="0 34 32 100"/>
        <path class="rk-seg rk-seg-3" d="M20 105 A80 80 0 0 1 180 105" pathLength="100" stroke-dasharray="0 68 32 100"/>
        <g class="kf-needle"><line x1="100" y1="105" x2="38" y2="105"/><circle cx="100" cy="105" r="7"/></g></g></svg>
      ${t.clients.map(([c, sc], i) => `<g class="kf-out kf-out-${i + 1}">
        <text x="${X(rx + rw / 2)}" y="${mid + 26}" text-anchor="middle" class="kf-lvl is-${kind[i]}">${esc(t.levels[i])}</text>
        <text x="${X(rx + rw / 2)}" y="${mid + 47}" text-anchor="middle" class="kf-ci">${esc(c)}</text>
        <text x="${X(rx + rw / 2)}" y="${mid + 66}" text-anchor="middle" class="kf-ci">${esc(sc)}</text>
        <rect class="kf-alert is-${kind[i]}" x="${R(rx + 10, rw - 20)}" y="${mid + 76}" width="${rw - 20}" height="24" rx="7"/>
        <text x="${X(rx + rw / 2)}" y="${mid + 92}" text-anchor="middle" class="kf-al is-${kind[i]}">${esc(t.cards[i][0])}</text></g>`).join('')}</g>`;
  return `<figure class="sf-figure kf-figure kf-live"><p class="kf-swipe" aria-hidden="true">${esc(t.swipe)} ${rtl ? '←' : '→'}</p><div class="kf-scroll"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(t.label)}">
      ${steps}${feed}<circle class="kf-node" cx="${X(476)}" cy="${mid}" r="5"/>
      ${branches}${result}
    </svg></div><figcaption class="kf-note">${esc(t.note)}</figcaption></figure>`;
}
