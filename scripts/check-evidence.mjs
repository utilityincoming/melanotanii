import { globSync, readFileSync } from 'node:fs';
import { sep } from 'node:path';
import { parseArgs } from 'node:util';
import { parseFrontmatter } from 'astro/markdown';
import overrides from '../src/data/source-overrides.json' with { type: 'json' };
import ledger from '../src/data/oral-citations.json' with { type: 'json' };
import { auditEvidence } from './evidence.mjs';

const { values } = parseArgs({ options: { today: { type: 'string' }, json: { type: 'boolean' } } });
const entries = [];
for (const collection of ['articles', 'records']) {
  const cwd = 'src/content/' + collection;
  for (const file of globSync('**/*.md', { cwd }).sort()) {
    const path = cwd + '/' + file.replaceAll(sep, '/');
    const { frontmatter: data, content: body } = parseFrontmatter(readFileSync(path, 'utf8'));
    entries.push({ path, collection, data, body });
  }
}
const report = auditEvidence({
  entries, overrides, ledger: ledger.oral, today: values.today ?? new Date().toISOString().slice(0, 10),
});
if (values.json) {
  console.log(JSON.stringify(report, null, 2));
} else {
  const { counts, sources, undated, reviews, warnings, errors, today } = report;
  console.log(`Evidence ${today}: ${counts.articles} articles, ${counts.records} records, ${counts.ledger} ledger entries, ${sources} catalog sources, ${undated.length} undated`);
  console.log(`Publication dates: ${sources - undated.length}/${sources}, ${Object.keys(report.dateNotes).length} documented gaps, ${report.needsDateReview.length} need review`);
  for (const url of report.needsDateReview) console.log('Review publication date: ' + url);
  for (const item of reviews) console.log(`${item.state} ${item.checkFrom} ${item.path} (event ${item.eventDate})`);
  for (const message of warnings) console.warn('Review: ' + message);
  for (const message of errors) console.error('Error: ' + message);
  console.log(`Citation integrity: ${errors.length} errors, ${warnings.length} advisories`);
}
if (report.errors.length) process.exitCode = 1;
