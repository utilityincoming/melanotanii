// The limit includes the ellipsis. Keep the last complete word that fits.
export function cardHeadline(title, limit = 115) {
  const text = title.trim().replace(/\s+/gu, ' ');
  if (text.length <= limit) return text;
  const boundary = text.lastIndexOf(' ', limit - 1);
  return boundary < 0 ? '…' : text.slice(0, boundary) + '…';
}
