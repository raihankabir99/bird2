import React from 'react';
import { ArrowLeft, ArrowRight, Heart, ShieldAlert, Utensils, Waves } from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useStore } from '../context/StoreContext';
import { FISH_CATALOG, buildWhatsAppUrl } from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';

export const FishDetailsPage: React.FC = () => {
  const {
    lang,
    selectedFishId,
    getFishById,
    navigate,
    isWishlisted,
    toggleWishlist,
  } = useStore();
  const fish = getFishById(selectedFishId);
  const saved = isWishlisted('fish', fish.id);
  const isSolitary = fish.category === 'labyrinth';
  const otherFish = FISH_CATALOG.filter((f) => f.id !== fish.id).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-14 space-y-10">
      {/* Breadcrumb + Back button */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-medium text-on-surface-variant">
          <button type="button" onClick={() => navigate('home')} className="hover:text-primary cursor-pointer py-1">
            {lang === 'ar' ? 'الرئيسية' : 'Home'}
          </button>
          <span aria-hidden="true">/</span>
          <button type="button" onClick={() => navigate('small-fish-collection')} className="hover:text-primary cursor-pointer py-1">
            {lang === 'ar' ? 'أسماك الزينة' : 'Small Fish'}
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-primary font-bold">{fish.name[lang]}</span>
        </div>
        <button
          type="button"
          onClick={() => navigate('small-fish-collection')}
          className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:text-secondary transition-colors cursor-pointer py-1"
        >
          <ArrowLeft className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} aria-hidden="true" />
          <span>{lang === 'ar' ? 'العودة لأسماك الزينة' : 'Back to Small Fish Sanctuary'}</span>
        </button>
      </nav>

      {/* Hero Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-3xl sm:rounded-[32px] overflow-hidden aspect-[4/3] bg-surface-container border border-outline-variant/30 shadow-sm">
            <ResilientImage
              src={fish.image}
              priority
              alt={fish.name[lang]}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="bg-surface-container-low rounded-2xl p-4 border border-outline-variant/20 flex items-center justify-between gap-4 text-xs">
            <span className="font-semibold text-on-surface-variant">
              {lang === 'ar' ? 'متوفر بالاستفسار المباشر في فرع الهفوف' : 'Live fish availability confirmed via boutique inquiry'}
            </span>
            <button
              type="button"
              onClick={() => navigate('accessories')}
              className="font-bold text-secondary hover:underline shrink-0 cursor-pointer"
            >
              {lang === 'ar' ? 'تجهيزات الأحواض' : 'Aquarium Gear'}
            </button>
          </div>
        </div>

        {/* Right: Info */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed/50 text-secondary text-xs font-bold uppercase tracking-wider">
              <Waves className="w-3.5 h-3.5" />
              <span>{fish.scientificName}</span>
            </div>
            <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary">
              {fish.name[lang]}
            </h1>
            <p className="text-sm font-semibold text-on-surface-variant">
              {fish.commonName[lang]} · {fish.temperament[lang]}
            </p>
          </div>

          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
            {fish.fullDesc[lang]}
          </p>

          {/* Water & Tank Parameters Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 bg-surface-container-low p-5 rounded-2xl border border-outline-variant/25">
            <div>
              <span className="text-xs text-on-surface-variant block">{lang === 'ar' ? 'درجة الحرارة' : 'Water Temp'}</span>
              <span className="font-bold text-sm text-primary">{fish.waterTemp[lang]}</span>
            </div>
            <div>
              <span className="text-xs text-on-surface-variant block">{lang === 'ar' ? 'مستوى الحموضة pH' : 'pH Range'}</span>
              <span className="font-bold text-sm text-primary tabular-nums">{fish.phRange}</span>
            </div>
            <div>
              <span className="text-xs text-on-surface-variant block">{lang === 'ar' ? 'حجم الحوض الأدنى' : 'Min Tank Size'}</span>
              <span className="font-bold text-sm text-primary">{fish.minTankSize[lang]}</span>
            </div>
            <div>
              <span className="text-xs text-on-surface-variant block">{lang === 'ar' ? 'الحجم البالغ' : 'Adult Size'}</span>
              <span className="font-bold text-sm text-primary">{fish.adultSize[lang]}</span>
            </div>
            <div>
              <span className="text-xs text-on-surface-variant block">{lang === 'ar' ? 'مستوى العناية' : 'Care Level'}</span>
              <span className="font-bold text-sm text-primary">{fish.careLevel[lang]}</span>
            </div>
            <div>
              <span className="text-xs text-on-surface-variant block">{lang === 'ar' ? 'طبيعة السباحة' : 'Schooling'}</span>
              <span className="font-bold text-sm text-primary">{fish.schooling[lang]}</span>
            </div>
          </div>

          {/* Diet Card */}
          <div className="bg-surface-container-low border border-outline-variant/25 rounded-2xl p-4 flex items-start gap-3">
            <Utensils className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm">
              <span className="font-bold text-primary block">
                {lang === 'ar' ? 'النظام الغذائي الموصى به' : 'Recommended Diet'}
              </span>
              <span className="text-on-surface-variant">{fish.diet[lang]}</span>
            </div>
          </div>

          {/* Compatibility Notice */}
          <div
            className={`rounded-2xl p-5 space-y-2 border ${
              isSolitary
                ? 'bg-secondary-fixed/35 border-secondary/30'
                : 'bg-primary/5 border-primary/15'
            }`}
          >
            <div className="flex items-center gap-2 text-primary font-bold text-sm">
              <ShieldAlert className="w-4 h-4 text-secondary shrink-0" />
              <span>
                {isSolitary
                  ? lang === 'ar'
                    ? 'تنبيه التوافق والتربية المنفردة'
                    : 'Solitary Housing & Compatibility Warning'
                  : lang === 'ar'
                  ? 'ملاحظات التوافق والمجتمع'
                  : 'Compatibility & Tankmates'}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              {fish.compatibilityNotes[lang]}
            </p>
          </div>

          {/* Inquiry CTA + Wishlist Toggle */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <a
              href={buildWhatsAppUrl(
                `Hello CozyNest Al Hofuf! I would like to inquire about availability and setup for ${fish.name.en} (${fish.scientificName}).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-secondary hover:bg-secondary-container text-on-secondary font-bold py-4 px-8 rounded-full text-sm transition-colors shadow-sm inline-flex items-center justify-center gap-2"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>{lang === 'ar' ? 'استفسار عن التوفر عبر واتساب' : 'Inquire Availability via WhatsApp'}</span>
            </a>

            <button
              type="button"
              onClick={() => toggleWishlist('fish', fish.id)}
              className={`px-6 py-4 rounded-full font-bold border text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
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
                  : 'Save to Wishlist'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Other Freshwater Species */}
      <section className="space-y-6 pt-6 border-t border-outline-variant/25">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-primary">
            {lang === 'ar' ? 'أنواع أخرى من أسماك الزينة' : 'Explore More Freshwater Species'}
          </h2>
          <button
            type="button"
            onClick={() => navigate('small-fish-collection')}
            className="text-xs font-bold text-secondary hover:underline cursor-pointer whitespace-nowrap shrink-0"
          >
            {lang === 'ar' ? 'عرض جميع الأسماك' : 'View All Fish'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {otherFish.map((other) => (
            <button
              key={other.id}
              type="button"
              onClick={() => navigate('fish-details', { fishId: other.id })}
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
                  <p className="text-xs text-on-surface-variant">{other.waterTemp[lang]} · {other.minTankSize[lang]}</p>
                </div>
                <ArrowRight className={`w-4 h-4 text-secondary shrink-0 ${lang === 'ar' ? 'rotate-180' : ''}`} />
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
