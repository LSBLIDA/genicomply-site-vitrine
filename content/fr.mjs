export default {
  ui: {
    videoIa: { eyebrow: 'En une minute', title: 'L’IA dans GENI, en vidéo', text: 'Lina, l’assistante GENI, montre comment l’IA lit les pièces, signale ses doutes et explique ses signaux, pendant que vos équipes gardent la décision. Animation sans son, données fictives.', label: 'Vidéo : l’intelligence artificielle dans GENI', lang: '', transcript: 'Ce que montre la vidéo', steps: ['GeniOCR lit un extrait du registre du commerce, en français et en arabe, et en extrait les champs avec leur niveau de confiance.', 'Une valeur incertaine est signalée « à vérifier » ; l’analyste la corrige et la correction reste dans l’historique.', 'GeniFraud repère un écart de date entre deux pièces et explique le signal : source, niveau de confiance, proposition.', 'Le journal distingue les actions automatiques et humaines : la décision reste prise par une personne, avec son motif et sa date.'] },
    lina: { launch: 'Une question ? Lina vous guide', name: 'Lina', role: 'Assistante GENI', title: 'Lina, assistante GENI', close: 'Fermer', send: 'Envoyer', placeholder: 'Posez votre question…', label: 'Votre question',
      greeting: 'Bonjour, je suis Lina, l’assistante GENI. Je vous présente la gamme et je réponds à vos questions à partir des contenus du site. Que voulez-vous savoir ?',
      suggestions: ['Que fait GeniKYC ?', 'Où sont hébergées les données ?', 'Comment l’IA est-elle utilisée ?', 'Qu’est-ce qu’un bénéficiaire effectif ?'],
      notFound: 'Je n’ai pas trouvé de réponse précise dans le site. Le centre de réponses regroupe toutes les questions, et l’équipe peut vous répondre lors d’une démonstration.',
      more: 'Voir la page', also: 'Questions proches', answers: 'Centre de réponses', demo: 'Demander une démonstration',
      note: 'Assistante guidée : ses réponses viennent des pages du site. Elle ne donne pas de conseil juridique.',
      extra: [['Comment l’IA est-elle utilisée dans GENI ?', 'L’IA propose, vos équipes décident. GeniOCR lit les pièces en français et en arabe, GeniFraud repère les incohérences et explique chaque signal. Chaque résultat automatique montre sa source et son niveau de confiance ; chaque décision garde son auteur, son motif et sa date.', 'security'], ['Comment demander une démonstration ?', 'Présentez-nous vos priorités : nous vous montrons les parcours GENI qui y répondent, toujours avec des données fictives.', 'demo']] },
    video: { eyebrow: 'En une minute', title: 'GeniKYC en vidéo', text: 'Lina, l’assistante GENI, présente le parcours d’un dossier d’entreprise, de l’ouverture du compte à la prochaine révision. Animation sans son, données fictives.', label: 'Vidéo de présentation de GeniKYC', lang: '', transcript: 'Ce que montre la vidéo', steps: ['Aujourd’hui, le dossier est souvent éclaté : pièces en agence, validations par e-mail, échéances dans un tableur.', 'GeniKYC ouvre un dossier unique par client, en suivant la procédure KYC de la Banque d’Algérie.', 'Les pièces sont collectées et vérifiées ; la pièce manquante est signalée et les bénéficiaires effectifs sont identifiés.', 'Chaque décision a un auteur, un motif et une date : agence, conformité, puis direction selon le risque.', 'La prochaine révision est planifiée selon le niveau de risque, ou plus tôt si un événement survient.'] },
    skip: 'Aller au contenu', nav: 'Navigation principale', menu: 'Menu', language: 'Langue',
    home: 'Accueil', solutions: 'Solutions', sectors: 'Secteurs', technology: 'Technologie',
    resources: 'Ressources', about: 'À propos', contact: 'Contact', demo: 'Demander une démonstration',
    legal: 'Mentions légales', privacy: 'Politique de confidentialité', aiWatch: 'Veille : IA, données et cybersécurité', security: 'Sécurité et données',
    allSolutions: 'Toute la gamme', discover: 'Découvrir nos solutions', details: 'En savoir plus',
    product: 'Solution GENI', flagship: 'Solution phare', maturity: 'Statut de maturité',
    scope: 'Les fonctionnalités présentées décrivent le périmètre cible de la gamme, en cours de développement et d’industrialisation.',
    cta: 'Voyons par où commencer.', ctaText: 'Présentez-nous vos priorités : nous vous montrons les parcours GENI qui y répondent, toujours avec des données fictives.', ctaSteps: ['Vous nous écrivez', 'Un échange de cadrage', 'Une présentation adaptée'], ctaDiag: 'Faire l’autodiagnostic',
    footer: 'Liens utiles', rights: 'Tous droits réservés.', institution: 'GENI COMPLY',
    problem: 'Enjeux métier', features: 'Fonctionnalités', use: 'Cas d’usage',
    flow: 'Parcours illustratif', outcomes: 'Bénéfices attendus', integration: 'Architecture et intégration',
    faq: 'Questions fréquentes', related: 'Solutions associées', sources: 'Textes de référence',
    email: 'Ouvrir ma messagerie', copy: 'Copier l’adresse', copied: 'Adresse copiée',
    copyFailed: 'Sélectionnez l’adresse affichée pour la copier.', emailPending: 'L’adresse de contact sera affichée après validation.',
    emailSubject: 'Prise de contact — GENI COMPLY', demoSubject: 'Demande de démonstration — GENI COMPLY',
    demoBody: 'Bonjour,\n\nJe souhaite échanger sur une démonstration GENI.\n\nNom et fonction :\nÉtablissement et pays :\nSolutions qui m’intéressent :\nContexte :\n\nCordialement,',
    draft: 'Version de travail soumise à validation avant la mise en ligne.',
    empty: 'Aucune publication pour le moment.', category: 'Catégorie', all: 'Toutes', noMatches: 'Aucune publication dans cette catégorie.',
    updated: 'Publié le', notFound: 'Page introuvable', homepage: 'Retour à l’accueil',
    midCta: '{product} vous intéresse ? Présentez-nous vos parcours et vos contraintes.',
    sourcesNote: 'Liste indicative, qui ne constitue pas un avis juridique.', amlTitle: 'Volet LCB-FT', amlIntro: 'Les obligations auxquelles ce module répond :', regulationCta: 'Lire le contexte réglementaire'
  },
  families: {
    onboarding: ['Entrée en relation', 'Constituer un dossier complet : pièces, données extraites et contrôles documentaires.'],
    screening: ['Filtrage et risque', 'Confronter le client aux listes et lui attribuer un niveau de risque explicable.'],
    monitoring: ['Suivi continu', 'Tenir le dossier à jour et surveiller la relation dans la durée.']
  },
  status: { development: 'En développement', pilot: 'En phase pilote', demo: 'Disponible en démonstration', commercial: 'Commercialisable', upcoming: 'À venir' },
  categories: { kyc: 'KYC et KYB', aml: 'LCB-FT', banking: 'Conformité bancaire', ai: 'Intelligence artificielle', fraud: 'Fraude documentaire', privacy: 'Protection des données', regulation: 'Réglementation' },
  home: {
    eyebrow: 'RegTech · Conformité financière', title: 'Démontrez la maîtrise de vos risques.', hook: ['Dossiers complets.', 'Décisions motivées.', 'Conformité démontrée.'], accent: 'Une RegTech conçue pour la finance algérienne.',
    intro: 'Dossiers KYC, pièces en français et en arabe, filtrage, notation du risque et révisions : GENI COMPLY réunit ces contrôles dans des parcours traçables, où chaque décision reste revue et motivée par vos équipes.',
    market: 'Conçu à partir des besoins du marché algérien',
    sectors: ['Secteurs d’activité', 'Votre secteur. Vos textes. Vos contrôles.', 'Banques, établissements financiers, FinTech, assurances et services financiers postaux : chacun ses obligations, chacun son parcours.'],
    portfolio: ['Gamme GENI', 'Sept modules. Un seul dossier client.', 'De l’entrée en relation à la révision, chaque module couvre une étape du cycle de vie du client, seul ou avec les autres.'],
    numbers: { eyebrow: 'Estimation', title: 'Ce que GENI peut changer, en chiffres.', items: [['≈ 20 h', 'de saisie évitées chaque jour sur 100 dossiers d’entrée en relation'], ['2 au lieu de 4', 'analystes pour traiter 100 dossiers avant le cut-off de la journée'], ['29 à 42 h', 'gagnées à chaque échéance de révision (70 à 100 dossiers, risque faible, moyen et élevé)'], ['100 %', 'des dossiers contrôlés avec la même liste de pièces et la même grille de risque'], ['100 %', 'hébergé en Algérie, chez GENI ou dans vos locaux, selon la loi n° 18‑07']], note: 'Estimation indicative, pas un résultat mesuré. Hypothèses : 100 dossiers d’entrée en relation par jour ; 20 min de saisie et de contrôles manuels par dossier, contre 8 min de relecture avec GENI ; 70 à 100 révisions par échéance, 45 min par révision contre 20 min ; journée de 8 h. À ajuster avec vos propres volumes.' },
    introBlock: { eyebrow: 'KYC et LCB-FT', title: 'Connaître vos clients, de l’entrée en relation à la révision.', text: 'Mieux connaître vos clients, particuliers comme entreprises, et les personnes qui les contrôlent : c’est le point de départ de toute maîtrise du risque. GENI COMPLY réunit vos outils de connaissance client (KYC) et de lutte contre le blanchiment et le financement du terrorisme (LCB-FT) : collecte et vérification des pièces, filtrage des listes, évaluation du risque, révisions et, demain, surveillance des opérations. L’intelligence artificielle prépare les contrôles ; vos équipes gardent la décision.', label: 'Vidéo de présentation de GENI COMPLY', lang: '', transcript: 'Ce que montre la vidéo', steps: ['Le parcours d’un dossier client en cinq étapes : entrée en relation (GeniKYC, GeniOCR, GeniFraud), filtrage des listes (GeniScreen), évaluation du risque (GeniRisk), révisions (GeniRevision) et, bientôt, surveillance des opérations (GeniAML).', 'Un seul dossier client, chaque décision tracée : données en Algérie, français et arabe, décisions motivées par vos équipes.'] },
    benefits: { eyebrow: 'Ce que GENI change', title: 'Moins de ressaisie. Moins d’oublis. Plus de temps pour l’analyse.', intro: 'Les tâches répétitives passent à GENI ; vos analystes gardent les décisions.', note: 'Graphes illustratifs, sans chiffres : les mesures réelles viendront des premiers déploiements.', items: [
      ['scan', 'Moins d’erreurs de saisie', 'Les pièces sont lues par GeniOCR, pas ressaisies : l’analyste vérifie au lieu de recopier.', 'bars', [['Saisie manuelle', 100], ['Avec GENI : contrôle seul', 30]]],
      ['pulse', 'Des dossiers bouclés plus vite', 'Les contrôles s’enchaînent dans un seul parcours, sans allers-retours entre outils.', 'steps', [['Étapes séparées', 4], ['Un seul parcours', 1]]],
      ['search', 'Les alertes utiles d’abord', 'Chaque correspondance porte un score : les cas probables remontent en tête, les homonymes se lèvent plus vite.', 'bars', [['Correspondances', 100], ['À examiner en priorité', 35]]],
      ['calendar', 'Aucune révision oubliée', 'Chaque dossier a son échéance, calée sur son niveau de risque.', 'cal', 'Faites · à venir · planifiées']] },
    context: ['Contexte réglementaire', 'Hors de la liste grise : place à la preuve', 'Le GAFI a retiré l’Algérie de sa liste grise le 19 juin 2026. Le suivi se poursuit, et la Banque d’Algérie a fixé une procédure KYC commune. L’enjeu pour les établissements : démontrer, dossier par dossier, que les contrôles sont appliqués.'],
    contextPoints: ['Instruction n° 04-2026 : une procédure KYC unifiée', 'Lignes directrices 2025 : approche fondée sur les risques, PPE, pays à haut risque', 'Filtrage ONU et liste nationale (gel des fonds), plus OFAC, UE et Royaume-Uni', 'Bénéficiaires effectifs : seuil de référence de 25 % du GAFI et registre public du CNRC'],
    workflow: ['Cycle de vie client', 'Un même dossier, de l’entrée en relation à la révision', 'Explorez chaque étape pour voir quels modules sont appelés à intervenir.'],
    why: ['Notre approche', 'Une RegTech ancrée dans la réalité bancaire', 'Le projet s’appuie sur une expertise bancaire et une connaissance fine du marché algérien : ses textes, ses documents administratifs et ses langues.'],
    strengths: [
      ['Expertise bancaire', 'Des parcours conçus à partir du travail des équipes conformité et opérations.'],
      ['Contexte algérien', 'Des contrôles alignés sur la réglementation algérienne et les documents administratifs locaux.'],
      ['Français et arabe', 'Des parcours multilingues et une extraction des documents en français et en arabe.'],
      ['Règles configurables', 'Des circuits de validation et des paramètres de risque adaptés aux politiques internes.'],
      ['Architecture modulaire', 'Des modules intégrables par API, hébergés par GENI en Algérie ou installés chez l’établissement.'],
      ['Décisions traçables', 'Un historique des contrôles, de la revue humaine et du motif de chaque décision.']
    ],
    tech: ['Architecture et sécurité', 'L’IA propose. Vos équipes décident.', 'Chaque résultat automatique montre sa source et son niveau de confiance ; chaque décision garde son auteur, son motif et sa date.'],
    techPoints: ['Accès par rôle', 'Intégration par API', 'Journal d’audit', 'Données en Algérie'],
    techDemo: { title: 'Exemple · dossier KYC-1042', caption: 'Illustration · données fictives', rows: [['Signal', 'Date de naissance différente entre deux pièces', 'GeniFraud'], ['Confiance', '82 %', 82], ['Proposition', 'Demander une pièce complémentaire', ''], ['Décision', 'Analyste conformité · motif saisi', 'human'], ['Journal', 'Horodaté · 09:42', '']] },
    partnership: ['Expertise et partenariat', 'Le métier et la technologie, réunis.', 'GENI COMPLY connaît le travail des équipes conformité ; Tadjeddine & Partners conçoit et fait évoluer la gamme.'],
    partnerRoles: [['Métier', 'Expertise métier bancaire', ['Parcours conçus à partir du travail réel des équipes conformité et opérations', 'Lecture des textes algériens et des attentes des inspections', 'Cas d’usage qualifiés avec les équipes métier']], ['Technologie', 'Expertise technologique, réglementaire et d’édition de logiciels', ['Architecture et développement de la gamme', 'Sécurité et protection des données dès la conception', 'Industrialisation et évolution des modules']]],
    partnerResult: 'La gamme GENI : sept modules conçus pour le cadre algérien',
    insights: ['Ressources', 'Ce qui change, en clair.', 'Les dernières évolutions de la réglementation, et des repères pour agir.'],
    insightsMore: { all: 'Toute la veille réglementaire', also: 'Pour aller plus loin', links: [['glossaire', 'Glossaire LCB-FT', '26 termes expliqués en une ou deux phrases'], ['fiches', 'Fiches pratiques', 'L’essentiel d’une obligation en une page']] }
  },
  sectors: {
    bank: ['Banques', 'Structurer la connaissance client et les révisions KYC dans les réseaux bancaires.'],
    finance: ['Établissements financiers', 'Harmoniser les contrôles documentaires et l’évaluation du risque client.'],
    fintech: ['FinTech et paiement', 'Préparer des parcours d’entrée en relation numérique intégrables par API.'],
    insurance: ['Assurances', 'Appliquer aux souscripteurs et bénéficiaires de contrats les nouvelles exigences de la CSA.'],
    payment: ['Services de paiement', 'Adapter la collecte et les contrôles à chaque type de client ou commerçant.']
  },
  workflow: [
    ['Collecte des documents', 'Rassembler les pièces attendues, identifier les éléments manquants et tenir un dossier par relation.'],
    ['Extraction des informations', 'Préremplir les champs à partir des pièces et soumettre les valeurs incertaines à vérification.'],
    ['Contrôle documentaire', 'Comparer les informations entre pièces et transmettre les anomalies à un analyste.'],
    ['Filtrage', 'Interroger les listes retenues par l’établissement et qualifier les correspondances potentielles.'],
    ['Notation du risque', 'Appliquer une grille paramétrée et présenter les facteurs ayant contribué au résultat.'],
    ['Validation du dossier', 'Acheminer le dossier vers le niveau de validation approprié et conserver les motifs de décision.'],
    ['Surveillance des échéances', 'Prioriser les dossiers à revoir selon leur échéance et les événements signalés.'],
    ['Révision KYC', 'Actualiser les pièces, les vérifications et le niveau de risque, puis conserver l’historique.']
  ],
  pages: {
    solutions: ['Nos solutions', 'Une gamme modulaire pour organiser la connaissance client, les contrôles documentaires, le filtrage et l’analyse du risque.'],
    sectors: ['Secteurs d’activité', 'Des parcours pensés pour des organisations qui doivent concilier expérience client, maîtrise opérationnelle et traçabilité des décisions.'],
    bank: ['Secteur bancaire', 'Aider les équipes front-office et conformité à partager une vision claire des dossiers clients.', [
      ['Entrée en relation', 'Préparer des listes de pièces distinctes selon le segment, de la personne physique à la société avec bénéficiaires effectifs.'],
      ['Révisions à l’échelle du réseau', 'Organiser les campagnes et traiter en priorité les dossiers en retard ou modifiés par un événement.'],
      ['Contrôle et validation', 'Documenter le passage de la collecte en agence à la validation et à la revue par les équipes habilitées.']]],
    finance: ['Établissements financiers', 'Donner aux équipes financement une vue structurée des pièces, des contrôles et des décisions relatives au risque client.', [
      ['Dossiers d’entreprise', 'Structurer l’identification des représentants et des bénéficiaires effectifs dans des parcours de financement.'],
      ['Contrôles homogènes', 'Mettre en cohérence les pièces d’un dossier et orienter les écarts vers les personnes chargées de les examiner.'],
      ['Réévaluation', 'Identifier les changements significatifs et conserver l’historique des validations et des révisions.']]],
    fintech: ['FinTech et services de paiement', 'Préparer la vérification des dossiers de particuliers et de commerçants dans des parcours numériques.', [
      ['Intégration au parcours', 'Étudier des points d’intégration API pour transmettre les pièces et recueillir les résultats utiles à la décision.'],
      ['Gestion des exceptions', 'Orienter vers la revue humaine les pièces de qualité insuffisante ou les correspondances ambiguës.'],
      ['Suivi des dossiers', 'Conserver une piste de contrôle et prévoir la révision des profils, y compris pour les commerçants.']]],
    insurance: ['Assurances', 'Depuis 2024, les assureurs ont leur propre cadre LCB-FT. GENI les aide à identifier souscripteurs et bénéficiaires, filtrer les listes et classer les risques, avec un paramétrage adapté au secteur.', [
      ['Souscription', 'Identifier le souscripteur, l’assuré et le bénéficiaire du contrat, ainsi que les bénéficiaires effectifs d’une personne morale.'],
      ['Points de vigilance', 'Rachat anticipé d’un contrat d’assurance vie, primes payées en espèces, changement de bénéficiaire, contrats souscrits via un courtier ou un agent.'],
      ['Sinistres et contrôles', 'Vérifier les pièces d’un dossier de sinistre et filtrer le bénéficiaire avant le règlement.']]],
    technology: ['Technologie et architecture', 'Une architecture cible modulaire, conçue pour s’intégrer aux systèmes d’information des établissements.', [
      ['Intelligence documentaire', 'L’OCR et l’extraction structurent les données des pièces locales, en français et en arabe. Les champs incertains sont signalés puis confirmés par un analyste.'],
      ['Intégration et modularité', 'Chaque moteur GENI est conçu pour s’intégrer par API aux outils d’entrée en relation et de gestion des dossiers. Contrats d’interface, volumes et délais sont définis avec chaque établissement.'],
      ['Modes de déploiement', 'Deux options : hébergement par GENI en Algérie, ou installation sur l’infrastructure de l’établissement. Prérequis, responsabilités d’exploitation et plan de reprise sont fixés avec ses équipes.']]],
    security: ['Sécurité et protection des données', 'Les principes de sécurité, de protection des données et de gouvernance de l’IA qui guident la conception de la gamme GENI.', [
      ['Accès et séparation des rôles', 'Habilitations par rôle et séparation entre préparation, validation et contrôle du dossier, dans l’esprit du modèle des trois lignes : opérations, conformité, audit interne. Personne ne valide seul ce qu’il a préparé.'],
      ['Traçabilité des opérations', 'Les traitements sont journalisés : qui a consulté ou modifié un dossier, quand et sur quelle base. L’origine de chaque résultat automatique reste identifiable.'],
      ['Gouvernance de l’IA', 'L’IA propose, l’analyste décide. Chaque résultat automatique indique sa source et son niveau de confiance, aucune décision défavorable au client n’est prise sans revue humaine, et les règles et modèles utilisés sont versionnés.'],
      ['Cybersécurité', 'GENI s’insère dans le dispositif de sécurité des systèmes d’information de l’établissement ; pour les organismes publics, celui de la structure prévue par le décret présidentiel n° 26-07 du 7 janvier 2026.'],
      ['Continuité', 'Sauvegardes, plan de reprise et responsabilités d’exploitation sont fixés avec chaque établissement, selon le mode de déploiement retenu.'],
      ['Revue et qualification', 'Les contrôles sensibles restent soumis à la revue des équipes habilitées. Les mesures de sécurité sont qualifiées avec chaque établissement, selon son contexte et ses exigences.']]],
    resources: ['Ressources et actualités', 'Parcours, fiches pratiques et veille réglementaire algérienne et internationale : de quoi comprendre vos obligations et voir ce qui a changé.'],
    regulation: ['Contexte réglementaire', 'Les textes algériens qui structurent la connaissance client et la LCB-FT, et ce qu’ils impliquent pour les équipes conformité.'],
    about: ['À propos de GENI COMPLY', 'GENI COMPLY conçoit des solutions technologiques pour la conformité bancaire et financière. GENI est la marque principale de sa gamme.', [
      ['Notre point de départ', 'Le marché algérien guide la conception des parcours, le choix des documents d’étude et l’approche multilingue. Notre ambition est d’adapter progressivement la gamme à d’autres marchés africains et internationaux.'],
      ['Développement de la gamme', 'La gamme est en cours de développement et d’industrialisation. Les échanges métiers servent à qualifier les cas d’usage, les prérequis d’intégration et les étapes de validation.']]],
    contact: ['Contact', 'Parlons de vos besoins en conformité, de l’intégration à votre système d’information ou d’une collaboration avec GENI COMPLY.'],
    demo: ['Demande de démonstration', 'Présentez votre établissement, les modules qui vous intéressent et les étapes métier que vous souhaitez examiner. Le format de l’échange dépendra de la maturité des solutions concernées.', [
      ['Préparer votre message', 'Indiquez votre nom, votre fonction, votre établissement, votre pays et les modules concernés. Un bref résumé du besoin suffit pour un premier échange.'],
      ['Protéger vos données', 'Évitez les pièces d’identité, les dossiers clients et les informations bancaires ou confidentielles. Le bouton ouvre votre messagerie et vous laisse relire le message avant de l’envoyer.']]],
    legal: ['Mentions légales', 'Informations relatives à l’édition et à l’hébergement du site GENI COMPLY.', [
      ['Éditeur et hébergement', 'Les mentions définitives préciseront l’entité éditrice, ses identifiants, son adresse, la personne responsable de la publication et les coordonnées de l’hébergeur.'],
      ['Contenus et illustrations', 'Le site présente les objectifs de développement de la gamme GENI. Les données des tableaux de bord et scénarios sont fictives.']]],
    privacy: ['Politique de confidentialité', 'Cette notice concerne la visite du site statique et les échanges initiés par email.', [
      ['Visite du site', 'Le site ne contient ni formulaire ni traceur publicitaire. Le serveur d’hébergement peut enregistrer des informations techniques. La configuration effective des journaux et leur durée de conservation restent à valider.'],
      ['Correspondance', 'Les liens email ouvrent votre logiciel de messagerie. Si vous envoyez un message, son contenu et vos coordonnées pourront être utilisés pour répondre à votre demande. Évitez les informations bancaires et les pièces d’identité.'],
      ['Cadre et contact', 'La version définitive précisera le responsable du traitement, le contact pour les demandes relatives aux données, les finalités, les destinataires, les durées et les éventuels transferts. La revue prend en compte la loi algérienne n° 18-07 modifiée et complétée par la loi n° 25-11, ainsi que le RGPD dans son champ d’application.']]]
  },
  aml: {
    genikyc: ['Identifier et vérifier le client, son représentant et ses bénéficiaires effectifs avant l’entrée en relation et pendant toute sa durée', 'Conserver les pièces et la trace des vérifications', 'Adapter la vigilance au niveau de risque du client', 'Documenter les contrôles dans le dispositif de contrôle interne'],
    geniocr: ['Vérifier l’identité à partir de documents fiables', 'Garantir l’exactitude des informations du dossier', 'Conserver la trace des vérifications', 'Protéger les données personnelles traitées dans les dossiers'],
    genifraud: ['Vérifier l’identité à partir de documents fiables', 'Détecter les pièces incohérentes ou falsifiées lors de la vérification d’identité', 'Documenter les anomalies et, si nécessaire, étayer une déclaration de soupçon à la CTRF', 'Conserver la trace des vérifications'],
    geniscreen: ['Appliquer sans délai les mesures de gel aux personnes et entités inscrites sur les listes de l’ONU et la liste nationale', 'Identifier les personnes politiquement exposées et appliquer une vigilance renforcée', 'Filtrer les listes appliquées par les correspondants étrangers : OFAC, Union européenne, Royaume-Uni', 'Conserver la trace des vérifications'],
    genirisk: ['Classer chaque client selon l’auto-évaluation des risques de l’établissement', 'Renforcer les mesures pour les PPE et les pays à haut risque', 'Documenter l’évaluation et la mettre à jour quand le profil change', 'Conserver la trace des décisions'],
    genirevision: ['Tenir à jour les informations du client pendant toute la relation', 'Réviser plus souvent les clients à risque élevé et tracer chaque révision', 'Conserver la trace des vérifications'],
    geniaml: ['Surveiller les opérations au regard du profil du client', 'Déclarer à la CTRF les opérations suspectes, selon les procédures de l’établissement', 'Conserver la trace de l’analyse', 'Garder confidentielle la déclaration de soupçon : ne pas en informer le client (loi n° 05-01)']
  },
  demoSteps: ['Comment se déroule l’échange', [
    ['Vous nous écrivez', 'Présentez votre établissement, vos priorités et les modules qui vous intéressent, sans joindre de données clients.'],
    ['Un premier échange de cadrage', 'Nous revenons vers vous pour comprendre vos parcours actuels, vos contraintes réglementaires et votre système d’information.'],
    ['Une présentation adaptée', 'Selon la maturité de chaque module : parcours illustratifs, maquettes ou démonstration, toujours avec des données fictives.']]],
  regulation: {
    brief: ['L’Algérie en bref', [
      ['Autorités de contrôle', 'Banque d’Algérie et Commission bancaire (banques, établissements financiers, services financiers d’Algérie Poste) · Commission de supervision des assurances'],
      ['Cellule de renseignement financier', 'CTRF : reçoit et analyse les déclarations de soupçon'],
      ['Protection des données', 'ANPDP · loi n° 18-07 modifiée par la loi n° 25-11'],
      ['Textes clés', 'Loi n° 05-01 modifiée · règlement n° 24-03 · instruction KYC n° 04-2026'],
      ['Statut GAFI', 'Sortie de la liste grise le 19 juin 2026 · suivi par le GAFIMOAN']
    ]],
    watchLink: 'Toute la veille réglementaire, avec les échéances à venir',
    asOf: 'Synthèse à jour au 3 décembre 2026',
    timelineIntro: ['Chronologie', 'Un cadre profondément renforcé depuis 2023', 'Lois, décrets et textes de la Banque d’Algérie se sont succédé pendant la période de surveillance renforcée du GAFI.'],
    timeline: [
      ['Février 2023', 'La loi n° 23-01 modifie et complète la loi n° 05-01 relative à la prévention et à la lutte contre le blanchiment d’argent et le financement du terrorisme.'],
      ['Juin 2023', 'La loi n° 23-09 portant loi monétaire et bancaire remplace l’ordonnance n° 03-11 relative à la monnaie et au crédit. Le règlement n° 11-08 sur le contrôle interne des banques reste la référence du dispositif de contrôle.'],
      ['Juillet 2023', 'Le GAFIMOAN publie le rapport d’évaluation mutuelle de l’Algérie (12 juillet), fondé sur une visite sur place de l’été 2022 : il sert de base au plan d’action.'],
      ['Novembre 2023', 'Quatre décrets exécutifs du 29 novembre 2023 (n° 23-428 à 23-431) précisent le dispositif : gel des fonds, registre public des bénéficiaires effectifs tenu au CNRC, supervision fondée sur les risques et comité de suivi des sanctions internationales ciblées.'],
      ['Juillet 2024', 'La Banque d’Algérie adopte le règlement n° 24-03 relatif à la prévention et à la lutte contre le blanchiment d’argent, le financement du terrorisme et le financement de la prolifération. Le décret exécutif n° 24-242 encadre les programmes de contrôle interne des assujettis.'],
      ['Octobre 2024', 'Le GAFI place l’Algérie sous surveillance renforcée, dite « liste grise », assortie d’un plan d’action.'],
      ['Novembre 2024', 'L’instruction n° 03-2024 précise le devoir de vigilance ; des lignes directrices encadrent l’identification et la vérification des bénéficiaires effectifs.'],
      ['Mars 2025', 'Trois décrets exécutifs encadrent le gel et la saisie des fonds, le comité de suivi des sanctions internationales ciblées et la liste nationale des personnes et entités terroristes.'],
      ['Mai – juillet 2025', 'La Banque d’Algérie publie des lignes directrices sur le devoir de vigilance et l’auto-évaluation des risques. Les lois n° 25-10 (LCB-FT) et n° 25-11 (données personnelles) sont promulguées le 24 juillet.'],
      ['Septembre – octobre 2025', 'Le règlement n° 25-14 complète le règlement n° 24-03. De nouvelles lignes directrices portent sur les personnes politiquement exposées et les pays à haut risque.'],
      ['Février 2026', 'Le 13 février, le GAFI juge le plan d’action de l’Algérie substantiellement achevé et prévoit une visite sur place.'],
      ['Avril 2026', 'L’instruction n° 04-2026 fixe une procédure KYC commune aux banques, aux établissements financiers et aux services financiers d’Algérie Poste. Les experts du GAFI effectuent leur visite sur place.'],
      ['Juin 2026', 'Après le rapport de suivi du GAFIMOAN (31 mai), le GAFI retire l’Algérie de sa liste grise le 19 juin. Le suivi relève désormais de l’organe régional, le GAFIMOAN.']
    ],
    impactIntro: ['Ce que cela implique', 'Quatre attentes pour les équipes conformité', 'La sortie de la liste grise ne referme pas le sujet : l’attention se porte sur l’efficacité des dispositifs dans la durée.'],
    impacts: [
      ['Démontrer l’efficacité, dossier par dossier', 'Pouvoir montrer ce qui a été vérifié, par qui, quand et sur quelle base, et le retrouver lors d’un contrôle interne ou d’une inspection.', ['genikyc', 'genirevision']],
      ['Appliquer une procédure KYC unifiée', 'Identifier et vérifier le client, son représentant et ses bénéficiaires effectifs avant l’entrée en relation, puis tout au long de la relation.', ['genikyc', 'geniocr', 'genifraud']],
      ['Adapter la vigilance au risque', 'Classer les clients selon l’auto-évaluation des risques de l’établissement et renforcer les mesures pour les PPE et les pays à haut risque.', ['genirisk', 'geniscreen']],
      ['Filtrer et geler sans délai', 'Confronter la clientèle aux listes des Nations unies et à la liste nationale, qui fondent le gel des fonds, ainsi qu’aux listes OFAC, UE et Royaume-Uni appliquées par les correspondants étrangers. Documenter le traitement de chaque correspondance.', ['geniscreen']]
    ],
    textsIntro: ['Textes de référence', 'Le cadre de référence de GENI COMPLY', 'Droit bancaire et prudentiel, dispositif anti-blanchiment, standards de contrôle interne et normes internationales, avec des liens vers les publications officielles. Les textes cités sur chaque fiche produit proviennent de cette liste.'],
    groups: { 'bank-law': 'Droit bancaire et prudentiel national', aml: 'Dispositif national de lutte anti-blanchiment', 'ic-intl': 'Standards internationaux de contrôle interne', intl: 'Normes internationales de conformité financière', insurance: 'Secteur des assurances', lists: 'Listes de sanctions de référence', data: 'Protection des données et cybersécurité', ai: 'Intelligence artificielle' },
    disclaimer: 'Synthèse informative établie à partir des textes publiés, à jour au 3 décembre 2026. Elle ne constitue pas un avis juridique : référez-vous au Journal officiel et aux publications de la Banque d’Algérie.'
  }
};
