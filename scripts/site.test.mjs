import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { once } from 'node:events';
import test from 'node:test';
import { render } from './render.mjs';
import { route } from './site.mjs';
import { locales, routes, families } from '../content/routes.mjs';
import { references, productReferences, referenceGroups } from '../content/references.mjs';
import { serve } from './preview.mjs';
import diagrams from '../content/diagrams.mjs';
import { copy } from './site.mjs';
import blocks from '../content/blocks.mjs';

const repo = fileURLToPath(new URL('../', import.meta.url));
const publicRoot = join(repo, 'public');
const site = JSON.parse(await readFile(join(repo, 'content/site.json'), 'utf8'));
const articles = JSON.parse(await readFile(join(repo, 'content/articles.json'), 'utf8'));
const rendered = render(site, articles);
const artifact = (locale, key) => decodeURIComponent(route(locale, key).slice(1)) + 'index.html';

test('Couverture des routes et métadonnées FR, EN et AR', () => {
  for (const locale of locales) {
    for (const key of Object.keys(routes)) {
      if (site.products.some(product => product.id === key && !product.enabled)) continue;
      const html = rendered.get(artifact(locale, key));
      assert.ok(html, `${locale} ${key}`);
      assert.ok(html.includes(`<html lang="${locale}" dir="${locale === 'ar' ? 'rtl' : 'ltr'}"`));
      assert.equal(html.match(/<h1\b/g)?.length, 1);
      assert.match(html, /name="description" content="[^"]+"/);
      assert.match(html, /property="og:title"/);
      assert.ok(html.includes(`rel="canonical" href="${site.origin + route(locale, key)}"`));
      for (const other of [...locales, 'x-default']) {
        assert.ok(html.includes(`hreflang="${other}" href="${site.origin + route(other === 'x-default' ? 'fr' : other, key)}"`));
      }
      const structured = JSON.parse(html.match(/application\/ld\+json">(.*?)<\/script>/s)[1]);
      assert.equal(structured.inLanguage, locale);
    }
  }
});

test('Les ressources et toutes les destinations internes existent', async () => {
  let links = 0;
  const rootFiles = await readdir(publicRoot);
  assert.ok(rootFiles.includes('sitemap.xml') && rootFiles.includes('robots.txt'));
  assert.ok((await stat(resolve(publicRoot, '.' + site.socialImage))).isFile());
  for (const [file, html] of rendered) {
    if (!file.endsWith('.html')) continue;
    for (const [, url] of html.matchAll(/\b(?:href|src)="(\/[^"]*|#[^"]+)"/g)) {
      if (url.startsWith('#')) {
        assert.ok(html.includes(`id="${url.slice(1)}"`), `${file} => ${url}`);
      } else {
        const [address, anchor] = url.split('#');
        const path = decodeURIComponent(address.slice(1));
        const target = path.endsWith('/') ? path + 'index.html' : path;
        const info = await stat(resolve(publicRoot, target));
        assert.ok(info.isFile(), `${file} => ${url}`);
        if (anchor) assert.ok(rendered.get(target)?.includes(`id="${anchor}"`), `${file} => ${url} : ancre absente`);
      }
      links++;
    }
  }
  assert.ok(links > 1000, links);
});

test('GeniRevision est relié aux étapes de révision, GeniAML reste dans la feuille de route', () => {
  const planned = { ...site, products: site.products.map(p => ['genirevision', 'geniaml'].includes(p.id) ? { ...p, enabled: true, status: 'upcoming' } : p) };
  const baseline = render(planned, articles);
  for (const locale of locales) {
    const home = baseline.get(artifact(locale,'home'));
    assert.equal(home.match(/class="flow-step"/g)?.length, 8);
    assert.equal(home.match(/solutions\/genirevision\/"[^>]*>GeniRevision<\/a>/g)?.filter(Boolean).length, 3);
    assert.match(baseline.get(artifact(locale, 'geniaml')), /badge-upcoming/);
    assert.match(baseline.get(artifact(locale, 'genirevision')), /badge-upcoming/);
  }
});

test('Le CTA de démonstration utilise un mailto traduit une fois configuré', () => {
  const demoEmail = 'demo@example.test';
  const configured = render({ ...site, demoEmail }, articles);
  const unconfigured = render({ ...site, demoEmail: '', contactEmail: '', socialLinks: [] }, articles);
  for (const locale of locales) {
    assert.doesNotMatch(unconfigured.get(artifact(locale, 'demo')), /href="mailto:|<form\b/);
    const html = configured.get(artifact(locale, 'demo'));
    const href = html.match(/href="(mailto:[^"]+)"/)[1].replace(/&amp;/g, '&');
    const parsed = new URL(href);
    assert.equal(parsed.pathname, demoEmail);
    assert.ok(parsed.searchParams.get('body').includes('\n'));
    assert.match(parsed.searchParams.get('subject'), /GENI COMPLY/);
    assert.doesNotMatch(html, /<form\b/);
  }
});

test('Les brouillons et produits désactivés sont exclus du rendu et du sitemap', () => {
  const draft = { slug: 'draft', status: 'draft', date: '2026-01-02', category: 'kyc' };
  const testSite = { ...site, legalApproved: false, products: site.products.map(p => p.id === 'genirevision' ? { ...p, enabled: false } : p) };
  const output = render(testSite, [draft]);
  assert.ok(!output.has(artifact('fr', 'genirevision')));
  assert.ok(!output.has('fr/ressources/draft/index.html'));
  assert.doesNotMatch(output.get('sitemap.xml'), /genirevision|mentions-legales|legal-notice|draft/);
  assert.match(output.get(artifact('fr', 'legal')), /name="robots" content="noindex"/);
  assert.doesNotMatch(output.get(artifact('fr', 'home')), /href="[^"]*genirevision/);
  assert.throws(() => render({ ...site, origin: 'javascript:alert(1)' }, []));
});

test('Une publication validée possède trois pages avec contenu échappé', () => {
  const text = Object.fromEntries(locales.map(locale => [locale, [`Titre ${locale}`, 'Description <article>', [['Sujet', 'Texte.']]]]));
  const article = { slug: 'publication-test', status: 'published', date: '2026-01-02', category: 'kyc', text };
  const result = render(site, [article]);
  for (const locale of locales) {
    const file = decodeURIComponent(route(locale, 'resources', article.slug).slice(1)) + 'index.html';
    assert.match(result.get(file), /Description &lt;article&gt;/);
    assert.ok(result.get(artifact(locale, 'resources')).includes(route(locale, 'resources', article.slug)));
  }
  assert.throws(() => render(site, [{ ...article, text: { fr: text.fr } }]));
});

test('Familles de produits, textes de référence et contexte réglementaire', () => {
  for (const locale of locales) {
    const solutions = rendered.get(artifact(locale, 'solutions'));
    assert.equal(solutions.match(/class="family"/g)?.length, families.length);
    for (const product of site.products.filter(p => p.enabled)) {
      assert.ok(solutions.includes(`href="${route(locale, product.id)}"`), `${locale} ${product.id}`);
      const sheet = rendered.get(artifact(locale, product.id));
      assert.doesNotMatch(sheet, /<details class="faq"/, `${locale} ${product.id} : questions retirées des fiches`);
      assert.doesNotMatch(sheet, /class="reference-list"|<ol class="obligation-map">/, `${locale} ${product.id} : textes de loi regroupés dans le contexte réglementaire`);
      assert.doesNotMatch(sheet, /<ol class="roadmap">/, `${locale} ${product.id} : « Où en est » retiré des fiches`);
    }
    const regulation = rendered.get(artifact(locale, 'regulation'));
    // Contexte réglementaire : les textes essentiels, algériens puis internationaux, cités par leur numéro,
    // sans lien externe ; les groupes des autorités sont des ancres (lien « textes de ce secteur »).
    const content = regulation.slice(regulation.indexOf('<main'), regulation.indexOf('</main>'));
    assert.doesNotMatch(content, /href="https?:\/\//, `${locale} : aucun lien externe dans le contexte réglementaire`);
    for (const id of ['qui-fait-quoi', 'obligations', 'textes-algeriens', 'references-internationales']) assert.ok(content.includes(`id="${id}"`), `${locale} : section ${id}`);
    assert.equal(content.match(/class="who-card/g)?.length, 8, `${locale} : sept autorités et votre établissement`);
    assert.equal(content.match(/<tr class="duty">/g)?.length, 8, `${locale} : huit obligations, en clair`);
    assert.doesNotMatch(content, /traitement-dossier|class="ds-n"|ds-who/, `${locale} : pas d’étapes de dossier dans la rubrique juridique`);
    assert.equal(content.match(/class="law-group"/g)?.length, 7, `${locale} : quatre groupes algériens et trois internationaux`);
    assert.equal(content.match(/class="law-ref"/g)?.length, 22, `${locale} : 22 textes essentiels`);
    assert.doesNotMatch(content, /law-year|Bâle|Basel|بازل/, `${locale} : ni années en pastille ni Comité de Bâle`);
    for (const id of ['banque-algerie', 'assurances']) assert.ok(content.includes(`id="${id}"`), `${locale} : groupe ${id} (lien des pages Secteurs)`);
    const home = rendered.get(artifact(locale, 'home'));
    assert.ok(home.includes(`href="${route(locale, 'regulation')}"`));
    assert.doesNotMatch(home, /class="empty"/);
  }
  assert.throws(() => render({ ...site, products: site.products.map((p, i) => i ? p : { ...p, family: 'inconnue' }) }, []), /Famille invalide/);
});

test('Tableau de bord de l’accueil et schémas explicatifs', () => {
  const shape = value => Array.isArray(value) ? value.map(shape) : value && typeof value === 'object'
    ? Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shape(item)])) : typeof value;
  for (const locale of locales) assert.deepEqual(shape(diagrams[locale]), shape(diagrams.fr), `${locale} : textes des schémas`);
  const enabled = site.products.filter(p => p.enabled);
  const block = (html, name) => html.match(new RegExp(`<figure class="diagram ${name}"[\\s\\S]*?</figure>`))?.[0] ?? '';
  for (const locale of locales) {
    const home = rendered.get(artifact(locale, 'home'));
    const hero = home.match(/<section class="hero hero-simple[^"]*">[\s\S]*?<\/section>/)?.[0] ?? '';
    assert.ok(!hero.includes('hero-logo'), `${locale} : un seul logo, celui de la barre de navigation`);
    assert.ok(hero.includes(`href="${route(locale, 'demo')}"`), `${locale} : demande de démo dans le haut de page`);
    assert.ok(hero.includes('hero-hook'), `${locale} : accroche dans le haut de page`);
    assert.ok(!/<video/.test(hero), `${locale} : pas de vidéo dans le haut de page`);
    const lifecycle = block(home, 'lifecycle');
    assert.equal(lifecycle.match(/class="lc-stage[ "]/g)?.length, 4, `${locale} cycle de vie`);
    assert.match(lifecycle, /is-decision/);
    const technology = block(rendered.get(artifact(locale, 'technology')), 'arch-diagram');
    for (const product of enabled) {
      for (const [name, html] of [['cycle de vie', lifecycle], ['architecture', technology]]) {
        assert.ok(html.includes(`href="${route(locale, product.id)}"`), `${locale} ${name} ${product.id}`);
      }
    }
    assert.equal(lifecycle.match(/dg-module is-upcoming/g)?.length ?? 0, enabled.filter(p => p.status === 'upcoming').length);
    assert.equal(block(rendered.get(artifact(locale, 'security')), 'roles').match(/class="role-line /g)?.length, 3, `${locale} rôles`);
  }
});

test('Fiches illustrées : blocs et illustrations dans les trois langues', () => {
  for (const product of site.products.filter(p => p.enabled)) {
    const count = blocks.fr[product.id]?.length;
    assert.ok(count >= 3, `${product.id} : au moins trois blocs`);
    for (const locale of locales) {
      assert.equal(blocks[locale][product.id].length, count, `${locale} ${product.id}`);
      blocks[locale][product.id].forEach((block, i) => assert.equal(block.visual, blocks.fr[product.id][i].visual, `${locale} ${product.id} ${i}`));
      const sheet = rendered.get(artifact(locale, product.id));
      const extra = 0;
      assert.equal(sheet.match(/<article class="feature-block/g)?.length, count + extra, `${locale} ${product.id} rendu`);
      assert.equal(sheet.match(/class="fbv"/g)?.length, count + extra);
      assert.ok(sheet.includes(`<p class="product-tagline">`) && blocks[locale].taglines[product.id], `${locale} ${product.id} promesse`);
    }
  }
});

test('Parcours : profils, autodiagnostic, visite guidée et Centre de réponses', () => {
  for (const locale of locales) {
    const home = rendered.get(artifact(locale, 'home'));
    for (const key of ['diagnostic', 'tour', 'answers', 'technology']) assert.ok(home.match(/<div class="profile-grid">[\s\S]*?<\/div><\/section>/)[0].includes(`href="${route(locale, key)}"`), `${locale} profil ${key}`);
    const diagnostic = rendered.get(artifact(locale, 'diagnostic'));
    assert.equal(diagnostic.match(/type="radio"/g)?.length, 30, `${locale} 10 questions × 3 réponses`);
    assert.match(diagnostic, /data-result hidden/);
    const tour = rendered.get(artifact(locale, 'tour'));
    assert.equal(tour.match(/class="tour-step"/g)?.length, 5, `${locale} 5 étapes (GeniOCR et GeniAML mis à part)`);
    assert.equal(tour.match(/class="fbv"/g)?.length, 5);
    for (const key of ['bank', 'finance', 'fintech', 'insurance']) {
      const page = rendered.get(artifact(locale, key));
      assert.equal(page.match(/<ol class="clm-steps">[\s\S]*?<\/ol>/)?.[0].match(/<li>/g).length, 5, `${locale} ${key} : cinq points`);
      assert.match(page, /class="subsection clm-acc sector-acc"/, `${locale} ${key} : modules en accordéon`);
      assert.doesNotMatch(page, /class="obligation-map"/, `${locale} ${key} : ancienne page retirée`);
      assert.ok(home.includes(`href="${route(locale, key)}"`), `${locale} carte ${key}`);
    }
    assert.equal(rendered.get(artifact(locale, 'sectors')).match(/<table class="sector-matrix">[\s\S]*?<\/table>/)[0].match(/<tr>/g).length, 1 + site.products.filter(p => p.enabled).length);
    const resources = rendered.get(artifact(locale, 'resources'));
    assert.equal(resources.match(/<article class="fiche"/g)?.length, 5, `${locale} fiches pratiques`);
    assert.equal(resources.match(/class="resource-card"/g)?.length, 4, `${locale} parcours`);
    const about = rendered.get(artifact(locale, 'about'));
    assert.equal(about.match(/<ul class="range-list">[\s\S]*?<\/ul>/)[0].match(/<li>/g).length, site.products.filter(p => p.enabled).length, `${locale} gamme`);
    for (const key of ['home', 'about', 'security']) assert.match(rendered.get(artifact(locale, key)), /class="[^"]*sovereignty/, `${locale} ${key} souveraineté`);
    assert.match(home, /class="footer-sovereignty"/);
    assert.match(about, /class="mission"/);
    const answers = rendered.get(artifact(locale, 'answers'));
    const expected = 7 + site.products.filter(p => p.enabled).length * 6;
    assert.equal(answers.match(/<details class="faq" data-topic=/g)?.length, expected, `${locale} questions`);
  }
});

test('Maquettes produits, bénéficiaires effectifs et scan documentaire', () => {
  for (const locale of locales) {
    for (const product of site.products.filter(p => p.enabled && p.id !== 'genirisk')) {
      const sheet = rendered.get(artifact(locale, product.id));
      assert.match(sheet, new RegExp(`<figure class="pv pv-${product.id}[ "]`), `${locale} ${product.id}`);
    }
    assert.match(rendered.get(artifact(locale, 'genirisk')), /class="sf-figure kf-figure kf-live"/, `${locale} genirisk : schéma animé unique`);
    const kyc = rendered.get(artifact(locale, 'genikyc'));
    // GeniKYC : le tableau des segments remplace les onglets par segment (KYC particulier, KYB…).
    const risk = rendered.get(artifact(locale, 'genirisk'));
    assert.equal(risk.match(/class="proc-panel/g)?.length, 2, `${locale} genirisk : tableaux KYC et KYB`);
    assert.ok(risk.includes('id="traitement-kyc"') && risk.includes('id="traitement-kyb"'));
    // GeniKYC : traitement KYC des particuliers uniquement, pas de KYB dans le KYC.
    // GeniKYC : un dossier par segment (particulier en KYC, SARL en KYB), une seule étiquette visible.
    assert.equal(kyc.match(/class="proc-panel/g)?.length, 2, `${locale} genikyc : dossiers KYC et KYB`);
    assert.match(kyc, /class="procx-tabs is-single"/);
    // Menus Solutions et Secteurs par usage : des fonctions, pas des noms de modules ; chaque entrée mène à une
    // page qui existe et, s’il y en a une, à l’ancre visée (onglet ou étape d’un dossier d’exemple).
    const home = rendered.get(artifact(locale, 'home'));
    const menu = name => home.match(new RegExp(`<details class="nav-item ${name} mega-item"[\\s\\S]*?</details>`))?.[0] ?? '';
    const sol = menu('solutions'), sec = menu('industries');
    assert.equal(sol.match(/class="mega-col/g)?.length, 3, `${locale} : Solutions en trois colonnes`);
    // Chaque entrée nomme une fonction ; l’outil GENI qui la couvre s’affiche en petit, sauf dans le panneau Plateforme.
    assert.deepEqual([...sol.matchAll(/class="mega-tag[^"]*"><bdi>([^<]+)<\/bdi>/g)].map(m => m[1]),
      ['GeniKYC', 'GeniKYB', 'GeniKYB', 'GeniFraud', 'GeniFraud', 'GeniKYC', 'GeniRisk', 'GeniRisk', 'GeniRevision'], `${locale} : étiquettes des outils`);
    assert.doesNotMatch(sol.slice(sol.indexOf('mega-panel')), /mega-tag/, `${locale} : pas d’étiquette dans le panneau Plateforme`);
    for (const id of ['genikyc', 'genifraud', 'genirisk', 'genirevision']) assert.ok(sol.includes(`href="${route(locale, id)}`), `${locale} : Solutions mène à ${id}`);
    assert.equal(sec.match(/#segx-tab-/g)?.length, 6, `${locale} : Secteurs, six types de client`);
    for (const [, path, anchor] of (sol + sec).matchAll(/href="([^"#]+)(?:#([^"]+))?"/g)) {
      const page = rendered.get(decodeURIComponent(path.slice(1)) + 'index.html');
      assert.ok(page, `${locale} : ${path} existe`);
      if (anchor) assert.ok(page.includes(`id="${anchor}"`), `${locale} : ${path}#${anchor} existe`);
    }
    for (const id of ['genikyc', 'genifraud', 'genirisk', 'genirevision']) assert.doesNotMatch(rendered.get(artifact(locale, id)), /class="band seg-cases"|id="segments-clientele"/, `${locale} ${id} : plus de section par segment`);
    const fraud = rendered.get(artifact(locale, 'genifraud'));
    assert.match(fraud, /<video autoplay muted loop playsinline controls[^>]*>\s*<source src="\/assets\/video\/genifraud-fr\.mp4"/);
  }
  // La CSP de production (style-src 'self') bloque les attributs style.
  for (const [file, html] of rendered) if (file.endsWith('.html')) assert.doesNotMatch(html, /\sstyle="/, file);
});

test('HTTP : toutes les pages localisées, assets et réponse 404', async () => {
  const server = serve(0);
  await once(server, 'listening');
  const origin = `http://127.0.0.1:${server.address().port}`;
  try {
    const rootResponse = await fetch(origin, { redirect: 'manual' });
    assert.equal(rootResponse.headers.get('Location'), '/fr/');
    const targets = [...rendered.keys()].filter(file => file.startsWith('fr/') || file.startsWith('en/') || file.startsWith('ar/'))
      .map(file => '/' + file.slice(0, -'index.html'.length).split('/').map(encodeURIComponent).join('/'));
    for (const target of [...targets, '/assets/site.css', '/assets/site.js', '/sitemap.xml', '/robots.txt']) {
      const res = await fetch(origin + target);
      assert.equal(res.status, 200, target);
      await res.arrayBuffer();
    }
    const missing = await fetch(origin + '/fr/inconnu/');
    assert.equal(missing.status, 404);
    await missing.text();
  } finally {
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  }
});

test('veille réglementaire datée et filtrable', () => {
  for (const [locale, path] of [['fr', 'fr/ressources/index.html'], ['en', 'en/resources/index.html']]) {
    const html = rendered.get(artifact(locale, "resources"));
    assert.ok(html, path);
    assert.equal((html.match(/<li data-theme="/g) ?? []).length, 41, locale);
    assert.match(html, /data-scope="gafi"/);
    assert.match(html, /is-upcoming/);
    assert.match(html, /data-watch-filters/);
    assert.doesNotMatch(html, /class="empty"/);
    assert.equal((html.match(/class="gloss-term"/g) ?? []).length, 26, `${locale} glossaire`);
    assert.match(html, /data-res-search/);
  }
});

test('Segments : aucune capture KYB hors des onglets Corporate et Correspondants', () => {
  // Dossiers fictifs d’entreprise : ils n’apparaissent que dans l’onglet Corporate d’une fiche,
  // et dans la visite guidée, qui suit une SARL (segment Corporate).
  const kyb = /KYB-0\d|KYB file 0\d|ملف المؤسسة 0\d|ملف مؤسسة 0\d|· SARL|· LLC|Société cliente|Corporate customer|PR-0517/;
  const tour = new Set(locales.map(locale => artifact(locale, 'tour')));
  for (const [key, html] of rendered) {
    if (!key.endsWith('.html') || tour.has(key)) continue;
    const general = html.replace(/<section class="band (?:seg-cases|proc-cases)[^"]*"[\s\S]*?<\/section>/g, '');
    const hit = general.match(kyb);
    assert.ok(!hit, `${key} : capture KYB hors segment (${hit?.[0]})`);
  }
});
