import React, { useMemo, useState } from 'react';
import { ArrowRight, Heart, RotateCcw, SearchX, ShieldAlert, Sun } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { TORTOISE_CATALOG } from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';
import { CollectionSearchField } from '../components/CollectionSearchField';
import { CollectionSortSelect } from '../components/CollectionSortSelect';
import { matchesSearchTerm, normalizeSearchTerm } from '../utils/collectionSearch';
import { ArabicCountForms, formatArabicCount } from '../utils/arabicCount';

type TortoiseFilter = 'all' | 'compact' | 'large';

const TORTOISE_COUNT_FORMS: ArabicCountForms = {
  one: 'فصيلة واحدة',
  two: 'فصيلتين',
  few: 'فصائل',
  many: 'فصيلة',
  other: 'فصيلة',
};
type TortoiseSort = 'featured' | 'name';

export const TortoiseCollectionPage: React.FC = () => {
  const { lang, navigate, isWishlisted, toggleWishlist } = useStore();
  const [filter, setFilter] = useState<TortoiseFilter>('all');
  const [sortBy, setSortBy] = useState<TortoiseSort>('featured');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const normalizedQuery = useMemo(() => normalizeSearchTerm(searchTerm), [searchTerm]);

  const filteredTortoises = useMemo(() => {
    const list = TORTOISE_CATALOG.filter((t) => {
      if (filter === 'compact' && t.id !== 'hermanns-tortoise') return false;
      if (filter === 'large' && t.id !== 'sulcata-tortoise') return false;
      return matchesSearchTerm(
        normalizedQuery,
        t.name.en,
        t.name.ar,
        t.scientificName,
        t.shortDesc.en,
        t.shortDesc.ar,
        t.temperament.en,
        t.temperament.ar,
        t.adultSize.en,
        t.adultSize.ar
      );
    });

    const sorted = [...list];
    if (sortBy === 'name') {
      sorted.sort((a, b) => a.name[lang].localeCompare(b.name[lang], lang));
    }
    return sorted;
  }, [filter, sortBy, normalizedQuery, lang]);

  const isDefaultView =
    filter === 'all' && sortBy === 'featured' && normalizedQuery.length === 0;

  const resetView = () => {
    setFilter('all');
    setSortBy('featured');
    setSearchTerm('');
  };

  const sortOptions: { value: TortoiseSort; label: string }[] = [
    { value: 'featured', label: lang === 'ar' ? 'المميزة أولاً' : 'Sort: Featured' },
    { value: 'name', label: lang === 'ar' ? 'الاسم (أ–ي)' : 'Name (A–Z)' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-14 space-y-8">
      {/* Header Banner */}
      <div className="bg-surface-container-low rounded-3xl sm:rounded-[32px] p-6 sm:p-12 border border-outline-variant/25 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            <Sun className="w-4 h-4 text-tertiary-fixed-dim" />
            <span>{lang === 'ar' ? 'محمية السلاحف البرية' : 'Specialist Tortoise Sanctuary'}</span>
          </span>
          <h1 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl lg:text-5xl font-bold text-primary leading-tight">
            {lang === 'ar' ? 'السلاحف البرية ومهد الرعاية المتخصصة' : 'Terrestrial Tortoises & Specialist Care Guides'}
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-2xl">
            {lang === 'ar'
              ? 'إرشادات متخصصة لسلاحف هيرمان المتوسطية وسلاحف السولكاتا الإفريقية تشمل إضاءة UVB ودرجات التشمس والنظام الغذائي العشبي عالي الألياف.'
              : 'Dedicated husbandry profiles for Hermann’s and African Sulcata tortoises—covering proper UVB requirements, basking thermal gradients, and high-fiber herbal diets.'}
          </p>
        </div>
        <div className="lg:col-span-4 bg-primary/5 rounded-2xl p-6 border border-primary/10 space-y-3">
          <div className="flex items-center gap-2 text-primary font-bold text-sm">
            <ShieldAlert className="w-4 h-4 text-secondary shrink-0" />
            <span>{lang === 'ar' ? 'مسؤولية التربية الطويلة' : 'Responsible Long-Term Care'}</span>
          </div>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            {lang === 'ar'
              ? 'تعيش السلاحف البرية عقوداً طويلة وتحتاج لمساحات مناسبة، إضاءة UVB صحيحة، وألياف نباتية. تأكد من التوفر والوثائق عبر الاستفسار المباشر.'
              : 'Terrestrial tortoises can live 50–100+ years and require dedicated enclosures, high-output UVB lighting, and weed/hay diets. Availability is confirmed upon inquiry.'}
          </p>
        </div>
      </div>

      {/* Search, Sort & Filter Pills */}
      <div className="space-y-4 pb-3 border-b border-outline-variant/20">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
          <CollectionSearchField
            id="tortoise-search"
            value={searchTerm}
            onChange={setSearchTerm}
            label={lang === 'ar' ? 'ابحث في السلاحف' : 'Search tortoise species'}
            placeholder={
              lang === 'ar' ? 'ابحث بالاسم أو الطباع…' : 'Search by name or temperament…'
            }
            clearLabel={lang === 'ar' ? 'مسح البحث' : 'Clear search'}
          />
          <div className="flex items-center gap-2">
            <CollectionSortSelect
              value={sortBy}
              onChange={setSortBy}
              options={sortOptions}
              label={lang === 'ar' ? 'الترتيب حسب' : 'Sort species'}
              className="flex-1 sm:flex-none"
            />
            <button
              type="button"
              onClick={resetView}
              disabled={isDefaultView}
              className="min-h-[44px] px-3.5 rounded-xl bg-surface-container text-primary text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'ar' ? 'إعادة ضبط' : 'Reset'}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2.5">
          {[
            { key: 'all', en: 'All Tortoise Species', ar: 'جميع السلاحف' },
            { key: 'compact', en: "Hermann's (15–20 cm)", ar: 'هيرمان (حجم متوسط 15–20 سم)' },
            { key: 'large', en: 'Sulcata (45–75+ cm Outdoor)', ar: 'سولكاتا (حجم كبير للمساحات المفتوحة)' },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key as TortoiseFilter)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                filter === tab.key
                  ? 'bg-primary text-on-primary shadow-xs'
                  : 'bg-surface-container hover:bg-surface-container-high text-on-surface-variant'
              }`}
            >
              {lang === 'ar' ? tab.ar : tab.en}
            </button>
          ))}
        </div>
        <span
          className="text-xs font-semibold text-on-surface-variant tabular-nums"
          role="status"
          aria-live="polite"
        >
          {lang === 'ar'
            ? `عرض ${filteredTortoises.length} من ${formatArabicCount(
                TORTOISE_CATALOG.length,
                TORTOISE_COUNT_FORMS
              )}`
            : `Showing ${filteredTortoises.length} of ${TORTOISE_CATALOG.length} species`}
        </span>
        </div>
      </div>

      {/* Tortoises Grid or No-Match State */}
      {filteredTortoises.length === 0 ? (
        <div className="bg-surface-container-low rounded-3xl p-8 sm:p-12 text-center space-y-4">
          <SearchX className="w-8 h-8 mx-auto text-secondary" aria-hidden="true" />
          <p className="font-serif-display text-2xl font-bold text-primary">
            {lang === 'ar'
              ? 'لا توجد سلاحف تطابق البحث أو التصفية المختارة'
              : 'No tortoise species match this search and filter'}
          </p>
          <button
            type="button"
            onClick={resetView}
            className="bg-primary text-on-primary px-6 py-2.5 min-h-[44px] rounded-full text-xs font-bold cursor-pointer"
          >
            {lang === 'ar' ? 'إعادة ضبط التصفية' : 'Reset Filters'}
          </button>
        </div>
      ) : (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {filteredTortoises.map((tortoise) => {
          const wishlisted = isWishlisted('tortoise', tortoise.id);
          return (
            <div
              key={tortoise.id}
              className="bg-surface-container-lowest rounded-3xl sm:rounded-[32px] overflow-hidden border border-outline-variant/30 shadow-xs flex flex-col sm:flex-row group hover:shadow-md transition-all"
            >
              <div className="relative sm:w-1/2 aspect-[4/3] sm:aspect-auto bg-surface-container overflow-hidden">
                <button
                  type="button"
                  onClick={() => navigate('tortoise-details', { tortoiseId: tortoise.id })}
                  className="w-full h-full block cursor-pointer"
                >
                  <ResilientImage
                    src={tortoise.image}
                    alt={tortoise.name[lang]}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleWishlist('tortoise', tortoise.id);
                  }}
                  aria-label={lang === 'ar' ? 'حفظ في المفضلة' : 'Save to Wishlist'}
                  className={`absolute top-3.5 end-3.5 w-11 h-11 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors cursor-pointer shadow-xs ${
                    wishlisted
                      ? 'bg-secondary text-on-secondary'
                      : 'bg-surface-container-lowest/90 text-primary hover:bg-surface-container-lowest'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              <div className="sm:w-1/2 p-6 sm:p-8 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[11px] font-semibold text-on-surface-variant italic">
                    {tortoise.scientificName}
                  </span>
                  <h2 className="font-serif-display text-2xl font-bold text-primary">
                    {tortoise.name[lang]}
                  </h2>
                  <p className="text-xs sm:text-sm text-on-surface-variant line-clamp-3 leading-relaxed">
                    {tortoise.shortDesc[lang]}
                  </p>
                </div>

                <div className="space-y-2 text-xs bg-surface-container-low rounded-2xl p-4 border border-outline-variant/20">
                  <div className="flex justify-between gap-2">
                    <span className="text-on-surface-variant shrink-0">{lang === 'ar' ? 'متوسط العمر' : 'Lifespan'}</span>
                    <span className="font-bold text-primary text-end">{tortoise.lifespan[lang]}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-on-surface-variant shrink-0">{lang === 'ar' ? 'الحجم البالغ' : 'Adult Size'}</span>
                    <span className="font-bold text-primary text-end">{tortoise.adultSize[lang]}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-on-surface-variant shrink-0">{lang === 'ar' ? 'التشمس' : 'Basking Temp'}</span>
                    <span className="font-bold text-primary text-end">{tortoise.temperature[lang]}</span>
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
      )}
    </div>
  );
};
