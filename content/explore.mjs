// Parcours « curiosité » : entrée par profil (accueil), autodiagnostic LCB-FT, visite guidée
// « Suivez un dossier », Centre de réponses, et bas de fiche produit (conformité, feuille de
// route, FAQ). Rendu dans scripts/explore.mjs, interactions dans public/assets/site.js.
export default {
  fr: {
    menus: {
      technology: { aside: 'Les schémas', items: [['technology', 'layers', 'Architecture cible, intégration par API et déploiement sur votre infrastructure.'], ['security', 'shield', 'Habilitations, journalisation, gouvernance de l’IA et localisation des données.'], ['privacy', 'lock', 'Traitement des données personnelles selon la loi n° 18-07.']],
        features: [['technology', 'architecture', 'grid', 'Vue d’ensemble de l’architecture', 'Canaux, plateforme GENI, sources externes'], ['security', 'roles', 'user', 'Qui fait quoi dans un dossier', 'Les trois lignes, de l’agence à l’audit']] },
      resources: { aside: 'À essayer', items: [['regulation', 'bank', 'Textes en vigueur, calendrier et cadre de référence de GENI COMPLY.'], ['answers', 'document', 'Toutes les questions sur la gamme, avec recherche au fil de la frappe.'], ['tour', 'search', 'Banque Corporate (KYB) : une SARL fictive traverse la gamme GENI en 7 étapes.']],
        features: [['diagnostic', '', 'chart', 'Autodiagnostic LCB-FT', '10 questions, résultat immédiat et modules utiles']] }
    },
    insurance: {"mapTitle": "Ce que demandent les textes du secteur, ce que fait GENI", "need": "Obligation", "answer": "Module GENI", "rows": [["Identifier et vérifier le souscripteur, l’assuré, le bénéficiaire du contrat et les bénéficiaires effectifs", "GeniKYC · GeniOCR"], ["Appliquer les mesures de gel et la vigilance renforcée aux PPE, à la souscription et avant tout règlement", "GeniKYC"], ["Mener l’autoévaluation des risques et classer chaque client", "GeniRisk"], ["Repérer les pièces incohérentes ou falsifiées à la souscription comme au sinistre", "GeniFraud"]], "case": ["Cas d’usage", "Un contrat d’assurance vie est racheté six mois après sa souscription, et le versement est demandé vers un tiers. GeniKYC filtre le nouveau bénéficiaire, GeniRisk relève le niveau de risque, et l’analyste documente sa décision avant le règlement."], "note": "GENI a été conçu d’abord pour la procédure KYC bancaire. Pour un assureur, les pièces, les rôles (souscripteur, assuré, bénéficiaire, intermédiaire) et les règles sont paramétrés avec vos équipes.", "refs": "Textes du secteur des assurances"},
    pages: {
      diagnostic: ['Autodiagnostic LCB-FT', 'Dix questions pour situer votre dispositif de vigilance et repérer vos priorités. Trois minutes, sans inscription.'],
      tour: ['Suivez un dossier', 'Banque Corporate (KYB). De l’agence à la révision : suivez l’ouverture de compte d’une SARL fictive et voyez chaque module GENI entrer en jeu.'],
      answers: ['Centre de réponses', 'Toutes les questions sur la gamme GENI, au même endroit. Tapez un mot, filtrez par sujet.']
    },
    profiles: {
      intro: ['Par où commencer ?', 'Choisissez votre point de départ', 'Chaque profil a ses questions. Prenez le chemin qui vous ressemble.'],
      cards: [
        ['diagnostic', 'chart', 'Responsable conformité', 'Où en est votre dispositif LCB-FT ? Faites le point en dix questions.', 'Faire l’autodiagnostic'],
        ['tour', 'search', 'Direction générale', 'Voyez en sept étapes comment un dossier traverse la gamme GENI.', 'Suivre un dossier'],
        ['technology', 'layers', 'DSI et sécurité', 'Architecture, hébergement, droits d’accès et journalisation.', 'Voir l’architecture'],
        ['answers', 'document', 'Une question précise ?', 'Listes filtrées, bénéficiaires effectifs, API… la réponse est peut-être déjà là.', 'Chercher une réponse']
      ]
    },
    diagnostic: {
      promise: '10 questions · 2 minutes · résultat immédiat', previous: 'Précédent', questionOf: 'Question {n} sur {total}',
      answers: [['Oui, systématiquement', 2], ['En partie', 1], ['Non', 0]],
      domains: [
        ['kyc', 'Connaissance client', ['genikyc'], 'Centraliser les dossiers et documenter les bénéficiaires effectifs donne une base solide à tout le dispositif.', [
          'Vos dossiers KYC et KYB sont-ils réunis dans un outil unique, partagé entre agences et conformité ?',
          'Identifiez-vous les bénéficiaires effectifs (25 % du capital ou des droits de vote) avec la chaîne de détention ?']],
        ['documents', 'Documents et fraude', ['geniocr', 'genifraud'], 'Lire les pièces sans ressaisie et contrôler leur cohérence réduit les erreurs et repère les falsifications.', [
          'Les données des pièces sont-elles extraites sans ressaisie manuelle ?',
          'La cohérence et l’authenticité des pièces sont-elles contrôlées de façon systématique ?']],
        ['screening', 'Filtrage', ['genikyc'], 'Le gel sans délai suppose un refiltrage à chaque mise à jour et des décisions motivées.', [
          'Votre clientèle est-elle refiltrée à chaque mise à jour des listes de l’ONU et de la liste nationale ?',
          'Chaque correspondance écartée est-elle motivée et conservée ?']],
        ['risk', 'Évaluation du risque', ['genirisk'], 'Une grille unique, versionnée et explicable rend chaque classement défendable devant l’inspection.', [
          'Toutes les agences appliquent-elles une même grille de risque, datée et versionnée ?',
          'Pouvez-vous expliquer, facteur par facteur, pourquoi un client est classé à risque élevé ?']],
        ['monitoring', 'Suivi continu', ['genirevision', 'geniaml'], 'Des révisions pilotées et une surveillance au regard du profil évitent les retards invisibles.', [
          'Les révisions sont-elles planifiées selon le niveau de risque, et les retards suivis ?',
          'Les opérations sont-elles surveillées au regard du profil attendu de chaque client ?']]
      ],
      levels: { good: 'Maîtrisé', mid: 'À consolider', low: 'Prioritaire' },
      submit: 'Voir mon résultat', reset: 'Recommencer', required: 'Répondez à toutes les questions pour voir le résultat.',
      progress: '{n} / {total} réponses',
      resultTitle: 'Votre résultat', overall: 'Niveau global', modules: 'Modules utiles',
      next: ['Aller plus loin', 'Un expert GENI peut reprendre ce résultat avec vous et le relier à vos procédures.'],
      privacy: 'Vos réponses restent dans votre navigateur : rien n’est envoyé ni enregistré.',
      noscript: 'Le calcul du résultat nécessite JavaScript. Vous pouvez aussi lire les questions et en parler avec nous.',
      disclaimer: 'Autodiagnostic indicatif : il ne remplace ni une évaluation formelle ni un avis juridique.'
    },
    tour: {
      step: 'Étape', previous: 'Précédent', next: 'Suivant', restart: 'Revoir depuis le début',
      intro: 'Banque Corporate (KYB) · SARL fictive · ouverture de compte', end: ['Le dossier est complet, validé et suivi.', 'Envie de voir ce parcours avec vos propres cas ?'],
      steps: [
        ['geniocr', 0, 'Les pièces arrivent en agence', 'Le chargé de clientèle numérise les statuts, l’extrait du registre du commerce, l’attestation NIF et la pièce d’identité du gérant. GeniOCR reconnaît chaque document.'],
        ['geniocr', 1, 'Les champs sont lus, en arabe et en français', 'Noms, dates et numéros sont extraits puis rapprochés entre les deux écritures. Un numéro peu lisible est signalé pour vérification.'],
        ['genifraud', 2, 'Une incohérence est repérée', 'La date de naissance du gérant diffère entre la pièce et le formulaire. GeniFraud explique le signal ; l’analyste demande une nouvelle pièce.'],
        ['geniscreen', 1, 'Le gérant et les associés sont filtrés', 'Un homonyme apparaît sur une liste. Date de naissance et nationalité départagent : la correspondance est faible, l’analyste la qualifie.'],
        ['genirisk', 0, 'Le risque est calculé et expliqué', 'Une activité d’import avec un pays partenaire à haut risque fait monter le score. Chaque facteur affiche sa contribution.'],
        ['genikyc', 1, 'La décision est validée et motivée', 'Le dossier passe de l’agence à la conformité, puis à la direction. Chaque étape garde son auteur, sa date et son motif.'],
        ['genikyc', 2, 'Le suivi est planifié', 'La prochaine revue est fixée selon le risque. Un changement d’actionnaire déclenchera une révision sans attendre.']
      ]
    },
    answers: {
      search: 'Rechercher une question', placeholder: 'Ex. liste nationale, API, arabe…', all: 'Tout', general: 'Questions générales',
      count: '{n} question(s)', empty: ['Aucune réponse pour cette recherche.', 'Posez votre question : un expert GENI vous répond.'], ask: 'Poser ma question',
      generalQs: [
        ['GENI convient-il aussi aux compagnies d’assurance ?', 'Oui. Depuis le règlement n° 01 de 2024 de la Commission de supervision des assurances, les assureurs ont des obligations de vigilance proches de celles des banques. Les rôles propres au secteur (souscripteur, assuré, bénéficiaire, intermédiaire) sont paramétrés avec vos équipes.'],
        ['Peut-on commencer par un seul module ?', 'Oui. La gamme est modulaire : un établissement peut démarrer par GeniKYC, puis ajouter les autres modules sur le même dossier client.'],
        ['GENI remplace-t-il l’analyste conformité ?', 'Non. Les moteurs proposent, contrôlent et expliquent ; les décisions restent prises par des personnes habilitées, et chaque action est journalisée.'],
        ['Où sont hébergées les données ?', 'En Algérie : la plateforme est hébergée par GENI en Algérie ou installée chez l’établissement. Les seuls échanges avec l’étranger concernent la récupération des listes internationales de sanctions (ONU, OFAC, UE, Royaume-Uni) ; le filtrage des clients se fait en Algérie, dans le respect de la loi n° 18-07 modifiée par la loi n° 25-11.'],
        ['Quelles données personnelles sont traitées ?', 'Celles qu’exigent les obligations de vigilance, dans le cadre de la loi n° 18-07 sur la protection des données personnelles.'],
        ['Comment GENI suit-il les évolutions réglementaires ?', 'Seuils, listes filtrées, grilles de risque et échéances sont paramétrables. La page Contexte réglementaire recense les textes suivis.'],
        ['Comment se déroule un projet ?', 'Il commence par un cadrage avec vos équipes conformité et informatique : périmètre, procédures, interfaces et droits d’accès.']
      ]
    },
    solutionsPage: {
      needs: ['Par besoin', 'Quel module pour quel besoin ?', 'Partez de la situation que vous voulez traiter : voici les modules qui s’enchaînent.'],
      needList: [
        ['Ouvrir le compte d’une société', 'Pièces, bénéficiaires effectifs, filtrage et niveau de risque dans un même dossier.', ['genikyc', 'geniocr', 'genirisk']],
        ['Vérifier un client contre les listes', 'Sanctions, liste nationale et PPE, puis une notation du risque qui en tient compte.', ['genikyc', 'genirisk']],
        ['Détecter une pièce falsifiée', 'Analyser le scan, vérifier la pièce auprès de sources officielles et expliquer chaque anomalie à l’analyste.', ['geniocr', 'genifraud']],
        ['Réviser les dossiers arrivés à échéance', 'Planifier selon le risque, mettre à jour les pièces et refiltrer le client.', ['genirevision', 'genikyc']],
        ['Préparer une inspection', 'Retrouver, dossier par dossier, les pièces, les contrôles et les décisions motivées.', ['genikyc', 'genirisk']]
      ],
      base: ['Socle commun', 'Ce que partagent tous les modules', 'Chaque module peut être déployé seul ; ensemble, ils s’appuient sur le même socle.'],
      baseList: [['layers', 'Dossier client unique', 'Tous les modules enrichissent le même dossier : aucune double saisie.'], ['document', 'Journal d’audit', 'Chaque action garde son auteur, sa date et son motif.'], ['user', 'Habilitations par rôle', 'Chacun voit et valide ce que son rôle autorise.'], ['grid', 'Intégration par API', 'Les modules se branchent sur vos outils, un par un ou ensemble.']],
      upcoming: 'à venir'
    },
    product: {
      complianceEyebrow: 'Conformité réglementaire', complianceTitle: 'Ce que la réglementation exige, ce que fait {product}',
      obligation: 'Obligation', response: 'Réponse de {product}',
      roadmapEyebrow: 'Feuille de route', roadmapTitle: 'Où en est {product}',
      stages: ['Conception', 'Développement', 'Pilote', 'Disponible'], states: { done: 'Terminé', current: 'En cours', next: 'À venir' },
      roadmapCta: 'Vos besoins orientent la feuille de route : parlons-en.',
      faqTitle: 'Vos questions sur {product}', faqAside: 'Une autre question ? Un expert vous répond.', faqAll: 'Toutes les questions',
      responses: {
        genikyc: ['Dossier unique avec représentants, bénéficiaires effectifs et révisions', 'Pièces, contrôles et décisions conservés avec auteur et date', 'Liste de pièces et circuit de validation selon le risque', 'Historique complet, prêt pour le contrôle interne'],
        geniocr: ['Lecture des pièces officielles avec niveau de confiance par champ', 'Préremplissage sans ressaisie, confirmation humaine sous le seuil de confiance', 'Valeur lue et valeur corrigée conservées, avec auteur et date', 'Accès par rôle et traçabilité des consultations'],
        genifraud: ['Analyse du scan et vérification auprès de sources officielles avant la validation du dossier', 'Contrôles croisés et indices de retouche expliqués', 'Conclusions motivées, versées au dossier', 'Signaux, champs concernés et conclusions conservés avec auteur et date'],
        geniscreen: ['Refiltrage du portefeuille à chaque mise à jour', 'Filtrage PPE, famille et proches associés', 'Listes OFAC, UE et Royaume-Uni', 'Motif et éléments consultés conservés pour chaque correspondance qualifiée'],
        genirisk: ['Grille de l’établissement, versionnée et datée', 'Facteurs PPE et pays à haut risque pondérés', 'Versions datées de la grille et réévaluation ciblée des dossiers', 'Dérogation avec motif, habilitation et historique'],
        genirevision: ['Révisions planifiées et événementielles', 'Fréquences selon le risque, chaque révision tracée', 'Historique des interventions et des validations de chaque révision'],
        geniaml: ['Alertes au regard du profil d’activité', 'Éléments regroupés, décision humaine de déclaration', 'Conclusion motivée et horodatée', 'Accès aux alertes et aux analyses limité selon les habilitations']
      }
    }
  },
  en: {
    menus: {
      technology: { aside: 'Diagrams', items: [['technology', 'layers', 'Target architecture, API integration and deployment on your infrastructure.'], ['security', 'shield', 'Access rights, logging, AI governance and data location.'], ['privacy', 'lock', 'Personal data processing under Law No. 18-07.']],
        features: [['technology', 'architecture', 'grid', 'Architecture overview', 'Channels, GENI platform, external sources'], ['security', 'roles', 'user', 'Who does what on a file', 'The three lines, from branch to audit']] },
      resources: { aside: 'Try it', items: [['regulation', 'bank', 'Texts in force, timeline and the GENI COMPLY reference framework.'], ['answers', 'document', 'Every question about the range, with search as you type.'], ['tour', 'search', 'Corporate banking (KYB): a fictional company moves through the GENI range in 7 steps.']],
        features: [['diagnostic', '', 'chart', 'AML/CFT self-assessment', '10 questions, instant result and relevant modules']] }
    },
    insurance: {"mapTitle": "What the sector’s texts require, what GENI does", "need": "Obligation", "answer": "GENI module", "rows": [["Identify and verify the policyholder, the insured, the contract beneficiary and beneficial owners", "GeniKYC · GeniOCR"], ["Apply freezing measures and enhanced due diligence on PEPs, at underwriting and before any payment", "GeniKYC"], ["Carry out the risk self-assessment and rate each customer", "GeniRisk"], ["Spot inconsistent or forged documents at underwriting and at claim", "GeniFraud"]], "case": ["Use case", "A life policy is surrendered six months after it was taken out, with payment requested to a third party. GeniKYC screens the new beneficiary, GeniRisk raises the risk rating, and the analyst records the decision before payment."], "note": "GENI was designed first for the banking KYC procedure. For an insurer, documents, roles (policyholder, insured, beneficiary, intermediary) and rules are configured with your teams.", "refs": "Insurance sector texts"},
    pages: {
      diagnostic: ['AML/CFT self-assessment', 'Ten questions to gauge your due diligence framework and spot your priorities. Three minutes, no sign-up.'],
      tour: ['Follow a file', 'Corporate banking (KYB). From branch to review: follow a fictional limited company opening an account and see each GENI module come into play.'],
      answers: ['Answer centre', 'Every question about the GENI range in one place. Type a word, filter by topic.']
    },
    profiles: {
      intro: ['Where to start?', 'Choose your starting point', 'Each role has its own questions. Take the path that fits you.'],
      cards: [
        ['diagnostic', 'chart', 'Head of compliance', 'Where does your AML/CFT framework stand? Find out in ten questions.', 'Take the self-assessment'],
        ['tour', 'search', 'Senior management', 'See in seven steps how a file moves through the GENI range.', 'Follow a file'],
        ['technology', 'layers', 'IT and security', 'Architecture, hosting, access rights and logging.', 'See the architecture'],
        ['answers', 'document', 'A specific question?', 'Screened lists, beneficial owners, API… the answer may already be here.', 'Find an answer']
      ]
    },
    diagnostic: {
      promise: '10 questions · 2 minutes · instant result', previous: 'Previous', questionOf: 'Question {n} of {total}',
      answers: [['Yes, systematically', 2], ['Partly', 1], ['No', 0]],
      domains: [
        ['kyc', 'Customer due diligence', ['genikyc'], 'Centralising files and documenting beneficial owners gives the whole framework a solid base.', [
          'Are your KYC and KYB files held in a single tool shared by branches and compliance?',
          'Do you identify beneficial owners (25% of capital or voting rights) along with the ownership chain?']],
        ['documents', 'Documents and fraud', ['geniocr', 'genifraud'], 'Reading documents without re-keying and checking their consistency reduces errors and catches forgeries.', [
          'Is document data extracted without manual re-keying?',
          'Are document consistency and authenticity checked systematically?']],
        ['screening', 'Screening', ['genikyc'], 'Freezing without delay requires re-screening after every update and justified decisions.', [
          'Is your customer base re-screened after every update of the UN and national lists?',
          'Is every dismissed match justified and kept on record?']],
        ['risk', 'Risk assessment', ['genirisk'], 'A single, versioned and explainable grid makes every rating defensible during inspections.', [
          'Do all branches apply the same dated, versioned risk grid?',
          'Can you explain, factor by factor, why a customer is rated high risk?']],
        ['monitoring', 'Ongoing monitoring', ['genirevision', 'geniaml'], 'Managed reviews and profile-based monitoring prevent hidden delays.', [
          'Are reviews scheduled by risk level, with delays tracked?',
          'Are transactions monitored against each customer’s expected profile?']]
      ],
      levels: { good: 'Under control', mid: 'To strengthen', low: 'Priority' },
      submit: 'See my result', reset: 'Start again', required: 'Answer every question to see the result.',
      progress: '{n} / {total} answered',
      resultTitle: 'Your result', overall: 'Overall level', modules: 'Relevant modules',
      next: ['Go further', 'A GENI expert can review this result with you and link it to your procedures.'],
      privacy: 'Your answers stay in your browser: nothing is sent or stored.',
      noscript: 'Calculating the result requires JavaScript. You can still read the questions and talk to us.',
      disclaimer: 'Indicative self-assessment: it does not replace a formal evaluation or legal advice.'
    },
    tour: {
      step: 'Step', previous: 'Previous', next: 'Next', restart: 'Start again',
      intro: 'Corporate banking (KYB) · fictional limited company · account opening', end: ['The file is complete, approved and monitored.', 'Want to see this journey with your own cases?'],
      steps: [
        ['geniocr', 0, 'Documents arrive at the branch', 'The relationship manager scans the articles of association, trade register extract, NIF certificate and the manager’s ID. GeniOCR recognises each document.'],
        ['geniocr', 1, 'Fields are read, in Arabic and French', 'Names, dates and numbers are extracted and matched across both scripts. A hard-to-read number is flagged for review.'],
        ['genifraud', 2, 'An inconsistency is spotted', 'The manager’s date of birth differs between the ID and the form. GeniFraud explains the signal; the analyst requests a new document.'],
        ['geniscreen', 1, 'The manager and shareholders are screened', 'A namesake appears on a list. Date of birth and nationality tell them apart: the match is weak and the analyst resolves it.'],
        ['genirisk', 0, 'Risk is scored and explained', 'An import activity with a high-risk partner country raises the score. Each factor shows its contribution.'],
        ['genikyc', 1, 'The decision is approved and justified', 'The file moves from the branch to compliance, then to management. Each step keeps its author, date and reason.'],
        ['genikyc', 2, 'Monitoring is scheduled', 'The next review is set by risk level. A change of shareholder will trigger a review without waiting.']
      ]
    },
    answers: {
      search: 'Search a question', placeholder: 'e.g. national list, API, Arabic…', all: 'All', general: 'General questions',
      count: '{n} question(s)', empty: ['No answer matches this search.', 'Ask your question: a GENI expert will reply.'], ask: 'Ask my question',
      generalQs: [
        ['Is GENI suitable for insurance companies too?', 'Yes. Since Regulation No. 01 of 2024 of the Insurance Supervision Commission, insurers have due diligence obligations close to those of banks. Sector-specific roles (policyholder, insured, beneficiary, intermediary) are configured with your teams.'],
        ['Can we start with a single module?', 'Yes. The range is modular: an institution can start with GeniKYC, then add other modules on the same customer file.'],
        ['Does GENI replace the compliance analyst?', 'No. The engines suggest, check and explain; decisions remain with authorised people, and every action is logged.'],
        ['Where is the data hosted?', 'In Algeria: the platform is hosted by GENI in Algeria or installed at the institution. The only exchanges abroad are retrieving the international sanctions lists (UN, OFAC, EU, United Kingdom); customer screening runs in Algeria, in line with Law No. 18-07 as amended by Law No. 25-11.'],
        ['What personal data is processed?', 'The data required by due diligence obligations, under Law No. 18-07 on personal data protection.'],
        ['How does GENI keep up with regulatory change?', 'Thresholds, screened lists, risk grids and due dates are configurable. The Regulatory context page lists the texts we follow.'],
        ['How does a project run?', 'It starts with scoping alongside your compliance and IT teams: scope, procedures, interfaces and access rights.']
      ]
    },
    solutionsPage: {
      needs: ['By need', 'Which module for which need?', 'Start from the situation you want to handle: here are the modules that work together.'],
      needList: [
        ['Open an account for a company', 'Documents, beneficial owners, screening and risk level in a single file.', ['genikyc', 'geniocr', 'genirisk']],
        ['Check a customer against the lists', 'Sanctions, national list and PEPs, then a risk rating that takes them into account.', ['genikyc', 'genirisk']],
        ['Detect a forged document', 'Analyse the scan, check the document against official sources and explain each anomaly to the analyst.', ['geniocr', 'genifraud']],
        ['Review files that are due', 'Schedule by risk, update documents and re-screen the customer.', ['genirevision', 'genikyc']],
        ['Prepare for an inspection', 'Retrieve, file by file, the documents, checks and reasoned decisions.', ['genikyc', 'genirisk']]
      ],
      base: ['Shared foundation', 'What every module shares', 'Each module can be deployed on its own; together, they rely on the same foundation.'],
      baseList: [['layers', 'Single customer file', 'Every module enriches the same file: no double entry.'], ['document', 'Audit trail', 'Every action keeps its author, date and reason.'], ['user', 'Role-based access', 'Everyone sees and approves what their role allows.'], ['grid', 'API integration', 'Modules plug into your tools, one by one or together.']],
      upcoming: 'coming'
    },
    product: {
      complianceEyebrow: 'Regulatory compliance', complianceTitle: 'What regulation requires, what {product} does',
      obligation: 'Obligation', response: '{product} response',
      roadmapEyebrow: 'Roadmap', roadmapTitle: 'Where {product} stands',
      stages: ['Design', 'Development', 'Pilot', 'Available'], states: { done: 'Done', current: 'In progress', next: 'Upcoming' },
      roadmapCta: 'Your needs shape the roadmap: let’s talk.',
      faqTitle: 'Your questions about {product}', faqAside: 'Another question? An expert will answer.', faqAll: 'All questions',
      responses: {
        genikyc: ['Single file with representatives, beneficial owners and reviews', 'Documents, checks and decisions kept with author and date', 'Document lists and approval workflow based on risk', 'Full history, ready for internal control'],
        geniocr: ['Official documents read with a confidence level per field', 'Prefilled fields with no re-keying, human confirmation below the confidence threshold', 'Read and corrected values kept, with author and date', 'Role-based access and traceable views'],
        genifraud: ['Scan analysis and check against official sources before the file is approved', 'Cross-checks and explained tampering signals', 'Reasoned conclusions added to the file', 'Signals, fields concerned and conclusions kept with author and date'],
        geniscreen: ['Portfolio re-screened after every update', 'PEP, family and close associate screening', 'OFAC, EU and UK lists', 'Reason and evidence kept for every reviewed match'],
        genirisk: ['The institution’s grid, versioned and dated', 'Weighted PEP and high-risk country factors', 'Dated grid versions and targeted reassessment of files', 'Overrides with a reason, authorisation and history'],
        genirevision: ['Scheduled and event-driven reviews', 'Frequencies by risk, every review logged', 'History of the actions and approvals of each review'],
        geniaml: ['Alerts against the activity profile', 'Elements gathered, human decision to report', 'Reasoned, time-stamped conclusion', 'Access to alerts and analyses restricted by role']
      }
    }
  },
  ar: {
    menus: {
      technology: { aside: 'المخططات', items: [['technology', 'layers', 'البنية المستهدفة والتكامل عبر API والنشر على بنيتك التحتية.'], ['security', 'shield', 'الصلاحيات والتسجيل وحوكمة الذكاء الاصطناعي وتوطين البيانات.'], ['privacy', 'lock', 'معالجة المعطيات الشخصية وفق القانون رقم 18-07.']],
        features: [['technology', 'architecture', 'grid', 'نظرة عامة على البنية', 'القنوات ومنصة GENI والمصادر الخارجية'], ['security', 'roles', 'user', 'من يفعل ماذا في الملف', 'الخطوط الثلاثة من الوكالة إلى التدقيق']] },
      resources: { aside: 'جرّب', items: [['regulation', 'bank', 'النصوص السارية والجدول الزمني والإطار المرجعي لـGENI COMPLY.'], ['answers', 'document', 'كل الأسئلة حول المجموعة مع بحث فوري.'], ['tour', 'search', 'بنوك المؤسسات (KYB): شركة افتراضية تعبر مجموعة GENI في 7 مراحل.']],
        features: [['diagnostic', '', 'chart', 'التشخيص الذاتي لمكافحة غسل الأموال', '10 أسئلة ونتيجة فورية ووحدات مفيدة']] }
    },
    insurance: {"mapTitle": "ما تفرضه نصوص القطاع وما يقوم به GENI", "need": "الالتزام", "answer": "وحدة GENI", "rows": [["تحديد هوية المكتتب والمؤمَّن له والمستفيد من العقد والمستفيدين الحقيقيين والتحقق منها", "GeniKYC · GeniOCR"], ["تطبيق تدابير التجميد واليقظة المعزّزة تجاه الأشخاص المعرّضين سياسيًا عند الاكتتاب وقبل أي تسديد", "GeniKYC"], ["إجراء التقييم الذاتي للمخاطر وتصنيف كل عميل", "GeniRisk"], ["رصد المستندات المتناقضة أو المزوّرة عند الاكتتاب وعند الحادث", "GeniFraud"]], "case": ["حالة استخدام", "يُسترد عقد تأمين على الحياة بعد ستة أشهر من اكتتابه مع طلب الدفع لطرف ثالث. يفحص GeniKYC المستفيد الجديد، ويرفع GeniRisk مستوى المخاطر، ويوثّق المحلل قراره قبل التسديد."], "note": "صُمّم GENI أولًا لإجراء معرفة العميل المصرفي. وبالنسبة لشركة التأمين، تُضبط المستندات والأدوار (المكتتب، المؤمَّن له، المستفيد، الوسيط) والقواعد مع فرقك.", "refs": "نصوص قطاع التأمين"},
    pages: {
      diagnostic: ['تشخيص ذاتي لمكافحة غسل الأموال وتمويل الإرهاب', 'عشرة أسئلة لتقييم منظومة اليقظة لديك وتحديد أولوياتك. ثلاث دقائق دون تسجيل.'],
      tour: ['تابع ملفًا', 'بنوك المؤسسات (KYB). من الوكالة إلى المراجعة: تابع فتح حساب لشركة افتراضية وشاهد تدخّل كل وحدة من GENI.'],
      answers: ['مركز الأجوبة', 'كل الأسئلة حول مجموعة GENI في مكان واحد. اكتب كلمة أو صفِّ حسب الموضوع.']
    },
    profiles: {
      intro: ['من أين تبدأ؟', 'اختر نقطة انطلاقك', 'لكل دور أسئلته. اختر المسار الذي يناسبك.'],
      cards: [
        ['diagnostic', 'chart', 'مسؤول الامتثال', 'أين تقف منظومتك لمكافحة غسل الأموال؟ اعرف ذلك في عشرة أسئلة.', 'ابدأ التشخيص الذاتي'],
        ['tour', 'search', 'الإدارة العامة', 'شاهد في سبع مراحل كيف يمر الملف عبر مجموعة GENI.', 'تابع ملفًا'],
        ['technology', 'layers', 'الإعلام الآلي والأمن', 'البنية، الاستضافة، صلاحيات الوصول والتسجيل.', 'اطّلع على البنية'],
        ['answers', 'document', 'سؤال محدد؟', 'القوائم المفحوصة، المستفيدون الحقيقيون، API… قد يكون الجواب هنا.', 'ابحث عن جواب']
      ]
    },
    diagnostic: {
      promise: '10 أسئلة · دقيقتان · نتيجة فورية', previous: 'السابق', questionOf: 'السؤال {n} من {total}',
      answers: [['نعم، بشكل منتظم', 2], ['جزئيًا', 1], ['لا', 0]],
      domains: [
        ['kyc', 'معرفة العميل', ['genikyc'], 'مركزة الملفات وتوثيق المستفيدين الحقيقيين يمنحان المنظومة كلها أساسًا متينًا.', [
          'هل تُجمع ملفات معرفة العميل والمؤسسة في أداة واحدة يتشاركها الوكالات والامتثال؟',
          'هل تحدّدون المستفيدين الحقيقيين (25% من رأس المال أو حقوق التصويت) مع سلسلة الملكية؟']],
        ['documents', 'المستندات والاحتيال', ['geniocr', 'genifraud'], 'قراءة المستندات دون إعادة إدخال والتحقق من اتساقها يقلّلان الأخطاء ويكشفان التزوير.', [
          'هل تُستخرج بيانات المستندات دون إعادة إدخال يدوي؟',
          'هل يُتحقق من اتساق المستندات وصحتها بشكل منتظم؟']],
        ['screening', 'الفحص', ['genikyc'], 'التجميد دون تأخير يقتضي إعادة الفحص بعد كل تحديث وقرارات معلَّلة.', [
          'هل يُعاد فحص العملاء بعد كل تحديث لقوائم الأمم المتحدة والقائمة الوطنية؟',
          'هل يُعلَّل كل تطابق مستبعد ويُحفظ؟']],
        ['risk', 'تقييم المخاطر', ['genirisk'], 'شبكة واحدة مؤرَّخة وقابلة للتفسير تجعل كل تصنيف قابلًا للدفاع عنه أمام التفتيش.', [
          'هل تطبّق جميع الوكالات شبكة مخاطر واحدة مؤرَّخة ومرقّمة النسخ؟',
          'هل يمكنكم تفسير سبب تصنيف عميل في المخاطر المرتفعة عاملًا بعامل؟']],
        ['monitoring', 'المتابعة المستمرة', ['genirevision', 'geniaml'], 'مراجعات مُدارة ومراقبة في ضوء ملف العميل تمنع التأخيرات الخفية.', [
          'هل تُخطَّط المراجعات حسب مستوى المخاطر ويُتابع التأخر فيها؟',
          'هل تُراقب العمليات في ضوء الملف المتوقع لكل عميل؟']]
      ],
      levels: { good: 'متحكَّم فيه', mid: 'يحتاج إلى تعزيز', low: 'أولوية' },
      submit: 'اعرض نتيجتي', reset: 'أعد من البداية', required: 'أجب عن جميع الأسئلة لعرض النتيجة.',
      progress: '{n} / {total} إجابات',
      resultTitle: 'نتيجتك', overall: 'المستوى العام', modules: 'الوحدات المفيدة',
      next: ['للمضيّ أبعد', 'يمكن لخبير من GENI مراجعة هذه النتيجة معك وربطها بإجراءاتك.'],
      privacy: 'تبقى إجاباتك في متصفحك: لا يُرسل شيء ولا يُحفظ.',
      noscript: 'يتطلب حساب النتيجة تفعيل JavaScript. يمكنك قراءة الأسئلة والتحدث إلينا.',
      disclaimer: 'تشخيص ذاتي إرشادي لا يحل محل تقييم رسمي ولا استشارة قانونية.'
    },
    tour: {
      step: 'المرحلة', previous: 'السابق', next: 'التالي', restart: 'أعد من البداية',
      intro: 'بنوك المؤسسات (KYB) · شركة افتراضية · فتح حساب', end: ['الملف مكتمل ومعتمد وتحت المتابعة.', 'هل تريد رؤية هذا المسار مع حالاتك الخاصة؟'],
      steps: [
        ['geniocr', 0, 'وصول المستندات إلى الوكالة', 'يمسح المكلّف بالعلاقة مع العملاء القانون الأساسي ومستخرج السجل التجاري وشهادة NIF ووثيقة هوية المسيّر، ويتعرّف GeniOCR على كل مستند.'],
        ['geniocr', 1, 'قراءة الحقول بالعربية والفرنسية', 'تُستخرج الأسماء والتواريخ والأرقام ثم تُطابَق بين الكتابتين، ويُنبَّه إلى رقم غير واضح للتحقق.'],
        ['genifraud', 2, 'رصد تباين', 'يختلف تاريخ ميلاد المسيّر بين الوثيقة والاستمارة. يشرح GeniFraud المؤشر ويطلب المحلل مستندًا جديدًا.'],
        ['geniscreen', 1, 'فحص المسيّر والشركاء', 'يظهر تشابه أسماء في إحدى القوائم، ويحسم تاريخ الميلاد والجنسية الأمر: التطابق ضعيف ويدرسه المحلل.'],
        ['genirisk', 0, 'حساب المخاطر وشرحها', 'يرفع نشاط استيراد مع بلد شريك عالي المخاطر الدرجة، ويُظهر كل عامل مساهمته.'],
        ['genikyc', 1, 'اعتماد القرار وتعليله', 'ينتقل الملف من الوكالة إلى الامتثال ثم إلى الإدارة، وتحتفظ كل مرحلة بصاحبها وتاريخها وتعليلها.'],
        ['genikyc', 2, 'تخطيط المتابعة', 'يُحدَّد موعد المراجعة التالية حسب المخاطر، وسيطلق تغيّر أحد المساهمين مراجعة دون انتظار.']
      ]
    },
    answers: {
      search: 'ابحث عن سؤال', placeholder: 'مثلًا: القائمة الوطنية، API، العربية…', all: 'الكل', general: 'أسئلة عامة',
      count: '{n} سؤال', empty: ['لا يوجد جواب لهذا البحث.', 'اطرح سؤالك وسيجيبك خبير من GENI.'], ask: 'اطرح سؤالي',
      generalQs: [
        ['هل يناسب GENI شركات التأمين أيضًا؟', 'نعم. منذ النظام رقم 01 لسنة 2024 للجنة الإشراف على التأمينات، أصبحت على شركات التأمين التزامات يقظة قريبة من التزامات البنوك. وتُضبط الأدوار الخاصة بالقطاع (المكتتب، المؤمَّن له، المستفيد، الوسيط) مع فرقك.'],
        ['هل يمكن البدء بوحدة واحدة؟', 'نعم. المجموعة معيارية: يمكن للمؤسسة البدء بـGeniKYC ثم إضافة الوحدات الأخرى على ملف العميل نفسه.'],
        ['هل يحل GENI محل محلل الامتثال؟', 'لا. تقترح المحركات وتتحقق وتشرح، وتبقى القرارات بيد أشخاص مؤهَّلين، وتُسجَّل كل عملية.'],
        ['أين تُستضاف البيانات؟', 'في الجزائر: تستضيف GENI المنصة في الجزائر أو تُثبَّت لدى المؤسسة. ويقتصر التبادل مع الخارج على استرجاع قوائم العقوبات الدولية (الأمم المتحدة، OFAC، الاتحاد الأوروبي، المملكة المتحدة)، ويتم فحص العملاء في الجزائر وفق القانون رقم 18-07 المعدّل بالقانون رقم 25-11.'],
        ['ما المعطيات الشخصية التي تُعالَج؟', 'تلك التي تقتضيها التزامات اليقظة، في إطار القانون رقم 18-07 المتعلق بحماية المعطيات الشخصية.'],
        ['كيف يواكب GENI التطورات التنظيمية؟', 'العتبات والقوائم المفحوصة وشبكات المخاطر والمواعيد قابلة للضبط، وتعرض صفحة الإطار التنظيمي النصوص المتابَعة.'],
        ['كيف يسير المشروع؟', 'يبدأ بتأطير مع فرق الامتثال والإعلام الآلي: النطاق والإجراءات والواجهات وصلاحيات الوصول.']
      ]
    },
    solutionsPage: {
      needs: ['حسب الحاجة', 'أي وحدة لأي حاجة؟', 'انطلق من الحالة التي تريد معالجتها: هذه هي الوحدات التي تعمل معًا.'],
      needList: [
        ['فتح حساب لشركة', 'المستندات والمستفيدون الحقيقيون والفحص ومستوى المخاطر في ملف واحد.', ['genikyc', 'geniocr', 'genirisk']],
        ['فحص عميل على القوائم', 'العقوبات والقائمة الوطنية والأشخاص المعرّضون سياسيًا، ثم تقييم مخاطر يأخذها في الحسبان.', ['genikyc', 'genirisk']],
        ['كشف مستند مزوّر', 'تحليل المسح الضوئي والتحقق من المستند لدى المصادر الرسمية وشرح كل تباين للمحلل.', ['geniocr', 'genifraud']],
        ['مراجعة الملفات التي حان أجلها', 'التخطيط حسب المخاطر وتحديث المستندات وإعادة فحص العميل.', ['genirevision', 'genikyc']],
        ['التحضير لتفتيش', 'استرجاع المستندات والضوابط والقرارات المعلّلة، ملفًا بملف.', ['genikyc', 'genirisk']]
      ],
      base: ['أساس مشترك', 'ما تتقاسمه كل الوحدات', 'يمكن نشر كل وحدة بمفردها؛ ومعًا تستند إلى الأساس نفسه.'],
      baseList: [['layers', 'ملف عميل موحّد', 'كل الوحدات تُثري الملف نفسه: لا إدخال مزدوج.'], ['document', 'سجل التدقيق', 'يحتفظ كل إجراء بصاحبه وتاريخه وسببه.'], ['user', 'صلاحيات حسب الدور', 'يرى كل شخص ويصادق على ما يسمح به دوره.'], ['grid', 'التكامل عبر API', 'تتصل الوحدات بأدواتكم، واحدة تلو الأخرى أو معًا.']],
      upcoming: 'قادم'
    },
    product: {
      complianceEyebrow: 'الامتثال التنظيمي', complianceTitle: 'ما يفرضه التنظيم وما يقوم به {product}',
      obligation: 'الالتزام', response: 'استجابة {product}',
      roadmapEyebrow: 'خارطة الطريق', roadmapTitle: 'أين وصل {product}',
      stages: ['التصميم', 'التطوير', 'مرحلة تجريبية', 'متاح'], states: { done: 'مكتمل', current: 'جارٍ', next: 'قادم' },
      roadmapCta: 'احتياجاتك توجّه خارطة الطريق: لنتحدث.',
      faqTitle: 'أسئلتك حول {product}', faqAside: 'سؤال آخر؟ يجيبك خبير.', faqAll: 'كل الأسئلة',
      responses: {
        genikyc: ['ملف واحد يضم الممثلين والمستفيدين الحقيقيين والمراجعات', 'حفظ المستندات والتحققات والقرارات مع صاحبها وتاريخها', 'قائمة مستندات ومسار اعتماد حسب المخاطر', 'سجل كامل جاهز للرقابة الداخلية'],
        geniocr: ['قراءة الوثائق الرسمية مع درجة ثقة لكل حقل', 'ملء تلقائي دون إعادة إدخال، وتأكيد بشري تحت عتبة الثقة', 'الاحتفاظ بالقيمة المقروءة والقيمة المصحّحة مع صاحبها وتاريخها', 'وصول حسب الدور وتتبّع الاطلاع'],
        genifraud: ['تحليل المسح الضوئي والتحقق لدى المصادر الرسمية قبل اعتماد الملف', 'تحقق متقاطع ومؤشرات تعديل مشروحة', 'استنتاجات معلَّلة تُضاف إلى الملف', 'الاحتفاظ بالمؤشرات والحقول المعنية والاستنتاجات مع صاحبها وتاريخها'],
        geniscreen: ['إعادة فحص المحفظة بعد كل تحديث', 'فحص المعرّضين سياسيًا وأسرهم والمقرّبين منهم', 'قوائم OFAC والاتحاد الأوروبي والمملكة المتحدة', 'الاحتفاظ بالسبب والعناصر المطّلع عليها لكل تطابق تمت دراسته'],
        genirisk: ['شبكة المؤسسة مؤرَّخة ومرقّمة النسخ', 'عوامل مرجّحة للمعرّضين سياسيًا والبلدان عالية المخاطر', 'نسخ مؤرَّخة من الشبكة وإعادة تقييم موجّهة للملفات', 'استثناء بسبب وصلاحية وسجل محفوظ'],
        genirevision: ['مراجعات مخطّطة وأخرى عند وقوع حدث', 'دورية حسب المخاطر وتسجيل كل مراجعة', 'سجل التدخلات والمصادقات لكل مراجعة'],
        geniaml: ['تنبيهات في ضوء ملف النشاط', 'تجميع العناصر وقرار بشري بالإخطار', 'استنتاج معلَّل ومؤرَّخ بالساعة', 'وصول إلى التنبيهات والتحليلات محصور حسب الصلاحيات']
      }
    }
  }
};
