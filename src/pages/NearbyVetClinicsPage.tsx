import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CalendarCheck,
  Compass,
  ExternalLink,
  Search,
  Stethoscope,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { DEMO_VET_CLINICS } from '../data/careDemoData';
import { VetSpecialty } from '../types';
import { ClinicCard, ClinicMap } from '../components/care/ClinicMapAndCards';
import { BrandLogo } from '../components/BrandLogo';
import { matchesSearchTerm, normalizeSearchTerm } from '../utils/collectionSearch';
import { ArabicCountForms, formatArabicCount } from '../utils/arabicCount';

const CLINIC_COUNT_FORMS: ArabicCountForms = {
  one: 'عيادة واحدة',
  two: 'عيادتين',
  few: 'عيادات',
  many: 'عيادة',
  other: 'عيادة',
};

export const NearbyVetClinicsPage: React.FC = () => {
  const { lang, navigate } = useStore();
  const [specialty, setSpecialty] = useState<'all' | VetSpecialty>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClinicId, setSelectedClinicId] = useState(DEMO_VET_CLINICS[0].id);
  const [locationPromptAsked, setLocationPromptAsked] = useState(false);
  const [locationStatus, setLocationStatus] = useState<'idle' | 'requesting' | 'granted' | 'denied'>('idle');
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);

  const filteredClinics = useMemo(() => {
    const query = normalizeSearchTerm(searchQuery);
    return DEMO_VET_CLINICS.filter((c) => {
      if (specialty !== 'all' && c.specialty !== specialty) return false;
      return matchesSearchTerm(
        query,
        c.name.en,
        c.name.ar,
        c.area.en,
        c.area.ar,
        c.specialtyLabel.en,
        c.specialtyLabel.ar,
        c.address.en,
        c.address.ar,
        c.notes.en,
        c.notes.ar
      );
    });
  }, [specialty, searchQuery]);

  const filtersActive = specialty !== 'all' || searchQuery.trim().length > 0;
  const clearFilters = () => {
    setSpecialty('all');
    setSearchQuery('');
  };

  // Keep the highlighted card and the map detail panel pointing at a visible clinic.
  useEffect(() => {
    if (filteredClinics.length === 0) return;
    if (!filteredClinics.some((clinic) => clinic.id === selectedClinicId)) {
      setSelectedClinicId(filteredClinics[0].id);
    }
  }, [filteredClinics, selectedClinicId]);

  const requestUserLocation = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setLocationStatus('denied');
      return;
    }
    setLocationStatus('requesting');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocationStatus('granted');
      },
      () => {
        setLocationStatus('denied');
      },
      { timeout: 8000 }
    );
  };

  const liveSearchQuery = useMemo(() => {
    const prefix =
      specialty === 'avian'
        ? 'Avian bird veterinary clinic'
        : specialty === 'aquatic'
        ? 'Aquatic ornamental fish veterinary clinic'
        : specialty === 'exotic-tortoise'
        ? 'Exotic tortoise reptile veterinary clinic'
        : 'Veterinary clinic';
    const areaText = searchQuery.trim()
      ? searchQuery.trim()
      : userCoords
      ? `${userCoords.lat.toFixed(4)},${userCoords.lng.toFixed(4)}`
      : 'Al Hofuf Al Ahsa Saudi Arabia';
    return `${prefix} near ${areaText}`;
  }, [specialty, searchQuery, userCoords]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-14 space-y-8">
      {/* Header Banner */}
      <div className="bg-surface-container-low rounded-3xl sm:rounded-[32px] p-6 sm:p-10 border border-outline-variant/25 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 space-y-3">
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <BrandLogo size="sm" lang={lang} decorative />
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              <Stethoscope className="w-4 h-4" />
              <span>{lang === 'ar' ? 'دليل العيادات البيطرية الخارجية' : 'External Veterinary Directory'}</span>
            </span>
          </div>
          <h1 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl lg:text-5xl font-bold text-primary leading-tight">
            {lang === 'ar' ? 'العيادات البيطرية القريبة' : 'Nearby Veterinary Clinics'}
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-2xl">
            {lang === 'ar'
              ? 'ابحث عن عيادات بيطرية قريبة حسب المنطقة والتخصص (طيور، أسماك زينة، سلاحف، أو عام) مع روابط مباشرة لخرائط جوجل.'
              : 'Discover external veterinary clinics by city or area and companion specialty, with direct Google Maps search and route directions.'}
          </p>
        </div>

        <div className="lg:col-span-4 bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25 space-y-3">
          <p className="text-xs text-on-surface-variant leading-relaxed">
            {lang === 'ar'
              ? 'هل ترغب في زيارة متجر كوزي نيست نفسه وليس عيادة بيطرية؟'
              : 'Looking to visit the CozyNest retail store rather than a vet clinic?'}
          </p>
          <button
            type="button"
            onClick={() => navigate('visit-booking')}
            className="w-full min-h-[44px] bg-primary hover:bg-primary-container text-on-primary font-bold px-4 py-2.5 rounded-xl text-xs inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4 text-tertiary-fixed" />
            <span>{lang === 'ar' ? 'حجز موعد زيارة المتجر' : 'Book Store Visit Appointment'}</span>
          </button>
        </div>
      </div>

      {/* Important Exotic Care Disclaimer */}
      <div className="bg-tertiary-fixed/30 border border-tertiary-fixed-dim/50 rounded-2xl p-4 sm:p-5 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-tertiary shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-tertiary space-y-1 leading-relaxed">
          <p className="font-bold">
            {lang === 'ar'
              ? 'تنبيه مهم حول تخصص العيادات والبيانات التجريبية'
              : 'Important Notice About Exotic Specialties & Demo Entries'}
          </p>
          <p>
            {lang === 'ar'
              ? 'ليست كل العيادات البيطرية تعالج الطيور أو أسماك الزينة أو السلاحف. جميع القوائم المعروضة أدناه هي نماذج تجريبية توضيحية بدون أرقام هواتف أو ساعات عمل مختلقة—يرجى استخدام خرائط جوجل أدناه للتحقق الفعلي والاتصال مباشرة.'
              : 'Not every veterinary clinic treats exotic birds, ornamental fish, or tortoises. Directory cards below are clearly marked sample entries (no fabricated phone numbers or hours)—use the Live Google Maps Search button to verify real clinics.'}
          </p>
        </div>
      </div>

      {/* Location Permission + Manual Area Search + Specialty Filter */}
      <div className="bg-surface-container-lowest rounded-3xl p-5 sm:p-6 border border-outline-variant/25 space-y-5 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-6 relative">
            <Search className="w-4 h-4 text-on-surface-variant absolute top-1/2 -translate-y-1/2 start-4" aria-hidden="true" />
            <input
              id="clinic-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === 'ar'
                  ? 'ابحث بالمدينة أو الحي (مثلاً: الهفوف، المبرز، الدمام)...'
                  : 'Search area, city, or clinic type (e.g. Al Hofuf, Al Mubarraz, Dammam)...'
              }
              aria-label={lang === 'ar' ? 'بحث المنطقة' : 'Search city or clinic'}
              className="w-full ps-11 pe-11 py-3 rounded-2xl bg-surface-container-low border border-outline-variant/35 text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={lang === 'ar' ? 'مسح بحث المنطقة' : 'Clear area search'}
                className="absolute top-1/2 -translate-y-1/2 end-2 w-9 h-9 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface-variant cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="lg:col-span-6 flex flex-wrap items-center gap-2.5">
            {!locationPromptAsked ? (
              <button
                type="button"
                onClick={() => setLocationPromptAsked(true)}
                className="min-h-[44px] px-4 py-2.5 rounded-full bg-surface-container hover:bg-surface-container-high text-primary text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
              >
                <Compass className="w-4 h-4 text-secondary" />
                <span>{lang === 'ar' ? 'استخدام موقعي القريب' : 'Use My Location'}</span>
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-2 bg-surface-container-low px-3.5 py-2 rounded-2xl border border-outline-variant/30 text-xs">
                <span>
                  {locationStatus === 'granted'
                    ? lang === 'ar'
                      ? 'تم تحديد الموقع بنجاح'
                      : 'Location enabled'
                    : locationStatus === 'denied'
                    ? lang === 'ar'
                      ? 'تعذر تحديد الموقع أو تم رفض الإذن — استخدم البحث اليدوي أعلاه'
                      : 'Location unavailable or denied — use the manual area search above'
                    : lang === 'ar'
                    ? 'هل تسمح بمشاركة موقعك لإعداد بحث خرائط جوجل؟'
                    : 'Allow browser location to prefill nearby search?'}
                </span>
                {locationStatus === 'idle' && (
                  <button
                    type="button"
                    onClick={requestUserLocation}
                    className="px-3 py-1 rounded-full bg-primary text-on-primary font-bold cursor-pointer"
                  >
                    {lang === 'ar' ? 'السماح' : 'Allow'}
                  </button>
                )}
              </div>
            )}

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(liveSearchQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-5 py-2.5 rounded-full bg-secondary hover:bg-secondary-container text-on-secondary text-xs font-bold inline-flex items-center gap-2 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              <span>{lang === 'ar' ? 'البحث في خرائط جوجل' : 'Search Google Maps'}</span>
            </a>
          </div>
        </div>

        {/* Animal Specialty Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-outline-variant/20">
          {(
            [
              { id: 'all', en: 'All Clinic Types', ar: 'جميع التخصصات' },
              { id: 'avian', en: 'Birds / Avian Veterinary', ar: 'الطيور / طب الطيور' },
              { id: 'aquatic', en: 'Aquarium Fish / Aquatic Vet', ar: 'أسماك الزينة / الأحياء المائية' },
              { id: 'exotic-tortoise', en: 'Tortoises / Exotic Animal Vet', ar: 'السلاحف / الحيوانات النادرة' },
              { id: 'general', en: 'General Veterinary', ar: 'طب بيطري عام' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setSpecialty(f.id)}
              aria-pressed={specialty === f.id}
              className={`min-h-[40px] px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                specialty === f.id
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container-low text-on-surface-variant hover:text-primary border border-outline-variant/30'
              }`}
            >
              {lang === 'ar' ? f.ar : f.en}
            </button>
          ))}
        </div>

        <p
          role="status"
          aria-live="polite"
          className="flex flex-wrap items-center gap-2 text-xs font-semibold text-on-surface-variant"
        >
          <span>
            {lang === 'ar'
              ? `عرض ${filteredClinics.length} من ${formatArabicCount(
                  DEMO_VET_CLINICS.length,
                  CLINIC_COUNT_FORMS
                )} (سجلات تجريبية)`
              : `Showing ${filteredClinics.length} of ${DEMO_VET_CLINICS.length} sample listings`}
          </span>
          {filtersActive && (
            <button
              type="button"
              onClick={clearFilters}
              className="min-h-[36px] px-3 py-1 rounded-full bg-surface-container text-primary text-[11px] font-bold cursor-pointer hover:bg-surface-container-high"
            >
              {lang === 'ar' ? 'مسح البحث والتصفية' : 'Clear search & filters'}
            </button>
          )}
        </p>
      </div>

      {/* Map + Clinic Directory Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-4">
          {filteredClinics.length === 0 ? (
            <div className="bg-surface-container-low rounded-3xl p-6 sm:p-8 text-center space-y-3 border border-outline-variant/25">
              <p className="font-serif-display text-lg font-bold text-primary">
                {lang === 'ar'
                  ? 'لم يطابق البحث أي سجل تجريبي، ابحث مباشرة عبر خرائط جوجل'
                  : 'No sample listing matched your filter — search live via Google Maps'}
              </p>
              {filtersActive && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex items-center gap-2 bg-surface-container text-primary px-5 py-2.5 rounded-full text-xs font-bold cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'مسح البحث والتصفية' : 'Clear search & filters'}</span>
                </button>
              )}
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(liveSearchQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-secondary text-on-secondary px-5 py-2.5 rounded-full text-xs font-bold"
              >
                <ExternalLink className="w-4 h-4" />
                <span>{lang === 'ar' ? 'فتح خرائط جوجل الآن' : 'Search on Google Maps'}</span>
              </a>
            </div>
          ) : (
            filteredClinics.map((clinic) => (
              <ClinicCard
                key={clinic.id}
                clinic={clinic}
                selected={selectedClinicId === clinic.id}
                onSelect={() => setSelectedClinicId(clinic.id)}
              />
            ))
          )}
        </div>

        <div className="lg:col-span-6 lg:sticky lg:top-24">
          <ClinicMap
            clinics={filteredClinics}
            selectedId={selectedClinicId}
            onSelectClinic={setSelectedClinicId}
            userCoords={userCoords}
            searchQuery={searchQuery}
          />
        </div>
      </div>
    </div>
  );
};
