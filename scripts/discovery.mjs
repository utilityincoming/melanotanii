// Only rendered anchors count. A sitemap entry or a redirect is not an inbound link.
export function auditDiscovery({ site, pages, articles, redirects = [] }) {
  const errors = new Set();
  const aliases = new Set();
  const graph = new Map();
  if (!pages.has('/')) errors.add('Missing homepage');
  const host = new URL(site).hostname;
  const policy = /(?:^|[\s,])(noindex|nofollow|none)(?=$|[\s,])/i;

  for (const [path, page] of pages) {
    const edges = new Set();
    graph.set(path, edges);
    const slashless = new Set();
    const blocked = page.robots.find(value => policy.test(value));
    if (blocked && !page.scheduled) errors.add(`${path}: restrictive robots meta "${blocked}"`);
    for (const { href, rel } of page.links) {
      const url = URL.parse(href, site + path);
      if (!url) {
        errors.add(`${path}: malformed link ${href}`);
        continue;
      }
      if (url.hostname !== host && url.hostname !== 'www.' + host) continue;
      const target = url.pathname;
      // Query strings and fragments do not create separate discovery paths.
      if (!pages.has(target) && /\.[a-z0-9]+$/i.test(target) && !/\.html?$/i.test(target)) continue;
      if (url.origin === site && !pages.has(target) && pages.has(target + '/')) {
        slashless.add(target);
        continue;
      }
      if (url.origin !== site || !pages.has(target)) {
        errors.add(`${path}: missing or noncanonical page link ${href}`);
        continue;
      }
      if (blocked || page.scheduled || pages.get(target).scheduled || target === path) continue;
      if (!/\bnofollow\b/i.test(rel ?? '')) edges.add(target);
    }
    // Preserve verbatim captions. A redundant slashless reference is diagnostic
    // only when this same page already links directly to the canonical route.
    // Never count an alias as a crawl edge.
    for (const target of slashless) {
      if (edges.has(target + '/')) aliases.add(`${path}: redundant alias ${target} (canonical: ${target}/)`);
      else errors.add(`${path}: noncanonical page link ${target}; use ${target}/`);
    }
  }
  for (const { source, destination } of redirects) {
    if (pages.has(source)) errors.add(`${source}: redirect shadows a canonical page`);
    if (destination.startsWith('/') && !pages.has(destination)) {
      errors.add(`${source}: redirect does not land on a built page: ${destination}`);
    }
  }

  // A queue from the homepage catches disconnected cycles as well as single orphans.
  const depths = new Map([['/', 0]]);
  const queue = ['/'];
  for (const from of queue) {
    for (const to of graph.get(from) ?? []) {
      if (depths.has(to)) continue;
      depths.set(to, depths.get(from) + 1);
      queue.push(to);
    }
  }
  for (const [path, page] of pages) {
    if (!page.scheduled && !depths.has(path)) errors.add(`${path}: unreachable from homepage`);
  }
  const archive = graph.get('/articles/');
  for (const path of articles) {
    if (!archive?.has(path)) errors.add(`${path}: no followable link from /articles/`);
    if (depths.get(path) > 2) errors.add(`${path}: ${depths.get(path)} clicks from homepage (limit 2)`);
  }
  return { depths, aliases: [...aliases], errors: [...errors] };
}

// Enforce this publication's open search policy, not a general robots.txt parser.
export function checkCrawlFiles(site, robots, index) {
  const errors = [];
  const lines = robots.replace(/#.*$/gm, '').split(/\r?\n/).map(line => line.trim());
  if (!lines.some(line => /^user-agent:\s*\*$/i.test(line))) errors.push('robots.txt: missing wildcard group');
  if (!lines.some(line => line.match(/^sitemap:\s*(.+)$/i)?.[1] === site + '/sitemap-index.xml')) {
    errors.push('robots.txt: missing canonical sitemap index');
  }
  let agents = [];
  let hasRules = false;
  for (const line of lines) {
    const agent = line.match(/^user-agent:\s*(.+)$/i);
    if (agent) {
      if (hasRules) agents = [];
      agents.push(agent[1]);
      hasRules = false;
    } else if (/^(?:allow|disallow):/i.test(line)) {
      hasRules = true;
      if (/^disallow:\s*\S/i.test(line) && agents.some(a => /^(\*|googlebot|bingbot)$/i.test(a))) {
        errors.push(`robots.txt: review search restriction for ${agents.join(', ')}: ${line}`);
      }
    }
  }
  const locations = [...index.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map(m => m[1]);
  if (locations.length !== 1 || locations[0] !== site + '/sitemap-0.xml') {
    errors.push('sitemap-index.xml: expected the single canonical sitemap-0.xml audited by seo:check');
  }
  return errors;
}
