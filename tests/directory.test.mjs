import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { subjects, directory, directoryText } from '../src/lib/directory.ts';

test('the directory distinguishes two compounds and ambiguous receptor abbreviations', () => {
  assert.equal(directoryText('MT1 MT2 MT-2'), '');
  assert.equal(directoryText('MT-I Melanotan I'), 'melanotani');
  assert.equal(directoryText('MT-II Melanotan 2'), 'melanotanii');
  assert.equal(directoryText('PT-141 Vyleesi'), 'bremelanotide');
  assert.equal(directoryText('MC-1R MC4R'), 'mc1r mc4r');
});

test('only named pages count, even when two entries share a citation', () => {
  const source = { url: 'https://example.org/', title: 'MC1R' };
  const rows = ['MC4R', 'MC4R and MC1R', 'MC1R'].map((title, i) => ({
    title, href: '/' + i, text: directoryText(title), sources: [source],
  }));
  const [one, four] = directory(rows, subjects.filter(item => ['mc1r', 'mc4r'].includes(item.slug)));
  assert.equal(one.pages.length, 2);
  assert.equal(one.citations.length, 1);
  assert.equal(four.citations.length, 0);
  assert.deepEqual(one.related, [{ name: 'MC4R', slug: 'mc4r', count: 1 }]);
});

test('introductions must be present and mention the subject', () => {
  const selection = subjects.filter(item => item.slug === 'victor-hruby');
  const latest = { title: 'Hruby', text: 'hruby', href: '/articles/new/', sources: [] };
  const intro = { ...latest, href: '/articles/before-the-receptor/' };
  assert.equal(directory([latest, intro], selection)[0].featured, intro);
  assert.equal(directory([latest, { ...intro, text: 'other' }], selection)[0].featured, latest);
  assert.equal(directory([latest], selection)[0].featured, latest);
});

test('all subjects have distinct, linked static pages with published reading', async () => {
  const index = await readFile('dist/directory/index.html', 'utf8');
  assert.equal(new Set(subjects.map(item => item.slug)).size, subjects.length);
  for (const { slug } of subjects) {
    assert.ok(index.includes('href="/directory/' + slug + '/"'), slug);
    const html = await readFile('dist/directory/' + slug + '/index.html', 'utf8');
    const body = html.split('<main')[1].split('</main>')[0];
    const links = [...body.matchAll(/href="(\/(?:articles|record)\/[^"]+\/)"/g)].map(m => m[1]);
    assert.ok(links.length >= 2, slug);
    assert.equal(links.length, new Set(links).size, slug);
    assert.ok(!body.includes('href="/directory/' + slug + '/"'), slug);
  }
});
