/**
 * Arabic counted-noun agreement for the result summaries.
 *
 * Arabic changes the noun shape with the count: singular for one, a dual form
 * for two, a broken plural for 3–10, a singular accusative for 11–99 and the
 * plain singular for zero and hundreds. English needs none of this, so only the
 * Arabic strings go through here.
 */

export interface ArabicCountForms {
  /** Exactly one: "منتج واحد" */
  one: string;
  /** Exactly two, genitive/accusative after "من": "منتجين" */
  two: string;
  /** 3–10: "منتجات" */
  few: string;
  /** 11–99: "منتجاً" */
  many: string;
  /** Zero and 100+: "منتج" */
  other: string;
}

/**
 * Formats a count with the noun form that agrees with it, e.g.
 * `formatArabicCount(1, forms)` → "منتج واحد", `(2)` → "منتجين",
 * `(10)` → "10 منتجات", `(25)` → "25 منتجاً", `(120)` → "120 منتج".
 */
export function formatArabicCount(count: number, forms: ArabicCountForms): string {
  const value = Math.abs(Math.trunc(count));

  if (value === 1) return forms.one;
  if (value === 2) return forms.two;

  const lastTwo = value % 100;
  if (lastTwo >= 3 && lastTwo <= 10) return `${value} ${forms.few}`;
  if (lastTwo >= 11 && lastTwo <= 99) return `${value} ${forms.many}`;
  return `${value} ${forms.other}`;
}
