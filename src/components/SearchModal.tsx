import React, { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  BIRDS_CATALOG,
  FISH_CATALOG,
  PRODUCTS_CATALOG,
  TORTOISE_CATALOG,
  formatSar,
} from '../data/catalog';
import { ResilientImage } from './ResilientImage';
import { ProductPriceDisplay } from './ProductPriceDisplay';

export const SearchModal: React.FC = () => {
  const { lang, searchOpen, setSearchOpen, navigate } = useStore();
  const [query, setQuery] = useState('');

  const { birds, fish, tortoises, products } = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        birds: BIRDS_CATALOG.slice(0, 2),
        fish: FISH_CATALOG.slice(0, 2),
        tortoises: TORTOISE_CATALOG.slice(0, 2),
        products: PRODUCTS_CATALOG.slice(0, 3),
      };
    }
    return {
      birds: BIRDS_CATALOG.filter(
        (b) =>
          b.name.en.toLowerCase().includes(q) ||
          b.name.ar.toLowerCase().includes(q) ||
          b.scientificName.toLowerCase().includes(q) ||
          b.shortDesc.en.toLowerCase().includes(q) ||
          b.shortDesc.ar.toLowerCase().includes(q)
      ),
      fish: FISH_CATALOG.filter(
        (f) =>
          f.name.en.toLowerCase().includes(q) ||
          f.name.ar.toLowerCase().includes(q) ||
          f.commonName.en.toLowerCase().includes(q) ||
          f.commonName.ar.toLowerCase().includes(q) ||
          f.scientificName.toLowerCase().includes(q) ||
          f.shortDesc.en.toLowerCase().includes(q) ||
          f.shortDesc.ar.toLowerCase().includes(q)
      ),
      tortoises: TORTOISE_CATALOG.filter(
        (t) =>
          t.name.en.toLowerCase().includes(q) ||
          t.name.ar.toLowerCase().includes(q) ||
          t.scientificName.toLowerCase().includes(q) ||
          t.shortDesc.en.toLowerCase().includes(q) ||
          t.shortDesc.ar.toLowerCase().includes(q)
      ),
      products: PRODUCTS_CATALOG.filter(
        (p) =>
          p.name.en.toLowerCase().includes(q) ||
          p.name.ar.toLowerCase().includes(q) ||
          p.categoryLabel.en.toLowerCase().includes(q) ||
          p.categoryLabel.ar.toLowerCase().includes(q) ||
          p.shortDesc.en.toLowerCase().includes(q) ||
          p.shortDesc.ar.toLowerCase().includes(q)
      ),
    };
  }, [query]);

  if (!searchOpen) return null;

  const hasResults =
    birds.length > 0 || fish.length > 0 || tortoises.length > 0 || products.length > 0;

  return (
    <div
      className="fixed inset-0 z-[70] bg-on-surface/55 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'ar' ? 'البحث في المتجر' : 'Search Store'}
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="bg-surface-container-lowest w-full max-w-2xl rounded-3xl shadow-2xl border border-outline-variant/30 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 sm:p-5 border-b border-outline-variant/25 flex items-center gap-3">
          <Search className="w-5 h-5 text-primary shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'ar'
                ? 'ابحث عن طائر، سمكة زينة، سلحفاة، قفص أو غذاء...'
                : 'Search Macaw, Guppy, Neon Tetra, Hermann’s Tortoise, Cage, Pellets...'
            }
            className="flex-1 bg-transparent text-on-surface placeholder:text-outline focus:outline-none text-sm sm:text-base"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label={lang === 'ar' ? 'إغلاق البحث' : 'Close search'}
            className="p-1.5 rounded-full hover:bg-surface-container text-on-surface-variant cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-5 space-y-6">
          {!hasResults ? (
            <div className="text-center py-10 text-sm text-on-surface-variant">
              {lang === 'ar'
                ? 'لم نعثر على نتائج مطابقة. جرب كلمات مثل «ماكاو»، «جوبي»، «سلحفاة»، أو «قفص».'
                : 'No matching companions or supplies found. Try "Macaw", "Tetra", "Tortoise", or "Pellets".'}
            </div>
          ) : (
            <>
              {birds.length > 0 && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                    <span>{lang === 'ar' ? 'الطيور الاستوائية' : 'Birds'}</span>
                    <button
                      type="button"
                      onClick={() => navigate('birds-collection')}
                      className="text-secondary hover:underline cursor-pointer"
                    >
                      {lang === 'ar' ? 'عرض الكل' : 'View All'}
                    </button>
                  </div>
                  <div className="space-y-1.5">
                    {birds.map((bird) => (
                      <button
                        key={bird.id}
                        type="button"
                        onClick={() => navigate('bird-details', { birdId: bird.id })}
                        className="w-full flex items-center justify-between gap-3 p-2.5 rounded-2xl hover:bg-surface-container-low transition-colors text-start cursor-pointer group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <ResilientImage
                            src={bird.image}
                            alt={bird.name[lang]}
                            className="w-12 h-12 rounded-xl object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-bold text-sm text-on-surface truncate">
                              {bird.name[lang]}
                            </p>
                            <p className="text-xs text-on-surface-variant truncate">
                              {bird.scientificName} · {bird.age[lang]}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-sm font-bold text-primary tabular-nums">
                            {formatSar(bird.price, lang)}
                          </span>
                          <ArrowRight
                            className={`w-4 h-4 text-outline group-hover:text-secondary ${
                              lang === 'ar' ? 'rotate-180' : ''
                            }`}
                          />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {fish.length > 0 && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                    <span>{lang === 'ar' ? 'أسماك الزينة الصغيرة' : 'Small Aquarium Fish'}</span>
                    <button
                      type="button"
                      onClick={() => navigate('small-fish-collection')}
                      className="text-secondary hover:underline cursor-pointer"
                    >
                      {lang === 'ar' ? 'عرض الكل' : 'View All'}
                    </button>
                  </div>
                  <div className="space-y-1.5">
                    {fish.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => navigate('fish-details', { fishId: item.id })}
                        className="w-full flex items-center justify-between gap-3 p-2.5 rounded-2xl hover:bg-surface-container-low transition-colors text-start cursor-pointer group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <ResilientImage
                            src={item.image}
                            alt={item.name[lang]}
                            className="w-12 h-12 rounded-xl object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-bold text-sm text-on-surface truncate">
                              {item.name[lang]}
                            </p>
                            <p className="text-xs text-on-surface-variant truncate">
                              {item.scientificName} · {item.minTankSize[lang]}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-[11px] font-bold text-primary bg-surface-container px-2.5 py-1 rounded-full">
                            {lang === 'ar' ? 'استفسار التوفر' : 'Inquire'}
                          </span>
                          <ArrowRight
                            className={`w-4 h-4 text-outline group-hover:text-secondary ${
                              lang === 'ar' ? 'rotate-180' : ''
                            }`}
                          />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {tortoises.length > 0 && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                    <span>{lang === 'ar' ? 'السلاحف البرية' : 'Terrestrial Tortoises'}</span>
                    <button
                      type="button"
                      onClick={() => navigate('tortoise-collection')}
                      className="text-secondary hover:underline cursor-pointer"
                    >
                      {lang === 'ar' ? 'عرض الكل' : 'View All'}
                    </button>
                  </div>
                  <div className="space-y-1.5">
                    {tortoises.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => navigate('tortoise-details', { tortoiseId: item.id })}
                        className="w-full flex items-center justify-between gap-3 p-2.5 rounded-2xl hover:bg-surface-container-low transition-colors text-start cursor-pointer group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <ResilientImage
                            src={item.image}
                            alt={item.name[lang]}
                            className="w-12 h-12 rounded-xl object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-bold text-sm text-on-surface truncate">
                              {item.name[lang]}
                            </p>
                            <p className="text-xs text-on-surface-variant truncate">
                              {item.scientificName} · {item.adultSize[lang]}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-[11px] font-bold text-primary bg-surface-container px-2.5 py-1 rounded-full">
                            {lang === 'ar' ? 'دليل وتوفر' : 'Care & Inquiry'}
                          </span>
                          <ArrowRight
                            className={`w-4 h-4 text-outline group-hover:text-secondary ${
                              lang === 'ar' ? 'rotate-180' : ''
                            }`}
                          />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {products.length > 0 && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                    <span>{lang === 'ar' ? 'الموائل والتغذية والمستلزمات' : 'Supplies, Habitats & Nutrition'}</span>
                    <button
                      type="button"
                      onClick={() => navigate('shop-all')}
                      className="text-secondary hover:underline cursor-pointer"
                    >
                      {lang === 'ar' ? 'تصفح المتجر' : 'Shop All'}
                    </button>
                  </div>
                  <div className="space-y-1.5">
                    {products.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => navigate('product-details', { productId: product.id })}
                        className="w-full flex items-center justify-between gap-3 p-2.5 rounded-2xl hover:bg-surface-container-low transition-colors text-start cursor-pointer group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <ResilientImage
                            src={product.image}
                            alt={product.name[lang]}
                            className="w-12 h-12 rounded-xl object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-bold text-sm text-on-surface truncate">
                              {product.name[lang]}
                            </p>
                            <p className="text-xs text-on-surface-variant truncate">
                              {product.categoryLabel[lang]}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <ProductPriceDisplay
                            price={product.price}
                            lang={lang}
                          />
                          <ArrowRight
                            className={`w-4 h-4 text-outline group-hover:text-secondary ${
                              lang === 'ar' ? 'rotate-180' : ''
                            }`}
                          />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
