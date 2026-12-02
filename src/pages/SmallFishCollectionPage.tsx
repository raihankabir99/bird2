import React, { useState } from 'react';
import { ArrowRight, Eye, Heart, ShieldAlert, Sparkles, Thermometer, Waves } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { FISH_CATALOG, formatSar } from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';

export const SmallFishCollectionPage: React.FC = () => {
  const { lang, navigate, isWishlisted, toggleWishlist } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'livebearer' | 'tetra' | 'labyrinth'>('all');

  const filteredFish = FISH_CATALOG.filter((f) => {
    if (selectedCategory === 'all') return true;
    return f.category === selectedCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      {/* Header Banner */}
      <div className="bg-surface-container-low rounded-[32px] p-8 sm:p-12 border border-outline-variant/25 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            <Waves className="w-4 h-4 text-secondary" />
            <span>{lang === 'ar' ? 'أسماك الزينة الصغيرة' : 'Small Ornamental Fish Sanctuary'}</span>
          </span>
          <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary leading-tight">
            {lang === 'ar' ? 'عالم الأسماك الاستوائية وأحواض النانو' : 'Freshwater Aquatics & Nano Communities'}
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-2xl">
            {lang === 'ar'
              ? 'مجموعة مختارة بعناية من أسماك المولدات الحية، الأسراب المتناسقة، والأسماك السيامية مع إرشادات متكاملة للتوافق وجودة المياه في الأحساء.'
              : 'Hand-selected hardy livebearers, peaceful schooling tetras, and majestic labyrinth fish with verified water parameters and compatibility guides.'}
          </p>
        </div>
        <div className="lg:col-span-4 bg-primary/5 rounded-2xl p-6 border border-primary/10 space-y-3">
          <div className="flex items-center gap-2 text-primary font-bold text-sm">
            <ShieldAlert className="w-4 h-4 text-secondary shrink-0" />
            <span>{lang === 'ar' ? 'ضمان الصحة والسلامة' : 'Husbandry & Compatibility'}</span>
          </div>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            {lang === 'ar'
              ? 'جميع أسماكنا معتمدة، خالية من الأمراض، ومتاحة للاستلام المباشر أو التوصيل المبرد في الأحساء.'
              : 'All specimen are quarantined, disease-free, and matched with appropriate schooling and temperature requirements.'}
          </p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2.5 pb-2 border-b border-outline-variant/20">
        {[
          { key: 'all', en: 'All Species', ar: 'جميع الأنواع' },
          { key: 'livebearer', en: 'Livebearers (Guppy, Molly, Platy)', ar: 'مولدات حية (جوبي، مولي، بلاتي)' },
          { key: 'tetra', en: 'Schooling Tetras & Rasboras', ar: 'أسراب التترا والراسبورا' },
          { key: 'labyrinth', en: 'Labyrinth Fish (Betta)', ar: 'أسماك لابيرينث (بيتا)' },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setSelectedCategory(tab.key as any)}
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

      {/* Fish Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filteredFish.map((fish) => {
          const wishlisted = isWishlisted('bird', fish.id); // Reusing wishlist kind or distinct handling
          return (
            <div
              key={fish.id}
              className="bg-surface-container-lowest rounded-[32px] overflow-hidden border border-outline-variant/30 shadow-xs flex flex-col group hover:shadow-md transition-all"
            >
              <div className="relative aspect-[4/3] bg-surface-container overflow-hidden">
                <ResilientImage
                  src={fish.image}
                  alt={fish.name[lang]}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleWishlist('bird', fish.id);
                  }}
                  aria-label="Wishlist"
                  className={`absolute top-4 end-4 w-9 h-9 rounded-full flex items-center justify-center backdrop-md transition-colors cursor-pointer ${
                    wishlisted
                      ? 'bg-secondary text-on-secondary'
                      : 'bg-surface-container-lowest/80 text-primary hover:bg-surface-container-lowest'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
                </button>
                <div className="absolute bottom-3 start-3 bg-surface-container-lowest/90 backdrop-blur-sm px-3 py-1 rounded-full text-[11px] font-bold text-primary flex items-center gap-1">
                  <Thermometer className="w-3.5 h-3.5 text-secondary" />
                  <span>{fish.waterTemp[lang]}</span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <div className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider">
                    {fish.scientificName}
                  </div>
                  <h3 className="font-serif-display text-xl font-bold text-primary">
                    {fish.name[lang]}
                  </h3>
                  <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
                    {fish.shortDesc[lang]}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs bg-surface-container-low rounded-2xl p-3 border border-outline-variant/20">
                  <div>
                    <span className="text-on-surface-variant block">{lang === 'ar' ? 'الحجم البالغ' : 'Adult Size'}</span>
                    <span className="font-bold text-primary">{fish.adultSize[lang]}</span>
                  </div>
                  <div>
                    <span className="text-on-surface-variant block">{lang === 'ar' ? 'مستوى العناية' : 'Care Level'}</span>
                    <span className="font-bold text-primary">{fish.careLevel[lang]}</span>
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
    </div>
  );
};
