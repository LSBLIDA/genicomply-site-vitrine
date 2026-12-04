// Textes du tableau de bord de l’accueil et des schémas (cycle de vie, architecture,
// séparation des rôles, hiérarchie des textes). Données fictives ; le rendu est dans
// scripts/diagrams.mjs. Les noms de familles et de modules viennent de site.json et des
// fichiers de langue.
export default {
  fr: {
    dashboard: {
      human: ['Analyste conformité', 'KYC-1042 : 2 pièces à revoir avant validation'], kpis: [['Dossier KYB-0288', '5 / 6 pièces'], ['Décisions', 'motivées et tracées']], caption: 'Illustration conceptuelle · Données fictives', bar: 'CONFORMITÉ',
      title: 'Tableau de bord conformité', subtitle: 'Vue consolidée de la gamme GENI',
      families: [
        ['onboarding', '124', 'dossiers en cours', '9 pièces à vérifier'],
        ['screening', '6', 'correspondances à qualifier', '2 PPE · 4 homonymies'],
        ['monitoring', '38', 'révisions à échéance ce mois', '5 en retard']
      ],
      risk: 'Répartition des risques', legend: ['Faible', 'Modéré', 'Élevé'],
      audit: 'Journal d’audit',
      entries: [
        ['09:42', 'Analyste conformité', 'Correspondance écartée : homonyme, motif enregistré', 'human'],
        ['09:31', 'GeniScreen', '2 correspondances potentielles à qualifier', 'auto'],
        ['09:15', 'Chargé de clientèle', 'Dossier KYB-0288 transmis pour validation', 'human']
      ],
      kinds: { human: 'Humain', auto: 'Automatique' }
    },
    lifecycle: {
      label: 'Schéma : parcours d’un dossier client dans la gamme GENI',
      intro: 'Quatre temps, un seul dossier : chaque module enrichit le même dossier client, et chaque décision reste prise par une personne habilitée.',
      stages: {
        onboarding: ['Collecte des pièces, extraction des données et contrôle documentaire', 'Dossier complet et vérifié'],
        screening: ['Filtrage sur les listes de sanctions et de PPE, puis notation du risque', 'Niveau de risque motivé'],
        decision: ['Validation par une personne habilitée, distincte de celle qui a préparé le dossier', 'Décision motivée et tracée'],
        monitoring: ['Révisions selon le niveau de risque et surveillance de la relation', 'Dossier tenu à jour']
      },
      decision: ['Validation', 'Décision humaine'],
      output: 'Résultat',
      loop: 'Révision périodique ou événement déclencheur : le dossier repasse par le filtrage et la notation du risque.',
      base: 'Socle commun', baseItems: ['Dossier client unique', 'Journal d’audit', 'Habilitations par rôle', 'Intégration par API'],
      detailTitle: 'Le détail, étape par étape',
      caption: 'Les modules marqués « À venir » font partie de la feuille de route.'
    },
    architecture: {
      label: 'Schéma : architecture cible de la gamme GENI',
      title: 'Vue d’ensemble de l’architecture',
      channels: ['Canaux de l’établissement', ['Agences', 'Banque en ligne et mobile', 'Back-office conformité']],
      api: 'API sécurisées',
      platform: 'Plateforme GENI · hébergée en Algérie',
      services: ['Services communs', ['Moteur de règles paramétrable', 'Circuit de validation', 'Journal d’audit', 'Habilitations par rôle']],
      external: ['Sources externes', ['Listes de sanctions : ONU, liste nationale, OFAC, UE, Royaume-Uni', 'Listes de PPE retenues par l’établissement', 'Seules les listes sont récupérées : le filtrage se fait en Algérie']],
      connectors: 'Connecteurs définis avec l’établissement',
      systems: ['Système d’information de l’établissement', ['Système bancaire central', 'Référentiel clients', 'Gestion électronique des documents']],
      caption: 'Architecture cible, à adapter au système d’information de chaque établissement.'
    },
    roles: {
      label: 'Schéma : séparation des rôles selon le modèle des trois lignes',
      title: 'Qui fait quoi dans un dossier',
      governance: ['Organe de surveillance', 'Conseil d’administration et comité d’audit : fixent le cadre et reçoivent les rapports.'],
      lines: [
        ['1re ligne', 'Opérations', 'Chargé de clientèle, back-office', 'Prépare le dossier et collecte les pièces.', 'Saisie guidée, pièces, contrôles automatiques'],
        ['2e ligne', 'Conformité et risques', 'Responsable conformité, analyste LCB-FT', 'Qualifie les alertes et valide les dossiers à risque élevé.', 'File de revue, motif obligatoire, double validation'],
        ['3e ligne', 'Audit interne', 'Auditeur interne', 'Évalue de façon indépendante, a posteriori.', 'Consultation du journal d’audit et de l’historique complet']
      ],
      inGeni: 'Dans GENI',
      rules: ['Personne ne valide seul ce qu’il a préparé', 'L’IA propose, l’analyste décide', 'Chaque action est journalisée'],
      caption: 'Inspiré du modèle des trois lignes de l’IIA (2020) et du règlement n° 11-08 · rôles à adapter à l’organisation de chaque établissement.'
    },
    hierarchy: {
      label: 'Schéma : articulation des textes internationaux, algériens et internes',
      title: 'Comment ces textes s’articulent',
      intl: ['Référentiel international', [
        ['GAFI', '40 recommandations et notes interprétatives'],
        ['Conseil de sécurité de l’ONU', 'Sanctions financières ciblées'],
        ['Comité de Bâle, COSO, IIA', 'Gouvernance et contrôle interne'],
        ['OFAC, UE, Royaume-Uni', 'Listes appliquées par les correspondants']
      ]],
      bridge: 'Repris ou pris en compte dans le droit algérien',
      levels: [
        ['Lois', 'Loi n° 05-01 modifiée (LCB-FT) · Loi n° 23-09 (monétaire et bancaire) · Loi n° 18-07 modifiée par la loi n° 25-11 (données personnelles)'],
        ['Textes d’application', '', [
          ['Décrets exécutifs', '23-429 (bénéficiaires effectifs) · 23-430 (supervision) · 24-242 (contrôle interne) · 25-101 à 25-103 (sanctions financières ciblées)'],
          ['Règlements de la Banque d’Algérie', '24-03 (LBC/FT/FP) · 11-08 (contrôle interne) · 14-01 à 14-03 (prudentiel)'],
          ['Textes de la Commission de supervision des assurances', 'Règlement n° 01-2024 · instruction n° 1 · lignes directrices 2025 (assurances)']
        ]],
        ['Instructions et lignes directrices', 'Instructions 03-2024 (vigilance) et 04-2026 (procédure KYC) · Lignes directrices 2024–2025 · Instructions de la CTRF'],
        ['Procédures de l’établissement', 'Politique KYC, classification des risques, programme de contrôle interne']
      ],
      geni: ['Paramétrage GENI', 'Seuils, listes filtrées, grilles de risque et échéances de révision reprennent les procédures de l’établissement.'],
      caption: 'Schéma simplifié · ne constitue pas un avis juridique.'
    }
  },
  en: {
    dashboard: {
      human: ['Compliance analyst', 'KYC-1042: 2 documents to review before approval'], kpis: [['File KYB-0288', '5 / 6 documents'], ['Decisions', 'reasoned and logged']], caption: 'Concept illustration · Fictional data', bar: 'COMPLIANCE',
      title: 'Compliance dashboard', subtitle: 'Consolidated view of the GENI range',
      families: [
        ['onboarding', '124', 'files in progress', '9 documents to check'],
        ['screening', '6', 'matches to review', '2 PEPs · 4 namesakes'],
        ['monitoring', '38', 'reviews due this month', '5 overdue']
      ],
      risk: 'Risk distribution', legend: ['Low', 'Moderate', 'High'],
      audit: 'Audit trail',
      entries: [
        ['09:42', 'Compliance analyst', 'Match dismissed: namesake, reason recorded', 'human'],
        ['09:31', 'GeniScreen', '2 potential matches to review', 'auto'],
        ['09:15', 'Relationship manager', 'KYB file 0288 sent for approval', 'human']
      ],
      kinds: { human: 'Human', auto: 'Automated' }
    },
    lifecycle: {
      label: 'Diagram: how a customer file moves through the GENI range',
      intro: 'Four stages, one record: each module adds to the same customer file, and every decision is taken by an authorised person.',
      stages: {
        onboarding: ['Document collection, data extraction and document checks', 'Complete, verified file'],
        screening: ['Sanctions and PEP screening, then risk scoring', 'Risk level with reasons'],
        decision: ['Approval by an authorised person other than the one who prepared the file', 'Documented, traceable decision'],
        monitoring: ['Risk-based reviews and relationship monitoring', 'File kept up to date']
      },
      decision: ['Approval', 'Human decision'],
      output: 'Output',
      loop: 'Periodic review or trigger event: the file goes back through screening and risk scoring.',
      base: 'Shared foundation', baseItems: ['Single customer file', 'Audit trail', 'Role-based access', 'API integration'],
      detailTitle: 'Step by step',
      caption: 'Modules marked “Upcoming” are on the roadmap.'
    },
    architecture: {
      label: 'Diagram: target architecture of the GENI range',
      title: 'Architecture overview',
      channels: ['Institution channels', ['Branches', 'Online and mobile banking', 'Compliance back office']],
      api: 'Secure APIs',
      platform: 'GENI platform · hosted in Algeria',
      services: ['Shared services', ['Configurable rules engine', 'Approval workflow', 'Audit trail', 'Role-based access']],
      external: ['External sources', ['Sanctions lists: UN, national list, OFAC, EU, UK', 'PEP lists chosen by the institution', 'Only the lists are retrieved: screening runs in Algeria']],
      connectors: 'Connectors agreed with the institution',
      systems: ['Institution information system', ['Core banking system', 'Customer master data', 'Document management']],
      caption: 'Target architecture, to be adapted to each institution’s information system.'
    },
    roles: {
      label: 'Diagram: separation of roles under the three lines model',
      title: 'Who does what on a file',
      governance: ['Governing body', 'Board of directors and audit committee: set the framework and receive reports.'],
      lines: [
        ['First line', 'Operations', 'Relationship manager, back office', 'Prepares the file and collects documents.', 'Guided data entry, documents, automated checks'],
        ['Second line', 'Compliance and risk', 'Head of compliance, AML/CFT analyst', 'Reviews alerts and approves high-risk files.', 'Review queue, mandatory reason, dual approval'],
        ['Third line', 'Internal audit', 'Internal auditor', 'Provides independent assurance after the fact.', 'Access to the audit trail and full history']
      ],
      inGeni: 'In GENI',
      rules: ['No one approves what they prepared', 'AI suggests, the analyst decides', 'Every action is logged'],
      caption: 'Based on the IIA Three Lines Model (2020) and Regulation No. 11-08 · roles to be adapted to each institution’s organisation.'
    },
    hierarchy: {
      label: 'Diagram: how international, Algerian and internal texts fit together',
      title: 'How these texts fit together',
      intl: ['International framework', [
        ['FATF', '40 Recommendations and interpretive notes'],
        ['UN Security Council', 'Targeted financial sanctions'],
        ['Basel Committee, COSO, IIA', 'Governance and internal control'],
        ['OFAC, EU, UK', 'Lists applied by correspondent banks']
      ]],
      bridge: 'Reflected or transposed in Algerian law',
      levels: [
        ['Laws', 'Law No. 05-01 as amended (AML/CFT) · Law No. 23-09 (monetary and banking) · Law No. 18-07 as amended by Law No. 25-11 (personal data)'],
        ['Implementing texts', '', [
          ['Executive decrees', '23-429 (beneficial owners) · 23-430 (supervision) · 24-242 (internal control) · 25-101 to 25-103 (targeted financial sanctions)'],
          ['Bank of Algeria regulations', '24-03 (AML/CFT/CPF) · 11-08 (internal control) · 14-01 to 14-03 (prudential)'],
          ['Insurance Supervision Commission texts', 'Regulation No. 01-2024 · Instruction No. 1 · 2025 guidelines (insurance)']
        ]],
        ['Instructions and guidelines', 'Instructions 03-2024 (due diligence) and 04-2026 (KYC procedure) · 2024–2025 guidelines · CTRF instructions'],
        ['Institution procedures', 'KYC policy, risk classification, internal control programme']
      ],
      geni: ['GENI configuration', 'Thresholds, screened lists, risk grids and review dates follow the institution’s procedures.'],
      caption: 'Simplified diagram · not legal advice.'
    }
  },
  ar: {
    dashboard: {
      human: ['محلل الامتثال', 'KYC-1042: وثيقتان للمراجعة قبل المصادقة'], kpis: [['الملف KYB-0288', '5 / 6 وثائق'], ['القرارات', 'معلَّلة وموثَّقة']], caption: 'تصوّر توضيحي · بيانات افتراضية', bar: 'الامتثال',
      title: 'لوحة متابعة الامتثال', subtitle: 'نظرة موحّدة على مجموعة GENI',
      families: [
        ['onboarding', '124', 'ملفًا قيد المعالجة', '9 مستندات للتحقق'],
        ['screening', '6', 'حالات تطابق للدراسة', '2 معرّضان سياسيًا · 4 تشابه أسماء'],
        ['monitoring', '38', 'مراجعة مستحقة هذا الشهر', '5 متأخرة']
      ],
      risk: 'توزيع المخاطر', legend: ['منخفض', 'متوسط', 'مرتفع'],
      audit: 'سجل التدقيق',
      entries: [
        ['09:42', 'محلل الامتثال', 'استبعاد تطابق: تشابه أسماء، مع تسجيل السبب', 'human'],
        ['09:31', 'GeniScreen', 'حالتا تطابق محتملتان للدراسة', 'auto'],
        ['09:15', 'المكلّف بالعلاقة مع العملاء', 'إحالة ملف المؤسسة 0288 إلى الاعتماد', 'human']
      ],
      kinds: { human: 'بشري', auto: 'آلي' }
    },
    lifecycle: {
      label: 'مخطط: مسار ملف العميل في مجموعة GENI',
      intro: 'أربع مراحل وملف واحد: تُثري كل وحدة ملف العميل نفسه، ويبقى كل قرار بيد شخص مؤهَّل.',
      stages: {
        onboarding: ['جمع المستندات واستخراج البيانات والتحقق من الوثائق', 'ملف مكتمل ومُتحقَّق منه'],
        screening: ['الفحص على قوائم العقوبات والأشخاص المعرّضين سياسيًا، ثم تقييم المخاطر', 'مستوى مخاطر معلَّل'],
        decision: ['اعتماد من شخص مؤهَّل غير الذي أعدّ الملف', 'قرار معلَّل وقابل للتتبّع'],
        monitoring: ['مراجعات حسب مستوى المخاطر ومراقبة العلاقة', 'ملف محدَّث باستمرار']
      },
      decision: ['الاعتماد', 'قرار بشري'],
      output: 'النتيجة',
      loop: 'مراجعة دورية أو حدث طارئ: يعود الملف إلى مرحلتي الفحص وتقييم المخاطر.',
      base: 'أساس مشترك', baseItems: ['ملف عميل موحّد', 'سجل التدقيق', 'صلاحيات حسب الدور', 'التكامل عبر API'],
      detailTitle: 'التفاصيل خطوة بخطوة',
      caption: 'الوحدات المشار إليها بعبارة «قريبًا» مدرجة في خارطة الطريق.'
    },
    architecture: {
      label: 'مخطط: البنية المستهدفة لمجموعة GENI',
      title: 'نظرة عامة على البنية',
      channels: ['قنوات المؤسسة', ['الوكالات', 'الخدمات المصرفية عبر الإنترنت والهاتف', 'المكتب الخلفي للامتثال']],
      api: 'واجهات برمجية (API) مؤمَّنة',
      platform: 'منصة GENI · مستضافة في الجزائر',
      services: ['خدمات مشتركة', ['محرك قواعد قابل للضبط', 'مسار الاعتماد', 'سجل التدقيق', 'صلاحيات حسب الدور']],
      external: ['مصادر خارجية', ['قوائم العقوبات: الأمم المتحدة، القائمة الوطنية، OFAC، الاتحاد الأوروبي، المملكة المتحدة', 'قوائم الأشخاص المعرّضين سياسيًا التي تعتمدها المؤسسة', 'تُسترجع القوائم فقط ويتم الفحص في الجزائر']],
      connectors: 'موصلات تُحدَّد مع المؤسسة',
      systems: ['نظام معلومات المؤسسة', ['النظام المصرفي المركزي', 'المرجع الموحّد للعملاء', 'الإدارة الإلكترونية للوثائق']],
      caption: 'بنية مستهدفة تُكيَّف مع نظام معلومات كل مؤسسة.'
    },
    roles: {
      label: 'مخطط: الفصل بين الأدوار وفق نموذج الخطوط الثلاثة',
      title: 'من يفعل ماذا في الملف',
      governance: ['هيئة الإشراف', 'مجلس الإدارة ولجنة التدقيق: يحدّدان الإطار ويتلقّيان التقارير.'],
      lines: [
        ['الخط الأول', 'العمليات', 'المكلّف بالعلاقة مع العملاء، المكتب الخلفي', 'يُعدّ الملف ويجمع المستندات.', 'إدخال موجَّه، المستندات، تحقق آلي'],
        ['الخط الثاني', 'الامتثال والمخاطر', 'مسؤول الامتثال، محلل مكافحة غسل الأموال وتمويل الإرهاب', 'يدرس التنبيهات ويعتمد الملفات عالية المخاطر.', 'قائمة مراجعة، تعليل إلزامي، اعتماد مزدوج'],
        ['الخط الثالث', 'التدقيق الداخلي', 'المدقق الداخلي', 'يقدّم تقييمًا مستقلًا بأثر لاحق.', 'الاطلاع على سجل التدقيق والتاريخ الكامل']
      ],
      inGeni: 'في GENI',
      rules: ['لا يعتمد أحد بمفرده ما أعدّه', 'الذكاء الاصطناعي يقترح والمحلل يقرّر', 'كل عملية مسجَّلة'],
      caption: 'مستوحى من نموذج الخطوط الثلاثة لمعهد المدققين الداخليين (2020) ومن النظام رقم 11-08 · تُكيَّف الأدوار مع تنظيم كل مؤسسة.'
    },
    hierarchy: {
      label: 'مخطط: ترابط النصوص الدولية والجزائرية والداخلية',
      title: 'كيف تترابط هذه النصوص',
      intl: ['المرجعية الدولية', [
        ['مجموعة العمل المالي', 'التوصيات الأربعون ومذكراتها التفسيرية'],
        ['مجلس الأمن للأمم المتحدة', 'العقوبات المالية المستهدفة'],
        ['لجنة بازل، COSO، معهد المدققين الداخليين', 'الحوكمة والرقابة الداخلية'],
        ['OFAC، الاتحاد الأوروبي، المملكة المتحدة', 'قوائم تطبّقها البنوك المراسلة']
      ]],
      bridge: 'تُراعى أو تُدرج في التشريع الجزائري',
      levels: [
        ['القوانين', 'القانون رقم 05-01 المعدّل (مكافحة غسل الأموال وتمويل الإرهاب) · القانون رقم 23-09 (النقدي والمصرفي) · القانون رقم 18-07 المعدّل بالقانون رقم 25-11 (المعطيات الشخصية)'],
        ['النصوص التطبيقية', '', [
          ['المراسيم التنفيذية', '23-429 (المستفيدون الحقيقيون) · 23-430 (الرقابة) · 24-242 (الرقابة الداخلية) · من 25-101 إلى 25-103 (العقوبات المالية المستهدفة)'],
          ['أنظمة بنك الجزائر', '24-03 (مكافحة غسل الأموال وتمويل الإرهاب وانتشار التسلح) · 11-08 (الرقابة الداخلية) · من 14-01 إلى 14-03 (القواعد الاحترازية)'],
          ['نصوص لجنة الإشراف على التأمينات', 'النظام رقم 01-2024 · التعليمة رقم 1 · الخطوط التوجيهية 2025 (التأمينات)']
        ]],
        ['التعليمات والخطوط التوجيهية', 'التعليمتان 03-2024 (واجب اليقظة) و04-2026 (إجراء معرفة العميل) · خطوط توجيهية 2024–2025 · تعليمات خلية معالجة الاستعلام المالي'],
        ['إجراءات المؤسسة', 'سياسة معرفة العميل، تصنيف المخاطر، برنامج الرقابة الداخلية']
      ],
      geni: ['ضبط GENI', 'تستند العتبات والقوائم المفحوصة وشبكات تقييم المخاطر ومواعيد المراجعة إلى إجراءات المؤسسة.'],
      caption: 'مخطط مبسّط لا يُعدّ استشارة قانونية.'
    }
  }
};
