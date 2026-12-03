import React, { useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Info,
  MapPin,
  MessageCircle,
  Stethoscope,
  Users,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useCare } from '../context/CareContext';
import {
  STORE_INFO,
  STORE_VISIT_PURPOSES,
  STORE_VISIT_SLOTS,
  TODAY_ISO,
} from '../data/careDemoData';
import { buildWhatsAppUrl } from '../data/catalog';
import { StoreAppointment, VisitPurpose } from '../types';
import { BookingHistory, getPurposeLabel } from '../components/care/BookingHistory';

export const StoreVisitBookingPage: React.FC = () => {
  const { lang, navigate } = useStore();
  const { appointments, isSlotTaken, bookAppointment, customerProfile } = useCare();

  const [step, setStep] = useState<'form' | 'review' | 'confirmed'>('form');
  const [purpose, setPurpose] = useState<VisitPurpose>('browse-birds');
  const [date, setDate] = useState<string>(TODAY_ISO);
  const [timeSlot, setTimeSlot] = useState<string>(() => {
    return STORE_VISIT_SLOTS.find((s) => !isSlotTaken(TODAY_ISO, s)) || STORE_VISIT_SLOTS[0];
  });
  const [customerName, setCustomerName] = useState(customerProfile.name);
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [visitors, setVisitors] = useState(1);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [createdAppointment, setCreatedAppointment] = useState<StoreAppointment | null>(null);

  const handleReviewStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !date || !timeSlot) {
      setErrorMsg(
        lang === 'ar'
          ? 'يرجى اختيار التاريخ والوقت وإدخال الاسم ورقم الجوال.'
          : 'Please pick a date and open time slot, and enter your name and mobile number.'
      );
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
    setNotes('');
    setStep('form');
    setCreatedAppointment(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
      {/* Header Banner */}
      <div className="bg-surface-container-low rounded-[32px] p-6 sm:p-10 border border-outline-variant/25 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 space-y-3">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            <CalendarCheck className="w-4 h-4" />
            <span>
              {lang === 'ar'
                ? 'حجز زيارة متجر كوزي نيست · الهفوف'
                : 'Physical Store Visit Reservation · Al Hofuf'}
            </span>
          </span>
          <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary leading-tight">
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
        <div className="lg:col-span-8 bg-surface-container-lowest rounded-[32px] p-6 sm:p-10 border border-outline-variant/25 shadow-xs">
          {step === 'confirmed' && createdAppointment ? (
            <div className="py-6 text-center space-y-6">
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
                  <span className="font-bold text-primary tabular-nums">{createdAppointment.date}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-on-surface-variant">{lang === 'ar' ? 'الوقت' : 'Visit Time'}</span>
                  <span className="font-bold text-primary tabular-nums">{createdAppointment.timeSlot}</span>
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
                  <MessageCircle className="w-4 h-4" />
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
                <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-primary mt-1">
                  {lang === 'ar' ? 'مراجعة تفاصيل زيارتك' : 'Confirm Your Visit Summary'}
                </h2>
              </div>

              <div className="bg-surface-container-low rounded-2xl p-5 space-y-3 text-sm border border-outline-variant/25">
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">{lang === 'ar' ? 'الغرض من الزيارة' : 'Visit Purpose'}</span>
                  <span className="font-bold text-primary">{getPurposeLabel(purpose, lang)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">{lang === 'ar' ? 'التاريخ والوقت' : 'Date & Time'}</span>
                  <span className="font-bold text-primary tabular-nums">
                    {date} · {timeSlot}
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
                <p role="alert" className="text-xs font-semibold text-error bg-error/10 border border-error/25 rounded-2xl px-4 py-3">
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
                    min={TODAY_ISO}
                    value={date}
                    onChange={(e) => {
                      const nextDate = e.target.value;
                      setDate(nextDate);
                      if (isSlotTaken(nextDate, timeSlot)) {
                        const firstFree = STORE_VISIT_SLOTS.find((s) => !isSlotTaken(nextDate, s));
                        if (firstFree) setTimeSlot(firstFree);
                      }
                    }}
                    className="w-full px-4 py-3 rounded-2xl bg-surface-container-low border border-outline-variant/35 text-sm tabular-nums"
                  />
                </div>

                <div className="sm:col-span-7 space-y-2">
                  <span className="block text-xs font-bold text-primary">
                    {lang === 'ar' ? '3. اختر الوقت المتاح' : '3. Available Time Slots'}
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {STORE_VISIT_SLOTS.map((slot) => {
                      const taken = isSlotTaken(date, slot);
                      const active = timeSlot === slot && !taken;
                      return (
                        <button
                          key={slot}
                          type="button"
                          disabled={taken}
                          onClick={() => {
                            setTimeSlot(slot);
                            if (errorMsg) setErrorMsg(null);
                          }}
                          className={`min-h-[44px] px-2.5 py-2 rounded-xl text-xs font-bold border tabular-nums transition-colors ${
                            taken
                              ? 'bg-surface-container text-on-surface-variant/45 border-outline-variant/20 cursor-not-allowed line-through'
                              : active
                              ? 'bg-primary text-on-primary border-primary cursor-pointer'
                              : 'bg-surface-container-low text-primary border-outline-variant/35 hover:border-primary cursor-pointer'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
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
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>
                          {n} {lang === 'ar' ? 'زائر' : n === 1 ? 'Visitor' : 'Visitors'}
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
                <div>
                  <p>{lang === 'ar' ? STORE_INFO.hoursSatThuAr : STORE_INFO.hoursSatThuEn}</p>
                  <p>{lang === 'ar' ? STORE_INFO.hoursFriAr : STORE_INFO.hoursFriEn}</p>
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
