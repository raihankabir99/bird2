/**
 * Search helpers shared by the shop and species collections.
 *
 * Arabic queries are normalized so customers do not have to type diacritics or
 * match the exact Alef/Ya/Ta-Marbuta form used in the catalog copy. Latin text
 * is case- and accent-insensitive. Nothing here changes the stored catalog
 * values — it only compares against them.
 */

const ARABIC_MARKS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g;
const LAYOUT_MARKS = /[\u0640\u200C-\u200F\u00AD]/g;

export function normalizeSearchTerm(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(LAYOUT_MARKS, '')
    .replace(ARABIC_MARKS, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/ة/g, 'ه')
    .toLowerCase()
    .replace(/[\s\u00A0]+/g, ' ')
    .trim();
}

/**
 * `term` must already be normalized (see `normalizeSearchTerm`); each candidate
 * is normalized here so callers can pass raw bilingual catalog strings.
 */
export function matchesSearchTerm(
  term: string,
  ...candidates: (string | undefined | null)[]
): boolean {
  if (!term) return true;
  return candidates.some(
    (candidate) => typeof candidate === 'string' && normalizeSearchTerm(candidate).includes(term)
  );
}
