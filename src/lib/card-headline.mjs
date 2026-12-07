// Reserve the last character for an ellipsis and keep only complete words.
export function cardHeadline(title, limit = 115) {
  if (title.length < limit) return title;
  const words = title.match(/\S+/gu) ?? [];
  let visible = '';
  for (const word of words) {
    const next = visible ? visible + ' ' + word : word;
    if (next.length >= limit) break;
    visible = next;
  }
  return visible + '…';
}
