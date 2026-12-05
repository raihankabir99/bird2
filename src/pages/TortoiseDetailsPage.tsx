import React from 'react';
import { ArrowLeft, Heart, ShieldAlert, Sun } from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppUrl } from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';

export const TortoiseDetailsPage: React.FC = () => {
  const {
    lang,
    selectedTortoiseId,
    getTortoiseById,
    navigate,
    isWishlisted,
    toggleWishlist,
  } = useStore();
  const tortoise = getTortoiseById(selectedTortoiseId);
  const saved = isWishlisted('tortoise', tortoise.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-14 space-y-8">
      {/* Breadcrumb + Back button */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-medium text-on-surface-variant">
          <button type="button" onClick={() => navigate('home')} className="hover:text-primary cursor-pointer py-1">
            {lang === 'ar' ? 'الرئيسية' : 'Home'}
          </button>
          <span aria-hidden="true">/</span>
          <button type="button" onClick={() => navigate('tortoise-collection')} className="hover:text-primary cursor-pointer py-1">
            {lang === 'ar' ? 'السلاحف البرية' : 'Tortoises'}
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-primary font-bold">{tortoise.name[lang]}</span>
        </div>
        <button
          type="button"
          onClick={() => navigate('tortoise-collection')}
          className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:text-secondary transition-colors cursor-pointer py-1"
        >
          <ArrowLeft className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} aria-hidden="true" />
          <span>{lang === 'ar' ? 'العودة لمحمية السلاحف' : 'Back to Tortoise Sanctuary'}</span>
        </button>
      </nav>

      {/* Hero Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-3xl sm:rounded-[32px] overflow-hidden aspect-[4/3] bg-surface-container border border-outline-variant/30 shadow-sm">
            <ResilientImage
              src={tortoise.image}
              priority
              alt={tortoise.name[lang]}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="bg-surface-container-low rounded-2xl p-4 border border-outline-variant/20 flex items-center justify-between gap-4 text-xs">
            <span className="font-semibold text-on-surface-variant">
              {lang === 'ar' ? 'التربية والتجهيزات البرية تبدأ بالإضاءة والحرارة السليمة' : 'Proper UVB & thermal gradients are essential before adoption'}
            </span>
            <button
              type="button"
              onClick={() => navigate('accessories')}
              className="font-bold text-secondary hover:underline shrink-0 cursor-pointer"
            >
              {lang === 'ar' ? 'مستلزمات السلاحف' : 'Tortoise Gear'}
            </button>
          </div>
        </div>

        {/* Right: Info */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed/50 text-secondary text-xs font-bold uppercase tracking-wider">
              <Sun className="w-3.5 h-3.5" />
              <span>{tortoise.scientificName}</span>
            </div>
            <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary">
              {tortoise.name[lang]}
            </h1>
            <p className="text-sm font-semibold text-on-surface-variant">
              {tortoise.legalNotice[lang]}
            </p>
          </div>

          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
            {tortoise.fullDesc[lang]}
          </p>

          {/* Husbandry Specs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-surface-container-low p-6 rounded-3xl border border-outline-variant/25">
            <div>
              <span className="text-xs text-on-surface-variant block font-semibold">{lang === 'ar' ? 'متوسط العمر المتوقع' : 'Expected Lifespan'}</span>
              <span className="font-bold text-sm text-primary">{tortoise.lifespan[lang]}</span>
            </div>
            <div>
              <span className="text-xs text-on-surface-variant block font-semibold">{lang === 'ar' ? 'الحجم والنمو البالغ' : 'Adult Size'}</span>
              <span className="font-bold text-sm text-primary">{tortoise.adultSize[lang]}</span>
            </div>
            <div>
              <span className="text-xs text-on-surface-variant block font-semibold">{lang === 'ar' ? 'درجة حرارة التشمس' : 'Temperature & Basking'}</span>
              <span className="font-bold text-sm text-primary">{tortoise.temperature[lang]}</span>
            </div>
            <div>
              <span className="text-xs text-on-surface-variant block font-semibold">{lang === 'ar' ? 'متطلبات إضاءة UVB' : 'UVB Requirement'}</span>
              <span className="font-bold text-sm text-primary">{tortoise.uvbRequirement[lang]}</span>
            </div>
            <div>
              <span className="text-xs text-on-surface-variant block font-semibold">{lang === 'ar' ? 'مستوى الرطوبة' : 'Humidity'}</span>
              <span className="font-bold text-sm text-primary">{tortoise.humidity[lang]}</span>
            </div>
            <div>
              <span className="text-xs text-on-surface-variant block font-semibold">{lang === 'ar' ? 'طبيعة الغذاء اليومي' : 'Dietary Needs'}</span>
              <span className="font-bold text-sm text-primary">{tortoise.diet[lang]}</span>
            </div>
          </div>

          {/* Habitat Requirement Notice */}
          <div className="bg-primary/5 border border-primary/15 rounded-2xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-primary font-bold text-sm">
              <ShieldAlert className="w-4 h-4 text-secondary shrink-0" />
              <span>{lang === 'ar' ? 'متطلبات الموئل والبيئة' : 'Habitat & Enclosure Requirements'}</span>
            </div>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              {tortoise.habitatReq[lang]}
            </p>
          </div>

          {/* Inquiry CTA + Wishlist Toggle */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <a
              href={buildWhatsAppUrl(
                `Hello CozyNest Al Hofuf! I would like to inquire about availability and habitat setup for ${tortoise.name.en} (${tortoise.scientificName}).`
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
              onClick={() => toggleWishlist('tortoise', tortoise.id)}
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
    </div>
  );
};
