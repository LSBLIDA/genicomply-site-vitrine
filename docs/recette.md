# Recette du site GENI COMPLY

## Vérifications locales

| Contrôle | Résultat |
| --- | --- |
| Rendu statique | 70 fichiers générés puis comparés aux sources, dont 66 pages localisées |
| Tests automatisés | 10 tests réussis |
| Routes et liens | Toutes les destinations internes référencées existent. Les 66 pages répondent en HTTP 200 dans l’aperçu local. Une route absente répond en 404. |
| SEO | Titre, description, canonique, variantes `hreflang`, Open Graph, données structurées, robots et sitemap vérifiés |
| Multilingue et responsive | Accueils FR, EN et AR testés dans Microsoft Edge à 320, 768 et 1 440 px. Direction RTL et absence de débordement horizontal vérifiées. |
| Navigation et accessibilité | Lien d’évitement, ouverture et fermeture des menus au clavier, sélection de langue, étapes du workflow et repères dans l’arbre d’accessibilité vérifiés |
| GeniRevision | Fiche dans les trois langues, entrée dans le méga-menu et liens depuis les deux étapes de suivi et révision |
| Démonstration | Destinataire, sujet et corps du lien `mailto:` vérifiés dans les trois langues avec une adresse de test. La version livrée attend l’adresse approuvée. |
| Schémas | Tableau de bord, cycle de vie, architecture, rôles et hiérarchie des textes vérifiés en FR, EN et AR, à 390 et 1 440 px, sans débordement horizontal |
| Éditorial | Publication trilingue, exclusion des brouillons, visibilité produit et exclusion des notices non approuvées du sitemap vérifiées |

L’aperçu utilise un serveur de fichiers local. La configuration aaPanel/Nginx et HTTPS reste à vérifier sur l’hébergement cible. Pas de score Lighthouse ni d’audit complet WCAG 2.2 AA dans cette recette.

## Captures Edge

- [Accueil FR](captures/accueil-fr.png) et [vue intégrale](captures/accueil-fr-integral.png)
- [Accueil AR sur mobile](captures/accueil-ar-mobile.png)
- [Gamme de solutions](captures/solutions-fr.png)
- [GeniKYC](captures/genikyc-fr.png)
- [GeniRevision en anglais](captures/genirevision-en.png)
- [Demande de démonstration](captures/demonstration-fr.png)

## À valider avant mise en ligne

- Domaine définitif, adresses de contact, de démonstration et de protection des données.
- Identité de l’éditeur, responsable de publication, politique de conservation et traitement des journaux et de la messagerie. Les liens des notices renvoient aux textes de référence. Les trois versions restent des projets à relire.
- Identité visuelle, logos et liens approuvés des partenaires, crédit éditorial éventuel.
- Périmètres et maturité des modules, dont le statut proposé « À venir » de GeniRevision et son articulation avec GeniKYC.
