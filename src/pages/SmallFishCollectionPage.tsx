import React, { useMemo, useState } from 'react';
import { ArrowRight, Heart, RotateCcw, SearchX, ShieldAlert, Thermometer, Waves } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { FISH_CATALOG } from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';
import { CollectionSearchField } from '../components/CollectionSearchField';
import { CollectionSortSelect } from '../components/CollectionSortSelect';
import { matchesSearchTerm, normalizeSearchTerm } from '../utils/collectionSearch';
import { ArabicCountForms, formatArabicCount } from '../utils/arabicCount';

type FishGroupFilter = 'all' | 'livebearer' | 'tetra' | 'labyrinth';
type FishSocialFilter = 'all' | 'community' | 'solitary' | 'beginner';
type FishSort = 'featured' | 'name';

const FISH_COUNT_FORMS: ArabicCountForms = {
  one: 'نوع واحد',
  two: 'نوعين',
  few: 'أنواع',
  many: 'نوعاً',
  other: 'نوع',
};

export const SmallFishCollectionPage: React.FC = () => {
  const { lang, navigate, isWishlisted, toggleWishlist } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<FishGroupFilter>('all');
  const [socialFilter, setSocialFilter] = useState<FishSocialFilter>('all');
  const [sortBy, setSortBy] = useState<FishSort>('featured');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const normalizedQuery = useMemo(() => normalizeSearchTerm(searchTerm), [searchTerm]);

  const filteredFish = useMemo(() => {
    const list = FISH_CATALOG.filter((f) => {
      if (selectedCategory !== 'all' && f.category !== selectedCategory) return false;
      if (socialFilter === 'solitary' && f.category !== 'labyrinth') return false;
      if (socialFilter === 'community' && f.category === 'labyrinth') return false;
      if (
        socialFilter === 'beginner' &&
        !f.careLevel.en.toLowerCase().includes('easy')
      ) {
        return false;
      }
      return matchesSearchTerm(
        normalizedQuery,
        f.name.en,
        f.name.ar,
        f.scientificName,
        f.commonName.en,
        f.commonName.ar,
        f.shortDesc.en,
        f.shortDesc.ar,
        f.temperament.en,
        f.temperament.ar,
        f.careLevel.en,
        f.careLevel.ar
      );
    });

    const sorted = [...list];
    if (sortBy === 'name') {
      sorted.sort((a, b) => a.name[lang].localeCompare(b.name[lang], lang));
    }
    return sorted;
  }, [selectedCategory, socialFilter, sortBy, normalizedQuery, lang]);

  const isDefaultView =
    selectedCategory === 'all' &&
    socialFilter === 'all' &&
    sortBy === 'featured' &&
    normalizedQuery.length === 0;

  const resetView = () => {
    setSelectedCategory('all');
    setSocialFilter('all');
    setSortBy('featured');
    setSearchTerm('');
  };

  const sortOptions: { value: FishSort; label: string }[] = [
    { value: 'featured', label: lang === 'ar' ? 'المميزة أولاً' : 'Sort: Featured' },
    { value: 'name', label: lang === 'ar' ? 'الاسم (أ–ي)' : 'Name (A–Z)' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-14 space-y-8">
      {/* Header Banner */}
      <div className="bg-surface-container-low rounded-3xl sm:rounded-[32px] p-6 sm:p-12 border border-outline-variant/25 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            <Waves className="w-4 h-4 text-secondary" />
            <span>{lang === 'ar' ? 'أسماك الزينة الصغيرة' : 'Small Ornamental Fish Sanctuary'}</span>
          </span>
          <h1 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl lg:text-5xl font-bold text-primary leading-tight">
            {lang === 'ar' ? 'عالم الأسماك الاستوائية وأحواض النانو' : 'Freshwater Aquatics & Nano Communities'}
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-2xl">
            {lang === 'ar'
              ? 'مجموعة مختارة بعناية من أسماك المولدات الحية، الأسراب المتناسقة، والأسماك السيامية مع إرشادات متكاملة للتوافق وجودة المياه.'
              : 'Explore hardy freshwater livebearers, peaceful schooling tetras & rasboras, and solitary Betta splendens with verified water parameters and compatibility guides.'}
          </p>
        </div>
        <div className="lg:col-span-4 bg-primary/5 rounded-2xl p-6 border border-primary/10 space-y-3">
          <div className="flex items-center gap-2 text-primary font-bold text-sm">
            <ShieldAlert className="w-4 h-4 text-secondary shrink-0" />
            <span>{lang === 'ar' ? 'التوافق والاستفسار عن التوفر' : 'Compatibility & Store Availability'}</span>
          </div>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            {lang === 'ar'
              ? 'يرجى مطابقة درجة الحرارة وحجم الحوض والتوافق الاجتماعي قبل الاقتناء. تأكد من التوفر الحالي في فرع الهفوف عبر واتساب.'
              : 'Match tank size, temperature, and social behavior before introducing new fish. Live availability is confirmed directly with our Al Hofuf team via WhatsApp.'}
          </p>
        </div>
      </div>

      {/* Search, Sort & Filter Bars */}
      <div className="space-y-4 pb-4 border-b border-outline-variant/20">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
          <CollectionSearchField
            id="fish-search"
            value={searchTerm}
            onChange={setSearchTerm}
            label={lang === 'ar' ? 'ابحث في الأسماك' : 'Search fish species'}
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

        <div className="flex flex-wrap items-center gap-2.5">
          {[
            { key: 'all', en: 'All Species', ar: 'جميع الأنواع' },
            { key: 'livebearer', en: 'Livebearers (Guppy, Molly, Platy)', ar: 'مولدات حية (جوبي، مولي، بلاتي)' },
            { key: 'tetra', en: 'Schooling Tetras & Rasboras', ar: 'أسراب التترا والراسبورا' },
            { key: 'labyrinth', en: 'Labyrinth Fish (Betta)', ar: 'أسماك لابيرينث (بيتا)' },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setSelectedCategory(tab.key as FishGroupFilter)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                selectedCategory === tab.key
                  ? 'bg-primary text-on-primary shadow-xs'
                  : 'bg-surface-container hover:bg-surface-container-high text-on-surface-variant'
              }`}
            >
              {lang === 'ar' ? tab.ar : tab.en}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { key: 'all', en: 'Any Temperament', ar: 'جميع الطباع' },
              { key: 'beginner', en: 'Easy / Beginner', ar: 'سهل للمبتدئين' },
              { key: 'community', en: 'Community Tank Safe', ar: 'مناسب لأحواض المجتمع' },
              { key: 'solitary', en: 'Solitary Setup (Betta)', ar: 'تربية منفردة (بيتا)' },
            ].map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={() => setSocialFilter(chip.key as FishSocialFilter)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  socialFilter === chip.key
                    ? 'bg-secondary-fixed text-secondary border-secondary/35'
                    : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant/40 hover:border-primary'
                }`}
              >
                {lang === 'ar' ? chip.ar : chip.en}
              </button>
            ))}
          </div>

          <span
            className="text-xs font-semibold text-on-surface-variant tabular-nums"
            role="status"
            aria-live="polite"
          >
            {lang === 'ar'
              ? `عرض ${filteredFish.length} من ${formatArabicCount(
                  FISH_CATALOG.length,
                  FISH_COUNT_FORMS
                )}`
              : `Showing ${filteredFish.length} of ${FISH_CATALOG.length} species`}
          </span>
        </div>
      </div>

      {/* Fish Grid or Empty Reset */}
      {filteredFish.length === 0 ? (
        <div className="bg-surface-container-low rounded-3xl p-8 sm:p-12 text-center space-y-4">
          <SearchX className="w-8 h-8 mx-auto text-secondary" aria-hidden="true" />
          <p className="font-serif-display text-2xl font-bold text-primary">
            {normalizedQuery.length > 0
              ? lang === 'ar'
                ? 'لا توجد أسماك تطابق بحثك'
                : 'No fish species match your search'
              : lang === 'ar'
                ? 'لا توجد أسماك تطابق التصفية المختارة'
                : 'No fish species match these active filters'}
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredFish.map((fish) => {
            const wishlisted = isWishlisted('fish', fish.id);
            const isSolitary = fish.category === 'labyrinth';
            return (
              <div
                key={fish.id}
                className="bg-surface-container-lowest rounded-3xl sm:rounded-[32px] overflow-hidden border border-outline-variant/30 shadow-xs flex flex-col group hover:shadow-md transition-all"
              >
                <div className="relative aspect-[4/3] bg-surface-container overflow-hidden">
                  <button
                    type="button"
                    onClick={() => navigate('fish-details', { fishId: fish.id })}
                    className="w-full h-full block cursor-pointer"
                  >
                    <ResilientImage
                      src={fish.image}
                      alt={fish.name[lang]}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist('fish', fish.id);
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
                  <div className="absolute bottom-3 start-3 bg-surface-container-lowest/90 backdrop-blur-sm px-3 py-1 rounded-full text-[11px] font-bold text-primary flex items-center gap-1">
                    <Thermometer className="w-3.5 h-3.5 text-secondary" />
                    <span>{fish.waterTemp[lang]}</span>
                  </div>
                  {isSolitary && (
                    <span className="absolute top-4 start-4 bg-secondary/95 text-on-secondary text-[11px] font-bold px-2.5 py-1 rounded-full">
                      {lang === 'ar' ? 'حوض منفرد' : 'Solitary Tank'}
                    </span>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-semibold text-on-surface-variant italic">
                      {fish.scientificName}
                    </div>
                    <h2 className="font-serif-display text-xl font-bold text-primary">
                      {fish.name[lang]}
                    </h2>
                    <p className="text-xs text-on-surface-variant line-clamp-3 leading-relaxed">
                      {fish.shortDesc[lang]}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 text-xs bg-surface-container-low rounded-2xl p-3.5 border border-outline-variant/20">
                    <div>
                      <span className="text-on-surface-variant block">{lang === 'ar' ? 'الحجم البالغ' : 'Adult Size'}</span>
                      <span className="font-bold text-primary">{fish.adultSize[lang]}</span>
                    </div>
                    <div>
                      <span className="text-on-surface-variant block">{lang === 'ar' ? 'أدنى حوض' : 'Min Tank'}</span>
                      <span className="font-bold text-primary">{fish.minTankSize[lang]}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => navigate('fish-details', { fishId: fish.id })}
                    className="w-full bg-primary hover:bg-primary-container text-on-primary font-bold py-3 px-6 rounded-full text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>{lang === 'ar' ? 'عرض تفاصيل السمكة' : 'View Species Profile'}</span>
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
