import React, { useEffect, useMemo, useState } from 'react';
import { RotateCcw, SearchX, SlidersHorizontal } from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useStore } from '../context/StoreContext';
import { PRODUCTS_CATALOG, buildWhatsAppUrl, formatSar } from '../data/catalog';
import { AnimalKind, ProductCategory } from '../types';
import { ProductCard } from '../components/ProductCard';
import { FilterSheet } from '../components/FilterSheet';
import { CollectionSearchField } from '../components/CollectionSearchField';
import { CollectionSortSelect } from '../components/CollectionSortSelect';
import { matchesSearchTerm, normalizeSearchTerm } from '../utils/collectionSearch';
import { ArabicCountForms, formatArabicCount } from '../utils/arabicCount';

type QuickTab = 'all' | 'best-seller' | 'new';
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

const MIN_PRICE = 80;
const MAX_PRICE = 1500;

const PRODUCT_COUNT_FORMS: ArabicCountForms = {
  one: 'منتج واحد',
  two: 'منتجين',
  few: 'منتجات',
  many: 'منتجاً',
  other: 'منتج',
};

const SUPPLY_CATEGORIES: { id: ProductCategory; en: string; ar: string }[] = [
  { id: 'cages', en: 'Cages & Aviaries', ar: 'الأقفاص والموائل' },
  { id: 'food', en: 'Food & Treats', ar: 'التغذية والمكافآت' },
  { id: 'toys', en: 'Enrichment Toys', ar: 'ألعاب الإثراء' },
  { id: 'perches', en: 'Natural Perches', ar: 'المجاثم والأوعية' },
  { id: 'health', en: 'Health & Care', ar: 'الصحة والعناية' },
];

export const ShopAllPage: React.FC = () => {
  const { lang, shopCategoryFilter, navigate } = useStore();

  const [selectedAnimal, setSelectedAnimal] = useState<'all' | AnimalKind>('all');
  const [selectedCategories, setSelectedCategories] = useState<ProductCategory[]>(() =>
    shopCategoryFilter === 'all' ? [] : [shopCategoryFilter]
  );
  const [maxPrice, setMaxPrice] = useState<number>(MAX_PRICE);
  const [expressOnly, setExpressOnly] = useState<boolean>(false);
  const [quickTab, setQuickTab] = useState<QuickTab>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filtersOpen, setFiltersOpen] = useState<boolean>(false);

  useEffect(() => {
    if (shopCategoryFilter === 'all') {
      setSelectedCategories([]);
    } else {
      setSelectedCategories([shopCategoryFilter]);
    }
  }, [shopCategoryFilter]);

  const toggleCategory = (cat: ProductCategory) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const resetFilters = () => {
    setSelectedAnimal('all');
    setSelectedCategories([]);
    setMaxPrice(MAX_PRICE);
    setExpressOnly(false);
    setQuickTab('all');
    setSortBy('featured');
    setSearchTerm('');
  };

  const normalizedQuery = useMemo(() => normalizeSearchTerm(searchTerm), [searchTerm]);

  const activeFilterCount =
    (selectedAnimal !== 'all' ? 1 : 0) +
    selectedCategories.length +
    (maxPrice < MAX_PRICE ? 1 : 0) +
    (expressOnly ? 1 : 0) +
    (quickTab !== 'all' ? 1 : 0);

  const hasActiveFilters = activeFilterCount > 0 || normalizedQuery.length > 0;

  const filteredProducts = useMemo(() => {
    const list = PRODUCTS_CATALOG.filter((p) => {
      if (selectedAnimal !== 'all' && p.animalType !== selectedAnimal) return false;
      if (selectedCategories.length > 0 && !selectedCategories.includes(p.category)) {
        return false;
      }
      if (p.price > maxPrice) return false;
      if (expressOnly && !p.sameDayDelivery) return false;
      if (quickTab === 'best-seller' && p.badge !== 'best-seller') return false;
      if (quickTab === 'new' && p.badge !== 'new') return false;
      if (
        !matchesSearchTerm(
          normalizedQuery,
          p.name.en,
          p.name.ar,
          p.categoryLabel.en,
          p.categoryLabel.ar,
          p.shortDesc.en,
          p.shortDesc.ar,
          p.badgeLabel?.en,
          p.badgeLabel?.ar
        )
      ) {
        return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  }, [
    selectedAnimal,
    selectedCategories,
    maxPrice,
    expressOnly,
    quickTab,
    sortBy,
    normalizedQuery,
  ]);

  const sortOptions: { value: SortOption; label: string }[] = [
    { value: 'featured', label: lang === 'ar' ? 'المميزة أولاً' : 'Sort: Featured' },
    { value: 'price-asc', label: lang === 'ar' ? 'السعر: من الأقل للأعلى' : 'Price: Low to High' },
    { value: 'price-desc', label: lang === 'ar' ? 'السعر: من الأعلى للأقل' : 'Price: High to Low' },
    { value: 'rating', label: lang === 'ar' ? 'الأعلى تقييماً' : 'Top Rated' },
  ];

  const renderFilterControls = (idPrefix: string) => (
    <div className="space-y-6">
      {/* Companion Type */}
      <div className="space-y-2.5">
        <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
          {lang === 'ar' ? 'الفصيلة' : 'Animal Category'}
        </p>
        <div className="grid grid-cols-2 gap-1.5">
          {(
            [
              { id: 'all', en: 'All', ar: 'الكل' },
              { id: 'bird', en: 'Birds', ar: 'الطيور' },
              { id: 'fish', en: 'Fish', ar: 'الأسماك' },
              { id: 'tortoise', en: 'Tortoises', ar: 'السلاحف' },
            ] as const
          ).map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => setSelectedAnimal(a.id)}
              aria-pressed={selectedAnimal === a.id}
              className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                selectedAnimal === a.id
                  ? 'bg-primary text-on-primary border-primary'
                  : 'bg-surface-container-lowest text-on-surface border-outline-variant/40 hover:border-primary'
              }`}
            >
              {lang === 'ar' ? a.ar : a.en}
            </button>
          ))}
        </div>
      </div>

      {/* Category checkboxes */}
      <div className="space-y-2.5 pt-2 border-t border-outline-variant/20">
        <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
          {lang === 'ar' ? 'الأقسام' : 'Supply Type'}
        </p>
        <div className="space-y-2">
          {SUPPLY_CATEGORIES.map((cat) => {
            const checked = selectedCategories.includes(cat.id);
            return (
              <label
                key={cat.id}
                className="flex items-center gap-2.5 min-h-[36px] text-sm text-on-surface cursor-pointer select-none"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleCategory(cat.id)}
                  className="w-4 h-4 accent-primary rounded cursor-pointer"
                />
                <span className={checked ? 'font-bold text-primary' : ''}>
                  {lang === 'ar' ? cat.ar : cat.en}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Max Price Slider */}
      <div className="space-y-2.5 pt-2 border-t border-outline-variant/20">
        <div className="flex items-center justify-between gap-2 text-xs font-bold">
          <label
            htmlFor={`${idPrefix}-max-price`}
            className="uppercase tracking-wider text-on-surface-variant"
          >
            {lang === 'ar' ? 'الحد الأقصى للسعر' : 'Max Price'}
          </label>
          <span className="text-primary tabular-nums">{formatSar(maxPrice, lang)}</span>
        </div>
        <input
          id={`${idPrefix}-max-price`}
          type="range"
          min={MIN_PRICE}
          max={MAX_PRICE}
          step={20}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-secondary cursor-pointer min-h-[32px]"
        />
      </div>

      {/* Al Hofuf Express toggle */}
      <div className="pt-2 border-t border-outline-variant/20">
        <label className="flex items-center justify-between gap-3 min-h-[40px] text-sm font-medium text-on-surface cursor-pointer">
          <span>
            {lang === 'ar' ? 'جاهز للاستلام والتوصيل السريع' : 'Al Ahsa Ready Dispatch'}
          </span>
          <input
            type="checkbox"
            checked={expressOnly}
            onChange={(e) => setExpressOnly(e.target.checked)}
            className="w-4 h-4 accent-primary cursor-pointer shrink-0"
          />
        </label>
      </div>
    </div>
  );

  const adviceCard = (
    <div className="bg-primary text-on-primary rounded-3xl p-6 space-y-3">
      <h2 className="font-serif-display text-xl font-bold">
        {lang === 'ar' ? 'تحتاج توصية تغذية أو موئل؟' : 'Need Habitat or Diet Advice?'}
      </h2>
      <p className="text-xs text-primary-fixed-dim leading-relaxed">
        {lang === 'ar'
          ? 'أرسل نوع طائرك أو أسماكك أو سلحفاتك لفريق الهفوف وسنقترح التجهيز الأنسب.'
          : 'Message our Al Hofuf team with your bird, aquarium, or tortoise setup for tailored guidance.'}
      </p>
      <a
        href={buildWhatsAppUrl(
          'Hello CozyNest! Could you advise on the right habitat equipment and nutrition?'
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary-container text-on-secondary text-xs font-bold px-4 py-2.5 rounded-xl transition-colors"
      >
        <WhatsAppIcon className="w-4 h-4" />
        <span>{lang === 'ar' ? 'اسأل فريقنا عبر واتساب' : 'Ask Our Team on WhatsApp'}</span>
      </a>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-14 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline-variant/25 pb-8">
        <div className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            {lang === 'ar'
              ? 'المستلزمات والتغذية والموائل المتوفرة للطلب'
              : 'Stocked Supplies, Habitats & Nutrition'}
          </span>
          <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary">
            {lang === 'ar' ? 'تصفح مستلزمات المتجر' : 'Shop All Supplies'}
          </h1>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl">
            {lang === 'ar'
              ? 'المنتجات المعروضة هنا هي مستلزمات وموائل متوفرة للسلة. لاستعراض الحيوانات الحية (الطيور، الأسماك، السلاحف) تصفح أقسام الفصائل المخصصة.'
              : 'Physical supplies and nutrition eligible for shopping bag orders. For live companions (Birds, Small Fish, Tortoises), visit our dedicated species collections.'}
          </p>
        </div>
        <p
          className="text-sm font-semibold text-on-surface-variant tabular-nums shrink-0"
          role="status"
          aria-live="polite"
        >
          {lang === 'ar'
            ? `عرض ${filteredProducts.length} من ${formatArabicCount(
                PRODUCTS_CATALOG.length,
                PRODUCT_COUNT_FORMS
              )}`
            : `Showing ${filteredProducts.length} of ${PRODUCTS_CATALOG.length} essentials`}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Filters — desktop only; narrow screens use the sheet below. */}
        <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-24 space-y-6">
          <div className="bg-surface-container-low rounded-3xl p-6 border border-outline-variant/25 space-y-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-bold text-sm text-primary">
                <SlidersHorizontal className="w-4 h-4 text-secondary" aria-hidden="true" />
                <h2>{lang === 'ar' ? 'تصفية النتائج' : 'Refine Selection'}</h2>
              </div>
              <button
                type="button"
                onClick={resetFilters}
                disabled={!hasActiveFilters}
                className="text-xs font-bold text-secondary hover:underline inline-flex items-center gap-1 cursor-pointer disabled:opacity-40 disabled:no-underline disabled:cursor-not-allowed"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>{lang === 'ar' ? 'إعادة ضبط' : 'Reset'}</span>
              </button>
            </div>

            {renderFilterControls('aside')}
          </div>

          {adviceCard}
        </aside>

        {/* Main Grid Area */}
        <div className="lg:col-span-9 space-y-6">
          {/* Search + Sort + Mobile Filter Trigger */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
              <CollectionSearchField
                id="shop-search"
                value={searchTerm}
                onChange={setSearchTerm}
                label={lang === 'ar' ? 'ابحث في المستلزمات' : 'Search supplies'}
                placeholder={
                  lang === 'ar'
                    ? 'ابحث بالاسم أو القسم أو الميزة…'
                    : 'Search by name, type or feature…'
                }
                clearLabel={lang === 'ar' ? 'مسح البحث' : 'Clear search'}
              />

              <div className="flex items-center gap-2">
                <CollectionSortSelect
                  value={sortBy}
                  onChange={setSortBy}
                  options={sortOptions}
                  label={lang === 'ar' ? 'الترتيب حسب' : 'Sort Products'}
                  className="flex-1 sm:flex-none"
                />

                <button
                  type="button"
                  onClick={() => setFiltersOpen(true)}
                  aria-haspopup="dialog"
                  className="lg:hidden min-h-[44px] px-3.5 rounded-xl bg-primary text-on-primary text-xs font-bold inline-flex items-center gap-2 shrink-0 cursor-pointer"
                >
                  <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'تصفية' : 'Filters'}</span>
                  {activeFilterCount > 0 && (
                    <span className="min-w-[1.25rem] h-5 px-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[11px] font-extrabold grid place-items-center tabular-nums">
                      {activeFilterCount}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {normalizedQuery.length > 0 && (
              <p className="flex flex-wrap items-center gap-2 text-xs text-on-surface-variant">
                <span>
                  {lang === 'ar'
                    ? `نتائج البحث عن «${searchTerm.trim()}»`
                    : `Results for “${searchTerm.trim()}”`}
                </span>
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  className="font-bold text-secondary hover:underline cursor-pointer"
                >
                  {lang === 'ar' ? 'مسح البحث' : 'Clear search'}
                </button>
              </p>
            )}
          </div>

          {/* Quick Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', en: 'All Supplies', ar: 'الكل' },
                { id: 'best-seller', en: 'Best Sellers', ar: 'الأكثر مبيعاً' },
                { id: 'new', en: 'New Arrivals', ar: 'وصل حديثاً' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setQuickTab(tab.id)}
                aria-pressed={quickTab === tab.id}
                className={`px-4 py-2 min-h-[40px] rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  quickTab === tab.id
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-low text-on-surface-variant hover:text-primary'
                }`}
              >
                {lang === 'ar' ? tab.ar : tab.en}
              </button>
            ))}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="ms-auto inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-full text-xs font-bold text-secondary hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'ar' ? 'إعادة ضبط الكل' : 'Reset all'}</span>
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-surface-container-low rounded-3xl p-8 sm:p-12 text-center space-y-4">
              <SearchX
                className="w-8 h-8 mx-auto text-secondary"
                aria-hidden="true"
              />
              <p className="font-serif-display text-2xl font-bold text-primary">
                {normalizedQuery.length > 0
                  ? lang === 'ar'
                    ? 'لا توجد مستلزمات تطابق بحثك'
                    : 'No supplies match your search'
                  : selectedAnimal === 'fish' || selectedAnimal === 'tortoise'
                    ? lang === 'ar'
                      ? 'مستلزمات الأسماك والسلاحف تُؤكد عبر الاستفسار المباشر'
                      : 'Aquarium & Tortoise supplies are confirmed via boutique inquiry'
                    : lang === 'ar'
                      ? 'لا توجد منتجات تطابق التصفية الحالية'
                      : 'No supplies match your active filters'}
              </p>
              <p className="text-xs sm:text-sm text-on-surface-variant max-w-md mx-auto">
                {normalizedQuery.length > 0
                  ? lang === 'ar'
                    ? 'جرّب كلمة أقصر أو امسح البحث لعرض جميع المستلزمات المتوفرة.'
                    : 'Try a shorter word, or clear the search to see every stocked supply again.'
                  : selectedAnimal === 'fish'
                    ? lang === 'ar'
                      ? 'يمكنك استعراض دليل تجهيزات الأحواض في صفحة المستلزمات أو التواصل عبر واتساب لمعرفة المخزون المتوفر.'
                      : 'View our aquarium setup guide in Accessories or message us on WhatsApp for current filter, heater, and food availability.'
                    : selectedAnimal === 'tortoise'
                      ? lang === 'ar'
                        ? 'يمكنك استعراض دليل تجهيزات السلاحف في صفحة المستلزمات أو التواصل عبر واتساب لمعرفة المخزون المتوفر.'
                        : 'View our tortoise enclosure guide in Accessories or message us on WhatsApp for current UVB lamp, substrate, and hay stock.'
                      : lang === 'ar'
                        ? 'جرب توسيع نطاق التصفية أو عرض جميع المستلزمات المتوفرة.'
                        : 'Try broadening your filters or viewing all currently stocked supplies.'}
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-1">
                {normalizedQuery.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm('')}
                    className="bg-primary text-on-primary px-6 py-2.5 min-h-[44px] rounded-full text-xs font-bold cursor-pointer"
                  >
                    {lang === 'ar' ? 'مسح البحث' : 'Clear Search'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={resetFilters}
                  className={`${
                    normalizedQuery.length > 0
                      ? 'bg-surface-container text-primary'
                      : 'bg-primary text-on-primary'
                  } px-6 py-2.5 min-h-[44px] rounded-full text-xs font-bold cursor-pointer`}
                >
                  {lang === 'ar' ? 'عرض جميع المستلزمات' : 'Show All Supplies'}
                </button>
                {(selectedAnimal === 'fish' || selectedAnimal === 'tortoise') && (
                  <button
                    type="button"
                    onClick={() => navigate('accessories')}
                    className="bg-surface-container text-primary px-6 py-2.5 min-h-[44px] rounded-full text-xs font-bold cursor-pointer"
                  >
                    {lang === 'ar' ? 'دليل المعدات والتجهيزات' : 'View Equipment Guide'}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 min-[360px]:grid-cols-2 xl:grid-cols-3 gap-3.5 sm:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <div className="lg:hidden">{adviceCard}</div>
        </div>
      </div>

      <FilterSheet
        open={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        title={lang === 'ar' ? 'تصفية النتائج' : 'Refine Selection'}
        closeLabel={lang === 'ar' ? 'إغلاق التصفية' : 'Close filters'}
        footer={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={resetFilters}
              disabled={!hasActiveFilters}
              className="min-h-[44px] px-4 rounded-xl bg-surface-container text-primary text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{lang === 'ar' ? 'إعادة ضبط' : 'Reset'}</span>
            </button>
            <button
              type="button"
              onClick={() => setFiltersOpen(false)}
              className="flex-1 min-h-[44px] px-4 rounded-xl bg-primary text-on-primary text-xs font-bold cursor-pointer"
            >
              {lang === 'ar'
                ? `عرض ${formatArabicCount(filteredProducts.length, PRODUCT_COUNT_FORMS)}`
                : `Show ${filteredProducts.length} result${filteredProducts.length === 1 ? '' : 's'}`}
            </button>
          </div>
        }
      >
        {renderFilterControls('sheet')}
      </FilterSheet>
    </div>
  );
};
