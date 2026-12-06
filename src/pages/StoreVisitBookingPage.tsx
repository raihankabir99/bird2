import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Info,
  MapPin,
  Stethoscope,
  Users,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useStore } from '../context/StoreContext';
import { useCare } from '../context/CareContext';
import { STORE_VISIT_PURPOSES } from '../data/careDemoData';
import {
  addDaysISO,
  getStoreHoursForDate,
  getStoreHoursLabel,
  getVisitDateIssue,
  getVisitSlotIssue,
  getVisitSlotsForDate,
  isSlotInPastToday,
  STORE_INFO,
  todayISODate,
  VISIT_ISSUE_MESSAGES,
} from '../data/storeInfo';
import { buildWhatsAppUrl } from '../data/catalog';
import { formatDisplayDate } from '../utils/datetime';
import { StoreAppointment, VisitPurpose } from '../types';
import { BookingHistory, getPurposeLabel } from '../components/care/BookingHistory';
import { BrandLogo } from '../components/BrandLogo';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** First date whose open slots are neither reserved nor already past. */
function findFirstBookableDate(
  isTaken: (date: string, slot: string) => boolean
): { date: string; slots: string[] } {
  const start = todayISODate();
  for (let offset = 0; offset <= STORE_INFO.bookingWindowDays; offset += 1) {
    const iso = addDaysISO(start, offset);
    const freeSlots = getVisitSlotsForDate(iso).filter(
      (slot) => !isTaken(iso, slot) && !isSlotInPastToday(iso, slot)
    );
    if (freeSlots.length > 0) return { date: iso, slots: freeSlots };
  }
  return { date: start, slots: [] };
}

export const StoreVisitBookingPage: React.FC = () => {
  const { lang, navigate } = useStore();
  const { appointments, isSlotTaken, bookAppointment, customerProfile } = useCare();

  const [bookingSeed] = useState(() => findFirstBookableDate(isSlotTaken));

  const [step, setStep] = useState<'form' | 'review' | 'confirmed'>('form');
  const [purpose, setPurpose] = useState<VisitPurpose>('browse-birds');
  const [date, setDate] = useState<string>(bookingSeed.date);
  const [timeSlot, setTimeSlot] = useState<string>(bookingSeed.slots[0] ?? '');
  const [customerName, setCustomerName] = useState(customerProfile.name);
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [visitors, setVisitors] = useState(1);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [createdAppointment, setCreatedAppointment] = useState<StoreAppointment | null>(null);

  const reviewHeadingRef = useRef<HTMLHeadingElement>(null);

  // Move focus to the review heading so keyboard and screen-reader users land on step 2.
  useEffect(() => {
    if (step === 'review') reviewHeadingRef.current?.focus();
  }, [step]);

  const daySlots = getVisitSlotsForDate(date);
  const storeHours = getStoreHoursForDate(date);
  const today = todayISODate();

  const handleReviewStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (customerName.trim().length < 2) {
      setErrorMsg(
        lang === 'ar'
          ? 'يرجى إدخال اسم الزائر الكامل.'
          : 'Please enter the visitor’s full name.'
      );
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      setErrorMsg(
        lang === 'ar'
          ? 'يرجى إدخال رقم جوال صحيح (7 إلى 15 رقماً).'
          : 'Please enter a valid mobile number (7 to 15 digits).'
      );
      return;
    }
    if (email.trim() && !EMAIL_PATTERN.test(email.trim())) {
      setErrorMsg(
        lang === 'ar' ? 'صيغة البريد الإلكتروني غير صحيحة.' : 'Please enter a valid email address.'
      );
      return;
    }
    if (visitors < 1 || visitors > STORE_INFO.maxVisitors) {
      setErrorMsg(
        lang === 'ar'
          ? `عدد الزوار يجب أن يكون بين 1 و ${STORE_INFO.maxVisitors}.`
          : `Visitors must be between 1 and ${STORE_INFO.maxVisitors}.`
      );
      return;
    }
    const slotIssue = getVisitSlotIssue(date, timeSlot);
    if (slotIssue) {
      setErrorMsg(VISIT_ISSUE_MESSAGES[slotIssue][lang]);
      return;
    }
    if (isSlotTaken(date, timeSlot)) {
      setErrorMsg(
        lang === 'ar'
          ? 'الوقت المختار محجوز حالياً، يرجى اختيار موعد آخر.'
          : 'The selected time slot is already reserved. Please select an open slot.'
      );
      return;
    }
    setErrorMsg(null);
    setStep('review');
  };

  const handleConfirmBooking = () => {
    const res = bookAppointment({
      purpose,
      date,
      timeSlot,
      customerName: customerName.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      visitors,
      notes: notes.trim() || undefined,
    });
    if (!res.ok || !res.appointment) {
      setErrorMsg(res.error || 'Unable to book slot.');
      setStep('form');
      return;
    }
    setCreatedAppointment(res.appointment);
    setStep('confirmed');
  };

  const resetForAnother = () => {
    const next = findFirstBookableDate(isSlotTaken);
    setDate(next.date);
    setTimeSlot(next.slots[0] ?? '');
    setNotes('');
    setStep('form');
    setCreatedAppointment(null);
  };

  const handleDateChange = (nextDate: string) => {
    setDate(nextDate);
    setErrorMsg(null);
    const slots = getVisitSlotsForDate(nextDate);
    if (!slots.includes(timeSlot)) {
      setTimeSlot(
        slots.find((slot) => !isSlotTaken(nextDate, slot) && !isSlotInPastToday(nextDate, slot)) ?? ''
      );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-14 space-y-10">
      {/* Header Banner */}
      <div className="bg-surface-container-low rounded-3xl sm:rounded-[32px] p-6 sm:p-10 border border-outline-variant/25 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 space-y-3">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <BrandLogo size="sm" lang={lang} decorative />
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              <CalendarCheck className="w-4 h-4" />
              <span>
                {lang === 'ar'
                  ? 'حجز زيارة متجر كوزي نيست · الهفوف'
                  : 'Physical Store Visit Reservation · Al Hofuf'}
              </span>
            </span>
          </div>
          <h1 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl lg:text-5xl font-bold text-primary leading-tight">
            {lang === 'ar'
              ? 'احجز موعداً لزيارة متجرنا'
              : 'Book a Visit to CozyNest Store'}
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-2xl">
            {lang === 'ar'
              ? 'هذا الحجز مخصص لزيارة معرضنا في طريق الملك عبدالله بالهفوف لاستكشاف الطيور، أسماك الزينة، السلاحف أو التحدث مع فريقنا (مجاناً بدون رسوم).'
              : 'Reserve a comfortable window to visit our physical Al Hofuf boutique—browse birds, aquarium fish, or tortoises, inspect gear, or speak with our team. No appointment fee applies.'}
          </p>
        </div>

        <div className="lg:col-span-4 bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25 space-y-3">
          <div className="flex items-start gap-2.5 text-xs text-primary">
            <Info className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              {lang === 'ar'
                ? 'ملاحظة: هذا الحجز لزيارة المتجر فقط وليس لحجز عيادة بيطرية.'
                : 'Clarification: This schedules an in-store visit at CozyNest, not a veterinary clinic appointment.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('vet-clinics')}
            className="w-full min-h-[44px] bg-surface-container hover:bg-surface-container-high text-primary font-bold px-4 py-2 rounded-xl text-xs inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Stethoscope className="w-4 h-4 text-secondary" />
            <span>{lang === 'ar' ? 'تبحث عن عيادة بيطرية قريبة؟' : 'Need Nearby Veterinary Clinics?'}</span>
          </button>
        </div>
      </div>

      {/* Main Booking Flow + Store Location Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 bg-surface-container-lowest rounded-3xl sm:rounded-[32px] p-6 sm:p-10 border border-outline-variant/25 shadow-xs">
          {step === 'confirmed' && createdAppointment ? (
            <div className="py-6 text-center space-y-6" role="status" aria-live="polite">
              <div className="w-16 h-16 rounded-full bg-primary/10 text-primary mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-9 h-9 text-secondary" />
              </div>
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
                  {lang === 'ar'
                    ? 'طلب حجز تجريبي — بانتظار تأكيد المتجر'
                    : 'Demo Request Recorded · Pending Staff Confirmation'}
                </p>
                <h2 className="font-serif-display text-3xl font-bold text-primary">
                  {lang === 'ar'
                    ? `ننتظر زيارتك يا ${createdAppointment.customerName}`
                    : `Visit Request Ready, ${createdAppointment.customerName}`}
                </h2>
                <p className="text-xs sm:text-sm text-on-surface-variant max-w-lg mx-auto">
                  {lang === 'ar'
                    ? 'تم حفظ الموعد في العرض التجريبي بالمتصفح وحجز الفترة لمنع التعارض. يمكنك أيضاً تأكيده فوراً عبر واتساب مع فريقنا.'
                    : 'Saved in this browser’s demo booking list with Pending status and slot lock. Send via WhatsApp below if you want to confirm directly with Al Hofuf staff.'}
                </p>
              </div>

              <div className="bg-surface-container-low rounded-2xl p-5 text-start space-y-2.5 text-sm border border-outline-variant/20 max-w-lg mx-auto">
                <div className="flex justify-between gap-4">
                  <span className="text-on-surface-variant">{lang === 'ar' ? 'مرجع الحجز' : 'Booking Reference'}</span>
                  <span className="font-bold text-secondary tabular-nums">{createdAppointment.reference}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-on-surface-variant">{lang === 'ar' ? 'الاسم' : 'Customer Name'}</span>
                  <span className="font-bold text-primary">{createdAppointment.customerName}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-on-surface-variant">{lang === 'ar' ? 'التاريخ' : 'Visit Date'}</span>
                  <span className="font-bold text-primary tabular-nums">
                    {formatDisplayDate(createdAppointment.date, lang)}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-on-surface-variant">{lang === 'ar' ? 'الوقت' : 'Visit Time'}</span>
                  <span className="font-bold text-primary tabular-nums">{createdAppointment.timeSlot}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-on-surface-variant">{lang === 'ar' ? 'الحالة' : 'Status'}</span>
                  <span className="font-bold text-primary">
                    {lang === 'ar' ? 'قيد التأكيد' : 'Pending staff confirmation'}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-on-surface-variant">{lang === 'ar' ? 'غرض الزيارة' : 'Visit Purpose'}</span>
                  <span className="font-bold text-primary">{getPurposeLabel(createdAppointment.purpose, lang)}</span>
                </div>
                <div className="flex justify-between gap-4 pt-2 border-t border-outline-variant/20">
                  <span className="text-on-surface-variant">{lang === 'ar' ? 'موقع المتجر' : 'Store Location'}</span>
                  <span className="font-semibold text-primary text-end text-xs">
                    {lang === 'ar' ? 'طريق الملك عبدالله، الهفوف، الأحساء' : 'King Abdullah Rd, Al Hofuf'}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-on-surface-variant">{lang === 'ar' ? 'التواصل' : 'Customer Contact'}</span>
                  <span className="font-semibold text-primary tabular-nums">{createdAppointment.phone}</span>
                </div>
              </div>

              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `Hello CozyNest Al Hofuf! Store Visit Request ${createdAppointment.reference}\nPurpose: ${getPurposeLabel(
                      createdAppointment.purpose,
                      'en'
                    )}\nDate: ${createdAppointment.date} at ${createdAppointment.timeSlot}\nName: ${createdAppointment.customerName} (${createdAppointment.visitors} visitors)\nPhone: ${createdAppointment.phone}${
                      createdAppointment.notes ? `\nNotes: ${createdAppointment.notes}` : ''
                    }`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-secondary hover:bg-secondary-container text-on-secondary font-bold px-6 py-3 rounded-full text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'تأكيد عبر واتساب' : 'Send Request via WhatsApp'}</span>
                </a>
                <button
                  type="button"
                  onClick={resetForAnother}
                  className="bg-primary text-on-primary font-bold px-6 py-3 rounded-full text-xs sm:text-sm cursor-pointer"
                >
                  {lang === 'ar' ? 'حجز موعد آخر' : 'Book Another Visit'}
                </button>
              </div>
            </div>
          ) : step === 'review' ? (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-secondary">
                  {lang === 'ar' ? 'الخطوة 2 من 2 · مراجعة الحجز' : 'Step 2 of 2 · Review Store Visit'}
                </p>
                <h2
                  ref={reviewHeadingRef}
                  tabIndex={-1}
                  className="font-serif-display text-2xl sm:text-3xl font-bold text-primary mt-1 focus:outline-none"
                >
                  {lang === 'ar' ? 'مراجعة تفاصيل زيارتك' : 'Confirm Your Visit Summary'}
                </h2>
              </div>

              <div className="bg-surface-container-low rounded-2xl p-5 space-y-3 text-sm border border-outline-variant/25">
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">{lang === 'ar' ? 'الغرض من الزيارة' : 'Visit Purpose'}</span>
                  <span className="font-bold text-primary">{getPurposeLabel(purpose, lang)}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-on-surface-variant">{lang === 'ar' ? 'التاريخ والوقت' : 'Date & Time'}</span>
                  <span className="font-bold text-primary text-end tabular-nums">
                    {formatDisplayDate(date, lang)} · {timeSlot}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">{lang === 'ar' ? 'الاسم والجوال' : 'Visitor'}</span>
                  <span className="font-bold text-primary">
                    {customerName} · {phone}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">{lang === 'ar' ? 'عدد الزوار' : 'Visitors'}</span>
                  <span className="font-bold text-primary tabular-nums">{visitors}</span>
                </div>
                {notes && (
                  <div className="pt-2 border-t border-outline-variant/20 text-xs text-on-surface-variant">
                    {notes}
                  </div>
                )}
              </div>

              <div className="bg-tertiary-fixed/30 rounded-2xl p-4 text-xs text-tertiary leading-relaxed">
                {lang === 'ar'
                  ? 'ملاحظة: الحجز في هذا النموذج يُسجل كطلب تجريبي بحالة "قيد التأكيد" بدون أي رسوم.'
                  : 'Demo Notice: Confirming submits a frontend demo visit request marked "Pending" (no fee, no automatic live server reservation).'}
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setStep('form')}
                  className="bg-surface-container hover:bg-surface-container-high text-primary font-bold px-6 py-3.5 rounded-full text-sm cursor-pointer"
                >
                  {lang === 'ar' ? 'تعديل البيانات' : 'Edit Details'}
                </button>
                <button
                  type="button"
                  onClick={handleConfirmBooking}
                  className="flex-1 bg-secondary hover:bg-secondary-container text-on-secondary font-bold px-6 py-3.5 rounded-full text-sm cursor-pointer"
                >
                  {lang === 'ar' ? 'تأكيد طلب زيارة المتجر' : 'Confirm Appointment Request'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleReviewStep} className="space-y-7">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-secondary">
                  {lang === 'ar' ? 'الخطوة 1 من 2 · بيانات الزيارة' : 'Step 1 of 2 · Schedule Visit'}
                </p>
                <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-primary mt-1">
                  {lang === 'ar' ? 'اختر غرض الزيارة والموعد المناسب' : 'Select Visit Purpose & Time'}
                </h2>
              </div>

              {errorMsg && (
                <p
                  id="visit-form-error"
                  role="alert"
                  className="text-xs font-semibold text-error bg-error/10 border border-error/25 rounded-2xl px-4 py-3"
                >
                  {errorMsg}
                </p>
              )}

              {/* 1. Purpose */}
              <div className="space-y-2.5">
                <span className="block text-xs font-bold text-primary">
                  {lang === 'ar' ? '1. الغرض من زيارة المتجر' : '1. Visit Purpose'}
                </span>
                <div className="flex flex-wrap gap-2">
                  {STORE_VISIT_PURPOSES.map((p) => {
                    const active = purpose === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPurpose(p.id)}
                        aria-pressed={active}
                        className={`min-h-[42px] px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                          active
                            ? 'bg-primary text-on-primary shadow-xs'
                            : 'bg-surface-container-low border border-outline-variant/35 text-primary hover:border-primary'
                        }`}
                      >
                        {p[lang]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2 & 3. Date & Time Slots */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
                <div className="sm:col-span-5 space-y-2">
                  <label htmlFor="visit-date" className="block text-xs font-bold text-primary">
                    {lang === 'ar' ? '2. تاريخ الزيارة' : '2. Visit Date'}
                  </label>
                  <input
                    id="visit-date"
                    type="date"
                    min={today}
                    max={addDaysISO(today, STORE_INFO.bookingWindowDays)}
                    value={date}
                    onChange={(e) => handleDateChange(e.target.value)}
                    aria-describedby="visit-date-help"
                    className="w-full px-4 py-3 rounded-2xl bg-surface-container-low border border-outline-variant/35 text-sm tabular-nums"
                  />
                  <p id="visit-date-help" className="text-[11px] text-on-surface-variant leading-relaxed">
                    {storeHours
                      ? lang === 'ar'
                        ? `ساعات العمل في هذا اليوم: ${getStoreHoursLabel(date, 'ar')}`
                        : `Opening hours that day: ${getStoreHoursLabel(date, 'en')}`
                      : lang === 'ar'
                      ? 'المتجر مغلق في هذا اليوم حسب البيانات المتاحة.'
                      : 'The store is documented as closed on this day.'}
                    {' '}
                    {!STORE_INFO.hoursVerified && (
                      <span className="text-tertiary font-semibold">
                        {lang === 'ar' ? '(بانتظار تأكيد المالك)' : '(hours pending owner confirmation)'}
                      </span>
                    )}
                  </p>
                </div>

                <div className="sm:col-span-7 space-y-2">
                  <span className="block text-xs font-bold text-primary">
                    {lang === 'ar' ? '3. اختر الوقت المتاح' : '3. Available Time Slots'}
                  </span>
                  {daySlots.length === 0 ? (
                    <p className="text-xs text-tertiary bg-tertiary-fixed/30 border border-tertiary-fixed-dim/50 rounded-xl px-3.5 py-3 leading-relaxed">
                      {getVisitDateIssue(date) === 'store-closed'
                        ? lang === 'ar'
                          ? 'المتجر مغلق في هذا اليوم. يرجى اختيار تاريخ آخر.'
                          : 'The store is closed on this day. Please choose another date.'
                        : lang === 'ar'
                        ? 'لا توجد أوقات زيارة ضمن ساعات العمل في هذا اليوم. يرجى اختيار تاريخ آخر.'
                        : 'No visit times fall inside opening hours for this day. Please choose another date.'}
                    </p>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {daySlots.map((slot) => {
                        const taken = isSlotTaken(date, slot);
                        const passed = isSlotInPastToday(date, slot);
                        const disabled = taken || passed;
                        const active = timeSlot === slot && !disabled;
                        return (
                          <button
                            key={slot}
                            type="button"
                            disabled={disabled}
                            aria-pressed={active}
                            onClick={() => {
                              setTimeSlot(slot);
                              if (errorMsg) setErrorMsg(null);
                            }}
                            className={`min-h-[44px] px-2.5 py-2 rounded-xl text-xs font-bold border tabular-nums transition-colors ${
                              disabled
                                ? 'bg-surface-container text-on-surface-variant/45 border-outline-variant/20 cursor-not-allowed line-through'
                                : active
                                ? 'bg-primary text-on-primary border-primary cursor-pointer'
                                : 'bg-surface-container-low text-primary border-outline-variant/35 hover:border-primary cursor-pointer'
                            }`}
                          >
                            {slot}
                            {taken && (
                              <span className="sr-only">
                                {lang === 'ar' ? ' (محجوز)' : ' (already reserved)'}
                              </span>
                            )}
                            {passed && !taken && (
                              <span className="sr-only">
                                {lang === 'ar' ? ' (انتهى)' : ' (time passed)'}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* 4. Visitor Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="visit-name" className="block text-xs font-bold text-primary">
                    {lang === 'ar' ? 'اسم الزائر' : 'Customer Name'} *
                  </label>
                  <input
                    id="visit-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={lang === 'ar' ? 'الاسم الكامل' : 'Full name'}
                    aria-invalid={Boolean(errorMsg && customerName.trim().length < 2)}
                    aria-describedby={errorMsg ? 'visit-form-error' : undefined}
                    className="w-full px-4 py-3 rounded-2xl bg-surface-container-low border border-outline-variant/35 text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="visit-phone" className="block text-xs font-bold text-primary">
                    {lang === 'ar' ? 'رقم الجوال' : 'Mobile Number'} *
                  </label>
                  <input
                    id="visit-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+966 5X XXX XXXX"
                    aria-invalid={Boolean(errorMsg && phone.replace(/\D/g, '').length < 7)}
                    aria-describedby={errorMsg ? 'visit-form-error' : undefined}
                    className="w-full px-4 py-3 rounded-2xl bg-surface-container-low border border-outline-variant/35 text-sm tabular-nums"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="visit-email" className="block text-xs font-bold text-primary">
                    {lang === 'ar' ? 'البريد الإلكتروني (اختياري)' : 'Email (Optional)'}
                  </label>
                  <input
                    id="visit-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-4 py-3 rounded-2xl bg-surface-container-low border border-outline-variant/35 text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="visit-count" className="block text-xs font-bold text-primary">
                    {lang === 'ar' ? 'عدد الزوار' : 'Number of Visitors'}
                  </label>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-secondary shrink-0" />
                    <select
                      id="visit-count"
                      value={visitors}
                      onChange={(e) => setVisitors(Number(e.target.value))}
                      className="w-full min-h-[44px] px-4 py-2.5 rounded-2xl bg-surface-container-low border border-outline-variant/35 text-sm tabular-nums"
                    >
                      {Array.from({ length: STORE_INFO.maxVisitors }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n}>
                          {lang === 'ar'
                            ? n === 1
                              ? 'زائر واحد'
                              : n === 2
                                ? 'زائران'
                                : `${n} زوار`
                            : `${n} ${n === 1 ? 'Visitor' : 'Visitors'}`}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="visit-notes" className="block text-xs font-bold text-primary">
                  {lang === 'ar' ? 'ملاحظات الزيارة (اختياري)' : 'Visit Notes (Optional)'}
                </label>
                <textarea
                  id="visit-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    lang === 'ar'
                      ? 'مثلاً: أرغب بالاستفسار عن قفص مناسب للببغاء أو حوض 60 لتر...'
                      : 'e.g. Would like to compare aviary spacing or discuss planted tank equipment...'
                  }
                  className="w-full p-4 rounded-2xl bg-surface-container-low border border-outline-variant/35 text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-container text-on-primary font-bold py-4 rounded-full text-sm sm:text-base transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{lang === 'ar' ? 'مراجعة ملخص الموعد' : 'Review Appointment'}</span>
                <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
              </button>
            </form>
          )}
        </div>

        {/* Right: Store Info Card */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="bg-surface-container-low rounded-[28px] p-6 border border-outline-variant/25 space-y-5">
            <h2 className="font-serif-display text-xl font-bold text-primary">
              {lang === 'ar' ? 'موقع وساعات المتجر' : 'CozyNest Store Info'}
            </h2>
            <div className="space-y-3 text-xs sm:text-sm text-on-surface-variant">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <span>{lang === 'ar' ? STORE_INFO.addressAr : STORE_INFO.addressEn}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p>{lang === 'ar' ? STORE_INFO.hoursSatThuAr : STORE_INFO.hoursSatThuEn}</p>
                  <p>{lang === 'ar' ? STORE_INFO.hoursFriAr : STORE_INFO.hoursFriEn}</p>
                  {!STORE_INFO.hoursVerified && (
                    <p className="text-[11px] leading-relaxed text-tertiary bg-tertiary-fixed/25 rounded-lg px-2.5 py-2">
                      {lang === 'ar' ? STORE_INFO.hoursNoteAr : STORE_INFO.hoursNoteEn}
                    </p>
                  )}
                </div>
              </div>
            </div>
            <a
              href={STORE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] bg-surface-container-lowest hover:bg-surface border border-outline-variant/40 text-primary font-bold px-4 py-2.5 rounded-full text-xs inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MapPin className="w-4 h-4 text-secondary" />
              <span>{lang === 'ar' ? 'الاتجاهات في خرائط جوجل' : 'Google Maps Directions'}</span>
            </a>
          </div>
        </aside>
      </div>

      {/* Customer Appointment History & Reschedule/Cancel */}
      <section className="space-y-5 pt-4 border-t border-outline-variant/25">
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">
            {lang === 'ar' ? 'متابعة مواعيدك' : 'Manage Your Visits'}
          </span>
          <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-primary">
            {lang === 'ar' ? 'سجل مواعيد زيارة المتجر' : 'Your Store Visit Appointments'}
          </h2>
        </div>
        <BookingHistory appointments={appointments} />
      </section>
    </div>
  );
};
