import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, extname } from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

// This harness only exists on the loopback test server, never in dist.
async function checkPage() {
  const frame = document.querySelector('iframe');
  const verify = (ok, message) => { if (!ok) throw new Error(message); };
  const load = async (path = '/') => {
    await new Promise(resolve => {
      frame.onload = resolve;
      frame.src = path;
    });
    await frame.contentDocument.fonts.ready;
    return frame.contentDocument;
  };
  const doc = await load();
  verify(doc.querySelector('.hero').offsetHeight > 0 && doc.defaultView.getComputedStyle(doc.querySelector('.clusters')).display === 'grid', 'Stylesheet missing');
  const cards = [...doc.querySelectorAll('.article-card .card-title a')];
  verify(cards.length === 13 && new Set(cards.map(a => a.href)).size === 13, 'Expected 13 distinct articles');
  verify(doc.querySelectorAll('.latest .article-card h3 a').length === 4, 'Latest');
  const strands = [...doc.querySelectorAll('.cluster')];
  verify(strands.length === 3 && strands.every(s =>
    s.querySelector('h3.cluster-label') && s.querySelectorAll('.article-card h4 a').length === 3
  ), 'Strand heading hierarchy');
  verify(!doc.querySelector('.diagram, .strand-index'), 'Archive leaked onto front page');
  verify(doc.querySelector('.skip-link')?.hash === '#main-content' && doc.getElementById('main-content'), 'Skip target');
  verify(doc.querySelectorAll('h1').length === 1, 'Heading');
  verify(doc.querySelector('.art svg[role="img"][aria-labelledby]') && doc.querySelector('.art + figcaption .figure-note a'), 'Evidence caption');
  const button = doc.querySelector('#theme');
  verify(button?.getAttribute('aria-label') && !button.hidden, 'Named theme switch');
  verify(doc.querySelectorAll('nav[aria-label="Publication index"]').length === 1, 'One index');
  verify(doc.querySelector('script[src="/theme.js"]').defer, 'Deferred theme control');
  const icons = { light: 'sun', dark: 'moon', system: 'system' };
  for (const mode of ['light', 'dark', 'system']) {
    verify(button.getAttribute('aria-label') === 'Switch to ' + mode + ' mode', 'Next theme: ' + mode);
    const visible = [...button.querySelectorAll('svg > *')].filter(el => el.getBoundingClientRect().width > 0);
    verify(visible.length === 1 && visible[0].classList.contains(icons[mode]), 'Theme icon for ' + mode);
    button.click();
    const override = mode === 'system' ? null : mode;
    verify(localStorage.getItem('theme') === override && doc.documentElement.getAttribute('data-theme') === override,
      'Stored theme: ' + mode);
  }
  // A preload hint can succeed even when CSS never uses the downloaded face.
  for (const [family, weight] of [['Spectral', '600'], ['Archivo', '400 700']]) {
    verify([...doc.fonts].some(face =>
      face.family.replace(/['"]/g, '') === family && face.weight === weight && face.status === 'loaded'
    ), family + ' unavailable on first render');
  }
  const fonts = doc.querySelectorAll('link[rel="preload"][as="font"]');
  verify(fonts.length === 2 && [...fonts].every(link => link.hasAttribute('crossorigin') &&
    link.compareDocumentPosition(doc.querySelector('script[src="/theme.js"]')) & Node.DOCUMENT_POSITION_FOLLOWING
  ), 'Discover both critical fonts before the theme script');
  const study = doc.querySelector('.record-intro img');
  verify(study.loading === 'lazy' && study.width > 0 && study.getAttribute('width') / study.getAttribute('height') === 1.5,
    'Record image needs lazy loading and intrinsic dimensions');

  // Compare the same text with and without the primary faces. Geometry is
  // deterministic even when headless Chrome serves both fonts from cache.
  const heroText = [...doc.querySelectorAll('.hero, .hero h1, .hero .lede')];
  const fallbacks = heroText.map(el =>
    doc.defaultView.getComputedStyle(el).fontFamily.split(',').slice(1).join(',')
  );
  for (const width of [320, 375, 390, 430, 768, 1024, 1440, 1920]) {
    frame.width = width;
    const primary = doc.querySelector('header .primary');
    const navLeft = primary.lastElementChild.getBoundingClientRect().left;
    button.hidden = true;
    verify(primary.lastElementChild.getBoundingClientRect().left === navLeft && button.offsetWidth === 44,
      'Theme control moves navigation at ' + width);
    button.hidden = false;

    const heroHeight = heroText[0].offsetHeight;
    const titleHeight = heroText[1].offsetHeight;
    heroText.forEach((el, i) => { el.style.fontFamily = fallbacks[i]; });
    void heroText[0].offsetHeight;
    await doc.fonts.ready;
    verify(Math.abs(heroText[1].offsetHeight - titleHeight) <= 1, 'Headline rewraps at ' + width);
    verify(Math.abs(heroText[0].offsetHeight - heroHeight) <= 32, 'Hero shifts over one lede line at ' + width);
    heroText.forEach(el => el.style.removeProperty('font-family'));
  }

  for (const theme of ['light', 'dark']) {
    button.click();
    verify(button.getAttribute('aria-pressed') === String(theme === 'dark'), 'Active theme: ' + theme);
    for (const width of [320, 375, 390, 430, 768, 896, 897, 960, 1024, 1151, 1152, 1280, 1440, 1920]) {
      frame.width = width;
      const root = doc.documentElement;
      verify(root.clientWidth === width && root.scrollWidth === width, theme + ' overflow at ' + width);
      const menu = doc.querySelector('header details');
      verify(Boolean(menu.querySelector('summary').offsetWidth) === (width < 896), 'Disclosure at ' + width);
      if (width >= 896) {
        for (const group of menu.querySelectorAll('nav section')) {
          const links = [...group.querySelectorAll('a')];
          verify(links.every(a => a.offsetTop === links[0].offsetTop && a.offsetHeight === 36),
            group.querySelector('h2').textContent + ' wraps at ' + width);
        }
        const link = menu.querySelector('nav a');
        link.focus();
        verify(doc.activeElement === link && link.offsetHeight >= 36, 'Desktop index at ' + width);
      } else {
        menu.open = true;
        verify(root.scrollWidth === width && menu.querySelector('nav').offsetWidth > width * .8, 'Open menu at ' + width);
        menu.open = false;
      }
      verify(cards.every(link => link.offsetHeight >= 24), 'Headline target at ' + width);
      const first = strands[0].getBoundingClientRect();
      verify((first.top === strands[2].getBoundingClientRect().top) === (width > 896), 'Strand grid at ' + width);
    }
  }
  frame.width = 320;
  // Keep the viewport at 320 CSS pixels even when the long page needs a scrollbar.
  frame.height = 20000;
  doc.documentElement.style.fontSize = '200%';
  const menu = doc.querySelector('header details');
  const brand = doc.querySelector('header .brand-name');
  for (const open of [false, true]) {
    menu.open = open;
    frame.height = Math.max(20000, doc.documentElement.scrollHeight + 1);
    const root = doc.documentElement;
    verify(root.clientWidth === 320 && root.scrollWidth === 320,
      'Enlarged menu open=' + open + ', viewport=' + root.clientWidth + ', scroll=' + root.scrollWidth + ': ' +
      [...doc.querySelectorAll('body *')].filter(el => el.getBoundingClientRect().right > 320 || el.scrollWidth > el.clientWidth + 1)
        .map(el => el.tagName + '.' + el.className + ':' + el.scrollWidth).slice(0, 20).join(', '));
    verify(brand.getBoundingClientRect().left + brand.scrollWidth <= button.getBoundingClientRect().left,
      'Brand overlaps the theme switch');
    verify(menu.querySelector('summary').offsetWidth >= 44, 'Menu target');
  }
  menu.open = false;
  const restored = await load();
  verify(restored.documentElement.dataset.theme === 'dark' &&
    restored.querySelector('#theme').getAttribute('aria-pressed') === 'true', 'Theme after reload');

  const search = await load('/search/#q=MC1R');
  const form = search.querySelector('.finder form');
  const input = form.querySelector('input');
  const visible = () => [...search.querySelectorAll('.finder li:not([hidden]) h2 a')];
  verify(!form.hidden && input.value === 'MC1R' && visible().length, 'Restore receptor search');
  verify(search.querySelector('.finder details a[href^="/articles/"]'), 'Linked reading');
  for (const width of [320, 375, 768, 896, 1024, 1440]) {
    frame.width = width;
    verify(search.documentElement.scrollWidth === width, 'Search overflow at ' + width);
  }
  frame.width = 320;
  const query = value => {
    input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    return visible().map(a => a.href);
  };
  const hits = query('PT-141');
  verify(hits.length && hits.join() === query('Vyleesi').join(), 'Compound aliases');
  verify(visible().every(a => a.closest('li').querySelector('.why').textContent.includes('bremelanotide')),
    'Explain alias matches');
  form.requestSubmit();
  verify(search.activeElement === visible()[0], 'Submit focuses first result');
  verify(!query('no-such-compound-99999999').length && !search.querySelector('#empty').hidden, 'Empty search');
  const citing = query('PMID: 6777774');
  verify(citing.length > 1 && visible().every(a => {
    const row = a.closest('li');
    return row.dataset.pmids.split(' ').includes('6777774') &&
      row.querySelector('.why a')?.href === 'https://pubmed.ncbi.nlm.nih.gov/6777774/';
  }), 'Citing pages with exact PMID links');
  verify(query('').length && !search.querySelector('.why:not([hidden])'), 'Clear match notes');
  const shared = [...search.querySelectorAll('.finder details')];
  verify(shared.some(d => d.querySelectorAll('.shared-source').length > 1) &&
    shared.every(d => parseInt(d.querySelector('summary').textContent, 10) === d.querySelectorAll('.shared-source').length),
    'Disclosures show every shared source');
  shared.forEach(d => { d.open = true; });
  // Opening the entire archive can exceed the fixture's fixed height.
  // Measure at a full 320 CSS pixels without a vertical scrollbar gutter.
  frame.height = search.documentElement.scrollHeight + 1;
  verify(search.documentElement.clientWidth === 320 && search.documentElement.scrollWidth === 320,
    'Expanded evidence at 320px: ' + search.documentElement.clientWidth + '/' + search.documentElement.scrollWidth);
  shared.forEach(d => { d.open = false; });
  frame.height = 20000;
  verify(search.querySelector('.shared-source a[href*="PMID"]'), 'Shared PMID search links');
  query('FDA');
  const collection = form.querySelector('#collection');
  collection.value = 'filed';
  collection.dispatchEvent(new Event('input', { bubbles: true }));
  verify(visible().length && visible().every(a => a.closest('li').dataset.kind === 'filed'), 'Filed filter');

  verify(visible().every(a => a.closest('li').querySelector('.record-document a[href^="https://"]')) &&
    !search.querySelector('[data-kind="article"] .record-document'), 'Record-specific documents');

  // Simulate a blocked theme script and ensure native navigation still works.
  frame.setAttribute('sandbox', 'allow-same-origin');
  const archive = await load('/search/');
  verify(archive.querySelector('.finder form').hidden &&
    archive.querySelectorAll('.finder li:not([hidden]) h2 a').length === search.querySelectorAll('.finder li').length,
    'Full archive without scripts');
  for (const path of ['/directory/', '/directory/bremelanotide/', '/directory/victor-hruby/']) {
    const page = await load(path);
    verify(page.querySelector('main h1') && page.querySelector('main li a'), 'Static directory ' + path);
    for (const width of [320, 375, 768, 896, 1440]) {
      frame.width = width;
      verify(page.documentElement.scrollWidth === width, path + ' overflow at ' + width);
    }
  }
  frame.width = 320;
  const staticDoc = await load();
  const switcher = staticDoc.getElementById('theme');
  verify(switcher.hidden && switcher.offsetWidth === 0 && staticDoc.defaultView.getComputedStyle(switcher).visibility === 'hidden',
    'Inert theme control should stay hidden without JavaScript');
  const disclosure = staticDoc.querySelector('header details');
  disclosure.querySelector('summary').click();
  verify(disclosure.open && disclosure.querySelector('nav a').offsetWidth > 0, 'Static mobile menu');
  verify(staticDoc.querySelectorAll('.article-card a').length === 13, 'Static article links');
}

test('built front page in Chrome', { skip: !process.env.CI && !process.env.CHROME_BIN }, async t => {
  const profile = await mkdtemp(join(tmpdir(), 'front-page-'));
  const types = { '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2' };
  const server = createServer(async (req, res) => {
    const path = new URL(req.url, 'http://localhost').pathname;
    if (path === '/check') {
      res.setHeader('Content-Type', 'text/html');
      res.end(`<!doctype html><iframe height="10000" style="border:0"></iframe>
        <script>(${checkPage})().then(() => document.body.textContent = 'passed',
          e => document.body.textContent = e.stack)</script>`);
      return;
    }
    // Exclude analytics and media requests unrelated to the layout assertions.
    if (path !== '/' && path !== '/search/' && !/^\/directory\/(?:[a-z0-9-]+\/)?$/.test(path) && path !== '/theme.js' && !/^\/_astro\/[\w.-]+\.(css|woff2|js)$/.test(path)) {
      res.writeHead(404).end();
      return;
    }
    try {
      const file = path.endsWith('/') ? path + 'index.html' : path;
      const content = await readFile(join('dist', file));
      res.setHeader('Content-Type', types[extname(file)] ?? 'text/html; charset=utf-8');
      res.end(content);
    } catch { res.writeHead(404).end(); }
  });
  t.after(async () => {
    server.close();
    await rm(profile, { recursive: true, force: true, maxRetries: 3 });
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const { stdout } = await promisify(execFile)(process.env.CHROME_BIN || 'google-chrome', [
    '--headless', '--disable-background-networking', '--dump-dom', '--virtual-time-budget=15000',
    '--user-data-dir=' + profile, 'http://127.0.0.1:' + server.address().port + '/check',
  ], { timeout: 45000 });
  assert.match(stdout, /<body>passed<\/body>/);
});
