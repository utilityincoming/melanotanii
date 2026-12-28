import { appendFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { readEvidence } from './read-evidence.mjs';
import { scan } from './citation-http.mjs';

const { values } = parseArgs({ options: { 'dry-run': { type: 'boolean' } } });
const targets = new Map();
const { errors } = readEvidence(undefined, targets);
if (errors.length) throw new Error(errors.join('\n'));
if (!targets.size) throw new Error('No citation targets');
const started = new Date().toISOString();
const rows = values['dry-run']
  ? [...targets].map(([url, paths]) => ({ url, paths: [...paths], state: 'unchecked' }))
  : await scan(targets);
const counts = {};
for (const { state } of rows) counts[state] = (counts[state] ?? 0) + 1;
const retried = rows.filter(row => row.retry).length;
console.log(JSON.stringify({ started, total: rows.length, counts, retried, rows }, null, 2));
if (!values['dry-run'] && process.env.GITHUB_STEP_SUMMARY) {
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, [
    '## Citation availability', '',
    ...Object.entries(counts).map(([state, count]) => '- ' + state + ' — ' + count),
    '', 'Citations retried: ' + retried,
    '', 'Inspect the JSON artifact for source files and redirect chains. Confirm missing links manually.', '',
  ].join('\n'));
}
