import test from 'node:test';
import assert from 'node:assert/strict';
import { auditDiscovery, checkCrawlFiles } from '../scripts/discovery.mjs';

const site = 'https://melanotanii.com';
const article = '/articles/essay/';
const page = (...links) => ({
  links: links.map(link => typeof link === 'string' ? { href: link } : link),
  robots: [],
});

function audit(routes, redirects = []) {
  return auditDiscovery({ site, pages: new Map(Object.entries(routes)), articles: [article], redirects });
}

test('shortest path uses rendered anchors and ignores fragments, assets and external links', () => {
  const result = audit({
    '/': page('/articles/#answers', '/rss.xml', 'https://example.org/'),
    '/articles/': page('essay/?from=index', '#answers'),
    [article]: page('../'),
  });
  assert.deepEqual(result.errors, []);
  assert.equal(result.depths.get(article), 2);
});

test('a self-link, a nofollow link and a disconnected cycle cannot rescue an orphan', () => {
  const result = audit({
    '/': page('/articles/'),
    '/articles/': page({ href: article, rel: 'ugc NOFOLLOW' }),
    [article]: page(article, '/cycle/'),
    '/cycle/': page(article),
  });
  assert.ok(result.errors.includes(article + ': unreachable from homepage'));
  assert.ok(result.errors.includes('/cycle/: unreachable from homepage'));
  assert.ok(result.errors.some(e => e.includes('no followable link')));
});

test('a third click fails even if the archive still lists the article', () => {
  const result = audit({
    '/': page('/hub/'), '/hub/': page('/articles/'),
    '/articles/': page(article), [article]: page(),
  });
  assert.match(result.errors.join('\n'), /3 clicks/);
});

test('reject noncanonical hosts, missing trailing slashes, dead redirects and shadowed pages', () => {
  const result = audit({
    '/': page('/articles/', 'https://www.melanotanii.com/articles/', '/articles/essay'),
    '/articles/': page(article), [article]: page(),
  }, [{ source: article, destination: '/missing/' }]);
  const errors = result.errors.join('\n');
  assert.match(errors, /www\.melanotanii/);
  assert.match(errors, /noncanonical page link \/articles\/essay/);
  assert.match(errors, /shadows/);
  assert.match(errors, /missing\//);
});

test('scheduled records are exempt and cannot provide the only route to an article', () => {
  const result = audit({
    '/': page('/scheduled/', '/articles/'),
    '/scheduled/': { ...page(article), scheduled: true },
    '/articles/': { ...page(article), robots: ['max-snippet:30, NOINDEX'] },
    [article]: page(),
  });
  assert.ok(result.errors.some(e => e.includes('restrictive robots')));
  assert.ok(!result.depths.has(article));
  assert.ok(!result.errors.some(e => e.startsWith('/scheduled/')));
});

test('check the publication robots policy and the canonical sitemap chain', () => {
  const robots = 'User-agent: *\nAllow: /\n# Disallow: /\nSitemap: ' + site + '/sitemap-index.xml';
  const index = '<sitemapindex><sitemap><loc>' + site + '/sitemap-0.xml</loc></sitemap></sitemapindex>';
  assert.deepEqual(checkCrawlFiles(site, robots, index), []);
  assert.deepEqual(checkCrawlFiles(site, robots + '\nUser-agent: OtherBot\nDisallow: /', index), []);
  assert.equal(checkCrawlFiles(site, robots + '\nUser-agent: Googlebot\nDisallow: /articles/', index).length, 1);
  assert.equal(checkCrawlFiles(site, robots.replace('Allow: /', 'Disallow: /'), index).length, 1);
  assert.equal(checkCrawlFiles(site, robots.replace(site, 'https://other.test'), '').length, 2);
});

test('a redundant slashless alias is reported but cannot replace its canonical link', () => {
  const routes = {
    '/': page('/articles/'),
    '/articles/': page(article, '/articles/essay'),
    [article]: page(),
  };
  const result = audit(routes);
  assert.deepEqual(result.errors, []);
  assert.equal(result.aliases.length, 1);
  routes['/articles/'] = page('/articles/essay', { href: article, rel: 'nofollow' });
  const broken = audit(routes);
  assert.equal(broken.depths.has(article), false);
  assert.ok(broken.errors.some(e => e.includes('noncanonical page link')));
});
