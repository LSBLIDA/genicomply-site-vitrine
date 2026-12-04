// Pages « Secteurs » : textes de page (remplacent ceux des fichiers de langue), régulateur,
// obligations ↔ modules, cas d’usage illustré, textes de référence et tableau croisé.
// Le rendu est dans scripts/explore.mjs (sectorContent, sectorMatrix).
export const sectorOrder = ['bank', 'finance', 'fintech', 'insurance', 'post'];

// Modules utiles par secteur (tableau croisé de la page d’ensemble).
export const sectorModules = {
  bank: ['genikyc', 'geniocr', 'genifraud', 'geniscreen', 'genirisk', 'genirevision', 'geniaml'],
  finance: ['genikyc', 'geniocr', 'genifraud', 'geniscreen', 'genirisk'],
  fintech: ['genikyc', 'geniocr', 'genifraud', 'geniscreen', 'genirisk', 'geniaml'],
  insurance: ['genikyc', 'geniocr', 'genifraud', 'geniscreen', 'genirisk'],
  post: ['genikyc', 'geniocr', 'geniscreen', 'genirevision', 'geniaml']
};

// Illustration du cas d’usage (bloc d’une fiche produit) et textes de référence.
export const sectorExtras = {
  bank: { visual: ['genirevision', 2], refs: ['instr-04-2026', 'instr-03-2024', 'reg-24-03', 'ld-02-2025', 'reg-11-08'] },
  finance: { visual: ['genikyc', 0], refs: ['instr-04-2026', 'loi-23-09', 'reg-24-03', 'ld-02-2025', 'ld-03-2025', 'gafi-bo'] },
  fintech: { visual: ['geniocr', 1], refs: ['instr-04-2026', 'reg-24-03', 'ld-02-2025', 'ld-06-2025', 'loi-18-07'] },
  insurance: { visual: ['genirisk', 0], refs: ['csa-reg-01-2024', 'csa-instr-01-2024', 'csa-ld-2025', 'cna-guide-2026'] },
  post: { visual: ['geniscreen', 3], refs: ['loi-05-01', 'ba-esr-2025', 'onu-liste', 'dec-25-sanctions'] }
};

export default {
  fr: {
    segMenu: { filter: 'Filtrer par secteur', segment: 'Segment de clientèle', solutions: 'Solutions', soon: 'à venir',
      how: { bank: 'Comment GENI aide les banques', finance: 'Comment GENI aide les établissements financiers', fintech: 'Comment GENI aide les FinTech et le paiement', insurance: 'Comment GENI aide les assureurs', post: 'Comment GENI aide les services financiers postaux' },
      segments: {
        bank: [['Particuliers', 'Pièces d’identité et justificatifs lus en français et en arabe, révisions selon le risque.'], ['Professionnels et commerçants', 'Activité déclarée, registre du commerce et filtrage du titulaire.'], ['Entreprises', 'Gérants, associés et bénéficiaires effectifs identifiés avec la chaîne de détention.'], ['Associations et organismes', 'Dirigeants, statuts et origine des fonds documentés.'], ['Clients occasionnels', 'Identification et filtrage même sans relation d’affaires durable.']],
        finance: [['Entreprises en crédit-bail', 'Associés, bénéficiaires effectifs et pièces de la société vérifiés dès la demande.'], ['Professionnels', 'Dossier du professionnel et filtrage du titulaire.'], ['Tiers du financement', 'Fournisseur de l’équipement ou débiteur cédé filtrés comme le client.']],
        fintech: [['Particuliers en ligne', 'Lecture des pièces, contrôles et filtrage pendant le parcours en ligne.'], ['Commerçants', 'Dossier du commerçant, bénéficiaires effectifs et révision du profil dans la durée.']],
        insurance: [['Souscripteurs particuliers', 'Identité vérifiée et filtrage à la souscription.'], ['Entreprises souscriptrices', 'Représentants et bénéficiaires effectifs de la société cliente.'], ['Bénéficiaires de contrats', 'Bénéficiaires identifiés et filtrés avant le versement.']],
        post: [['Titulaires de comptes', 'Dossiers tenus à jour dans un réseau de bureaux étendu.'], ['Bénéficiaires de transferts', 'Filtrage des personnes avant le paiement des transferts.'], ['Clients occasionnels', 'Identification et filtrage des opérations ponctuelles.']]
      } },
    labels: { menuMore: 'Pour aller plus loin', menuMatrix: ['Quel module pour mon secteur ?', 'Le tableau croisé des 7 modules'], menuDiag: ['Autodiagnostic LCB-FT', '10 questions, résultat immédiat'], regulator: 'Autorité de contrôle', mapTitle: 'Ce que demandent les textes, ce que fait GENI', need: 'Obligation', answer: 'Module GENI',
      refs: 'Textes de référence du secteur', diagnostic: 'Situez votre dispositif en 10 questions', diagnosticCta: 'Faire l’autodiagnostic',
      matrixTitle: 'Quels modules pour quel secteur ?', matrixIntro: 'Chaque secteur a ses obligations : voici les modules GENI qui y répondent.', module: 'Module', yes: 'Utile', roadmap: 'Feuille de route' },
    cards: {
      bank: ['Banques', 'Des dossiers complets dans tout le réseau, et des décisions prouvées lors d’une inspection.'],
      finance: ['Établissements financiers', 'Leasing et crédit spécialisé : clients entreprises, associés et tiers vérifiés.'],
      fintech: ['FinTech et paiement', 'Une entrée en relation en ligne, avec filtrage et contrôles appelés par API.'],
      insurance: ['Assurances', 'Des souscripteurs et bénéficiaires de contrats vérifiés selon les nouvelles exigences de la CSA.'],
      post: ['Services financiers postaux', 'Un réseau de bureaux étendu, des transferts et une clientèle large à tenir à jour.']
    },
    pages: {
      bank: ['Banques', 'Les banques portent l’essentiel des obligations de vigilance, et proposent aussi le leasing et le financement des entreprises, directement ou par leurs filiales. GENI les aide à tenir des dossiers complets dans tout le réseau, à filtrer sans délai et à prouver chaque décision lors d’une inspection.', [
        ['Entrée en relation en agence', 'Des listes de pièces par segment, du particulier à la société avec bénéficiaires effectifs, et un circuit de validation selon le risque.'],
        ['Révisions à l’échelle du réseau', 'Des campagnes pilotées par niveau de risque, avec les retards visibles par agence avant qu’ils ne deviennent des constats.'],
        ['Preuve pour l’inspection', 'Chaque contrôle et chaque décision gardent leur auteur, leur date et leur motif.']]],
      finance: ['Établissements financiers', 'Sociétés de leasing et de crédit spécialisé, agréées par la Banque d’Algérie : vos clients sont souvent des entreprises, avec des représentants, des associés et des tiers à vérifier.', [
        ['Dossiers d’entreprise', 'Gérants, associés et bénéficiaires effectifs identifiés avec la chaîne de détention, dès la demande de financement.'],
        ['Tiers du financement', 'Le fournisseur d’un équipement en leasing ou le débiteur d’une créance cédée sont filtrés comme le client.'],
        ['Contrôles homogènes', 'Une même grille de risque et les mêmes contrôles de pièces dans toutes les équipes de financement.']]],
      fintech: ['FinTech et paiement', 'Établissements et prestataires de paiement : l’entrée en relation se fait en ligne, sans renoncer aux obligations de vigilance.', [
        ['Parcours en ligne', 'Lecture des pièces, contrôles documentaires et filtrage appelés par API pendant le parcours.'],
        ['Exceptions vers l’humain', 'Une pièce illisible ou une correspondance ambiguë part en revue humaine, sans bloquer les dossiers clairs.'],
        ['Commerçants et particuliers', 'Des parcours distincts pour les particuliers et les commerçants, avec révision des profils dans la durée.']]],
      post: ['Services financiers postaux', 'Comptes courants postaux, transferts et paiements : un réseau de bureaux très étendu, une clientèle large, et une évaluation sectorielle des risques publiée par la Banque d’Algérie.', [
        ['Un réseau de bureaux étendu', 'Les mêmes listes de pièces et les mêmes contrôles dans chaque bureau, avec une vue centrale sur les dossiers incomplets.'],
        ['Transferts et espèces', 'Filtrage des bénéficiaires de transferts et, à terme, surveillance des opérations inhabituelles au regard du profil.'],
        ['Clientèles anciennes', 'Des campagnes de révision pour compléter les dossiers ouverts avant les exigences actuelles.']]]
    },
    detail: {
      bank: { regulator: 'Banque d’Algérie · Commission bancaire',
        rows: [['Appliquer la procédure KYC commune et identifier les bénéficiaires effectifs', 'GeniKYC · GeniOCR'], ['Geler sans délai et renforcer la vigilance sur les PPE', 'GeniScreen'], ['Classer la clientèle selon l’auto-évaluation des risques', 'GeniRisk'], ['Réviser les dossiers selon le risque et surveiller les opérations', 'GeniRevision · GeniAML']],
        case: 'La conformité lance la campagne de révision de décembre sur l’ensemble du réseau. Les dossiers à risque élevé passent en premier, les retards apparaissent par agence, et chaque dossier actualisé garde la trace de ce qui a changé.' },
      finance: { regulator: 'Banque d’Algérie · Commission bancaire',
        rows: [['Identifier le client entreprise, ses représentants et ses bénéficiaires effectifs', 'GeniKYC'], ['Vérifier les pièces du dossier de financement', 'GeniOCR · GeniFraud'], ['Filtrer le client et les tiers (fournisseurs, débiteurs) sur les listes de sanctions', 'GeniScreen'], ['Classer le risque client selon la grille de l’établissement', 'GeniRisk']],
        case: 'Une SARL demande le leasing d’un engin de chantier. GeniKYC réunit les statuts, le registre du commerce et les associés à 25 % ou plus ; GeniScreen filtre aussi le fournisseur étranger de l’engin avant la signature.' },
      fintech: { regulator: 'Banque d’Algérie',
        rows: [['Vérifier l’identité à distance à partir de documents fiables', 'GeniOCR · GeniFraud'], ['Filtrer chaque client à l’entrée en relation', 'GeniScreen'], ['Adapter la vigilance au risque du client et du canal à distance', 'GeniRisk'], ['Surveiller les opérations, y compris les indices liés aux actifs virtuels', 'GeniAML · feuille de route']],
        case: 'Un commerçant s’inscrit depuis son téléphone. GeniOCR lit sa carte d’identité et son registre du commerce, GeniFraud vérifie leur cohérence et GeniScreen le filtre : le dossier clair passe en validation, l’exception part chez l’analyste.' },
      insurance: { regulator: 'Commission de supervision des assurances · Conseil national des assurances',
        rows: [['Identifier le souscripteur, l’assuré, le bénéficiaire du contrat et les bénéficiaires effectifs', 'GeniKYC · GeniOCR'], ['Appliquer le gel et la vigilance renforcée aux PPE, à la souscription et avant tout règlement', 'GeniScreen'], ['Mener l’autoévaluation des risques et classer chaque client', 'GeniRisk'], ['Repérer les pièces incohérentes ou falsifiées, à la souscription comme au sinistre', 'GeniFraud']],
        case: 'Un contrat d’assurance vie est racheté six mois après sa souscription, et le versement est demandé vers un tiers. GeniScreen filtre le nouveau bénéficiaire, GeniRisk relève le niveau de risque, et l’analyste documente sa décision avant le règlement.',
        note: 'GENI a été conçu d’abord pour la procédure KYC bancaire. Pour un assureur, les pièces, les rôles (souscripteur, assuré, bénéficiaire, intermédiaire) et les règles sont paramétrés avec vos équipes.' },
      post: { regulator: 'Banque d’Algérie',
        rows: [['Identifier et vérifier chaque titulaire de compte', 'GeniKYC · GeniOCR'], ['Filtrer les clients et les bénéficiaires de transferts', 'GeniScreen'], ['Mettre à jour les dossiers anciens selon le risque', 'GeniRevision'], ['Surveiller les opérations au regard du profil', 'GeniAML · feuille de route']],
        case: 'La liste de l’ONU est mise à jour un matin. GeniScreen refiltre les titulaires de comptes et les bénéficiaires de transferts en attente ; les correspondances trouvées arrivent dans la file de l’analyste avant l’ouverture des bureaux.',
        note: 'Page d’illustration : GENI COMPLY n’annonce aucun partenariat avec Algérie Poste.',
        legal: ['Statut juridique', 'Algérie Poste est un établissement public à caractère industriel et commercial (EPIC), et non une banque. Ses services financiers forment une catégorie à part dans les textes LCB-FT de la Banque d’Algérie, distincte des banques et des établissements financiers, et soumise aux mêmes obligations de vigilance.'] }
    }
  },
  en: {
    segMenu: { filter: 'Filter by sector', segment: 'Customer segment', solutions: 'Solutions', soon: 'coming',
      how: { bank: 'How GENI helps banks', finance: 'How GENI helps financial institutions', fintech: 'How GENI helps FinTech and payments', insurance: 'How GENI helps insurers', post: 'How GENI helps postal financial services' },
      segments: {
        bank: [['Individuals', 'ID documents and proofs read in French and Arabic, reviews by risk.'], ['Professionals and merchants', 'Declared activity, trade register and screening of the holder.'], ['Companies', 'Managers, partners and beneficial owners identified with the ownership chain.'], ['Associations and organisations', 'Officers, articles and source of funds documented.'], ['Occasional customers', 'Identification and screening even without a lasting relationship.']],
        finance: [['Leasing companies’ clients', 'Partners, beneficial owners and company documents checked from the request.'], ['Professionals', 'Professional’s file and screening of the holder.'], ['Financing third parties', 'Equipment supplier or assigned debtor screened like the customer.']],
        fintech: [['Online individuals', 'Document reading, checks and screening during the online journey.'], ['Merchants', 'Merchant file, beneficial owners and profile review over time.']],
        insurance: [['Individual policyholders', 'Identity verified and screened at subscription.'], ['Corporate policyholders', 'Representatives and beneficial owners of the client company.'], ['Policy beneficiaries', 'Beneficiaries identified and screened before payment.']],
        post: [['Account holders', 'Files kept up to date across a wide network of offices.'], ['Transfer recipients', 'People screened before transfers are paid.'], ['Occasional customers', 'Identification and screening of one-off transactions.']]
      } },
    labels: { menuMore: 'Go further', menuMatrix: ['Which module for my sector?', 'The 7-module cross-reference table'], menuDiag: ['AML/CFT self-assessment', '10 questions, instant result'], regulator: 'Supervisor', mapTitle: 'What the texts require, what GENI does', need: 'Obligation', answer: 'GENI module',
      refs: 'Sector reference texts', diagnostic: 'Assess your framework in 10 questions', diagnosticCta: 'Take the self-assessment',
      matrixTitle: 'Which modules for which sector?', matrixIntro: 'Each sector has its own obligations: here are the GENI modules that address them.', module: 'Module', yes: 'Relevant', roadmap: 'Roadmap' },
    cards: {
      bank: ['Banks', 'Complete files across the network, and decisions you can prove during an inspection.'],
      finance: ['Financial institutions', 'Leasing and specialised credit: business customers, shareholders and third parties checked.'],
      fintech: ['FinTech and payments', 'Online onboarding, with screening and checks called by API.'],
      insurance: ['Insurance', 'Policyholders and contract beneficiaries checked against the new CSA requirements.'],
      post: ['Postal financial services', 'A wide branch network, transfers and a large customer base to keep up to date.']
    },
    pages: {
      bank: ['Banks', 'Banks carry most due diligence obligations, and also offer leasing and business financing, directly or through subsidiaries. GENI helps them keep complete files across the network, screen without delay and prove every decision during an inspection.', [
        ['Branch onboarding', 'Document lists by segment, from individuals to companies with beneficial owners, and an approval workflow based on risk.'],
        ['Network-wide reviews', 'Campaigns driven by risk level, with delays visible by branch before they become findings.'],
        ['Proof for inspections', 'Every check and decision keeps its author, date and reason.']]],
      finance: ['Financial institutions', 'Leasing and specialised credit companies, licensed by the Bank of Algeria: your customers are often businesses, with representatives, shareholders and third parties to check.', [
        ['Business files', 'Managers, shareholders and beneficial owners identified with the ownership chain, from the financing request onwards.'],
        ['Third parties', 'The supplier of leased equipment or the debtor of an assigned receivable is screened like the customer.'],
        ['Consistent checks', 'One risk grid and the same document checks across all financing teams.']]],
      fintech: ['FinTech and payments', 'Payment institutions and providers: onboarding happens online, without giving up due diligence obligations.', [
        ['Online journeys', 'Document reading, document checks and screening called by API during the journey.'],
        ['Exceptions to humans', 'An unreadable document or an ambiguous match goes to human review without holding up clear files.'],
        ['Merchants and individuals', 'Separate journeys for individuals and merchants, with profile reviews over time.']]],
      post: ['Postal financial services', 'Postal current accounts, transfers and payments: a very wide office network, a large customer base, and a sectoral risk assessment published by the Bank of Algeria.', [
        ['A wide office network', 'The same document lists and checks in every office, with a central view of incomplete files.'],
        ['Transfers and cash', 'Screening of transfer beneficiaries and, in time, monitoring of unusual transactions against the profile.'],
        ['Long-standing customers', 'Review campaigns to complete files opened before current requirements.']]]
    },
    detail: {
      bank: { regulator: 'Bank of Algeria · Banking Commission',
        rows: [['Apply the common KYC procedure and identify beneficial owners', 'GeniKYC · GeniOCR'], ['Freeze without delay and apply enhanced due diligence to PEPs', 'GeniScreen'], ['Rate customers according to the risk self-assessment', 'GeniRisk'], ['Review files by risk and monitor transactions', 'GeniRevision · GeniAML']],
        case: 'Compliance launches the December review campaign across the whole network. High-risk files go first, delays show by branch, and every updated file keeps a record of what changed.' },
      finance: { regulator: 'Bank of Algeria · Banking Commission',
        rows: [['Identify the business customer, its representatives and beneficial owners', 'GeniKYC'], ['Check the documents in the financing file', 'GeniOCR · GeniFraud'], ['Screen the customer and third parties (suppliers, debtors) against sanctions lists', 'GeniScreen'], ['Rate customer risk using the institution’s grid', 'GeniRisk']],
        case: 'A limited company applies to lease a piece of construction machinery. GeniKYC gathers the articles, trade register extract and shareholders holding 25% or more; GeniScreen also screens the machine’s foreign supplier before signing.' },
      fintech: { regulator: 'Bank of Algeria',
        rows: [['Verify identity remotely from reliable documents', 'GeniOCR · GeniFraud'], ['Screen every customer at onboarding', 'GeniScreen'], ['Adapt due diligence to customer and remote-channel risk', 'GeniRisk'], ['Monitor transactions, including signs linked to virtual assets', 'GeniAML · roadmap']],
        case: 'A merchant signs up from a phone. GeniOCR reads the ID card and trade register extract, GeniFraud checks their consistency and GeniScreen screens the merchant: the clear file goes to approval, the exception goes to the analyst.' },
      insurance: { regulator: 'Insurance Supervision Commission · National Insurance Council',
        rows: [['Identify the policyholder, the insured, the contract beneficiary and beneficial owners', 'GeniKYC · GeniOCR'], ['Apply freezing and enhanced due diligence on PEPs, at underwriting and before any payment', 'GeniScreen'], ['Carry out the risk self-assessment and rate each customer', 'GeniRisk'], ['Spot inconsistent or forged documents at underwriting and at claim', 'GeniFraud']],
        case: 'A life policy is surrendered six months after it was taken out, with payment requested to a third party. GeniScreen screens the new beneficiary, GeniRisk raises the risk rating, and the analyst records the decision before payment.',
        note: 'GENI was designed first for the banking KYC procedure. For an insurer, documents, roles (policyholder, insured, beneficiary, intermediary) and rules are configured with your teams.' },
      post: { regulator: 'Bank of Algeria',
        rows: [['Identify and verify every account holder', 'GeniKYC · GeniOCR'], ['Screen customers and transfer beneficiaries', 'GeniScreen'], ['Update long-standing files by risk', 'GeniRevision'], ['Monitor transactions against the profile', 'GeniAML · roadmap']],
        case: 'The UN list is updated one morning. GeniScreen re-screens account holders and pending transfer beneficiaries; any matches reach the analyst’s queue before offices open.',
        note: 'Illustrative page: GENI COMPLY announces no partnership with Algérie Poste.',
        legal: ['Legal status', 'Algérie Poste is a public industrial and commercial establishment (EPIC), not a bank. In the Bank of Algeria’s AML/CFT texts, its financial services form a separate category, distinct from banks and financial institutions, and subject to the same due diligence obligations.'] }
    }
  },
  ar: {
    segMenu: { filter: 'تصفية حسب القطاع', segment: 'شريحة العملاء', solutions: 'الحلول', soon: 'قادم',
      how: { bank: 'كيف يساعد GENI البنوك', finance: 'كيف يساعد GENI المؤسسات المالية', fintech: 'كيف يساعد GENI التكنولوجيا المالية والدفع', insurance: 'كيف يساعد GENI شركات التأمين', post: 'كيف يساعد GENI الخدمات المالية البريدية' },
      segments: {
        bank: [['الأفراد', 'وثائق الهوية والإثباتات تُقرأ بالعربية والفرنسية، ومراجعات حسب المخاطر.'], ['المهنيون والتجار', 'النشاط المصرّح به والسجل التجاري وفحص صاحب الحساب.'], ['المؤسسات', 'تحديد المسيّرين والشركاء والمستفيدين الفعليين مع سلسلة الملكية.'], ['الجمعيات والهيئات', 'توثيق المسيّرين والقانون الأساسي ومصدر الأموال.'], ['العملاء العرضيون', 'تحديد الهوية والفحص حتى دون علاقة عمل دائمة.']],
        finance: [['مؤسسات الاعتماد الإيجاري', 'التحقق من الشركاء والمستفيدين الفعليين ووثائق الشركة منذ الطلب.'], ['المهنيون', 'ملف المهني وفحص صاحبه.'], ['أطراف التمويل', 'فحص مورد المعدات أو المدين المحال كالعميل.']],
        fintech: [['الأفراد عبر الإنترنت', 'قراءة الوثائق والفحوص وفحص القوائم أثناء المسار الإلكتروني.'], ['التجار', 'ملف التاجر والمستفيدون الفعليون ومراجعة الملف مع الوقت.']],
        insurance: [['المكتتبون الأفراد', 'التحقق من الهوية والفحص عند الاكتتاب.'], ['المؤسسات المكتتبة', 'ممثلو الشركة العميلة ومستفيدوها الفعليون.'], ['المستفيدون من العقود', 'تحديد المستفيدين وفحصهم قبل الدفع.']],
        post: [['أصحاب الحسابات', 'ملفات محيّنة عبر شبكة مكاتب واسعة.'], ['المستفيدون من التحويلات', 'فحص الأشخاص قبل دفع التحويلات.'], ['العملاء العرضيون', 'تحديد هوية العمليات الظرفية وفحصها.']]
      } },
    labels: { menuMore: 'للمضيّ أبعد', menuMatrix: ['أي وحدة لقطاعي؟', 'الجدول المتقاطع للوحدات السبع'], menuDiag: ['التشخيص الذاتي لمكافحة غسل الأموال', '10 أسئلة ونتيجة فورية'], regulator: 'سلطة الرقابة', mapTitle: 'ما تفرضه النصوص وما يقوم به GENI', need: 'الالتزام', answer: 'وحدة GENI',
      refs: 'النصوص المرجعية للقطاع', diagnostic: 'قيّم منظومتك في 10 أسئلة', diagnosticCta: 'ابدأ التشخيص الذاتي',
      matrixTitle: 'أي وحدات لأي قطاع؟', matrixIntro: 'لكل قطاع التزاماته: هذه وحدات GENI التي تستجيب لها.', module: 'الوحدة', yes: 'مفيدة', roadmap: 'خارطة الطريق' },
    cards: {
      bank: ['البنوك', 'ملفات مكتملة في كل الشبكة وقرارات قابلة للإثبات عند التفتيش.'],
      finance: ['المؤسسات المالية', 'الإيجار التمويلي والقرض المتخصص: التحقق من العملاء المؤسسات والشركاء والأطراف الأخرى.'],
      fintech: ['التقنية المالية والدفع', 'بدء علاقة عبر الإنترنت مع فحص وتحققات تُستدعى عبر API.'],
      insurance: ['التأمين', 'مكتتبون ومستفيدون من العقود يُتحقَّق منهم وفق المتطلبات الجديدة للجنة الإشراف على التأمينات.'],
      post: ['الخدمات المالية البريدية', 'شبكة مكاتب واسعة وتحويلات وقاعدة عملاء كبيرة يجب تحديثها.']
    },
    pages: {
      bank: ['البنوك', 'تتحمل البنوك معظم التزامات اليقظة، وتقدّم أيضًا الإيجار التمويلي وتمويل المؤسسات، مباشرة أو عبر فروعها. يساعدها GENI على الاحتفاظ بملفات مكتملة في كامل الشبكة، والفحص دون تأخير، وإثبات كل قرار عند التفتيش.', [
        ['بدء العلاقة في الوكالة', 'قوائم مستندات حسب الفئة، من الفرد إلى الشركة ومستفيديها الحقيقيين، ومسار اعتماد حسب المخاطر.'],
        ['مراجعات على مستوى الشبكة', 'حملات تُدار حسب مستوى المخاطر، مع ظهور التأخر حسب الوكالة قبل أن يتحول إلى ملاحظات رقابية.'],
        ['إثبات أمام التفتيش', 'يحتفظ كل تحقق وكل قرار بصاحبه وتاريخه وتعليله.']]],
      finance: ['المؤسسات المالية', 'شركات الإيجار التمويلي والقرض المتخصص المعتمدة من بنك الجزائر: عملاؤكم غالبًا مؤسسات لها ممثلون وشركاء وأطراف أخرى يجب التحقق منها.', [
        ['ملفات المؤسسات', 'تحديد المسيّرين والشركاء والمستفيدين الحقيقيين مع سلسلة الملكية منذ طلب التمويل.'],
        ['أطراف التمويل', 'يُفحص مورّد التجهيز المؤجَّر أو مدين الدين المحال كما يُفحص العميل.'],
        ['تحققات متجانسة', 'شبكة مخاطر واحدة والتحققات نفسها من المستندات في كل فرق التمويل.']]],
      fintech: ['التقنية المالية والدفع', 'مؤسسات ومقدمو خدمات الدفع: يتم بدء العلاقة عبر الإنترنت دون التخلي عن التزامات اليقظة.', [
        ['مسارات عبر الإنترنت', 'قراءة المستندات والتحقق منها والفحص تُستدعى عبر API أثناء المسار.'],
        ['الاستثناءات إلى المراجعة البشرية', 'يُحال المستند غير المقروء أو التطابق الملتبس إلى مراجعة بشرية دون تعطيل الملفات الواضحة.'],
        ['التجار والأفراد', 'مسارات منفصلة للأفراد والتجار مع مراجعة الملفات بمرور الوقت.']]],
      post: ['الخدمات المالية البريدية', 'الحسابات الجارية البريدية والتحويلات والمدفوعات: شبكة مكاتب واسعة جدًا وقاعدة عملاء كبيرة وتقييم قطاعي للمخاطر نشره بنك الجزائر.', [
        ['شبكة مكاتب واسعة', 'قوائم المستندات والتحققات نفسها في كل مكتب مع رؤية مركزية للملفات الناقصة.'],
        ['التحويلات والنقد', 'فحص المستفيدين من التحويلات، ولاحقًا مراقبة العمليات غير المعتادة في ضوء الملف.'],
        ['عملاء قدامى', 'حملات مراجعة لاستكمال الملفات المفتوحة قبل المتطلبات الحالية.']]]
    },
    detail: {
      bank: { regulator: 'بنك الجزائر · اللجنة المصرفية',
        rows: [['تطبيق إجراء معرفة العميل الموحّد وتحديد المستفيدين الحقيقيين', 'GeniKYC · GeniOCR'], ['التجميد دون تأخير وتعزيز اليقظة تجاه الأشخاص المعرّضين سياسيًا', 'GeniScreen'], ['تصنيف العملاء وفق التقييم الذاتي للمخاطر', 'GeniRisk'], ['مراجعة الملفات حسب المخاطر ومراقبة العمليات', 'GeniRevision · GeniAML']],
        case: 'يطلق الامتثال حملة مراجعة ديسمبر على كامل الشبكة. تمر الملفات عالية المخاطر أولًا، ويظهر التأخر حسب الوكالة، ويحتفظ كل ملف محدَّث بأثر ما تغيّر.' },
      finance: { regulator: 'بنك الجزائر · اللجنة المصرفية',
        rows: [['تحديد العميل المؤسسة وممثليه ومستفيديه الحقيقيين', 'GeniKYC'], ['التحقق من مستندات ملف التمويل', 'GeniOCR · GeniFraud'], ['فحص العميل والأطراف الأخرى (الموردين، المدينين) على قوائم العقوبات', 'GeniScreen'], ['تصنيف مخاطر العميل وفق شبكة المؤسسة', 'GeniRisk']],
        case: 'تطلب شركة ذات مسؤولية محدودة إيجار آلية أشغال. يجمع GeniKYC القانون الأساسي والسجل التجاري والشركاء الذين يملكون 25% أو أكثر، ويفحص GeniScreen أيضًا المورّد الأجنبي للآلية قبل التوقيع.' },
      fintech: { regulator: 'بنك الجزائر',
        rows: [['التحقق من الهوية عن بُعد انطلاقًا من مستندات موثوقة', 'GeniOCR · GeniFraud'], ['فحص كل عميل عند بدء العلاقة', 'GeniScreen'], ['تكييف اليقظة مع مخاطر العميل والقناة عن بُعد', 'GeniRisk'], ['مراقبة العمليات بما فيها المؤشرات المرتبطة بالأصول الافتراضية', 'GeniAML · خارطة الطريق']],
        case: 'يسجّل تاجر من هاتفه. يقرأ GeniOCR بطاقة تعريفه وسجله التجاري، ويتحقق GeniFraud من اتساقهما، ويفحصه GeniScreen: يمر الملف الواضح إلى الاعتماد ويذهب الاستثناء إلى المحلل.' },
      insurance: { regulator: 'لجنة الإشراف على التأمينات · المجلس الوطني للتأمينات',
        rows: [['تحديد هوية المكتتب والمؤمَّن له والمستفيد من العقد والمستفيدين الحقيقيين', 'GeniKYC · GeniOCR'], ['تطبيق التجميد واليقظة المعزّزة تجاه الأشخاص المعرّضين سياسيًا عند الاكتتاب وقبل أي تسديد', 'GeniScreen'], ['إجراء التقييم الذاتي للمخاطر وتصنيف كل عميل', 'GeniRisk'], ['رصد المستندات المتناقضة أو المزوّرة عند الاكتتاب وعند الحادث', 'GeniFraud']],
        case: 'يُسترد عقد تأمين على الحياة بعد ستة أشهر من اكتتابه مع طلب الدفع لطرف ثالث. يفحص GeniScreen المستفيد الجديد، ويرفع GeniRisk مستوى المخاطر، ويوثّق المحلل قراره قبل التسديد.',
        note: 'صُمّم GENI أولًا لإجراء معرفة العميل المصرفي. وبالنسبة لشركة التأمين، تُضبط المستندات والأدوار (المكتتب، المؤمَّن له، المستفيد، الوسيط) والقواعد مع فرقك.' },
      post: { regulator: 'بنك الجزائر',
        rows: [['تحديد هوية كل صاحب حساب والتحقق منها', 'GeniKYC · GeniOCR'], ['فحص العملاء والمستفيدين من التحويلات', 'GeniScreen'], ['تحديث الملفات القديمة حسب المخاطر', 'GeniRevision'], ['مراقبة العمليات في ضوء الملف', 'GeniAML · خارطة الطريق']],
        case: 'تُحدَّث قائمة الأمم المتحدة ذات صباح. يعيد GeniScreen فحص أصحاب الحسابات والمستفيدين من التحويلات قيد الانتظار، وتصل التطابقات إلى قائمة عمل المحلل قبل فتح المكاتب.',
        note: 'صفحة توضيحية: لا تعلن GENI COMPLY عن أي شراكة مع بريد الجزائر.',
        legal: ['الوضع القانوني', 'بريد الجزائر مؤسسة عمومية ذات طابع صناعي وتجاري، وليس بنكًا. وتشكّل خدماته المالية فئة قائمة بذاتها في نصوص بنك الجزائر المتعلقة بمكافحة غسل الأموال وتمويل الإرهاب، متميزة عن البنوك والمؤسسات المالية، وتخضع لالتزامات اليقظة نفسها.'] }
    }
  }
};
