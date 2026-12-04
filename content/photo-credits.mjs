// Crédits des photos. Licence gratuite Vecteezy : usage commercial autorisé, attribution obligatoire.
// Clé : chemin de la photo sous /assets ; valeur : source. Ajouter ici chaque photo téléchargée sur Vecteezy.
export const photoSources = {
  'solutions/geniaml.jpg': 'vecteezy'
};
export const sources = {
  vecteezy: { url: 'https://www.vecteezy.com/free-photos/finance', label: { fr: 'Photo : Vecteezy.com', en: 'Photo: Vecteezy.com', ar: 'صورة: Vecteezy.com' } }
};
export function credit(locale, path) {
  const src = sources[photoSources[path]];
  return src ? `<p class="photo-credit"><a href="${src.url}" rel="noopener" target="_blank">${src.label[locale]}</a></p>` : '';
}
