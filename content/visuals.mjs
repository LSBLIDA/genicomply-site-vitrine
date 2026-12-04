// Libellés des maquettes d’écran (données fictives) affichées sur les fiches produits,
// de la section « Bénéficiaires effectifs » (GeniKYC) et de la démo de scan (GeniFraud).
// Les valeurs chiffrées et la structure de détention sont définies dans scripts/visuals.mjs.
export default {
  fr: {
    screenRadar: { eyebrow: 'Sources du filtrage', title: 'Tout ce que GeniScreen confronte au dossier client.', intro: 'Au centre, le dossier : le client et ses bénéficiaires effectifs. Autour, les listes et les informations utilisées pour le filtrer, en arabe comme en français.', center: ['Dossier', 'client', 'Client et bénéficiaires'],
      nodes: [['Sanctions · gel des fonds', 'Listes officielles applicables'], ['Listes des correspondants', 'Exigées par vos banques partenaires'], ['PPE', 'Famille et proches associés'], ['Bénéficiaires effectifs', 'Détention de 25 % et plus'], ['Données internes', 'Dossier KYC · Entrée en relation'], ['Risque client', 'Niveau calculé par GeniRisk'], ['Cadre réglementaire', 'Textes algériens et internationaux'], ['Opérations', 'GeniAML · à venir']],
      note: 'Les listes interrogées dépendent de la politique de chaque établissement.' },
    points: {
      geniscreen: ['Ce que fait GeniScreen', 'Du choix des listes à la trace de chaque décision.', [
        ['shield', 'Il interroge les listes', 'Liste nationale et ONU (gel des fonds), OFAC, Union européenne, Royaume-Uni et PPE, selon votre politique.'],
        ['user', 'Il filtre le client et ses bénéficiaires', 'Chaque personne du dossier est confrontée aux listes, en arabe comme en français.'],
        ['search', 'Il mesure la ressemblance', 'Mohamed, Mohammed, محمد : les variantes d’écriture sont rapprochées, avec un taux de similarité.'],
        ['check', 'L’analyste qualifie', 'Faux positif ou escalade : chaque correspondance est tranchée par une personne, avec son motif.'],
        ['loop', 'Il refiltre à chaque mise à jour', 'Quand une liste change, la clientèle est refiltrée et chaque vérification reste datée.']]],
      genirisk: ['Comment GeniRisk évalue un client', 'Votre grille, appliquée de la même façon partout, et expliquée.', [
        ['grid', 'Votre grille de risque', 'Les facteurs, leurs poids et les seuils viennent de la politique de votre établissement.'],
        ['layers', 'Les facteurs du dossier', 'Activité, pays et zones, produits et canaux, statut PPE, résultats du filtrage, ancienneté de la relation.'],
        ['chart', 'Un niveau de risque', 'Faible, modéré ou élevé, rattaché à une version datée de la grille.'],
        ['document', 'Une explication facteur par facteur', 'Chacun voit ce qui a fait monter ou baisser le niveau.'],
        ['loop', 'Une réévaluation quand le dossier change', 'Nouvelle activité, nouveau pays, alerte de filtrage : le niveau est recalculé, puis validé par l’analyste.']]]
    },
    revision3: { cards: [
        ['Campagne de décembre', 'Les dossiers à revoir ce mois, selon les échéances fixées par niveau de risque.', '42', 'dossiers à revoir', '4 en retard'],
        ['Dossiers prioritaires', 'Un événement fait passer un dossier en tête de file, sans attendre l’échéance.', '3', 'dossiers prioritaires', 'dont 1 changement d’actionnaire'],
        ['Avancement par agence', 'Chaque équipe voit où elle en est ; les retards apparaissent avant l’échéance.', '20', 'dossiers clôturés', 'sur 42']],
      agencies: [['Agence Centre', 9, 16], ['Agence Est', 7, 14], ['Agence Ouest', 4, 12]],
      kpis: [['Révision déclenchée', 'Pièce expirée'], ['Échéances', 'selon le risque']] },
    amlImg: { title: 'Surveillance des opérations', desc: 'Les opérations d’un client comparées à son profil d’activité attendu.', client: 'Client PP-2291 · 30 jours',
      legend: ['Montants reçus par jour', 'Profil attendu'], alert: ['Alerte · écart au profil', 'Montants reçus sur la semaine : × 6 par rapport au profil'],
      facts: [['Virements sur la semaine', '14 au lieu de 2'], ['Risque client', 'Modéré'], ['Statut', 'À examiner']], roadmap: 'Scénario illustratif · module à venir' },
    fraudVideo: { label: 'Vidéo : GeniFraud en 45 secondes', note: 'Animation sans son · données fictives' },
    deck: {
      genikyc: ['Dossier client', 'Pièces, bénéficiaires effectifs et validation au même endroit.', 'identity', 'Bénéficiaires effectifs', '2 identifiés'],
      geniocr: ['Lecture des pièces', 'Champs extraits en français et en arabe, chacun avec son niveau de confiance.', 'scan', 'Champs extraits', '6'],
      genifraud: ['Contrôle documentaire', 'Chaque signal est expliqué ; l’analyste examine et décide.', 'shield', 'Signaux à examiner', '4'],
      geniscreen: ['Filtrage des listes', 'Sanctions et PPE : chaque correspondance est qualifiée et tracée.', 'search', 'À qualifier', '12'],
      genirisk: ['Notation du risque', 'Un niveau de risque expliqué, facteur par facteur.', 'chart', 'Niveau', 'Risque modéré'],
      genirevision: ['Campagne de révision', 'Les dossiers à revoir, classés par priorité et par échéance.', 'calendar', 'Dossiers prioritaires', '3'],
      geniaml: ['Surveillance des opérations', 'Un écart au profil attendu devient une alerte documentée.', 'pulse', 'Montant du jour', '× 6 la moyenne']
    },
    caption: 'Illustration conceptuelle · Données fictives',
    state: { ok: 'Vérifiée', missing: 'Manquante', review: 'À vérifier', done: 'Validé', current: 'En cours', todo: 'À venir' },
    genikyc: {
      title: 'Dossier KYB-0288', subtitle: 'Société cliente · SARL', docs: 'Pièces du dossier', progress: '6 / 7 pièces',
      items: ['Statuts', 'Extrait du registre du commerce', 'Attestation d’immatriculation fiscale', 'Pièce d’identité du gérant', 'Liste des associés', 'Justificatif du siège'],
      flow: 'Circuit de validation', steps: ['Agence', 'Conformité', 'Direction'],
      ubo: 'Bénéficiaires effectifs', uboValue: '2 identifiés', next: 'Prochaine revue', nextValue: 'Décembre 2027'
    },
    geniocr: {
      title: 'Extraction · pièce d’identité', source: 'Pièce source', fields: 'Champs extraits', confidence: 'Confiance',
      rows: ['Nom', 'Prénom', 'الاسم', 'Date de naissance', 'Numéro de pièce', 'Commune de naissance'], check: 'À vérifier', ok: 'Lu'
    },
    genifraud: {
      title: 'Contrôle documentaire', card: 'PIÈCE D’IDENTITÉ', specimen: 'SPÉCIMEN',
      cardFields: ['Nom', 'Prénom', 'Né(e) le', 'N°'],
      checks: [['Format du numéro', 'flag'], ['Police des caractères', 'flag'], ['Cohérence des dates entre les pièces', 'flag'], ['Zone photo', 'flag'], ['Correspondance avec la déclaration', 'ok'], ['Vérification auprès d’une source officielle', 'ok'], ['Date d’expiration', 'ok']],
      pending: 'En attente', okLabel: 'Conforme', flagLabel: 'Signal',
      scanning: 'Analyse en cours…', result: '4 signaux à examiner', priority: 'Priorité élevée',
      actions: ['Demander une pièce', 'Escalader', 'Documenter'], replay: 'Rejouer l’analyse',
      note: 'Un signal n’est pas une preuve : l’analyste examine la pièce et décide.'
    },
    geniscreen: {
      title: 'Correspondance potentielle', queue: [['À qualifier', '12'], ['Escaladées', '2'], ['Faux positifs', '31']],
      client: 'Client', entry: 'Entrée de liste', list: 'Liste de sanctions (exemple)', similarity: 'Similarité',
      rows: [['Nom', 'Proche'], ['Date de naissance', 'Différente'], ['Nationalité', 'Identique']],
      actions: ['Faux positif', 'Escalader'], status: 'En attente de qualification',
      sources: 'Listes interrogées', sourceNames: ['Liste nationale', 'ONU', 'OFAC SDN', 'UE', 'Royaume-Uni', 'PPE']
    },
    genirisk: {
      title: 'Évaluation du risque client', level: 'Risque modéré', scale: ['Faible', 'Modéré', 'Élevé'],
      factors: 'Contribution des facteurs', rows: ['Base de la grille', 'Activité', 'Pays et zones', 'Produits et canaux', 'Statut PPE', 'Résultats du filtrage', 'Ancienneté de la relation'],
      version: 'Grille v3 · juin 2026'
    },
    genirevision: {
      title: 'Campagne de révision · décembre', counts: ['À revoir', 'En cours', 'En retard', 'Clôturés'],
      list: 'Dossiers prioritaires', rows: [['KYC-1042', 'Échéance périodique', '12 déc.'], ['KYB-0288', 'Changement d’actionnaire', 'Prioritaire'], ['KYC-0977', 'Pièce expirée', '18 déc.']]
    },
    geniaml: {
      title: 'Alerte · écart au profil', chart: 'Montants journaliers sur 30 jours', rule: 'Règle : écart au profil d’activité attendu',
      facts: [['Montant du jour', '× 6 la moyenne'], ['Risque client', 'Modéré'], ['Statut', 'À examiner']], roadmap: 'Scénario illustratif · module à venir'
    },
    ubo: {
      eyebrow: 'Bénéficiaires effectifs',
      title: 'Remonter la chaîne de détention jusqu’aux personnes physiques',
      intro: 'GeniKYC est conçu pour calculer la détention effective de chaque personne, directe ou indirecte, identifier les bénéficiaires effectifs au-delà du seuil de 25 % retenu comme référence par le GAFI, et soumettre chacun au filtrage. L’établissement peut abaisser ce seuil selon la réglementation applicable et son approche par les risques.',
      points: ['Saisie ou import de la structure de détention, niveau par niveau', 'Calcul automatique de la détention indirecte à travers les sociétés intermédiaires', 'Filtrage de chaque bénéficiaire effectif et historisation des vérifications', 'À défaut de détenteur au-dessus du seuil, orientation vers la personne qui exerce le contrôle'],
      company: 'Société cliente SARL', names: { a: 'Associé A', b: 'Holding B (SPA)', c: 'Associé C', d: 'Associée D', e: 'Associé E' },
      tree: 'Structure de détention', result: 'Personnes physiques', threshold: 'Seuil de détention', thresholdNote: '25 % : seuil de référence du GAFI · paramétrable par l’établissement',
      direct: 'Détention directe', indirect: 'Via Holding B', effective: 'Détention effective',
      isUbo: 'Bénéficiaire effectif', below: 'Sous le seuil',
      screening: { clear: 'Filtrage : aucune correspondance', pep: 'PPE : correspondance à examiner' },
      summary: ['Aucun détenteur n’atteint {t} % : le dossier oriente vers la personne qui exerce le contrôle.', '1 bénéficiaire effectif au seuil de {t} %', '{n} bénéficiaires effectifs au seuil de {t} %']
    }
  },
  en: {
    screenRadar: { eyebrow: 'Screening sources', title: 'Everything GeniScreen checks against the customer file.', intro: 'At the centre, the file: the customer and their beneficial owners. Around it, the lists and information used to screen it, in Arabic as well as French.', center: ['Customer', 'file', 'Customer and owners'],
      nodes: [['Sanctions · asset freezing', 'Applicable official lists'], ['Correspondent lists', 'Required by your partner banks'], ['PEPs', 'Family and close associates'], ['Beneficial owners', 'Ownership of 25 % or more'], ['Internal data', 'KYC file · Onboarding'], ['Customer risk', 'Level computed by GeniRisk'], ['Regulatory framework', 'Algerian and international texts'], ['Transactions', 'GeniAML · coming']],
      note: 'The lists queried depend on each institution’s policy.' },
    points: {
      geniscreen: ['What GeniScreen does', 'From choosing lists to a record of every decision.', [
        ['shield', 'It queries the lists', 'National list and UN (asset freezing), OFAC, European Union, United Kingdom and PEPs, according to your policy.'],
        ['user', 'It screens the customer and owners', 'Every person in the file is checked against the lists, in Arabic as well as French.'],
        ['search', 'It measures similarity', 'Mohamed, Mohammed, محمد: spelling variants are matched, with a similarity rate.'],
        ['check', 'The analyst qualifies', 'False positive or escalation: every match is decided by a person, with a reason.'],
        ['loop', 'It rescreens at every update', 'When a list changes, the customer base is rescreened and every check stays dated.']]],
      genirisk: ['How GeniRisk scores a customer', 'Your grid, applied the same way everywhere, and explained.', [
        ['grid', 'Your risk grid', 'Factors, weights and thresholds come from your institution’s policy.'],
        ['layers', 'The file’s factors', 'Business activity, countries and areas, products and channels, PEP status, screening results, length of relationship.'],
        ['chart', 'A risk level', 'Low, medium or high, linked to a dated version of the grid.'],
        ['document', 'An explanation factor by factor', 'Everyone sees what raised or lowered the level.'],
        ['loop', 'Re-scoring when the file changes', 'New activity, new country, screening alert: the level is recalculated, then approved by the analyst.']]]
    },
    revision3: { cards: [
        ['December campaign', 'Files to review this month, based on due dates set by risk level.', '42', 'files to review', '4 overdue'],
        ['Priority files', 'An event moves a file to the top of the queue, without waiting for the due date.', '3', 'priority files', 'including 1 change of shareholder'],
        ['Progress by branch', 'Each team sees where it stands; delays show up before the due date.', '20', 'files closed', 'out of 42']],
      agencies: [['Central branch', 9, 16], ['East branch', 7, 14], ['West branch', 4, 12]],
      kpis: [['Review triggered', 'Expired document'], ['Due dates', 'set by risk']] },
    amlImg: { title: 'Transaction monitoring', desc: 'A customer’s transactions compared with the expected activity profile.', client: 'Customer PP-2291 · 30 days',
      legend: ['Amounts received per day', 'Expected profile'], alert: ['Alert · deviation from profile', 'Amounts received this week: × 6 the profile'],
      facts: [['Transfers this week', '14 instead of 2'], ['Customer risk', 'Medium'], ['Status', 'To review']], roadmap: 'Illustrative scenario · module coming' },
    fraudVideo: { label: 'Video: GeniFraud in 45 seconds', note: 'Silent animation · fictional data · video in French' },
    deck: {
      genikyc: ['Customer file', 'Documents, beneficial owners and approval in one place.', 'identity', 'Beneficial owners', '2 identified'],
      geniocr: ['Document reading', 'Fields extracted in French and Arabic, each with its confidence level.', 'scan', 'Fields extracted', '6'],
      genifraud: ['Document checks', 'Every signal is explained; the analyst reviews and decides.', 'shield', 'Signals to review', '4'],
      geniscreen: ['List screening', 'Sanctions and PEPs: every match is qualified and logged.', 'search', 'To qualify', '12'],
      genirisk: ['Risk scoring', 'A risk level explained factor by factor.', 'chart', 'Level', 'Medium risk'],
      genirevision: ['Review campaign', 'Files to review, ranked by priority and due date.', 'calendar', 'Priority files', '3'],
      geniaml: ['Transaction monitoring', 'A deviation from the expected profile becomes a documented alert.', 'pulse', 'Today’s amount', '× 6 the average']
    },
    caption: 'Concept illustration · Fictional data',
    state: { ok: 'Verified', missing: 'Missing', review: 'To check', done: 'Approved', current: 'In progress', todo: 'Next' },
    genikyc: {
      title: 'KYB file 0288', subtitle: 'Corporate customer · LLC', docs: 'File documents', progress: '6 / 7 documents',
      items: ['Articles of association', 'Trade register extract', 'Tax registration certificate', 'Manager’s identity document', 'List of shareholders', 'Proof of registered office'],
      flow: 'Approval workflow', steps: ['Branch', 'Compliance', 'Management'],
      ubo: 'Beneficial owners', uboValue: '2 identified', next: 'Next review', nextValue: 'December 2027'
    },
    geniocr: {
      title: 'Extraction · identity document', source: 'Source document', fields: 'Extracted fields', confidence: 'Confidence',
      rows: ['Surname', 'First name', 'الاسم', 'Date of birth', 'Document number', 'Place of birth'], check: 'To check', ok: 'Read'
    },
    genifraud: {
      title: 'Document check', card: 'IDENTITY DOCUMENT', specimen: 'SPECIMEN',
      cardFields: ['Surname', 'First name', 'Born', 'No.'],
      checks: [['Number format', 'flag'], ['Character font', 'flag'], ['Date consistency across documents', 'flag'], ['Photo area', 'flag'], ['Match with declared data', 'ok'], ['Check against an official source', 'ok'], ['Expiry date', 'ok']],
      pending: 'Pending', okLabel: 'Consistent', flagLabel: 'Signal',
      scanning: 'Analysing…', result: '4 signals to review', priority: 'High priority',
      actions: ['Request a document', 'Escalate', 'Record'], replay: 'Replay the analysis',
      note: 'A signal is not proof: the analyst examines the document and decides.'
    },
    geniscreen: {
      title: 'Potential match', queue: [['To review', '12'], ['Escalated', '2'], ['False positives', '31']],
      client: 'Customer', entry: 'List entry', list: 'Sanctions list (example)', similarity: 'Similarity',
      rows: [['Name', 'Close'], ['Date of birth', 'Different'], ['Nationality', 'Same']],
      actions: ['False positive', 'Escalate'], status: 'Awaiting review',
      sources: 'Lists screened', sourceNames: ['National list', 'UN', 'OFAC SDN', 'EU', 'United Kingdom', 'PEPs']
    },
    genirisk: {
      title: 'Customer risk assessment', level: 'Moderate risk', scale: ['Low', 'Moderate', 'High'],
      factors: 'Factor contributions', rows: ['Matrix baseline', 'Business activity', 'Countries and regions', 'Products and channels', 'PEP status', 'Screening results', 'Length of relationship'],
      version: 'Matrix v3 · June 2026'
    },
    genirevision: {
      title: 'Review campaign · December', counts: ['To review', 'In progress', 'Overdue', 'Closed'],
      list: 'Priority files', rows: [['KYC-1042', 'Periodic review', '12 Dec'], ['KYB-0288', 'Change of shareholder', 'Priority'], ['KYC-0977', 'Expired document', '18 Dec']]
    },
    geniaml: {
      title: 'Alert · profile deviation', chart: 'Daily amounts over 30 days', rule: 'Rule: deviation from expected activity profile',
      facts: [['Today’s amount', '6 × the average'], ['Customer risk', 'Moderate'], ['Status', 'To review']], roadmap: 'Illustrative scenario · upcoming module'
    },
    ubo: {
      eyebrow: 'Beneficial owners',
      title: 'Follow the ownership chain to the natural persons behind it',
      intro: 'GeniKYC is designed to calculate each person’s effective ownership, direct or indirect, identify beneficial owners above the 25% threshold the FATF uses as a reference, and screen each of them. The institution can lower the threshold according to applicable regulations and its risk-based approach.',
      points: ['Enter or import the ownership structure, level by level', 'Automatic calculation of indirect ownership through intermediate companies', 'Screening of each beneficial owner, with a record of every check', 'If no holder reaches the threshold, the file points to the person exercising control'],
      company: 'Corporate customer LLC', names: { a: 'Shareholder A', b: 'Holding B (JSC)', c: 'Shareholder C', d: 'Shareholder D', e: 'Shareholder E' },
      tree: 'Ownership structure', result: 'Natural persons', threshold: 'Ownership threshold', thresholdNote: '25%: FATF reference threshold · adjustable by the institution',
      direct: 'Direct ownership', indirect: 'Through Holding B', effective: 'Effective ownership',
      isUbo: 'Beneficial owner', below: 'Below threshold',
      screening: { clear: 'Screening: no match', pep: 'PEP: match to review' },
      summary: ['No holder reaches {t}%: the file points to the person exercising control.', '1 beneficial owner at a {t}% threshold', '{n} beneficial owners at a {t}% threshold']
    }
  },
  ar: {
    screenRadar: { eyebrow: 'مصادر الفحص', title: 'كل ما يقارنه GeniScreen بملف العميل.', intro: 'في المركز الملف: العميل ومستفيدوه الفعليون. وحوله القوائم والمعلومات المستعملة لفحصه، بالعربية والفرنسية.', center: ['ملف', 'العميل', 'العميل والمستفيدون'],
      nodes: [['العقوبات · تجميد الأموال', 'القوائم الرسمية المعمول بها'], ['قوائم المراسلين', 'تشترطها بنوككم الشريكة'], ['الأشخاص المعرّضون سياسيًا', 'العائلة والمقرّبون'], ['المستفيدون الفعليون', 'ملكية 25 % فأكثر'], ['البيانات الداخلية', 'ملف KYC · الدخول في العلاقة'], ['مخاطر العميل', 'مستوى يحسبه GeniRisk'], ['الإطار التنظيمي', 'النصوص الجزائرية والدولية'], ['العمليات', 'GeniAML · قادم']],
      note: 'تتوقف القوائم المستعلَمة على سياسة كل مؤسسة.' },
    points: {
      geniscreen: ['ماذا يفعل GeniScreen', 'من اختيار القوائم إلى توثيق كل قرار.', [
        ['shield', 'يستعلم القوائم', 'القائمة الوطنية وقائمة الأمم المتحدة (تجميد الأموال)، وOFAC، والاتحاد الأوروبي، والمملكة المتحدة، والأشخاص المعرّضون سياسيًا، حسب سياستكم.'],
        ['user', 'يفحص العميل والمستفيدين', 'يُقارَن كل شخص في الملف بالقوائم، بالعربية والفرنسية.'],
        ['search', 'يقيس التشابه', 'Mohamed وMohammed ومحمد: تُقارَب صيغ الكتابة المختلفة مع نسبة تشابه.'],
        ['check', 'المحلل يكيّف', 'إيجابية خاطئة أو تصعيد: يبتّ شخص في كل حالة تطابق مع ذكر السبب.'],
        ['loop', 'يعيد الفحص عند كل تحديث', 'عند تغيّر قائمة، يُعاد فحص العملاء ويبقى كل تحقق مؤرَّخًا.']]],
      genirisk: ['كيف يقيّم GeniRisk العميل', 'شبكتكم، مطبّقة بالطريقة نفسها في كل مكان، ومشروحة.', [
        ['grid', 'شبكة المخاطر الخاصة بكم', 'العوامل وأوزانها والعتبات مأخوذة من سياسة مؤسستكم.'],
        ['layers', 'عوامل الملف', 'النشاط، والبلدان والمناطق، والمنتجات والقنوات، وصفة الشخص المعرّض سياسيًا، ونتائج الفحص، وأقدمية العلاقة.'],
        ['chart', 'مستوى مخاطر', 'منخفض أو متوسط أو مرتفع، مرتبط بنسخة مؤرَّخة من الشبكة.'],
        ['document', 'شرح عاملًا بعامل', 'يرى الجميع ما رفع المستوى أو خفّضه.'],
        ['loop', 'إعادة التقييم عند تغيّر الملف', 'نشاط جديد، بلد جديد، تنبيه فحص: يُعاد حساب المستوى ثم يصادق عليه المحلل.']]]
    },
    revision3: { cards: [
        ['حملة ديسمبر', 'الملفات الواجب مراجعتها هذا الشهر، حسب المواعيد المحددة وفق مستوى المخاطر.', '42', 'ملفًا للمراجعة', '4 متأخرة'],
        ['ملفات ذات أولوية', 'حدث ما يضع الملف في مقدمة القائمة دون انتظار الموعد.', '3', 'ملفات ذات أولوية', 'منها تغيير مساهم'],
        ['التقدم حسب الوكالة', 'يرى كل فريق أين وصل، وتظهر التأخيرات قبل الموعد.', '20', 'ملفًا مغلقًا', 'من أصل 42']],
      agencies: [['الوكالة المركزية', 9, 16], ['وكالة الشرق', 7, 14], ['وكالة الغرب', 4, 12]],
      kpis: [['مراجعة مُطلَقة', 'وثيقة منتهية الصلاحية'], ['المواعيد', 'حسب المخاطر']] },
    amlImg: { title: 'مراقبة العمليات', desc: 'عمليات العميل مقارنة بملف النشاط المتوقع.', client: 'العميل PP-2291 · 30 يومًا',
      legend: ['المبالغ المستلمة يوميًا', 'الملف المتوقع'], alert: ['تنبيه · انحراف عن الملف', 'المبالغ المستلمة هذا الأسبوع: × 6 مقارنة بالملف'],
      facts: [['التحويلات هذا الأسبوع', '14 بدل 2'], ['مخاطر العميل', 'متوسطة'], ['الحالة', 'للفحص']], roadmap: 'سيناريو توضيحي · وحدة قادمة' },
    fraudVideo: { label: 'فيديو: GeniFraud في 45 ثانية', note: 'رسوم متحركة دون صوت · بيانات افتراضية · الفيديو بالفرنسية' },
    deck: {
      genikyc: ['ملف العميل', 'الوثائق والمستفيدون الفعليون والمصادقة في مكان واحد.', 'identity', 'المستفيدون الفعليون', '2 محدَّدان'],
      geniocr: ['قراءة الوثائق', 'حقول مستخرجة بالعربية والفرنسية، لكل منها مستوى ثقة.', 'scan', 'الحقول المستخرجة', '6'],
      genifraud: ['فحص الوثائق', 'تُشرح كل إشارة، ويفحص المحلل ويقرّر.', 'shield', 'إشارات للفحص', '4'],
      geniscreen: ['فحص القوائم', 'العقوبات والأشخاص المعرّضون سياسيًا: تُكيَّف كل حالة تطابق وتُوثَّق.', 'search', 'للدراسة', '12'],
      genirisk: ['تقييم المخاطر', 'مستوى مخاطر مشروح عاملًا بعامل.', 'chart', 'المستوى', 'مخاطر متوسطة'],
      genirevision: ['حملة المراجعة', 'الملفات الواجب مراجعتها مرتبة حسب الأولوية والموعد.', 'calendar', 'ملفات ذات أولوية', '3'],
      geniaml: ['مراقبة العمليات', 'يتحوّل الانحراف عن الملف المتوقع إلى تنبيه موثَّق.', 'pulse', 'مبلغ اليوم', '× 6 المتوسط']
    },
    caption: 'تصوّر توضيحي · بيانات افتراضية',
    state: { ok: 'تم التحقق', missing: 'ناقص', review: 'للتحقق', done: 'معتمد', current: 'قيد المعالجة', todo: 'لاحقًا' },
    genikyc: {
      title: 'ملف مؤسسة 0288', subtitle: 'شركة عميلة · ش.ذ.م.م', docs: 'مستندات الملف', progress: '6 / 7 مستندات',
      items: ['القانون الأساسي', 'مستخرج السجل التجاري', 'شهادة التسجيل الجبائي', 'وثيقة هوية المسيّر', 'قائمة الشركاء', 'إثبات المقر'],
      flow: 'مسار الاعتماد', steps: ['الفرع', 'الامتثال', 'الإدارة'],
      ubo: 'المستفيدون الحقيقيون', uboValue: 'تم تحديد 2', next: 'المراجعة القادمة', nextValue: 'ديسمبر 2027'
    },
    geniocr: {
      title: 'الاستخراج · وثيقة هوية', source: 'المستند الأصلي', fields: 'الحقول المستخرجة', confidence: 'درجة الثقة',
      rows: ['اللقب', 'الاسم', 'Nom', 'تاريخ الميلاد', 'رقم الوثيقة', 'بلدية الميلاد'], check: 'للتحقق', ok: 'مقروء'
    },
    genifraud: {
      title: 'التحقق من المستند', card: 'وثيقة هوية', specimen: 'نموذج',
      cardFields: ['اللقب', 'الاسم', 'تاريخ الميلاد', 'الرقم'],
      checks: [['صيغة الرقم', 'flag'], ['نوع الخط', 'flag'], ['اتساق التواريخ بين المستندات', 'flag'], ['منطقة الصورة', 'flag'], ['المطابقة مع البيانات المصرّح بها', 'ok'], ['التحقق لدى مصدر رسمي', 'ok'], ['تاريخ انتهاء الصلاحية', 'ok']],
      pending: 'في الانتظار', okLabel: 'مطابق', flagLabel: 'مؤشر',
      scanning: 'جارٍ التحليل…', result: '4 مؤشرات للفحص', priority: 'أولوية مرتفعة',
      actions: ['طلب مستند', 'إحالة', 'توثيق'], replay: 'إعادة التحليل',
      note: 'المؤشر ليس دليلًا: يفحص المحلل المستند ويتخذ القرار.'
    },
    geniscreen: {
      title: 'تطابق محتمل', queue: [['للدراسة', '12'], ['محالة', '2'], ['تطابقات كاذبة', '31']],
      client: 'العميل', entry: 'قيد في القائمة', list: 'قائمة عقوبات (مثال)', similarity: 'نسبة التشابه',
      rows: [['الاسم', 'متقارب'], ['تاريخ الميلاد', 'مختلف'], ['الجنسية', 'مطابقة']],
      actions: ['تطابق كاذب', 'إحالة'], status: 'في انتظار الدراسة',
      sources: 'القوائم المعتمدة', sourceNames: ['القائمة الوطنية', 'الأمم المتحدة', 'OFAC SDN', 'الاتحاد الأوروبي', 'المملكة المتحدة', 'الأشخاص المعرّضون سياسيًا']
    },
    genirisk: {
      title: 'تقييم مخاطر العميل', level: 'مخاطر متوسطة', scale: ['منخفضة', 'متوسطة', 'مرتفعة'],
      factors: 'مساهمة العوامل', rows: ['أساس المصفوفة', 'النشاط', 'البلدان والمناطق', 'المنتجات والقنوات', 'صفة الشخص المعرّض سياسيًا', 'نتائج الفحص', 'أقدمية العلاقة'],
      version: 'المصفوفة الإصدار 3 · يونيو 2026'
    },
    genirevision: {
      title: 'حملة المراجعة · ديسمبر', counts: ['للمراجعة', 'قيد المعالجة', 'متأخرة', 'منتهية'],
      list: 'ملفات ذات أولوية', rows: [['KYC-1042', 'مراجعة دورية', '12 ديسمبر'], ['KYB-0288', 'تغيّر في المساهمين', 'أولوية'], ['KYC-0977', 'مستند منتهي الصلاحية', '18 ديسمبر']]
    },
    geniaml: {
      title: 'تنبيه · انحراف عن النمط', chart: 'المبالغ اليومية خلال 30 يومًا', rule: 'القاعدة: انحراف عن نمط النشاط المتوقع',
      facts: [['مبلغ اليوم', '6 أضعاف المتوسط'], ['مخاطر العميل', 'متوسطة'], ['الحالة', 'للفحص']], roadmap: 'سيناريو توضيحي · وحدة قادمة'
    },
    ubo: {
      eyebrow: 'المستفيدون الحقيقيون',
      title: 'تتبّع سلسلة الملكية حتى الأشخاص الطبيعيين',
      intro: 'صُمّم GeniKYC لاحتساب نسبة الملكية الفعلية لكل شخص، مباشرة كانت أو غير مباشرة، وتحديد المستفيدين الحقيقيين فوق عتبة 25% التي تعتمدها مجموعة العمل المالي مرجعًا، وفحص كل واحد منهم. ويمكن للمؤسسة خفض هذه العتبة وفق التنظيم المطبّق ونهجها القائم على المخاطر.',
      points: ['إدخال هيكل الملكية أو استيراده مستوى بمستوى', 'احتساب الملكية غير المباشرة تلقائيًا عبر الشركات الوسيطة', 'فحص كل مستفيد حقيقي وتوثيق عمليات التحقق', 'إذا لم يبلغ أي مالك العتبة، يوجّه الملف إلى الشخص الذي يمارس السيطرة'],
      company: 'شركة عميلة ش.ذ.م.م', names: { a: 'الشريك أ', b: 'الشركة القابضة ب (ش.م.أ)', c: 'الشريك ج', d: 'الشريكة د', e: 'الشريك هـ' },
      tree: 'هيكل الملكية', result: 'الأشخاص الطبيعيون', threshold: 'عتبة الملكية', thresholdNote: '25%: العتبة المرجعية لمجموعة العمل المالي · قابلة للضبط من قبل المؤسسة',
      direct: 'ملكية مباشرة', indirect: 'عبر الشركة القابضة ب', effective: 'الملكية الفعلية',
      isUbo: 'مستفيد حقيقي', below: 'دون العتبة',
      screening: { clear: 'الفحص: لا تطابق', pep: 'شخص معرّض سياسيًا: تطابق للدراسة' },
      summary: ['لا يبلغ أي مالك عتبة {t}%: يوجّه الملف إلى الشخص الذي يمارس السيطرة.', 'عدد المستفيدين الحقيقيين عند عتبة {t}%: 1', 'عدد المستفيدين الحقيقيين عند عتبة {t}%: {n}']
    }
  }
};
