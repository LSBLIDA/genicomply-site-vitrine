import fr from '../content/fr.mjs';
import en from '../content/en.mjs';
import ar from '../content/ar.mjs';
import productsFr from '../content/products-fr.mjs';
import productsEn from '../content/products-en.mjs';
import productsAr from '../content/products-ar.mjs';
import { routes, locales, categories, families } from '../content/routes.mjs';
import { references, productReferences, referenceGroups } from '../content/references.mjs';
import { icon } from './icons.mjs';
import { productVisual, uboSection } from './visuals.mjs';
import { screenFlow, correspondentBlock } from './screen-flow.mjs';
import { processTables } from './process-tables.mjs';
import { megaText, solutionCols, platformItems } from '../content/mega-menu.mjs';
import { homeKyc } from '../content/home-kyc.mjs';
import { riskFlow } from './risk-flow.mjs';
import { homeDashboard, lifecycleDiagram, architectureDiagram, rolesDiagram } from './diagrams.mjs';
import diagramText from '../content/diagrams.mjs';
import exploreText from '../content/explore.mjs';
import clmText from '../content/clm.mjs';
import peopleText from '../content/people.mjs';
import { watchSecondary } from '../content/about.mjs';
import regulationText from '../content/regulation.mjs';
import photoText from '../content/clm-photo.mjs';
import { credit } from '../content/photo-credits.mjs';
import glossaryText from '../content/glossary.mjs';
import { hasBlocks, featureBlocks, tagline, listStrip } from './blocks.mjs';
import { latestWatchCards, resourcesHero, solutionsContent, sovereigntyBand, sovereigntyTag, aboutContent, resourcesContent, menuText, sectorContent, segmentTable, withoutSource, sectorMatrix, sectorPages, segMenuText, sectorLabels, sectorOrder, sectorModules, moduleOrder, explorePages, profileCards, profileIntro, sectorReferences, sectorPower, hasSectorPower, diagnosticContent, tourContent, answersContent } from './explore.mjs';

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
  ['sectors', sectorOrder],
  ['technology', ['security']],
  ['resources', ['regulation', 'diagnostic', 'tour', 'answers']]
];
const modules = ['genikyc', 'geniocr', 'genifraud', 'genikyc', 'genirisk', 'genikyc', 'genirevision', 'genirevision'];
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
// GeniKYC couvre aussi les entreprises sous le nom GeniKYB : un seul nom à la fois, GeniKYC par défaut,
// GeniKYB quand on arrive sur le dossier entreprise (#traitement-kyb…) ou qu’on l’affiche.
const productTitle = product => product.id === 'genikyc'
  ? `<span class="kyc-name" lang="en" dir="ltr"><span class="kyc-name-kyc">GeniKYC</span><span class="kyc-name-kyb">GeniKYB</span></span>`
  : esc(product.name);
// Logo GENI COMPLY en vectoriel : le G (même tracé que l’icône du site) et le nom en Poppins, aux couleurs
// du site (vert profond, turquoise), sans mention dessous (comme les leaders du secteur).
// Le G s’allume comme un bouton : éteint (gris clair), le vert le remplit de gauche à droite, puis la coche
// s’allume comme un voyant ; ensuite un reflet le traverse de gauche à droite toutes les 8 s et au survol.
// where : 'h' (en-tête) ou 'f' (pied de page), pour des identifiants uniques dans la page.
function brandImage(site, where = 'h') {
  const id = name => `brand-${name}-${where}`;
  return `<span class="brand-logo" role="img" aria-label="${esc(site.name)}" lang="en" dir="ltr"><svg class="brand-g" viewBox="96 429 246 231" aria-hidden="true" focusable="false"><defs><clipPath id="${id('on')}"><rect class="brand-g-wipe" x="96" y="429" width="246" height="231"/></clipPath><clipPath id="${id('shape')}"><path d="M316 431H211c-62 0-113 51-113 113 0 63 50 114 113 114h67c34 0 62-27 62-61v-52h-53l-35 33h43v18c0 10-7 17-17 17h-65c-38 0-69-31-69-69 0-37 30-68 70-68h72q4 0 7-6z"/><path d="m189 530 12-11q4-4 8 1l23 23 47-46q4-4 8-4h26q7 0 4 6l-80 77q-6 5-12 0l-36-35q-5-5 0-11z"/></clipPath><linearGradient id="${id('glint')}" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><path class="brand-g-off" d="M316 431H211c-62 0-113 51-113 113 0 63 50 114 113 114h67c34 0 62-27 62-61v-52h-53l-35 33h43v18c0 10-7 17-17 17h-65c-38 0-69-31-69-69 0-37 30-68 70-68h72q4 0 7-6z"/><path class="brand-g-arc" d="M316 431H211c-62 0-113 51-113 113 0 63 50 114 113 114h67c34 0 62-27 62-61v-52h-53l-35 33h43v18c0 10-7 17-17 17h-65c-38 0-69-31-69-69 0-37 30-68 70-68h72q4 0 7-6z" clip-path="url(#${id('on')})"/><path class="brand-g-check" d="m189 530 12-11q4-4 8 1l23 23 47-46q4-4 8-4h26q7 0 4 6l-80 77q-6 5-12 0l-36-35q-5-5 0-11z"/><g clip-path="url(#${id('shape')})"><rect class="brand-g-glint" x="20" y="429" width="72" height="231" fill="url(#${id('glint')})"/></g></svg><span class="brand-word" aria-hidden="true"><span class="brand-name"><b>GENI</b> <b>COMPLY</b></span></span></span>`;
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
    if (id === 'solutions' || id === 'sectors') {
      // Menus organisés par usage, comme chez les leaders du secteur : deux colonnes d’entrées courtes, puis un
      // panneau en couleur. « Solutions » nomme des fonctions, pas des modules ; chaque entrée mène à la fiche,
      // ou à l’étape du dossier d’exemple, qui la montre. « Secteurs » réunit les secteurs, les types de client
      // (KYC · personnes physiques, KYB · personnes morales, chacun vers son dossier) et l’orientation.
      // Sur mobile, les colonnes s’empilent.
      const enabled = new Map(site.products.filter(p => p.enabled).map(p => [p.id, p]));
      const known = new Set(site.products.map(p => p.id));
      const g = segMenuText(locale), m = megaText[locale];
      const entry = (symbol, text, url, extra = '', current = false) => `<li><a href="${url}"${current ? ' aria-current="page"' : ''}>${symbol ? icon(symbol) : ''}<span class="mega-text">${esc(text)}</span>${extra}</a></li>`;
      // L’outil GENI qui couvre l’entrée, en petit à droite ; « à venir » s’il n’est pas encore disponible.
      const fromPage = ([symbol, page, anchor, tool], text) => {
        const p = tool && enabled.get(tool === 'genikyb' ? 'genikyc' : tool);
        if ((known.has(page) && !enabled.has(page)) || (tool && !p)) return '';
        const soon = (p || enabled.get(page))?.status === 'upcoming';
        const tag = p ? `<span class="mega-tag${soon ? ' is-soon' : ''}"><bdi>${esc(tool === 'genikyb' ? 'GeniKYB' : p.name)}</bdi>${soon ? ` · ${esc(g.soon)}` : ''}</span>`
          : soon ? `<span class="mega-soon">${esc(g.soon)}</span>` : '';
        return entry(symbol, text, route(locale, page) + (anchor ? `#${anchor}` : ''), tag);
      };
      const col = (symbol, title, body, extra = '') => `<div class="mega-col${extra}"><p class="mega-head"><span class="mega-tile">${icon(symbol)}</span><span>${esc(title)}</span></p>${body}</div>`;
      let cols, foot;
      if (id === 'solutions') {
        cols = solutionCols.map((c2, i) => col(c2.icon, t.families[c2.family][0], `<ul class="mega-list">${c2.items.map((it, k) => fromPage(it, m.solutions[i][k])).join('')}</ul>`)).join('')
          + col('grid', m.platform[0], `<p class="mega-lead">${esc(m.platform[1])}</p><ul class="mega-list mega-two">${platformItems.map((it, k) => fromPage(it, m.platform[2][k])).join('')}</ul>`, ' mega-panel');
        foot = link(locale, 'solutions', t.ui.allSolutions, 'popover-index');
      } else {
        const l = sectorLabels(locale), c = g.client;
        const clients = ['kyc', 'kyb'].map(grp => `<li class="mega-sub"><b>${esc(c.groups[grp][0])}</b> · ${esc(c.groups[grp][1])}</li>${c.entries.filter(e => e[0] === grp)
          .map(([, id2, name]) => entry('', name, `${route(locale, 'bank')}#segx-tab-${id2}`)).join('')}`).join('');
        const guide = ([title, text], url, symbol) => `<li><a class="popover-feature" href="${url}">${icon(symbol)}<span><b>${esc(title)}</b><small>${esc(text)}</small></span></a></li>`;
        cols = col('building', m.sectors[0], `<ul class="mega-list">${sectorOrder.map(s2 => entry(s2, t.sectors[s2][0], route(locale, s2), '', key === s2)).join('')}</ul>`)
          + col('user', m.sectors[1], `<ul class="mega-list mega-clients">${clients}</ul>`)
          + col('pin', m.sectors[2], `<p class="mega-lead">${esc(m.sectors[3])}</p><ul class="mega-list">${guide(l.menuMatrix, `${route(locale, 'sectors')}#matrix`, 'grid')}${guide(l.menuDiag, route(locale, 'diagnostic'), 'chart')}</ul>`, ' mega-panel');
        foot = link(locale, 'sectors', t.pages.sectors[0], 'popover-index');
      }
      return `<details class="nav-item ${id === 'sectors' ? 'industries' : id} mega-item" data-popover>
      <summary>${esc(t.ui[id])}${icon('chevron')}</summary>
      <div class="popover mega"><div class="mega-body">${cols}</div>${foot}</div>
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
      ${brandImage(site, 'h')}
    </a>
    <details class="mobile-menu" data-popover><summary aria-controls="main-nav">${icon('menu')}<span>${esc(t.ui.menu)}</span></summary></details>
    <nav class="main-nav" id="main-nav" aria-label="${esc(t.ui.nav)}">
      ${menus.map(menuLinks).join('')}${navLink('about')}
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
      <div><a class="brand${site.logoUsesSourceCanvas ? ' brand-plaque' : ''}" href="${route(locale, 'home')}">${brandImage(site, 'f')}</a>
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
    // Source secondaire (article de presse) : le texte sans nom de média ni lien.
    if (watchSecondary.includes(id)) return `<li><b>${esc(title)}</b><span>${esc(withoutSource(note))}</span></li>`;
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
  return `<section class="hero hero-simple is-call"><div class="wrap hero-simple-grid">
    <div class="hero-copy">
      <h1 class="hero-hook">${h.hook.map((line, i) => i === h.hook.length - 1 ? `<em>${esc(line)}</em>` : `<span>${esc(line)}</span>`).join(' ')}</h1>
      <div class="actions"><a class="button button-arrow" href="${route(locale, 'demo')}"><span class="arrow-dot" aria-hidden="true">${icon('arrow')}</span>${esc(t.ui.demo)}</a></div>
    </div>
  </div>
  </section>
  <section class="band intro-text"><div class="wrap intro-split"><div><p class="eyebrow">${esc(h.introBlock.eyebrow)}</p><h2>${esc(h.introBlock.title)}</h2></div>
    <div class="intro-paras">${[].concat(h.introBlock.text).map(par => `<p>${esc(par)}</p>`).join('')}
      <ul class="intro-kyc-list">${homeKyc[locale].tools.map(([h]) => `<li><span class="hero-kyc-n" aria-hidden="true">${icon('check')}</span><span>${esc(h)}</span></li>`).join('')}</ul></div></div></section>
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


function productPage(site, t, locale, product) {
  const [subtitle, intro, problem, features, use, flow, benefits, integration, faq] = translations[locale][product.id];
  const sections = [[t.ui.problem, problem], [t.ui.use, use], [t.ui.outcomes, benefits], [t.ui.integration, integration]];
  const eyebrow = product.id === 'genikyc' ? t.ui.flagship : t.ui.product;
  const flowSteps = steps => `<ol class="product-flow">${steps.map((step, i) => `<li><span class="icon-box">${icon(['document','grid','search','check'][i])}</span>${esc(step)}</li>`).join('')}</ol>`;
  const flowList = flowSteps(flow);
  // Fiche « vitrine » : enjeux et bénéfices, blocs illustrés, puis cas d’usage et parcours.
  const showcase = hasBlocks(locale, product.id) ? `
    <section class="band"><div class="wrap split">
      <div><h2>${esc(t.ui.problem)}</h2><p class="lead">${esc(problem)}</p></div>
      <article class="panel panel-accent"><h2>${esc(t.ui.outcomes)}</h2><p>${esc(benefits)}</p></article>
    </div></section>
    <section class="band soft"><div class="wrap"><h2>${esc(t.ui.features)}</h2>${featureBlocks(locale, product.id, product.name.replace(/^Geni/, '').toUpperCase())}</div></section>
    <section class="inline-cta"><div class="wrap inline-cta-inner"><p>${esc(t.ui.midCta.replace('{product}', product.name))}</p>
      ${link(locale, 'demo', t.ui.demo, 'button button-primary')}</div></section>
    <section class="band"><div class="wrap"><div class="seg-integration"><h2>${esc(t.ui.integration)}</h2><p>${esc(integration)}</p></div></div></section>` : '';
  const rest = () => `${hasBlocks(locale, product.id) ? showcase : `
    <section class="band"><div class="wrap">
      <div class="panel-grid">${panels(sections)}</div>
    </div></section>
    <section class="band soft"><div class="wrap split">
      <div><h2>${esc(t.ui.features)}</h2>${list(features, 'check-list')}</div>
      <div><h2>${esc(t.ui.flow)}</h2>${flowList}</div>
    </div></section>`}${processTables(locale, product)}

    ${cta(t, locale)}`;
  const clm = clmText[locale][product.id];
  if (clm) {
    const hero = `<section class="page-hero product-hero clm-hero is-text"><div class="wrap">
    <div class="page-hero-text"><p class="eyebrow">${esc(eyebrow)}</p><h1 dir="auto">${productTitle(product)}</h1>
      ${tagline(locale, product.id) ? `<p class="product-tagline">${esc(tagline(locale, product.id))}</p>` : ''}<p class="clm-lead">${esc(clm.lead)}</p><p>${esc(clm.text)}</p>
      <div class="actions">${badge(t, product)}<a class="button button-arrow" href="${route(locale, 'demo')}"><span class="arrow-dot" aria-hidden="true">${icon('arrow')}</span>${esc(t.ui.demo)}</a></div></div>
  </div></section>
  <section class="band clm-power"><div class="wrap clm-power-grid">
    <div class="clm-power-text"><h2>${esc(clm.title)}</h2><p>${esc(clm.intro)}</p></div>
    <ol class="clm-steps">${clm.points.map(([title, text], i) => `<li><span class="clm-num">${i + 1}</span><div><h3>${esc(title)}</h3><p>${esc(text)}</p></div></li>`).join('')}</ol>
  </div></section>
  ${product.id === 'geniscreen' ? '' : (() => { const ph = photoText[locale][product.id]; if (!ph) return ''; const [eb, ti, tx, alt] = ph;
    return `<section class="band clm-photo"><div class="wrap clm-photo-grid">
    <div class="clm-photo-text"><p class="eyebrow">${esc(eb)}</p><h2>${esc(ti)}</h2><p>${esc(tx)}</p>${credit(locale, `solutions/${product.id}.jpg`)}</div>
    ${['genikyc', 'geniscreen', 'genirevision'].includes(product.id) ? `<div class="clm-wins clm-wins-plain"><img src="/assets/solutions/${product.id}.jpg" alt="${esc(alt)}" loading="lazy" decoding="async"></div>` : `<div class="clm-wins is-cubes" role="img" aria-label="${esc(alt)}">${[1, 2].map(i => `<span class="clm-pipe clm-pipe-${i}" aria-hidden="true"><img src="/assets/solutions/${product.id}.jpg" alt="" loading="lazy" decoding="async"></span>`).join('')}</div>`}
  </div></section>`; })()}
  ${product.id === 'genirisk' ? '' : `<section class="band clm-show"><div class="wrap">${(() => {
    const [show, hide] = { fr: ['Afficher le résultat', 'Masquer le résultat'], en: ['Show the result', 'Hide the result'], ar: ['عرض النتيجة', 'إخفاء النتيجة'] }[locale];
    return `<details class="clm-reveal"><summary><span class="button button-arrow clm-reveal-btn"><span class="arrow-dot" aria-hidden="true">${icon('arrow')}</span><span class="when-closed">${esc(show)}</span><span class="when-open">${esc(hide)}</span></span></summary>
      <div class="product-visual">${productVisual(locale, product.id)}</div></details>`; })()}</div></section>`}
  <section class="band clm-acc"><div class="wrap clm-acc-wrap">
    <h2>${esc(clm.deliversTitle)}</h2><p class="clm-acc-sub">${esc(clm.deliversSub)}</p>
    <div class="acc">${clm.delivers.map(([name, strong, text], i) => `<details class="acc-item"${i ? '' : ' open'}><summary><span class="acc-sign" aria-hidden="true"></span>${esc(name)}</summary>
      <div class="acc-body"><p><b>${esc(strong)}</b></p><p>${esc(text)}</p></div></details>`).join('')}</div>

  </div></section>${product.id === 'genikyc' ? screenFlow(locale) : product.id === 'genirisk' ? riskFlow(locale) : ''}`;
    return hero + rest();
  }
  return `<section class="page-hero product-hero"><div class="wrap">
    <div class="page-hero-text"><p class="eyebrow">${esc(eyebrow)}</p><h1 dir="auto">${productTitle(product)}</h1>
      ${tagline(locale, product.id) ? `<p class="product-tagline">${esc(tagline(locale, product.id))}</p>` : ''}<p class="product-hero-sub">${esc(subtitle)}</p><p>${esc(intro)}</p>${listStrip(locale, product.id)}
      <div class="actions">${badge(t, product)}${link(locale, 'demo', t.ui.demo, 'button button-accent')}</div></div>
    <div class="product-visual">${productVisual(locale, product.id)}</div>
  </div></section>
${rest()}`;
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
    content = sectorPower(locale, key) + (key === 'bank' ? segmentTable(locale, { route, enabled: new Set(site.products.filter(p => p.enabled).map(p => p.id)) }) : '') + `<div class="subsection clm-acc sector-acc"><div class="clm-acc-wrap"><h2>${esc(acc[0])}</h2><p class="clm-acc-sub">${esc(acc[1])}</p>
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

// Contexte réglementaire : l’essentiel, qui fait quoi, les obligations en clair, puis les textes algériens
// et les références internationales, cités par leur numéro avec une phrase simple, sans lien.
function regulationPage(site, t, locale) {
  const r = regulationText[locale];
  const [title, intro] = t.pages.regulation;
  // Français : espaces insécables avant : ; ? ! % », après « et n°, et entre le jour et le mois.
  // Un numéro de texte (24-03, 2024/1624) ne se coupe pas en fin de ligne ; en arabe, il garde sa lecture
  // de gauche à droite.
  const months = 'janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre';
  const tx = value => {
    const text = locale === 'fr' ? value.replace(/ ([:;?!»%])/g, ' $1').replace(/« /g, '« ').replace(/n° /g, 'n° ')
      .replace(new RegExp(`(\\d) (${months})`, 'g'), '$1 $2') : value;
    return esc(text).replace(/\d+(?:[-/]\d+)+/g, number => locale === 'ar' ? `<bdi dir="ltr" class="nb">${number}</bdi>` : `<span class="nb">${number}</span>`);
  };
  const head = ([eyebrow, heading, lead]) => `<header class="section-intro"><p class="eyebrow">${tx(eyebrow)}</p><h2>${tx(heading)}</h2><p>${tx(lead)}</p></header>`;
  const band = (id, extra, body) => `<section class="band${extra}" id="${id}"><div class="wrap">${body}</div></section>`;
  // Qui fait quoi : une carte par acteur, la dernière pour l’établissement lui-même.
  const [, , , actors] = r.who;
  const who = `<div class="who-grid">${actors.map(([symbol, name, role, texts], i) => `<article class="who-card${i === actors.length - 1 ? ' is-you' : ''}">
        <span class="icon-box">${icon(symbol)}</span><h3>${tx(name)}</h3><p>${tx(role)}</p><p class="who-texts">${tx(texts)}</p></article>`).join('')}</div>`;
  // Les obligations : un tableau (une ligne par obligation, sans ordre d’étapes) qui devient des cartes sur mobile.
  const [, , , cols, rows] = r.duties;
  const cell = (k, value, cls) => `<td class="${cls}"><span class="ds-label">${tx(cols[k])}</span>${tx(value)}</td>`;
  const duties = `<div class="ds-wrap"><table class="duty-table"><thead><tr>${cols.map(c => `<th scope="col">${tx(c)}</th>`).join('')}</tr></thead>
        <tbody>${rows.map(([duty, what, texts]) => `<tr class="duty"><th scope="row">${tx(duty)}</th>${cell(1, what, 'ds-what')}${cell(2, texts, 'ds-texts')}</tr>`).join('')}</tbody></table></div>`;
  const group = ([id, name, note, items]) => `<div class="law-group" id="${id}"><h3>${tx(name)}</h3>${note ? `<p class="law-note">${tx(note)}</p>` : ''}
        <ul class="law-list">${items.map(([ref, text]) => `<li><p class="law-ref"><b>${tx(ref)}</b></p><p>${tx(text)}</p></li>`).join('')}</ul></div>`;
  const texts = (part, after = '') => head(part) + `<div class="law-groups">${part[3].map(group).join('')}</div>${after}`;
  return pageHero(t, locale, title, intro, t.ui.institution, `<p class="as-of">${tx(r.asOf)}</p>`, 'document') +
    `<section class="band"><div class="wrap law-intro"><h2>${tx(r.essential[0])}</h2>${r.essential[1].map(text => `<p>${tx(text)}</p>`).join('')}</div></section>` +
    band('qui-fait-quoi', ' soft', head(r.who) + who) +
    band('obligations', '', head(r.duties) + duties) +
    band('textes-algeriens', ' soft', texts(r.algeria)) +
    band('references-internationales', '', texts(r.intl, `<p class="scope law-scope">${icon('document')}${tx(r.disclaimer)}</p>`)) +
    cta(t, locale);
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

</body>
</html>
`;
}
