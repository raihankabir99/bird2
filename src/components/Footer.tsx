import React, { useState } from 'react';
import { ArrowRight, Feather, Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppUrl } from '../data/catalog';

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
        ? 'مرحباً بك في نادي هواة الببغاء! كود الخصم: ALAHSA2025'
        : 'Welcome to the Bird Lovers Club! Use code ALAHSA2025 for 10% off.'
    );
  };

  return (
    <footer className="bg-primary text-on-primary pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-on-primary/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              data-path="home"
              onClick={() => navigate('home')}
              className="flex items-center gap-3 text-start cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center text-primary">
                <Feather className="w-5 h-5" />
              </div>
              <div>
                <div className="font-serif-display font-bold text-2xl tracking-tight text-on-primary">
                  {lang === 'ar' ? 'هواة الببغاء' : 'Bird Lovers'}
                </div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-primary-fixed-dim">
                  {lang === 'ar' ? 'بوتيك الطيور الاستوائية · الهفوف' : 'Tropical Aviculture · Al Hofuf'}
                </div>
              </div>
            </button>

            <p className="text-sm text-primary-fixed-dim/90 leading-relaxed max-w-sm">
              {lang === 'ar'
                ? 'الوجهة المتخصصة للطيور الاستوائية الأليفة، التغذية العضوية النقية، والموائل الخشبية المصممة بعناية في قلب الأحساء.'
                : 'Al Ahsa’s sanctuary for ethical hand-raised exotic parrots, botanical avian nutrition, and heirloom architectural enclosures.'}
            </p>

            <div className="flex items-center gap-3">
              <a
                href={buildWhatsAppUrl('Hello Bird Lovers Al Hofuf! I would like to learn more about your sanctuary.')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-on-primary/10 hover:bg-on-primary/20 flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="mailto:care@birdlovers.sa"
                className="w-10 h-10 rounded-full bg-on-primary/10 hover:bg-on-primary/20 flex items-center justify-center transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <button
                type="button"
                data-path="contact-us"
                onClick={() => navigate('contact-us')}
                className="w-10 h-10 rounded-full bg-on-primary/10 hover:bg-on-primary/20 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Boutique Location"
              >
                <Instagram className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-tertiary-fixed">
              {lang === 'ar' ? 'اكتشف' : 'Explore'}
            </h3>
            <ul className="space-y-2.5 text-sm text-primary-fixed-dim">
              <li>
                <button
                  type="button"
                  data-path="birds-collection"
                  onClick={() => navigate('birds-collection')}
                  className="hover:text-on-primary transition-colors cursor-pointer"
                >
                  {lang === 'ar' ? 'تشكيلة الطيور' : 'Birds Collection'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  data-path="shop-all"
                  onClick={() => navigate('shop-all')}
                  className="hover:text-on-primary transition-colors cursor-pointer"
                >
                  {lang === 'ar' ? 'المتجر الشامل' : 'Shop All Supplies'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  data-path="about-us"
                  onClick={() => navigate('about-us')}
                  className="hover:text-on-primary transition-colors cursor-pointer"
                >
                  {lang === 'ar' ? 'قصتنا ومعاييرنا' : 'About Our Sanctuary'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  data-path="wishlist"
                  onClick={() => navigate('wishlist')}
                  className="hover:text-on-primary transition-colors cursor-pointer"
                >
                  {lang === 'ar' ? 'قائمة المفضلة' : 'Saved Registry'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  data-path="contact-us"
                  onClick={() => navigate('contact-us')}
                  className="hover:text-on-primary transition-colors cursor-pointer"
                >
                  {lang === 'ar' ? 'تواصل معنا' : 'Contact Us'}
                </button>
              </li>
            </ul>
          </div>

          {/* Boutique Location */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-tertiary-fixed">
              {lang === 'ar' ? 'بوتيك الهفوف' : 'Al Hofuf Boutique'}
            </h3>
            <div className="space-y-3 text-sm text-primary-fixed-dim">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-tertiary-fixed shrink-0 mt-0.5" />
                <span>
                  {lang === 'ar'
                    ? 'شارع الظهران، حي السلمانية، الهفوف 36421، الأحساء، المملكة العربية السعودية'
                    : 'Al Dhahran Street, Al Salmaniyah District, Al Hofuf 36421, Al Ahsa, KSA'}
                </span>
              </div>
              <div className="text-xs leading-relaxed text-primary-fixed-dim/85">
                {lang === 'ar'
                  ? 'السبت – الخميس: 10:00 صباحاً – 10:00 مساءً · الجمعة: 4:00 عصراً – 10:30 مساءً'
                  : 'Sat – Thu: 10:00 AM – 10:00 PM · Fri: 4:00 PM – 10:30 PM'}
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-tertiary-fixed">
              {lang === 'ar' ? 'انضم لنادي الهواة' : 'Join the Sanctuary Club'}
            </h3>
            <p className="text-sm text-primary-fixed-dim leading-relaxed">
              {lang === 'ar'
                ? 'احصل على تنبيهات وصول الطيور النادرة وخصم 10% بكود ALAHSA2025.'
                : 'Receive private nursery arrival alerts and 10% off supplies with ALAHSA2025.'}
            </p>
            {subscribed ? (
              <div className="bg-primary-container/80 border border-primary-fixed-dim/30 rounded-xl px-4 py-3 text-xs text-primary-fixed">
                {lang === 'ar'
                  ? 'شكراً لانضمامك! يمكنك استخدام الكود ALAHSA2025 في السلة.'
                  : 'You are subscribed! Apply code ALAHSA2025 in your shopping bag.'}
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={lang === 'ar' ? 'بريدك الإلكتروني' : 'Your email address'}
                  className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl bg-primary-container border border-on-primary/15 text-sm text-on-primary placeholder:text-primary-fixed-dim/60 focus:outline-none focus:border-tertiary-fixed"
                />
                <button
                  type="submit"
                  aria-label={lang === 'ar' ? 'اشتراك' : 'Subscribe'}
                  className="px-3.5 py-2.5 rounded-xl bg-secondary text-on-secondary hover:bg-secondary-container transition-colors cursor-pointer shrink-0"
                >
                  <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-primary-fixed-dim/80">
          <p>
            {lang === 'ar'
              ? '© 2025 بوتيك هواة الببغاء — الهفوف، الأحساء. جميع الحقوق محفوظة.'
              : '© 2025 Bird Lovers Boutique — Al Hofuf, Al Ahsa. All rights reserved.'}
          </p>
          <p>
            {lang === 'ar'
              ? 'الأسعار شاملة ضريبة القيمة المضافة 15%'
              : 'Prices include 15% KSA VAT'}
          </p>
        </div>
      </div>
    </footer>
  );
};
