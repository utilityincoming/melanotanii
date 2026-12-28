import { parseArgs } from 'node:util';
import { readEvidence } from './read-evidence.mjs';

const { values } = parseArgs({ options: { today: { type: 'string' }, json: { type: 'boolean' } } });
const report = readEvidence(values.today);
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
