import { globSync, readFileSync } from 'node:fs';
import { sep } from 'node:path';
import { parseFrontmatter } from 'astro/markdown';
import overrides from '../src/data/source-overrides.json' with { type: 'json' };
import ledger from '../src/data/oral-citations.json' with { type: 'json' };
import { auditEvidence } from './evidence.mjs';

export function readEvidence(today, targets) {
  const entries = [];
  for (const collection of ['articles', 'records']) {
    const cwd = 'src/content/' + collection;
    for (const file of globSync('**/*.md', { cwd }).sort()) {
      const path = cwd + '/' + file.replaceAll(sep, '/');
      const { frontmatter: data, content: body } = parseFrontmatter(readFileSync(path, 'utf8'));
      entries.push({ path, collection, data, body });
    }
  }
  return auditEvidence({
    entries, overrides, ledger: ledger.oral, today: today ?? new Date().toISOString().slice(0, 10), targets,
  });
}
