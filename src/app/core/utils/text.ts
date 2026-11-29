/** Trims text to `max` characters at a word boundary (for meta descriptions, ~160). */
export function clipText(text: string, max = 160): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.lastIndexOf(' ', max - 1);
  return clean.slice(0, cut > 0 ? cut : max - 1).replace(/[,.;:–-]+$/, '') + '…';
}
