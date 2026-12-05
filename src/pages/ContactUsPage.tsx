import React, { useState } from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  Stethoscope,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useStore } from '../context/StoreContext';
import { useCare } from '../context/CareContext';
import {
  ASSETS,
  buildWhatsAppUrl,
  WHATSAPP_NUMBER_CONFIGURED,
  WHATSAPP_NUMBER_IS_VERIFIED,
} from '../data/catalog';
import { STORE_INFO } from '../data/storeInfo';
import { ResilientImage } from '../components/ResilientImage';
import { BrandLogo } from '../components/BrandLogo';

export const ContactUsPage: React.FC = () => {
  const { lang, navigate, showToast } = useStore();
  const { addCustomerInquiry } = useCare();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('Birds');
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const speciesOptions = [
    { id: 'Birds', en: 'Birds & Parrots', ar: 'الطيور والببغاوات' },
    { id: 'Small Fish', en: 'Small Aquarium Fish', ar: 'أسماك الزينة الصغيرة' },
    { id: 'Tortoises', en: 'Terrestrial Tortoises', ar: 'السلاحف البرية' },
    { id: 'Food & Accessories', en: 'Food & Accessories', ar: 'التغذية والمستلزمات' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || !message.trim()) {
      const err =
        lang === 'ar'
          ? 'يرجى تعبئة الاسم وتفاصيل الاستفسار.'
          : 'Please complete your name and inquiry details.';
      setFormError(err);
      showToast(err);
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      const err =
        lang === 'ar'
          ? 'يرجى إدخال رقم جوال صحيح (7 إلى 15 رقماً).'
          : 'Please enter a valid mobile number (7 to 15 digits).';
      setFormError(err);
      showToast(err);
      return;
    }
    setFormError(null);
    addCustomerInquiry({
      category: selectedTopic,
      customerName: name.trim(),
      phone: phone.trim(),
      message: message.trim(),
    });
    setSubmitted(true);
    showToast(
      lang === 'ar'
        ? 'تم حفظ استفسارك في هذا المتصفح. أرسله عبر واتساب للحصول على رد أسرع.'
        : 'Inquiry saved in this browser. Send it via WhatsApp for a faster reply.'
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-16 space-y-10">
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <BrandLogo size="sm" lang={lang} decorative />
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            {lang === 'ar' ? 'تواصل معنا · الهفوف، الأحساء' : 'Get in Touch · Al Hofuf, Al Ahsa'}
          </span>
        </div>
        <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary leading-tight">
          {lang === 'ar'
            ? 'زوروا المتجر أو تواصلوا مع فريقنا'
            : 'Visit the Boutique or Message Our Team'}
        </h1>
        <p className="text-base text-on-surface-variant leading-relaxed">
          {lang === 'ar'
            ? 'سواء كنت تستفسر عن طائر أليف، توافق أسماك الزينة، تجهيز موئل سلحفاة، أو التغذية المتخصصة، فريقنا في الهفوف جاهز لمساعدتك.'
            : 'Whether you are inquiring about hand-raised parrots, aquarium fish compatibility, tortoise UVB setups, or nutrition, our Al Hofuf team is glad to assist.'}
        </p>

        {/* Clear Distinction: Store Visit vs Nearby Veterinary Clinics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('visit-booking')}
            className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/30 hover:border-primary text-start flex items-start gap-3 transition-colors cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-primary text-on-primary flex items-center justify-center shrink-0">
              <CalendarCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-sm text-primary">
                {lang === 'ar' ? 'حجز موعد زيارة المتجر' : 'Book a Store Visit'}
              </p>
              <p className="text-xs text-on-surface-variant mt-0.5">
                {lang === 'ar'
                  ? 'لمشاهدة الطيور والأسماك والسلاحف والمستلزمات مع إرشاد الفريق في المتجر — وليس عيادة بيطرية.'
                  : 'Browse in store and get team guidance at our Al Hofuf shop — not a clinic.'}
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate('vet-clinics')}
            className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant/30 hover:border-secondary text-start flex items-start gap-3 transition-colors cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-secondary text-on-secondary flex items-center justify-center shrink-0">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-sm text-primary">
                {lang === 'ar' ? 'البحث عن عيادة بيطرية قريبة' : 'Find Nearby Veterinary Clinics'}
              </p>
              <p className="text-xs text-on-surface-variant mt-0.5">
                {lang === 'ar'
                  ? 'للعلاج والفحوصات الطبية والحالات الطارئة ومختصي الحيوانات الغريبة.'
                  : 'Medical checkups, emergencies, and exotic-animal specialists.'}
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* Info Cards + Interactive Inquiry Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Flagship Info Card & Map Card */}
        <div className="lg:col-span-5 space-y-6">
          {/* Top Contact Details Card */}
          <div className="bg-surface-container-low rounded-[28px] p-6 sm:p-7 border border-outline-variant/20 space-y-6 shadow-xs">
            {/* Al Hofuf Flagship Boutique */}
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-base text-primary">
                  {lang === 'ar' ? 'بوتيك الهفوف الرئيسي' : 'Al Hofuf Flagship Boutique'}
                </h2>
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mt-0.5">
                  {lang === 'ar' ? STORE_INFO.addressAr : STORE_INFO.addressEn}
                </p>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-full bg-[#ebdcc6] text-primary flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div className="text-xs sm:text-sm space-y-0.5">
                <h2 className="font-bold text-base text-primary">
                  {lang === 'ar' ? 'أوقات العمل' : 'Opening Hours'}
                </h2>
                <p className="text-on-surface-variant">
                  {lang === 'ar' ? STORE_INFO.hoursSatThuAr : STORE_INFO.hoursSatThuEn}
                </p>
                <p className="text-on-surface-variant">
                  {lang === 'ar' ? STORE_INFO.hoursFriAr : STORE_INFO.hoursFriEn}
                </p>
                {!STORE_INFO.hoursVerified && (
                  <p className="text-[11px] leading-relaxed text-tertiary bg-tertiary-fixed/25 rounded-lg px-2.5 py-2 mt-1.5">
                    {lang === 'ar' ? STORE_INFO.hoursNoteAr : STORE_INFO.hoursNoteEn}
                  </p>
                )}
              </div>
            </div>

            {/* Direct WhatsApp Concierge */}
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-full bg-[#fae1b5] text-primary flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-bold text-base text-primary">
                  {lang === 'ar' ? 'الاستفسار المباشر عبر واتساب' : 'Direct WhatsApp Concierge'}
                </h2>
                <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">
                  {lang === 'ar'
                    ? 'تأكد من التوفر الحالي للطيور، أسماك الزينة، السلاحف والمستلزمات مباشرة.'
                    : 'Confirm live stock availability for birds, fish, tortoises, and gear directly.'}
                </p>
                <a
                  href={buildWhatsAppUrl(
                    'Hello CozyNest Al Hofuf! I would like to inquire about companion availability and store visits.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-secondary hover:underline inline-flex items-center gap-1 mt-1.5"
                >
                  <span>{lang === 'ar' ? 'بدء محادثة واتساب فورية' : 'Start WhatsApp Inquiry'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                {!WHATSAPP_NUMBER_IS_VERIFIED && (
                  <p className="text-[11px] leading-relaxed text-tertiary bg-tertiary-fixed/25 rounded-lg px-2.5 py-2 mt-2">
                    {WHATSAPP_NUMBER_CONFIGURED
                      ? lang === 'ar'
                        ? 'رقم واتساب مُعرّف عبر إعدادات الموقع لكنه لم يُتحقق منه بعد. يرجى تأكيد الرقم من المالك.'
                        : 'The WhatsApp number is configured via site settings but has not been verified yet. Please have the owner confirm it.'
                      : lang === 'ar'
                      ? 'رقم واتساب المعروض هو رقم تجريبي مؤقت بانتظار تأكيد المالك — لا تعتمد عليه للتواصل الفعلي.'
                      : 'The WhatsApp number shown is a demo placeholder pending owner confirmation — do not rely on it for real contact.'}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Location Map Card */}
          <div className="rounded-[28px] overflow-hidden border border-outline-variant/20 bg-surface-container-low shadow-xs relative aspect-[4/3]">
            <ResilientImage
              src={ASSETS.boutiqueMap}
              alt={lang === 'ar' ? 'خريطة موقع بوتيك الهفوف' : 'Al Hofuf Boutique Map'}
              className="w-full h-full object-cover"
            />
            <a
              href={STORE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 end-4 bg-primary hover:bg-primary-container text-on-primary px-4 py-2 rounded-full text-xs font-bold shadow-md inline-flex items-center gap-1.5 transition-colors"
            >
              <Navigation className="w-3.5 h-3.5 rotate-45" />
              <span>{lang === 'ar' ? 'فتح في خرائط جوجل' : 'Open in Google Maps'}</span>
            </a>
          </div>
        </div>

        {/* Right: Avian Inquiry Form */}
        <div className="lg:col-span-7 bg-surface-container-lowest rounded-3xl sm:rounded-[32px] p-6 sm:p-10 border border-outline-variant/20 shadow-xs">
          {submitted ? (
            <div className="py-12 text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-primary/10 text-primary mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-secondary" />
              </div>
              <h2 className="font-serif-display text-3xl font-bold text-primary">
                {lang === 'ar' ? 'تم تجهيز استفسارك بنجاح' : 'Your Inquiry Is Ready'}
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant max-w-md mx-auto leading-relaxed">
                {lang === 'ar'
                  ? `شكراً يا ${name}. اضغط أدناه لإرسال رسالتك مباشرة عبر واتساب إلى مستشارنا في الهفوف خلال ساعات العمل.`
                  : `Thank you, ${name}. Tap below to open WhatsApp with your details pre-filled for an immediate response from our Al Hofuf specialist.`}
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-1">
                <a
                  href={buildWhatsAppUrl(
                    `Hello CozyNest Al Hofuf! Inquiry Topic: ${selectedTopic}\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-secondary hover:bg-secondary-container text-on-secondary font-bold px-6 py-3 rounded-full text-xs inline-flex items-center gap-2 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'إرسال عبر واتساب الآن' : 'Send Now via WhatsApp'}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="bg-primary text-on-primary font-bold px-6 py-3 rounded-full text-xs cursor-pointer"
                >
                  {lang === 'ar' ? 'تعديل أو إرسال استفسار آخر' : 'Edit or Send Another Inquiry'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-primary">
                  {lang === 'ar' ? 'نموذج استفسار الرفقاء والمستلزمات' : 'Companion & Gear Inquiry Form'}
                </h2>
                <p className="text-xs sm:text-sm text-on-surface-variant mt-1.5">
                  {lang === 'ar'
                    ? 'اختر الفئة وأرسل سؤالك مباشرة إلى فريقنا في الهفوف.'
                    : 'Choose a category and send your question straight to our Al Hofuf team.'}
                </p>
              </div>

              {formError && (
                <p role="alert" className="text-xs font-semibold text-error bg-error/10 border border-error/25 rounded-2xl px-4 py-3">
                  {formError}
                </p>
              )}

              {/* Species / Topic of Interest */}
              <div className="space-y-2">
                <span className="block text-xs font-bold text-primary">
                  {lang === 'ar' ? 'الفصيلة / موضوع الاهتمام' : 'Species / Topic of Interest'}
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {speciesOptions.map((opt) => {
                    const active = selectedTopic === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedTopic(opt.id)}
                        className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                          active
                            ? 'bg-primary text-on-primary shadow-xs'
                            : 'bg-surface-container-low border border-outline-variant/30 text-primary hover:border-primary'
                        }`}
                      >
                        {lang === 'ar' ? opt.ar : opt.en}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2 Inputs: Name & WhatsApp Mobile */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block text-xs font-bold text-primary">
                    {lang === 'ar' ? 'الاسم' : 'Your Name'}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    aria-invalid={Boolean(formError && name.trim().length < 2)}
                    placeholder={lang === 'ar' ? 'الاسم الكامل' : 'Full name'}
                    className="w-full px-4 py-3 rounded-2xl bg-surface-container-low/60 border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-phone" className="block text-xs font-bold text-primary">
                    {lang === 'ar' ? 'رقم الواتساب / الجوال' : 'WhatsApp Mobile'}
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    aria-invalid={Boolean(formError && !phone.trim())}
                    placeholder="+966 5X XXX XXXX"
                    className="w-full px-4 py-3 rounded-2xl bg-surface-container-low/60 border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary tabular-nums"
                  />
                </div>
              </div>

              {/* Textarea */}
              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block text-xs font-bold text-primary">
                  {lang === 'ar' ? 'الرسالة أو موعد الزيارة المفضل' : 'Message or Preferred Visit Time'}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (formError) setFormError(null);
                  }}
                  aria-invalid={Boolean(formError && !message.trim())}
                  placeholder={
                    lang === 'ar'
                      ? 'أخبرنا عن تجهيزات منزلك، الفصيلة المفضلة، أو موعد الزيارة...'
                      : 'Tell us about your home setup, preferred companion species, or visit date...'
                  }
                  className="w-full p-4 rounded-2xl bg-surface-container-low/60 border border-outline-variant/25 text-sm text-on-surface focus:outline-none focus:border-primary resize-none"
                />
              </div>

              {/* Full Width Dark Teal Submit Button */}
              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-container text-on-primary font-bold py-3.5 sm:py-4 rounded-full text-sm sm:text-base transition-colors shadow-xs cursor-pointer mt-2"
              >
                {lang === 'ar' ? 'تجهيز الاستفسار' : 'Prepare Inquiry'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
