import React, { useState } from 'react';
import { ArrowRight, Leaf, Sparkles, Utensils } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS_CATALOG, formatSar } from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';

export const FoodNutritionPage: React.FC = () => {
  const { lang, navigate, addToCart } = useStore();
  const [tab, setTab] = useState<'all' | 'birds' | 'fish' | 'tortoises'>('all');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      {/* Banner */}
      <div className="bg-primary text-on-primary rounded-[32px] p-8 sm:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-4">
          <span className="inline-flex items-center gap-2 bg-tertiary-fixed/25 text-tertiary-fixed text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-lg">
            <Utensils className="w-4 h-4" />
            <span>{lang === 'ar' ? 'التغذية النباتية والعضوية المتخصصة' : 'Specialist Organic Nutrition'}</span>
          </span>
          <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            {lang === 'ar' ? 'التغذية السليمة لكل كائن حي' : 'Balanced Diets for Every Companion'}
          </h1>
          <p className="text-sm sm:text-base text-primary-fixed-dim leading-relaxed max-w-2xl">
            {lang === 'ar'
              ? 'حبوب عضوية معتمدة للطيور، رقائق متوازنة لأسماك الزينة، وألياف طبيعية نباتية مدعمة للكالسيوم للسلاحف البرية.'
              : 'Veterinary-formulated organic pellets for exotic parrots, premium floating flakes for freshwater fish, and high-fiber herbal diets for terrestrial tortoises.'}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2.5 pb-2 border-b border-outline-variant/20">
        {[
          { key: 'all', en: 'All Nutrition Categories', ar: 'جميع أقسام التغذية' },
          { key: 'birds', en: 'Bird Nutrition & Pellets', ar: 'تغذية الطيور والحبيبات العضوية' },
          { key: 'fish', en: 'Aquarium Fish Food', ar: 'أغذية أسماك الزينة' },
          { key: 'tortoises', en: 'Tortoise Herbal & Fiber Diets', ar: 'أغذية وألياف السلاحف البرية' },
        ].map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key as any)}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              tab === t.key
                ? 'bg-primary text-on-primary shadow-xs'
                : 'bg-surface-container hover:bg-surface-container-high text-on-surface-variant'
            }`}
          >
            {lang === 'ar' ? t.ar : t.en}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {PRODUCTS_CATALOG.filter((p) => p.category === 'food' || p.category === 'health').map((product) => (
          <div
            key={product.id}
            className="bg-surface-container-lowest rounded-[32px] overflow-hidden border border-outline-variant/30 shadow-xs flex flex-col group hover:shadow-md transition-all"
          >
            <div className="relative aspect-[4/3] bg-surface-container overflow-hidden">
              <ResilientImage
                src={product.image}
                alt={product.name[lang]}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-1.5">
                <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider">
                  {product.categoryLabel[lang]}
                </span>
                <h3 className="font-serif-display text-lg font-bold text-primary">
                  {product.name[lang]}
                </h3>
                <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
                  {product.shortDesc[lang]}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-outline-variant/20">
                <span className="text-lg font-extrabold text-primary tabular-nums">
                  {formatSar(product.price, lang)}
                </span>
                <button
                  type="button"
                  onClick={() => addToCart(product.id, 1)}
                  className="bg-primary hover:bg-primary-container text-on-primary font-bold px-5 py-2.5 rounded-full text-xs transition-colors cursor-pointer"
                >
                  {lang === 'ar' ? 'أضف للسلة' : 'Add to Bag'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
