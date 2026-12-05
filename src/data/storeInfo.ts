/**
 * CENTRAL STORE-INFORMATION CONFIGURATION
 * ---------------------------------------
 * Single source of truth for the physical CozyNest store: address, opening hours,
 * visit-slot rules, maps links and booking limits.
 *
 * IMPORTANT — OWNER CONFIRMATION REQUIRED
 * `hoursVerified: false` marks the opening hours below as carried over from the
 * existing site content and NOT independently verified. Every surface that shows
 * hours must surface this notice. Do not "fix" the values by guessing.
 *
 * No weekly closure day is currently documented, so `closedWeekdays` is empty.
 * If the owner confirms a closure day (e.g. Friday morning is already excluded by
 * the Friday hours), add its JS weekday index here (0 = Sunday … 6 = Saturday).
 */

export interface StoreHoursRange {
  /** Minutes from midnight, local time. */
  openMinutes: number;
  /** Minutes from midnight, local time. */
  closeMinutes: number;
}

export const STORE_INFO = {
  nameEn: 'CozyNest',
  nameAr: 'كوزي نيست',

  addressEn: 'King Abdullah Road, Al Hofuf, Al Ahsa 36362, Eastern Province, Saudi Arabia',
  addressAr: 'طريق الملك عبدالله، الهفوف، الأحساء 36362، المنطقة الشرقية، المملكة العربية السعودية',

  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=King+Abdullah+Road+Al+Hofuf+Al+Ahsa+Saudi+Arabia',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=King+Abdullah+Road+Al+Hofuf+Al+Ahsa+Saudi+Arabia',

  /** Human-readable hours currently shown across the site. */
  hoursSatThuEn: 'Sat – Thu: 9:30 AM – 10:30 PM',
  hoursSatThuAr: 'السبت – الخميس: 9:30 صباحاً – 10:30 مساءً',
  hoursFriEn: 'Friday: 4:00 PM – 11:00 PM',
  hoursFriAr: 'الجمعة: 4:00 عصراً – 11:00 مساءً',

  /** Structured equivalent of the strings above — used for real slot validation. */
  hoursSatThu: { openMinutes: 9 * 60 + 30, closeMinutes: 22 * 60 + 30 } as StoreHoursRange,
  hoursFriday: { openMinutes: 16 * 60, closeMinutes: 23 * 60 } as StoreHoursRange,

  /** JS weekday indexes (0 = Sunday) the store is documented as closed. */
  closedWeekdays: [] as number[],

  /** Bookable in-store visit windows. Filtered against the day's real opening hours. */
  visitSlotLabels: [
    '10:00 AM',
    '11:30 AM',
    '01:30 PM',
    '04:30 PM',
    '06:00 PM',
    '07:30 PM',
    '09:00 PM',
  ] as string[],

  maxVisitors: 5,
  /** Implementation guard, not owner-supplied business information. */
  bookingWindowDays: 60,

  hoursVerified: false,
  hoursNoteEn:
    'Opening hours are carried over from the current website content and are pending owner confirmation. Please verify by phone or WhatsApp before travelling.',
  hoursNoteAr:
    'أوقات العمل منقولة من محتوى الموقع الحالي وبانتظار تأكيد المالك. يُرجى التحقق هاتفياً أو عبر واتساب قبل الحضور.',
} as const;

/** Local (not UTC) YYYY-MM-DD so timezone offsets never shift a booking date. */
export function toLocalISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function todayISODate(): string {
  return toLocalISODate(new Date());
}

export function addDaysISO(iso: string, days: number): string {
  const parsed = parseISODate(iso);
  if (!parsed) return todayISODate();
  parsed.setDate(parsed.getDate() + days);
  return toLocalISODate(parsed);
}

/** Parses YYYY-MM-DD into a local-noon Date (noon avoids DST edge cases). */
export function parseISODate(iso: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day, 12, 0, 0, 0);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return date;
}

export function getWeekdayIndex(iso: string): number | null {
  const date = parseISODate(iso);
  return date ? date.getDay() : null;
}

export function getStoreHoursForDate(iso: string): StoreHoursRange | null {
  const weekday = getWeekdayIndex(iso);
  if (weekday === null) return null;
  if (STORE_INFO.closedWeekdays.includes(weekday)) return null;
  return weekday === 5 ? STORE_INFO.hoursFriday : STORE_INFO.hoursSatThu;
}

export function formatMinutesAsTime(minutes: number, lang: 'en' | 'ar' = 'en'): string {
  const normalized = ((minutes % 1440) + 1440) % 1440;
  const hours24 = Math.floor(normalized / 60);
  const mins = normalized % 60;
  const suffixEn = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  const clock = `${hours12}:${String(mins).padStart(2, '0')}`;
  if (lang === 'ar') {
    return `${clock} ${hours24 >= 12 ? 'مساءً' : 'صباحاً'}`;
  }
  return `${clock} ${suffixEn}`;
}

/** "04:30 PM" -> 990. Returns null for malformed labels. */
export function parseTimeLabel(label: string): number | null {
  const match = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(label.trim());
  if (!match) return null;
  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const meridiem = match[3].toUpperCase();
  if (hours < 1 || hours > 12 || minutes > 59) return null;
  if (meridiem === 'PM' && hours !== 12) hours += 12;
  if (meridiem === 'AM' && hours === 12) hours = 0;
  return hours * 60 + minutes;
}

export function getStoreHoursLabel(iso: string, lang: 'en' | 'ar'): string | null {
  const hours = getStoreHoursForDate(iso);
  if (!hours) return null;
  return `${formatMinutesAsTime(hours.openMinutes, lang)} – ${formatMinutesAsTime(
    hours.closeMinutes,
    lang
  )}`;
}

/** Visit slots that fall inside the selected day's real opening hours. */
export function getVisitSlotsForDate(iso: string): string[] {
  const hours = getStoreHoursForDate(iso);
  if (!hours) return [];
  return STORE_INFO.visitSlotLabels.filter((label) => {
    const minutes = parseTimeLabel(label);
    if (minutes === null) return false;
    return minutes >= hours.openMinutes && minutes + 60 <= hours.closeMinutes;
  });
}

export function isSlotInPastToday(iso: string, slotLabel: string): boolean {
  if (iso !== todayISODate()) return false;
  const slotMinutes = parseTimeLabel(slotLabel);
  if (slotMinutes === null) return false;
  const now = new Date();
  return slotMinutes <= now.getHours() * 60 + now.getMinutes();
}

export type VisitDateIssue = 'invalid-date' | 'past-date' | 'beyond-window' | 'store-closed';

export function getVisitDateIssue(iso: string): VisitDateIssue | null {
  const parsed = parseISODate(iso);
  if (!parsed) return 'invalid-date';
  const today = todayISODate();
  if (iso < today) return 'past-date';
  if (iso > addDaysISO(today, STORE_INFO.bookingWindowDays)) return 'beyond-window';
  if (!getStoreHoursForDate(iso)) return 'store-closed';
  return null;
}

export type VisitSlotIssue =
  | VisitDateIssue
  | 'invalid-slot'
  | 'outside-hours'
  | 'slot-passed';

export function getVisitSlotIssue(iso: string, slotLabel: string): VisitSlotIssue | null {
  const dateIssue = getVisitDateIssue(iso);
  if (dateIssue) return dateIssue;
  if (!STORE_INFO.visitSlotLabels.includes(slotLabel)) return 'invalid-slot';
  if (!getVisitSlotsForDate(iso).includes(slotLabel)) return 'outside-hours';
  if (isSlotInPastToday(iso, slotLabel)) return 'slot-passed';
  return null;
}

/** First date (from today) that still has at least one bookable slot. */
export function getFirstBookableDate(): string {
  const today = todayISODate();
  for (let offset = 0; offset <= STORE_INFO.bookingWindowDays; offset += 1) {
    const iso = addDaysISO(today, offset);
    const openSlots = getVisitSlotsForDate(iso).filter((slot) => !isSlotInPastToday(iso, slot));
    if (openSlots.length > 0) return iso;
  }
  return today;
}

export const VISIT_ISSUE_MESSAGES: Record<
  VisitSlotIssue,
  { en: string; ar: string }
> = {
  'invalid-date': {
    en: 'Please choose a valid visit date.',
    ar: 'يرجى اختيار تاريخ زيارة صحيح.',
  },
  'past-date': {
    en: 'Visits cannot be booked for a past date.',
    ar: 'لا يمكن حجز زيارة بتاريخ سابق.',
  },
  'beyond-window': {
    en: `Visits can only be booked up to ${STORE_INFO.bookingWindowDays} days ahead.`,
    ar: `يمكن الحجز حتى ${STORE_INFO.bookingWindowDays} يوماً مقدماً فقط.`,
  },
  'store-closed': {
    en: 'The store is documented as closed on this day. Please choose another date.',
    ar: 'المتجر مغلق في هذا اليوم حسب البيانات المتاحة. يرجى اختيار تاريخ آخر.',
  },
  'invalid-slot': {
    en: 'Please choose one of the listed visit times.',
    ar: 'يرجى اختيار أحد الأوقات المتاحة للزيارة.',
  },
  'outside-hours': {
    en: 'That time is outside the store’s opening hours for the selected day.',
    ar: 'هذا الوقت خارج ساعات عمل المتجر في اليوم المحدد.',
  },
  'slot-passed': {
    en: 'That time has already passed today. Please choose a later slot.',
    ar: 'هذا الوقت مضى بالفعل اليوم. يرجى اختيار وقت لاحق.',
  },
};
