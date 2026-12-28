import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { parse } from 'ultrahtml';
import { querySelectorAll } from 'ultrahtml/selector';
import { strandPaths } from '../src/data/strands-pages.ts';

test('homepage links resolve in the static build and each strand opens its own index', () => {
  const home = parse(readFileSync('dist/index.html', 'utf8'));
  const origin = 'https://melanotanii.com';
  const links = querySelectorAll(home, 'a[href]');
  assert.ok(links.length > 0, 'No homepage links found');
  const targets = new Set(links.map(a => a.attributes.href));
  for (const href of targets) {
    const target = new URL(href, origin);
    if (target.origin !== origin) continue;
    const path = decodeURIComponent(target.pathname);
    const file = join('dist', path, path.endsWith('/') ? 'index.html' : '');
    assert.ok(statSync(file, { throwIfNoEntry: false })?.isFile(), 'Missing homepage destination: ' + href);
    if (target.hash) {
      const document = path === '/' ? home : parse(readFileSync(file, 'utf8'));
      const id = decodeURIComponent(target.hash.slice(1));
      const matches = querySelectorAll(document, '[id]').filter(el => el.attributes.id === id);
      assert.equal(matches.length, 1, 'Missing or ambiguous anchor: ' + href);
    }
  }
  const sections = querySelectorAll(home, '.cluster');
  assert.equal(sections.length, Object.keys(strandPaths).length);
  for (const [strand, path] of Object.entries(strandPaths)) {
    const section = sections.find(node => node.attributes.id === 'strand-' + strand);
    assert.ok(section, 'Missing strand section: ' + strand);
    const indexes = querySelectorAll(section, 'a').map(a => a.attributes.href)
      .filter(href => href?.startsWith('/strands/'));
    assert.deepEqual(indexes, [path], 'Wrong index for ' + strand);
  }
});
