// YAML gives a Date or a string. ISO days compare correctly as strings.
export function day(value, label) {
  const date = new Date(value);
  const iso = Number.isNaN(date.valueOf()) ? undefined : date.toISOString().slice(0, 10);
  if (!iso || (typeof value === 'string' && value !== iso)) {
    throw new Error(`${label}: expected a YYYY-MM-DD date, got ${value}`);
  }
  return iso;
}

export function reviewState(today, checkFrom, eventDate) {
  if (today > eventDate) return 'OVERDUE';
  if (today >= checkFrom) return 'DUE';
  if (Date.parse(checkFrom) - Date.parse(today) <= 30 * 86400000) return 'UPCOMING';
  return null;
}
