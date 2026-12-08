// Pages « Secteurs » : textes de page (remplacent ceux des fichiers de langue), régulateur,
// obligations ↔ modules, cas d’usage illustré, textes de référence et tableau croisé.
// Le rendu est dans scripts/explore.mjs (sectorContent, sectorMatrix).
export const moduleOrder = ['genikyc', 'geniocr', 'genifraud', 'genirisk', 'geniaml', 'genirevision'];
export const kycShort = { fr: 'Dossier client et bénéficiaires effectifs', en: 'Customer file and beneficial owners', ar: 'ملف العميل والمستفيدون الفعليون' };
export const moduleFallback = {
  fr: { genikyc: 'Dossier client, bénéficiaires effectifs et filtrage des listes', geniocr: 'Lecture des pièces en arabe et en français', genifraud: 'Contrôle documentaire des pièces', geniscreen: 'Filtrage sur les listes de sanctions et PPE', genirisk: 'Niveau de risque et vigilance adaptée', geniaml: 'Détection des opérations atypiques', genirevision: 'Révisions planifiées selon le risque' },
  en: { genikyc: 'Customer file, beneficial owners and list screening', geniocr: 'Reading documents in Arabic and French', genifraud: 'Document checks', geniscreen: 'Sanctions and PEP screening', genirisk: 'Risk level and matching due diligence', geniaml: 'Detection of unusual transactions', genirevision: 'Reviews scheduled by risk' },
  ar: { genikyc: 'ملف العميل والمستفيدون الفعليون والفحص على القوائم', geniocr: 'قراءة الوثائق بالعربية والفرنسية', genifraud: 'التحقق من الوثائق', geniscreen: 'الفحص على قوائم العقوبات والأشخاص المعرضين سياسيًا', genirisk: 'مستوى المخاطر واليقظة الملائمة', geniaml: 'رصد العمليات غير الاعتيادية', genirevision: 'مراجعات مخططة حسب المخاطر' }
};
export const sectorOrder = ['bank', 'finance', 'fintech', 'insurance'];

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
    segMenu: { groups: {"kyc": "KYC", "kyb": "KYB"}, profile: ["Diligence", "Base du dossier", "Points de vigilance"], policy: "Selon la politique interne de la banque", filter: 'Filtrer par secteur', segment: 'Segment de clientèle', solutions: 'Solutions', soon: 'à venir',
      how: { bank: 'Comment GENI aide les banques', finance: 'Comment GENI aide les établissements financiers', fintech: 'Comment GENI aide les FinTech et le paiement', insurance: 'Comment GENI aide les assureurs', post: 'Comment GENI aide les services financiers postaux' },
      client: { tabs: ['Par client', 'Par module'], label: 'Type de client', sectors: 'Secteurs', policy: 'Pièces exactes selon la politique interne de l’établissement',
        groups: { kyc: ['KYC', 'personnes physiques'], kyb: ['KYB', 'personnes morales'] },
        see: { kyc: 'Voir un dossier KYC traité', kyb: 'Voir un dossier KYB traité', detail: 'Voir le détail sur la page Banques', segment: 'Voir le dossier de ce segment' },
        modules: { genikyc: 'Dossier et filtrage', geniocr: 'Lecture des pièces', genifraud: 'Pièces vérifiées', genirisk: 'Niveau de risque', geniaml: 'Surveillance des opérations', genirevision: 'Révision' },
        entries: [['kyc', 'particuliers', 'Particuliers', 'KYC', 'Identité, domicile, revenus', ['bank', 'finance', 'fintech', 'insurance']],
          ['kyc', 'occasionnels', 'Clients occasionnels', 'KYC à l’opération', 'Identité vérifiée à chaque opération', ['bank']],
          ['kyc', 'independants', 'Auto-entrepreneurs et commerçants', 'KYC + activité', 'Identité et justificatif d’activité', ['bank', 'finance', 'fintech']],
          ['kyb', 'societes', 'Sociétés', 'KYB complet', 'Statuts, registre du commerce, NIF, bénéficiaires effectifs', ['bank', 'finance', 'fintech', 'insurance']],
          ['kyb', 'associations', 'Associations', 'KYB adapté', 'Statuts, dirigeants, origine des fonds', ['bank']],
          ['kyb', 'correspondants', 'Correspondants bancaires', 'KYB financier', 'Agrément, actionnaires, dispositif LCB-FT', ['bank']]] },
      segments: {
        bank: [["Particuliers", "Comment GENI aide la banque de détail", [["Dossier KYC du particulier : identité, domicile, revenus", "genikyc"], ["Filtrage sanctions et PPE à l’ouverture", "geniscreen"], ["Lecture des pièces d’identité en arabe et en français", "geniocr"], ["Contrôle documentaire des pièces", "genifraud"], ["Niveau de risque du particulier", "genirisk"], ["Révisions en volume, selon le risque", "genirevision"], ["Opérations atypiques des particuliers", "geniaml"]], {"id": "particuliers", "group": "kyc", "diligence": "KYC", "base": "Identité vérifiée, adresse, activité ou revenus, filtrage sanctions et PPE", "vigilance": "PPE ou proche d’une PPE, pays à haut risque, opérations sans rapport avec le profil"}],
          ["Clients occasionnels", "Comment GENI aide la banque de détail", [["Identification à l’opération, sans ouverture de compte", "genikyc"], ["Filtrage avant l’exécution de l’opération", "geniscreen"], ["Pièce d’identité lue au guichet", "geniocr"], ["Contrôle de la pièce présentée", "genifraud"], ["Opérations répétées prises en compte dans le risque", "genirisk"], ["Opérations fractionnées repérées", "geniaml"]], {"id": "occasionnels", "group": "kyc", "diligence": "KYC à l’opération", "base": "Identité vérifiée à l’opération, au-delà du seuil fixé, filtrage sanctions et PPE", "vigilance": "Opérations fractionnées pour rester sous le seuil, opérations occasionnelles répétées"}],
          ["Auto-entrepreneurs et commerçants", "Comment GENI aide la banque des entreprises", [["Dossier du titulaire et de son activité", "genikyc"], ["Filtrage du titulaire", "geniscreen"], ["Registre du commerce et NIF lus sans ressaisie", "geniocr"], ["Registre du commerce vérifié auprès des sources officielles", "genifraud"], ["Risque lié à l’activité et aux espèces", "genirisk"], ["Révision au changement d’activité", "genirevision"], ["Encaissements comparés à l’activité déclarée", "geniaml"]], {"id": "independants", "group": "kyc", "diligence": "KYC + activité", "base": "Identité du titulaire, registre du commerce ou agrément, NIF, RIB, activité réelle, filtrage", "vigilance": "Activité à forte intensité d’espèces, activité réelle différente de celle déclarée"}],
          ["Sociétés", "Comment GENI aide la banque des entreprises", [["Dossier KYB : statuts, registre du commerce, NIF", "genikyc"], ["Bénéficiaires effectifs et chaîne de détention", "genikyc"], ["Filtrage de la société, des dirigeants et des bénéficiaires", "geniscreen"], ["Statuts et registre du commerce lus sans ressaisie", "geniocr"], ["Raison sociale et gérant vérifiés auprès des sources officielles", "genifraud"], ["Grille de risque entreprise et validation à plusieurs niveaux", "genirisk"], ["Révision au changement de dirigeant ou d’actionnaire", "genirevision"], ["Flux importants et pays à risque", "geniaml"]], {"id": "societes", "group": "kyb", "diligence": "KYB complet", "base": "Registre du commerce et statut, NIF, dirigeants, bénéficiaires effectifs à 25 % rapprochés du registre du CNRC, filtrage", "vigilance": "Sociétés écrans, structures en cascade, changement de dirigeant ou d’actionnaire, pays à haut risque"}],
          ["Associations", "Comment GENI aide la banque des entreprises", [["Dossier de l’association et de ses dirigeants", "genikyc"], ["Filtrage de l’association et de ses dirigeants", "geniscreen"], ["Statuts et preuve d’enregistrement lus", "geniocr"], ["Documents de l’association contrôlés", "genifraud"], ["Origine des fonds et zones d’activité dans le risque", "genirisk"], ["Révision au changement de dirigeants", "genirevision"], ["Dons en espèces et fonds venant de l’étranger", "geniaml"]], {"id": "associations", "group": "kyb", "diligence": "KYB adapté", "base": "Statuts, preuve d’enregistrement, dirigeants, origine des fonds et des dons, filtrage", "vigilance": "Fonds venant de l’étranger, dons en espèces, activité dans une zone à risque"}],
          ['Correspondants bancaires', 'Comment GENI aide la relation de correspondance bancaire', [['Dossier KYB du correspondant : agrément, actionnaires, dirigeants', 'genikyc'], ['Lecture des statuts et documents du correspondant', 'geniocr'], ['Contrôle des documents transmis par le correspondant', 'genifraud'], ['Filtrage du correspondant, de ses dirigeants et actionnaires', 'geniscreen'], ['Risque du pays et du dispositif LCB-FT du correspondant', 'genirisk'], ['Flux transitant par le compte de correspondance', 'geniaml'], ['Revue périodique de la relation de correspondance', 'genirevision']], {"id": "correspondants", "group": "kyb", "diligence": "KYB financier + questionnaire de diligence", "base": "Agrément, actionnariat, gouvernance, dispositif LCB-FT, présence physique, filtrage, accord de la direction", "vigilance": "Correspondance imbriquée, comptes utilisés par des tiers, pays non coopératif"}]],
        finance: [['Crédit-bail (leasing)', 'Comment GENI aide les sociétés de crédit-bail', [['Dossier de la société cliente et de ses associés', 'genikyc'], ['Pièces du dossier de financement vérifiées', 'genifraud'], ['Fournisseur de l’équipement filtré comme le client', 'geniscreen'], ['Risque du client et du bien financé', 'genirisk']]],
          ['Crédit spécialisé', 'Comment GENI aide le crédit spécialisé', [['Pièces lues et pré-remplies', 'geniocr'], ['Contrôle documentaire', 'genifraud'], ['Filtrage du client et des garants', 'geniscreen'], ['Une grille de risque commune aux équipes', 'genirisk']]]],
        fintech: [['Particuliers en ligne', 'Comment GENI aide les parcours en ligne', [['Lecture des pièces pendant le parcours', 'geniocr'], ['Contrôle documentaire à distance', 'genifraud'], ['Filtrage appelé par API', 'geniscreen'], ['Risque du client et du canal à distance', 'genirisk']]],
          ['Commerçants', 'Comment GENI aide l’affiliation des commerçants', [['Dossier du commerçant et registre du commerce', 'genikyc'], ['Bénéficiaires effectifs du commerce', 'genikyc'], ['Filtrage du commerçant et de ses dirigeants', 'geniscreen'], ['Surveillance des encaissements', 'geniaml']]]],
        insurance: [['Assurance vie', 'Comment GENI aide l’assurance vie', [['Souscripteur, assuré et bénéficiaire identifiés', 'genikyc'], ['Bénéficiaire filtré avant chaque règlement', 'geniscreen'], ['Rachats anticipés et changements de bénéficiaire', 'genirisk'], ['Pièces lues et vérifiées', 'geniocr']]],
          ['Assurance dommages', 'Comment GENI aide l’assurance dommages', [['Souscripteurs particuliers et entreprises', 'genikyc'], ['Représentants et bénéficiaires effectifs des sociétés', 'genikyc'], ['Filtrage à la souscription', 'geniscreen'], ['Grille de risque par type de contrat', 'genirisk'], ['Pièces contrôlées à la souscription', 'genifraud']]]]
      } },
    labels: { menuMore: 'Pour aller plus loin', menuMatrix: ['Quel module pour mon secteur ?', 'Le tableau croisé des 4 modules'], menuDiag: ['Autodiagnostic LCB-FT', '10 questions, résultat immédiat'], regulator: 'Autorité de contrôle', mapTitle: 'Ce que demandent les textes, ce que fait GENI', need: 'Obligation', answer: 'Module GENI',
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
        rows: [['Appliquer la procédure KYC commune et identifier les bénéficiaires effectifs', 'GeniKYC · GeniOCR'], ['Geler sans délai et renforcer la vigilance sur les PPE', 'GeniKYC'], ['Classer la clientèle selon l’auto-évaluation des risques', 'GeniRisk'], ['Réviser les dossiers selon le risque et surveiller les opérations', 'GeniRevision · GeniAML']],
        case: 'La conformité lance la campagne de révision de décembre sur l’ensemble du réseau. Les dossiers à risque élevé passent en premier, les retards apparaissent par agence, et chaque dossier actualisé garde la trace de ce qui a changé.' },
      finance: { regulator: 'Banque d’Algérie · Commission bancaire',
        rows: [['Identifier le client entreprise, ses représentants et ses bénéficiaires effectifs', 'GeniKYC'], ['Vérifier les pièces du dossier de financement', 'GeniOCR · GeniFraud'], ['Filtrer le client et les tiers (fournisseurs, débiteurs) sur les listes de sanctions', 'GeniKYC'], ['Classer le risque client selon la grille de l’établissement', 'GeniRisk']],
        case: 'Une SARL demande le leasing d’un engin de chantier. GeniKYC réunit les statuts, le registre du commerce et les associés à 25 % ou plus ; GeniKYC filtre aussi le fournisseur étranger de l’engin avant la signature.',
        legal: ['Services financiers d’Algérie Poste', 'Algérie Poste est un établissement public à caractère industriel et commercial (EPIC), et non une banque. Ses services financiers sont soumis aux obligations de vigilance fixées par la Banque d’Algérie, comme les établissements financiers : GENI s’y applique de la même façon.'] },
      fintech: { regulator: 'Banque d’Algérie',
        rows: [['Vérifier l’identité à distance à partir de documents fiables', 'GeniOCR · GeniFraud'], ['Filtrer chaque client à l’entrée en relation', 'GeniKYC'], ['Adapter la vigilance au risque du client et du canal à distance', 'GeniRisk'], ['Surveiller les opérations, y compris les indices liés aux actifs virtuels', 'GeniAML · feuille de route']],
        case: 'Un commerçant s’inscrit depuis son téléphone. GeniOCR lit sa carte d’identité et son registre du commerce, GeniFraud vérifie leur cohérence et GeniKYC le filtre : le dossier clair passe en validation, l’exception part chez l’analyste.' },
      insurance: { regulator: 'Commission de supervision des assurances · Conseil national des assurances',
        rows: [['Identifier le souscripteur, l’assuré, le bénéficiaire du contrat et les bénéficiaires effectifs', 'GeniKYC · GeniOCR'], ['Appliquer le gel et la vigilance renforcée aux PPE, à la souscription et avant tout règlement', 'GeniKYC'], ['Mener l’autoévaluation des risques et classer chaque client', 'GeniRisk'], ['Repérer les pièces incohérentes ou falsifiées, à la souscription comme au sinistre', 'GeniFraud']],
        case: 'Un contrat d’assurance vie est racheté six mois après sa souscription, et le versement est demandé vers un tiers. GeniKYC filtre le nouveau bénéficiaire, GeniRisk relève le niveau de risque, et l’analyste documente sa décision avant le règlement.',
        note: 'GENI a été conçu d’abord pour la procédure KYC bancaire. Pour un assureur, les pièces, les rôles (souscripteur, assuré, bénéficiaire, intermédiaire) et les règles sont paramétrés avec vos équipes.' },
      post: { regulator: 'Banque d’Algérie',
        rows: [['Identifier et vérifier chaque titulaire de compte', 'GeniKYC · GeniOCR'], ['Filtrer les clients et les bénéficiaires de transferts', 'GeniKYC'], ['Mettre à jour les dossiers anciens selon le risque', 'GeniRevision'], ['Surveiller les opérations au regard du profil', 'GeniAML · feuille de route']],
        case: 'La liste de l’ONU est mise à jour un matin. GeniKYC refiltre les titulaires de comptes et les bénéficiaires de transferts en attente ; les correspondances trouvées arrivent dans la file de l’analyste avant l’ouverture des bureaux.',
        note: 'Page d’illustration : GENI COMPLY n’annonce aucun partenariat avec Algérie Poste.',
        legal: ['Statut juridique', 'Algérie Poste est un établissement public à caractère industriel et commercial (EPIC), et non une banque. Ses services financiers forment une catégorie à part dans les textes LCB-FT de la Banque d’Algérie, distincte des banques et des établissements financiers, et soumise aux mêmes obligations de vigilance.'] }
    }
  },
  en: {
    segMenu: { groups: {"kyc": "KYC", "kyb": "KYB"}, profile: ["Due diligence", "File basics", "Points of attention"], policy: "According to the bank’s internal policy", filter: 'Filter by sector', segment: 'Customer segment', solutions: 'Solutions', soon: 'coming',
      how: { bank: 'How GENI helps banks', finance: 'How GENI helps financial institutions', fintech: 'How GENI helps FinTech and payments', insurance: 'How GENI helps insurers', post: 'How GENI helps postal financial services' },
      client: { tabs: ['By customer', 'By module'], label: 'Customer type', sectors: 'Sectors', policy: 'Exact documents according to the institution’s internal policy',
        groups: { kyc: ['KYC', 'natural persons'], kyb: ['KYB', 'legal persons'] },
        see: { kyc: 'See a KYC file processed', kyb: 'See a KYB file processed', detail: 'See the detail on the Banks page', segment: 'See this segment’s file' },
        modules: { genikyc: 'File and screening', geniocr: 'Document reading', genifraud: 'Documents checked', genirisk: 'Risk level', geniaml: 'Transaction monitoring', genirevision: 'Reviews' },
        entries: [['kyc', 'particuliers', 'Individuals', 'KYC', 'Identity, address, income', ['bank', 'finance', 'fintech', 'insurance']],
          ['kyc', 'occasionnels', 'Occasional customers', 'Transaction-based KYC', 'Identity verified at each transaction', ['bank']],
          ['kyc', 'independants', 'Self-employed and traders', 'KYC + activity', 'Identity and proof of activity', ['bank', 'finance', 'fintech']],
          ['kyb', 'societes', 'Companies', 'Full KYB', 'Articles, trade register, NIF, beneficial owners', ['bank', 'finance', 'fintech', 'insurance']],
          ['kyb', 'associations', 'Associations', 'Adapted KYB', 'Articles, officers, source of funds', ['bank']],
          ['kyb', 'correspondants', 'Correspondent banks', 'Financial KYB', 'Licence, shareholders, AML/CFT framework', ['bank']]] },
      segments: {
        bank: [["Individuals", "How GENI helps retail banking", [["Individual KYC file: identity, address, income", "genikyc"], ["Sanctions and PEP screening at account opening", "geniscreen"], ["ID documents read in Arabic and French", "geniocr"], ["Document checks", "genifraud"], ["Individual customer risk level", "genirisk"], ["High-volume reviews, by risk", "genirevision"], ["Unusual activity of individuals", "geniaml"]], {"id": "particuliers", "group": "kyc", "diligence": "KYC", "base": "Verified identity, address, occupation or income, sanctions and PEP screening", "vigilance": "PEP or close associate, high-risk country, transactions out of line with the profile"}],
          ["Occasional customers", "How GENI helps retail banking", [["Identification at the transaction, without an account", "genikyc"], ["Screening before the transaction is carried out", "geniscreen"], ["ID document read at the counter", "geniocr"], ["Check of the document presented", "genifraud"], ["Repeated transactions reflected in the risk", "genirisk"], ["Split transactions detected", "geniaml"]], {"id": "occasionnels", "group": "kyc", "diligence": "Transaction-based KYC", "base": "Identity verified at the transaction, above the set threshold, sanctions and PEP screening", "vigilance": "Transactions split to stay below the threshold, repeated occasional transactions"}],
          ["Self-employed and traders", "How GENI helps corporate banking", [["File of the owner and their business", "genikyc"], ["Screening of the owner", "geniscreen"], ["Trade register and NIF read without re-keying", "geniocr"], ["Trade register checked against official sources", "genifraud"], ["Risk linked to the activity and to cash", "genirisk"], ["Review when the activity changes", "genirevision"], ["Receipts compared with the declared activity", "geniaml"]], {"id": "independants", "group": "kyc", "diligence": "KYC + activity", "base": "Owner’s identity, trade register or licence, NIF, bank details (RIB), actual activity, screening", "vigilance": "Cash-intensive activity, actual activity different from the declared one"}],
          ["Companies", "How GENI helps corporate banking", [["KYB file: articles, trade register, tax ID", "genikyc"], ["Beneficial owners and ownership chain", "genikyc"], ["Screening of the company, directors and owners", "geniscreen"], ["Articles and trade register read without re-keying", "geniocr"], ["Company name and manager checked against official sources", "genifraud"], ["Corporate risk grid and multi-level approval", "genirisk"], ["Review on a change of director or shareholder", "genirevision"], ["Large flows and high-risk countries", "geniaml"]], {"id": "societes", "group": "kyb", "diligence": "Full KYB", "base": "Trade register and status, NIF, directors, beneficial owners at 25 % matched with the CNRC register, screening", "vigilance": "Shell companies, layered structures, change of director or shareholder, high-risk country"}],
          ["Associations", "How GENI helps corporate banking", [["File of the association and its officers", "genikyc"], ["Screening of the association and its officers", "geniscreen"], ["Articles and proof of registration read", "geniocr"], ["Association documents checked", "genifraud"], ["Source of funds and areas of activity in the risk", "genirisk"], ["Review when officers change", "genirevision"], ["Cash donations and funds from abroad", "geniaml"]], {"id": "associations", "group": "kyb", "diligence": "Adapted KYB", "base": "Articles, proof of registration, officers, source of funds and donations, screening", "vigilance": "Funds from abroad, cash donations, activity in a high-risk area"}],
          ['Correspondent banks', 'How GENI helps correspondent banking', [['KYB file of the correspondent: licence, shareholders, directors', 'genikyc'], ['Reading the correspondent’s articles and documents', 'geniocr'], ['Checking documents sent by the correspondent', 'genifraud'], ['Screening the correspondent, its directors and shareholders', 'geniscreen'], ['Country risk and the correspondent’s AML/CFT framework', 'genirisk'], ['Flows through the correspondent account', 'geniaml'], ['Periodic review of the correspondent relationship', 'genirevision']], {"id": "correspondants", "group": "kyb", "diligence": "Financial KYB + due diligence questionnaire", "base": "Licence, ownership, governance, AML/CFT framework, physical presence, screening, senior management approval", "vigilance": "Nested relationships, accounts used by third parties, non-cooperative country"}]],
        finance: [['Leasing', 'How GENI helps leasing companies', [['Client company and partners’ file', 'genikyc'], ['Financing file documents checked', 'genifraud'], ['Equipment supplier screened like the customer', 'geniscreen'], ['Risk of the customer and the financed asset', 'genirisk']]],
          ['Specialised lending', 'How GENI helps specialised lending', [['Documents read and pre-filled', 'geniocr'], ['Document checks', 'genifraud'], ['Screening of the customer and guarantors', 'geniscreen'], ['One risk grid across teams', 'genirisk']]]],
        fintech: [['Online individuals', 'How GENI helps online journeys', [['Documents read during the journey', 'geniocr'], ['Remote document checks', 'genifraud'], ['Screening called by API', 'geniscreen'], ['Customer and remote-channel risk', 'genirisk']]],
          ['Merchants', 'How GENI helps merchant onboarding', [['Merchant file and trade register', 'genikyc'], ['Beneficial owners of the business', 'genikyc'], ['Screening of the merchant and officers', 'geniscreen'], ['Monitoring of incoming payments', 'geniaml']]]],
        insurance: [['Life insurance', 'How GENI helps life insurance', [['Policyholder, insured and beneficiary identified', 'genikyc'], ['Beneficiary screened before each payment', 'geniscreen'], ['Early surrenders and beneficiary changes', 'genirisk'], ['Documents read and checked', 'geniocr']]],
          ['Non-life insurance', 'How GENI helps non-life insurance', [['Individual and corporate policyholders', 'genikyc'], ['Company representatives and beneficial owners', 'genikyc'], ['Screening at subscription', 'geniscreen'], ['Risk grid by contract type', 'genirisk'], ['Documents checked at subscription', 'genifraud']]]]
      } },
    labels: { menuMore: 'Go further', menuMatrix: ['Which module for my sector?', 'The 4-module cross-reference table'], menuDiag: ['AML/CFT self-assessment', '10 questions, instant result'], regulator: 'Supervisor', mapTitle: 'What the texts require, what GENI does', need: 'Obligation', answer: 'GENI module',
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
        rows: [['Apply the common KYC procedure and identify beneficial owners', 'GeniKYC · GeniOCR'], ['Freeze without delay and apply enhanced due diligence to PEPs', 'GeniKYC'], ['Rate customers according to the risk self-assessment', 'GeniRisk'], ['Review files by risk and monitor transactions', 'GeniRevision · GeniAML']],
        case: 'Compliance launches the December review campaign across the whole network. High-risk files go first, delays show by branch, and every updated file keeps a record of what changed.' },
      finance: { regulator: 'Bank of Algeria · Banking Commission',
        rows: [['Identify the business customer, its representatives and beneficial owners', 'GeniKYC'], ['Check the documents in the financing file', 'GeniOCR · GeniFraud'], ['Screen the customer and third parties (suppliers, debtors) against sanctions lists', 'GeniKYC'], ['Rate customer risk using the institution’s grid', 'GeniRisk']],
        case: 'A limited company applies to lease a piece of construction machinery. GeniKYC gathers the articles, trade register extract and shareholders holding 25% or more; GeniKYC also screens the machine’s foreign supplier before signing.',
        legal: ['Algérie Poste financial services', 'Algérie Poste is a public industrial and commercial undertaking (EPIC), not a bank. Its financial services are subject to the due-diligence obligations set by the Bank of Algeria, like financial institutions: GENI applies in the same way.'] },
      fintech: { regulator: 'Bank of Algeria',
        rows: [['Verify identity remotely from reliable documents', 'GeniOCR · GeniFraud'], ['Screen every customer at onboarding', 'GeniKYC'], ['Adapt due diligence to customer and remote-channel risk', 'GeniRisk'], ['Monitor transactions, including signs linked to virtual assets', 'GeniAML · roadmap']],
        case: 'A merchant signs up from a phone. GeniOCR reads the ID card and trade register extract, GeniFraud checks their consistency and GeniKYC screens the merchant: the clear file goes to approval, the exception goes to the analyst.' },
      insurance: { regulator: 'Insurance Supervision Commission · National Insurance Council',
        rows: [['Identify the policyholder, the insured, the contract beneficiary and beneficial owners', 'GeniKYC · GeniOCR'], ['Apply freezing and enhanced due diligence on PEPs, at underwriting and before any payment', 'GeniKYC'], ['Carry out the risk self-assessment and rate each customer', 'GeniRisk'], ['Spot inconsistent or forged documents at underwriting and at claim', 'GeniFraud']],
        case: 'A life policy is surrendered six months after it was taken out, with payment requested to a third party. GeniKYC screens the new beneficiary, GeniRisk raises the risk rating, and the analyst records the decision before payment.',
        note: 'GENI was designed first for the banking KYC procedure. For an insurer, documents, roles (policyholder, insured, beneficiary, intermediary) and rules are configured with your teams.' },
      post: { regulator: 'Bank of Algeria',
        rows: [['Identify and verify every account holder', 'GeniKYC · GeniOCR'], ['Screen customers and transfer beneficiaries', 'GeniKYC'], ['Update long-standing files by risk', 'GeniRevision'], ['Monitor transactions against the profile', 'GeniAML · roadmap']],
        case: 'The UN list is updated one morning. GeniKYC re-screens account holders and pending transfer beneficiaries; any matches reach the analyst’s queue before offices open.',
        note: 'Illustrative page: GENI COMPLY announces no partnership with Algérie Poste.',
        legal: ['Legal status', 'Algérie Poste is a public industrial and commercial establishment (EPIC), not a bank. In the Bank of Algeria’s AML/CFT texts, its financial services form a separate category, distinct from banks and financial institutions, and subject to the same due diligence obligations.'] }
    }
  },
  ar: {
    segMenu: { groups: {"kyc": "KYC", "kyb": "KYB"}, profile: ["العناية الواجبة", "أساس الملف", "نقاط اليقظة"], policy: "حسب السياسة الداخلية للبنك", filter: 'تصفية حسب القطاع', segment: 'شريحة العملاء', solutions: 'الحلول', soon: 'قادم',
      how: { bank: 'كيف يساعد GENI البنوك', finance: 'كيف يساعد GENI المؤسسات المالية', fintech: 'كيف يساعد GENI التكنولوجيا المالية والدفع', insurance: 'كيف يساعد GENI شركات التأمين', post: 'كيف يساعد GENI الخدمات المالية البريدية' },
      client: { tabs: ['حسب العميل', 'حسب الوحدة'], label: 'نوع العميل', sectors: 'القطاعات', policy: 'الوثائق الدقيقة حسب السياسة الداخلية للمؤسسة',
        groups: { kyc: ['KYC', 'الأشخاص الطبيعيون'], kyb: ['KYB', 'الأشخاص المعنويون'] },
        see: { kyc: 'شاهد معالجة ملف KYC', kyb: 'شاهد معالجة ملف KYB', detail: 'التفاصيل في صفحة البنوك', segment: 'ملف هذه الشريحة' },
        modules: { genikyc: 'الملف والتصفية', geniocr: 'قراءة الوثائق', genifraud: 'فحص الوثائق', genirisk: 'مستوى المخاطر', geniaml: 'مراقبة العمليات', genirevision: 'المراجعة' },
        entries: [['kyc', 'particuliers', 'الأفراد', 'KYC', 'الهوية والإقامة والدخل', ['bank', 'finance', 'fintech', 'insurance']],
          ['kyc', 'occasionnels', 'العملاء العرضيون', 'KYC عند العملية', 'التحقق من الهوية عند كل عملية', ['bank']],
          ['kyc', 'independants', 'المقاولون الذاتيون والتجار', 'KYC + النشاط', 'الهوية وإثبات النشاط', ['bank', 'finance', 'fintech']],
          ['kyb', 'societes', 'الشركات', 'KYB كامل', 'القانون الأساسي والسجل التجاري ورقم التعريف الجبائي والمستفيدون الفعليون', ['bank', 'finance', 'fintech', 'insurance']],
          ['kyb', 'associations', 'الجمعيات', 'KYB مكيَّف', 'القانون الأساسي والمسيّرون ومصدر الأموال', ['bank']],
          ['kyb', 'correspondants', 'البنوك المراسلة', 'KYB مالي', 'الاعتماد والمساهمون ومنظومة مكافحة تبييض الأموال', ['bank']]] },
      segments: {
        bank: [["الأفراد", "كيف يساعد GENI بنوك التجزئة", [["ملف KYC للفرد: الهوية والإقامة والدخل", "genikyc"], ["فحص العقوبات والأشخاص المعرّضين سياسيًا عند فتح الحساب", "geniscreen"], ["قراءة وثائق الهوية بالعربية والفرنسية", "geniocr"], ["فحص الوثائق", "genifraud"], ["مستوى مخاطر العميل الفرد", "genirisk"], ["مراجعات بأعداد كبيرة حسب المخاطر", "genirevision"], ["العمليات غير المعتادة للأفراد", "geniaml"]], {"id": "particuliers", "group": "kyc", "diligence": "KYC", "base": "هوية مُتحقَّق منها، العنوان، النشاط أو الدخل، فحص العقوبات والأشخاص المعرّضين سياسيًا", "vigilance": "شخص معرّض سياسيًا أو مقرّب منه، بلد عالي المخاطر، عمليات لا تتناسب مع الملف"}],
          ["العملاء العرضيون", "كيف يساعد GENI بنوك التجزئة", [["التعريف عند العملية دون فتح حساب", "genikyc"], ["الفحص قبل تنفيذ العملية", "geniscreen"], ["قراءة وثيقة الهوية في الشباك", "geniocr"], ["فحص الوثيقة المقدَّمة", "genifraud"], ["مراعاة العمليات المتكررة في المخاطر", "genirisk"], ["رصد العمليات المجزّأة", "geniaml"]], {"id": "occasionnels", "group": "kyc", "diligence": "KYC عند العملية", "base": "هوية يُتحقَّق منها عند العملية فوق العتبة المحددة، فحص العقوبات والأشخاص المعرّضين سياسيًا", "vigilance": "عمليات مجزّأة للبقاء تحت العتبة، عمليات عرضية متكررة"}],
          ["المقاولون الذاتيون والتجار", "كيف يساعد GENI بنوك المؤسسات", [["ملف صاحب النشاط ونشاطه", "genikyc"], ["فحص صاحب النشاط", "geniscreen"], ["قراءة السجل التجاري ورقم التعريف الجبائي دون إعادة إدخال", "geniocr"], ["التحقق من السجل التجاري لدى المصادر الرسمية", "genifraud"], ["مخاطر النشاط والتعامل النقدي", "genirisk"], ["مراجعة عند تغيّر النشاط", "genirevision"], ["مقارنة المقبوضات بالنشاط المصرَّح به", "geniaml"]], {"id": "independants", "group": "kyc", "diligence": "KYC + النشاط", "base": "هوية صاحب النشاط، السجل التجاري أو الاعتماد، رقم التعريف الجبائي، كشف الهوية البنكية، النشاط الفعلي، الفحص", "vigilance": "نشاط كثيف التعامل نقدًا، نشاط فعلي يختلف عن المصرَّح به"}],
          ["الشركات", "كيف يساعد GENI بنوك المؤسسات", [["ملف KYB: القانون الأساسي والسجل التجاري ورقم التعريف الجبائي", "genikyc"], ["المستفيدون الفعليون وسلسلة الملكية", "genikyc"], ["فحص الشركة والمسيّرين والمستفيدين", "geniscreen"], ["قراءة القانون الأساسي والسجل التجاري دون إعادة إدخال", "geniocr"], ["التحقق من التسمية والمسيّر لدى المصادر الرسمية", "genifraud"], ["شبكة مخاطر المؤسسات ومصادقة متعددة المستويات", "genirisk"], ["مراجعة عند تغيّر مسيّر أو مساهم", "genirevision"], ["التدفقات الكبيرة والبلدان عالية المخاطر", "geniaml"]], {"id": "societes", "group": "kyb", "diligence": "KYB كامل", "base": "السجل التجاري ووضعه، رقم التعريف الجبائي، المسيّرون، المستفيدون الفعليون بنسبة 25 % مقارنةً بسجل المركز الوطني للسجل التجاري، الفحص", "vigilance": "شركات واجهة، هياكل متسلسلة، تغيّر مسيّر أو مساهم، بلد عالي المخاطر"}],
          ["الجمعيات", "كيف يساعد GENI بنوك المؤسسات", [["ملف الجمعية ومسيّريها", "genikyc"], ["فحص الجمعية ومسيّريها", "geniscreen"], ["قراءة القانون الأساسي وإثبات التسجيل", "geniocr"], ["فحص وثائق الجمعية", "genifraud"], ["مصدر الأموال ومناطق النشاط في المخاطر", "genirisk"], ["مراجعة عند تغيّر المسيّرين", "genirevision"], ["التبرعات النقدية والأموال الواردة من الخارج", "geniaml"]], {"id": "associations", "group": "kyb", "diligence": "KYB مكيَّف", "base": "القانون الأساسي، إثبات التسجيل، المسيّرون، مصدر الأموال والتبرعات، الفحص", "vigilance": "أموال واردة من الخارج، تبرعات نقدية، نشاط في منطقة عالية المخاطر"}],
          ['البنوك المراسلة', 'كيف يساعد GENI علاقة المراسلة المصرفية', [['ملف KYB للبنك المراسل: الاعتماد والمساهمون والمسيّرون', 'genikyc'], ['قراءة القانون الأساسي ووثائق البنك المراسل', 'geniocr'], ['التحقق من الوثائق المرسلة من البنك المراسل', 'genifraud'], ['فحص البنك المراسل ومسيّريه ومساهميه', 'geniscreen'], ['مخاطر البلد ومنظومة مكافحة تبييض الأموال لدى المراسل', 'genirisk'], ['التدفقات عبر حساب المراسلة', 'geniaml'], ['المراجعة الدورية لعلاقة المراسلة', 'genirevision']], {"id": "correspondants", "group": "kyb", "diligence": "KYB مالي + استبيان العناية الواجبة", "base": "الاعتماد، المساهمون، الحوكمة، منظومة مكافحة تبييض الأموال، الوجود الفعلي، الفحص، موافقة الإدارة", "vigilance": "مراسلة متداخلة، حسابات يستعملها الغير، بلد غير متعاون"}]],
        finance: [['الاعتماد الإيجاري', 'كيف يساعد GENI شركات الاعتماد الإيجاري', [['ملف الشركة العميلة وشركائها', 'genikyc'], ['التحقق من وثائق ملف التمويل', 'genifraud'], ['فحص مورد المعدات كالعميل', 'geniscreen'], ['مخاطر العميل والأصل الممول', 'genirisk']]],
          ['القروض المتخصصة', 'كيف يساعد GENI القروض المتخصصة', [['قراءة الوثائق وتعبئتها مسبقًا', 'geniocr'], ['فحص الوثائق', 'genifraud'], ['فحص العميل والضامنين', 'geniscreen'], ['شبكة مخاطر موحدة بين الفرق', 'genirisk']]]],
        fintech: [['الأفراد عبر الإنترنت', 'كيف يساعد GENI المسارات الإلكترونية', [['قراءة الوثائق أثناء المسار', 'geniocr'], ['فحص الوثائق عن بُعد', 'genifraud'], ['فحص يُستدعى عبر API', 'geniscreen'], ['مخاطر العميل والقناة عن بُعد', 'genirisk']]],
          ['التجار', 'كيف يساعد GENI انضمام التجار', [['ملف التاجر والسجل التجاري', 'genikyc'], ['المستفيدون الفعليون من النشاط', 'genikyc'], ['فحص التاجر ومسيّريه', 'geniscreen'], ['مراقبة المقبوضات', 'geniaml']]]],
        insurance: [['التأمين على الحياة', 'كيف يساعد GENI التأمين على الحياة', [['تحديد المكتتب والمؤمَّن له والمستفيد', 'genikyc'], ['فحص المستفيد قبل كل دفع', 'geniscreen'], ['الاسترداد المبكر وتغيير المستفيد', 'genirisk'], ['قراءة الوثائق والتحقق منها', 'geniocr']]],
          ['تأمين الأضرار', 'كيف يساعد GENI تأمين الأضرار', [['المكتتبون الأفراد والمؤسسات', 'genikyc'], ['ممثلو الشركات ومستفيدوها الفعليون', 'genikyc'], ['الفحص عند الاكتتاب', 'geniscreen'], ['شبكة مخاطر حسب نوع العقد', 'genirisk'], ['فحص الوثائق عند الاكتتاب', 'genifraud']]]]
      } },
    labels: { menuMore: 'للمضيّ أبعد', menuMatrix: ['أي وحدة لقطاعي؟', 'الجدول المتقاطع للوحدات الأربع'], menuDiag: ['التشخيص الذاتي لمكافحة غسل الأموال', '10 أسئلة ونتيجة فورية'], regulator: 'سلطة الرقابة', mapTitle: 'ما تفرضه النصوص وما يقوم به GENI', need: 'الالتزام', answer: 'وحدة GENI',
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
        rows: [['تطبيق إجراء معرفة العميل الموحّد وتحديد المستفيدين الحقيقيين', 'GeniKYC · GeniOCR'], ['التجميد دون تأخير وتعزيز اليقظة تجاه الأشخاص المعرّضين سياسيًا', 'GeniKYC'], ['تصنيف العملاء وفق التقييم الذاتي للمخاطر', 'GeniRisk'], ['مراجعة الملفات حسب المخاطر ومراقبة العمليات', 'GeniRevision · GeniAML']],
        case: 'يطلق الامتثال حملة مراجعة ديسمبر على كامل الشبكة. تمر الملفات عالية المخاطر أولًا، ويظهر التأخر حسب الوكالة، ويحتفظ كل ملف محدَّث بأثر ما تغيّر.' },
      finance: { regulator: 'بنك الجزائر · اللجنة المصرفية',
        rows: [['تحديد العميل المؤسسة وممثليه ومستفيديه الحقيقيين', 'GeniKYC'], ['التحقق من مستندات ملف التمويل', 'GeniOCR · GeniFraud'], ['فحص العميل والأطراف الأخرى (الموردين، المدينين) على قوائم العقوبات', 'GeniKYC'], ['تصنيف مخاطر العميل وفق شبكة المؤسسة', 'GeniRisk']],
        case: 'تطلب شركة ذات مسؤولية محدودة إيجار آلية أشغال. يجمع GeniKYC القانون الأساسي والسجل التجاري والشركاء الذين يملكون 25% أو أكثر، ويفحص GeniKYC أيضًا المورّد الأجنبي للآلية قبل التوقيع.',
        legal: ['الخدمات المالية لبريد الجزائر', 'بريد الجزائر مؤسسة عمومية ذات طابع صناعي وتجاري، وليس بنكًا. وتخضع خدماته المالية لالتزامات اليقظة التي يحددها بنك الجزائر، شأنها شأن المؤسسات المالية: ويُطبَّق GENI عليها بالطريقة نفسها.'] },
      fintech: { regulator: 'بنك الجزائر',
        rows: [['التحقق من الهوية عن بُعد انطلاقًا من مستندات موثوقة', 'GeniOCR · GeniFraud'], ['فحص كل عميل عند بدء العلاقة', 'GeniKYC'], ['تكييف اليقظة مع مخاطر العميل والقناة عن بُعد', 'GeniRisk'], ['مراقبة العمليات بما فيها المؤشرات المرتبطة بالأصول الافتراضية', 'GeniAML · خارطة الطريق']],
        case: 'يسجّل تاجر من هاتفه. يقرأ GeniOCR بطاقة تعريفه وسجله التجاري، ويتحقق GeniFraud من اتساقهما، ويفحصه GeniKYC: يمر الملف الواضح إلى الاعتماد ويذهب الاستثناء إلى المحلل.' },
      insurance: { regulator: 'لجنة الإشراف على التأمينات · المجلس الوطني للتأمينات',
        rows: [['تحديد هوية المكتتب والمؤمَّن له والمستفيد من العقد والمستفيدين الحقيقيين', 'GeniKYC · GeniOCR'], ['تطبيق التجميد واليقظة المعزّزة تجاه الأشخاص المعرّضين سياسيًا عند الاكتتاب وقبل أي تسديد', 'GeniKYC'], ['إجراء التقييم الذاتي للمخاطر وتصنيف كل عميل', 'GeniRisk'], ['رصد المستندات المتناقضة أو المزوّرة عند الاكتتاب وعند الحادث', 'GeniFraud']],
        case: 'يُسترد عقد تأمين على الحياة بعد ستة أشهر من اكتتابه مع طلب الدفع لطرف ثالث. يفحص GeniKYC المستفيد الجديد، ويرفع GeniRisk مستوى المخاطر، ويوثّق المحلل قراره قبل التسديد.',
        note: 'صُمّم GENI أولًا لإجراء معرفة العميل المصرفي. وبالنسبة لشركة التأمين، تُضبط المستندات والأدوار (المكتتب، المؤمَّن له، المستفيد، الوسيط) والقواعد مع فرقك.' },
      post: { regulator: 'بنك الجزائر',
        rows: [['تحديد هوية كل صاحب حساب والتحقق منها', 'GeniKYC · GeniOCR'], ['فحص العملاء والمستفيدين من التحويلات', 'GeniKYC'], ['تحديث الملفات القديمة حسب المخاطر', 'GeniRevision'], ['مراقبة العمليات في ضوء الملف', 'GeniAML · خارطة الطريق']],
        case: 'تُحدَّث قائمة الأمم المتحدة ذات صباح. يعيد GeniKYC فحص أصحاب الحسابات والمستفيدين من التحويلات قيد الانتظار، وتصل التطابقات إلى قائمة عمل المحلل قبل فتح المكاتب.',
        note: 'صفحة توضيحية: لا تعلن GENI COMPLY عن أي شراكة مع بريد الجزائر.',
        legal: ['الوضع القانوني', 'بريد الجزائر مؤسسة عمومية ذات طابع صناعي وتجاري، وليس بنكًا. وتشكّل خدماته المالية فئة قائمة بذاتها في نصوص بنك الجزائر المتعلقة بمكافحة غسل الأموال وتمويل الإرهاب، متميزة عن البنوك والمؤسسات المالية، وتخضع لالتزامات اليقظة نفسها.'] }
    }
  }
};
