import fr from '../content/fr.mjs';
import en from '../content/en.mjs';
import ar from '../content/ar.mjs';
import productsFr from '../content/products-fr.mjs';
import productsEn from '../content/products-en.mjs';
import productsAr from '../content/products-ar.mjs';
import { routes, locales, categories, families } from '../content/routes.mjs';
import { references, productReferences, referenceGroups } from '../content/references.mjs';
import { icon } from './icons.mjs';
import { productVisual, uboSection, screenRadar } from './visuals.mjs';
import { homeDashboard, lifecycleDiagram, architectureDiagram, rolesDiagram, hierarchyDiagram } from './diagrams.mjs';
import diagramText from '../content/diagrams.mjs';
import exploreText from '../content/explore.mjs';
import clmText from '../content/clm.mjs';
import visualText from '../content/visuals.mjs';
import schemaText from '../content/clm-schema.mjs';
import peopleText from '../content/people.mjs';
import photoText from '../content/clm-photo.mjs';
import { credit } from '../content/photo-credits.mjs';
import glossaryText from '../content/glossary.mjs';
import { hasBlocks, featureBlocks, tagline, listStrip } from './blocks.mjs';
import { latestWatchCards, resourcesHero, solutionsContent, sovereigntyBand, sovereigntyTag, aboutContent, resourcesContent, menuText, sectorContent, sectorMatrix, sectorPages, segMenuText, segModules, sectorLabels, sectorOrder, sectorModules, explorePages, profileCards, profileIntro, sectorReferences, sectorPower, hasSectorPower, diagnosticContent, tourContent, answersContent, productBottom } from './explore.mjs';

export const copy = { fr, en, ar };
for (const [locale, t] of Object.entries(copy)) {
  Object.assign(t.pages, explorePages(locale), sectorPages(locale).pages);
  Object.assign(t.sectors, sectorPages(locale).cards);
}
const translations = { fr: productsFr, en: productsEn, ar: productsAr };
const legalPages = ['legal', 'privacy'];
const languages = { fr: 'Français', en: 'English', ar: 'العربية' };
const sectorIds = sectorOrder;
const menus = [
  ['solutions', sectorOrder],
  ['technology', ['security']],
  ['resources', ['regulation', 'diagnostic', 'tour', 'answers']]
];
const modules = ['genikyc', 'geniocr', 'genifraud', 'geniscreen', 'genirisk', 'genikyc', 'genirevision', 'genirevision'];
const flowIcons = ['document', 'scan', 'shield', 'search', 'chart', 'check', 'calendar', 'identity'];
const lawRefs = locale => [['Loi n° 18-07', 'https://www.joradp.dz/FTP/jo-francais/2018/F2018034.pdf#page=10'], ['Loi n° 25-11', 'https://www.joradp.dz/FTP/JO-FRANCAIS/2025/F2025048.pdf#page=14']].map(([label, url]) => [locale === 'en' ? label.replace('Loi n°', 'Law No.') : locale === 'ar' ? label.replace('Loi n°', 'القانون رقم') : label, url]);
const legalSources = [
  ['18-07', 'https://www.joradp.dz/FTP/jo-francais/2018/F2018034.pdf#page=10'],
  ['25-11', 'https://www.joradp.dz/FTP/JO-FRANCAIS/2025/F2025048.pdf#page=14'],
  ['2016/679', 'https://eur-lex.europa.eu/eli/reg/2016/679/oj']
];

export const esc = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

export function route(locale, key, articleSlug) {
  const index = locales.indexOf(locale);
  const parts = articleSlug ? [routes.resources[index], articleSlug] : routes[key][index].split('/');
  return '/' + [locale, ...parts.filter(Boolean)].map(encodeURIComponent).join('/') + '/';
}

const label = (t, key) => t.ui[key] ?? t.pages[key]?.[0];
function brandImage(site, src) {
  const [width, height] = site.logoUsesSourceCanvas ? [1448, 1086] : [191, 38];
  const logo = `<img src="${esc(src)}" alt="${esc(site.name)}" width="${width}" height="${height}">`;
  return site.logoUsesSourceCanvas ? `<span class="brand-crop">${logo}</span>` : logo;
}
const link = (locale, key, title, className = '') =>
  `<a class="${className}" href="${route(locale, key)}">${esc(title)}</a>`;
const list = (items, className) =>
  `<ul class="${className}">${items.map(item => `<li>${icon('check')}${esc(item)}</li>`).join('')}</ul>`;
const panels = entries => entries.map(([title, description]) =>
  `<article class="panel"><h2>${esc(title)}</h2><p>${esc(description)}</p></article>`).join('');
const sectionIntro = ([eyebrow, title, intro]) => `<header class="section-intro">
  <p class="eyebrow">${esc(eyebrow)}</p><h2>${esc(title)}</h2>${intro ? `<p>${esc(intro)}</p>` : ''}
</header>`;

function header(site, t, locale, key, article) {
  const navLink = id => `<a href="${route(locale, id)}"${key === id ? ' aria-current="page"' : ''}>${esc(label(t, id))}</a>`;
  const productLink = product => `<a href="${route(locale, product.id)}">
          <span class="icon-box">${icon(product.icon)}</span><span><b><bdi>${esc(product.name)}</bdi></b>
          <small>${esc(translations[locale][product.id][0])}</small></span></a>`;
  const menuLinks = ([id, children]) => {
    if (id === 'technology' || id === 'resources') {
      const m = menuText(locale)[id];
      const entry = ([page, symbol, text]) => `<a href="${route(locale, page)}"${key === page ? ' aria-current="page"' : ''}>
          <span class="icon-box">${icon(symbol)}</span><span><b>${esc(label(t, page))}</b><small>${esc(text)}</small></span></a>`;
      const feature = ([page, anchor, symbol, title, text]) => `<a class="popover-feature" href="${route(locale, page)}${anchor ? '#' + anchor : ''}"><span class="icon-box">${icon(symbol)}</span><span><b>${esc(title)}</b><small>${esc(text)}</small></span></a>`;
      return `<details class="nav-item ${id}" data-popover>
      <summary>${esc(t.ui[id])}${icon('chevron')}</summary>
      <div class="popover"><div class="popover-items sectors-menu"><div class="popover-group">${m.items.map(entry).join('')}</div>
        <div class="popover-group popover-aside${id === 'resources' ? ' is-highlight' : ''}"><p class="popover-label">${esc(m.aside)}</p>${m.features.map(feature).join('')}</div></div>
      ${link(locale, id, t.pages[id][0], 'popover-index')}</div>
    </details>`;
    }
    if (id === 'solutions') {
      // Un seul menu « Solutions » : par secteur (secteur → segment → solutions), ou par module.
      const l = sectorLabels(locale), g = segMenuText(locale);
      const tabs = { fr: ['Par secteur', 'Par module'], en: ['By sector', 'By module'], ar: ['حسب القطاع', 'حسب الوحدة'] }[locale];
      const enabled = new Map(site.products.filter(p => p.enabled).map(p => [p.id, p]));
      const aside = ([title, text], href, symbol) => `<a class="popover-feature" href="${href}"><span class="icon-box">${icon(symbol)}</span><span><b>${esc(title)}</b><small>${esc(text)}</small></span></a>`;
      const sectorsCol = children.map((sector, i) => `<li><a class="seg-sector${i ? '' : ' is-active'}" href="${route(locale, sector)}" data-seg-sector="${sector}"${key === sector ? ' aria-current="page"' : ''}>${esc(t.sectors[sector][0])}</a></li>`).join('');
      const segCol = children.map((sector, i) => `<ul class="seg-list" data-seg-pane="${sector}"${i ? ' hidden' : ''}>${g.segments[sector].map(([name], k) =>
        `<li><button type="button" class="seg-item${k ? '' : ' is-active'}" data-seg-item="${sector}-${k}" aria-pressed="${k ? 'false' : 'true'}">${esc(name)}</button></li>`).join('')}</ul>`).join('');
      const _unused = sector => (segModules[sector] || []).filter(id2 => enabled.has(id2)).map(id2 => { const p = enabled.get(id2);
        return `<li><a href="${route(locale, id2)}"><bdi>${esc(p.name)}</bdi><small>${esc(translations[locale][id2][0])}</small>${p.status === 'upcoming' ? `<span class="seg-soon">${esc(g.soon)}</span>` : ''}</a></li>`; }).join('');
      const solCol = children.map((sector, i) => g.segments[sector].map(([name, how, items], k) => `<div class="seg-sol" data-seg-sol="${sector}-${k}"${i || k ? ' hidden' : ''}>
          <a class="seg-how" href="${route(locale, sector)}">${esc(how)}${icon('arrow')}</a>
          <ul class="seg-elements">${items.map(([text, mod]) => { const p = enabled.get(mod); return `<li><span>${esc(text)}</span>${p ? `<a href="${route(locale, mod)}" class="seg-tag${p.status === 'upcoming' ? ' is-soon' : ''}"><bdi>${esc(p.name)}</bdi>${p.status === 'upcoming' ? ` · ${esc(g.soon)}` : ''}</a>` : ''}</li>`; }).join('')}</ul></div>`).join('')).join('');
      const byModule = familyMembers(site).map(([family, products]) => `<div class="popover-group">
          <p class="popover-label">${esc(t.families[family][0])}</p>${products.map(productLink).join('')}</div>`).join('');
      return `<details class="nav-item solutions sectors" data-popover>
      <summary>${esc(t.ui.solutions)}${icon('chevron')}</summary>
      <div class="popover seg-menu" data-seg-menu>
        <div class="seg-tabs">${tabs.map((name, i) => `<button type="button" class="seg-tab${i ? '' : ' is-active'}" data-seg-view="${i ? 'module' : 'sector'}" aria-pressed="${i ? 'false' : 'true'}">${esc(name)}</button>`).join('')}</div>
        <div class="seg-view" data-seg-view-pane="sector">
        <div class="seg-col"><p class="seg-label">${esc(g.filter)}</p><ul class="seg-sectors">${sectorsCol}</ul>
          <div class="seg-more">${aside(l.menuMatrix, `${route(locale, 'sectors')}#matrix`, 'grid')}${aside(l.menuDiag, route(locale, 'diagnostic'), 'chart')}</div></div>
        <div class="seg-col seg-col-2"><p class="seg-label">${esc(g.segment)}</p>${segCol}</div>
        <div class="seg-col seg-panel"><p class="seg-label">${esc(g.solutions)}</p>${solCol}</div></div>
        <div class="seg-view seg-modules-view" data-seg-view-pane="module" hidden><div class="popover-items">${byModule}</div></div>
        <div class="seg-foot">${link(locale, 'sectors', t.pages.sectors[0], 'popover-index')}${link(locale, 'solutions', t.ui.allSolutions, 'popover-index')}</div></div>
    </details>`;
    }
    const items = id === 'solutions'
      ? familyMembers(site).map(([family, products]) => `<div class="popover-group">
          <p class="popover-label">${esc(t.families[family][0])}</p>${products.map(productLink).join('')}</div>`)
      : children.map(navLink);
    return `<details class="nav-item ${id}" data-popover>
      <summary>${esc(t.ui[id])}${icon('chevron')}</summary>
      <div class="popover"><div class="popover-items">${items.join('')}</div>
      ${link(locale, id, id === 'solutions' ? t.ui.allSolutions : t.pages[id][0], 'popover-index')}</div>
    </details>`;
  };
  return `<a class="skip" href="#main">${esc(t.ui.skip)}</a>
  <header class="site-header"><div class="wrap header-inner">
    <a class="brand" href="${route(locale, 'home')}" aria-label="${esc(site.name)} · ${esc(t.ui.home)}">
      ${brandImage(site, site.logoLight)}
    </a>
    <details class="mobile-menu" data-popover><summary aria-controls="main-nav">${icon('menu')}<span>${esc(t.ui.menu)}</span></summary></details>
    <nav class="main-nav" id="main-nav" aria-label="${esc(t.ui.nav)}">
      ${navLink('home')}${menus.map(menuLinks).join('')}${navLink('about')}
      ${link(locale, 'demo', t.ui.demo, 'mobile-demo')}
    </nav>
    <div class="header-actions">
      <details class="nav-item language" data-popover>
        <summary aria-label="${esc(t.ui.language)}: ${languages[locale]}">${icon('globe')} <bdi>${locale.toUpperCase()}</bdi> ${icon('chevron')}</summary>
        <div class="popover">
          ${locales.map(lang => `<a href="${route(lang, key, article?.slug)}" lang="${lang}" hreflang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"${lang === locale ? ' aria-current="true"' : ''}>${languages[lang]}</a>`).join('')}
        </div>
      </details>
      ${link(locale, 'demo', t.ui.demo, 'button button-primary header-demo')}
    </div>
  </div></header>`;
}

function footer(site, t, locale) {
  const products = site.products.filter(product => product.enabled);
  const contacts = [
    site.contactEmail ? `<a href="mailto:${esc(site.contactEmail)}"><bdi>${esc(site.contactEmail)}</bdi></a>` : '',
    site.phone ? `<a href="tel:${esc(site.phone.replace(/[^+\d]/g, ''))}"><bdi>${esc(site.phone)}</bdi></a>` : '',
    site.address ? `<address>${esc(site.address)}</address>` : '',
    ...site.socialLinks.map(({ label: name, url }) => `<a href="${esc(url)}">${esc(name)}</a>`),
    ...site.partners.filter(partner => partner.url).map(partner => `<a href="${esc(partner.url)}"><bdi>${esc(partner.name)}</bdi></a>`)
  ].filter(Boolean);
  return `<footer class="site-footer"><div class="wrap">
    <div class="footer-grid">
      <div><a class="brand${site.logoUsesSourceCanvas ? ' brand-plaque' : ''}" href="${route(locale, 'home')}">${brandImage(site, site.logoDark)}</a>
        ${site.logoUsesSourceCanvas ? '' : `<p lang="en" dir="ltr">${esc(site.baseline)}</p>`}</div>
      <div><h2>${esc(t.ui.solutions)}</h2><div class="footer-products">${products.map(p => link(locale, p.id, p.name)).join('')}</div></div>
      <div><h2>${esc(t.ui.footer)}</h2>${['sectors', 'technology', 'security', 'regulation', 'diagnostic', 'answers', 'resources', 'about'].map(id => link(locale, id, label(t, id))).join('')}</div>
      <div><h2>${esc(t.ui.contact)}</h2>${link(locale, 'contact', t.ui.contact)}${link(locale, 'demo', t.ui.demo)}${contacts.join('')}</div>
    </div>
    <p class="footer-sovereignty">${icon('lock')}${esc(sovereigntyTag(locale))}</p>
    <div class="footer-bottom"><div>© <span data-year>${new Date().getUTCFullYear()}</span> <bdi>${esc(site.name)}</bdi>. ${esc(t.ui.rights)} ${esc(site.editorCredit)}</div>
      <div>${link(locale, 'legal', t.ui.legal)}${link(locale, 'privacy', t.ui.privacy)}</div>
    </div>
  </div></footer>`;
}

function sectors(t, locale) {
  return `<div class="sector-grid">${sectorIds.map(id => {
    const [title, description] = t.sectors[id];
    return `<a class="sector-card" href="${route(locale, id === 'payment' ? 'fintech' : id)}">
      <span class="icon-box">${icon(id)}</span><span><b>${esc(title)}</b><span>${esc(description)}</span></span>
    </a>`;
  }).join('')}</div>`;
}

function badge(t, product) {
  return `<span class="badge badge-${product.status}"><i aria-hidden="true"></i>${esc(t.status[product.status])}</span>`;
}

function productCards(site, t, locale, ids) {
  const products = site.products.filter(p => p.enabled && (!ids || ids.includes(p.id)));
  return `<div class="product-grid">${products.map(product => {
    const [subtitle, description] = translations[locale][product.id];
    return `<article class="product-card ${product.id === 'genikyc' ? 'flagship' : ''}">
      <div class="product-top"><span class="icon-box">${icon(product.icon)}</span>
        ${product.id === 'genikyc' ? `<span class="flag-label">${esc(t.ui.flagship)}</span>` : ''}</div>
      <h3><bdi>${esc(product.name)}</bdi></h3><p class="product-subtitle">${esc(subtitle)}</p>
      <p>${esc(description)}</p><div class="product-bottom">${badge(t, product)}
        ${link(locale, product.id, t.ui.details, 'text-link')}</div></article>`;
  }).join('')}</div>`;
}

// Familles non vides, dans l’ordre de routes.mjs, avec leurs produits actifs.
function familyMembers(site) {
  return families
    .map(family => [family, site.products.filter(p => p.enabled && p.family === family)])
    .filter(([, products]) => products.length);
}

// heading : 'h2' sur la page Solutions, 'label' quand la section porte déjà un titre h2.
function familyGroups(site, t, locale, heading = 'label') {
  return `<div class="family-list">${familyMembers(site).map(([family, products]) => {
    const [title, description] = t.families[family];
    const head = heading === 'h2' ? `<h2>${esc(title)}</h2>` : `<p class="family-title">${esc(title)}</p>`;
    return `<div class="family"><header class="family-head"><span class="family-index" aria-hidden="true">${families.indexOf(family) + 1}</span>
      <div>${head}<p>${esc(description)}</p></div></header>
      ${productCards(site, t, locale, products.map(p => p.id))}</div>`;
  }).join('')}</div>`;
}

function referenceList(locale, ids) {
  return `<ul class="reference-list">${ids.map(id => {
    const { url, [locale]: [title, note] } = references[id];
    return `<li><a href="${esc(url)}" rel="noopener">${esc(title)}</a><span>${esc(note)}</span></li>`;
  }).join('')}</ul>`;
}

function workflow(site, t, locale) {
  return `<div class="workflow">${t.workflow.map(([title, description], i) => {
    const product = site.products.find(p => p.id === modules[i] && p.enabled)
      ?? site.products.find(p => p.id === 'genikyc' && p.enabled);
    return `<details class="flow-step" name="customer-flow"${i === 0 ? ' open' : ''}>
      <summary><span class="icon-box">${icon(flowIcons[i])}</span><strong>${esc(title)}</strong>${icon('chevron')}</summary>
      <div class="flow-body"><p>${esc(description)}</p>${product ? link(locale, product.id, product.name, 'pill') : ''}</div>
    </details>`;
  }).join('')}</div>`;
}

function partners(site, t) {
  const cards = site.partners.map((partner, i) => {
    const [tag, role, points] = t.home.partnerRoles[i] ?? ['', '', []];
    const name = `<bdi>${esc(partner.name)}</bdi>`;
    const mark = partner.logo ? `<img src="${esc(partner.logo)}" alt="${esc(partner.name)}" loading="lazy" width="168" height="48">` : name;
    return `<article class="partner-card"><header><span class="icon-box">${icon(i ? 'layers' : 'bank')}</span><div><p class="partner-tag">${esc(tag)}</p>
      <h3>${partner.url ? `<a href="${esc(partner.url)}">${mark}</a>` : mark}</h3></div></header>
      <p class="partner-role">${esc(role)}</p><ul>${points.map(point => `<li>${icon('check')}${esc(point)}</li>`).join('')}</ul></article>`;
  });
  return `<div class="partner-duo">${cards.join('<span class="partner-plus" aria-hidden="true">+</span>')}</div>
    <p class="partner-result">${icon('arrow')}${esc(t.home.partnerResult)}</p>`;
}

function articleCards(t, locale, articles) {
  return `<div class="article-grid" data-articles>${articles.map(entry => {
    const [title, intro] = entry.text[locale];
    return `<article class="panel" data-category="${entry.category}">
      <p class="eyebrow">${esc(t.categories[entry.category])}</p>
      <h3><a href="${route(locale, 'resources', entry.slug)}">${esc(title)}</a></h3><p>${esc(intro)}</p>
    </article>`;
  }).join('')}</div>`;
}

function cta(t, locale) {
  return `<section class="cta"><div class="wrap cta-inner"><div><h2>${esc(t.ui.cta)}</h2><p>${esc(t.ui.ctaText)}</p>
      <ol class="cta-steps">${t.ui.ctaSteps.map(step => `<li>${esc(step)}</li>`).join('')}</ol></div>
    <div class="actions">${link(locale, 'demo', t.ui.demo, 'button button-accent')}${link(locale, 'diagnostic', t.ui.ctaDiag, 'button button-outline')}</div>
  </div></section>`;
}

function benefitChart(type, data) {
  const svg = inner => `<svg viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true" focusable="false">${inner}</svg>`;
  if (type === 'bars') return data.map(([label, width], i) => `<p class="bf-label">${esc(label)}</p>${svg(`<rect class="${i ? 'is-after' : 'is-before'}" width="${width}" height="8"/>`)}`).join('');
  if (type === 'steps') return data.map(([label, count], i) => `<p class="bf-label">${esc(label)}</p>${svg(count > 1
    ? Array.from({ length: count }, (_, k) => `<rect class="is-before" x="${k * (100 / count)}" width="${100 / count - 2}" height="8"/>`).join('')
    : `<rect class="is-after" width="45" height="8"/>`)}`).join('');
  return `<svg class="bf-cal" viewBox="0 0 100 16" preserveAspectRatio="none" aria-hidden="true" focusable="false">${['done', 'done', 'done', 'done', 'soon', 'plan'].map((state, k) =>
    `<rect class="is-${state}" x="${k * 17}" width="15" height="16"/>`).join('')}</svg><p class="bf-label">${esc(data)}</p>`;
}

function benefits(b) {
  return `<section class="band benefits"><div class="wrap">${sectionIntro([b.eyebrow, b.title, b.intro])}
    <ul class="bf-grid">${b.items.map(([symbol, title, text, type, data]) => `<li class="bf-card">${icon(symbol)}<h3>${esc(title)}</h3><p>${esc(text)}</p>
      <div class="bf-chart">${benefitChart(type, data)}</div></li>`).join('')}</ul>
    <p class="bf-note">${esc(b.note)}</p></div></section>`;
}

function home(site, t, locale, articles) {
  const h = t.home;
  const lc = diagramText[locale].lifecycle;
  const productHref = id => route(locale, id);
  return `<section class="hero hero-simple"><div class="wrap hero-simple-grid">
    <div class="hero-copy"><img class="hero-logo" src="/assets/brand/logo-hero.png" alt="${esc(site.name)}" width="1272" height="239">
      <h1 class="hero-hook">${h.hook.map((line, i) => i === h.hook.length - 1 ? `<em>${esc(line)}</em>` : `<span>${esc(line)}</span>`).join(' ')}</h1>
      <p class="hero-intro">${esc(h.intro)}</p>
      <div class="actions"><a class="button button-arrow" href="${route(locale, 'demo')}"><span class="arrow-dot" aria-hidden="true">${icon('arrow')}</span>${esc(t.ui.demo)}</a></div>
    </div>
    <figure class="hero-film video-frame"><video autoplay muted loop playsinline controls preload="metadata" poster="/assets/video/geni-presentation-poster.jpg" aria-label="${esc(h.introBlock.label)}">
      <source src="/assets/video/geni-presentation-fr.mp4" type="video/mp4"></video></figure>
  </div></section>
  <section class="band intro-text"><div class="wrap intro-split"><div><p class="eyebrow">${esc(h.introBlock.eyebrow)}</p><h2>${esc(h.introBlock.title)}</h2></div>
    <div class="intro-paras">${[].concat(h.introBlock.text).map(par => `<p>${esc(par)}</p>`).join('')}</div></div></section>
  ${(() => { const pp = peopleText[locale]; return `<section class="band people-band"><div class="wrap people-split">
    <div class="people-head"><p class="eyebrow">${esc(pp.eyebrow)}</p><h2>${esc(pp.title)}</h2><p>${esc(pp.text)}</p>${credit(locale, 'solutions/genikyc.jpg')}</div>
    <figure class="people-single"><img src="/assets/solutions/genikyc.jpg" alt="${esc(pp.photos[0][1])}" width="1005" height="540" loading="lazy" decoding="async"></figure>
  </div></section>`; })()}
  <section class="band profiles-band"><div class="wrap">${sectionIntro(profileIntro(locale))}${profileCards(locale, link)}</div></section>
  <section class="band"><div class="wrap">${sectionIntro(h.portfolio)}${familyGroups(site, t, locale)}<p class="scope">${icon('document')}${esc(t.ui.scope)}</p></div></section>
  ${benefits(h.benefits)}
  <section class="band soft"><div class="wrap">${sectionIntro([h.workflow[0], h.workflow[1], lc.intro])}${lifecycleDiagram(site, t, locale, productHref)}
    <div class="flow-layout flow-detail"><div><h3>${esc(lc.detailTitle)}</h3><p>${esc(h.workflow[2])}</p></div>${workflow(site, t, locale)}</div></div></section>
  <section class="band context"><div class="wrap split">${sectionIntro(h.context)}
    <div class="context-panel">${list(h.contextPoints, 'check-list')}
    <div class="actions">${link(locale, 'regulation', t.ui.regulationCta, 'button button-primary')}</div></div></div></section>
  <section class="band sector-band"><div class="wrap">${sectionIntro(h.sectors)}${sectors(t, locale)}</div></section>
  ${sovereigntyBand(locale, { link, refs: lawRefs(locale) })}
  <section class="band"><div class="wrap">${sectionIntro(h.partnership)}${partners(site, t)}</div></section>
  <section class="band architecture"><div class="wrap split">${sectionIntro(h.tech)}
    <div class="architecture-panel"><figure class="ai-demo" aria-label="${esc(h.techDemo.title)}"><p class="ai-demo-title">${icon('document')}${esc(h.techDemo.title)}</p>
      <dl>${h.techDemo.rows.map(([label, value, extra]) => `<div class="ai-demo-row${extra === 'human' ? ' is-human' : ''}"><dt>${esc(label)}</dt><dd>${esc(value)}${typeof extra === 'number'
        ? `<svg class="ai-demo-bar" viewBox="0 0 100 6" aria-hidden="true" focusable="false"><rect width="100" height="6" rx="3"></rect><rect class="fill" width="${extra}" height="6" rx="3"></rect></svg>`
        : extra && extra !== 'human' ? `<span class="ai-demo-tag">${esc(extra)}</span>` : extra === 'human' ? icon('user') : ''}</dd></div>`).join('')}</dl>
      <figcaption>${esc(h.techDemo.caption)}</figcaption></figure>
    <ul class="ai-points">${h.techPoints.map(point => `<li>${icon('check')}${esc(point)}</li>`).join('')}</ul>
    <div class="actions">${link(locale, 'technology', t.ui.technology, 'button button-accent')}${link(locale, 'security', t.ui.security, 'button button-outline')}</div></div></div></section>
  <section class="band soft"><div class="wrap">${sectionIntro(h.insights)}
    ${articles.length ? articleCards(t, locale, articles.slice(0, 3)) : `<div class="latest-grid">${latestWatchCards(locale)}
      <aside class="latest-more"><p class="latest-more-title">${esc(h.insightsMore.also)}</p>${h.insightsMore.links.map(([id, label, text]) =>
        `<a href="${route(locale, 'resources')}#${id}"><strong>${esc(label)}</strong><span>${esc(text)}</span></a>`).join('')}</aside></div>`}
    <a class="text-link" href="${route(locale, 'resources')}#veille">${esc(h.insightsMore.all)}</a></div></section>
${cta(t, locale)}
  <section class="band numbers"><div class="wrap">${sectionIntro([h.numbers.eyebrow, h.numbers.title, ''])}
    <ul class="num-grid">${h.numbers.items.map(([value, text], i) => `<li class="num-${i + 1}"><b><bdi>${esc(value)}</bdi></b><p>${esc(text)}</p></li>`).join('')}</ul>
    <p class="num-note">${esc(h.numbers.note)}</p></div></section>`;
}

function pageHero(t, locale, title, intro, eyebrow, extra = '', symbol = 'layers', aside = '') {
  return `<section class="page-hero"><div class="wrap">
    <div class="page-hero-text"><p class="eyebrow">${esc(eyebrow)}</p><h1 dir="auto">${esc(title)}</h1><p>${esc(intro)}</p>${extra}</div>
    ${aside || `<span class="hero-symbol">${icon(symbol)}</span>`}
  </div></section>`;
}

function videoLayout(v, file) {
  return `<div class="video-layout">
    <div class="video-text"><p class="eyebrow">${esc(v.eyebrow)}</p><h2>${esc(v.title)}</h2>${[].concat(v.text).map(par => `<p>${esc(par)}</p>`).join('')}${v.lang ? `<p class="video-lang">${esc(v.lang)}</p>` : ''}
      <details class="video-transcript"><summary>${esc(v.transcript)}</summary><ol>${v.steps.map(step => `<li>${esc(step)}</li>`).join('')}</ol></details></div>
    <figure class="video-frame"><video controls preload="none" playsinline poster="/assets/video/${file}-poster.jpg" aria-label="${esc(v.label)}">
      <source src="/assets/video/${file}-fr.mp4" type="video/mp4"></video></figure>
  </div>`;
}

function productVideo(t) {
  return `<section class="band video-band"><div class="wrap">${videoLayout(t.ui.video, 'genikyc')}</div></section>`;
}

function productPage(site, t, locale, product) {
  const [subtitle, intro, problem, features, use, flow, benefits, integration, faq] = translations[locale][product.id];
  const sections = [[t.ui.problem, problem], [t.ui.use, use], [t.ui.outcomes, benefits], [t.ui.integration, integration]];
  const related = { genikyc: ['geniocr', 'geniscreen', 'genirevision'], geniocr: ['genikyc', 'genifraud'], genifraud: ['geniocr', 'genikyc'],
    geniscreen: ['genirisk', 'genikyc'], genirisk: ['geniscreen', 'genikyc'], genirevision: ['genikyc', 'geniscreen'], geniaml: ['genirisk', 'geniscreen'] }[product.id] ?? ['genikyc'];
  const eyebrow = product.id === 'genikyc' ? t.ui.flagship : t.ui.product;
  const flowList = `<ol class="product-flow">${flow.map((step, i) => `<li><span class="icon-box">${icon(['document','grid','search','check'][i])}</span>${esc(step)}</li>`).join('')}</ol>`;
  // Fiche « vitrine » : enjeux et bénéfices, blocs illustrés, puis cas d’usage et parcours.
  const showcase = hasBlocks(locale, product.id) ? `
    <section class="band"><div class="wrap split">
      <div><h2>${esc(t.ui.problem)}</h2><p class="lead">${esc(problem)}</p></div>
      <article class="panel panel-accent"><h2>${esc(t.ui.outcomes)}</h2><p>${esc(benefits)}</p></article>
    </div></section>
    <section class="band soft"><div class="wrap"><h2>${esc(t.ui.features)}</h2>${featureBlocks(locale, product.id, product.name.replace(/^Geni/, '').toUpperCase())}</div></section>
    <section class="inline-cta"><div class="wrap inline-cta-inner"><p>${esc(t.ui.midCta.replace('{product}', product.name))}</p>
      ${link(locale, 'demo', t.ui.demo, 'button button-primary')}</div></section>
    <section class="band"><div class="wrap split">
      <div><h2>${esc(t.ui.use)}</h2><p class="lead">${esc(use)}</p>
        <div class="subsection"><h2>${esc(t.ui.integration)}</h2><p>${esc(integration)}</p></div></div>
      <div><h2>${esc(t.ui.flow)}</h2>${flowList}</div>
    </div></section>` : '';
  const rest = () => `${product.id === 'genikyc' ? productVideo(t) : ''}${product.id === 'geniscreen' ? screenRadar(locale) : ''}${hasBlocks(locale, product.id) ? showcase : `
    <section class="band"><div class="wrap">
      <div class="panel-grid">${panels(sections)}</div>
    </div></section>
    <section class="band soft"><div class="wrap split">
      <div><h2>${esc(t.ui.features)}</h2>${list(features, 'check-list')}</div>
      <div><h2>${esc(t.ui.flow)}</h2>${flowList}</div>
    </div></section>`}${product.id === 'genikyc' ? uboSection(locale) : ''}
${productBottom(site, locale, product, { t, link, faq: (lang, id) => translations[lang][id][8], refs: `<details class="subsection refs"><summary>${esc(t.ui.sources)} <span class="refs-count">(${productReferences[product.id].length})</span>${icon('chevron')}</summary>
          ${referenceList(locale, productReferences[product.id])}
          <p class="note">${esc(t.ui.sourcesNote)} ${link(locale, 'regulation', t.pages.regulation[0], 'text-link')}</p></details>` })}
    <section class="band soft"><div class="wrap"><h2>${esc(t.ui.related)}</h2>${productCards(site, t, locale, related.filter(id => id !== product.id))}</div></section>${cta(t, locale)}`;
  const clm = clmText[locale][product.id];
  if (clm) {
    const pills = [1, 2, 3, 4, 5].map(i => `<span class="clm-pill clm-pill-${i}"><img src="/assets/clm/${product.id}-${i}.jpg" alt="" width="330" height="720" loading="${i < 3 ? 'eager' : 'lazy'}"></span>`).join('');
    const hero = `<section class="page-hero product-hero clm-hero"><div class="wrap">
    <div class="page-hero-text"><p class="eyebrow">${esc(eyebrow)}</p><h1 dir="auto">${esc(product.name)}</h1>
      ${tagline(locale, product.id) ? `<p class="product-tagline">${esc(tagline(locale, product.id))}</p>` : ''}<p class="clm-lead">${esc(clm.lead)}</p><p>${esc(clm.text)}</p>
      <div class="actions">${badge(t, product)}<a class="button button-arrow" href="${route(locale, 'demo')}"><span class="arrow-dot" aria-hidden="true">${icon('arrow')}</span>${esc(t.ui.demo)}</a></div></div>
    <div class="clm-pills" role="img" aria-label="${esc(clm.alt)}">${pills}</div>
  </div></section>
  <section class="band clm-power"><div class="wrap clm-power-grid">
    <div class="clm-power-text"><h2>${esc(clm.title)}</h2><p>${esc(clm.intro)}</p></div>
    <ol class="clm-steps">${clm.points.map(([title, text], i) => `<li><span class="clm-num">${i + 1}</span><div><h3>${esc(title)}</h3><p>${esc(text)}</p></div></li>`).join('')}</ol>
  </div></section>
  ${(() => { const ph = photoText[locale][product.id]; if (!ph) return ''; const [eb, ti, tx, alt] = ph;
    return `<section class="band clm-photo"><div class="wrap clm-photo-grid">
    <div class="clm-photo-text"><p class="eyebrow">${esc(eb)}</p><h2>${esc(ti)}</h2><p>${esc(tx)}</p>${credit(locale, `solutions/${product.id}.jpg`)}</div>
    ${['genikyc', 'geniscreen', 'genirevision'].includes(product.id) ? `<div class="clm-wins clm-wins-plain"><img src="/assets/solutions/${product.id}.jpg" alt="${esc(alt)}" loading="lazy" decoding="async"><span class="clm-plain-tube" aria-hidden="true"></span></div>` : `<div class="clm-wins" role="img" aria-label="${esc(alt)}">${[1, 2, 3, 4].map(i => `<span class="clm-pipe clm-pipe-${i}" aria-hidden="true"><img src="/assets/solutions/${product.id}.jpg" alt="" loading="lazy" decoding="async"></span>`).join('')}</div>`}
  </div></section>`; })()}
  <section class="band clm-show"><div class="wrap">${(() => {
    const [dTitle, dDesc, dIcon] = visualText[locale].deck[product.id];
    const [show, hide] = { fr: ['Afficher le résultat', 'Masquer le résultat'], en: ['Show the result', 'Hide the result'], ar: ['عرض النتيجة', 'إخفاء النتيجة'] }[locale];
    return `<details class="clm-reveal"><summary><span class="clm-teaser"><span class="clm-teaser-head"><span class="clm-teaser-icon" aria-hidden="true">${icon(dIcon)}</span><span class="clm-teaser-text"><span class="clm-teaser-name"><bdi>${esc(product.name)}</bdi></span><strong>${esc(dTitle)}</strong><span>${esc(dDesc)}</span></span></span>${clmSchema(locale, product)}</span><span class="button button-arrow clm-reveal-btn"><span class="arrow-dot" aria-hidden="true">${icon('arrow')}</span><span class="when-closed">${esc(show)}</span><span class="when-open">${esc(hide)}</span></span></summary>
      <div class="product-visual">${productVisual(locale, product.id)}</div></details>`; })()}</div></section>
  <section class="band clm-acc"><div class="wrap clm-acc-wrap">
    <h2>${esc(clm.deliversTitle)}</h2><p class="clm-acc-sub">${esc(clm.deliversSub)}</p>
    <div class="acc">${clm.delivers.map(([name, strong, text], i) => `<details class="acc-item"${i ? '' : ' open'}><summary><span class="acc-sign" aria-hidden="true"></span>${esc(name)}</summary>
      <div class="acc-body"><p><b>${esc(strong)}</b></p><p>${esc(text)}</p></div></details>`).join('')}</div>
    <h2 class="clm-acc-second">${esc(clm.addonsTitle)}</h2><p class="clm-acc-sub">${esc(clm.addonsSub)}</p>
    <div class="acc is-addons">${site.products.filter(p => p.enabled && p.id !== product.id).map(p => {
      const [sub, intro2, , feats] = translations[locale][p.id];
      return `<details class="acc-item"><summary><span class="acc-sign" aria-hidden="true"></span><span><bdi>${esc(p.name)}</bdi> · ${esc(sub)}</span>${p.status === 'upcoming' ? `<span class="acc-soon">${esc(clm.soon)}</span>` : ''}</summary>
      <div class="acc-body"><p>${esc(intro2)}</p><ul>${feats.slice(0, 5).map(f => `<li>${esc(f)}</li>`).join('')}</ul>${link(locale, p.id, clm.see.replace('{name}', p.name), 'text-link')}</div></details>`; }).join('')}</div>
  </div></section>`;
    return hero + rest();
  }
  return `<section class="page-hero product-hero"><div class="wrap">
    <div class="page-hero-text"><p class="eyebrow">${esc(eyebrow)}</p><h1 dir="auto">${esc(product.name)}</h1>
      ${tagline(locale, product.id) ? `<p class="product-tagline">${esc(tagline(locale, product.id))}</p>` : ''}<p class="product-hero-sub">${esc(subtitle)}</p><p>${esc(intro)}</p>${listStrip(locale, product.id)}
      <div class="actions">${badge(t, product)}${link(locale, 'demo', t.ui.demo, 'button button-accent')}</div></div>
    <div class="product-visual">${productVisual(locale, product.id)}</div>
  </div></section>
${rest()}`;
}


// Schéma façon ID&V : étiquettes reliées à l'écran du module, entrée et sortie en pointillés.
function clmSchema(locale, product) {
  const [tags, input, output] = schemaText[locale][product.id];
  const rtl = locale === 'ar';
  const [inX, outX] = rtl ? [574, 6] : [6, 574];
  const tx = [242, 360, 478];
  const node = (x, label, out) => `<g><rect x="${x}" y="120" width="140" height="96" rx="14" fill="${out ? '#3cc9ad' : '#f4f8f5'}" fill-opacity="${out ? '.14' : '.08'}" stroke="${out ? '#3cc9ad' : '#9fd9c9'}" stroke-width="1.5"/>
    ${out ? `<circle cx="${x + 70}" cy="152" r="15" fill="#3cc9ad"/><path d="M${x + 63} 152l5 5 9-10" fill="none" stroke="#0f2f2a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`
      : `<rect x="${x + 54}" y="136" width="32" height="34" rx="5" fill="none" stroke="#9fd9c9" stroke-width="1.5"/><path d="M${x + 61} 147h18M${x + 61} 154h18M${x + 61} 161h11" stroke="#9fd9c9" stroke-width="1.5" stroke-linecap="round"/>`}
    <text x="${x + 70}" y="196" text-anchor="middle" font-size="12" fill="#f4f8f5">${esc(label)}</text></g>`;
  // Écran central : scan d'une pièce d'identité fictive, et les contrôles du module à côté.
  const X = (x, w = 0) => rtl ? 720 - x - w : x;
  const idLabel = { fr: 'PIÈCE D’IDENTITÉ', en: 'ID DOCUMENT', ar: 'بطاقة التعريف' }[locale];
  const card = `<rect x="${X(211, 156)}" y="120" width="156" height="104" rx="8" fill="#f6e4dd" stroke="#e2c3b8"/>
    <rect x="${X(211, 156)}" y="120" width="156" height="17" rx="8" fill="#e9cbc0"/><rect x="${X(211, 156)}" y="129" width="156" height="8" fill="#e9cbc0"/>
    <text x="${X(289)}" y="132" text-anchor="middle" font-size="7.5" font-weight="700" letter-spacing=".6" fill="#7a4b3f">${esc(idLabel)}</text>
    <rect x="${X(220, 40)}" y="144" width="40" height="50" rx="4" fill="#ffffff" stroke="#e2c3b8"/>
    <circle cx="${X(240)}" cy="162" r="9" fill="#a9bdb7"/><path d="M${X(rtl ? 254 : 226)} 192c2-11 8-14 14-14s12 3 14 14z" fill="#a9bdb7"/>
    ${[150, 161, 172, 183].map((y, i) => `<rect x="${X(268, [86, 70, 80, 56][i])}" y="${y}" width="${[86, 70, 80, 56][i]}" height="5" rx="2.5" fill="#d9b6aa"/>`).join('')}
    <text x="${X(289)}" y="207" text-anchor="middle" direction="ltr" font-size="7" font-family="monospace" fill="#8a6a60">IDDZA&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</text>
    <text x="${X(289)}" y="217" text-anchor="middle" direction="ltr" font-size="7" font-family="monospace" fill="#8a6a60">&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</text>
    <path d="M${X(203)} 124V112H${X(215)}M${X(375)} 124V112H${X(363)}M${X(203)} 220V232H${X(215)}M${X(375)} 220V232H${X(363)}" fill="none" stroke="#3cc9ad" stroke-width="2.4" stroke-linecap="round"/>
    <rect x="${X(205, 168)}" y="176" width="168" height="2.5" rx="1.25" fill="#3cc9ad" fill-opacity=".75"/>`;
  const checks = tags.map((tag, i) => {
    const warn = i === 2 && product.status === 'upcoming';
    return `<rect x="${X(384, 126)}" y="${128 + i * 32}" width="126" height="24" rx="12" fill="#f1f6f4"/>
    <circle cx="${X(397)}" cy="${140 + i * 32}" r="7" fill="${warn ? '#e8a857' : '#3cc9ad'}"/><path d="M${X(397) - 3.5} ${140 + i * 32}l2.5 2.5 4.5-5" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="${X(410)}" y="${144 + i * 32}" text-anchor="start" font-size="10" fill="#163a33">${esc(tag)}</text>`; }).join('');
  const lines = card + checks + `<rect x="${X(384, 126)}" y="226" width="126" height="20" rx="10" fill="#163a33"/><text x="${X(447)}" y="239.5" text-anchor="middle" font-size="9.5" font-weight="600" fill="#ffffff">${esc({ fr: 'Résultat prêt', en: 'Result ready', ar: 'النتيجة جاهزة' }[locale])}</text>`;
  return `<svg class="clm-schema" viewBox="0 0 720 280" role="img" aria-label="${esc([input, product.name, output].join(' → '))}">
    ${tags.map((tag, i) => `<g><rect x="${tx[i] - 56}" y="8" width="112" height="28" rx="14" fill="#3cc9ad"/><text x="${tx[i]}" y="26.5" text-anchor="middle" font-size="11.5" font-weight="600" fill="#0f2f2a">${esc(tag)}</text>
      <path d="M${tx[i]} 36V82" stroke="#3cc9ad" stroke-width="2" stroke-dasharray="2 5" stroke-linecap="round"/></g>`).join('')}
    <rect x="195" y="82" width="330" height="190" rx="14" fill="#fffdf9" stroke="#3cc9ad" stroke-width="2" stroke-dasharray="3 5"/>
    <rect x="203" y="90" width="314" height="174" rx="9" fill="#ffffff"/>
    <circle cx="217" cy="103" r="3.5" fill="#e88a7d"/><circle cx="228" cy="103" r="3.5" fill="#e8c357"/><circle cx="239" cy="103" r="3.5" fill="#3cc9ad"/>
    <text x="${rtl ? 505 : 255}" y="107" text-anchor="${rtl ? 'end' : 'start'}" direction="ltr" font-size="11" font-weight="600" fill="#163a33">${esc(product.name)}</text>
    ${lines}
    <path d="M${rtl ? 574 : 146} 168H${rtl ? 532 : 188}" stroke="#9fd9c9" stroke-width="2" stroke-dasharray="2 5" stroke-linecap="round"/>
    <path d="M${rtl ? 188 : 532} 168H${rtl ? 148 : 572}" stroke="#3cc9ad" stroke-width="2" stroke-dasharray="2 5" stroke-linecap="round"/>
    <path d="${rtl ? 'M154 162l-7 6 7 6' : 'M566 162l7 6-7 6'}" fill="none" stroke="#3cc9ad" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    ${node(inX, input, false)}${node(outX, output, true)}
  </svg>`;
}

function contact(site, t, locale, key) {
  const demo = key === 'demo';
  const address = (demo ? site.demoEmail : site.contactEmail);
  const subject = demo ? t.ui.demoSubject : t.ui.emailSubject;
  const url = `mailto:${address}?subject=${encodeURIComponent(subject)}${demo ? `&body=${encodeURIComponent(t.ui.demoBody)}` : ''}`;
  return `<div class="contact-box"><span class="icon-box">${icon('mail')}</span>
    <div>${address ? `<p><bdi>${esc(address)}</bdi></p><div class="actions">
      <a class="button button-primary" href="${esc(url)}">${esc(t.ui.email)}</a>
      <button type="button" class="button button-light" data-copy="${esc(address)}" data-success="${esc(t.ui.copied)}" data-failure="${esc(t.ui.copyFailed)}" hidden>${esc(t.ui.copy)}</button></div>
      <p role="status" data-copy-status></p>` : `<p>${esc(t.ui.emailPending)}</p>`}
      ${site.demoUrl && demo ? `<p><a href="${esc(site.demoUrl)}">${esc(t.ui.demo)}</a></p>` : ''}
      ${link(locale, 'privacy', t.ui.privacy, 'text-link')}
    </div></div>`;
}

function generic(site, t, locale, key, articles) {
  const [title, intro, sections = []] = t.pages[key];
  const extra = legalPages.includes(key) && !site.legalApproved ? `<p class="draft">${esc(t.ui.draft)}</p>` : '';
  const symbols = { solutions:'grid', sectors:'bank', bank:'bank', finance:'finance', fintech:'payment', insurance:'insurance', post:'post', technology:'layers', security:'shield', resources:'document', about:'globe', diagnostic:'chart', tour:'search', answers:'document', contact:'mail', demo:'mail', legal:'document', privacy:'lock' };
  let content = sections.length ? `<div class="panel-grid">${panels(sections)}</div>` : '';

  if (key === 'solutions') content += familyGroups(site, t, locale, 'h2') + `<p class="scope">${icon('document')}${esc(t.ui.scope)}</p>`
    + solutionsContent(site, locale, { link }) + sectorMatrix(site, locale, { link });
  if (key === 'sectors') content += sectors(t, locale);
  if (key === 'sectors') content += sectorMatrix(site, locale, { link });
  if (hasSectorPower(key)) {
    // Page Secteur refaite façon fiche GeniKYC : cinq points, puis les modules GENI du secteur en accordéon.
    const who = { fr: { bank: 'les banques', finance: 'les établissements financiers', fintech: 'la FinTech', insurance: 'les assurances' },
      en: { bank: 'banks', finance: 'financial institutions', fintech: 'FinTechs', insurance: 'insurers' },
      ar: { bank: 'البنوك', finance: 'المؤسسات المالية', fintech: 'التقنية المالية', insurance: 'التأمين' } }[locale][key];
    const acc = { fr: [`Les modules GENI pour ${who}`, 'Activez ceux dont votre parcours a besoin', 'Voir {name}', 'À venir'],
      en: [`GENI modules for ${who}`, 'Turn on the ones your journey needs', 'See {name}', 'Coming'],
      ar: [`وحدات GENI لـ${who}`, 'فعّلوا ما يحتاجه مساركم', 'عرض {name}', 'قادم'] }[locale];
    const mods = sectorModules[key].map(id => site.products.find(p => p.id === id && p.enabled)).filter(Boolean);
    content = sectorPower(locale, key) + `<div class="subsection clm-acc sector-acc"><div class="clm-acc-wrap"><h2>${esc(acc[0])}</h2><p class="clm-acc-sub">${esc(acc[1])}</p>
      <div class="acc">${mods.map(p => { const [sub, intro2, , feats] = translations[locale][p.id];
        return `<details class="acc-item"><summary><span class="acc-sign" aria-hidden="true"></span><span><bdi>${esc(p.name)}</bdi> · ${esc(sub)}</span>${p.status === 'upcoming' ? `<span class="acc-soon">${esc(acc[3])}</span>` : ''}</summary>
        <div class="acc-body"><p>${esc(intro2)}</p><ul>${feats.slice(0, 5).map(f => `<li>${esc(f)}</li>`).join('')}</ul>${link(locale, p.id, acc[2].replace('{name}', p.name), 'text-link')}</div></details>`; }).join('')}</div></div></div>`;
  } else if (sectorOrder.includes(key)) content += sectorContent(site, locale, key, { t, link, refs: ids => referenceList(locale, ids), regulationHref: route(locale, 'regulation') }) +
    `<h2>${esc(t.ui.related)}</h2>${productCards(site, t, locale, sectorModules[key].filter(id => site.products.some(p => p.id === id && p.enabled)).slice(0, 3))}`;
  if (key === 'technology') content = architectureDiagram(site, t, locale, id => route(locale, id)) + content + `<p>${link(locale, 'security', t.ui.security, 'text-link')}</p>`;
  if (key === 'security') content = sovereigntyBand(locale, { link, refs: lawRefs(locale) }, 'box') + `<div class="video-inline">${videoLayout(t.ui.videoIa, 'geni-ia')}</div>` + rolesDiagram(locale) + content + `<p class="link-row">${link(locale, 'privacy', t.ui.privacy, 'text-link')} <a class="text-link" href="${route(locale, 'resources')}#veille">${esc(t.ui.aiWatch)}</a></p>`;
  const ctx = { t, link, faq: (lang, id) => translations[lang][id][8] };
  if (key === 'diagnostic') content += diagnosticContent(site, locale, ctx);
  if (key === 'tour') content += tourContent(site, locale, ctx);
  if (key === 'answers') content += answersContent(site, locale, ctx);
  if (key === 'about') content = aboutContent(site, locale, { link, refs: lawRefs(locale), badge: product => badge(t, product), subtitle: (lang, id) => translations[lang][id][0] }) + content;
  if (key === 'about') content += `<div class="subsection">${sectionIntro(t.home.partnership)}${partners(site, t)}</div>`;
  if (key === 'demo') content = `<div class="subsection"><h2>${esc(t.demoSteps[0])}</h2><ol class="steps">${t.demoSteps[1].map(([step, text]) =>
    `<li><h3>${esc(step)}</h3><p>${esc(text)}</p></li>`).join('')}</ol></div>` + content;
  if (['contact', 'demo'].includes(key)) content = contact(site, t, locale, key) + content;
  if (key === 'privacy') content += `<div class="subsection"><h2>${esc(t.ui.sources)}</h2>
    <ul class="source-list">${legalSources.map(([name, url]) => `<li><a href="${url}"><bdi>${name}</bdi></a></li>`).join('')}</ul>
    ${site.privacyEmail ? `<a href="mailto:${esc(site.privacyEmail)}"><bdi>${esc(site.privacyEmail)}</bdi></a>` : ''}</div>`;
  if (key === 'resources') content = resourcesContent(site, locale, { link, route, label: id => label(t, id), refs: ids => referenceList(locale, ids), hasArticles: articles.length > 0, articles: articles.length
    ? `<div class="filters" hidden data-filters><label for="category">${esc(t.ui.category)}</label>
       <select id="category"><option value="">${esc(t.ui.all)}</option>${categories.map(cat => `<option value="${cat}">${esc(t.categories[cat])}</option>`).join('')}</select></div>
       ${articleCards(t, locale, articles)}<p hidden data-empty-category>${esc(t.ui.noMatches)}</p>`
    : `<ul class="category-list">${categories.map(cat => `<li>${esc(t.categories[cat])}</li>`).join('')}</ul><p class="empty">${esc(t.ui.empty)}</p>` });
  const rh = key === 'resources' ? resourcesHero(locale) : null;
  return pageHero(t, locale, title, intro, t.ui.institution, extra + (rh?.extra ?? ''), symbols[key], rh?.aside ?? '') +
    `<section class="band"><div class="wrap">${content}</div></section>` +
    (legalPages.includes(key) || ['contact', 'demo'].includes(key) ? '' : cta(t, locale));
}

function regulationPage(site, t, locale) {
  const r = t.regulation;
  const [title, intro] = t.pages.regulation;
  const productLink = id => {
    const product = site.products.find(p => p.id === id && p.enabled);
    return product ? link(locale, id, product.name, 'pill') : '';
  };
  return pageHero(t, locale, title, intro, t.ui.institution, `<p class="as-of">${esc(r.asOf)}</p>`, 'document') +
    `<section class="band brief-band"><div class="wrap"><div class="country-brief"><h2>${esc(r.brief[0])}</h2>
      <dl>${r.brief[1].map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl></div></div></section>
    <section class="band"><div class="wrap split">${sectionIntro(r.timelineIntro)}
      <div><ol class="timeline">${r.timeline.map(([date, text]) => `<li><time>${esc(date)}</time><p>${esc(text)}</p></li>`).join('')}</ol>
      <p><a class="text-link" href="${route(locale, 'resources')}#veille">${esc(r.watchLink)}</a></p></div>
    </div></section>
    <section class="band soft"><div class="wrap">${sectionIntro(r.impactIntro)}
      <div class="panel-grid">${r.impacts.map(([heading, text, ids]) => `<article class="panel"><h3>${esc(heading)}</h3><p>${esc(text)}</p>
        <p class="pill-row">${ids.map(productLink).join('')}</p></article>`).join('')}</div>
    </div></section>
    <section class="band"><div class="wrap">${sectionIntro(r.textsIntro)}${hierarchyDiagram(locale)}
      ${referenceGroups.map(([group, ids]) => `<div class="reference-group"><h3>${esc(r.groups[group])}</h3>${referenceList(locale, ids)}</div>`).join('')}
      <p class="scope">${icon('document')}${esc(r.disclaimer)}</p>
    </div></section>${sectorReferences(locale, { refs: ids => referenceList(locale, ids) })}${cta(t, locale)}`;
}

// Assistante Lina : base de réponses tirée des contenus du site (aucun serveur).
export function assistantData(site, locale) {
  const t = copy[locale];
  const entries = t.ui.lina.extra.map(([q, a, key]) => [q, a, route(locale, key)]);
  for (const [q, a] of exploreText[locale].answers.generalQs) entries.push([q, a, route(locale, 'answers')]);
  for (const product of site.products.filter(p => p.enabled)) {
    const [subtitle, intro, , , , , , , faq] = translations[locale][product.id];
    entries.push([`${product.name} : ${subtitle}`, intro, route(locale, product.id)]);
    for (const [q, a] of faq) entries.push([`${product.name} · ${q}`, a, route(locale, product.id)]);
  }
  for (const [term, , definition] of glossaryText[locale].entries) entries.push([term, definition, `${route(locale, 'resources')}#glossaire`]);
  return entries;
}

function assistant(t, locale) {
  const l = t.ui.lina;
  return `<aside class="lina" data-lina data-src="/assets/assistant-${locale}.json" data-not-found="${esc(l.notFound)}" data-more="${esc(l.more)}" data-also="${esc(l.also)}" hidden>
  <button type="button" class="lina-launch" aria-expanded="false" aria-controls="lina-panel"><img src="/assets/brand/lina.svg" alt="" width="44" height="44"><span>${esc(l.launch)}</span></button>
  <section class="lina-panel" id="lina-panel" role="dialog" aria-label="${esc(l.title)}" hidden>
    <header class="lina-head"><img src="/assets/brand/lina.svg" alt="" width="48" height="48"><p><b>${esc(l.name)}</b><small>${esc(l.role)}</small></p>
      <button type="button" class="lina-close" data-lina-close aria-label="${esc(l.close)}">${icon('chevron')}</button></header>
    <div class="lina-log" data-lina-log aria-live="polite"><p class="lina-msg">${esc(l.greeting)}</p></div>
    <div class="lina-chips" data-lina-chips>${l.suggestions.map(q => `<button type="button">${esc(q)}</button>`).join('')}</div>
    <div class="lina-form" data-lina-form><label class="sr-only" for="lina-q">${esc(l.label)}</label><input id="lina-q" type="text" autocomplete="off" placeholder="${esc(l.placeholder)}">
      <button type="button" data-lina-send aria-label="${esc(l.send)}">${icon('arrow')}</button></div>
    <p class="lina-links">${link(locale, 'answers', l.answers, 'text-link')} · ${link(locale, 'demo', l.demo, 'text-link')}</p>
    <p class="lina-note">${esc(l.note)}</p>
  </section>
</aside>`;
}

export function page(site, locale, key, articles, article) {
  const t = copy[locale];
  const product = site.products.find(p => p.id === key);
  const productText = product && translations[locale][key];
  const title = article?.text[locale][0] ?? (key === 'home' ? `${t.home.title} ${t.home.accent}` : product ? `${product.name} · ${productText[0]}` : t.pages[key][0]);
  const description = article?.text[locale][1] ?? (key === 'home' ? t.home.intro : product ? productText[1] : t.pages[key][1]);
  const url = site.origin + route(locale, key, article?.slug);
  const alt = lang => site.origin + route(lang, key, article?.slug);
  const structured = {
    '@context': 'https://schema.org',
    '@type': article ? 'Article' : 'WebPage',
    name: title, description, url, inLanguage: locale,
    ...(article && { headline: title, datePublished: article.date }),
    publisher: { '@type': 'Organization', name: site.name, url: site.origin, logo: site.origin + site.logoLight, slogan: site.baseline }
  };
  const body = article ? pageHero(t, locale, title, description, t.categories[article.category]) +
    `<article class="band"><div class="wrap article-body">
      <p>${esc(t.ui.updated)} <time datetime="${esc(article.date)}">${new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(article.date))}</time></p>
      ${article.image ? `<img class="article-image" src="${esc(article.image)}" alt="${esc(article.alt[locale])}" loading="lazy">` : ''}
      ${panels(article.text[locale][2])}${link(locale, 'resources', t.ui.resources, 'text-link')}
    </div></article>` : key === 'home' ? home(site, t, locale, articles)
    : key === 'regulation' ? regulationPage(site, t, locale)
    : product ? productPage(site, t, locale, product) : generic(site, t, locale, key, articles);
  return `<!doctype html>
<!-- Generated by scripts/render.mjs -->
<html lang="${locale}" dir="${locale === 'ar' ? 'rtl' : 'ltr'}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0b182b">
  <title>${esc(title)} | ${esc(site.name)}</title>
  <meta name="description" content="${esc(description)}">
  ${legalPages.includes(key) && !site.legalApproved ? '<meta name="robots" content="noindex">' : ''}
  <link rel="canonical" href="${esc(url)}">
  ${[...locales, 'x-default'].map(lang => `<link rel="alternate" hreflang="${lang}" href="${esc(alt(lang === 'x-default' ? 'fr' : lang))}">`).join('\n  ')}
  <meta property="og:type" content="${article ? 'article' : 'website'}">
  <meta property="og:site_name" content="${esc(site.name)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(url)}">
  <meta property="og:locale" content="${{ fr: 'fr_FR', en: 'en_GB', ar: 'ar_DZ' }[locale]}">
  <meta property="og:image" content="${esc(site.origin + site.socialImage)}">
  <meta property="og:image:alt" content="${esc(site.name)}">
  <link rel="icon" href="${esc(site.favicon)}" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/site.css">
  <script type="application/ld+json">${JSON.stringify(structured).replace(/</g, '\\u003c')}</script>
  <script src="/assets/site.js" defer></script>
</head>
<body>
${header(site, t, locale, key, article)}
<main id="main" tabindex="-1">${body}</main>
${footer(site, t, locale)}
${assistant(t, locale)}
</body>
</html>
`;
}
