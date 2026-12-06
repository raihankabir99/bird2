import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Heart,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useStore } from '../context/StoreContext';
import { BIRDS_CATALOG, buildWhatsAppUrl, formatSar } from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';

export const BirdDetailsPage: React.FC = () => {
  const {
    lang,
    selectedBirdId,
    getBirdById,
    navigate,
    isWishlisted,
    toggleWishlist,
  } = useStore();

  const bird = getBirdById(selectedBirdId);
  const [activeThumbIdx, setActiveThumbIdx] = useState(0);

  useEffect(() => {
    setActiveThumbIdx(0);
  }, [bird.id]);

  const galleryItems = bird.gallery.length
    ? bird.gallery
    : [{ image: bird.image, caption: bird.name }];
  const activeMedia = galleryItems[activeThumbIdx] ?? galleryItems[0];
  const saved = isWishlisted('bird', bird.id);

  const similarBirds = BIRDS_CATALOG.filter((b) => b.id !== bird.id).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12 space-y-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-on-surface-variant">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="hover:text-primary cursor-pointer"
        >
          {lang === 'ar' ? 'الرئيسية' : 'Home'}
        </button>
        <span>/</span>
        <button
          type="button"
          onClick={() => navigate('birds-collection')}
          className="hover:text-primary cursor-pointer"
        >
          {lang === 'ar' ? 'تشكيلة الطيور' : 'Birds Collection'}
        </button>
        <span>/</span>
        <span className="text-primary font-bold">{bird.name[lang]}</span>
      </nav>

      {/* Main Split Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Gallery Side */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative rounded-3xl sm:rounded-[32px] overflow-hidden aspect-[4/4.4] bg-surface-container shadow-sm">
            <ResilientImage
              src={activeMedia.image}
              priority
              alt={activeMedia.caption[lang]}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-4 start-4 end-4 bg-surface-container-lowest/90 backdrop-blur-md px-4 py-2.5 rounded-xl text-xs font-semibold text-primary">
              {activeMedia.caption[lang]}
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3">
            {galleryItems.map((item, idx) => (
              <button
                key={`${item.caption.en}-${idx}`}
                type="button"
                onClick={() => setActiveThumbIdx(idx)}
                className={`rounded-2xl overflow-hidden aspect-square border-2 transition-all cursor-pointer ${
                  activeThumbIdx === idx
                    ? 'border-secondary scale-[0.98]'
                    : 'border-transparent opacity-75 hover:opacity-100'
                }`}
              >
                <ResilientImage
                  src={item.image}
                  alt={item.caption[lang]}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Sticky Details Card */}
        <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-6">
          <div className="bg-surface-container-lowest rounded-3xl sm:rounded-[32px] p-6 sm:p-8 border border-outline-variant/25 shadow-sm space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">
                  {bird.familyLabel[lang]}
                </span>
                <span className="text-sm italic text-on-surface-variant font-serif">
                  {bird.scientificName}
                </span>
              </div>

              <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary tracking-tight">
                {bird.name[lang]}
              </h1>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <div className="flex items-baseline gap-1.5 font-serif font-bold text-2xl sm:text-3xl lg:text-4xl text-primary tabular-nums">
                  <span>{bird.price.toLocaleString('en-US')}</span>
                  <span className="text-xl sm:text-2xl font-serif">{lang === 'ar' ? 'ر.س' : 'SAR'}</span>
                </div>
                <span className="bg-[#b6e8df] text-primary text-xs font-semibold px-3.5 py-1 rounded-full shrink-0">
                  {lang === 'ar' ? 'متوفر في الهفوف' : 'Available in Al Hofuf'}
                </span>
              </div>

              <div className="bg-surface-container-low rounded-2xl p-4 sm:p-5 flex items-center gap-3.5 border border-outline-variant/20 shadow-xs">
                <BadgeCheck className="w-6 h-6 text-primary shrink-0 stroke-[2.2]" />
                <div className="flex flex-col min-w-0">
                  <span className="font-bold text-xs sm:text-sm text-primary">
                    {lang === 'ar'
                      ? `فحص بيطري شامل • ${bird.dnaStatus[lang]}`
                      : `Full Veterinary Clearance • ${bird.dnaStatus[lang]}`}
                  </span>
                  <span className="text-xs text-on-surface-variant mt-0.5">
                    {lang === 'ar'
                      ? `العمر: ${bird.age[lang]} • مفطوم على التغذية العضوية`
                      : `Age: ${bird.age[lang]} • Weaned onto Organic Pellets`}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-base text-on-surface-variant leading-relaxed">
              {bird.fullDesc[lang]}
            </p>

            {/* 2x2 Traits Grid */}
            <div className="grid grid-cols-2 gap-3.5">
              {[
                {
                  label: lang === 'ar' ? 'الطباع' : 'Temperament',
                  val: bird.traits.temperament[lang],
                },
                {
                  label: lang === 'ar' ? 'النظام الغذائي' : 'Daily Diet',
                  val: bird.traits.diet[lang],
                },
                {
                  label: lang === 'ar' ? 'متوسط العمر' : 'Lifespan',
                  val: bird.traits.lifespan[lang],
                },
                {
                  label: lang === 'ar' ? 'المهارة الصوتية' : 'Vocalization',
                  val: bird.traits.vocalization[lang],
                },
              ].map((trait) => (
                <div
                  key={trait.label}
                  className="bg-surface-container-low rounded-2xl p-4 border border-outline-variant/20"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">
                    {trait.label}
                  </p>
                  <p className="text-sm font-bold text-primary mt-1">{trait.val}</p>
                </div>
              ))}
            </div>

            {/* Personality Tags */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-primary">
              {bird.tags.map((t, idx) => (
                <React.Fragment key={t.en}>
                  {idx > 0 && <span className="text-outline">·</span>}
                  <span>{t[lang]}</span>
                </React.Fragment>
              ))}
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={buildWhatsAppUrl(
                  `Hello CozyNest Al Hofuf! I would like to reserve ${bird.name.en} (Band ID: ${bird.bandId}, ${bird.price} SAR) and schedule a boutique visit.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-primary hover:bg-primary-container text-on-primary font-bold py-3.5 px-6 rounded-full flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{lang === 'ar' ? 'احجز وتواصل عبر واتساب' : 'Reserve & Ask on WhatsApp'}</span>
              </a>

              <button
                type="button"
                onClick={() => toggleWishlist('bird', bird.id)}
                className={`px-6 py-3.5 rounded-full font-bold border flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  saved
                    ? 'bg-secondary-fixed text-secondary border-secondary/35'
                    : 'bg-surface-container-low text-primary border-outline-variant/50 hover:border-secondary'
                }`}
              >
                <Heart className={`w-4 h-4 ${saved ? 'fill-secondary' : ''}`} />
                <span>
                  {saved
                    ? lang === 'ar'
                      ? 'محفوظ بالمفضلة'
                      : 'Saved'
                    : lang === 'ar'
                    ? 'أضف للمفضلة'
                    : 'Add to Wishlist'}
                </span>
              </button>
            </div>
          </div>

          {/* Al Hofuf Pickup Card */}
          <div className="bg-surface-container-low rounded-3xl p-6 border border-outline-variant/25 flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h2 className="text-sm font-bold text-primary">
                {lang === 'ar'
                  ? 'الاستلام والمعاينة في بوتيك الهفوف، الأحساء'
                  : 'In-Person Boutique Pickup · Al Hofuf, Al Ahsa'}
              </h2>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                {lang === 'ar'
                  ? 'نشجع على استلام الطيور الحية شخصياً من فرع طريق الملك عبدالله مع فحص بيطري ختامي وتسليم حقيبة الفطام المرفقة.'
                  : 'We encourage in-person collection at King Abdullah Road with a complimentary travel checkup and starter Tropican nutrition pack.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Column Care & Habitat Requirements */}
      <section className="space-y-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary mb-1.5">
            {lang === 'ar' ? 'إرشادات الرعاية' : 'Care Guide'}
          </p>
          <h2 className="font-serif-display text-3xl font-bold text-primary">
            {lang === 'ar' ? 'متطلبات الموئل والتغذية والإثراء' : 'Habitat, Nutrition & Enrichment'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface-container-low rounded-3xl p-6 border border-outline-variant/25 space-y-3">
            <div className="flex items-center gap-2 text-primary font-bold">
              <ShieldCheck className="w-5 h-5 text-secondary" />
              <h3>{lang === 'ar' ? 'الموئل والقفص' : 'Habitat Enclosure'}</h3>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {bird.habitatReq[lang]}
            </p>
            <button
              type="button"
              onClick={() => navigate('shop-all', { shopCategory: 'cages' })}
              className="text-xs font-bold text-secondary hover:underline inline-flex items-center gap-1 cursor-pointer pt-1"
            >
              <span>{lang === 'ar' ? 'تصفح الأقفاص المناسبة' : 'Browse Matching Aviaries'}</span>
              <ArrowRight className={`w-3.5 h-3.5 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </div>

          <div className="bg-surface-container-low rounded-3xl p-6 border border-outline-variant/25 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-primary">
                  {lang === 'ar' ? 'التوازن الغذائي اليومي' : 'Daily Nutritional Balance'}
                </h3>
                <p className="text-xs text-secondary font-semibold mt-0.5">
                  {bird.dietBreakdown.caution[lang]}
                </p>
              </div>
              {/* Compact SVG Diet Ring */}
              <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
                <svg className="w-14 h-14 -rotate-90" viewBox="0 0 44 44">
                  <circle
                    cx="22"
                    cy="22"
                    r="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    className="text-surface-container-highest"
                  />
                  <circle
                    cx="22"
                    cy="22"
                    r="18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeDasharray={`${(bird.dietBreakdown.pelletsPct / 100) * 113.1} 113.1`}
                    strokeLinecap="round"
                    className="text-primary"
                  />
                </svg>
                <span className="absolute text-xs font-extrabold text-primary tabular-nums">
                  {bird.dietBreakdown.pelletsPct}%
                </span>
              </div>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {bird.dietBreakdown.summary[lang]}
            </p>
          </div>

          <div className="bg-surface-container-low rounded-3xl p-6 border border-outline-variant/25 space-y-3">
            <div className="flex items-center gap-2 text-primary font-bold">
              <Sparkles className="w-5 h-5 text-secondary" />
              <h3>{lang === 'ar' ? 'التحفيز والألعاب' : 'Enrichment & Bonding'}</h3>
            </div>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {bird.enrichmentReq[lang]}
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-primary pt-1">
              <CheckCircle2 className="w-4 h-4 text-secondary" />
              <span>
                {lang === 'ar' ? 'مرفق دليل العناية عند الاستلام' : 'Includes printed Al Hofuf care guide'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Similar Companions */}
      <section className="space-y-6 pt-4 border-t border-outline-variant/25">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-primary">
            {lang === 'ar' ? 'طيور مشابهة في الحضانة' : 'Similar Companions in Nursery'}
          </h2>
          <button
            type="button"
            onClick={() => navigate('birds-collection')}
            className="text-xs font-bold text-secondary hover:underline cursor-pointer whitespace-nowrap shrink-0"
          >
            {lang === 'ar' ? 'عرض التشكيلة كاملة' : 'View All Birds'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {similarBirds.map((other) => (
            <button
              key={other.id}
              type="button"
              onClick={() => navigate('bird-details', { birdId: other.id })}
              className="bg-surface-container-lowest rounded-3xl overflow-hidden border border-outline-variant/25 hover:shadow-md transition-shadow text-start cursor-pointer group"
            >
              <div className="aspect-[4/3] bg-surface-container overflow-hidden">
                <ResilientImage
                  src={other.image}
                  alt={other.name[lang]}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 flex items-center justify-between gap-2">
                <div>
                  <h3 className="font-serif-display text-lg font-bold text-primary">
                    {other.name[lang]}
                  </h3>
                  <p className="text-xs text-on-surface-variant">{other.age[lang]}</p>
                </div>
                <span className="text-sm font-extrabold text-secondary tabular-nums">
                  {formatSar(other.price, lang)}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
