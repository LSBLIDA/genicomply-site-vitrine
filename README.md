# Branche site-masque

Branche de déploiement d'urgence : elle ne contient que la page « Site en préparation »
(public/maintenance.html), un .htaccess qui l'affiche à la place de toutes les pages
(code 503, non indexé) et un robots.txt qui bloque l'indexation.

Déployée par cPanel (Git Version Control), elle masque le site en ligne sans effacer
ses fichiers. Pour rouvrir le site : supprimer public_html/.htaccess (bloc « site masqué »),
public_html/maintenance.html et remettre le robots.txt d'origine, puis redéployer main.
