import React, { useEffect, useMemo, useState } from 'react';
import {
  Eye,
  Heart,
  MessageCircle,
  RotateCcw,
  ShoppingBag,
  SlidersHorizontal,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS_CATALOG, buildWhatsAppUrl, formatSar } from '../data/catalog';
import { ProductCategory } from '../types';
import { ResilientImage } from '../components/ResilientImage';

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

  const [selectedCategories, setSelectedCategories] = useState<ProductCategory[]>(() =>
    shopCategoryFilter === 'all' ? [] : [shopCategoryFilter]
  );
  const [maxPrice, setMaxPrice] = useState<number>(1500);
  const [sameDayOnly, setSameDayOnly] = useState<boolean>(false);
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
    setSelectedCategories([]);
    setMaxPrice(1500);
    setSameDayOnly(false);
    setQuickTab('all');
    setSortBy('featured');
  };

  const filteredProducts = useMemo(() => {
    const list = PRODUCTS_CATALOG.filter((p) => {
      if (selectedCategories.length > 0 && !selectedCategories.includes(p.category)) {
        return false;
      }
      if (p.price > maxPrice) return false;
      if (sameDayOnly && !p.sameDayDelivery) return false;
      if (quickTab === 'best-seller' && p.badge !== 'best-seller') return false;
      if (quickTab === 'new' && p.badge !== 'new') return false;
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  }, [selectedCategories, maxPrice, sameDayOnly, quickTab, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline-variant/25 pb-8">
        <div className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            {lang === 'ar'
              ? 'مستلزمات العناية الفاخرة بالطيور'
              : 'Curated Habitats, Nutrition & Care'}
          </span>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-bold text-primary">
            {lang === 'ar' ? 'تصفح المتجر الشامل' : 'Shop All Avian Supplies'}
          </h1>
        </div>
        <p className="text-sm font-semibold text-on-surface-variant tabular-nums">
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

            {/* Category checkboxes */}
            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                {lang === 'ar' ? 'الأقسام' : 'Categories'}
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
                <span className="uppercase tracking-wider text-on-surface-variant">
                  {lang === 'ar' ? 'الحد الأقصى للسعر' : 'Max Price'}
                </span>
                <span className="text-primary tabular-nums">{formatSar(maxPrice, lang)}</span>
              </div>
              <input
                type="range"
                min={80}
                max={1500}
                step={20}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-secondary cursor-pointer"
              />
            </div>

            {/* Same-day toggle */}
            <div className="pt-2 border-t border-outline-variant/20">
              <label className="flex items-center justify-between text-sm font-medium text-on-surface cursor-pointer">
                <span>{lang === 'ar' ? 'توصيل نفس اليوم بالأحساء' : 'Same-Day Al Ahsa'}</span>
                <input
                  type="checkbox"
                  checked={sameDayOnly}
                  onChange={(e) => setSameDayOnly(e.target.checked)}
                  className="w-4 h-4 accent-primary cursor-pointer"
                />
              </label>
            </div>
          </div>

          {/* Avian Nutritionist Consultation Card */}
          <div className="bg-primary text-on-primary rounded-3xl p-6 space-y-3">
            <h3 className="font-serif-display text-xl font-bold">
              {lang === 'ar' ? 'تحتاج توصية تغذية أو قفص؟' : 'Need Habitat or Diet Advice?'}
            </h3>
            <p className="text-xs text-primary-fixed-dim leading-relaxed">
              {lang === 'ar'
                ? 'أرسل نوع طائرك لخبرائنا في الهفوف وسنقترح لك المقاس والغذاء الأنسب.'
                : 'Message our Al Hofuf specialists with your bird’s species for tailored cage & pellet recommendations.'}
            </p>
            <a
              href={buildWhatsAppUrl(
                'Hello Bird Lovers! Could you recommend the best cage size and organic food for my parrot?'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary-container text-on-secondary text-xs font-bold px-4 py-2.5 rounded-xl transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{lang === 'ar' ? 'استشر خبيرنا عبر واتساب' : 'Ask an Avian Specialist'}</span>
            </a>
          </div>
        </aside>

        {/* Main Grid Area */}
        <div className="lg:col-span-9 space-y-6">
          {/* Quick Tabs + Sort */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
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
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer ${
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
              className="bg-surface-container-low border border-outline-variant/40 rounded-xl px-3.5 py-2 text-xs font-bold text-primary focus:outline-none focus:border-primary cursor-pointer"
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
            <div className="bg-surface-container-low rounded-3xl p-12 text-center space-y-4">
              <p className="font-serif-display text-2xl font-bold text-primary">
                {lang === 'ar' ? 'لا توجد منتجات تطابق التصفية الحالية' : 'No supplies match your active filters'}
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="bg-primary text-on-primary px-6 py-2.5 rounded-full text-xs font-bold cursor-pointer"
              >
                {lang === 'ar' ? 'عرض جميع المنتجات' : 'Show All Supplies'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => {
                const saved = isWishlisted('product', product.id);
                return (
                  <article
                    key={product.id}
                    className="bg-surface-container-lowest rounded-3xl overflow-hidden border border-outline-variant/25 shadow-sm hover:shadow-md transition-shadow flex flex-col"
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
                        <span className="absolute top-3 start-3 bg-surface-container-lowest/95 text-primary text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-xs">
                          {product.badgeLabel[lang]}
                        </span>
                      )}

                      <div className="absolute top-3 end-3 flex flex-col gap-1.5">
                        <button
                          type="button"
                          onClick={() => toggleWishlist('product', product.id)}
                          aria-label={lang === 'ar' ? 'حفظ في المفضلة' : 'Save to Wishlist'}
                          className="w-8 h-8 rounded-full bg-surface-container-lowest/95 flex items-center justify-center shadow-xs cursor-pointer"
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
                          className="w-8 h-8 rounded-full bg-surface-container-lowest/95 flex items-center justify-center shadow-xs text-primary cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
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
                          <h2 className="font-serif-display text-lg font-bold text-primary group-hover:text-secondary transition-colors">
                            {product.name[lang]}
                          </h2>
                        </button>
                        <p className="text-xs text-on-surface-variant mt-1.5 line-clamp-2 leading-relaxed">
                          {product.shortDesc[lang]}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-outline-variant/20 flex items-center justify-between gap-2">
                        <div className="flex items-baseline gap-2">
                          <span className="text-base font-extrabold text-primary tabular-nums">
                            {formatSar(product.price, lang)}
                          </span>
                          {product.originalPrice && (
                            <span className="text-xs text-outline line-through tabular-nums">
                              {formatSar(product.originalPrice, lang)}
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => addToCart(product.id, 1)}
                          className="px-3.5 py-2 rounded-xl bg-primary hover:bg-primary-container text-on-primary text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>{lang === 'ar' ? 'أضف للسلة' : 'Add to Cart'}</span>
                        </button>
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
