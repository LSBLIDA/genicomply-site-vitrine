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
    [['Le produit cible-t-il les entreprises ?', 'Oui. Le périmètre cible inclut le KYB, les représentants et les bénéficiaires effectifs.'], ['Peut-on déclencher une révision hors cycle ?', 'Les révisions événementielles font partie du périmètre cible, en complément des échéances périodiques.'],
     ['GeniKYC suit-il l’instruction KYC de la Banque d’Algérie ?', 'Le dossier est structuré autour des étapes d’identification et de vérification du client, de son représentant et de ses bénéficiaires effectifs, avant et pendant la relation. La correspondance avec vos procédures internes est établie lors du cadrage.'],
     ['Les pièces demandées varient-elles selon le client ?', 'Oui. L’établissement paramètre une liste de pièces par segment : particulier, professionnel, société, association ou client occasionnel.'],
     ['Comment les décisions sont-elles tracées ?', 'Chaque étape conserve l’auteur, la date, les pièces consultées et le motif de la décision. L’historique peut être présenté lors d’un contrôle interne ou d’une inspection.'],
     ['Peut-on utiliser GeniKYC sans les autres modules ?', 'Oui. GeniKYC constitue le socle du dossier ; GeniOCR, GeniScreen, GeniRisk ou GeniFraud peuvent s’y ajouter progressivement.']
    ]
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
    [['Quelles langues sont visées ?', 'Le français et l’arabe, notamment pour des documents administratifs algériens.'], ['Une extraction peut-elle être corrigée ?', 'Le parcours cible prévoit la vérification et la correction des champs par une personne habilitée.'],
     ['Quels documents sont visés ?', 'Les pièces courantes d’un dossier KYC ou KYB : pièce d’identité, extrait du registre du commerce, attestation d’immatriculation fiscale, statuts, justificatif de domicile. La liste est fixée avec chaque établissement.'],
     ['Que se passe-t-il si l’image est de mauvaise qualité ?', 'Le champ est signalé comme incertain, ou la pièce est renvoyée pour une nouvelle capture. Aucune valeur douteuse n’est validée sans vérification humaine.'],
     ['Les pièces sont-elles réutilisées à d’autres fins ?', 'Non. GeniOCR est conçu pour traiter les pièces uniquement pour le dossier du client, selon la politique de conservation de l’établissement et la loi n° 18-07.'],
     ['GeniOCR peut-il servir hors KYC ?', 'Le dossier client est le premier cas d’usage. D’autres flux documentaires, comme les dossiers de crédit ou de commerçants, pourront être étudiés ensuite.']
    ]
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
    [['Qui fixe les pondérations ?', 'L’objectif est de laisser l’établissement configurer sa grille et valider les modifications.'], ['Les résultats seront-ils explicables ?', 'La restitution des facteurs et de leur contribution est prévue dans le périmètre cible.'],
     ['Quels facteurs peuvent entrer dans la grille ?', 'Type de client, activité, pays et zones géographiques, produits et canaux, statut de PPE, résultats du filtrage, ancienneté de la relation, selon la grille définie par l’établissement.'],
     ['Comment GeniRisk s’inscrit-il dans l’approche fondée sur les risques ?', 'Il applique, client par client, la classification issue de l’auto-évaluation des risques de l’établissement, dans la logique des lignes directrices de la Banque d’Algérie.'],
     ['Que se passe-t-il quand la grille change ?', 'Chaque version de la grille est datée. Les évaluations restent rattachées à la version utilisée, et une réévaluation peut être lancée sur les dossiers concernés.'],
     ['Un analyste peut-il modifier un niveau de risque ?', 'Une dérogation est possible selon les habilitations, avec un motif obligatoire et un historique conservé.']
    ]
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
    [['Quel type de fraude est visé ?', 'GeniFraud couvre les risques associés aux pièces et données documentaires.'], ['Une alerte constitue-t-elle une preuve ?', 'Une alerte est un signal à vérifier. Le parcours cible prévoit une revue humaine.'],
     ['Quels contrôles sont prévus ?', 'Cohérence des informations entre les pièces, vérification des formats, des numéros et des dates, comparaison avec les données déclarées et recherche d’indices visuels de retouche.'],
     ['Comment limiter les fausses alertes ?', 'Les contrôles actifs et leurs seuils sont paramétrables. Les conclusions des analystes servent à ajuster les règles.'],
     ['Que devient une anomalie confirmée ?', 'L’analyste documente sa conclusion dans le dossier. La suite à donner, de la demande de pièce complémentaire à la déclaration de soupçon, relève des procédures de l’établissement.'],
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
    [['Quelles listes sont filtrées ?', 'La liste récapitulative du Conseil de sécurité de l’ONU et la liste nationale algérienne, qui fondent les obligations de gel, ainsi que les listes OFAC (SDN), de l’Union européenne et du Royaume-Uni. D’autres listes peuvent s’ajouter selon la politique de l’établissement.'], ['Comment un homonyme est-il écarté ?', 'L’analyste compare la date de naissance, la nationalité et les identifiants disponibles, puis écarte la correspondance avec un motif obligatoire. Le motif et les éléments consultés restent dans l’historique.'],
     ['Pourquoi filtrer aussi les listes OFAC, UE et Royaume-Uni ?', 'Ces listes ne relèvent pas toutes du droit algérien, mais les banques correspondantes et les partenaires étrangers les appliquent. Les filtrer réduit le risque de blocage ou de rejet des opérations internationales.'],
     ['Les personnes politiquement exposées sont-elles couvertes ?', 'Oui, y compris les membres de leur famille et les personnes qui leur sont étroitement associées, selon les sources retenues.'],
     ['Que se passe-t-il quand une liste est mise à jour ?', 'Toute la clientèle est refiltrée, et les nouvelles correspondances arrivent directement dans la file de l’analyste.'],
     ['Le filtrage peut-il être appelé depuis un autre système ?', 'Oui, par API : en temps réel lors de l’entrée en relation, et par lots pour le portefeuille existant.']
    ]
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
    [['Quelle complémentarité avec GeniKYC ?', 'GeniKYC couvre le dossier client dans son ensemble. GeniRevision cible le pilotage des revues et des échéances.'], ['Les révisions hors cycle sont-elles prévues ?', 'Oui, elles font partie du périmètre envisagé.'],
     ['Les fréquences de révision sont-elles imposées par l’outil ?', 'Non. Elles découlent de la politique de l’établissement, généralement par niveau de risque, et sont paramétrées.'],
     ['Quels événements peuvent déclencher une révision ?', 'Un changement d’actionnaire ou de dirigeant, une pièce expirée, un nouveau résultat de filtrage, une hausse du niveau de risque ou une opération inhabituelle signalée.'],
     ['Comment suivre une campagne de révision ?', 'Par équipe ou par agence : dossiers à revoir, en cours, en retard et clôturés.'],
     ['Pourquoi GeniRevision est-il « À venir » ?', 'Son périmètre est en cours de cadrage et sera précisé avec les premiers établissements intéressés.']
    ]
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
    [['Quel est le calendrier ?', 'GeniAML est un produit futur. Aucune date de disponibilité n’est annoncée.'], ['Quelle est sa relation avec GeniFraud ?', 'GeniAML vise l’analyse des transactions. GeniFraud concerne le contrôle des pièces documentaires.'],
     ['Quelles données seront nécessaires ?', 'Les flux d’opérations issus du système central, les données du profil client et le niveau de risque attribué par GeniRisk.'],
     ['GeniAML rédigera-t-il les déclarations de soupçon ?', 'La décision de déclarer appartient à l’établissement et à son responsable conformité. L’objectif est de préparer une alerte documentée qui facilite l’analyse.'],
     ['Les pays à haut risque seront-ils pris en compte ?', 'Les règles pourront intégrer les critères géographiques définis par l’établissement, dont les juridictions signalées par le GAFI et la Banque d’Algérie.'],
     ['Comment contribuer à la feuille de route ?', 'Décrivez vos besoins de surveillance via la page de demande de démonstration : ces échanges orientent le cadrage du module.']
    ]
  ]
};
