export type Lang = 'hi' | 'en';
export type T = { hi: string; en: string };

export const LANGS: Lang[] = ['hi', 'en'];
export const b = (hi: string, en: string): T => ({ hi, en });

export const tr = (x: T | string | undefined | null, l: Lang): string =>
  x == null ? '' : typeof x === 'string' ? x : x[l];

/** Language-aware URL. slug is language-neutral, e.g. 'pravesh' or 'lekh/abc' */
export const href = (l: Lang, slug = ''): string => {
  const s = slug.replace(/^\/+|\/+$/g, '');
  if (l === 'hi') return s ? `/${s}/` : '/';
  return s ? `/en/${s}/` : '/en/';
};
