import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ASSETS, buildWhatsAppUrl } from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';

export const ContactUsPage: React.FC = () => {
  const { lang, showToast } = useStore();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [selectedSpecies, setSelectedSpecies] = useState<string[]>(['African Grey']);
  const [submitted, setSubmitted] = useState(false);

  const speciesOptions = [
    { id: 'Scarlet Macaw', en: 'Scarlet Macaw', ar: 'سكارليت ماكاو' },
    { id: 'African Grey', en: 'African Grey', ar: 'كاسكو أفريقي' },
    { id: 'Sun Conure', en: 'Sun Conure', ar: 'صن كونور' },
    { id: 'Cockatiel', en: 'Cockatiel', ar: 'كوكتيل' },
    { id: 'Cages & Nutrition', en: 'Cages & Nutrition', ar: 'الأقفاص والتغذية' },
  ];

  const toggleSpecies = (id: string) => {
    setSelectedSpecies((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      showToast(
        lang === 'ar'
          ? 'يرجى تعبئة الاسم ورقم الجوال وتفاصيل الاستفسار'
          : 'Please complete your name, phone number, and inquiry details.'
      );
      return;
    }
    setSubmitted(true);
    showToast(
      lang === 'ar'
        ? 'تم إرسال استفسارك إلى فريق الهفوف بنجاح!'
        : 'Your inquiry has been received by our Al Hofuf sanctuary team!'
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-14">
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
          {lang === 'ar' ? 'تواصل معنا · الهفوف، الأحساء' : 'Get in Touch · Al Hofuf, Al Ahsa'}
        </span>
        <h1 className="font-serif-display text-4xl sm:text-5xl font-bold text-primary leading-tight">
          {lang === 'ar'
            ? 'يسعدنا استقبالكم واستشاراتكم'
            : 'Visit Our Sanctuary or Message an Avian Specialist'}
        </h1>
        <p className="text-base text-on-surface-variant leading-relaxed">
          {lang === 'ar'
            ? 'سواء كنت تبحث عن أول طائر أليف أو تحتاج توصية لقفص وتغذية مخصصة، فريقنا في حي السلمانية جاهز لمساعدتك.'
            : 'Whether you are welcoming your first feathered companion or designing an indoor aviary, our Al Salmaniyah team responds promptly.'}
        </p>
      </div>

      {/* Info Cards + Interactive Inquiry Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Flagship Cards */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-surface-container-low rounded-3xl p-6 border border-outline-variant/25 space-y-3">
            <div className="flex items-center gap-2.5 text-primary font-bold">
              <MapPin className="w-5 h-5 text-secondary" />
              <h2>{lang === 'ar' ? 'عنوان المعرض الرئيسي' : 'Al Hofuf Flagship Location'}</h2>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {lang === 'ar'
                ? 'شارع الظهران، حي السلمانية، الهفوف 36421، الأحساء، المملكة العربية السعودية'
                : 'Al Dhahran Street, Al Salmaniyah District, Al Hofuf 36421, Al Ahsa, KSA'}
            </p>
          </div>

          <div className="bg-surface-container-low rounded-3xl p-6 border border-outline-variant/25 space-y-3">
            <div className="flex items-center gap-2.5 text-primary font-bold">
              <Clock className="w-5 h-5 text-secondary" />
              <h2>{lang === 'ar' ? 'ساعات العمل' : 'Opening Hours'}</h2>
            </div>
            <div className="text-sm text-on-surface-variant space-y-1 tabular-nums">
              <p>
                {lang === 'ar'
                  ? 'السبت – الخميس: 10:00 صباحاً – 10:00 مساءً'
                  : 'Saturday – Thursday: 10:00 AM – 10:00 PM'}
              </p>
              <p>
                {lang === 'ar'
                  ? 'الجمعة: 4:00 عصراً – 10:30 مساءً'
                  : 'Friday: 4:00 PM – 10:30 PM'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href={buildWhatsAppUrl(
                'Hello Bird Lovers Al Hofuf! I would like to book a visit or inquire about a parrot.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary hover:bg-primary-container text-on-primary rounded-3xl p-5 space-y-2 transition-colors block"
            >
              <MessageCircle className="w-5 h-5 text-tertiary-fixed" />
              <p className="font-bold text-sm">{lang === 'ar' ? 'محادثة واتساب' : 'Direct WhatsApp'}</p>
              <p className="text-xs text-primary-fixed-dim tabular-nums">+966 50 123 4567</p>
            </a>

            <a
              href="tel:+966135804422"
              className="bg-surface-container-low hover:bg-surface-container text-primary rounded-3xl p-5 space-y-2 border border-outline-variant/25 transition-colors block"
            >
              <Phone className="w-5 h-5 text-secondary" />
              <p className="font-bold text-sm">{lang === 'ar' ? 'هاتف البوتيك' : 'Boutique Line'}</p>
              <p className="text-xs text-on-surface-variant tabular-nums">+966 13 580 4422</p>
            </a>
          </div>

          {/* Al Hofuf Visual Card */}
          <div className="rounded-3xl overflow-hidden border border-outline-variant/25 bg-surface-container-lowest">
            <div className="aspect-[16/9]">
              <ResilientImage
                src={ASSETS.boutiqueInterior}
                alt={lang === 'ar' ? 'معرض الهفوف من الداخل' : 'Al Hofuf Boutique Interior'}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 flex items-center justify-between text-xs font-semibold text-primary">
              <span>{lang === 'ar' ? 'موقف سيارات خاص أمام المعرض' : 'Dedicated parking at Al Dhahran St'}</span>
              <a
                href="https://maps.google.com/?q=Al+Hofuf+Al+Ahsa+Saudi+Arabia"
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary hover:underline"
              >
                {lang === 'ar' ? 'افتح الخريطة ←' : 'Open Directions →'}
              </a>
            </div>
          </div>
        </div>

        {/* Right: Avian Inquiry Form */}
        <div className="lg:col-span-7 bg-surface-container-lowest rounded-[32px] p-6 sm:p-10 border border-outline-variant/25 shadow-sm">
          {submitted ? (
            <div className="py-12 text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-primary/10 text-primary mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-secondary" />
              </div>
              <h2 className="font-serif-display text-3xl font-bold text-primary">
                {lang === 'ar' ? 'شكراً لتواصلك مع هواة الببغاء' : 'Inquiry Received with Warmth'}
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant max-w-md mx-auto leading-relaxed">
                {lang === 'ar'
                  ? `وصلتنا رسالتك يا ${name}. سيتواصل معك مستشارنا في الهفوف خلال ساعات العمل.`
                  : `Thank you, ${name}. Our Al Hofuf specialist will reach out on ${phone} with species & care details.`}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setMessage('');
                }}
                className="bg-primary text-on-primary font-bold px-6 py-3 rounded-full text-xs cursor-pointer"
              >
                {lang === 'ar' ? 'إرسال استفسار آخر' : 'Send Another Inquiry'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-primary">
                  {lang === 'ar' ? 'نموذج الاستشارة والحجز' : 'Avian Consultation & Visit Form'}
                </h2>
                <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                  {lang === 'ar'
                    ? 'اختر الفصائل أو المستلزمات التي تهتم بها وسنجهز لك كل التفاصيل.'
                    : 'Select the species or supplies you are interested in and our team will prepare your visit.'}
                </p>
              </div>

              {/* Multi-select Species chips */}
              <div className="space-y-2.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                  {lang === 'ar' ? 'مجال الاهتمام' : 'Interested In'}
                </label>
                <div className="flex flex-wrap gap-2">
                  {speciesOptions.map((opt) => {
                    const active = selectedSpecies.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => toggleSpecies(opt.id)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                          active
                            ? 'bg-primary text-on-primary border-primary'
                            : 'bg-surface-container-low text-on-surface-variant border-outline-variant/40 hover:border-primary'
                        }`}
                      >
                        {lang === 'ar' ? opt.ar : opt.en}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-primary">
                    {lang === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={lang === 'ar' ? 'مثال: فيصل القحطاني' : 'e.g. Faisal Al-Qahtani'}
                    className="w-full px-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-primary">
                    {lang === 'ar' ? 'رقم الجوال / واتساب' : 'Mobile / WhatsApp'}
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="050 123 4567"
                    className="w-full px-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary tabular-nums"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-primary">
                  {lang === 'ar' ? 'الرسالة أو موعد الزيارة المفضل' : 'Message or Preferred Visit Time'}
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    lang === 'ar'
                      ? 'أخبرنا عن تجربتك مع الطيور أو أي استفسار حول التغذية والتبني...'
                      : 'Tell us about your home environment, preferred parrot, or delivery questions...'
                  }
                  className="w-full px-4 py-3 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto bg-secondary hover:bg-secondary-container text-on-secondary font-bold px-8 py-3.5 rounded-full inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{lang === 'ar' ? 'إرسال الاستفسار' : 'Submit Inquiry'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
