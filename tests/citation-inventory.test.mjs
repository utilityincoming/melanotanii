import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

test('offline citation inventory covers the catalog plus ledger-only URLs', () => {
  const run = (...args) => JSON.parse(execFileSync(process.execPath, args, { encoding: 'utf8' }));
  const { sources } = run('scripts/check-evidence.mjs', '--json');
  const { total, counts, rows } = run('scripts/watch-citations.mjs', '--dry-run');
  assert.ok(sources > 0);
  assert.equal(rows.filter(row => row.paths.some(path => path.startsWith('src/content/'))).length, sources);
  assert.equal(new Set(rows.map(row => row.url)).size, total);
  assert.deepEqual(counts, { unchecked: total });
  console.log(`Citation inventory: ${total} URLs including ${total - sources} ledger-only`);
});
