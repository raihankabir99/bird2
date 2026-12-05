import React from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  PawPrint,
  Stethoscope,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useCare } from '../context/CareContext';
import { ResilientImage } from '../components/ResilientImage';

export const PetCarePage: React.FC = () => {
  const { lang, navigate } = useStore();
  const { careGuides, savedGuideIds, toggleSaveGuide } = useCare();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-14 space-y-8">
      {/* Banner */}
      <div className="bg-surface-container-low rounded-3xl sm:rounded-[32px] p-6 sm:p-12 border border-outline-variant/25 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            <BookOpen className="w-4 h-4 text-secondary" />
            <span>{lang === 'ar' ? 'مركز المعرفة والرعاية المتخصصة' : 'Companion Husbandry & Care Center'}</span>
          </span>
          <h1 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl lg:text-5xl font-bold text-primary leading-tight">
            {lang === 'ar'
              ? 'دليلك الشامل لرفاهية طيورك، أسماكك، وسلاحفك'
              : 'Practical Care Guides for Birds, Fish & Tortoises'}
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-2xl">
            {lang === 'ar'
              ? 'مراجع رعاية واضحة وعملية تغطي التغذية السليمة، جودة المياه، التدفئة والإضاءة لكل فصيلة في متجرنا بالهفوف.'
              : 'Clear, species-accurate husbandry essentials covering balanced nutrition, water quality, heating, and habitat design for every category we specialize in.'}
          </p>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={() => navigate('customer-care')}
            className="min-h-[44px] px-5 py-2.5 rounded-full bg-primary hover:bg-primary-container text-on-primary text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <PawPrint className="w-4 h-4" />
            <span>{lang === 'ar' ? 'فتح بوابة العميل ويوميات الرعاية' : 'Open Care Portal & Journal'}</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('visit-booking')}
            className="min-h-[44px] px-5 py-2.5 rounded-full bg-surface-container-lowest hover:bg-surface border border-outline-variant/40 text-primary text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4 text-secondary" />
            <span>{lang === 'ar' ? 'حجز زيارة متجر الهفوف' : 'Book Store Visit'}</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('vet-clinics')}
            className="min-h-[44px] px-5 py-2.5 rounded-full bg-surface-container-lowest hover:bg-surface border border-outline-variant/40 text-primary text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Stethoscope className="w-4 h-4 text-secondary" />
            <span>{lang === 'ar' ? 'البحث عن عيادة بيطرية' : 'Find Nearby Vet Clinics'}</span>
          </button>
        </div>
      </div>

      {/* Guides Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {careGuides.map((g) => {
          const isSaved = savedGuideIds.includes(g.id);
          return (
            <article
              key={g.id}
              className="bg-surface-container-lowest rounded-3xl sm:rounded-[32px] overflow-hidden border border-outline-variant/30 shadow-xs flex flex-col group hover:shadow-md transition-all"
            >
              <div className="relative aspect-[16/10] bg-surface-container overflow-hidden">
                <ResilientImage
                  src={g.image}
                  alt={g.title[lang]}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3.5 start-3.5 bg-surface-container-lowest/95 text-primary text-[11px] font-bold px-3 py-1 rounded-full shadow-xs">
                  {lang === 'ar' ? g.categoryAr : g.category}
                </span>
                <button
                  type="button"
                  onClick={() => toggleSaveGuide(g.id)}
                  aria-label={
                    isSaved
                      ? lang === 'ar'
                        ? 'إزالة من الأدلة المحفوظة'
                        : 'Remove from saved guides'
                      : lang === 'ar'
                      ? 'حفظ دليل الرعاية'
                      : 'Save care guide'
                  }
                  className={`absolute top-3.5 end-3.5 min-h-[36px] px-3 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1 shadow-xs cursor-pointer ${
                    isSaved
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-lowest/95 text-primary hover:bg-surface-container-lowest'
                  }`}
                >
                  {isSaved ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                  <span>{isSaved ? (lang === 'ar' ? 'محفوظ' : 'Saved') : lang === 'ar' ? 'حفظ' : 'Save'}</span>
                </button>
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <h2 className="font-serif-display text-xl font-bold text-primary">
                    {g.title[lang]}
                  </h2>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    {g.summary[lang]}
                  </p>
                  <ul className="space-y-2 pt-2 border-t border-outline-variant/20">
                    {g.points.map((pt) => (
                      <li key={pt.en} className="flex items-start gap-2 text-xs text-primary font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-secondary shrink-0 mt-0.5" />
                        <span>{pt[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => navigate(g.targetRoute)}
                  className="w-full bg-primary hover:bg-primary-container text-on-primary font-bold py-3 px-6 rounded-full text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{g.cta[lang]}</span>
                  <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
