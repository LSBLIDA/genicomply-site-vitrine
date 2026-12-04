# GENI COMPLY · Site vitrine

Site institutionnel statique en français, anglais et arabe, avec mise en page RTL. Le répertoire **`public/` est le site déployable**. Il contient les pages HTML finales, les styles, les scripts natifs et les images. Nginx sert directement ces fichiers.

## Structure

| Emplacement | Contenu |
| --- | --- |
| `public/` | Racine Web prête à copier sur le serveur |
| `public/assets/site.css` | Palette, typographie, composants et règles responsive |
| `public/assets/site.js` | Menus, copie d’adresse, filtres d’articles et année du pied de page |
| `public/assets/brand/` | Logo corporate fourni, favicon SVG et visuel de partage |
| `content/site.json` | Domaine canonique, coordonnées, partenaires, crédits, logos, statuts et ordre des produits |
| `content/{fr,en,ar}.mjs` | Textes de l’interface et des pages institutionnelles |
| `content/products-{fr,en,ar}.mjs` | Fiches des sept solutions |
| `content/routes.mjs` | Slugs localisés, catégories éditoriales et familles de produits |
| `content/visuals.mjs` | Libellés des maquettes d’écran des fiches, de la section « Bénéficiaires effectifs » et de la démo de scan |
| `content/blocks.mjs` | Blocs « fonctionnalités » illustrés des fiches produits (texte, points clés, illustration) |
| `content/explore.mjs` | Parcours : entrée par profil, autodiagnostic LCB-FT, visite guidée, Centre de réponses, bas de fiche (conformité, feuille de route, FAQ) |
| `content/diagrams.mjs` | Textes du tableau de bord de l’accueil et des schémas (cycle de vie, architecture, rôles, hiérarchie des textes) |
| `content/references.mjs` | Textes réglementaires cités sur les fiches produits et la page « Contexte réglementaire » |
| `content/articles.json` | Articles, brouillons et traductions |
| `scripts/` | Outils facultatifs d’édition et de vérification en JavaScript natif |
| `docs/` | Déploiement aaPanel, contrôles et captures |

Les pages rendues contiennent leurs textes, images, liens et métadonnées dans le HTML. Les lecteurs, moteurs de recherche et visiteurs peuvent consulter les pages sans JavaScript. Les menus et le workflow s’appuient sur les éléments HTML natifs `details` et `summary`.

## Modifier le site

1. Pour les textes, ouvrez le fichier de la langue concernée dans `content/`. Le premier élément de chaque fiche produit est le sous-titre. L’ordre des champs est indiqué dans `content/products-fr.mjs`.
2. Pour les logos et la favicon, remplacez les fichiers dans `public/assets/brand/` ou modifiez leurs chemins dans `content/site.json`. Avec un futur logo déjà cadré, réglez `logoUsesSourceCanvas` sur `false`. Utilisez les variables en tête de `public/assets/site.css` pour ajuster la palette.
3. Après une modification de contenu ou de configuration, actualisez les pages de la branche avant de les livrer. L’outil d’édition utilise uniquement les modules natifs de Node.js 24. Un changement de CSS ou de JavaScript navigateur prend effet directement dans `public/`.

```sh
node scripts/render.mjs
node scripts/render.mjs --check
node --test scripts/site.test.mjs
```

Le premier script écrit les fichiers HTML, le sitemap et les robots à partir des sources. Il retire de `public/` les anciennes pages qu’il avait générées lorsque leur route n’existe plus. Conservez les pages personnalisées et les images hors des entrées générées ou dans le dossier d’assets. L’exécution est facultative sur un poste d’édition et le serveur Web reçoit les fichiers produits.

Les statuts acceptés sont `development`, `pilot`, `demo`, `commercial` et `upcoming`. Le tableau `products` fixe l’ordre. Chaque produit déclare une `family` parmi `onboarding` (Entrée en relation), `screening` (Filtrage et risque) et `monitoring` (Suivi continu) ; le menu, l’accueil et la page Solutions regroupent les fiches par famille. `enabled: false` retire la fiche et ses liens publics après actualisation. GeniAML est présenté comme un produit futur. Le périmètre proposé pour GeniRevision, affiché « À venir », porte sur le pilotage des revues KYC en complément de GeniKYC.

### Coordonnées et domaine

Renseignez `demoEmail` et `contactEmail` avec les adresses approuvées. Le site affiche un bouton ouvrant la messagerie et propose de copier l’adresse lorsque le navigateur le permet. Le sujet et le brouillon de demande sont traduits. Sans adresse, la page affiche un message de disponibilité et aucune tentative d’envoi.

Vérifiez `origin` avant la mise en ligne. La valeur initiale correspond au domaine algérien envisagé. Le changement actualise les URL canoniques, les variantes linguistiques, le protocole Open Graph et le sitemap. `demoUrl` est réservé à un éventuel espace de démonstration explicitement approuvé pour consultation publique. Les liens d’environnements internes doivent suivre le circuit de partage privé de l’établissement.

### Maquettes d’écran, bénéficiaires effectifs et scan documentaire

Chaque fiche produit affiche en tête une maquette d’écran aux données fictives, générée par `scripts/visuals.mjs` à partir des libellés de `content/visuals.mjs`. La fiche GeniKYC contient une section « Bénéficiaires effectifs » : la détention indirecte est calculée à partir de la structure fictive définie dans `scripts/visuals.mjs`, et le seuil par défaut (`uboThreshold`, 25 %, seuil de référence cité par le GAFI) est réglable dans la page. La fiche GeniFraud présente une démo de scan documentaire. Sans JavaScript, ces deux éléments affichent leur état final ; `public/assets/site.js` ajoute l’animation, le bouton « Rejouer » et le curseur de seuil. Les barres de mesure sont en SVG, car la CSP de production interdit les attributs `style`.

### Textes de référence et contexte réglementaire

`content/references.mjs` centralise les textes cités : lien officiel HTTPS, intitulé et utilité en FR, EN et AR. `productReferences` indique les textes affichés sur chaque fiche, `referenceGroups` leur regroupement sur la page « Contexte réglementaire ». La chronologie et les attentes de cette page se trouvent dans la clé `regulation` de `content/{fr,en,ar}.mjs`. Mettez à jour la date « à jour au » à chaque révision et faites relire les intitulés par un juriste avant publication.

### Ressources

La liste est vide à la livraison. Ajoutez des publications réelles et validées, avec une traduction complète dans les trois langues. Catégories autorisées : `kyc`, `aml`, `banking`, `ai`, `fraud`, `privacy`, `regulation`. Un article peut avoir `status: "draft"` ou `status: "published"`. Voici la structure d’un brouillon, à adapter dans `content/articles.json`.

```json
[
  {
    "slug": "titre-de-l-article",
    "date": "2026-12-01",
    "status": "draft",
    "category": "kyc",
    "text": {
      "fr": ["Titre", "Résumé", [["Sous-titre", "Paragraphe"]]],
      "en": ["Title", "Summary", [["Heading", "Paragraph"]]],
      "ar": ["العنوان", "الملخص", [["عنوان فرعي", "فقرة"]]]
    }
  }
]
```

Un champ facultatif `image` fournit le chemin à partir de `/assets/`, accompagné de `alt` contenant les textes alternatifs FR, EN et AR. L’accueil affiche les trois articles publiés les plus récents.

### Validation juridique

Les notices sont éditables et marquées comme brouillons. Tant que `legalApproved` vaut `false`, elles contiennent une directive `noindex` et restent hors du sitemap. Ce réglage n’est pas un contrôle d’accès. Avant publication, remplacer les éléments provisoires, contrôler l’identité de l’éditeur et de l’hébergeur, documenter les traitements de messagerie et les journaux d’hébergement, et faire relire les trois versions. Renseigner le crédit Tadjeddine & Partners uniquement après validation.

## Fiches produits illustrées

Une fiche qui possède des blocs dans `content/blocks.mjs` suit une mise en page « vitrine » : enjeux et bénéfices en exergue, puis des blocs de fonctionnalités où le texte alterne avec une illustration (données fictives), puis le cas d’usage, l’intégration et le parcours. Le rendu est dans `scripts/blocks.mjs`. Une fiche sans blocs garde la liste simple des fonctionnalités. Les sept fiches suivent ce modèle ; types d’illustration : `groups`, `compare`, `timeline`, `pipeline`, `checklist`, `bars`, `counts`.

## Parcours « curiosité »

- **Accueil :** quatre portes d’entrée par profil (conformité, direction, DSI, question précise).
- **Autodiagnostic LCB-FT** (`ressources/autodiagnostic-lcb-ft`) : 10 questions sur 5 domaines ; le résultat est calculé dans le navigateur, rien n’est envoyé.
- **Suivez un dossier** (`ressources/suivez-un-dossier`) : 7 étapes qui réutilisent les illustrations des fiches.
- **Centre de réponses** (`ressources/centre-de-reponses`) : toutes les FAQ, recherche sans accents ni voyelles arabes, filtres par sujet, lien `?q=` possible.
- **Secteurs** (`content/sectors.mjs`) : cinq pages (banques, établissements financiers, FinTech et paiement, assurances, services financiers postaux) avec autorité de contrôle, obligations ↔ modules, cas d’usage illustré, textes de référence et lien vers l’autodiagnostic ; tableau croisé secteurs × modules sur la page d’ensemble.
- **À propos et Ressources** (`content/about.mjs`) : mission, principes, cadre de référence en 4 blocs, état de la gamme ; parcours, 5 fiches pratiques originales (PPE, gel, KYC et vigilance, bénéficiaires effectifs, trois lignes) et publications à venir.
- **Bas de fiche :** obligations ↔ réponses du module, feuille de route (étape déduite du statut de `site.json`), FAQ avec sortie vers le contact.

Sans JavaScript, tout reste lisible : questions, étapes et réponses s’affichent en entier.

## Tableau de bord et schémas

Le tableau de bord de l’accueil et les quatre schémas sont produits par `scripts/diagrams.mjs` à partir de `content/diagrams.mjs`, en HTML et CSS : ils se traduisent, passent à la ligne et s’inversent en arabe sans image à régénérer.

| Schéma | Page | Contenu |
| --- | --- | --- |
| Tableau de bord | Accueil (en-tête) | Indicateurs fictifs des trois familles, répartition des risques et journal d’audit |
| Cycle de vie | Accueil | Entrée en relation, filtrage et risque, validation humaine, suivi continu, avec liens vers les fiches |
| Architecture cible | Technologie | Canaux, API, plateforme GENI et services communs, sources externes, système d’information |
| Séparation des rôles | Sécurité et données | Organe de surveillance et trois lignes (IIA 2020, règlement n° 11-08) |
| Hiérarchie des textes | Contexte réglementaire | Référentiel international, lois, textes d’application, instructions, procédures internes |

Les modules et familles viennent de `content/site.json` : un produit désactivé disparaît des schémas, et un module au statut `upcoming` y porte la mention « À venir ».

## Aperçu et tests locaux

```sh
node scripts/preview.mjs
```

Ouvrez [l’accueil local](http://127.0.0.1:3100/fr/). Pour rejouer les vérifications visuelles, définissez `GENI_BROWSER` avec le chemin d’un binaire Chromium ou Edge disponible, puis lancez `node scripts/browser-check.mjs`. Les captures sont enregistrées dans `.qa/captures/` par défaut.

Le workflow GitHub Actions exécute les vérifications du rendu statique et les tests HTTP/SEO sur les branches et PR. Consultez [le guide de déploiement](docs/deploiement-aapanel.md) et [les résultats de recette](docs/recette.md).
