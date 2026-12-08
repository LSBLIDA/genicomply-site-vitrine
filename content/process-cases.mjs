// Fiches GeniKYC et GeniRisk : tableaux de traitement, un particulier (KYC) et une SARL (KYB).
// docs : visuels des pièces de GeniKYC (pièces reçues ; pièce d’identité : image spécimen
// public/assets/solutions/piece-identite-specimen.jpg ; extrait du registre du commerce stylisé).
// Données fictives. Le principe de chaque étape est montré ; les réglages (pondérations,
// indices de fraude, seuils) restent réservés aux démonstrations.
// Ligne : [étape, module, ce qui est fait, résultat, état] ; état : ok, warn, high.
export default {
  fr: {
    eyebrow: 'Le traitement, cas par cas',
    tabs: { kyc: 'KYC · Particulier', kyb: 'KYB · SARL' },
    cols: { kyc: ['Étape', 'Ce qui est fait', 'Résultat'], risk: ['Facteur', 'Constat', 'Effet sur le risque'] },
    decision: 'Décision', fictive: 'Données fictives',
    side: { pending: 'En attente', path: 'Parcours du dossier', factorsPath: 'Facteurs analysés', summary: 'Synthèse', steps: 'Étapes', factors: 'Facteurs', alerts: 'Points d’attention', high: 'Facteurs élevés', status: 'Statut', level: 'Niveau de risque' },
    status: { genikyc: { kyc: 'Dossier validé', kyb: 'Vigilance renforcée' }, genirisk: { kyc: 'Faible', kyb: 'Élevé' } },
    docs: { specimen: 'Spécimen', note: 'Comparés à la source officielle', rcTitle: 'Extrait du registre du commerce', rcFields: ['N° du registre', 'Raison sociale', 'Forme juridique', 'Gérant'], rcForm: 'SARL',
      idChecks: ['Cohérence de la pièce', 'Validité · source officielle'], idLabels: ['Nom', 'Prénom', ['Date de naissance', 'Naissance'], ['N° du document', 'N° doc.'], ['Date d’expiration', 'Expiration']],
      collect: { kyc: [['identity', 'Pièce d’identité'], ['pin', 'Justificatif de domicile'], ['finance', 'Justificatif de revenus']], kyb: [['document', 'Statuts'], ['building', 'Extrait du registre'], ['finance', 'NIF'], ['identity', 'Pièce du gérant'], ['user', 'Associés']] } },
    genikyc: {
      title: 'Contrôle documentaire et filtrage, dossier par dossier',
      intro: 'Chaque segment a son dossier : un particulier en KYC, une SARL en KYB. Les pièces sont contrôlées avant le filtrage, et l’analyste décide avec le motif tracé.',
      kyc: { file: 'Dossier KYC-2041', who: 'Client particulier', rows: [
        ['Collecte', 'GeniKYC', 'Pièce d’identité, justificatif de domicile et de revenus, selon la check-list du segment.', 'Dossier complet', 'ok'],
        ['Contrôle documentaire', 'GeniFraud', 'Cohérence de la pièce d’identité et vérification de sa validité auprès de la source officielle.', 'Conforme', 'ok'],
        ['Filtrage', 'GeniKYC', 'Nom, prénom et date de naissance comparés aux listes de sanctions nationales et internationales et aux PPE, variantes d’écriture comprises.', 'Correspondance partielle', 'warn'],
        ['Examen', 'Analyste', 'Date de naissance et nationalité comparées à la fiche de la liste ; motif consigné.', 'Faux positif écarté', 'ok']],
        decision: ['Dossier validé, transmis à GeniRisk pour le niveau de risque.', 'ok'] },
      kyb: { file: 'Dossier KYB-0312', who: 'SARL · client entreprise', rows: [
        ['Collecte', 'GeniKYB', 'Statuts, extrait du registre du commerce, NIF, pièce d’identité du gérant et liste des associés.', 'Dossier complet', 'ok'],
        ['Contrôle documentaire', 'GeniFraud', 'Numéro du registre, raison sociale et gérant comparés à la source officielle ; cohérence entre les pièces.', 'Conforme', 'ok'],
        ['Bénéficiaires effectifs', 'GeniKYB', 'Détention directe et indirecte calculée ; personnes à 25 % ou plus identifiées.', '2 bénéficiaires effectifs', 'ok'],
        ['Filtrage', 'GeniKYB', 'La société, le gérant et chaque bénéficiaire effectif comparés aux listes de sanctions et aux PPE.', '1 PPE à examiner', 'warn'],
        ['Examen', 'Conformité', 'Fonction publique confirmée ; vigilance renforcée proposée, avec son motif.', 'PPE confirmée', 'high']],
        decision: ['Validation par la conformité puis par la direction ; dossier transmis à GeniRisk.', 'warn'] }
    },
    genirisk: {
      title: 'Le niveau de risque : un particulier, une SARL',
      intro: 'Les mêmes familles de facteurs, lues selon le client. Chaque constat est expliqué, et le niveau obtenu décide de la vigilance à appliquer, selon la politique de la banque.',
      kyc: { file: 'Client P-2041', who: 'Client particulier', rows: [
        ['Type de client', 'GeniRisk', 'Particulier salarié, ouverture en agence.', 'Faible', 'ok'],
        ['Géographie', 'GeniRisk', 'Résidence en Algérie, aucun lien avec un pays à haut risque.', 'Faible', 'ok'],
        ['Statut PPE et listes', 'GeniKYC', 'Aucune correspondance après examen.', 'Faible', 'ok'],
        ['Produits et canal', 'GeniRisk', 'Compte courant et carte, opérations en agence et en ligne.', 'Faible', 'ok'],
        ['Activité', 'GeniRisk', 'Opérations cohérentes avec les revenus déclarés.', 'Faible', 'ok']],
        decision: ['Risque faible : vigilance selon la politique de la banque, prochaine révision planifiée.', 'ok'] },
      kyb: { file: 'Client KYB-0312', who: 'SARL · client entreprise', rows: [
        ['Type de client', 'GeniRisk', 'SARL, activité d’import.', 'Modéré', 'warn'],
        ['Géographie', 'GeniRisk', 'Un fournisseur établi dans un pays classé à haut risque.', 'Élevé', 'high'],
        ['Structure de détention', 'GeniKYB', 'Une société intermédiaire, deux bénéficiaires effectifs.', 'Modéré', 'warn'],
        ['Statut PPE et listes', 'GeniKYB', 'Un bénéficiaire effectif est une PPE.', 'Élevé', 'high'],
        ['Produits et canal', 'GeniRisk', 'Transferts internationaux, banque en ligne.', 'Modéré', 'warn']],
        decision: ['Risque élevé : vigilance renforcée (EDD), validation par la direction, révision rapprochée.', 'high'] }
    }
  },
  en: {
    eyebrow: 'Processing, case by case',
    tabs: { kyc: 'KYC · Individual', kyb: 'KYB · Limited company' },
    cols: { kyc: ['Step', 'What is done', 'Result'], risk: ['Factor', 'Finding', 'Effect on risk'] },
    decision: 'Decision', fictive: 'Fictitious data',
    side: { pending: 'Pending', path: 'File processing', factorsPath: 'Factors analysed', summary: 'Summary', steps: 'Steps', factors: 'Factors', alerts: 'Points to review', high: 'High-risk factors', status: 'Status', level: 'Risk level' },
    status: { genikyc: { kyc: 'File approved', kyb: 'Enhanced due diligence' }, genirisk: { kyc: 'Low', kyb: 'High' } },
    docs: { specimen: 'Specimen', note: 'Compared with the official source', rcTitle: 'Trade register extract', rcFields: ['Register no.', 'Company name', 'Legal form', 'Manager'], rcForm: 'Limited company',
      idChecks: ['Document consistency', 'Validity · official source'], idLabels: ['Surname', 'Given name', 'Date of birth', ['Document no.', 'Doc. no.'], 'Expiry date'],
      collect: { kyc: [['identity', 'ID document'], ['pin', 'Proof of address'], ['finance', 'Proof of income']], kyb: [['document', 'Articles of association'], ['building', 'Register extract'], ['finance', 'NIF'], ['identity', 'Manager’s ID'], ['user', 'Shareholders']] } },
    genikyc: {
      title: 'Document checks and screening, file by file',
      intro: 'Each segment has its own file: an individual in KYC, a limited company in KYB. Documents are checked before screening, and the analyst decides with the reason recorded.',
      kyc: { file: 'KYC file 2041', who: 'Individual customer', rows: [
        ['Collection', 'GeniKYC', 'ID document, proof of address and of income, according to the segment checklist.', 'File complete', 'ok'],
        ['Document check', 'GeniFraud', 'Consistency of the ID document and validity checked with the official source.', 'Compliant', 'ok'],
        ['Screening', 'GeniKYC', 'Name and date of birth compared with national and international sanctions lists and PEPs, spelling variants included.', 'Partial match', 'warn'],
        ['Review', 'Analyst', 'Date of birth and nationality compared with the list entry; reason recorded.', 'False positive cleared', 'ok']],
        decision: ['File approved and sent to GeniRisk for the risk level.', 'ok'] },
      kyb: { file: 'KYB file 0312', who: 'Limited company · business customer', rows: [
        ['Collection', 'GeniKYB', 'Articles of association, trade register extract, NIF, manager’s ID document and list of shareholders.', 'File complete', 'ok'],
        ['Document check', 'GeniFraud', 'Register number, company name and manager compared with the official source; consistency across documents.', 'Compliant', 'ok'],
        ['Beneficial owners', 'GeniKYB', 'Direct and indirect ownership calculated; persons at 25 % or more identified.', '2 beneficial owners', 'ok'],
        ['Screening', 'GeniKYB', 'The company, the manager and each beneficial owner compared with sanctions lists and PEPs.', '1 PEP to review', 'warn'],
        ['Review', 'Compliance', 'Public function confirmed; enhanced due diligence proposed, with its reason.', 'PEP confirmed', 'high']],
        decision: ['Approval by compliance then by senior management; file sent to GeniRisk.', 'warn'] }
    },
    genirisk: {
      title: 'The risk level: an individual, a limited company',
      intro: 'The same families of factors, read according to the customer. Each finding is explained, and the resulting level sets the due diligence to apply, according to the bank’s policy.',
      kyc: { file: 'Customer P-2041', who: 'Individual customer', rows: [
        ['Customer type', 'GeniRisk', 'Salaried individual, account opened in a branch.', 'Low', 'ok'],
        ['Geography', 'GeniRisk', 'Resident in Algeria, no link with a high-risk country.', 'Low', 'ok'],
        ['PEP status and lists', 'GeniKYC', 'No match after review.', 'Low', 'ok'],
        ['Products and channel', 'GeniRisk', 'Current account and card, branch and online transactions.', 'Low', 'ok'],
        ['Activity', 'GeniRisk', 'Transactions consistent with declared income.', 'Low', 'ok']],
        decision: ['Low risk: due diligence according to the bank’s policy, next review scheduled.', 'ok'] },
      kyb: { file: 'Customer KYB-0312', who: 'Limited company · business customer', rows: [
        ['Customer type', 'GeniRisk', 'Limited company, import activity.', 'Moderate', 'warn'],
        ['Geography', 'GeniRisk', 'One supplier based in a country rated high risk.', 'High', 'high'],
        ['Ownership structure', 'GeniKYB', 'One intermediate company, two beneficial owners.', 'Moderate', 'warn'],
        ['PEP status and lists', 'GeniKYB', 'One beneficial owner is a PEP.', 'High', 'high'],
        ['Products and channel', 'GeniRisk', 'International transfers, online banking.', 'Moderate', 'warn']],
        decision: ['High risk: enhanced due diligence (EDD), senior management approval, closer review.', 'high'] }
    }
  },
  ar: {
    eyebrow: 'المعالجة، حالة بحالة',
    tabs: { kyc: 'KYC · شخص طبيعي', kyb: 'KYB · شركة ذات مسؤولية محدودة' },
    cols: { kyc: ['المرحلة', 'ما يتم', 'النتيجة'], risk: ['العامل', 'المعاينة', 'الأثر على المخاطر'] },
    decision: 'القرار', fictive: 'بيانات افتراضية',
    side: { pending: 'قيد الانتظار', path: 'مسار الملف', factorsPath: 'العوامل المحلَّلة', summary: 'الخلاصة', steps: 'المراحل', factors: 'العوامل', alerts: 'نقاط تستدعي الانتباه', high: 'عوامل مرتفعة المخاطر', status: 'الحالة', level: 'مستوى المخاطر' },
    status: { genikyc: { kyc: 'ملف معتمد', kyb: 'يقظة معزّزة' }, genirisk: { kyc: 'منخفض', kyb: 'مرتفع' } },
    docs: { specimen: 'نموذج', note: 'مقارنة بالمصدر الرسمي', rcTitle: 'مستخرج السجل التجاري', rcFields: ['رقم السجل', 'التسمية', 'الشكل القانوني', 'المسيّر'], rcForm: 'ش.ذ.م.م',
      idChecks: ['اتساق الوثيقة', 'الصلاحية · المصدر الرسمي'], idLabels: ['اللقب', 'الاسم', ['تاريخ الميلاد', 'الميلاد'], 'رقم الوثيقة', ['تاريخ الانتهاء', 'الانتهاء']],
      collect: { kyc: [['identity', 'وثيقة الهوية'], ['pin', 'إثبات الإقامة'], ['finance', 'إثبات الدخل']], kyb: [['document', 'القانون الأساسي'], ['building', 'مستخرج السجل'], ['finance', 'رقم التعريف الجبائي'], ['identity', 'هوية المسيّر'], ['user', 'الشركاء']] } },
    genikyc: {
      title: 'الفحص الوثائقي والتصفية، ملفًا بملف',
      intro: 'لكل شريحة ملفها: فرد في KYC وشركة ذات مسؤولية محدودة في KYB. تُفحص الوثائق قبل التصفية، ويقرّر المحلل مع تسجيل السبب.',
      kyc: { file: 'ملف KYC-2041', who: 'عميل شخص طبيعي', rows: [
        ['الجمع', 'GeniKYC', 'وثيقة الهوية وإثبات الإقامة والدخل، حسب قائمة وثائق الشريحة.', 'ملف كامل', 'ok'],
        ['الفحص الوثائقي', 'GeniFraud', 'اتساق وثيقة الهوية والتحقق من صلاحيتها لدى المصدر الرسمي.', 'مطابق', 'ok'],
        ['التصفية', 'GeniKYC', 'مقارنة الاسم واللقب وتاريخ الميلاد بقوائم العقوبات الوطنية والدولية وبالأشخاص المعرّضين سياسيًا، مع اختلافات الكتابة.', 'تطابق جزئي', 'warn'],
        ['الفحص', 'المحلل', 'مقارنة تاريخ الميلاد والجنسية ببطاقة القائمة؛ تسجيل السبب.', 'استبعاد إنذار خاطئ', 'ok']],
        decision: ['اعتماد الملف وإحالته إلى GeniRisk لتحديد مستوى المخاطر.', 'ok'] },
      kyb: { file: 'ملف KYB-0312', who: 'شركة ذات مسؤولية محدودة · عميل مؤسسة', rows: [
        ['الجمع', 'GeniKYB', 'القانون الأساسي، مستخرج السجل التجاري، رقم التعريف الجبائي، وثيقة هوية المسيّر وقائمة الشركاء.', 'ملف كامل', 'ok'],
        ['الفحص الوثائقي', 'GeniFraud', 'مقارنة رقم السجل والتسمية والمسيّر بالمصدر الرسمي؛ اتساق الوثائق فيما بينها.', 'مطابق', 'ok'],
        ['المستفيدون الفعليون', 'GeniKYB', 'حساب الملكية المباشرة وغير المباشرة؛ تحديد الأشخاص الذين يملكون 25 % أو أكثر.', 'مستفيدان فعليان', 'ok'],
        ['التصفية', 'GeniKYB', 'مقارنة الشركة والمسيّر وكل مستفيد فعلي بقوائم العقوبات وبالأشخاص المعرّضين سياسيًا.', 'شخص معرّض سياسيًا للفحص', 'warn'],
        ['الفحص', 'الامتثال', 'تأكيد الوظيفة العمومية؛ اقتراح يقظة معزّزة مع تعليلها.', 'تأكيد صفة الشخص المعرّض سياسيًا', 'high']],
        decision: ['اعتماد من الامتثال ثم من الإدارة؛ إحالة الملف إلى GeniRisk.', 'warn'] }
    },
    genirisk: {
      title: 'مستوى المخاطر: فرد وشركة ذات مسؤولية محدودة',
      intro: 'عائلات العوامل نفسها، تُقرأ حسب العميل. تُشرح كل معاينة، ويحدّد المستوى الناتج اليقظة الواجب تطبيقها، حسب سياسة البنك.',
      kyc: { file: 'العميل P-2041', who: 'عميل شخص طبيعي', rows: [
        ['نوع العميل', 'GeniRisk', 'فرد أجير، فتح الحساب في الوكالة.', 'منخفض', 'ok'],
        ['الجغرافيا', 'GeniRisk', 'مقيم في الجزائر، دون صلة ببلد عالي المخاطر.', 'منخفض', 'ok'],
        ['صفة الشخص المعرّض سياسيًا والقوائم', 'GeniKYC', 'لا تطابق بعد الفحص.', 'منخفض', 'ok'],
        ['المنتجات والقناة', 'GeniRisk', 'حساب جارٍ وبطاقة، عمليات في الوكالة وعبر الإنترنت.', 'منخفض', 'ok'],
        ['النشاط', 'GeniRisk', 'عمليات متسقة مع الدخل المصرَّح به.', 'منخفض', 'ok']],
        decision: ['مخاطر منخفضة: يقظة حسب سياسة البنك، وجدولة المراجعة التالية.', 'ok'] },
      kyb: { file: 'العميل KYB-0312', who: 'شركة ذات مسؤولية محدودة · عميل مؤسسة', rows: [
        ['نوع العميل', 'GeniRisk', 'شركة ذات مسؤولية محدودة، نشاط استيراد.', 'متوسط', 'warn'],
        ['الجغرافيا', 'GeniRisk', 'مورّد مقيم في بلد مصنّف عالي المخاطر.', 'مرتفع', 'high'],
        ['هيكل الملكية', 'GeniKYB', 'شركة وسيطة ومستفيدان فعليان.', 'متوسط', 'warn'],
        ['صفة الشخص المعرّض سياسيًا والقوائم', 'GeniKYB', 'أحد المستفيدين الفعليين شخص معرّض سياسيًا.', 'مرتفع', 'high'],
        ['المنتجات والقناة', 'GeniRisk', 'تحويلات دولية، خدمات بنكية عبر الإنترنت.', 'متوسط', 'warn']],
        decision: ['مخاطر مرتفعة: يقظة معزّزة (EDD)، مصادقة الإدارة، ومراجعة أقرب.', 'high'] }
    }
  }
};

// Fiches qui ont un tableau de traitement, et leurs onglets (ancres #traitement-kyc, #traitement-kyb).
// GeniKYC : traitement KYC des particuliers uniquement (pas de KYB dans le KYC) ; le cas SARL reste dans
// les données ci-dessus, non affiché. GeniRisk : niveau de risque d’un particulier et d’une SARL.
export const processTabs = { genikyc: ['kyc', 'kyb'], genirisk: ['kyc', 'kyb'] };
// GeniKYC : un dossier par segment, sans onglets mélangés ; l’adresse (#traitement-kyc ou #traitement-kyb)
// choisit le dossier affiché : le particulier (KYC) par défaut, la SARL (KYB) depuis le segment Sociétés.
export const singleView = { genikyc: true };
