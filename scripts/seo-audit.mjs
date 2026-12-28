import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'ultrahtml';
import { querySelectorAll } from 'ultrahtml/selector';

import { titleMax, articleTitleMax, descriptionMin, descriptionMax } from '../src/lib/seo-bounds.mjs';
import { articleSourceErrors, unsourcedArticles } from '../src/lib/article-source-check.mjs';
import { recordArticleResolver } from '../src/lib/record-articles.ts';
import { auditDiscovery, checkCrawlFiles } from './discovery.mjs';
import { collectionPages } from './collection-pages.mjs';

const distDir = path.resolve('dist');
const site = 'https://melanotanii.com';

function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.isFile() && entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function decodeEntities(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&mdash;/g, '—')
    .replace(/&rsquo;/g, '’');
}

function attr(tag, name) {
  const re = new RegExp(`\\b${name}=(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i');
  const m = tag.match(re);
  return m ? decodeEntities(m[1] ?? m[2] ?? m[3] ?? '') : '';
}

const errors = [];
const pages = new Map();
const builtUrls = new Set();
const entries = collectionPages();
const publishedArticles = [...entries]
  .filter(([url, entry]) => url.startsWith('/articles/') && !entry.draft)
  .map(([url, { id, filePath }]) => ({ id, filePath, url, data: {} }));
const resolveRelated = recordArticleResolver(publishedArticles);
const linkedFromArticles = new Set();
const articleSources = new Map();
const articlePaths = new Set(publishedArticles.map(a => a.url));
const bodyInbound = new Set();
const readingInbound = new Set();
const cardOwners = new Map();
let relatedLinkCount = 0;

function checkCard(urlPath, metas) {
  const cardPath = urlPath.replace(/^\/articles\//, '/og/').replace(/^\/record\//, '/og/record-').slice(0, -1) + '.png';
  const owner = cardOwners.get(cardPath);
  if (owner) errors.push(`${urlPath}: shares ${cardPath} with ${owner}`);
  cardOwners.set(cardPath, urlPath);

  for (const [key, name] of [['property', 'og:image'], ['name', 'twitter:image']]) {
    const tags = metas.filter(tag => attr(tag, key).toLowerCase() === name);
    if (tags.length !== 1 || attr(tags[0], 'content') !== site + cardPath) {
      errors.push(`${urlPath}: expected one ${name} pointing to ${site + cardPath}`);
    }
  }

  const file = path.join(distDir, cardPath);
  if (!fs.statSync(file, { throwIfNoEntry: false })?.isFile()) {
    errors.push(`${urlPath}: missing card ${cardPath}`);
    return;
  }
  // Check the PNG signature and IHDR dimensions against the published metadata.
  const png = fs.readFileSync(file);
  if (png.length < 33 || png.toString('hex', 0, 8) !== '89504e470d0a1a0a' ||
      png.toString('ascii', 12, 16) !== 'IHDR' || png.readUInt32BE(16) !== 1200 || png.readUInt32BE(20) !== 630) {
    errors.push(`${urlPath}: expected a 1200×630 PNG at ${cardPath}`);
  }
}

function checkRelatedLinks(urlPath, document) {
  const { relatedArticles } = resolveRelated(entries.get(urlPath).related);
  const expected = new Set(relatedArticles.map(article => article.url));
  const seen = new Set();
  for (const link of querySelectorAll(document, '.related-list a')) {
    const href = link.attributes.href;
    if (!href?.startsWith('/articles/') || entries.get(href)?.draft !== false) {
      errors.push(`${urlPath}: invalid or unpublished related article ${href}`);
    } else if (seen.has(href)) {
      errors.push(`${urlPath}: duplicate related article ${href}`);
    }
    if (!expected.has(href) && entries.get(href)?.draft === false) {
      errors.push(`${urlPath}: unexpected related article ${href}`);
    }
    seen.add(href);
    relatedLinkCount++;
  }
  for (const href of expected) {
    if (!seen.has(href)) errors.push(`${urlPath}: missing related article ${href}`);
  }
}

for (const file of walk(distDir)) {
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  if (rel === '404.html') continue;

  const urlPath =
    rel === 'index.html'
      ? '/'
      : rel.endsWith('/index.html')
        ? '/' + rel.slice(0, -'index.html'.length)
        : '/' + rel;
  const expected = site + urlPath;
  builtUrls.add(expected);

  const html = fs.readFileSync(file, 'utf8');
  const entry = entries.get(urlPath);
  const isArticle = urlPath.startsWith('/articles/') && entry?.draft === false;
  const document = parse(html);
  if (isArticle) {
    const targets = selector => querySelectorAll(document, selector)
      .map(link => URL.parse(link.attributes.href, expected));
    const bodyTargets = targets('.article-body a[href]');
    for (const target of bodyTargets) {
      if (target?.origin !== site) continue;
      const destination = target.pathname.replace(/\/?$/, '/');
      linkedFromArticles.add(destination);
      if (destination !== urlPath && articlePaths.has(destination)) bodyInbound.add(destination);
    }
    const seen = new Set();
    for (const target of targets('.related a[href]')) {
      if (target?.origin === site && target.pathname.startsWith('/strands/')) continue;
      const destination = target?.pathname;
      if (target?.origin !== site || !articlePaths.has(destination) || destination === urlPath || seen.has(destination)) {
        errors.push(`${urlPath}: invalid, self or repeated reading suggestion ${target?.href}`);
        continue;
      }
      seen.add(destination);
      readingInbound.add(destination);
    }
    // Links in the shared header, footer and reading lists are not sources.
    articleSources.set(entry.id, [...bodyTargets, ...targets('.source-list a[href]')]
      .some(target => /^https?:$/.test(target?.protocol) && target.origin !== site));
  }

  const headMatch = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i);
  const head = headMatch ? headMatch[1] : '';

  const titleMatch = head.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch ? decodeEntities(titleMatch[1]).trim() : '';
  if (!title) errors.push(`${urlPath}: missing <title>`);
  const limit = isArticle ? articleTitleMax : titleMax;
  if (title.length > limit) {
    const source = isArticle ? entry.filePath : urlPath;
    errors.push(`${source}: <title> ${title.length} chars (>${limit}): ${title}`);
  }

  const metas = head.match(/<meta\b[^>]*>/gi) ?? [];
  if (entry && !entry.draft) {
    checkCard(urlPath, metas);
    if (!isArticle) checkRelatedLinks(urlPath, document);
  }
  pages.set(urlPath, {
    scheduled: entry?.scheduled ?? false,
    links: querySelectorAll(document, 'a[href]').map(a => a.attributes),
    robots: metas.filter(t => /^(robots|googlebot|bingbot)$/i.test(attr(t, 'name')))
      .map(t => attr(t, 'content')),
  });
  const descTag = metas.find((t) => attr(t, 'name').toLowerCase() === 'description');
  const desc = descTag ? attr(descTag, 'content').trim() : '';
  if (desc.length < descriptionMin || desc.length > descriptionMax) {
    errors.push(`${urlPath}: description ${desc.length} chars (must be ${descriptionMin}-${descriptionMax})`);
  }

  const ogUrlTags = metas.filter((t) => attr(t, 'property').toLowerCase() === 'og:url');
  if (ogUrlTags.length !== 1 || attr(ogUrlTags[0], 'content') !== expected) {
    errors.push(`${urlPath}: og:url mismatch (expected ${expected})`);
  }

  const links = head.match(/<link\b[^>]*>/gi) ?? [];
  const canonicals = links.filter((t) => attr(t, 'rel').toLowerCase() === 'canonical');
  if (canonicals.length !== 1 || attr(canonicals[0], 'href') !== expected) {
    errors.push(`${urlPath}: canonical mismatch (expected ${expected})`);
  }

  const h1Count = (html.match(/<h1\b/gi) ?? []).length;
  if (h1Count !== 1) errors.push(`${urlPath}: h1 count ${h1Count} (expected 1)`);

  let articleCount = 0;
  const ldScripts = html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi);
  for (const m of ldScripts) {
    try {
      const obj = JSON.parse(m[1]);
      // The site publishes articles and record entries, not data files.
      if (m[1].includes('"@type":"Dataset"')) errors.push(`${urlPath}: JSON-LD declares a Dataset`);
      if (isArticle && obj['@type'] === 'Article') {
        articleCount++;
        if (obj.abstract !== entry.answer) errors.push(`${urlPath}: Article abstract differs from answer`);
      }
      if (obj.reviewedBy !== undefined) {
        errors.push(`${urlPath}: ${obj['@type']} JSON-LD includes reviewedBy; the desk has no separate reviewer`);
        // A single masthead writes and checks every piece. Claiming a separate
        // reviewer would misstate that, so the markup must not carry one.
        if (obj.reviewedBy) errors.push(`${urlPath}: Article claims a reviewedBy the standards page does not describe`);
      }
      if (obj['@type'] === 'BreadcrumbList') {
        for (const el of obj.itemListElement ?? []) {
          if (!String(el.item ?? '').startsWith('https://')) {
            errors.push(`${urlPath}: non-absolute BreadcrumbList item: ${el.item}`);
          }
        }
      }
    } catch (err) {
      errors.push(`${urlPath}: invalid JSON-LD: ${err.message}`);
    }
  }
  if (isArticle && articleCount !== 1) errors.push(`${urlPath}: expected one Article JSON-LD block`);
}

const smPath = path.join(distDir, 'sitemap-0.xml');
if (!fs.existsSync(smPath)) {
  errors.push('dist/sitemap-0.xml missing');
} else {
  const smXml = fs.readFileSync(smPath, 'utf8');
  const smUrls = new Map();
  for (const [, xml] of smXml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const url = xml.match(/<loc>([^<]+)<\/loc>/)?.[1];
    if (!url || smUrls.has(url)) errors.push(`Invalid or duplicate sitemap entry: ${url}`);
    smUrls.set(url, xml.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]);
  }

  // Check against source entries as well as built files. A server build can
  // omit a collection from both dist and the sitemap and look consistent.
  for (const [pathname, entry] of entries) {
    const url = site + pathname;
    if (builtUrls.has(url) === entry.draft) {
      errors.push(`${pathname}: ${entry.draft ? 'draft was built' : 'missing prerendered page'}`);
    }
    if (entry.draft || entry.scheduled) {
      if (smUrls.has(url)) errors.push(`Unfiled or draft entry in sitemap: ${url}`);
    } else if (Date.parse(smUrls.get(url)) !== Date.parse(entry.lastmod)) {
      errors.push(`${pathname}: sitemap entry must have lastmod ${entry.lastmod}`);
    }
  }
  for (const url of builtUrls) {
    const pathname = new URL(url).pathname;
    if (/^\/(articles|record)\/.+/.test(pathname) && !entries.has(pathname)) {
      errors.push(`Built collection page without a source entry: ${pathname}`);
    }
    if (!entries.get(pathname)?.scheduled && !smUrls.has(url)) {
      errors.push(`Missing from sitemap-0.xml: ${url}`);
    }
  }
  for (const url of smUrls.keys()) {
    if (!builtUrls.has(url)) errors.push(`In sitemap-0.xml but not built: ${url}`);
  }
}

function checkRecordIndex() {
  const file = path.join(distDir, 'llms.txt');
  if (!fs.existsSync(file)) {
    errors.push('dist/llms.txt missing');
    return;
  }
  const text = fs.readFileSync(file, 'utf8');
  const dates = new Map([...entries]
    .filter(([url, entry]) => url.startsWith('/record/') && !entry.draft)
    .map(([url, entry]) => [site + url, entry.eventDate]));
  // Compare event dates so records tied on the cutoff date are interchangeable.
  const latest = [...dates.values()].sort().reverse().slice(0, 15);
  const links = [...text.matchAll(/\]\((https:\/\/melanotanii\.com\/record\/[^)]+)\)/g)];
  const urls = links.map(match => match[1]);
  if (urls.length !== latest.length || new Set(urls).size !== urls.length ||
      urls.some((url, i) => dates.get(url) !== latest[i])) {
    errors.push(`llms.txt: expected the latest ${latest.length} distinct published records in descending date order`);
  }
  const all = `- [All record entries](${site}/record/)`;
  if (!text.includes(all) || text.indexOf(all) < (links.at(-1)?.index ?? 0)) {
    errors.push('llms.txt: missing archive link after record entries');
  }
}

const { redirects } = JSON.parse(fs.readFileSync('vercel.json', 'utf8'));
const articles = publishedArticles.map(a => a.url);
const discovery = auditDiscovery({ site, pages, articles, redirects });
errors.push(...discovery.errors);
for (const alias of discovery.aliases) console.warn('Discovery notice:', alias);
function crawlFile(name) {
  const file = path.join(distDir, name);
  return fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
}
errors.push(...checkCrawlFiles(site, crawlFile('robots.txt'), crawlFile('sitemap-index.xml')));

checkRecordIndex();
let recordCount = 0;
for (const [pathname, entry] of entries) {
  if (!pathname.startsWith('/record/') || entry.draft) continue;
  recordCount++;
  if (!linkedFromArticles.has(pathname)) {
    errors.push(`${pathname}: missing a link from a published article body`);
  }
}

// Keep contextual discovery separate from archive and navigation links.
// A new publication may legitimately lack inbound references on launch.
for (const path of articles) {
  if (!bodyInbound.has(path) && !readingInbound.has(path)) {
    console.warn(`Contextual discovery: ${path} has no incoming body or related-reading link`);
  }
}
console.log(`Article coverage: ${bodyInbound.size}/${articles.length} linked from another article body; ${readingInbound.size}/${articles.length} recommended in Related reading.`);
errors.push(...articleSourceErrors(articleSources));

if (errors.length > 0) {
  console.error(`SEO audit failed (${errors.length} issue${errors.length === 1 ? '' : 's'}):`);
  for (const e of errors) console.error(' -', e);
  process.exit(1);
}

console.log(`SEO audit passed: ${builtUrls.size} pages verified (titles, descriptions, canonicals, og:url, h1, JSON-LD, sitemap-0.xml).`);
const direct = articles.filter(path => discovery.depths.get(path) === 1).length;
console.log(`Discovery: ${discovery.depths.size} pages reachable. Articles: ${direct} one click, ${articles.length - direct} two clicks, 0 unreachable.`);
console.log(`Verified ${cardOwners.size} share cards and ${relatedLinkCount} related article links.`);
console.log(`All ${recordCount} published Record entries have a link from a published article body.`);
console.log(`${articleSources.size - unsourcedArticles.length} of ${articleSources.size} published articles link to an external source; ${unsourcedArticles.length} older articles are still on the allowlist.`);
