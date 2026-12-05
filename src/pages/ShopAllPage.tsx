import React, { useEffect, useMemo, useState } from 'react';
import {
  Eye,
  Heart,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useStore } from '../context/StoreContext';
import { PRODUCTS_CATALOG, buildWhatsAppUrl, formatSar } from '../data/catalog';
import { AnimalKind, ProductCategory } from '../types';
import { ResilientImage } from '../components/ResilientImage';
import { ProductPriceDisplay, AddProductButton } from '../components/ProductPriceDisplay';

type QuickTab = 'all' | 'best-seller' | 'new';
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export const ShopAllPage: React.FC = () => {
  const {
    lang,
    shopCategoryFilter,
    navigate,
    addToCart,
    isWishlisted,
    toggleWishlist,
    setQuickViewProductId,
  } = useStore();

  const [selectedAnimal, setSelectedAnimal] = useState<'all' | AnimalKind>('all');
  const [selectedCategories, setSelectedCategories] = useState<ProductCategory[]>(() =>
    shopCategoryFilter === 'all' ? [] : [shopCategoryFilter]
  );
  const [maxPrice, setMaxPrice] = useState<number>(1500);
  const [expressOnly, setExpressOnly] = useState<boolean>(false);
  const [quickTab, setQuickTab] = useState<QuickTab>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  useEffect(() => {
    if (shopCategoryFilter === 'all') {
      setSelectedCategories([]);
    } else {
      setSelectedCategories([shopCategoryFilter]);
    }
  }, [shopCategoryFilter]);

  const categories: { id: ProductCategory; en: string; ar: string }[] = [
    { id: 'cages', en: 'Cages & Aviaries', ar: 'الأقفاص والموائل' },
    { id: 'food', en: 'Food & Treats', ar: 'التغذية والمكافآت' },
    { id: 'toys', en: 'Enrichment Toys', ar: 'ألعاب الإثراء' },
    { id: 'perches', en: 'Natural Perches', ar: 'المجاثم والأوعية' },
    { id: 'health', en: 'Health & Care', ar: 'الصحة والعناية' },
  ];

  const toggleCategory = (cat: ProductCategory) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const resetFilters = () => {
    setSelectedAnimal('all');
    setSelectedCategories([]);
    setMaxPrice(1500);
    setExpressOnly(false);
    setQuickTab('all');
    setSortBy('featured');
  };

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
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  }, [selectedAnimal, selectedCategories, maxPrice, expressOnly, quickTab, sortBy]);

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
        <p className="text-sm font-semibold text-on-surface-variant tabular-nums shrink-0">
          {lang === 'ar'
            ? `عرض ${filteredProducts.length} من ${PRODUCTS_CATALOG.length} منتج`
            : `Showing ${filteredProducts.length} of ${PRODUCTS_CATALOG.length} essentials`}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Filters */}
        <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-6">
          <div className="bg-surface-container-low rounded-3xl p-6 border border-outline-variant/25 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-sm text-primary">
                <SlidersHorizontal className="w-4 h-4 text-secondary" />
                <span>{lang === 'ar' ? 'تصفية النتائج' : 'Refine Selection'}</span>
              </div>
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-bold text-secondary hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{lang === 'ar' ? 'إعادة ضبط' : 'Reset'}</span>
              </button>
            </div>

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
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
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
                {categories.map((cat) => {
                  const checked = selectedCategories.includes(cat.id);
                  return (
                    <label
                      key={cat.id}
                      className="flex items-center gap-2.5 text-sm text-on-surface cursor-pointer select-none"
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
              <div className="flex items-center justify-between text-xs font-bold">
                <label htmlFor="shop-max-price" className="uppercase tracking-wider text-on-surface-variant">
                  {lang === 'ar' ? 'الحد الأقصى للسعر' : 'Max Price'}
                </label>
                <span className="text-primary tabular-nums">{formatSar(maxPrice, lang)}</span>
              </div>
              <input
                id="shop-max-price"
                type="range"
                min={80}
                max={1500}
                step={20}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-secondary cursor-pointer min-h-[32px]"
              />
            </div>

            {/* Al Hofuf Express toggle */}
            <div className="pt-2 border-t border-outline-variant/20">
              <label className="flex items-center justify-between text-sm font-medium text-on-surface cursor-pointer">
                <span>{lang === 'ar' ? 'جاهز للاستلام والتوصيل السريع' : 'Al Ahsa Ready Dispatch'}</span>
                <input
                  type="checkbox"
                  checked={expressOnly}
                  onChange={(e) => setExpressOnly(e.target.checked)}
                  className="w-4 h-4 accent-primary cursor-pointer"
                />
              </label>
            </div>
          </div>

          {/* Specialist Consultation Card */}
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
        </aside>

        {/* Main Grid Area */}
        <div className="lg:col-span-9 space-y-6">
          {/* Quick Tabs + Sort */}
          <div className="flex flex-wrap items-center justify-between gap-4">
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
                  className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    quickTab === tab.id
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-low text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {lang === 'ar' ? tab.ar : tab.en}
                </button>
              ))}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label={lang === 'ar' ? 'الترتيب حسب' : 'Sort Products'}
              className="bg-surface-container-low border border-outline-variant/40 rounded-xl px-3.5 min-h-[44px] text-xs font-bold text-primary focus:outline-none focus:border-primary cursor-pointer"
            >
              <option value="featured">{lang === 'ar' ? 'المميزة أولاً' : 'Sort: Featured'}</option>
              <option value="price-asc">
                {lang === 'ar' ? 'السعر: من الأقل للأعلى' : 'Price: Low to High'}
              </option>
              <option value="price-desc">
                {lang === 'ar' ? 'السعر: من الأعلى للأقل' : 'Price: High to Low'}
              </option>
              <option value="rating">{lang === 'ar' ? 'الأعلى تقييماً' : 'Top Rated'}</option>
            </select>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-surface-container-low rounded-3xl p-8 sm:p-12 text-center space-y-4">
              <p className="font-serif-display text-2xl font-bold text-primary">
                {selectedAnimal === 'fish' || selectedAnimal === 'tortoise'
                  ? lang === 'ar'
                    ? 'مستلزمات الأسماك والسلاحف تُؤكد عبر الاستفسار المباشر'
                    : 'Aquarium & Tortoise supplies are confirmed via boutique inquiry'
                  : lang === 'ar'
                  ? 'لا توجد منتجات تطابق التصفية الحالية'
                  : 'No supplies match your active filters'}
              </p>
              <p className="text-xs sm:text-sm text-on-surface-variant max-w-md mx-auto">
                {selectedAnimal === 'fish'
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
                <button
                  type="button"
                  onClick={resetFilters}
                  className="bg-primary text-on-primary px-6 py-2.5 rounded-full text-xs font-bold cursor-pointer"
                >
                  {lang === 'ar' ? 'عرض جميع المستلزمات' : 'Show All Supplies'}
                </button>
                {(selectedAnimal === 'fish' || selectedAnimal === 'tortoise') && (
                  <button
                    type="button"
                    onClick={() => navigate('accessories')}
                    className="bg-surface-container text-primary px-6 py-2.5 rounded-full text-xs font-bold cursor-pointer"
                  >
                    {lang === 'ar' ? 'دليل المعدات والتجهيزات' : 'View Equipment Guide'}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 min-[360px]:grid-cols-2 xl:grid-cols-3 gap-3.5 sm:gap-6">
              {filteredProducts.map((product) => {
                const saved = isWishlisted('product', product.id);
                return (
                  <article
                    key={product.id}
                    className="bg-surface-container-lowest rounded-2xl sm:rounded-3xl overflow-hidden border border-outline-variant/25 shadow-sm hover:shadow-md transition-shadow flex flex-col"
                  >
                    <div className="relative aspect-[4/3] bg-surface-container-low overflow-hidden group">
                      <button
                        type="button"
                        onClick={() => navigate('product-details', { productId: product.id })}
                        className="w-full h-full block cursor-pointer"
                      >
                        <ResilientImage
                          src={product.image}
                          alt={product.name[lang]}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </button>

                      {product.badgeLabel && (
                        <span className="absolute top-2.5 start-2.5 bg-surface-container-lowest/95 text-primary text-[11px] sm:text-[11px] font-bold px-2 sm:px-2.5 py-1 rounded-lg shadow-xs">
                          {product.badgeLabel[lang]}
                        </span>
                      )}

                      <div className="absolute top-2 end-2 flex flex-col gap-1.5">
                        <button
                          type="button"
                          onClick={() => toggleWishlist('product', product.id)}
                          aria-label={lang === 'ar' ? 'حفظ في المفضلة' : 'Save to Wishlist'}
                          className="w-10 h-10 rounded-full bg-surface-container-lowest/95 flex items-center justify-center shadow-xs cursor-pointer"
                        >
                          <Heart
                            className={`w-4 h-4 ${
                              saved ? 'fill-secondary text-secondary' : 'text-on-surface-variant'
                            }`}
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => setQuickViewProductId(product.id)}
                          aria-label={lang === 'ar' ? 'معاينة سريعة' : 'Quick View'}
                          className="w-10 h-10 rounded-full bg-surface-container-lowest/95 flex items-center justify-center shadow-xs text-primary cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="p-3.5 sm:p-5 flex-1 flex flex-col justify-between space-y-3 sm:space-y-4">
                      <div>
                        <p className="text-[11px] font-semibold text-on-surface-variant">
                          {product.categoryLabel[lang]} ·{' '}
                          <span className="tabular-nums">{product.rating}★</span>
                        </p>
                        <button
                          type="button"
                          onClick={() => navigate('product-details', { productId: product.id })}
                          className="text-start mt-1 cursor-pointer group"
                        >
                          <h2 className="font-serif-display text-base sm:text-lg font-bold text-primary group-hover:text-secondary transition-colors line-clamp-3 sm:line-clamp-2">
                            {product.name[lang]}
                          </h2>
                        </button>
                        <p className="hidden sm:line-clamp-2 text-xs text-on-surface-variant mt-1.5 leading-relaxed">
                          {product.shortDesc[lang]}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-outline-variant/20 flex flex-wrap items-center justify-between gap-2">
                        <ProductPriceDisplay
                          price={product.price}
                          originalPrice={product.originalPrice}
                          lang={lang}
                        />
                        <AddProductButton
                          onClick={() => addToCart(product.id, 1)}
                          lang={lang}
                        />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
