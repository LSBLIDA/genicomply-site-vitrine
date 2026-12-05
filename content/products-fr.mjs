// Sous-titre, proposition de valeur, enjeu, fonctions, cas, étapes, bénéfices, intégration, questions/réponses.
export default {
  genikyc: [
    'Dossiers KYC et KYB, de l’entrée en relation à la révision',
    'GeniKYC réunit dans un dossier unique les pièces, les bénéficiaires effectifs, les contrôles et les décisions de chaque client, particulier ou entreprise, en suivant les étapes de la procédure KYC de la Banque d’Algérie.',
    'Pièces collectées en agence, validations échangées par email, échéances suivies dans un tableur : quand le dossier est éclaté, personne ne sait ce qui manque ni qui doit agir. Et lors d’un contrôle, l’établissement doit prouver, dossier par dossier, que la procédure KYC a été appliquée.',
    ['KYC des personnes physiques', 'KYB des personnes morales', 'Identification des bénéficiaires effectifs (UBO)', 'Gestion des clients occasionnels', 'Collecte et contrôle des documents', 'Révisions périodiques et événementielles', 'Circuits de validation', 'Alertes et tâches', 'Historisation des dossiers', 'Reporting de conformité'],
    'Ouverture d’un compte pour une SARL. L’agence charge les statuts, l’extrait du registre du commerce et la pièce d’identité du gérant ; GeniKYC signale la pièce manquante et identifie les associés qui détiennent 25 % ou plus. Le dossier complet part en validation à la conformité, qui motive sa décision.',
    ['Ouvrir le dossier', 'Collecter et vérifier les pièces', 'Valider et motiver la décision', 'Planifier la prochaine révision'],
    'Des dossiers complets avant validation, des échéances visibles pour chaque équipe, et un historique prêt pour le contrôle interne comme pour l’inspection de la Banque d’Algérie.',
    'GeniKYC est le socle du dossier : GeniOCR, GeniFraud, GeniScreen et GeniRisk viennent s’y brancher. Les échanges avec vos outils (système central, gestion des documents) et les niveaux d’accès sont définis avec votre établissement.',
    [
     ['GeniKYC gère-t-il aussi les entreprises (KYB) ?', 'Oui : sociétés, associations et professionnels, avec leurs représentants et leurs bénéficiaires effectifs.'],
     ['Peut-on lancer une révision hors calendrier ?', 'Oui. Un événement (changement d’actionnaire, pièce expirée, nouvelle alerte de filtrage) peut déclencher une révision en plus des échéances périodiques.'],
     ['GeniKYC suit-il l’instruction KYC de la Banque d’Algérie ?', 'Le dossier est structuré autour des étapes d’identification et de vérification du client, de son représentant et de ses bénéficiaires effectifs, avant et pendant la relation. La correspondance avec vos procédures internes est établie lors du cadrage.'],
     ['Les pièces demandées varient-elles selon le client ?', 'Oui. L’établissement paramètre une liste de pièces par segment : particulier, professionnel, société, association ou client occasionnel.'],
     ['Comment les décisions sont-elles tracées ?', 'Chaque étape conserve l’auteur, la date, les pièces consultées et le motif de la décision. L’historique peut être présenté lors d’un contrôle interne ou d’une inspection.'],
     ['Peut-on utiliser GeniKYC sans les autres modules ?', 'Oui. GeniKYC constitue le socle du dossier ; GeniOCR, GeniScreen, GeniRisk ou GeniFraud peuvent s’y ajouter progressivement.']
    ]
  ],
  geniocr: [
    'Lecture et extraction des pièces, en français et en arabe',
    'GeniOCR s’appuie sur l’intelligence artificielle pour lire les pièces d’un dossier, en français comme en arabe, et en extraire les champs utiles. Chaque valeur incertaine est signalée pour vérification, jamais validée en silence.',
    'Ressaisir une pièce d’identité ou un extrait du registre du commerce prend du temps et introduit des erreurs. Les documents algériens mêlent l’arabe et le français, et la qualité des numérisations varie d’une agence à l’autre.',
    ['Reconnaissance optique de caractères (OCR)', 'Extraction structurée des champs', 'Analyse et classification des pièces administratives', 'Prise en compte des documents algériens', 'Reconnaissance du français et de l’arabe', 'Vérification de cohérence', 'Intégration par API'],
    'Un chargé de clientèle numérise la carte d’identité et l’extrait du registre du commerce d’un gérant. GeniOCR reconnaît les deux documents, préremplit le dossier et signale un numéro peu lisible, que l’analyste confirme à partir de la pièce.',
    ['Recevoir la pièce', 'Reconnaître le type de document', 'Extraire les champs', 'Confirmer les valeurs incertaines'],
    'Moins de ressaisie, des écarts repérés plus tôt, et pour chaque champ la trace de son origine : lu automatiquement ou corrigé par un analyste.',
    'GeniOCR alimente GeniKYC et peut être appelé par API depuis vos outils d’entrée en relation. Formats acceptés, seuils de confiance et traitement des erreurs sont définis avec votre établissement.',
    [
     ['Quelles langues sont lues ?', 'Le français et l’arabe, y compris sur un même document, comme c’est souvent le cas pour les pièces administratives algériennes.'],
     ['Une extraction peut-elle être corrigée ?', 'Oui. Une personne habilitée corrige le champ à partir de la pièce source ; la valeur lue et la correction restent dans l’historique.'],
     ['Quels documents sont visés ?', 'Les pièces courantes d’un dossier KYC ou KYB : pièce d’identité, extrait du registre du commerce, attestation d’immatriculation fiscale, statuts, justificatif de domicile. La liste est fixée avec chaque établissement.'],
     ['Que se passe-t-il si l’image est de mauvaise qualité ?', 'Le champ est signalé comme incertain, ou la pièce est renvoyée pour une nouvelle capture. Aucune valeur douteuse n’est validée sans vérification humaine.'],
     ['Les pièces sont-elles réutilisées à d’autres fins ?', 'Non. GeniOCR est conçu pour traiter les pièces uniquement pour le dossier du client, selon la politique de conservation de l’établissement et la loi n° 18-07.'],
     ['GeniOCR peut-il servir hors KYC ?', 'Le dossier client est le premier cas d’usage. D’autres flux documentaires, comme les dossiers de crédit ou de commerçants, pourront être étudiés ensuite.']
    ]
  ],
  genirisk: [
    'Évaluation du risque client',
    'GeniRisk classe chaque client selon la grille de risque de votre établissement et montre, facteur par facteur, ce qui a conduit au résultat.',
    'Quand chaque agence applique sa propre grille, deux clients comparables reçoivent des niveaux différents. Face à l’inspection, il faut pouvoir expliquer un classement et retrouver la version de la grille utilisée. Et la vigilance doit rester proportionnée : allégée, standard ou renforcée (EDD) selon le niveau évalué, en tenant compte du résultat du filtrage.',
    ['Évaluation et classification du risque client', 'Matrices de scoring configurables', 'Pondération des facteurs', 'Règles métier personnalisables', 'Explicabilité des résultats', 'Historisation des évaluations', 'Réévaluation du risque', 'Vigilance déduite du niveau : allégée, standard, renforcée (EDD)', 'Intégration des résultats de GeniScreen'],
    'Un client professionnel ajoute une activité d’import avec un pays partenaire classé à haut risque. GeniRisk réévalue le dossier : le niveau passe de faible à modéré, avec les deux facteurs en cause, et l’analyste valide le nouveau classement.',
    ['Rassembler les facteurs', 'Appliquer la grille', 'Examiner les contributions', 'Valider et archiver'],
    'Des classements homogènes d’une agence à l’autre, explicables facteur par facteur, et rattachés à une version datée de la grille. La vigilance appliquée suit le niveau : allégée, standard ou renforcée (EDD).',
    'GeniRisk reçoit les données du dossier GeniKYC et les résultats de GeniScreen, puis restitue un niveau de risque détaillé. La grille et ses pondérations sont celles que votre établissement approuve.',
    [
     ['Qui fixe les pondérations ?', 'L’établissement. Il configure sa grille, et chaque modification est validée puis datée.'],
     ['Les résultats sont-ils explicables ?', 'Oui. Chaque niveau de risque est accompagné des facteurs retenus et de leur contribution au score.'],
     ['Quels facteurs peuvent entrer dans la grille ?', 'Type de client, activité, pays et zones géographiques, produits et canaux, statut de PPE, résultats du filtrage, ancienneté de la relation, selon la grille définie par l’établissement.'],
     ['Comment GeniRisk s’inscrit-il dans l’approche fondée sur les risques ?', 'Il applique, client par client, la classification issue de l’auto-évaluation des risques de l’établissement, dans la logique des lignes directrices de la Banque d’Algérie.'],
     ['Que se passe-t-il quand la grille change ?', 'Chaque version de la grille est datée. Les évaluations restent rattachées à la version utilisée, et une réévaluation peut être lancée sur les dossiers concernés.'],
     ['Un analyste peut-il modifier un niveau de risque ?', 'Une dérogation est possible selon les habilitations, avec un motif obligatoire et un historique conservé.']
    ]
  ],
  genifraud: [
    'Détection des anomalies documentaires',
    'GeniFraud analyse le scan de chaque pièce, la vérifie auprès de sources officielles et repère les incohérences entre les pièces du dossier, puis explique chaque signal pour que l’analyste puisse trancher.',
    'Une date qui ne concorde pas, un numéro au mauvais format, une zone retouchée : les signes de fraude documentaire sont discrets et se perdent dans le volume. Un signal sans explication ne peut pas être instruit.',
    ['Analyse du scan des pièces', 'Vérification auprès de sources officielles', 'Identification des incohérences', 'Contrôles croisés', 'Gestion des alertes', 'Revue humaine des anomalies'],
    'La date de naissance portée sur la pièce d’identité diffère de celle du formulaire, et la photo présente des traces de retouche. GeniFraud signale les deux points ; l’analyste demande une nouvelle pièce et documente sa conclusion.',
    ['Recevoir le scan des pièces', 'Analyser l’image et vérifier auprès de sources officielles', 'Signaler les écarts', 'Qualifier en revue humaine'],
    'Des examens ciblés sur les pièces qui le justifient, des conclusions motivées, et des éléments solides si une déclaration de soupçon doit être étayée.',
    'Les signaux de GeniFraud s’ajoutent au dossier GeniKYC, avec les champs concernés et l’explication du contrôle. Les contrôles actifs et leurs seuils sont paramétrés avec votre établissement.',
    [
     ['Quel type de fraude est visé ?', 'La fraude documentaire : pièces falsifiées, modifiées ou incohérentes, détectées par l’analyse du scan et la vérification auprès de sources officielles. La détection de la fraude aux paiements n’est pas encore mise en place.'],
     ['Une alerte constitue-t-elle une preuve ?', 'Non. C’est un signal expliqué, qu’un analyste examine avant toute conclusion.'],
     ['Quels contrôles sont prévus ?', 'Analyse du scan (zones retouchées, polices, photo), vérification de la pièce auprès de sources officielles, cohérence des informations entre les pièces, vérification des formats, des numéros et des dates, comparaison avec les données déclarées et recherche d’indices visuels de retouche.'],
     ['Comment limiter les fausses alertes ?', 'Les contrôles actifs et leurs seuils sont paramétrables. L’établissement s’appuie sur les conclusions de ses analystes pour ajuster ses règles.'],
     ['Les images des pièces sont-elles envoyées à l’extérieur ?', 'Non. L’analyse se fait sur la plateforme, hébergée par GENI en Algérie ou installée chez l’établissement.'],
     ['GeniFraud remplace-t-il l’examen des originaux ?', 'Non. Il aide à cibler l’examen sur les pièces et les champs qui le justifient.']
    ]
  ],
  geniscreen: [
    'Filtrage sanctions et personnes politiquement exposées',
    'GeniScreen confronte vos clients et leurs bénéficiaires effectifs aux listes de sanctions et de PPE, en arabe comme en français, et garde la trace de chaque correspondance qualifiée.',
    'Un même nom s’écrit de plusieurs façons : Mohamed, Mohammed, محمد. Les homonymes génèrent des alertes en série, et chaque correspondance écartée doit pouvoir être justifiée. Pour les listes de l’ONU et la liste nationale, les mesures de gel s’appliquent sans délai.',
    ['Screening des clients et des bénéficiaires effectifs', 'Liste récapitulative de l’ONU et liste nationale algérienne (gel des fonds)', 'Listes OFAC (SDN), Union européenne et Royaume-Uni', 'Autres listes selon la politique de l’établissement', 'Personnes politiquement exposées (PPE) et leurs proches', 'Gestion des correspondances potentielles', 'Nouveau screening à chaque mise à jour des listes', 'Gestion des faux positifs', 'Traçabilité des vérifications'],
    'Le Conseil de sécurité ajoute une personne à sa liste récapitulative. Dès la mise à jour, GeniScreen refiltre la clientèle et signale deux correspondances potentielles. L’analyste écarte la première, un homonyme né à une autre date, et transmet la seconde au responsable conformité, qui décide du gel.',
    ['Choisir les listes', 'Filtrer le client et ses bénéficiaires', 'Qualifier chaque correspondance', 'Refiltrer à chaque mise à jour'],
    'Moins de temps perdu sur les homonymes, des décisions motivées et reproductibles, et une trace datée de chaque vérification à présenter lors d’un contrôle.',
    'GeniScreen s’appelle par API : en temps réel à l’entrée en relation, ou par lots pour l’ensemble du portefeuille. Les sources de listes et leur fréquence de mise à jour sont définies avec votre établissement.',
    [
     ['Quelles listes sont filtrées ?', 'La liste récapitulative du Conseil de sécurité de l’ONU et la liste nationale algérienne, qui fondent les obligations de gel, ainsi que les listes OFAC (SDN), de l’Union européenne et du Royaume-Uni. D’autres listes peuvent s’ajouter selon la politique de l’établissement.'],
     ['Comment un homonyme est-il écarté ?', 'L’analyste compare la date de naissance, la nationalité et les identifiants disponibles, puis écarte la correspondance avec un motif obligatoire. Le motif et les éléments consultés restent dans l’historique.'],
     ['Les noms des clients sont-ils envoyés à l’étranger ?', 'Non. Seules les listes internationales de sanctions sont récupérées ; la comparaison avec vos clients se fait en Algérie, sur la plateforme hébergée par GENI ou installée chez vous.'],
     ['Les personnes politiquement exposées sont-elles couvertes ?', 'Oui, y compris les membres de leur famille et les personnes qui leur sont étroitement associées, selon les sources retenues.'],
     ['Que se passe-t-il quand une liste est mise à jour ?', 'Toute la clientèle est refiltrée, et les nouvelles correspondances arrivent directement dans la file de l’analyste.'],
     ['Le filtrage peut-il être appelé depuis un autre système ?', 'Oui, par API : en temps réel lors de l’entrée en relation, et par lots pour le portefeuille existant.']
    ]
  ],
  genirevision: [
    'Pilotage des révisions KYC',
    'GeniRevision organisera les campagnes de révision, avec l’intelligence artificielle pour aider à prioriser les dossiers : échéances fixées selon le risque, révisions déclenchées par un événement, et suivi de l’avancement par équipe.',
    'Les clients à risque élevé doivent être revus plus souvent, et un changement d’actionnaire ou une pièce expirée ne peut pas attendre l’échéance. Sans pilotage, les retards s’accumulent et restent invisibles jusqu’au contrôle.',
    ['Calendriers de révision selon les règles internes', 'Déclenchement événementiel', 'Files de travail et rappels', 'Suivi des pièces à actualiser', 'Historisation des interventions et validations'],
    'L’équipe conformité ouvre la campagne du mois : 42 dossiers à revoir. Un changement d’actionnaire signalé chez un client entreprise ajoute un dossier prioritaire, affecté à l’analyste qui suit déjà ce portefeuille.',
    ['Repérer le besoin de révision', 'Affecter et prioriser le dossier', 'Actualiser pièces et contrôles', 'Clôturer et historiser la revue'],
    'Une charge mieux répartie, des retards visibles avant qu’ils ne deviennent des constats, et pour chaque révision la trace de ce qui a été actualisé.',
    'GeniRevision s’appuiera sur les dossiers GeniKYC et les niveaux de GeniRisk. Le partage des dossiers et des droits d’accès sera défini lors du cadrage avec les premiers établissements.',
    [
     ['Quelle complémentarité avec GeniKYC ?', 'GeniKYC tient le dossier client. GeniRevision pilote les campagnes : qui revoit quoi, et pour quand.'],
     ['Les révisions hors cycle seront-elles possibles ?', 'Oui : un événement pourra déclencher une révision sans attendre l’échéance.'],
     ['Les fréquences de révision sont-elles imposées par l’outil ?', 'Non. Elles découlent de la politique de l’établissement, généralement par niveau de risque, et sont paramétrées.'],
     ['Quels événements peuvent déclencher une révision ?', 'Un changement d’actionnaire ou de dirigeant, une pièce expirée, un nouveau résultat de filtrage, une hausse du niveau de risque ou une opération inhabituelle signalée.'],
     ['Comment suivre une campagne de révision ?', 'Par équipe ou par agence : dossiers à revoir, en cours, en retard et clôturés.'],
     ['Pourquoi GeniRevision est-il « À venir » ?', 'Son périmètre est en cours de cadrage et sera précisé avec les premiers établissements intéressés.']
    ]
  ],
  geniaml: [
    'Surveillance transactionnelle LCB-FT',
    'GeniAML est inscrit à la feuille de route : il surveillera les opérations au regard du profil de chaque client et préparera des alertes documentées pour les analystes LCB-FT.',
    'Une opération inhabituelle ne se voit qu’au regard du profil du client. Sans contexte, les alertes se multiplient et leur analyse reste difficile à documenter jusqu’à la déclaration de soupçon.',
    ['Surveillance transactionnelle', 'Détection de comportements atypiques', 'Gestion des alertes LCB-FT', 'Analyse des opérations suspectes'],
    'Scénario envisagé : un client particulier reçoit en une semaine plusieurs virements sans rapport avec son activité déclarée. Une règle relève l’écart ; l’analyste examine l’alerte avec le profil et l’historique, puis documente la suite donnée.',
    ['Rassembler les opérations', 'Évaluer les signaux', 'Examiner les alertes', 'Documenter la suite'],
    'Des alertes contextualisées, une analyse documentée de bout en bout, et des éléments organisés si une déclaration de soupçon est décidée.',
    'GeniAML s’appuiera sur les flux d’opérations du système central, le profil GeniKYC et le niveau GeniRisk. Flux, règles et interfaces seront spécifiés lors du cadrage.',
    [
     ['Quel est le calendrier ?', 'GeniAML est un produit futur. Aucune date de disponibilité n’est annoncée.'],
     ['Quelle est sa relation avec GeniFraud ?', 'GeniAML vise l’analyse des transactions. GeniFraud concerne le contrôle des pièces documentaires.'],
     ['Quelles données seront nécessaires ?', 'Les flux d’opérations issus du système central, les données du profil client et le niveau de risque attribué par GeniRisk.'],
     ['GeniAML rédigera-t-il les déclarations de soupçon ?', 'La décision de déclarer appartient à l’établissement et à son responsable conformité. L’objectif est de préparer une alerte documentée qui facilite l’analyse.'],
     ['Les pays à haut risque seront-ils pris en compte ?', 'Les règles pourront intégrer les critères géographiques définis par l’établissement, dont les juridictions signalées par le GAFI et la Banque d’Algérie.'],
     ['Comment contribuer à la feuille de route ?', 'Décrivez vos besoins de surveillance via la page de demande de démonstration : ces échanges orientent le cadrage du module.']
    ]
  ]
};
