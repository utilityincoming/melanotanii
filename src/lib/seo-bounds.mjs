import { publication } from '../data/brand.ts';

export const titleMax = 70;
export const articleTitleMax = 62;
export const serpTitleMax = 52;
export const descriptionMin = 100;
export const descriptionMax = 160;

const suffix = ` — ${publication}`;

export function articlePageTitle({ serpTitle, title }) {
  const line = serpTitle ?? title;
  return line.length + suffix.length <= articleTitleMax ? line + suffix : line;
}

export function recordPageTitle(title) {
  if (title.length + suffix.length <= titleMax) return title + suffix;
  const short = title.slice(0, titleMax - suffix.length - 2).replace(/\s+\S*$/, '');
  return short + '…' + suffix;
}
