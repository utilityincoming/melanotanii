import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import test from 'node:test';

const script = resolve('scripts/check-scheduled.mjs');

function fixture(t, entries) {
  const cwd = mkdtempSync(join(tmpdir(), 'check-scheduled-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const records = join(cwd, 'src/content/records');
  mkdirSync(records, { recursive: true });
  for (const [name, fields] of Object.entries(entries)) {
    writeFileSync(join(records, `${name}.md`), `---\ntitle: "Entry ${name}"\nsourceUrl: "https://example.org/"\n${fields}\n---\nBody\n`);
  }
  return (args, env = {}) => {
    const { GITHUB_ACTIONS, ...rest } = process.env;
    return spawnSync(process.execPath, [script, ...args], { cwd, encoding: 'utf8', env: { ...rest, ...env } });
  };
}

const scheduled = 'status: scheduled\ncheckFrom: 2027-01-11\neventDate: 2027-02-28';

test('an entry is not due before checkFrom', (t) => {
  const run = fixture(t, { a: scheduled });
  const { status, stdout } = run(['--today=2027-01-10']);
  assert.equal(status, 0);
  assert.equal(stdout, '1 scheduled entries on 2027-01-10: 0 due a check, 0 overdue\n');
  assert.equal(run(['--today=2027-01-10', '--markdown']).stdout, '');
});

test('an entry is due from checkFrom through its event date', (t) => {
  const run = fixture(t, { a: scheduled });
  for (const today of ['2027-01-11', '2027-02-28']) {
    const { status, stdout } = run([`--today=${today}`]);
    assert.equal(status, 0);
    assert.match(stdout, /^DUE Entry a/);
    assert.match(stdout, /1 due a check, 0 overdue/);
  }
});

test('an entry past its event date is overdue and still exits 0', (t) => {
  const run = fixture(t, {
    a: scheduled,
    late: 'status: scheduled\ncheckFrom: 2027-06-01\neventDate: 2027-02-01',
  });
  const { status, stdout } = run(['--today=2027-03-01']);
  assert.equal(status, 0);
  assert.match(stdout, /^OVERDUE Entry late[\s\S]*^OVERDUE Entry a/m);
  assert.match(stdout, /2 due a check, 2 overdue/);
  assert.match(run(['--today=2027-03-01', '--markdown']).stdout, /- \*\*OVERDUE\*\* `src\/content\/records\/a\.md`: Entry a\./);
  assert.match(run(['--today=2027-03-01'], { GITHUB_ACTIONS: 'true' }).stdout, /^::warning file=src\/content\/records\/a\.md::OVERDUE Entry a/m);
});

test('filed entries are ignored, with or without an explicit status', (t) => {
  const run = fixture(t, {
    filed: 'status: filed\ncheckFrom: 2026-01-01\neventDate: 2026-01-01',
    implicit: 'eventDate: 2026-01-01',
  });
  assert.equal(run(['--today=2027-03-01']).stdout, '0 scheduled entries on 2027-03-01: 0 due a check, 0 overdue\n');
});

test('bad input fails instead of hiding an entry', (t) => {
  const run = fixture(t, { a: 'status: scheduled\neventDate: 2027-02-28' });
  const missing = run(['--today=2027-01-10']);
  assert.notEqual(missing.status, 0);
  assert.match(missing.stderr, /a\.md: checkFrom: expected a YYYY-MM-DD date/);
  for (const today of ['tomorrow', '2027-02-30', '2027-1-1']) {
    const { status, stderr } = run([`--today=${today}`]);
    assert.notEqual(status, 0);
    assert.match(stderr, /--today: expected a YYYY-MM-DD date/);
  }
});
