import React from 'react';
import { ArrowRight, Dna, Feather, Headset, TreePine } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ASSETS } from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';

export const AboutUsPage: React.FC = () => {
  const { lang, navigate } = useStore();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-16 space-y-12">
      {/* Split Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 space-y-6">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            {lang === 'ar' ? 'قصتنا في قلب الأحساء' : 'Our Heritage in Al Ahsa'}
          </span>
          <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary leading-tight text-balance">
            {lang === 'ar'
              ? 'بوتيك متخصص لرفاهية الطيور، أسماك الزينة، والسلاحف البرية'
              : 'Gentle Specialist Care for Birds, Fish & Tortoises in Al Hofuf'}
          </h1>
          <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
            {lang === 'ar'
              ? 'بدأت رحلة كوزي نيست من شغف حقيقي في الهفوف لإنشاء وجهة هادئة تركز على التربية المسؤولة للطيور، وأحواض أسماك الزينة الصغيرة، وموائل السلاحف البرية بالتغذية العلمية والمعلومات الصريحة.'
              : 'CozyNest began in Al Hofuf with a clear purpose: to create a calm, transparent specialist boutique focused exclusively on exotic birds, small freshwater aquarium fish, and terrestrial tortoises.'}
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="bg-surface-container-low rounded-2xl p-5 border border-outline-variant/25">
              <p className="font-serif-display text-2xl sm:text-3xl font-bold text-primary">
                {lang === 'ar' ? '3 تخصصات' : '3 Specialties'}
              </p>
              <p className="text-xs text-on-surface-variant mt-1">
                {lang === 'ar' ? 'طيور · أسماك صغيرة · سلاحف' : 'Birds · Small Fish · Tortoises'}
              </p>
            </div>
            <div className="bg-surface-container-low rounded-2xl p-5 border border-outline-variant/25">
              <p className="font-serif-display text-2xl sm:text-3xl font-bold text-secondary">
                {lang === 'ar' ? 'الهفوف' : 'Al Hofuf'}
              </p>
              <p className="text-xs text-on-surface-variant mt-1">
                {lang === 'ar' ? 'معاينة واستشارة مباشرة' : 'In-store care & guidance'}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-center">
          <div className="col-span-7 rounded-[28px] overflow-hidden aspect-[4/5] shadow-md">
            <ResilientImage
              src={ASSETS.boutiqueInterior}
              alt={lang === 'ar' ? 'بوتيك كوزي نيست الهفوف' : 'CozyNest Boutique Al Hofuf'}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="col-span-5 space-y-4">
            <div className="rounded-[24px] overflow-hidden aspect-[3/4] shadow-md">
              <ResilientImage
                src={ASSETS.africanGrey}
                alt={lang === 'ar' ? 'كاسكو أفريقي كونغو' : 'Congo African Grey'}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-tertiary-fixed/70 rounded-2xl p-4 text-tertiary">
              <p className="font-serif-display font-bold text-sm">
                {lang === 'ar' ? 'طريق الملك عبدالله، الهفوف' : 'King Abdullah Rd, Al Hofuf'}
              </p>
              <p className="text-xs opacity-85 mt-0.5">
                {lang === 'ar' ? 'المملكة العربية السعودية' : 'Eastern Province, KSA'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ethical Sourcing & Nutritional Balance Donut Chart */}
      <section className="bg-surface-container-low rounded-3xl sm:rounded-[32px] p-6 sm:p-12 border border-outline-variant/25 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">
            {lang === 'ar' ? 'فلسفة التغذية والرعاية' : 'Scientific Avian Nutrition'}
          </span>
          <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-primary">
            {lang === 'ar'
              ? 'معادلة التغذية اليومية 50 / 30 / 20 لصحة الريش والمناعة'
              : 'Our 50 / 30 / 20 Daily Avian Nutrition Philosophy'}
          </h2>
          <p className="text-base text-on-surface-variant leading-relaxed">
            {lang === 'ar'
              ? 'نبتعد تماماً عن خلطات البذور عالية الدهون وحدها. كل ببغاء في حضانتنا يفطم على الحبيبات العضوية المتوازنة والخضروات الورقية والمكسرات النيئة.'
              : 'We move far beyond heavy sunflower-seed diets. Every bird in our Al Hofuf nursery weans calmly onto organic formulated pellets paired with desert oasis greens and raw tree nuts.'}
          </p>

          <div className="space-y-3 pt-2">
            {[
              {
                pct: '50%',
                color: 'bg-primary',
                en: 'Organic Formulated Pellets (Base Immunity & Vitamins)',
                ar: 'حبيبات عضوية متكاملة (المناعة والفيتامينات)',
              },
              {
                pct: '30%',
                color: 'bg-secondary',
                en: 'Fresh Leafy Greens, Herbs & Tropical Fruit',
                ar: 'خضروات ورقية طازجة وفواكه استوائية',
              },
              {
                pct: '20%',
                color: 'bg-tertiary-fixed-dim',
                en: 'Raw Almonds, Walnuts & Sprouted Seed Enrichment',
                ar: 'لوز وجوز نيء وبذور منبتة للمكافأة',
              },
            ].map((row) => (
              <div key={row.pct} className="flex items-center gap-3 text-sm">
                <span className={`w-3.5 h-3.5 rounded-full shrink-0 ${row.color}`} />
                <span className="font-extrabold text-primary tabular-nums w-10 shrink-0">
                  {row.pct}
                </span>
                <span className="text-on-surface-variant">{lang === 'ar' ? row.ar : row.en}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Clean SVG 50 / 30 / 20 Donut Chart */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <div className="relative w-56 h-56 flex items-center justify-center">
            <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
              {/* Circumference for r=45 is 2*pi*45 = 282.74 */}
              {/* 50% primary: 141.37 */}
              <circle
                cx="60"
                cy="60"
                r="45"
                fill="none"
                stroke="#003533"
                strokeWidth="16"
                strokeDasharray="141.37 282.74"
                strokeDashoffset="0"
              />
              {/* 30% secondary: 84.82 */}
              <circle
                cx="60"
                cy="60"
                r="45"
                fill="none"
                stroke="#b7210c"
                strokeWidth="16"
                strokeDasharray="84.82 282.74"
                strokeDashoffset="-141.37"
              />
              {/* 20% gold: 56.55 */}
              <circle
                cx="60"
                cy="60"
                r="45"
                fill="none"
                stroke="#fabc36"
                strokeWidth="16"
                strokeDasharray="56.55 282.74"
                strokeDashoffset="-226.19"
              />
            </svg>
            <div className="absolute text-center">
              <p className="font-serif-display text-2xl font-bold text-primary">100%</p>
              <p className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                {lang === 'ar' ? 'طبيعي ونقي' : 'Clean Diet'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Standards: Crafted for Companion Longevity */}
      <section className="space-y-10 sm:space-y-12">
        <div className="text-center space-y-2.5 max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            {lang === 'ar' ? 'معاييرنا ومبادئنا' : 'OUR STANDARDS'}
          </span>
          <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl lg:text-5xl font-bold text-primary">
            {lang === 'ar'
              ? 'معايير علمية لصحة ورفاهية رفيقك مدى الحياة'
              : 'Scientific Standards, Built for Longevity'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Dna,
              enTitle: 'Verified Genetics & Banding',
              arTitle: 'جينات موثقة وحجول مغلقة',
              enBody:
                'Every macaw, African Grey, and conure carries a permanent closed band and laboratory certificate.',
              arBody:
                'يحمل كل مكاو، وكاسكو، وكونور حجلاً مغلقاً دائماً وشهادة فحص مخبرية موثقة.',
            },
            {
              icon: TreePine,
              enTitle: 'Botanical Climate Care',
              arTitle: 'بيئة مناخية ونباتية مثالية',
              enBody:
                'HEPA-filtered ventilation and UV-calibrated daylight inside our Al Hofuf nursery.',
              arBody:
                'تهوية معقمة بفلاتر HEPA وإضاءة شمسية مدروسة بأشعة UV داخل حضانة الهفوف.',
            },
            {
              icon: Headset,
              enTitle: 'Lifelong Guidance',
              arTitle: 'إرشاد ومتابعة مدى الحياة',
              enBody:
                'Direct WhatsApp mentorship for weaning transitions, vocabulary training, and seasonal molting.',
              arBody:
                'إرشاد ومتابعة مباشرة عبر الواتساب لمراحل الفطام والتدريب على النطق وتبديل الريش.',
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.enTitle}
                className="bg-surface-container-low rounded-[28px] sm:rounded-[32px] p-6 sm:p-9 border border-outline-variant/20 shadow-xs flex flex-col justify-start"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary text-on-primary flex items-center justify-center mb-6 shadow-xs">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-lg sm:text-xl text-primary font-sans leading-snug">
                  {lang === 'ar' ? card.arTitle : card.enTitle}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed mt-3">
                  {lang === 'ar' ? card.arBody : card.enBody}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Visit Us in Al Ahsa CTA Card */}
      <section className="bg-primary text-on-primary rounded-3xl sm:rounded-[32px] p-6 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-tertiary-fixed">
            <Feather className="w-4 h-4" />
            <span>{lang === 'ar' ? 'زورونا في الأحساء' : 'Visit Us in Al Ahsa'}</span>
          </div>
          <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold">
            {lang === 'ar'
              ? 'تفضل بزيارة متجرنا في الهفوف'
              : 'Visit Our Al Hofuf Boutique'}
          </h2>
          <p className="text-sm sm:text-base text-primary-fixed-dim leading-relaxed">
            {lang === 'ar'
              ? 'استكشف تشكيلة الطيور وأسماك الزينة والسلاحف البرية، أو تواصل معنا لتحديد موعد زيارة على طريق الملك عبدالله.'
              : 'Browse our birds, small aquarium fish, and tortoises, or message us to arrange a visit on King Abdullah Road.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <button
            type="button"
            data-path="birds-collection"
            onClick={() => navigate('birds-collection')}
            className="bg-secondary hover:bg-secondary-container text-on-secondary font-bold px-6 py-3.5 rounded-full text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <span>{lang === 'ar' ? 'تصفح الطيور' : 'Browse Birds'}</span>
            <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
          </button>
          <button
            type="button"
            data-path="pet-care"
            onClick={() => navigate('pet-care')}
            className="bg-surface-container-lowest/15 hover:bg-surface-container-lowest/25 text-on-primary font-bold px-6 py-3.5 rounded-full text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
          >
            <span>{lang === 'ar' ? 'دليل الرعاية' : 'Care Guides'}</span>
          </button>
        </div>
      </section>
    </div>
  );
};
