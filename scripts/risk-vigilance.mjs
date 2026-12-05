// GeniRisk : une vigilance adaptée au niveau de risque LAB-LFT (texte fourni par GENI COMPLY).
const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]).replace(/ ([:;?!»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');

const T = {
  fr: { eyebrow: 'Approche fondée sur les risques', title: 'Une vigilance adaptée au niveau de risque',
    intro: 'Selon le niveau de risque LAB-LFT évalué, une vigilance adaptée est appliquée : vigilance allégée pour les clients présentant un risque faible, vigilance standard pour les clients présentant un risque standard, et vigilance renforcée, incluant des mesures de diligence renforcée (EDD), pour les clients présentant un risque élevé.',
    cols: [
      ['Risque faible', 'Vigilance allégée', [
        'Si le risque LAB-LFT est évalué comme faible, des mesures allégées peuvent s’appliquer, dans le respect de la réglementation. Notamment pour :'],
        ['Les sociétés financières réglementées, dans des pays à risque « Faible » ou « Moyennement faible ».',
         'Les sociétés cotées sur un marché réglementé, dans ces mêmes pays.'],
        'Exonération possible d’identification du bénéficiaire effectif, si le risque est réellement faible et sans soupçon.'],
      ['Risque standard', 'Vigilance standard', [
        'Pour les clients ne présentant ni critères d’atténuation ni critères de renforcement du risque, une vigilance standard est appliquée.',
        'Celle-ci comprend notamment :'],
        ['L’identification du client et de son bénéficiaire effectif.', 'La vérification de leur identité avant l’entrée en relation.', 'Le recueil d’informations relatives à l’objet et à la nature de la relation d’affaires.'], ''],
      ['Risque élevé', 'Vigilance renforcée et EDD', [
        'Les clients classés en risque élevé LAB-LFT font l’objet d’une vigilance renforcée, incluant des mesures de diligence renforcée (EDD).',
        'Cette vigilance renforcée implique notamment :'],
        ['Un suivi régulier et formalisé de la relation.', 'Une analyse approfondie du profil de risque du client.', 'La prise en compte de facteurs tels que le statut de personne politiquement exposée (PPE), l’exposition à des pays à haut risque, les obligations FATCA, la nature de l’activité ainsi que tout autre critère figurant dans la liste interne de la banque.'], '']],
    geni: 'Dans GeniRisk, le niveau calculé indique la vigilance à appliquer ; la décision reste validée par l’analyste, selon la politique de l’établissement.' },
  en: { eyebrow: 'Risk-based approach', title: 'Due diligence matched to the risk level',
    intro: 'Depending on the AML/CFT risk level assessed, matching due diligence is applied: simplified due diligence for low-risk customers, standard due diligence for standard-risk customers, and enhanced due diligence, including EDD measures, for high-risk customers.',
    cols: [
      ['Low risk', 'Simplified due diligence', [
        'If the AML/CFT risk is assessed as low, simplified measures may apply, in line with regulations. In particular for:'],
        ['Regulated financial companies in countries rated “Low” or “Medium-low”.',
         'Companies listed on a regulated market, in the same countries.'],
        'Beneficial owner identification may be waived, if the risk is genuinely low and there is no suspicion.'],
      ['Standard risk', 'Standard due diligence', [
        'For customers with neither mitigating nor aggravating risk criteria, standard due diligence is applied.',
        'It includes in particular:'],
        ['Identifying the customer and their beneficial owner.', 'Verifying their identity before onboarding.', 'Collecting information on the purpose and nature of the business relationship.'], ''],
      ['High risk', 'Enhanced due diligence and EDD', [
        'Customers rated high AML/CFT risk are subject to enhanced due diligence, including EDD measures.',
        'Enhanced due diligence involves in particular:'],
        ['Regular, formal monitoring of the relationship.', 'An in-depth analysis of the customer’s risk profile.', 'Taking into account factors such as politically exposed person (PEP) status, exposure to high-risk countries, FATCA obligations, the nature of the activity and any other criterion in the bank’s internal list.'], '']],
    geni: 'In GeniRisk, the calculated level indicates the due diligence to apply; the decision is still validated by the analyst, according to the institution’s policy.' },
  ar: { eyebrow: 'النهج القائم على المخاطر', title: 'يقظة ملائمة لمستوى المخاطر',
    intro: 'حسب مستوى مخاطر تبييض الأموال وتمويل الإرهاب المقيَّم، تُطبَّق يقظة ملائمة: يقظة مخففة للعملاء ذوي المخاطر المنخفضة، ويقظة عادية للعملاء ذوي المخاطر العادية، ويقظة مشددة تشمل تدابير العناية الواجبة المعززة (EDD) للعملاء ذوي المخاطر المرتفعة.',
    cols: [
      ['مخاطر منخفضة', 'يقظة مخففة', [
        'إذا قُيِّمت مخاطر تبييض الأموال وتمويل الإرهاب على أنها منخفضة، يمكن تطبيق تدابير مخففة مع احترام التنظيم، لا سيما بالنسبة إلى:'],
        ['الشركات المالية الخاضعة للتنظيم في بلدان مصنفة «منخفضة» أو «منخفضة نسبيًا».',
         'الشركات المدرجة في سوق منظمة، في البلدان نفسها.'],
        'إعفاء ممكن من تحديد المستفيد الفعلي، إذا كانت المخاطر منخفضة فعلًا ودون أي اشتباه.'],
      ['مخاطر عادية', 'يقظة عادية', [
        'بالنسبة للعملاء الذين لا تتوفر فيهم معايير تخفيف ولا معايير تشديد للمخاطر، تُطبَّق يقظة عادية.',
        'وتشمل على وجه الخصوص:'],
        ['تحديد هوية العميل ومستفيده الفعلي.', 'التحقق من هويتهم قبل الدخول في العلاقة.', 'جمع المعلومات المتعلقة بموضوع علاقة الأعمال وطبيعتها.'], ''],
      ['مخاطر مرتفعة', 'يقظة مشددة وEDD', [
        'يخضع العملاء المصنفون ذوو المخاطر المرتفعة ليقظة مشددة تشمل تدابير العناية الواجبة المعززة (EDD).',
        'وتقتضي هذه اليقظة المشددة على وجه الخصوص:'],
        ['متابعة منتظمة وموثّقة للعلاقة.', 'تحليلًا معمّقًا لملف مخاطر العميل.', 'مراعاة عوامل مثل صفة الشخص المعرض سياسيًا، والتعرض لبلدان عالية المخاطر، والتزامات FATCA، وطبيعة النشاط، وأي معيار آخر وارد في القائمة الداخلية للبنك.'], '']],
    geni: 'في GeniRisk، يحدد المستوى المحسوب اليقظة الواجب تطبيقها، ويبقى القرار خاضعًا لمصادقة المحلل وفق سياسة المؤسسة.' }
};

export function riskVigilance(locale) {
  const t = T[locale], kind = ['ok', 'warn', 'ko'];
  return `<section class="band rv-band" id="vigilance"><div class="wrap">
    <div class="rv-head"><p class="eyebrow">${esc(t.eyebrow)}</p><h2>${esc(t.title)}</h2><p>${esc(t.intro)}</p></div>
    <div class="rv-grid">${t.cols.map(([lvl, h, paras, items, after], i) => `<article class="rv-col is-${kind[i]}">
      <p class="rv-lvl"><i aria-hidden="true"></i>${esc(lvl)}</p><h3>${esc(h)}</h3>
      ${paras.map(p => `<p>${esc(p)}</p>`).join('')}
      <ul>${items.map(it => `<li>${esc(it)}</li>`).join('')}</ul>
      ${after ? `<p class="rv-after">${esc(after)}</p>` : ''}</article>`).join('')}</div>
    <p class="rv-geni">${esc(t.geni)}</p>
  </div></section>`;
}
