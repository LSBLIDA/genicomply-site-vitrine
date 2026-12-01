// Sous-titre, proposition de valeur, enjeu, fonctions, cas, étapes, bénéfices, intégration, questions/réponses.
export default {
  genikyc: [
    'Connaissance client et gestion des dossiers',
    'Centraliser les pièces, les contrôles et les décisions pour suivre chaque dossier de l’entrée en relation à sa révision.',
    'Les pièces et validations dispersées entre agences, outils et équipes compliquent le suivi. Un dossier partagé permet de savoir ce qui manque, qui doit intervenir et quand revoir la relation.',
    ['KYC des personnes physiques', 'KYB des personnes morales', 'Identification des bénéficiaires effectifs (UBO)', 'Gestion des clients occasionnels', 'Collecte et contrôle des documents', 'Révisions périodiques et événementielles', 'Circuits de validation', 'Alertes et tâches', 'Historisation des dossiers', 'Reporting de conformité'],
    'Une banque prépare l’ouverture d’un compte entreprise. L’agence recueille les pièces et les informations sur les bénéficiaires effectifs, puis soumet le dossier au circuit de validation prévu.',
    ['Créer le dossier', 'Recueillir et vérifier les pièces', 'Valider et tracer la décision', 'Planifier la prochaine revue'],
    'Donner une visibilité commune sur les dossiers incomplets, les tâches en attente et les échéances, et retrouver le contexte de chaque décision.',
    'Le dossier cible coordonne les échanges avec GeniOCR, GeniFraud, GeniScreen et GeniRisk. Les interfaces et niveaux d’accès seront définis avec l’établissement.',
    [['Le produit cible-t-il les entreprises ?', 'Oui. Le périmètre cible inclut le KYB, les représentants et les bénéficiaires effectifs.'], ['Peut-on déclencher une révision hors cycle ?', 'Les révisions événementielles font partie du périmètre cible, en complément des échéances périodiques.']]
  ],
  geniocr: [
    'Traitement intelligent des documents',
    'Transformer des pièces administratives en champs structurés que les analystes peuvent vérifier.',
    'La saisie manuelle ralentit l’instruction et peut introduire des écarts. La qualité de l’image, la langue et le format des pièces influencent l’extraction.',
    ['Reconnaissance optique de caractères (OCR)', 'Extraction structurée des champs', 'Analyse et classification des pièces administratives', 'Prise en compte des documents algériens', 'Reconnaissance du français et de l’arabe', 'Vérification de cohérence', 'Intégration par API'],
    'Lors de la collecte KYC, les champs extraits d’une pièce alimentent un brouillon. Un analyste vérifie les champs incertains à partir de la pièce source.',
    ['Recevoir la pièce', 'Identifier le type de document', 'Extraire les champs', 'Confirmer les valeurs'],
    'Réduire la ressaisie et rendre les divergences ou valeurs incertaines plus faciles à repérer.',
    'L’intégration cible prévoit un échange API des documents et des résultats structurés. Formats, seuils de confiance et traitement des erreurs restent à qualifier.',
    [['Quelles langues sont visées ?', 'Le français et l’arabe, notamment pour des documents administratifs algériens.'], ['Une extraction peut-elle être corrigée ?', 'Le parcours cible prévoit la vérification et la correction des champs par une personne habilitée.']]
  ],
  genirisk: [
    'Évaluation du risque client',
    'Appliquer des règles de risque explicables et conserver les facteurs qui ont conduit à chaque évaluation.',
    'Des grilles dispersées rendent les évaluations difficiles à comparer. Les équipes doivent pouvoir expliquer un classement et retrouver les paramètres utilisés.',
    ['Évaluation et classification du risque client', 'Matrices de scoring configurables', 'Pondération des facteurs', 'Règles métier personnalisables', 'Explicabilité des résultats', 'Historisation des évaluations', 'Réévaluation du risque'],
    'Une mise à jour du profil client déclenche une réévaluation. L’analyste compare les facteurs d’origine et les facteurs actualisés avant de documenter sa décision.',
    ['Rassembler les facteurs', 'Appliquer les règles', 'Examiner les contributions', 'Archiver l’évaluation'],
    'Harmoniser les évaluations et faciliter leur revue à partir des facteurs de risque et de la version de la grille.',
    'Le moteur cible est conçu pour recevoir des attributs du dossier KYC et restituer une évaluation détaillée, selon des règles approuvées par l’établissement.',
    [['Qui fixe les pondérations ?', 'L’objectif est de laisser l’établissement configurer sa grille et valider les modifications.'], ['Les résultats seront-ils explicables ?', 'La restitution des facteurs et de leur contribution est prévue dans le périmètre cible.']]
  ],
  genifraud: [
    'Détection des anomalies documentaires',
    'Aider les analystes à repérer les incohérences et les indices de falsification dans les pièces d’un dossier.',
    'Une divergence entre pièces ou un signe de manipulation demande un examen contextualisé. Un signal doit être compréhensible pour permettre une revue humaine.',
    ['Détection d’anomalies documentaires', 'Identification des incohérences', 'Analyse d’indices de falsification', 'Contrôles croisés', 'Gestion des alertes', 'Revue humaine des anomalies'],
    'Deux pièces du dossier contiennent des informations divergentes. Le contrôle signale les champs concernés et l’analyste demande une clarification ou documente l’écart.',
    ['Recevoir les pièces', 'Comparer les indices et les champs', 'Signaler les écarts', 'Qualifier en revue humaine'],
    'Prioriser les pièces à examiner et conserver les éléments qui justifient la décision de l’analyste.',
    'Les alertes documentaires sont destinées à enrichir le dossier KYC avec les champs concernés et le contexte du signal.',
    [['Quel type de fraude est visé ?', 'GeniFraud couvre les risques associés aux pièces et données documentaires.'], ['Une alerte constitue-t-elle une preuve ?', 'Une alerte est un signal à vérifier. Le parcours cible prévoit une revue humaine.']]
  ],
  geniscreen: [
    'Filtrage sanctions et personnes politiquement exposées',
    'Examiner les correspondances potentielles et conserver la trace des vérifications et de leur qualification.',
    'Les variantes orthographiques et les homonymes produisent des rapprochements ambigus. Les analystes ont besoin de contexte et de l’origine des correspondances.',
    ['Screening des clients', 'Listes de PPE, sanctions et surveillance', 'Gestion des correspondances potentielles', 'Nouveau screening périodique ou événementiel', 'Gestion des faux positifs', 'Traçabilité des vérifications'],
    'Un rapprochement de nom apparaît lors d’un nouveau screening. L’analyste compare les éléments disponibles, documente sa conclusion et conserve l’historique.',
    ['Sélectionner les listes', 'Rechercher des correspondances', 'Qualifier les résultats', 'Tracer et relancer les vérifications'],
    'Rendre les contrôles reproductibles et mieux documenter les faux positifs, les escalades et les réexamens.',
    'Les sources de listes, leur accès et leur fréquence de mise à jour seront définis avec l’établissement. Le dossier reçoit les données utiles à la qualification.',
    [['Quelles listes seront utilisées ?', 'Le choix des sources, leur couverture et leur fréquence de mise à jour seront définis lors du cadrage.'], ['Comment qualifier un homonyme ?', 'Le parcours cible prévoit des éléments de comparaison, une revue et des motifs de décision.']]
  ],
  genirevision: [
    'Pilotage des révisions KYC',
    'Organiser les campagnes de révision, les échéances et la mise à jour des dossiers clients.',
    'Les équipes suivent des calendriers différents selon le profil de risque et doivent traiter les changements significatifs entre deux échéances.',
    ['Calendriers de révision selon les règles internes', 'Déclenchement événementiel', 'Files de travail et rappels', 'Suivi des pièces à actualiser', 'Historisation des interventions et validations'],
    'Une équipe conformité prépare les revues du mois et ajoute un dossier prioritaire à la suite d’un changement dans l’actionnariat du client.',
    ['Repérer le besoin de révision', 'Affecter et prioriser le dossier', 'Actualiser pièces et contrôles', 'Clôturer et historiser la revue'],
    'Mieux répartir la charge des campagnes et rendre les échéances, retards et décisions plus visibles.',
    'GeniRevision est envisagé comme un volet spécialisé de suivi et d’orchestration en lien avec GeniKYC. Le partage des dossiers et des droits d’accès reste à valider.',
    [['Quelle complémentarité avec GeniKYC ?', 'GeniKYC couvre le dossier client dans son ensemble. GeniRevision cible le pilotage des revues et des échéances.'], ['Les révisions hors cycle sont-elles prévues ?', 'Oui, elles font partie du périmètre envisagé.']]
  ],
  geniaml: [
    'Surveillance transactionnelle LCB-FT',
    'Un module inscrit à la feuille de route pour examiner les signaux atypiques dans les opérations et gérer les alertes LCB-FT.',
    'La surveillance transactionnelle nécessite de contextualiser les opérations, de documenter les signaux et d’organiser la revue des alertes.',
    ['Surveillance transactionnelle', 'Détection de comportements atypiques', 'Gestion des alertes LCB-FT', 'Analyse des opérations suspectes'],
    'Scénario envisagé : une règle relève un écart par rapport au profil d’activité attendu. Une équipe examine le signal avec son contexte et documente la suite donnée.',
    ['Rassembler les opérations', 'Évaluer les signaux', 'Examiner les alertes', 'Documenter la suite'],
    'Donner aux analystes un contexte commun pour prioriser et documenter les alertes.',
    'Les flux de transactions, règles et interfaces restent à spécifier. La priorité actuelle porte sur le cadrage du périmètre et de ses dépendances.',
    [['Quel est le calendrier ?', 'GeniAML est un produit futur. Aucune date de disponibilité n’est annoncée.'], ['Quelle est sa relation avec GeniFraud ?', 'GeniAML vise l’analyse des transactions. GeniFraud concerne le contrôle des pièces documentaires.']]
  ]
};
