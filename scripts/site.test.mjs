import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { once } from 'node:events';
import test from 'node:test';
import { render } from './render.mjs';
import { route } from './site.mjs';
import { locales, routes, families } from '../content/routes.mjs';
import { references, productReferences } from '../content/references.mjs';
import { serve } from './preview.mjs';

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
        const path = decodeURIComponent(url.slice(1));
        const target = path.endsWith('/') ? path + 'index.html' : path;
        const info = await stat(resolve(publicRoot, target));
        assert.ok(info.isFile(), `${file} => ${url}`);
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
      assert.equal(sheet.match(/<details class="faq">/g)?.length, 6, `${locale} ${product.id} FAQ`);
      assert.equal(sheet.match(/class="reference-list"[\s\S]*?<\/ul>/)[0].match(/<li>/g).length, productReferences[product.id].length);
      assert.ok(sheet.includes(`href="${route(locale, 'regulation')}"`));
      assert.match(sheet, /class="subsection aml-box"/, `${locale} ${product.id} volet LCB-FT`);
    }
    const regulation = rendered.get(artifact(locale, 'regulation'));
    for (const [id, { url }] of Object.entries(references)) assert.ok(regulation.includes(`href="${url.replace(/&/g, '&amp;')}"`), `${locale} ${id}`);
    const home = rendered.get(artifact(locale, 'home'));
    assert.ok(home.includes(`href="${route(locale, 'regulation')}"`));
    assert.doesNotMatch(home, /class="empty"/);
  }
  assert.throws(() => render({ ...site, products: site.products.map((p, i) => i ? p : { ...p, family: 'inconnue' }) }, []), /Famille invalide/);
});

test('Maquettes produits, bénéficiaires effectifs et scan documentaire', () => {
  for (const locale of locales) {
    for (const product of site.products.filter(p => p.enabled)) {
      const sheet = rendered.get(artifact(locale, product.id));
      assert.match(sheet, new RegExp(`<figure class="pv pv-${product.id}"`), `${locale} ${product.id}`);
    }
    const kyc = rendered.get(artifact(locale, 'genikyc'));
    assert.equal(kyc.match(/<li class="ubo-person/g)?.length, 4);
    assert.equal(kyc.match(/<li class="ubo-person is-ubo"/g)?.length, 2, 'seuil par défaut : 25 % (GAFI)');
    assert.match(kyc, /data-ubo-control hidden/);
    const fraud = rendered.get(artifact(locale, 'genifraud'));
    assert.match(fraud, /data-scan/);
    assert.equal(fraud.match(/class="scan-badge"/g)?.length, 4);
    assert.match(fraud, /data-scan-replay hidden/);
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
