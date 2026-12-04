// Crédits des photos. Licence gratuite Vecteezy : usage commercial autorisé, attribution obligatoire.
// Clé : chemin de la photo sous /assets ; valeur : source. Ajouter ici chaque photo téléchargée sur Vecteezy.
// Toutes les photos du site proviennent de Vecteezy (licence gratuite), selon GENI COMPLY.
// Une photo par solution, rangée dans public/assets/solutions/<module>.jpg (voir docs/photos.md).
const vz = ['genikyc', 'geniocr', 'genifraud', 'geniscreen', 'genirisk', 'genirevision', 'geniaml'].map(id => `solutions/${id}.jpg`);
export const photoSources = Object.fromEntries(vz.map(path => [path, 'vecteezy']));
export const sources = {
  vecteezy: { url: 'https://www.vecteezy.com/free-photos/finance', label: { fr: 'Photo : Vecteezy.com', en: 'Photo: Vecteezy.com', ar: 'صورة: Vecteezy.com' }, plural: { fr: 'Photos : Vecteezy.com', en: 'Photos: Vecteezy.com', ar: 'صور: Vecteezy.com' } }
};
export function credit(locale, ...paths) {
  const keys = [...new Set(paths.map(path => photoSources[path]).filter(Boolean))];
  return keys.map(key => { const src = sources[key];
    return `<p class="photo-credit"><a href="${src.url}" rel="noopener" target="_blank">${(paths.length > 1 ? src.plural : src.label)[locale]}</a></p>`; }).join('');
}
