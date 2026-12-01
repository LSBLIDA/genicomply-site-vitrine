# Déploiement statique avec aaPanel et Nginx

## Préparer la version

1. Vérifier le domaine public, les adresses de contact, les notices juridiques, les statuts et les crédits. Appliquer les modifications dans `content/` et actualiser `public/` sur le poste d’édition si nécessaire.
2. Exécuter `node scripts/render.mjs --check` et `node --test scripts/site.test.mjs`. Télécharger, copier ou archiver **le contenu de `public/`** depuis le commit validé. Conserver la référence du commit.
3. Conserver une copie du répertoire Web actuellement servi avant tout remplacement.

## Configurer le site dans aaPanel

1. Dans la section des sites Web, créer le site du domaine approuvé avec un profil statique. Choisir un dossier Web dédié, par exemple `/www/wwwroot/<domaine>/`. Placer dans cette racine les répertoires `fr`, `en`, `ar`, `assets` et les fichiers `index.html`, `404.html`, `robots.txt`, `sitemap.xml`.
2. Conserver les inclusions Nginx du panneau et le chemin prévu pour le challenge ACME. Vérifier que la racine Web correspond au dossier renseigné. La configuration de l’hôte doit servir les sous-répertoires avec leur fichier `index.html`. Utiliser le bloc ci-dessous comme aide à l’adaptation, en modifiant les directives existantes si elles figurent déjà dans l’hôte.

```nginx
# Dans le bloc server de ce domaine
index index.html;
charset utf-8;
autoindex off;
error_page 404 /404.html;

add_header X-Content-Type-Options nosniff always;
add_header Referrer-Policy strict-origin-when-cross-origin always;
add_header X-Frame-Options DENY always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;
add_header Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'" always;

location = / {
    return 302 /fr/;
}

location = /404.html {
    internal;
}

location / {
    try_files $uri $uri/ =404;
}
```

3. Avant tout rechargement, valider la configuration avec le contrôle du panneau ou `nginx -t` avec le binaire utilisé par aaPanel. Recharger Nginx si la validation réussit.
4. Sur le domaine autorisé, configurer le certificat par l’interface SSL d’aaPanel quand les DNS validés pointent vers le serveur. Tester HTTPS puis activer la redirection HTTP vers HTTPS. La page statique ne nécessite aucun port d’application ni bloc `proxy_pass`.

## Contrôler la mise en ligne

- Vérifier la redirection de `/` et l’affichage de `/fr/`, `/en/` et `/ar/` en HTTPS.
- Vérifier une route arabe du sélecteur de langues, une fiche produit, les fichiers `robots.txt` et `sitemap.xml`, ainsi que le statut HTTP 404 d’une URL inexistante.
- Vérifier les en-têtes de sécurité et l’absence d’erreurs de blocage dans la console.
- Ouvrir le bouton de démonstration et vérifier le destinataire, le sujet et le texte dans une messagerie de test. Confirmer la réception avec la boîte approuvée si un envoi de test est autorisé.
- Vérifier la configuration effective des journaux, l’hébergement, les coordonnées et la version des notices publiée.

## Mise à jour et retour arrière

Préparer les fichiers dans un nouveau dossier de version dédié. Après vérification, pointer la racine aaPanel/Nginx vers ce dossier ou remplacer la copie active en conservant une sauvegarde datée. Cette méthode retire les pages désactivées et les anciennes routes lors de la bascule. Pour revenir en arrière, restaurer la version sauvegardée ou rétablir la racine précédente, contrôler la configuration si elle a changé, puis vérifier les trois pages d’accueil et les ressources statiques.
