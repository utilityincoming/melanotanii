import { canonicalSourceUrl, citationsFromMarkdown, pmidFrom } from '../src/lib/citations.ts';
import { day, reviewState } from './review-dates.mjs';

function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}(-\d{2}){0,2}$/.test(value)) return false;
  const full = value + '2000-01-01'.slice(value.length);
  const time = Date.parse(full);
  return Number.isFinite(time) && new Date(time).toISOString().startsWith(full);
}

export function auditEvidence({ entries, overrides, ledger, today, targets }) {
  today = day(today, '--today');
  const errors = [], warnings = [], reviews = [];
  const catalog = new Set(), dates = new Map();
  const counts = { articles: 0, records: 0, ledger: ledger.length };

  function reference(raw, path, list, cited = true) {
    if (typeof raw !== 'string' || !URL.canParse(raw) || !/^https?:\/\//i.test(raw)) {
      errors.push(`${path}: expected an HTTP(S) source, got ${raw}`);
      return;
    }
    const url = canonicalSourceUrl(raw);
    if (list?.has(url)) errors.push(`${path}: duplicate reference ${url}`);
    list?.add(url);
    if (targets && cited) {
      if (!targets.has(url)) targets.set(url, new Set());
      targets.get(url).add(path);
    }
    return url;
  }

  function published(url, date, path) {
    if (!url || date === undefined) return;
    if (!validDate(date)) {
      errors.push(`${path}: invalid source date ${date} for ${url}`);
      return;
    }
    const prior = dates.get(url);
    // A year and a day within that year agree. Retain the most precise date.
    if (prior && !prior.date.startsWith(date) && !date.startsWith(prior.date)) {
      warnings.push(`${path}: ${url} dated ${date}, ${prior.path} says ${prior.date}`);
    } else if (!prior || date.length > prior.date.length) {
      dates.set(url, { date, path });
    }
  }

  for (const { path, data, body, collection } of entries) {
    if (data.draft) continue;
    counts[collection]++;
    if (collection === 'records') {
      const url = reference(data.sourceUrl, path);
      if (url) catalog.add(url);
      published(url, data.sourceDate, path);
      if (data.status === 'scheduled') {
        const checkFrom = day(data.checkFrom, path + ': checkFrom');
        const eventDate = day(data.eventDate, path + ': eventDate');
        const state = reviewState(today, checkFrom, eventDate);
        if (state) reviews.push({ state, checkFrom, eventDate, path, url });
      }
    } else {
      const list = new Set();
      for (const { url, label } of data.sources ?? []) {
        reference(url, path, list);
        if (!label?.trim()) errors.push(`${path}: missing source label for ${url}`);
      }
      for (const url of list) catalog.add(url);
    }
    // Repeated inline mentions and sharing a source across pages are normal.
    for (const citation of citationsFromMarkdown(body)) {
      const url = reference(citation.url, path);
      if (url) catalog.add(url);
    }
  }

  // Ledger dates can be cross-checked, but never supply a catalog date.
  const catalogDates = new Set(dates.keys());
  const ledgerUrls = new Set();
  for (const [id, , raw, checked, date] of ledger) {
    const path = 'src/data/oral-citations.json ' + id;
    const url = reference(raw, path, ledgerUrls);
    published(url, date, path);
    if (!validDate(checked) || checked.length !== 10) errors.push(path + ': invalid checked date');
    else if (checked > today) warnings.push(path + ': future check ' + checked);
    else if (validDate(date) && date > checked) warnings.push(path + ': checked before publication');
  }

  const dateNotes = {};
  const keys = new Set();
  for (const [raw, patch] of Object.entries(overrides)) {
    const path = 'src/data/source-overrides.json';
    const url = reference(raw, path, keys, false);
    if (!url) continue;
    if (!catalog.has(url)) warnings.push(`${path}: unused override ${url}`);
    published(url, patch.date, path);
    if (validDate(patch.date)) catalogDates.add(url);
    if (patch.dateNote !== undefined) {
      if (typeof patch.dateNote !== 'string' || !patch.dateNote.trim() || catalogDates.has(url)) {
        errors.push(`${path}: dateNote requires a reason and an undated source for ${url}`);
      } else if (catalog.has(url)) {
        dateNotes[url] = patch.dateNote.trim();
      }
    }
    if (patch.pmid !== undefined && (typeof patch.pmid !== 'string' ||
        !/^[1-9]\d*$/.test(patch.pmid) || (pmidFrom(url) && patch.pmid !== pmidFrom(url)))) {
      errors.push(`${path}: invalid or inconsistent PMID ${patch.pmid} for ${url}`);
    }
  }

  const undated = [...catalog].filter(url => !catalogDates.has(url)).sort();
  const needsDateReview = undated.filter(url => !dateNotes[url]);
  reviews.sort((a, b) => a.checkFrom.localeCompare(b.checkFrom) || a.path.localeCompare(b.path));
  return { today, counts, sources: catalog.size, undated, dateNotes, needsDateReview, reviews, warnings, errors };
}
