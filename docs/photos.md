# Photos du site

Toutes les photos sont rangées dans `public/assets/solutions/`, **une photo par solution**, nommée d'après le module.
Source : Vecteezy, licence gratuite (usage commercial autorisé, **attribution obligatoire**). Le crédit « Photo : Vecteezy.com » s'affiche automatiquement sous chaque photo (liste dans `content/photo-credits.mjs`).

| Solution | Fichier | Ce que montre la photo | Où elle apparaît | Affichage |
|---|---|---|---|---|
| GeniKYC | `solutions/genikyc.jpg` | Une conseillère écrit au guichet face à un client (calepin retiré par retouche) | Fiche GeniKYC **et** accueil (bande « Derrière chaque dossier, une décision humaine ») | Photo entière |
| GeniOCR | `solutions/geniocr.jpg` | Une personne annote des documents à côté de son ordinateur | Fiche GeniOCR | Tubes |
| GeniFraud | `solutions/genifraud.jpg` | Deux personnes examinent des documents sur une table | Fiche GeniFraud | Tubes |
| GeniScreen | `solutions/geniscreen.jpg` | Un analyste travaille devant plusieurs écrans | **Non utilisée** : sur la fiche GeniScreen, le radar des listes remplace la photo | — |
| GeniRisk | `solutions/genirisk.jpg` | Une main trace une courbe au-dessus d'un graphique en barres | **Non utilisée** : photo retirée de la fiche GeniRisk | — |
| GeniRevision | `solutions/genirevision.jpg` | Un employé débordé relit une pile de documents | Fiche GeniRevision | Photo entière |
| GeniAML | `solutions/geniaml.jpg` | Une ville vue du ciel, sous des courbes de cotation | Fiche GeniAML | Tubes |

## Remplacer une photo

1. Télécharger la nouvelle photo sur Vecteezy (licence gratuite) et noter le lien de sa page.
2. L'enregistrer sous le même nom dans `public/assets/solutions/` (format JPEG, environ 1 400 px de large).
3. Mettre à jour la description (texte alternatif) dans `content/clm-photo.mjs`, et dans `content/people.mjs` pour la photo GeniKYC de l'accueil.
4. Relancer `node scripts/render.mjs`.

## Liens des pages Vecteezy (à compléter)

À conserver en cas de question sur les droits.

| Solution | Lien de la page Vecteezy |
|---|---|
| GeniKYC | |
| GeniOCR | |
| GeniFraud | |
| GeniScreen | |
| GeniRisk | |
| GeniRevision | |
| GeniAML | |
