import React, { useState } from 'react';
import { Calendar, Clock, FileText, RefreshCw, Users, X, XCircle } from 'lucide-react';
import { AppointmentStatus, StoreAppointment } from '../../types';
import { STORE_VISIT_PURPOSES, TODAY_ISO } from '../../data/careDemoData';
import {
  addDaysISO,
  getFirstBookableDate,
  getVisitDateIssue,
  getVisitSlotsForDate,
  isSlotInPastToday,
  STORE_INFO,
  VISIT_ISSUE_MESSAGES,
} from '../../data/storeInfo';
import { formatDisplayDate } from '../../utils/datetime';
import { useEscapeKey } from '../../utils/useEscapeKey';
import { useStore } from '../../context/StoreContext';
import { useCare } from '../../context/CareContext';

interface BookingHistoryProps {
  appointments: StoreAppointment[];
}

export const getPurposeLabel = (purposeId: string, lang: 'en' | 'ar'): string => {
  const found = STORE_VISIT_PURPOSES.find((p) => p.id === purposeId);
  return found ? found[lang] : purposeId;
};

export const STATUS_STYLES: Record<AppointmentStatus, string> = {
  Pending: 'text-tertiary bg-tertiary-fixed/40 border-tertiary-fixed-dim/60',
  Confirmed: 'text-primary bg-primary-fixed/50 border-primary/25',
  Arrived: 'text-secondary bg-secondary-fixed/50 border-secondary/30',
  Completed: 'text-on-surface-variant bg-surface-container border-outline-variant/40',
  Cancelled: 'text-error bg-error-container/50 border-error/30',
};

export const STATUS_LABELS_AR: Record<AppointmentStatus, string> = {
  Pending: 'قيد التأكيد',
  Confirmed: 'مؤكد',
  Arrived: 'حضر المتجر',
  Completed: 'مكتمل',
  Cancelled: 'ملغي',
};

export const BookingHistory: React.FC<BookingHistoryProps> = ({ appointments }) => {
  const { lang } = useStore();
  const { updateAppointmentStatus, rescheduleAppointment, isSlotTaken } = useCare();
  const [filterTab, setFilterTab] = useState<'upcoming' | 'previous'>('upcoming');
  const [rescheduleTarget, setRescheduleTarget] = useState<StoreAppointment | null>(null);
  const [newDate, setNewDate] = useState(getFirstBookableDate());
  const [newSlot, setNewSlot] = useState('');
  const [rescheduleError, setRescheduleError] = useState<string | null>(null);
  const [detailTarget, setDetailTarget] = useState<StoreAppointment | null>(null);

  useEscapeKey(Boolean(rescheduleTarget), () => setRescheduleTarget(null));
  useEscapeKey(Boolean(detailTarget), () => setDetailTarget(null));

  const upcoming = appointments.filter(
    (a) => a.date >= TODAY_ISO && a.status !== 'Completed' && a.status !== 'Cancelled'
  );
  const previous = appointments.filter(
    (a) => a.date < TODAY_ISO || a.status === 'Completed' || a.status === 'Cancelled'
  );

  const list = filterTab === 'upcoming' ? upcoming : previous;

  const openReschedule = (apt: StoreAppointment) => {
    const preferredDate = !getVisitDateIssue(apt.date) ? apt.date : getFirstBookableDate();
    const slots = getVisitSlotsForDate(preferredDate);
    setRescheduleTarget(apt);
    setRescheduleError(null);
    setNewDate(preferredDate);
    setNewSlot(
      slots.includes(apt.timeSlot)
        ? apt.timeSlot
        : slots.find(
            (slot) => !isSlotTaken(preferredDate, slot, apt.id) && !isSlotInPastToday(preferredDate, slot)
          ) ?? ''
    );
  };

  const handleRescheduleDateChange = (nextDate: string) => {
    setNewDate(nextDate);
    setRescheduleError(null);
    const slots = getVisitSlotsForDate(nextDate);
    if (!slots.includes(newSlot)) {
      setNewSlot(
        slots.find(
          (slot) =>
            !isSlotTaken(nextDate, slot, rescheduleTarget?.id) && !isSlotInPastToday(nextDate, slot)
        ) ?? ''
      );
    }
  };

  const handleConfirmReschedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rescheduleTarget) return;
    if (!newSlot) {
      setRescheduleError(
        lang === 'ar' ? 'يرجى اختيار وقت متاح.' : 'Please choose an available time slot.'
      );
      return;
    }
    if (rescheduleAppointment(rescheduleTarget.id, newDate, newSlot)) {
      setRescheduleTarget(null);
      setRescheduleError(null);
    }
  };

  const handleCancelVisit = (apt: StoreAppointment) => {
    const confirmed = window.confirm(
      lang === 'ar'
        ? `هل ترغب في إلغاء طلب زيارة المتجر ${apt.reference}؟ سيتم تحرير الوقت المحجوز.`
        : `Cancel store visit request ${apt.reference}? This releases the reserved time slot.`
    );
    if (confirmed) updateAppointmentStatus(apt.id, 'Cancelled');
  };

  const rescheduleSlots = getVisitSlotsForDate(newDate);
  const rescheduleDateIssue = getVisitDateIssue(newDate);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex p-1 bg-surface-container rounded-full border border-outline-variant/25">
          <button
            type="button"
            onClick={() => setFilterTab('upcoming')}
            className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              filterTab === 'upcoming'
                ? 'bg-primary text-on-primary shadow-xs'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            {lang === 'ar' ? `الزيارات القادمة (${upcoming.length})` : `Upcoming Visits (${upcoming.length})`}
          </button>
          <button
            type="button"
            onClick={() => setFilterTab('previous')}
            className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
              filterTab === 'previous'
                ? 'bg-primary text-on-primary shadow-xs'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            {lang === 'ar' ? `الزيارات السابقة (${previous.length})` : `Previous & Closed (${previous.length})`}
          </button>
        </div>
      </div>

      {list.length === 0 ? (
        <div className="bg-surface-container-low rounded-3xl p-6 sm:p-8 text-center border border-outline-variant/25 space-y-2">
          <Calendar className="w-8 h-8 text-primary/40 mx-auto" />
          <p className="font-serif-display text-lg font-bold text-primary">
            {filterTab === 'upcoming'
              ? lang === 'ar'
                ? 'لا توجد زيارات قادمة مسجلة حالياً'
                : 'No upcoming store visits scheduled yet'
              : lang === 'ar'
              ? 'لا توجد زيارات سابقة'
              : 'No previous or cancelled visits'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {list.map((apt) => (
            <article
              key={apt.id}
              className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25 shadow-xs space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-on-surface-variant tabular-nums">
                    <span className="font-bold text-secondary">{apt.reference}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {apt.isDemo
                        ? lang === 'ar'
                          ? 'حجز تجريبي (Demo)'
                          : 'Frontend Demo Booking'
                        : lang === 'ar'
                        ? 'طلب زيارة'
                        : 'Store Visit'}
                    </span>
                  </div>
                  <h3 className="font-serif-display text-lg font-bold text-primary">
                    {getPurposeLabel(apt.purpose, lang)}
                  </h3>
                </div>

                <span
                  className={`text-[11px] font-bold px-3 py-1 rounded-full border shrink-0 ${
                    STATUS_STYLES[apt.status]
                  }`}
                >
                  {lang === 'ar' ? STATUS_LABELS_AR[apt.status] : apt.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs text-on-surface-variant tabular-nums">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-secondary shrink-0" />
                  <span>{formatDisplayDate(apt.date, lang)}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-secondary shrink-0" />
                  <span>{apt.timeSlot}</span>
                </div>
                <div className="flex items-center gap-1.5 col-span-2">
                  <Users className="w-3.5 h-3.5 text-secondary shrink-0" />
                  <span>
                    {apt.customerName} · {apt.visitors}{' '}
                    {lang === 'ar' ? 'زائر' : apt.visitors === 1 ? 'Visitor' : 'Visitors'}
                  </span>
                </div>
              </div>

              {apt.notes && (
                <p className="text-xs text-on-surface-variant bg-surface-container-low rounded-xl p-3 line-clamp-2">
                  {apt.notes}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-outline-variant/20">
                <button
                  type="button"
                  onClick={() => setDetailTarget(apt)}
                  className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'التفاصيل' : 'Details'}</span>
                </button>

                {apt.status !== 'Completed' && apt.status !== 'Cancelled' && (
                  <>
                    <button
                      type="button"
                      onClick={() => openReschedule(apt)}
                      className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>{lang === 'ar' ? 'إعادة جدولة' : 'Reschedule'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCancelVisit(apt)}
                      className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-error-container/40 hover:bg-error-container/70 text-error text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>{lang === 'ar' ? 'إلغاء' : 'Cancel'}</span>
                    </button>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Booking Details Modal */}
      {detailTarget && (
        <div
          className="fixed inset-0 z-[70] bg-on-surface/55 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setDetailTarget(null)}
        >
          <div
            className="bg-surface-container-lowest rounded-[28px] max-w-md w-full p-6 space-y-4 border border-outline-variant/30 shadow-xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setDetailTarget(null)}
              aria-label="Close"
              className="absolute top-4 end-4 w-10 h-10 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface-variant cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <p className="text-xs font-bold uppercase tracking-wider text-secondary">
              {detailTarget.reference} · {lang === 'ar' ? 'تفاصيل زيارة المتجر' : 'Store Visit Details'}
            </p>
            <h3 className="font-serif-display text-2xl font-bold text-primary">
              {getPurposeLabel(detailTarget.purpose, lang)}
            </h3>
            <div className="bg-surface-container-low rounded-2xl p-4 space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">{lang === 'ar' ? 'الحالة' : 'Status'}</span>
                <span className="font-bold text-primary">
                  {lang === 'ar' ? STATUS_LABELS_AR[detailTarget.status] : detailTarget.status}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">{lang === 'ar' ? 'الاسم' : 'Name'}</span>
                <span className="font-bold text-primary">{detailTarget.customerName}</span>
              </div>
              <div className="flex justify-between gap-3">
                <span className="text-on-surface-variant">{lang === 'ar' ? 'التاريخ والوقت' : 'Date & Time'}</span>
                <span className="font-bold text-primary text-end tabular-nums">
                  {formatDisplayDate(detailTarget.date, lang)} · {detailTarget.timeSlot}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">{lang === 'ar' ? 'الجوال' : 'Phone'}</span>
                <span className="font-bold text-primary tabular-nums">{detailTarget.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">{lang === 'ar' ? 'عدد الزوار' : 'Visitors'}</span>
                <span className="font-bold text-primary tabular-nums">{detailTarget.visitors}</span>
              </div>
            </div>
            {detailTarget.notes && (
              <p className="text-xs text-on-surface-variant">{detailTarget.notes}</p>
            )}
          </div>
        </div>
      )}

      {/* Reschedule Modal */}
      {rescheduleTarget && (
        <div
          className="fixed inset-0 z-[70] bg-on-surface/55 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setRescheduleTarget(null)}
        >
          <form
            onSubmit={handleConfirmReschedule}
            className="bg-surface-container-lowest rounded-[28px] max-w-md w-full p-6 space-y-4 border border-outline-variant/30 shadow-xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setRescheduleTarget(null)}
              aria-label="Close"
              className="absolute top-4 end-4 w-10 h-10 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface-variant cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="font-serif-display text-2xl font-bold text-primary">
              {lang === 'ar' ? 'طلب تعديل موعد الزيارة' : 'Reschedule Store Visit'}
            </h3>
            <div className="space-y-2">
              <label htmlFor="resched-date" className="text-xs font-bold text-primary block">
                {lang === 'ar' ? 'التاريخ الجديد' : 'New Date'}
              </label>
              <input
                id="resched-date"
                type="date"
                min={TODAY_ISO}
                max={addDaysISO(TODAY_ISO, STORE_INFO.bookingWindowDays)}
                value={newDate}
                onChange={(e) => handleRescheduleDateChange(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm"
              />
            </div>
            <div className="space-y-2">
              <span className="text-xs font-bold text-primary block">
                {lang === 'ar' ? 'الوقت المتاح' : 'Available Time Slot'}
              </span>
              {rescheduleSlots.length === 0 ? (
                <p className="text-xs text-tertiary bg-tertiary-fixed/30 rounded-xl px-3 py-2.5 leading-relaxed">
                  {rescheduleDateIssue === 'store-closed'
                    ? lang === 'ar'
                      ? 'المتجر مغلق في هذا اليوم. يرجى اختيار تاريخ آخر.'
                      : 'The store is closed on this day. Please choose another date.'
                    : lang === 'ar'
                    ? 'لا توجد أوقات ضمن ساعات العمل في هذا اليوم.'
                    : 'No visit times fall inside opening hours for this day.'}
                </p>
              ) : (
                <div className="grid grid-cols-3 gap-2">
                  {rescheduleSlots.map((slot) => {
                    const taken = isSlotTaken(newDate, slot, rescheduleTarget.id);
                    const passed = isSlotInPastToday(newDate, slot);
                    const disabled = taken || passed;
                    const active = newSlot === slot && !disabled;
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={disabled}
                        aria-pressed={active}
                        onClick={() => {
                          setNewSlot(slot);
                          setRescheduleError(null);
                        }}
                        className={`min-h-[40px] px-2 py-2 rounded-xl text-xs font-bold border tabular-nums transition-colors ${
                          disabled
                            ? 'bg-surface-container text-on-surface-variant/40 border-outline-variant/20 cursor-not-allowed line-through'
                            : active
                            ? 'bg-primary text-on-primary border-primary cursor-pointer'
                            : 'bg-surface-container-low text-primary border-outline-variant/40 hover:border-primary cursor-pointer'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              )}
              {rescheduleDateIssue && rescheduleDateIssue !== 'store-closed' && (
                <p className="text-xs text-error">{VISIT_ISSUE_MESSAGES[rescheduleDateIssue][lang]}</p>
              )}
              {rescheduleError && (
                <p role="alert" className="text-xs font-semibold text-error">
                  {rescheduleError}
                </p>
              )}
            </div>
            <button
              type="submit"
              disabled={!newSlot || Boolean(rescheduleDateIssue)}
              className="w-full bg-secondary hover:bg-secondary-container text-on-secondary font-bold py-3 rounded-full text-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {lang === 'ar' ? 'تأكيد طلب التعديل' : 'Confirm Reschedule Request'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
