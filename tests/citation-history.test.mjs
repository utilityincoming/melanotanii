import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { compare } from '../scripts/citation-history.mjs';

const url = 'https://example.org/paper';
function report(day, state, status = 200, target = url) {
  const started = new Date(Date.UTC(2026, 0, day)).toISOString();
  return { started, total: 1, rows: [{ url: target, paths: ['article.md'], state, hops: [{ status }] }] };
}

test('new and persistent 404/410 findings keep their referring files', () => {
  const first = compare(report(1, 'reachable'));
  assert.equal(first.changes.baseline, null);
  const next = compare(report(2, 'missing', 404), first.history);
  assert.deepEqual(next.changes.newlyMissing[0].paths, ['article.md']);
  assert.equal(next.changes.newlyMissing[0].before, 'reachable');
  const again = compare(report(3, 'missing', 410), next.history);
  assert.equal(again.changes.newlyMissing.length, 0);
  assert.equal(again.changes.stillMissing[0].status, 410);
});

test('inconclusive scans preserve pending failures across the 12-scan window', () => {
  let result = compare(report(1, 'missing', 410));
  assert.equal(result.changes.newlyMissing.length, 1);
  for (let day = 2; day <= 15; day++) {
    const state = ['restricted', 'temporary', 'network-error', 'rate-limited', 'skipped', 'redirected'][day % 6];
    result = compare(report(day, state), result.history);
    assert.equal(result.changes.unresolved.length, 1);
    assert.equal(result.changes.recovered.length, 0);
  }
  assert.equal(result.history.length, 12);
  assert.equal(compare(report(16, 'missing', 404), result.history).changes.stillMissing.length, 1);
  for (const state of ['reachable', 'normalized']) {
    const ok = compare(report(16, state), result.history);
    assert.equal(ok.changes.recovered.length, 1);
    assert.equal(compare(report(17, 'missing', 404), ok.history).changes.newlyMissing.length, 1);
  }
});

test('retired links are distinct from recoveries and query strings distinguish sources', () => {
  const first = compare(report(1, 'missing', 404));
  const { changes } = compare(report(2, 'restricted', 403, url + '?id=2'), first.history);
  assert.deepEqual(changes.removed, [url]);
  assert.equal(changes.recovered.length + changes.newlyMissing.length, 0);
});

test('reject dry runs, partial inventories and out-of-order scans', () => {
  const current = report(1, 'reachable');
  assert.throws(() => compare(report(2, 'unchecked')));
  assert.throws(() => compare({ ...current, total: 2 }));
  assert.throws(() => compare(current, compare(current).history));
});

test('CLI upgrades a legacy artifact and warns only on first observation', t => {
  const root = mkdtempSync(join(tmpdir(), 'citation-history-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const target = url + '%0A';
  function save(data) {
    const dir = mkdtempSync(join(root, 'run-'));
    writeFileSync(join(dir, 'citation-report.json'), JSON.stringify(data));
    return dir;
  }
  const run = (cwd, prior) => execFileSync(process.execPath,
    [join(process.cwd(), 'scripts/citation-history.mjs'), prior],
    { cwd, encoding: 'utf8', env: { ...process.env, GITHUB_STEP_SUMMARY: join(cwd, 'summary') } });
  const before = save(report(1, 'reachable', 200, target));
  const after = save(report(2, 'missing', 404, target));
  assert.match(run(after, before), /::warning.*404.*%250A/);
  assert.match(readFileSync(join(after, 'summary'), 'utf8'), /First observed missing — 1/);
  const latest = save(report(3, 'missing', 410, target));
  assert.equal(run(latest, after), '');
  assert.equal(JSON.parse(readFileSync(join(latest, 'citation-history.json'))).length, 3);
  assert.equal(JSON.parse(readFileSync(join(latest, 'citation-changes.json'))).stillMissing.length, 1);
});
