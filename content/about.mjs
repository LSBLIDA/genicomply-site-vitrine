// Page « À propos » enrichie et page « Ressources » (parcours, fiches pratiques).
// Les fiches sont des contenus originaux, fondés sur les textes algériens et le GAFI.
// Veille réglementaire : textes algériens récents, tirés de references.mjs (date, thème).
// Textes dont seule une présentation secondaire est en ligne : lien libellé « Source ».
export const watchSecondary = ['cna-guide-2026', 'csa-instr-01-2024', 'strat-ia-2026', 'dp-26-07', 'strat-cyber-2025', 'dp-26-359'];
// [référence, date (AAAA, AAAA-MM ou AAAA-MM-JJ), thème, portée : dz (Algérie), gafi, ue]
export const watch = [
  ['gafi-r16-2030', '2030', 'aml', 'gafi'], ['ue-ai-2027', '2027-12-02', 'ai', 'ue'], ['ue-amlr-2027', '2027-07-10', 'aml', 'ue'],
  ['dp-26-359', '2026-11-10', 'cyber', 'dz'], ['ue-ai-omnibus-2026', '2026-07-27', 'ai', 'ue'],
  ['gafi-juin-2026', '2026-06-19', 'aml', 'gafi'], ['gafi-fur-2026', '2026-05-31', 'aml', 'gafi'], ['strat-ia-2026', '2026-05-25', 'ai', 'dz'],
  ['instr-04-2026', '2026-04-30', 'kyc', 'dz'], ['strat-cyber-2025', '2026-03-03', 'cyber', 'dz'], ['gafi-fev-2026', '2026-02-13', 'aml', 'gafi'], ['dp-26-07', '2026-01-07', 'cyber', 'dz'], ['cna-guide-2026', '2026-01', 'insurance', 'dz'],
  ['ld-06-2025', '2025-11-12', 'aml', 'dz'], ['ld-04-2025', '2025-10-26', 'aml', 'dz'], ['ld-05-2025', '2025-10-26', 'aml', 'dz'],
  ['loi-25-11', '2025-07-24', 'privacy', 'dz'], ['ld-03-2025', '2025-07-08', 'aml', 'dz'], ['gafi-r16-2025', '2025-06-18', 'aml', 'gafi'],
  ['ue-liste-pays-2025', '2025-06-10', 'aml', 'ue'], ['csa-ld-2025', '2025-06-01', 'insurance', 'dz'],
  ['ld-02-2025', '2025-05-26', 'kyc', 'dz'], ['ld-01-2025', '2025-04-06', 'aml', 'dz'], ['dec-25-sanctions', '2025-03-12', 'aml', 'dz'],
  ['instr-01-25', '2025-03-02', 'banking', 'dz'], ['gafi-r1-2025', '2025-02-25', 'aml', 'gafi'],
  ['ld-02-2024', '2024-11-28', 'kyc', 'dz'], ['instr-03-2024', '2024-11-24', 'kyc', 'dz'],
  ['csa-instr-01-2024', '2024-11-21', 'insurance', 'dz'], ['csa-reg-01-2024', '2024-11-06', 'insurance', 'dz'],
  ['gafi-liste-grise-2024', '2024-10-25', 'aml', 'gafi'], ['ue-ai-act-2024', '2024-08-01', 'ai', 'ue'], ['reg-24-03', '2024-07-24', 'aml', 'dz'], ['dec-24-242', '2024-07-23', 'aml', 'dz'],
  ['ue-amlr-2024', '2024-05-31', 'aml', 'ue'],
  ['be-registre', '2023-11-29', 'kyc', 'dz'], ['dec-23-430', '2023-11-29', 'regulation', 'dz'], ['dec-23-431', '2023-11-29', 'aml', 'dz'],
  ['loi-23-09', '2023-06-21', 'banking', 'dz'], ['gafi-rem-2023', '2023-05', 'aml', 'gafi'], ['loi-23-01', '2023-02-07', 'aml', 'dz']
];

export const fiches = [
  { id: 'ppe', symbol: 'identity', refs: ['ld-04-2025', 'gafi-recos'], modules: ['geniscreen', 'genirisk'] },
  { id: 'gel', symbol: 'shield', refs: ['dec-25-sanctions', 'ld-01-2025', 'onu-liste'], modules: ['geniscreen'] },
  { id: 'kyc', symbol: 'search', refs: ['instr-04-2026', 'ld-02-2025', 'reg-24-03'], modules: ['genikyc', 'genirisk', 'genirevision'] },
  { id: 'be', symbol: 'layers', refs: ['be-registre', 'gafi-bo'], modules: ['genikyc'] },
  { id: 'lignes', symbol: 'bank', refs: ['reg-11-08', 'iia-3-lignes'], modules: ['genikyc', 'genirevision'] }
];

export default {
  fr: {
    sovereignty: {
      eyebrow: 'Protection des données', title: 'La loi n° 18-07 au cœur de GENI. Vos données hébergées en Algérie.',
      intro: 'La loi n° 18-07 relative à la protection des données personnelles, modifiée et complétée par la loi n° 25-11 du 24 juillet 2025, encadre chaque traitement : finalité, sécurité, durées de conservation, délégué à la protection des données, registres et transferts vers l’étranger.',
      points: [
        ['pin', 'Hébergé en Algérie', 'Hébergement par GENI en Algérie ou installation chez vous : les données des clients restent en Algérie.'],
        ['globe', 'Seules les listes viennent de l’étranger', 'Les listes internationales de sanctions (ONU, OFAC, UE, Royaume-Uni) sont récupérées ; le filtrage des clients se fait en Algérie.'],
        ['document', 'Des données utiles, pas plus', 'Seules les informations nécessaires aux obligations de vigilance sont collectées et traitées.'],
        ['lock', 'Des accès limités et tracés', 'Habilitations par rôle et journalisation de chaque consultation et de chaque modification.'],
        ['calendar', 'Des durées de conservation maîtrisées', 'Des durées paramétrables, alignées sur vos obligations légales et vos procédures.'],
        ['shield', 'Des obligations envers l’ANPDP mieux tenues', 'Traçabilité et documentation des traitements appuient vos registres et vos contrôles.']
      ],
      cta: 'Sécurité et données', refs: 'Textes', footer: 'Données en Algérie · conçu dans le respect de la loi n° 18-07 modifiée par la loi n° 25-11'
    },
    about: {
      mission: ['Notre mission', 'Aider les établissements algériens à démontrer la maîtrise de leurs risques de blanchiment et de financement du terrorisme, avec des outils pensés pour leurs textes, leurs documents et leurs langues.'],
      principlesTitle: 'Nos principes',
      principles: [
        ['pin', 'Conçu pour le cadre algérien', 'Procédure KYC de la Banque d’Algérie, liste nationale, documents en arabe et en français : le cadre local est le point de départ, pas une adaptation.'],
        ['user', 'L’IA assiste, l’humain décide', 'Les moteurs proposent, contrôlent et expliquent. Chaque décision reste prise par une personne habilitée.'],
        ['document', 'Tout est tracé', 'Chaque pièce, contrôle et décision garde son auteur, sa date et son motif, prêts pour le contrôle interne et l’inspection.'],
        ['layers', 'Pensé pour cinq secteurs', 'Banques, établissements financiers, FinTech, assurances et services financiers postaux : un même socle, adapté aux obligations de chacun.']
      ],
      frameworkTitle: 'Notre cadre de référence',
      frameworkIntro: 'Cinq blocs de textes guident la conception de la gamme.',
      framework: [
        ['bank', 'Droit bancaire et prudentiel national', 'Loi n° 23-09, règlement n° 11-08 sur le contrôle interne, règlements prudentiels.'],
        ['shield', 'Dispositif national LCB-FT', 'Loi n° 05-01 modifiée, règlement n° 24-03, décrets d’application, instructions et lignes directrices, et textes de la Commission de supervision des assurances.'],
        ['layers', 'Standards de contrôle interne', 'COSO 2013, modèle des trois lignes de l’IIA, principes du Comité de Bâle.'],
        ['globe', 'Normes internationales', 'Recommandations du GAFI et principes de l’OCDE.'],
        ['lock', 'Données, cybersécurité et IA', 'Loi n° 18-07 modifiée par la loi n° 25-11, décret présidentiel n° 26-07 sur la cybersécurité, règlement européen sur l’intelligence artificielle.']
      ],
      frameworkCta: 'Voir le contexte réglementaire',
      rangeTitle: 'La gamme aujourd’hui',
      rangeIntro: 'Où en est chaque module, sans enjoliver.'
    },
    resources: {
      startTitle: ['Pour commencer', 'Explorez GENI à votre rythme', 'Trois parcours pour comprendre la gamme, et le cadre réglementaire à jour.'],
      start: [['diagnostic', 'chart', 'Faire le point en 10 questions'], ['tour', 'search', 'Suivre un dossier en 7 étapes'], ['answers', 'document', 'Trouver une réponse précise'], ['regulation', 'bank', 'Lire les textes en vigueur']],
      fichesTitle: ['Fiches pratiques', 'L’essentiel en une page', 'Des repères concrets sur les obligations de vigilance, adossés aux textes algériens et au GAFI.'],
      labels: { steps: 'Ce qu’il faut faire', pitfalls: 'Erreurs fréquentes', refs: 'Textes', modules: 'Modules GENI', note: 'Fiches de sensibilisation : elles ne remplacent ni les textes ni un avis juridique.' },
      fiches: {
        ppe: ['Vigilance', 'Personnes politiquement exposées', 'Une PPE n’est pas suspecte en soi : sa fonction l’expose davantage aux risques de corruption, ce qui justifie une vigilance renforcée.',
          ['Identifier les PPE nationales, étrangères et des organisations internationales', 'Étendre la vérification aux membres de la famille et aux proches associés', 'Faire approuver la relation par la direction et établir l’origine des fonds', 'Surveiller la relation de façon renforcée, dans la durée'],
          ['Oublier les proches et la famille', 'Ne jamais revoir le statut après l’entrée en relation']],
        gel: ['Filtrage', 'Gel des avoirs et listes de sanctions', 'Les listes de l’ONU et la liste nationale fondent l’obligation de gel en Algérie ; OFAC, UE et Royaume-Uni répondent aux exigences des correspondants.',
          ['Filtrer chaque client, ses représentants et ses bénéficiaires effectifs', 'Refiltrer tout le portefeuille à chaque mise à jour des listes', 'Geler sans délai en cas de correspondance confirmée', 'Motiver et conserver chaque correspondance écartée'],
          ['Ne filtrer qu’à l’entrée en relation', 'Écarter un homonyme sans comparer date de naissance et nationalité']],
        kyc: ['Connaissance client', 'KYC et devoir de vigilance : quelle différence ?', 'Le KYC identifie et vérifie le client. Le devoir de vigilance va plus loin : comprendre la relation et adapter les mesures au risque, du début à la fin.',
          ['Identifier et vérifier le client à partir de documents fiables', 'Comprendre l’objet et la nature de la relation', 'Classer le client et adapter la vigilance : simplifiée, normale ou renforcée', 'Tenir le dossier à jour et réviser selon le risque'],
          ['Considérer le dossier comme terminé à l’ouverture du compte', 'Appliquer la même vigilance à tous les clients']],
        be: ['Transparence', 'Bénéficiaires effectifs', 'Derrière une société, il faut identifier les personnes physiques qui la possèdent ou la contrôlent réellement.',
          ['Remonter la chaîne de détention, y compris à travers d’autres sociétés', 'Retenir le seuil de 25 % du capital ou des droits de vote comme repère', 'Rechercher aussi le contrôle par d’autres moyens', 'À défaut, identifier le dirigeant principal'],
          ['S’arrêter au premier niveau de détention', 'Ne pas mettre à jour après un changement d’actionnaire']],
        lignes: ['Gouvernance', 'Les trois lignes, version algérienne', 'Le règlement n° 11-08 organise le contrôle interne des banques : opérations, contrôle permanent et conformité, audit interne.',
          ['1re ligne : les opérations appliquent les procédures et préparent les dossiers', '2e ligne : conformité et risques qualifient, valident et suivent', '3e ligne : l’audit interne évalue de façon indépendante', 'L’organe de surveillance fixe le cadre et reçoit les rapports'],
          ['Laisser valider un dossier par la personne qui l’a préparé', 'Confier à l’audit des tâches de contrôle quotidien']]
      },
      watch: { intro: ['Veille réglementaire', 'Ce qui a changé depuis 2023', 'Les textes algériens et internationaux qui font évoluer vos obligations, des échéances à venir aux plus anciens. Chaque entrée renvoie à sa source.'], all: 'Tout', none: 'Aucun texte pour cette combinaison de filtres.', latest: 'Dernières évolutions', seeAll: 'Toute la veille', jump: [['parcours', 'Parcours'], ['fiches', 'Fiches pratiques'], ['glossaire', 'Glossaire'], ['veille', 'Veille réglementaire']], bar: { label: 'Sections de la page', search: 'Rechercher un terme, un texte, une fiche…', results: 'résultat(s)', none: 'Aucun résultat pour cette recherche.', read: 'min de lecture' }, upcoming: 'À venir', theme: 'Thème', scope: 'Portée', scopes: { dz: 'Algérie', gafi: 'GAFI', ue: 'Union européenne' }, intl: 'Les textes du GAFI et de l’Union européenne s’imposent à vos partenaires étrangers et pèsent sur vos opérations internationales.', official: 'Texte officiel', source: 'Source (présentation)', count: 'textes', themes: { kyc: 'KYC et bénéficiaires effectifs', aml: 'LCB-FT et sanctions', banking: 'Cadre bancaire', insurance: 'Assurances', privacy: 'Protection des données', cyber: 'Cybersécurité', ai: 'Intelligence artificielle', regulation: 'Autorités de contrôle' } },
      articlesTitle: ['Articles', 'Publications à venir', 'Nos analyses sur la connaissance client, la LCB-FT et la conception de solutions RegTech.']
    }
  },
  en: {
    sovereignty: {
      eyebrow: 'Data protection', title: 'Law No. 18-07 at the heart of GENI. Your data hosted in Algeria.',
      intro: 'Law No. 18-07 on personal data protection, amended and supplemented by Law No. 25-11 of 24 July 2025, governs every processing operation: purpose, security, retention periods, data protection officer, records and transfers abroad.',
      points: [
        ['pin', 'Hosted in Algeria', 'Hosted by GENI in Algeria or installed on your premises: customer data stays in Algeria.'],
        ['globe', 'Only the lists come from abroad', 'International sanctions lists (UN, OFAC, EU, United Kingdom) are retrieved; customer screening runs in Algeria.'],
        ['document', 'Only the data you need', 'Only the information required by due diligence obligations is collected and processed.'],
        ['lock', 'Limited, traceable access', 'Role-based permissions and logging of every view and every change.'],
        ['calendar', 'Controlled retention periods', 'Configurable periods, aligned with your legal obligations and procedures.'],
        ['shield', 'Easier ANPDP obligations', 'Traceability and documented processing support your records and audits.']
      ],
      cta: 'Security and data', refs: 'Texts', footer: 'Data in Algeria · designed in line with Law No. 18-07 as amended by Law No. 25-11'
    },
    about: {
      mission: ['Our mission', 'Helping Algerian institutions demonstrate control of their money laundering and terrorist financing risks, with tools designed for their texts, documents and languages.'],
      principlesTitle: 'Our principles',
      principles: [
        ['pin', 'Built for the Algerian framework', 'Bank of Algeria KYC procedure, national list, documents in Arabic and French: the local framework is the starting point, not an adaptation.'],
        ['user', 'AI assists, people decide', 'The engines suggest, check and explain. Every decision is taken by an authorised person.'],
        ['document', 'Everything is traceable', 'Each document, check and decision keeps its author, date and reason, ready for internal control and inspections.'],
        ['layers', 'Built for five sectors', 'Banks, financial institutions, FinTech, insurance and postal financial services: one foundation, adapted to each one’s obligations.']
      ],
      frameworkTitle: 'Our reference framework',
      frameworkIntro: 'Five groups of texts guide the design of the range.',
      framework: [
        ['bank', 'National banking and prudential law', 'Law No. 23-09, Regulation No. 11-08 on internal control, prudential regulations.'],
        ['shield', 'National AML/CFT framework', 'Law No. 05-01 as amended, Regulation No. 24-03, implementing decrees, instructions and guidelines, and texts of the Insurance Supervision Commission.'],
        ['layers', 'Internal control standards', 'COSO 2013, the IIA Three Lines Model, Basel Committee principles.'],
        ['globe', 'International standards', 'FATF Recommendations and OECD principles.'],
        ['lock', 'Data, cybersecurity and AI', 'Law No. 18-07 as amended by Law No. 25-11, Presidential Decree No. 26-07 on cybersecurity, the EU Artificial Intelligence Act.']
      ],
      frameworkCta: 'See the regulatory context',
      rangeTitle: 'The range today',
      rangeIntro: 'Where each module stands, plainly.'
    },
    resources: {
      startTitle: ['Start here', 'Explore GENI at your own pace', 'Three journeys to understand the range, and the up-to-date regulatory framework.'],
      start: [['diagnostic', 'chart', 'Assess yourself in 10 questions'], ['tour', 'search', 'Follow a file in 7 steps'], ['answers', 'document', 'Find a specific answer'], ['regulation', 'bank', 'Read the texts in force']],
      fichesTitle: ['Practical guides', 'The essentials on one page', 'Concrete pointers on due diligence obligations, grounded in Algerian texts and the FATF.'],
      labels: { steps: 'What to do', pitfalls: 'Common mistakes', refs: 'Texts', modules: 'GENI modules', note: 'Awareness guides: they replace neither the texts nor legal advice.' },
      fiches: {
        ppe: ['Due diligence', 'Politically exposed persons', 'A PEP is not suspicious in itself: their role exposes them more to corruption risks, which justifies enhanced due diligence.',
          ['Identify domestic, foreign and international organisation PEPs', 'Extend checks to family members and close associates', 'Have senior management approve the relationship and establish the source of funds', 'Apply enhanced ongoing monitoring'],
          ['Forgetting relatives and close associates', 'Never reviewing the status after onboarding']],
        gel: ['Screening', 'Asset freezing and sanctions lists', 'The UN lists and the national list underpin freezing duties in Algeria; OFAC, EU and UK lists meet correspondent bank requirements.',
          ['Screen every customer, representative and beneficial owner', 'Re-screen the whole portfolio after every list update', 'Freeze without delay on a confirmed match', 'Justify and keep every dismissed match'],
          ['Screening only at onboarding', 'Dismissing a namesake without comparing date of birth and nationality']],
        kyc: ['Customer knowledge', 'KYC and due diligence: what’s the difference?', 'KYC identifies and verifies the customer. Due diligence goes further: understanding the relationship and adapting measures to risk, from start to finish.',
          ['Identify and verify the customer from reliable documents', 'Understand the purpose and nature of the relationship', 'Rate the customer and adapt due diligence: simplified, standard or enhanced', 'Keep the file up to date and review it by risk'],
          ['Treating the file as finished once the account is open', 'Applying the same due diligence to every customer']],
        be: ['Transparency', 'Beneficial owners', 'Behind a company, you must identify the natural persons who really own or control it.',
          ['Trace the ownership chain, including through other companies', 'Use 25% of capital or voting rights as the benchmark', 'Also look for control by other means', 'Failing that, identify the senior managing official'],
          ['Stopping at the first level of ownership', 'Not updating after a change of shareholder']],
        lignes: ['Governance', 'The three lines, Algerian version', 'Regulation No. 11-08 organises banks’ internal control: operations, ongoing control and compliance, internal audit.',
          ['First line: operations apply procedures and prepare files', 'Second line: compliance and risk review, approve and monitor', 'Third line: internal audit provides independent assurance', 'The governing body sets the framework and receives reports'],
          ['Letting the person who prepared a file approve it', 'Giving internal audit day-to-day control tasks']]
      },
      watch: { intro: ['Regulatory watch', 'What has changed since 2023', 'The Algerian and international texts that shape your obligations, from upcoming deadlines to the oldest. Each entry links to its source.'], all: 'All', none: 'No text matches these filters.', latest: 'Latest changes', seeAll: 'Full regulatory watch', jump: [['parcours', 'Guided paths'], ['fiches', 'Practical guides'], ['glossaire', 'Glossary'], ['veille', 'Regulatory watch']], bar: { label: 'Page sections', search: 'Search a term, a text, a guide…', results: 'result(s)', none: 'No result for this search.', read: 'min read' }, upcoming: 'Coming up', theme: 'Topic', scope: 'Scope', scopes: { dz: 'Algeria', gafi: 'FATF', ue: 'European Union' }, intl: 'FATF and EU texts bind your foreign partners and weigh on your international transactions.', official: 'Official text', source: 'Source (summary)', count: 'texts', themes: { kyc: 'KYC and beneficial owners', aml: 'AML/CFT and sanctions', banking: 'Banking framework', insurance: 'Insurance', privacy: 'Data protection', cyber: 'Cybersecurity', ai: 'Artificial intelligence', regulation: 'Supervisory authorities' } },
      articlesTitle: ['Articles', 'Coming soon', 'Our analysis of customer due diligence, AML/CFT and RegTech design.']
    }
  },
  ar: {
    sovereignty: {
      eyebrow: 'حماية المعطيات', title: 'القانون رقم 18-07 في صميم GENI. بياناتك مستضافة في الجزائر.',
      intro: 'يؤطّر القانون رقم 18-07 المتعلق بحماية المعطيات الشخصية، المعدّل والمتمّم بالقانون رقم 25-11 المؤرخ في 24 يوليو 2025، كل معالجة: الغاية والأمن ومدد الحفظ ومندوب حماية المعطيات والسجلات والنقل نحو الخارج.',
      points: [
        ['pin', 'مستضاف في الجزائر', 'استضافة لدى GENI في الجزائر أو تثبيت لديكم: تبقى بيانات العملاء في الجزائر.'],
        ['globe', 'القوائم وحدها تأتي من الخارج', 'تُسترجع قوائم العقوبات الدولية (الأمم المتحدة، OFAC، الاتحاد الأوروبي، المملكة المتحدة)، ويتم فحص العملاء في الجزائر.'],
        ['document', 'المعطيات الضرورية فقط', 'لا تُجمع ولا تُعالج إلا المعلومات التي تقتضيها التزامات اليقظة.'],
        ['lock', 'وصول محدود وقابل للتتبّع', 'صلاحيات حسب الدور وتسجيل كل اطلاع وكل تعديل.'],
        ['calendar', 'مدد حفظ متحكَّم فيها', 'مدد قابلة للضبط وفق التزاماتك القانونية وإجراءاتك.'],
        ['shield', 'التزامات أيسر تجاه السلطة الوطنية لحماية المعطيات', 'التتبّع وتوثيق المعالجات يدعمان سجلاتك ورقابتك.']
      ],
      cta: 'الأمن والبيانات', refs: 'النصوص', footer: 'البيانات في الجزائر · مصمَّم وفق القانون رقم 18-07 المعدّل بالقانون رقم 25-11'
    },
    about: {
      mission: ['مهمتنا', 'مساعدة المؤسسات الجزائرية على إثبات تحكمها في مخاطر تبييض الأموال وتمويل الإرهاب، بأدوات مصمَّمة لنصوصها ومستنداتها ولغاتها.'],
      principlesTitle: 'مبادئنا',
      principles: [
        ['pin', 'مصمَّم للإطار الجزائري', 'إجراء معرفة العميل لبنك الجزائر، والقائمة الوطنية، والمستندات بالعربية والفرنسية: الإطار المحلي نقطة الانطلاق وليس تكييفًا لاحقًا.'],
        ['user', 'الذكاء الاصطناعي يساعد والإنسان يقرّر', 'تقترح المحركات وتتحقق وتشرح، ويبقى كل قرار بيد شخص مؤهَّل.'],
        ['document', 'كل شيء قابل للتتبّع', 'يحتفظ كل مستند وتحقق وقرار بصاحبه وتاريخه وتعليله، جاهزًا للرقابة الداخلية والتفتيش.'],
        ['layers', 'مصمَّم لخمسة قطاعات', 'البنوك والمؤسسات المالية والتقنية المالية والتأمينات والخدمات المالية البريدية: أساس واحد يتكيّف مع التزامات كل قطاع.']
      ],
      frameworkTitle: 'إطارنا المرجعي',
      frameworkIntro: 'خمس مجموعات من النصوص توجّه تصميم المجموعة.',
      framework: [
        ['bank', 'القانون المصرفي والاحترازي الوطني', 'القانون رقم 23-09، والنظام رقم 11-08 المتعلق بالرقابة الداخلية، والأنظمة الاحترازية.'],
        ['shield', 'المنظومة الوطنية لمكافحة غسل الأموال وتمويل الإرهاب', 'القانون رقم 05-01 المعدّل، والنظام رقم 24-03، والمراسيم التطبيقية، والتعليمات والخطوط التوجيهية، ونصوص لجنة الإشراف على التأمينات.'],
        ['layers', 'معايير الرقابة الداخلية', 'COSO 2013، ونموذج الخطوط الثلاثة لمعهد المدققين الداخليين، ومبادئ لجنة بازل.'],
        ['globe', 'المعايير الدولية', 'توصيات مجموعة العمل المالي ومبادئ منظمة التعاون الاقتصادي والتنمية.'],
        ['lock', 'البيانات والأمن السيبراني والذكاء الاصطناعي', 'القانون رقم 18-07 المعدّل بالقانون رقم 25-11، والمرسوم الرئاسي رقم 26-07 المتعلق بالأمن السيبراني، واللائحة الأوروبية للذكاء الاصطناعي.']
      ],
      frameworkCta: 'اطّلع على الإطار التنظيمي',
      rangeTitle: 'المجموعة اليوم',
      rangeIntro: 'أين وصلت كل وحدة، دون تجميل.'
    },
    resources: {
      startTitle: ['للبدء', 'اكتشف GENI على وتيرتك', 'ثلاثة مسارات لفهم المجموعة، والإطار التنظيمي المحدَّث.'],
      start: [['diagnostic', 'chart', 'قيّم منظومتك في 10 أسئلة'], ['tour', 'search', 'تابع ملفًا في 7 مراحل'], ['answers', 'document', 'ابحث عن جواب محدد'], ['regulation', 'bank', 'اقرأ النصوص السارية']],
      fichesTitle: ['بطاقات عملية', 'الأساسي في صفحة واحدة', 'معالم ملموسة حول التزامات اليقظة، تستند إلى النصوص الجزائرية ومجموعة العمل المالي.'],
      labels: { steps: 'ما يجب فعله', pitfalls: 'أخطاء شائعة', refs: 'النصوص', modules: 'وحدات GENI', note: 'بطاقات توعوية لا تحل محل النصوص ولا الاستشارة القانونية.' },
      fiches: {
        ppe: ['اليقظة', 'الأشخاص المعرّضون سياسيًا', 'ليس الشخص المعرّض سياسيًا مشبوهًا في حد ذاته، لكن وظيفته تعرّضه أكثر لمخاطر الفساد، مما يبرر يقظة معزّزة.',
          ['تحديد الأشخاص المعرّضين سياسيًا الوطنيين والأجانب وفي المنظمات الدولية', 'توسيع التحقق إلى أفراد الأسرة والمقرّبين', 'الحصول على موافقة الإدارة على العلاقة وتحديد مصدر الأموال', 'مراقبة العلاقة بشكل معزّز ومستمر'],
          ['إغفال الأقارب والمقرّبين', 'عدم مراجعة الصفة أبدًا بعد بدء العلاقة']],
        gel: ['الفحص', 'تجميد الأموال وقوائم العقوبات', 'تقوم التزامات التجميد في الجزائر على قوائم الأمم المتحدة والقائمة الوطنية، أما قوائم OFAC والاتحاد الأوروبي والمملكة المتحدة فتستجيب لمتطلبات البنوك المراسلة.',
          ['فحص كل عميل وممثليه والمستفيدين الحقيقيين منه', 'إعادة فحص كامل المحفظة بعد كل تحديث للقوائم', 'التجميد دون تأخير عند تأكد التطابق', 'تعليل كل تطابق مستبعد وحفظه'],
          ['الفحص عند بدء العلاقة فقط', 'استبعاد تشابه أسماء دون مقارنة تاريخ الميلاد والجنسية']],
        kyc: ['معرفة العميل', 'معرفة العميل وواجب اليقظة: ما الفرق؟', 'تحدّد معرفة العميل هويته وتتحقق منها، ويذهب واجب اليقظة أبعد: فهم العلاقة وتكييف التدابير مع المخاطر من البداية إلى النهاية.',
          ['تحديد هوية العميل والتحقق منها انطلاقًا من مستندات موثوقة', 'فهم الغرض من العلاقة وطبيعتها', 'تصنيف العميل وتكييف اليقظة: مبسّطة أو عادية أو معزّزة', 'تحديث الملف ومراجعته حسب المخاطر'],
          ['اعتبار الملف منتهيًا عند فتح الحساب', 'تطبيق اليقظة نفسها على جميع العملاء']],
        be: ['الشفافية', 'المستفيدون الحقيقيون', 'خلف كل شركة، يجب تحديد الأشخاص الطبيعيين الذين يملكونها أو يسيطرون عليها فعليًا.',
          ['تتبّع سلسلة الملكية بما في ذلك عبر شركات أخرى', 'اعتماد عتبة 25% من رأس المال أو حقوق التصويت كمرجع', 'البحث أيضًا عن السيطرة بوسائل أخرى', 'وإلا، تحديد المسيّر الرئيسي'],
          ['التوقف عند المستوى الأول من الملكية', 'عدم التحديث بعد تغيّر أحد المساهمين']],
        lignes: ['الحوكمة', 'الخطوط الثلاثة، النسخة الجزائرية', 'ينظّم النظام رقم 11-08 الرقابة الداخلية في البنوك: العمليات، والرقابة الدائمة والامتثال، والتدقيق الداخلي.',
          ['الخط الأول: تطبّق العمليات الإجراءات وتُعدّ الملفات', 'الخط الثاني: يدرس الامتثال والمخاطر ويعتمدان ويتابعان', 'الخط الثالث: يقيّم التدقيق الداخلي باستقلالية', 'تحدّد هيئة الإشراف الإطار وتتلقى التقارير'],
          ['ترك الشخص الذي أعدّ الملف يعتمده', 'تكليف التدقيق بمهام رقابة يومية']]
      },
      watch: { intro: ['اليقظة التنظيمية', 'ما الذي تغيّر منذ 2023', 'النصوص الجزائرية والدولية التي تُغيّر التزاماتك، من الآجال القادمة إلى الأقدم. كل مدخل يحيل إلى مصدره.'], all: 'الكل', none: 'لا يوجد نص يطابق هذه التصفية.', latest: 'آخر المستجدات', seeAll: 'اليقظة التنظيمية كاملة', jump: [['parcours', 'المسارات'], ['fiches', 'البطاقات العملية'], ['glossaire', 'المعجم'], ['veille', 'اليقظة التنظيمية']], bar: { label: 'أقسام الصفحة', search: 'ابحث عن مصطلح أو نص أو بطاقة…', results: 'نتيجة', none: 'لا توجد نتيجة لهذا البحث.', read: 'دقائق قراءة' }, upcoming: 'قادم', theme: 'الموضوع', scope: 'النطاق', scopes: { dz: 'الجزائر', gafi: 'مجموعة العمل المالي', ue: 'الاتحاد الأوروبي' }, intl: 'تُلزم نصوص مجموعة العمل المالي والاتحاد الأوروبي شركاءكم الأجانب وتؤثر في عملياتكم الدولية.', official: 'النص الرسمي', source: 'المصدر (عرض)', count: 'نصوص', themes: { kyc: 'معرفة العميل والمستفيدون الحقيقيون', aml: 'مكافحة غسل الأموال والعقوبات', banking: 'الإطار المصرفي', insurance: 'التأمينات', privacy: 'حماية البيانات', cyber: 'الأمن السيبراني', ai: 'الذكاء الاصطناعي', regulation: 'سلطات الرقابة' } },
      articlesTitle: ['مقالات', 'منشورات قادمة', 'تحليلاتنا حول معرفة العميل ومكافحة غسل الأموال وتصميم حلول التكنولوجيا التنظيمية.']
    }
  }
};
