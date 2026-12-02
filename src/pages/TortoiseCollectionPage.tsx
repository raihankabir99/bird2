import React from 'react';
import { ArrowRight, Heart, ShieldAlert, Sparkles, Sun, Thermometer } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { TORTOISE_CATALOG } from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';

export const TortoiseCollectionPage: React.FC = () => {
  const { lang, navigate, isWishlisted, toggleWishlist } = useStore();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      {/* Header Banner */}
      <div className="bg-surface-container-low rounded-[32px] p-8 sm:p-12 border border-outline-variant/25 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            <Sun className="w-4 h-4 text-tertiary-fixed" />
            <span>{lang === 'ar' ? 'محمية السلاحف البرية' : 'Specialist Tortoise Sanctuary'}</span>
          </span>
          <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary leading-tight">
            {lang === 'ar' ? 'السلاحف البرية ومهد الرعاية المتخصصة' : 'Magnificent Terrestrial Tortoises & Habitats'}
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-2xl">
            {lang === 'ar'
              ? 'مجموعة مختارة بعناية من سلاحف هيرمان الأوروبية وسلاحف السولكاتا الإفريقية مع توثيق قانوني كامل وإرشادات إضاءة UVB والحرارة.'
              : 'Dedicated specialist care for Hermann’s and African Sulcata tortoises. Captive-bred with CITES documentation, proper UVB specifications, and fibrous diets.'}
          </p>
        </div>
        <div className="lg:col-span-4 bg-primary/5 rounded-2xl p-6 border border-primary/10 space-y-3">
          <div className="flex items-center gap-2 text-primary font-bold text-sm">
            <ShieldAlert className="w-4 h-4 text-secondary shrink-0" />
            <span>{lang === 'ar' ? 'مسؤولية التربية الطويلة' : 'Responsible Ownership'}</span>
          </div>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            {lang === 'ar'
              ? 'تتطلب السلاحف البرية مساحات مناسبة للتشمس، إضاءة UVB متخصصة، ونظاماً غذائياً غنياً بالألياف والأعشاب البرية.'
              : 'Terrestrial tortoises require dedicated basking areas, high-output UVB lighting, and fibrous weed diets for lifelong health.'}
          </p>
        </div>
      </div>

      {/* Tortoises Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {TORTOISE_CATALOG.map((tortoise) => {
          const wishlisted = isWishlisted('bird', tortoise.id);
          return (
            <div
              key={tortoise.id}
              className="bg-surface-container-lowest rounded-[32px] overflow-hidden border border-outline-variant/30 shadow-xs flex flex-col sm:flex-row group hover:shadow-md transition-all"
            >
              <div className="relative sm:w-1/2 aspect-[4/3] sm:aspect-auto bg-surface-container overflow-hidden">
                <ResilientImage
                  src={tortoise.image}
                  alt={tortoise.name[lang]}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleWishlist('bird', tortoise.id);
                  }}
                  aria-label="Wishlist"
                  className={`absolute top-4 end-4 w-9 h-9 rounded-full flex items-center justify-center backdrop-md transition-colors cursor-pointer ${
                    wishlisted
                      ? 'bg-secondary text-on-secondary'
                      : 'bg-surface-container-lowest/80 text-primary hover:bg-surface-container-lowest'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              <div className="sm:w-1/2 p-6 sm:p-8 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider">
                    {tortoise.scientificName}
                  </span>
                  <h3 className="font-serif-display text-2xl font-bold text-primary">
                    {tortoise.name[lang]}
                  </h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant line-clamp-3 leading-relaxed">
                    {tortoise.shortDesc[lang]}
                  </p>
                </div>

                <div className="space-y-2 text-xs bg-surface-container-low rounded-2xl p-4 border border-outline-variant/20">
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">{lang === 'ar' ? 'متوسط العمر' : 'Lifespan'}</span>
                    <span className="font-bold text-primary">{tortoise.lifespan[lang]}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">{lang === 'ar' ? 'الحجم البالغ' : 'Adult Size'}</span>
                    <span className="font-bold text-primary">{tortoise.adultSize[lang]}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">{lang === 'ar' ? 'الاحتياج للحرارة' : 'Basking Temp'}</span>
                    <span className="font-bold text-primary">{tortoise.temperature[lang]}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => navigate('tortoise-details', { tortoiseId: tortoise.id })}
                  className="w-full bg-primary hover:bg-primary-container text-on-primary font-bold py-3.5 px-6 rounded-full text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{lang === 'ar' ? 'عرض دليل رعاية السلحفاة' : 'View Tortoise Care Guide'}</span>
                  <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
