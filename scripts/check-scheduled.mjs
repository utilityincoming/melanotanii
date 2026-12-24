// Lists scheduled Record entries that are due a manual check. The calendar
// alone never fails this command: it reports, and an editor decides.
import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { parseFrontmatter } from 'astro/markdown';

const { values } = parseArgs({
  options: {
    today: { type: 'string' },
    // Issue body for the record-watch workflow. Prints nothing when nothing is due.
    markdown: { type: 'boolean', default: false },
  },
});

// YAML gives a Date or a string. ISO days compare correctly as strings.
function day(value, label) {
  const date = new Date(value);
  const iso = Number.isNaN(date.valueOf()) ? undefined : date.toISOString().slice(0, 10);
  if (!iso || (typeof value === 'string' && value !== iso)) {
    throw new Error(`${label}: expected a YYYY-MM-DD date, got ${value}`);
  }
  return iso;
}

const today = values.today === undefined
  ? new Date().toISOString().slice(0, 10)
  : day(values.today, '--today');

const cwd = join('src', 'content', 'records');
const due = [];
let scheduled = 0;
for (const file of globSync('**/*.md', { cwd }).sort()) {
  const path = join(cwd, file);
  const { frontmatter: data } = parseFrontmatter(readFileSync(path, 'utf8'));
  if (data.status !== 'scheduled') continue;
  scheduled++;
  const checkFrom = day(data.checkFrom, `${path}: checkFrom`);
  const eventDate = day(data.eventDate, `${path}: eventDate`);
  const overdue = today > eventDate;
  if (overdue || today >= checkFrom) {
    due.push({ path, title: data.title, sourceUrl: data.sourceUrl, checkFrom, eventDate, state: overdue ? 'OVERDUE' : 'DUE' });
  }
}
due.sort((a, b) => a.eventDate.localeCompare(b.eventDate) || a.path.localeCompare(b.path));

if (values.markdown) {
  if (due.length) {
    // No run date here: the workflow compares bodies to spot a real change.
    console.log([
      'These scheduled Record entries could already have a result. Check each one by hand.',
      '',
      ...due.map((e) => `- **${e.state}** \`${e.path}\`: ${e.title}. Check from ${e.checkFrom}, event date ${e.eventDate}. [Current source](${e.sourceUrl})`),
      '',
      'If the event has happened, file the result. If not, move `checkFrom` to the next date worth checking. This issue updates itself daily and closes when nothing is due.',
    ].join('\n'));
  }
} else {
  for (const e of due) {
    const line = `${e.state} ${e.title} (check from ${e.checkFrom}, event date ${e.eventDate})`;
    console.log(process.env.GITHUB_ACTIONS ? `::warning file=${e.path}::${line}` : `${line}\n  ${e.path}`);
  }
  console.log(`${scheduled} scheduled entries on ${today}: ${due.length} due a check, ${due.filter((e) => e.state === 'OVERDUE').length} overdue`);
}
