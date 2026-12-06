import React from 'react';
import { Clock, MapPin, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppUrl } from '../data/catalog';
import { STORE_INFO } from '../data/storeInfo';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

export const Footer: React.FC = () => {
  const { lang, navigate } = useStore();

  return (
    <footer className="bg-primary text-on-primary pt-12 sm:pt-16 pb-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-12">
          {/* Brand Column (CozyNest · Al Hofuf Sanctuary identity) */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              data-path="home"
              onClick={() => navigate('home')}
              className="flex items-center gap-3 text-start cursor-pointer group"
            >
              <BrandLogo
                size="lg"
                tone="deep"
                lang={lang}
                className="shadow-xs group-hover:scale-105 transition-transform"
              />
              <div>
                <div className="font-serif-display font-bold text-2xl tracking-tight text-on-primary">
                  {lang === 'ar' ? 'كوزي نيست' : 'CozyNest'}
                </div>
                <div className="text-[11px] tracking-[0.16em] text-primary-fixed-dim">
                  {lang === 'ar' ? 'كوزي نيست • الهفوف' : 'Companion Sanctuary · Al Hofuf'}
                </div>
              </div>
            </button>

            <p className="text-xs sm:text-sm text-primary-fixed-dim/85 leading-relaxed max-w-sm">
              {lang === 'ar'
                ? 'الوجهة المتخصصة في الهفوف للطيور الاستوائية، أسماك الزينة الصغيرة، السلاحف البرية، ومستلزمات الرعاية الموثوقة.'
                : 'Al Hofuf’s specialist store for exotic birds, small freshwater aquarium fish, terrestrial tortoises, nutrition, and habitat care.'}
            </p>

            {/* Verified-state store facts: hours stay flagged until the owner confirms them. */}
            <div className="space-y-2 text-[11px] sm:text-xs text-primary-fixed-dim/90 leading-relaxed max-w-sm">
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 mt-0.5 shrink-0 text-tertiary-fixed" aria-hidden="true" />
                <span>{lang === 'ar' ? STORE_INFO.addressAr : STORE_INFO.addressEn}</span>
              </p>
              <p className="flex items-start gap-2">
                <Clock className="w-3.5 h-3.5 mt-0.5 shrink-0 text-tertiary-fixed" aria-hidden="true" />
                <span>
                  {lang === 'ar' ? STORE_INFO.hoursSatThuAr : STORE_INFO.hoursSatThuEn}
                  <br />
                  {lang === 'ar' ? STORE_INFO.hoursFriAr : STORE_INFO.hoursFriEn}
                </span>
              </p>
              {!STORE_INFO.hoursVerified && (
                <p className="text-[11px] text-tertiary-fixed/85">
                  {lang === 'ar' ? STORE_INFO.hoursNoteAr : STORE_INFO.hoursNoteEn}
                </p>
              )}
            </div>
          </div>

          {/* Explore Categories */}
          <div className="lg:col-span-2 space-y-3.5">
            <h2 className="text-sm font-bold text-on-primary">
              {lang === 'ar' ? 'الأقسام' : 'Categories'}
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-primary-fixed-dim/90">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('birds-collection')}
                  className="hover:text-on-primary transition-colors cursor-pointer text-start"
                >
                  {lang === 'ar' ? 'الطيور الاستوائية' : 'Birds'}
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
                  {lang === 'ar' ? 'السلاحف البرية' : 'Tortoises'}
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
                  {lang === 'ar' ? 'المستلزمات والموائل' : 'Accessories'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('shop-all')}
                  className="hover:text-on-primary transition-colors cursor-pointer text-start"
                >
                  {lang === 'ar' ? 'المتجر الشامل' : 'Shop All Supplies'}
                </button>
              </li>
            </ul>
          </div>

          {/* Care, Boutique & Policies */}
          <div className="lg:col-span-3 space-y-3.5">
            <h2 className="text-sm font-bold text-on-primary">
              {lang === 'ar' ? 'الرعاية والبوتيك' : 'Boutique & Care'}
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-primary-fixed-dim/90">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('pet-care')}
                  className="hover:text-on-primary transition-colors cursor-pointer text-start"
                >
                  {lang === 'ar' ? 'دليل رعاية الحيوانات' : 'Pet Care Guides'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  data-path="visit-booking"
                  onClick={() => navigate('visit-booking')}
                  className="hover:text-on-primary transition-colors cursor-pointer text-start"
                >
                  {lang === 'ar' ? 'حجز زيارة المتجر' : 'Book Store Visit'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  data-path="vet-clinics"
                  onClick={() => navigate('vet-clinics')}
                  className="hover:text-on-primary transition-colors cursor-pointer text-start"
                >
                  {lang === 'ar' ? 'العيادات البيطرية القريبة' : 'Nearby Vet Clinics'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  data-path="customer-care"
                  onClick={() => navigate('customer-care')}
                  className="hover:text-on-primary transition-colors cursor-pointer text-start"
                >
                  {lang === 'ar' ? 'بوابة رعاية العميل' : 'Customer Care Portal'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  data-path="about-us"
                  onClick={() => navigate('about-us')}
                  className="hover:text-on-primary transition-colors cursor-pointer text-start"
                >
                  {lang === 'ar' ? 'من نحن' : 'About Us'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  data-path="contact-us"
                  onClick={() => navigate('contact-us')}
                  className="hover:text-on-primary transition-colors cursor-pointer text-start"
                >
                  {lang === 'ar' ? 'تواصل معنا وساعات العمل' : 'Contact & Hours'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('wishlist')}
                  className="hover:text-on-primary transition-colors cursor-pointer text-start"
                >
                  {lang === 'ar' ? 'المفضلة المحفوظة' : 'Saved Wishlist'}
                </button>
              </li>
            </ul>
          </div>

          {/* Ethical Policies & Direct Inquiry */}
          <div className="lg:col-span-3 space-y-3.5">
            <h2 className="text-sm font-bold text-on-primary">
              {lang === 'ar' ? 'سياسات الرعاية والاستفسار' : 'Store Policies & Inquiry'}
            </h2>
            <div className="bg-primary-deep border border-on-primary/15 rounded-2xl p-4 space-y-2.5 text-xs text-primary-fixed-dim/90 leading-relaxed">
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-tertiary-fixed shrink-0 mt-0.5" />
                <span>
                  {lang === 'ar'
                    ? 'الكائنات الحية متوفرة للاستلام الشخصي والمعاينة في الهفوف فقط (لا تُشحن عبر الطرود).'
                    : 'Live birds, fish, and tortoises are confirmed on inquiry for Al Hofuf pickup—never parcel-posted.'}
                </span>
              </div>
              <p className="text-[11px] text-primary-fixed-dim/85">
                {lang === 'ar'
                  ? 'التوصيل داخل الأحساء متاح للمستلزمات والأغذية (مجاني للطلبات فوق 250 ر.س).'
                  : 'Local Al Ahsa courier applies to physical supplies & nutrition (free over 250 SAR).'}
              </p>
              <p className="text-[11px] text-tertiary-fixed/85">
                {lang === 'ar'
                  ? 'رقم واتساب وروابط التواصل التجريبية بانتظار تأكيد المالك.'
                  : 'WhatsApp contact uses a demo number pending owner confirmation.'}
              </p>
              <a
                href={buildWhatsAppUrl(
                  'Hello CozyNest Al Hofuf! I would like to inquire about availability or visit hours.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-tertiary-fixed hover:underline font-bold pt-1"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'استفسار مباشر عبر واتساب' : 'Direct WhatsApp Inquiry'}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-on-primary/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-primary-fixed-dim/85">
          <p>
            {lang === 'ar'
              ? '© 2025 كوزي نيست (CozyNest) — الهفوف، الأحساء، المملكة العربية السعودية.'
              : '© 2025 CozyNest (كوزي نيست) — Al Hofuf, Al Ahsa, Saudi Arabia.'}
          </p>

          <div className="text-center sm:text-end space-y-1">
            <p className="text-[11px] text-primary-fixed-dim/85">
              {lang === 'ar'
                ? 'الطيور · أسماك الزينة الصغيرة · السلاحف البرية'
                : 'Birds · Small Aquarium Fish · Terrestrial Tortoises'}
            </p>
            {/* Demo-only staff entry: kept out of customer navigation, never presented as secure auth. */}
            <p className="text-[11px] text-primary-fixed-dim/65">
              <span>{lang === 'ar' ? 'وصول تجريبي للموظفين: ' : 'Demo staff access: '}</span>
              <button
                type="button"
                data-path="admin-dashboard"
                onClick={() => navigate('admin-dashboard')}
                className="inline-flex items-center py-2 -my-2 underline underline-offset-2 hover:text-on-primary transition-colors cursor-pointer"
              >
                {lang === 'ar'
                  ? 'لوحة الإدارة (واجهة أمامية فقط، بلا مصادقة)'
                  : 'Admin dashboard (frontend only, no sign-in)'}
              </button>
            </p>
          </div>
        </div>

        {/* Huge Ambient Watermark */}
        <div className="pt-6 sm:pt-10 pb-2 text-center overflow-hidden select-none pointer-events-none">
          <div className="font-serif-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-[0.16em] uppercase text-on-primary/[0.06] leading-none whitespace-nowrap">
            COZYNEST
          </div>
        </div>
      </div>
    </footer>
  );
};
