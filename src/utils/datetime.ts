import { Language } from '../types';
import { parseISODate, parseTimeLabel, formatMinutesAsTime } from '../data/storeInfo';

/**
 * Shared, consistent date/time presentation for the care portal, booking
 * history and staff dashboard. Storage always keeps ISO (YYYY-MM-DD) values.
 */
const LOCALE_BY_LANG: Record<Language, string> = {
  en: 'en-GB',
  ar: 'ar-SA-u-ca-gregory-nu-latn',
};

export function formatDisplayDate(iso: string, lang: Language): string {
  const parsed = parseISODate(iso);
  if (!parsed) return iso;
  try {
    return new Intl.DateTimeFormat(LOCALE_BY_LANG[lang], {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(parsed);
  } catch {
    return iso;
  }
}

/** Accepts both 24-hour "08:30" and 12-hour "04:30 PM" clock values. */
export function formatClockTime(value: string, lang: Language): string {
  if (!value) return value;
  if (/^\d{1,2}:\d{2}\s*(AM|PM)$/i.test(value.trim())) {
    const minutes = parseTimeLabel(value);
    return minutes === null ? value : formatMinutesAsTime(minutes, lang);
  }
  const match = /^(\d{1,2}):(\d{2})$/.exec(value.trim());
  if (!match) return value;
  const minutes = Number(match[1]) * 60 + Number(match[2]);
  if (minutes > 1439) return value;
  return formatMinutesAsTime(minutes, lang);
}
