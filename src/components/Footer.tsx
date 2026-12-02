import React, { useState } from 'react';
import { Feather } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { lang, navigate, showToast } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast(
        lang === 'ar'
          ? 'يرجى إدخال بريد إلكتروني صحيح'
          : 'Please enter a valid email address.'
      );
      return;
    }
    setSubscribed(true);
    setEmail('');
    showToast(
      lang === 'ar'
        ? 'مرحباً بك في نشرة الطيور! كود الخصم: ALAHSA2025'
        : 'Welcome to the Avian Journal! Use code ALAHSA2025 for 10% off.'
    );
  };

  return (
    <footer className="bg-primary text-on-primary pt-16 pb-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-12">
          {/* Brand Column (Preserving logo and Bird Lovers text) */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              data-path="home"
              onClick={() => navigate('home')}
              className="flex items-center gap-3 text-start cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-full bg-surface-container-lowest flex items-center justify-center text-primary shadow-xs">
                <Feather className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="font-serif-display font-bold text-2xl tracking-tight text-on-primary">
                  {lang === 'ar' ? 'هواة الببغاء' : 'Bird Lovers'}
                </div>
                <div className="text-[11px] tracking-[0.16em] text-primary-fixed-dim">
                  {lang === 'ar' ? 'هواة الببغاء • Al Hofuf' : 'Tropical Aviculture · Al Hofuf'}
                </div>
              </div>
            </button>

            <p className="text-xs sm:text-sm text-primary-fixed-dim/85 leading-relaxed max-w-sm">
              {lang === 'ar'
                ? 'الوجهة الأولى في الهفوف للببغاوات النادرة المرباة يدوياً، والموائل الحرفية، والتغذية العضوية المعتمدة بيطرياً.'
                : "Al Hofuf's premier destination for hand-raised exotic parrots, artisanal aviary habitats, and organic veterinary-approved nutrition."}
            </p>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-sm font-bold text-on-primary">
              {lang === 'ar' ? 'اكتشف' : 'Explore'}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-primary-fixed-dim/80">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('birds-collection')}
                  className="hover:text-on-primary transition-colors cursor-pointer text-start"
                >
                  {lang === 'ar' ? 'الطيور الاستوائية' : 'Birds Collection'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('small-fish-collection')}
                  className="hover:text-on-primary transition-colors cursor-pointer text-start"
                >
                  {lang === 'ar' ? 'أسماك الزينة' : 'Small Aquarium Fish'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('tortoise-collection')}
                  className="hover:text-on-primary transition-colors cursor-pointer text-start"
                >
                  {lang === 'ar' ? 'السلاحف البرية' : 'Terrestrial Tortoises'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('food-nutrition')}
                  className="hover:text-on-primary transition-colors cursor-pointer text-start"
                >
                  {lang === 'ar' ? 'التغذية والعلف' : 'Food & Nutrition'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('accessories')}
                  className="hover:text-on-primary transition-colors cursor-pointer text-start"
                >
                  {lang === 'ar' ? 'المستلزمات والموائل' : 'Habitats & Accessories'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('pet-care')}
                  className="hover:text-on-primary transition-colors cursor-pointer text-start"
                >
                  {lang === 'ar' ? 'مركز الرعاية' : 'Pet Care Knowledge'}
                </button>
              </li>
            </ul>
          </div>

          {/* Al Hofuf Boutique */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-sm font-bold text-on-primary">
              {lang === 'ar' ? 'بوتيك الهفوف' : 'Al Hofuf Boutique'}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-primary-fixed-dim/80">
              <li>
                <button
                  type="button"
                  data-path="about-us"
                  onClick={() => navigate('about-us')}
                  className="hover:text-on-primary transition-colors cursor-pointer text-start"
                >
                  {lang === 'ar' ? 'عن المحمية' : 'About Our Sanctuary'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  data-path="contact-us"
                  onClick={() => navigate('contact-us')}
                  className="hover:text-on-primary transition-colors cursor-pointer text-start"
                >
                  {lang === 'ar' ? 'التواصل وساعات العمل' : 'Contact & Hours'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('contact-us')}
                  className="hover:text-on-primary transition-colors cursor-pointer text-start"
                >
                  {lang === 'ar' ? 'طريق الملك عبدالله، الأحساء' : 'King Abdullah Rd, Al Ahsa'}
                </button>
              </li>
              <li>
                <a
                  href="tel:+966501234567"
                  className="hover:text-on-primary transition-colors tabular-nums"
                >
                  +966 50 123 4567
                </a>
              </li>
            </ul>
          </div>

          {/* Join the Avian Journal */}
          <div className="lg:col-span-4 space-y-3.5">
            <h3 className="text-sm font-bold text-on-primary">
              {lang === 'ar' ? 'انضم لنشرة الطيور' : 'Join the Avian Journal'}
            </h3>
            <p className="text-xs sm:text-sm text-primary-fixed-dim/80 leading-relaxed max-w-sm">
              {lang === 'ar'
                ? 'احصل على إرشادات التغذية الموسمية، ودعوات ورش العمل في الأحساء، وتنبيهات وصول الفراخ الجديدة.'
                : 'Get seasonal diet guides, Al Ahsa workshop invites, and alerts when new hand-raised chicks arrive.'}
            </p>

            {subscribed ? (
              <div className="bg-[#002826] border border-on-primary/15 rounded-full px-5 py-2.5 text-xs text-primary-fixed">
                {lang === 'ar'
                  ? 'شكراً لانضمامك! كود الخصم: ALAHSA2025'
                  : 'Subscribed successfully! Use code ALAHSA2025.'}
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex items-center bg-[#002624] border border-on-primary/15 rounded-full p-1 max-w-md shadow-xs"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={lang === 'ar' ? 'بريدك الإلكتروني' : 'Your email address'}
                  className="flex-1 min-w-0 bg-transparent px-4 py-2 text-xs sm:text-sm text-on-primary placeholder:text-primary-fixed-dim/50 focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-[#fae1b5] hover:bg-[#fde2b4] text-[#003533] font-bold px-5 py-2 rounded-full text-xs sm:text-sm transition-colors cursor-pointer shrink-0"
                >
                  {lang === 'ar' ? 'انضمام' : 'Join'}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-on-primary/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-primary-fixed-dim/75">
          <p>
            {lang === 'ar'
              ? '© 2025 هواة الببغاء (Bird Lovers) — الأحساء، المملكة العربية السعودية. جميع الحقوق محفوظة.'
              : '© 2025 Bird Lovers (هواة الببغاء) — Al Ahsa, Saudi Arabia. All rights reserved.'}
          </p>

          {/* Payment Badges */}
          <div className="flex items-center gap-2">
            <span className="bg-[#002826] border border-on-primary/10 text-primary-fixed-dim text-[11px] font-semibold px-3 py-1 rounded-md">
              Mada
            </span>
            <span className="bg-[#002826] border border-on-primary/10 text-primary-fixed-dim text-[11px] font-semibold px-3 py-1 rounded-md">
              Apple Pay
            </span>
            <span className="bg-[#002826] border border-on-primary/10 text-primary-fixed-dim text-[11px] font-semibold px-3 py-1 rounded-md">
              Tabby
            </span>
          </div>
        </div>

        {/* Huge Ambient Watermark */}
        <div className="pt-6 sm:pt-10 pb-2 text-center overflow-hidden select-none pointer-events-none">
          <div className="font-serif-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-[0.16em] uppercase text-on-primary/[0.06] leading-none whitespace-nowrap">
            BIRD LOVERS
          </div>
        </div>
      </div>
    </footer>
  );
};
