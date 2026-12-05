// Contexte réglementaire : ce que prévoit chaque autorité (LCB-FT et données).
// Chaque point est tiré des textes listés dans content/references.mjs ; vérifié en décembre 2026.
// Format d'une autorité : [nom, rôle, [points], [identifiants des textes]].
export const authorityRefs = {
  'loi-05-01': { fr: 'Loi n° 05-01', en: 'Law No. 05-01', ar: 'القانون رقم 05-01' },
  'reg-24-03': { fr: 'Règlement 24-03 (modifié 25-14)', en: 'Regulation 24-03 (amended 25-14)', ar: 'النظام 24-03 (المعدّل 25-14)' },
  'instr-04-2026': { fr: 'Instruction 04-2026 (KYC)', en: 'Instruction 04-2026 (KYC)', ar: 'التعليمة 04-2026 (اعرف عميلك)' },
  'ld-04-2025': { fr: 'Lignes directrices 04/2025 (PPE)', en: 'Guidelines 04/2025 (PEPs)', ar: 'الخطوط التوجيهية 04/2025' },
  'ld-05-2025': { fr: 'Lignes directrices 05/2025 (pays à haut risque)', en: 'Guidelines 05/2025 (high-risk countries)', ar: 'الخطوط التوجيهية 05/2025' },
  'reg-25-03': { fr: 'Règlement 25-03 (clientèle)', en: 'Regulation 25-03 (customers)', ar: 'النظام 25-03 (الزبائن)' },
  'reg-25-02': { fr: 'Règlement 25-02 (paiement)', en: 'Regulation 25-02 (payments)', ar: 'النظام 25-02 (الدفع)' },
  'ld-02-2025': { fr: 'Lignes directrices 02/2025', en: 'Guidelines 02/2025', ar: 'الخطوط التوجيهية 02/2025' },
  'dec-23-430': { fr: 'Décret 23-430', en: 'Decree 23-430', ar: 'المرسوم 23-430' },
  'ctrf': { fr: 'Instructions de la CTRF', en: 'CTRF instructions', ar: 'تعليمات خلية معالجة الاستعلام المالي' },
  'dec-25-sanctions': { fr: 'Décrets 25-101 à 25-103', en: 'Decrees 25-101 to 25-103', ar: 'المراسيم 25-101 إلى 25-103' },
  'ld-01-2025': { fr: 'Lignes directrices 01/2025 (gel)', en: 'Guidelines 01/2025 (freezing)', ar: 'الخطوط التوجيهية 01/2025' },
  'onu-liste': { fr: 'Liste de l’ONU', en: 'UN list', ar: 'قائمة الأمم المتحدة' },
  'be-registre': { fr: 'Décret 23-429 (registre)', en: 'Decree 23-429 (register)', ar: 'المرسوم 23-429 (السجل)' },
  'ld-02-2024': { fr: 'Lignes directrices 02/2024 (BE)', en: 'Guidelines 02/2024 (BOs)', ar: 'الخطوط التوجيهية 02/2024' },
  'csa-reg-01-2024': { fr: 'Règlement CSA n° 01/2024', en: 'CSA Regulation No. 01/2024', ar: 'نظام اللجنة رقم 01/2024' },
  'csa-instr-01-2024': { fr: 'Instruction CSA n° 1/2024', en: 'CSA Instruction No. 1/2024', ar: 'تعليمة اللجنة رقم 1/2024' },
  'csa-ld-2025': { fr: 'Lignes directrices CSA 2025', en: 'CSA guidelines 2025', ar: 'خطوط اللجنة التوجيهية 2025' },
  'loi-18-07': { fr: 'Loi n° 18-07', en: 'Law No. 18-07', ar: 'القانون رقم 18-07' },
  'loi-25-11': { fr: 'Loi n° 25-11', en: 'Law No. 25-11', ar: 'القانون رقم 25-11' }
};

export default {
  fr: {
    eyebrow: 'Qui fait quoi', title: 'Ce que prévoit chaque autorité', intro: 'Les obligations concrètes posées par la Banque d’Algérie et les autres autorités, avec les textes qui les fondent.',
    textsLabel: 'Textes', note: 'Synthèse à visée informative, mise à jour en décembre 2026 : seuls les textes publiés font foi.',
    items: [
      ['Le socle commun : la loi n° 05-01', 'S’applique à tous les assujettis, financiers ou non.', [
        'Connaître le client et le bénéficiaire effectif, et exercer une vigilance tout au long de la relation.',
        'Conserver les documents d’identité au moins cinq ans après la clôture du compte ou la fin de la relation, et ceux des opérations au moins cinq ans après leur exécution.',
        'Déclarer tout soupçon à la CTRF, sans jamais en informer le client.'], ['loi-05-01']],
      ['Banque d’Algérie', 'Fixe les règles des banques, établissements financiers, services financiers d’Algérie Poste, bureaux de change et prestataires de services de paiement.', [
        'Un dispositif proportionné à la taille de l’établissement et à ses risques, fondé sur leur évaluation.',
        'Identifier et vérifier le client avant toute entrée en relation ou opération ; aucun compte anonyme, numéroté ou sous un nom fictif.',
        'Depuis le 30 avril 2026, une procédure KYC commune : identité et adresse du client, de son représentant et de ses bénéficiaires effectifs, contrôle de cohérence et de complétude, mise à jour pendant toute la relation.',
        'Vigilance renforcée pour les personnes politiquement exposées et les pays désignés par le GAFI.',
        'Protection de la clientèle : conventions écrites, protection des données, traitement des réclamations, saisine possible de la Banque d’Algérie.'],
        ['reg-24-03', 'instr-04-2026', 'ld-04-2025', 'ld-05-2025', 'reg-25-03', 'reg-25-02']],
      ['Commission bancaire', 'Contrôle le respect de ces règles.', [
        'Supervise en matière de LCB-FT les banques, établissements financiers, services financiers d’Algérie Poste et bureaux de change.',
        'Précise les mesures de vigilance attendues selon le profil du client, à l’entrée en relation et tout au long de la relation.',
        'Exerce un contrôle fondé sur les risques.'], ['ld-02-2025', 'dec-23-430']],
      ['Cellule de traitement du renseignement financier (CTRF)', 'La cellule nationale de renseignement financier.', [
        'Reçoit les déclarations de soupçon des assujettis.',
        'Publie la liste récapitulative des sanctions de l’ONU sur son site après chaque mise à jour, week-ends et jours fériés compris.',
        'Émet des instructions, par exemple sur les obligations à l’égard des personnes politiquement exposées.'], ['ctrf', 'loi-05-01']],
      ['Comité de suivi des sanctions internationales ciblées', 'Placé auprès du ministère des Affaires étrangères.', [
        'Le gel ou la saisie des fonds s’applique immédiatement, sans délai et sans préavis.',
        'La simple publication de la liste vaut notification : aucun courrier n’est à attendre.',
        'Les clients et leurs bénéficiaires effectifs doivent être vérifiés en permanence ; les fonds gelés sur comptes bancaires et postaux sont transférés au trésorier central.'],
        ['dec-25-sanctions', 'ld-01-2025', 'onu-liste']],
      ['Centre national du registre du commerce (CNRC)', 'Tient le registre public des bénéficiaires effectifs.', [
        'Toutes les personnes morales de droit algérien déclarent leurs bénéficiaires effectifs au CNRC, par voie électronique.',
        'Les sociétés existantes devaient se mettre en conformité au plus tard le 30 novembre 2024.',
        'Pour l’établissement : une source de référence pour vérifier les bénéficiaires effectifs déclarés par une société cliente.'], ['be-registre', 'ld-02-2024']],
      ['Commission de supervision des assurances (CSA)', 'Encadre les sociétés d’assurance, de réassurance et les courtiers.', [
        'Vigilance à l’égard de la clientèle, contrôle interne et déclaration de soupçon.',
        'Vigilance renforcée et politique d’acceptation des clients.',
        'Auto-évaluation des risques et mesures de vigilance précisées par des lignes directrices.'], ['csa-reg-01-2024', 'csa-instr-01-2024', 'csa-ld-2025']],
      ['Autorité nationale de protection des données (ANPDP)', 'Veille à l’application de la loi sur les données personnelles.', [
        'Tout transfert de données personnelles hors d’Algérie est soumis à son autorisation préalable, sauf exceptions prévues par la loi.',
        'Depuis la loi n° 25-11, un délégué à la protection des données doit être désigné.',
        'Pour un outil KYC, la question clé est donc celle du lieu de stockage et de traitement des données des clients.'], ['loi-18-07', 'loi-25-11']]
    ]
  },
  en: {
    eyebrow: 'Who does what', title: 'What each authority requires', intro: 'The concrete obligations set by the Bank of Algeria and the other authorities, with the texts behind them.',
    textsLabel: 'Texts', note: 'Summary for information, updated in December 2026: only the published texts are authoritative.',
    items: [
      ['The common foundation: Law No. 05-01', 'Applies to all reporting entities, financial or not.', [
        'Know the customer and the beneficial owner, and apply due diligence throughout the relationship.',
        'Keep identity documents for at least five years after the account is closed or the relationship ends, and transaction records for at least five years after execution.',
        'Report any suspicion to the CTRF, without ever informing the customer.'], ['loi-05-01']],
      ['Bank of Algeria', 'Sets the rules for banks, financial institutions, Algérie Poste financial services, exchange offices and payment service providers.', [
        'A framework proportionate to the institution’s size and risks, based on their assessment.',
        'Identify and verify the customer before any relationship or transaction; no anonymous, numbered or fictitious-name accounts.',
        'Since 30 April 2026, a common KYC procedure: identity and address of the customer, their representative and beneficial owners, consistency and completeness checks, updates throughout the relationship.',
        'Enhanced due diligence for politically exposed persons and countries designated by the FATF.',
        'Customer protection: written agreements, data protection, complaint handling, and the option to refer a dispute to the Bank of Algeria.'],
        ['reg-24-03', 'instr-04-2026', 'ld-04-2025', 'ld-05-2025', 'reg-25-03', 'reg-25-02']],
      ['Banking Commission', 'Checks that these rules are applied.', [
        'Supervises banks, financial institutions, Algérie Poste financial services and exchange offices for AML/CFT.',
        'Sets out the due diligence expected by customer profile, at onboarding and throughout the relationship.',
        'Carries out risk-based supervision.'], ['ld-02-2025', 'dec-23-430']],
      ['Financial Intelligence Processing Unit (CTRF)', 'The national financial intelligence unit.', [
        'Receives suspicious transaction reports from reporting entities.',
        'Publishes the UN consolidated sanctions list on its website after every update, weekends and public holidays included.',
        'Issues instructions, for example on obligations regarding politically exposed persons.'], ['ctrf', 'loi-05-01']],
      ['Targeted International Sanctions Monitoring Committee', 'Attached to the Ministry of Foreign Affairs.', [
        'Freezing or seizure of funds applies immediately, without delay and without prior notice.',
        'Publication of the list alone counts as notification: no letter is to be expected.',
        'Customers and their beneficial owners must be checked continuously; frozen funds in bank and postal accounts are transferred to the central treasurer.'],
        ['dec-25-sanctions', 'ld-01-2025', 'onu-liste']],
      ['National Trade Register Centre (CNRC)', 'Keeps the public register of beneficial owners.', [
        'All legal entities under Algerian law declare their beneficial owners to the CNRC, electronically.',
        'Existing companies had to comply by 30 November 2024 at the latest.',
        'For the institution: a reference source to check the beneficial owners declared by a corporate customer.'], ['be-registre', 'ld-02-2024']],
      ['Insurance Supervision Commission (CSA)', 'Oversees insurers, reinsurers and brokers.', [
        'Customer due diligence, internal control and suspicious transaction reporting.',
        'Enhanced due diligence and a customer acceptance policy.',
        'Risk self-assessment and due diligence measures detailed in guidelines.'], ['csa-reg-01-2024', 'csa-instr-01-2024', 'csa-ld-2025']],
      ['National Personal Data Protection Authority (ANPDP)', 'Oversees the personal data law.', [
        'Any transfer of personal data outside Algeria requires its prior authorisation, save for exceptions set by law.',
        'Since Law No. 25-11, a data protection officer must be appointed.',
        'For a KYC tool, the key question is therefore where customer data is stored and processed.'], ['loi-18-07', 'loi-25-11']]
    ]
  },
  ar: {
    eyebrow: 'من يفعل ماذا', title: 'ما تنصّ عليه كل سلطة', intro: 'الالتزامات العملية التي يضعها بنك الجزائر والسلطات الأخرى، مع النصوص التي تستند إليها.',
    textsLabel: 'النصوص', note: 'ملخص لأغراض الإعلام، محدَّث في ديسمبر 2026: النصوص المنشورة وحدها هي المرجع.',
    items: [
      ['الأساس المشترك: القانون رقم 05-01', 'يسري على جميع الخاضعين، ماليين كانوا أم لا.', [
        'معرفة العميل والمستفيد الفعلي، وممارسة اليقظة طوال مدة العلاقة.',
        'حفظ وثائق الهوية خمس سنوات على الأقل بعد غلق الحساب أو انتهاء العلاقة، ووثائق العمليات خمس سنوات على الأقل بعد تنفيذها.',
        'التصريح بكل شبهة لخلية معالجة الاستعلام المالي، دون إعلام العميل أبدًا.'], ['loi-05-01']],
      ['بنك الجزائر', 'يضع قواعد البنوك والمؤسسات المالية والمصالح المالية لبريد الجزائر ومكاتب الصرف ومقدمي خدمات الدفع.', [
        'نظام متناسب مع حجم المؤسسة ومخاطرها، قائم على تقييمها.',
        'تحديد هوية العميل والتحقق منها قبل أي دخول في علاقة أو تنفيذ عملية؛ ولا حسابات مجهولة أو مرقّمة أو بأسماء وهمية.',
        'منذ 30 أبريل 2026، إجراء موحّد لمعرفة العميل: هوية وعنوان العميل وممثله ومستفيديه الفعليين، وفحص الانسجام والاكتمال، والتحيين طوال العلاقة.',
        'يقظة مشددة إزاء الأشخاص المعرّضين سياسيًا والبلدان التي تحددها مجموعة العمل المالي.',
        'حماية الزبائن: اتفاقيات مكتوبة، وحماية المعطيات، ومعالجة الشكاوى، وإمكانية اللجوء إلى بنك الجزائر.'],
        ['reg-24-03', 'instr-04-2026', 'ld-04-2025', 'ld-05-2025', 'reg-25-03', 'reg-25-02']],
      ['اللجنة المصرفية', 'تراقب احترام هذه القواعد.', [
        'تشرف في مجال مكافحة غسل الأموال على البنوك والمؤسسات المالية والمصالح المالية لبريد الجزائر ومكاتب الصرف.',
        'تحدد تدابير اليقظة المنتظرة حسب ملف العميل، عند الدخول في العلاقة وطوال مدتها.',
        'تمارس رقابة قائمة على المخاطر.'], ['ld-02-2025', 'dec-23-430']],
      ['خلية معالجة الاستعلام المالي', 'الخلية الوطنية للاستعلام المالي.', [
        'تتلقى تصريحات الشبهة من الخاضعين.',
        'تنشر القائمة الموحدة لعقوبات الأمم المتحدة على موقعها بعد كل تحديث، بما في ذلك عطل نهاية الأسبوع والأعياد.',
        'تصدر تعليمات، منها ما يخص الالتزامات تجاه الأشخاص المعرّضين سياسيًا.'], ['ctrf', 'loi-05-01']],
      ['لجنة متابعة العقوبات الدولية المستهدفة', 'موضوعة لدى وزارة الشؤون الخارجية.', [
        'يُطبَّق تجميد الأموال أو حجزها فورًا ودون تأخير ودون إشعار مسبق.',
        'مجرد نشر القائمة يُعدّ تبليغًا: لا داعي لانتظار أي مراسلة.',
        'يجب التحقق باستمرار من العملاء ومستفيديهم الفعليين؛ وتُحوَّل الأموال المجمّدة في الحسابات البنكية والبريدية إلى أمين الخزينة المركزي.'],
        ['dec-25-sanctions', 'ld-01-2025', 'onu-liste']],
      ['المركز الوطني للسجل التجاري', 'يمسك السجل العمومي للمستفيدين الفعليين.', [
        'تصرّح جميع الأشخاص المعنوية الخاضعة للقانون الجزائري بمستفيديها الفعليين لدى المركز، إلكترونيًا.',
        'كان على الشركات القائمة الامتثال في أجل أقصاه 30 نوفمبر 2024.',
        'بالنسبة للمؤسسة: مصدر مرجعي للتحقق من المستفيدين الفعليين الذين تصرّح بهم شركة عميلة.'], ['be-registre', 'ld-02-2024']],
      ['لجنة الإشراف على التأمينات', 'تؤطّر شركات التأمين وإعادة التأمين والسماسرة.', [
        'اليقظة تجاه العملاء والرقابة الداخلية والتصريح بالشبهة.',
        'يقظة مشددة وسياسة لقبول العملاء.',
        'التقييم الذاتي للمخاطر وتدابير اليقظة المفصّلة في خطوط توجيهية.'], ['csa-reg-01-2024', 'csa-instr-01-2024', 'csa-ld-2025']],
      ['السلطة الوطنية لحماية المعطيات ذات الطابع الشخصي', 'تسهر على تطبيق قانون المعطيات الشخصية.', [
        'يخضع كل نقل للمعطيات الشخصية خارج الجزائر لترخيصها المسبق، إلا في الاستثناءات التي ينص عليها القانون.',
        'منذ القانون رقم 25-11، يجب تعيين مندوب لحماية المعطيات.',
        'بالنسبة لأداة اعرف عميلك، السؤال الأساسي إذن هو مكان تخزين معطيات العملاء ومعالجتها.'], ['loi-18-07', 'loi-25-11']]
    ]
  }
};
