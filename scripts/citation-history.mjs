import { appendFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function snapshot(report) {
  const states = Object.fromEntries(report.rows.map(({ url, state }) => [url, state]));
  if (!report.total || report.total !== report.rows.length || Object.keys(states).length !== report.total ||
      !Number.isFinite(Date.parse(report.started)) || report.rows.some(r => !r.url || !r.state || r.state === 'unchecked')) {
    throw new Error('Expected a complete live citation report');
  }
  return { started: report.started, states };
}

export function compare(report, previous = []) {
  const current = snapshot(report);
  const last = previous.at(-1);
  if (last && !(Date.parse(last.started) < Date.parse(current.started))) {
    throw new Error('Expected an earlier citation baseline');
  }
  const changes = {
    baseline: last?.started ?? null,
    newlyMissing: [], stillMissing: [], unresolved: [], recovered: [], removed: [],
  };
  const pending = [];
  for (const { url, state, paths, hops } of report.rows) {
    const before = last?.states[url];
    const wasMissing = before === 'missing' || last?.pending?.includes(url);
    const entry = { url, paths, before: before ?? null, state, status: hops.at(-1)?.status };
    if (state === 'missing') {
      changes[wasMissing ? 'stillMissing' : 'newlyMissing'].push(entry);
    } else if (wasMissing) {
      // A redirect could lead to a home page or sign-in prompt.
      if (state === 'reachable' || state === 'normalized') changes.recovered.push(entry);
      else {
        changes.unresolved.push(entry);
        pending.push(url);
      }
    }
  }
  if (last) changes.removed = Object.keys(last.states).filter(url => !Object.hasOwn(current.states, url));
  return { changes, history: [...previous.slice(-11), { ...current, pending }] };
}

function read(dir, name) {
  return JSON.parse(readFileSync(join(dir, name), 'utf8'));
}

export function recordHistory(dir, priorDir) {
  let previous = [];
  if (priorDir) {
    // The first comparison can use a report created before history was introduced.
    previous = existsSync(join(priorDir, 'citation-history.json'))
      ? read(priorDir, 'citation-history.json')
      : [snapshot(read(priorDir, 'citation-report.json'))];
    if (!Array.isArray(previous) || !previous.length) throw new Error('Empty citation history');
  }
  const { history, changes } = compare(read(dir, 'citation-report.json'), previous);
  writeFileSync(join(dir, 'citation-history.json'), JSON.stringify(history, null, 2) + '\n');
  writeFileSync(join(dir, 'citation-changes.json'), JSON.stringify(changes, null, 2) + '\n');
  return changes;
}

if (import.meta.main) {
  const changes = recordHistory('.', process.argv[2]);
  const { baseline, newlyMissing, stillMissing, unresolved, recovered, removed } = changes;
  const summary = [
    '## Citation changes', '',
    baseline ? 'Compared with ' + baseline : 'Initial baseline. Missing links are first observations.',
    '', '- First observed missing — ' + newlyMissing.length,
    '- Still missing — ' + stillMissing.length,
    '- Awaiting confirmation — ' + unresolved.length,
    '- Recovered — ' + recovered.length,
    '- Removed from inventory — ' + removed.length,
    '', 'See citation-changes.json for URLs and referring files.', '',
  ];
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary.join('\n'));
  for (const { url, status } of newlyMissing) {
    const safe = url.replaceAll('%', '%25').replaceAll('\r', '%0D').replaceAll('\n', '%0A');
    console.log('::warning title=Citation needs review::HTTP ' + status + ' for ' + safe);
  }
}
