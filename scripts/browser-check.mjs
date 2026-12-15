import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { setTimeout } from 'node:timers/promises';
import { route } from './site.mjs';
import { serve } from './preview.mjs';

const browser = process.env.GENI_BROWSER;
if (!browser) throw new Error('Indiquer le binaire Chromium ou Edge avec GENI_BROWSER.');
const captureDir = resolve(process.argv[2] || '.qa/captures');
const profile = resolve('.qa', `chromium-${process.pid}`);
await mkdir(captureDir, { recursive: true });
const server = serve(0);
await once(server, 'listening');
const origin = `http://127.0.0.1:${server.address().port}`;
const child = spawn(browser, [
  '--headless=new', '--remote-debugging-port=0', '--disable-background-networking',
  '--no-first-run', '--disable-default-apps', '--no-default-browser-check', '--disable-extensions',
  // Sans écran, Chromium ne déclare ni souris ni survol : on les déclare pour tester l’ouverture des menus au survol.
  '--blink-settings=primaryHoverType=2,availableHoverTypes=2,primaryPointerType=4,availablePointerTypes=4',
  `--user-data-dir=${profile}`, 'about:blank'
], { stdio: 'ignore', windowsHide: true });
let startupError;
child.on('error', error => { startupError = error; });
let socket;

async function debugPage() {
  for (let attempt = 0; attempt < 80; attempt++) {
    if (startupError) throw startupError;
    if (child.exitCode !== null) throw new Error(`Chromium a quitté (${child.exitCode}).`);
    const active = await readFile(resolve(profile, 'DevToolsActivePort'), 'utf8').catch(() => '');
    const port = Number(active.split('\n')[0]);
    if (port) {
      const response = await fetch(`http://127.0.0.1:${port}/json/list`);
      const tabs = await response.json();
      const page = tabs.find(tab => tab.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    }
    await setTimeout(200);
  }
  throw new Error('Le débogueur Chromium ne répond pas.');
}

try {
  socket = new WebSocket(await debugPage());
  await once(socket, 'open');
  const pending = new Map();
  const errors = [];
  let id = 0;
  socket.addEventListener('message', event => {
    const data = JSON.parse(event.data);
    if (data.method === 'Runtime.exceptionThrown') errors.push(data.params.exceptionDetails.text);
    const handler = pending.get(data.id);
    if (handler) {
      pending.delete(data.id);
      if (data.error) handler.reject(new Error(data.error.message));
      else handler.resolve(data.result);
    }
  });
  function send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const call = ++id;
      const timeout = setTimeout(8000, null, { ref: false }).then(() => {
        if (pending.delete(call)) reject(new Error(`Chromium : délai dépassé (${method}).`));
      });
      void timeout;
      pending.set(call, { resolve, reject });
      socket.send(JSON.stringify({ id: call, method, params }));
    });
  }
  async function evaluate(expression) {
    const result = await send('Runtime.evaluate', { expression, returnByValue: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description);
    return result.result.value;
  }
  async function open(path, width, height) {
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 600 });
    await send('Page.navigate', { url: origin + path });
    for (let attempt = 0; attempt < 40; attempt++) {
      const ready = await evaluate('({path:location.pathname, state:document.readyState})').catch(() => null);
      if (ready?.path === path && ready.state === 'complete') return;
      await setTimeout(100);
    }
    throw new Error(`Page indisponible : ${path}`);
  }
  async function screenshot(filename, fullPage = false) {
    const clip = fullPage ? (await send('Page.getLayoutMetrics')).cssContentSize : null;
    const data = await send('Page.captureScreenshot', {
      format: 'png', captureBeyondViewport: fullPage,
      ...(clip && { clip: { x: 0, y: 0, width: clip.width, height: clip.height, scale: 1 } })
    });
    await writeFile(resolve(captureDir, filename + '.png'), Buffer.from(data.data, 'base64'));
  }
  async function keyboard(key, code) {
    await send('Input.dispatchKeyEvent', {
      type: 'keyDown', key, code, windowsVirtualKeyCode: { Enter: 13, Escape: 27, Tab: 9 }[key],
      ...(key === 'Enter' && { text: '\r', unmodifiedText: '\r' })
    });
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key, code });
  }

  await send('Runtime.enable');
  await send('Page.enable');
  for (const locale of ['fr', 'en', 'ar']) {
    for (const [width, height] of [[320, 780], [768, 1024], [1440, 980]]) {
      await open(route(locale, 'home'), width, height);
      const layout = await evaluate(`({
        lang: document.documentElement.lang,
        direction: getComputedStyle(document.body).direction,
        overflow: document.documentElement.scrollWidth - innerWidth,
        logo: document.querySelector('.brand .brand-logo')?.getBoundingClientRect().width || 0
      })`);
      assert.equal(layout.lang, locale);
      assert.equal(layout.direction, locale === 'ar' ? 'rtl' : 'ltr');
      assert.ok(layout.overflow <= 1, `${locale} à ${width}px : débordement ${layout.overflow}px`);
      assert.ok(layout.logo > 0);
    }
  }

  await open('/fr/', 1440, 980);
  await screenshot('accueil-fr');
  await screenshot('accueil-fr-integral', true);
  await keyboard('Tab', 'Tab');
  assert.equal(await evaluate("document.activeElement.getAttribute('href')"), '#main');
  await keyboard('Enter', 'Enter');
  assert.equal(await evaluate("document.activeElement.id"), 'main');
  await evaluate("document.querySelector('.solutions summary').focus()");
  assert.ok(await evaluate("document.activeElement.matches('.solutions summary')"), 'Le bouton du méga-menu doit être focusable');
  await keyboard('Enter', 'Enter');
  assert.ok(await evaluate("document.querySelector('.solutions').open"));
  assert.ok(await evaluate("document.querySelector('.solutions .popover a[href*=\"/genirevision/\"]').checkVisibility()"));
  await keyboard('Escape', 'Escape');
  assert.equal(await evaluate("document.querySelector('.solutions').open"), false);
  // Survol : sur ordinateur, les menus du haut s’ouvrent au passage de la souris, passent directement de l’un
  // à l’autre et se referment quand la souris s’éloigne.
  const centre = selector => evaluate(`(r => ({ x: r.left + r.width / 2, y: r.top + r.height / 2 }))(document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect())`);
  const move = ({ x, y }) => send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
  await move(await centre('.main-nav .industries > summary'));
  await setTimeout(400);
  assert.ok(await evaluate("document.querySelector('.main-nav .industries').open"), 'Survol : le menu Secteurs s’ouvre');
  await move(await centre('.main-nav .solutions > summary'));
  await setTimeout(300);
  assert.ok(await evaluate("document.querySelector('.main-nav .solutions').open && !document.querySelector('.main-nav .industries').open"), 'Survol : passage direct de Secteurs à Solutions');
  await move(await centre('.main-nav .solutions .mega-list a'));
  await setTimeout(400);
  assert.ok(await evaluate("document.querySelector('.main-nav .solutions').open"), 'Survol : le menu reste ouvert dans son panneau');
  await move({ x: 30, y: 900 });
  await setTimeout(600);
  assert.equal(await evaluate("document.querySelector('.main-nav .solutions').open"), false, 'Survol : le menu se referme quand la souris s’éloigne');
  await evaluate("document.querySelectorAll('.flow-step summary')[6].focus()");
  await keyboard('Enter', 'Enter');
  assert.equal(await evaluate("document.querySelectorAll('.flow-step[open]').length"), 1);
  assert.ok(await evaluate("document.querySelector('.flow-step[open] a').href.endsWith('/genirevision/')"));

  await open('/ar/', 390, 920);
  await screenshot('accueil-ar-mobile');
  await evaluate("document.querySelector('.mobile-menu summary').focus()");
  await keyboard('Enter', 'Enter');
  assert.ok(await evaluate("document.querySelector('.main-nav').checkVisibility()"));
  await keyboard('Tab', 'Tab');
  assert.ok(await evaluate("document.activeElement.closest('.main-nav')"));
  await keyboard('Escape', 'Escape');
  assert.equal(await evaluate("document.querySelector('.main-nav').checkVisibility()"), false);
  await evaluate("document.querySelector('.language summary').focus()");
  await keyboard('Enter', 'Enter');
  assert.ok(await evaluate("document.querySelector('.language a[lang=en]').checkVisibility()"));
  await keyboard('Tab', 'Tab');
  await keyboard('Tab', 'Tab');
  await keyboard('Enter', 'Enter');
  for (let attempt = 0; attempt < 30; attempt++) {
    if (await evaluate('document.documentElement.lang').catch(() => '') === 'en') break;
    await setTimeout(100);
  }
  assert.equal(await evaluate('document.documentElement.lang'), 'en');

  for (const [locale, page, file] of [
    ['fr', 'solutions', 'solutions-fr'],
    ['fr', 'genikyc', 'genikyc-fr'],
    ['en', 'genirevision', 'genirevision-en'],
    ['fr', 'demo', 'demonstration-fr']
  ]) {
    await open(route(locale, page), 1440, 980);
    assert.equal(await evaluate('document.querySelectorAll("h1").length'), 1);
    if (page === 'genirevision') {
      const ax = await send('Accessibility.getFullAXTree');
      assert.ok(ax.nodes.some(node => node.role?.value === 'heading' && node.name?.value === 'GeniRevision'));
      assert.ok(ax.nodes.some(node => node.role?.value === 'main'));
    }
    await screenshot(file);
  }
  assert.deepEqual(errors, []);
  if (process.argv.includes('--refresh-social')) {
    await open('/assets/brand/social.svg', 1200, 630);
    const data = await send('Page.captureScreenshot', { format: 'png' });
    await writeFile(resolve('public/assets/brand/social.png'), Buffer.from(data.data, 'base64'));
  }
  console.log('Chromium : 9 vues responsive, RTL, navigation clavier, menu mobile, changement de langue, workflow, arbre d’accessibilité et 7 captures vérifiés.');
} finally {
  socket?.close();
  child.kill();
  server.close();
}
