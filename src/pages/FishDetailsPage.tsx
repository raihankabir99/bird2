import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle, ShieldAlert, Thermometer, Waves } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppUrl } from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';

export const FishDetailsPage: React.FC = () => {
  const { lang, selectedFishId, getFishById, navigate } = useStore();
  const fish = getFishById(selectedFishId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      {/* Back button */}
      <button
        type="button"
        onClick={() => navigate('small-fish-collection')}
        className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:text-secondary transition-colors cursor-pointer"
      >
        <ArrowLeft className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
        <span>{lang === 'ar' ? 'العودة لأسماك الزينة' : 'Back to Small Fish Sanctuary'}</span>
      </button>

      {/* Hero Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-[32px] overflow-hidden aspect-[4/3] bg-surface-container border border-outline-variant/30 shadow-sm">
            <ResilientImage
              src={fish.image}
              alt={fish.name[lang]}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right: Info */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed/50 text-secondary text-xs font-bold uppercase tracking-wider">
              <Waves className="w-3.5 h-3.5" />
              <span>{fish.scientificName}</span>
            </div>
            <h1 className="font-serif-display text-4xl sm:text-5xl font-bold text-primary">
              {fish.name[lang]}
            </h1>
            <p className="text-sm font-semibold text-on-surface-variant">
              {fish.commonName[lang]}
            </p>
          </div>

          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
            {fish.fullDesc[lang]}
          </p>

          {/* Water & Tank Parameters Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-surface-container-low p-5 rounded-2xl border border-outline-variant/25">
            <div>
              <span className="text-xs text-on-surface-variant block">{lang === 'ar' ? 'درجة الحرارة' : 'Water Temp'}</span>
              <span className="font-bold text-sm text-primary">{fish.waterTemp[lang]}</span>
            </div>
            <div>
              <span className="text-xs text-on-surface-variant block">{lang === 'ar' ? 'مستوى الحموضة pH' : 'pH Range'}</span>
              <span className="font-bold text-sm text-primary">{fish.phRange}</span>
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

          {/* Compatibility Notice */}
          <div className="bg-primary/5 border border-primary/15 rounded-2xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-primary font-bold text-sm">
              <ShieldAlert className="w-4 h-4 text-secondary shrink-0" />
              <span>{lang === 'ar' ? 'ملاحظات التوافق والمجتمع' : 'Compatibility & Tankmates'}</span>
            </div>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              {fish.compatibilityNotes[lang]}
            </p>
          </div>

          {/* Inquiry CTA */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href={buildWhatsAppUrl(`Hello Bird Lovers Al Hofuf! I would like to inquire about availability and setup for ${fish.name.en} (${fish.scientificName}).`)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-secondary hover:bg-secondary-container text-on-secondary font-bold py-4 px-8 rounded-full text-sm transition-colors shadow-sm inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              <span>{lang === 'ar' ? 'استفسار عن التوفر عبر واتساب' : 'Inquire Availability via WhatsApp'}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
