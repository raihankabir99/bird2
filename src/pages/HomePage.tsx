import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  Heart,
  MapPin,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Sun,
  Truck,
  Waves,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useStore } from '../context/StoreContext';
import {
  ASSETS,
  BIRDS_CATALOG,
  FISH_CATALOG,
  PRODUCTS_CATALOG,
  TESTIMONIALS,
  TORTOISE_CATALOG,
  buildWhatsAppUrl,
  formatSar,
} from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';
import { ProductPriceDisplay, AddProductButton } from '../components/ProductPriceDisplay';

export const HomePage: React.FC = () => {
  const {
    lang,
    navigate,
    addToCart,
    isWishlisted,
    toggleWishlist,
    setQuickViewProductId,
  } = useStore();

  const [featuredTab, setFeaturedTab] = useState<'all' | 'nutrition' | 'habitats'>('all');
  const [birdOffset, setBirdOffset] = useState(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) return;

    const interval = setInterval(() => {
      setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isHovered, testimonialIdx]);

  const featuredProducts = PRODUCTS_CATALOG.filter((p) => {
    if (featuredTab === 'nutrition') return p.category === 'food' || p.category === 'health';
    if (featuredTab === 'habitats') return p.category === 'cages' || p.category === 'perches' || p.category === 'toys';
    return true;
  }).slice(0, 4);

  const visibleBirds = [
    BIRDS_CATALOG[birdOffset % BIRDS_CATALOG.length],
    BIRDS_CATALOG[(birdOffset + 1) % BIRDS_CATALOG.length],
    BIRDS_CATALOG[(birdOffset + 2) % BIRDS_CATALOG.length],
  ];

  const featuredFish = FISH_CATALOG.slice(0, 3);
  const activeTestimonial = TESTIMONIALS[testimonialIdx % TESTIMONIALS.length];

  return (
    <div className="space-y-12 sm:space-y-24 pb-12 sm:pb-20">
      {/* 1. Split Hero */}
      <section className="max-w-7xl mx-auto px-0 sm:px-6 lg:px-8 pt-0 sm:pt-10">
        <div className="relative bg-surface-container-low rounded-3xl sm:rounded-[32px] p-0 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border border-outline-variant/25 overflow-hidden min-h-0">
          {/* Mobile-only hero background image */}
          <div className="lg:hidden absolute inset-0 m-0 p-0" aria-hidden="true">
            <ResilientImage
              src={ASSETS.scarletMacaw}
              priority
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/95 via-surface-container-lowest/75 to-surface-container-lowest/30" />
          </div>
          <div className="lg:col-span-6 space-y-4 sm:space-y-6 relative z-10 p-4 sm:p-0">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              {lang === 'ar'
                ? 'الطيور · أسماك الزينة · السلاحف البرية · الهفوف'
                : 'Birds · Small Fish · Tortoises · Al Hofuf'}
            </span>

            <h1 className="font-display-lg text-primary">
              {lang === 'ar' ? (
                <>
                  رفقاء بألوان استوائية..{' '}
                  <span className="text-secondary italic font-normal">عناية تبدأ من الهفوف.</span>
                </>
              ) : (
                <>
                  Exotic Companions,{' '}
                  <span className="text-secondary italic font-normal">Curated with Care.</span>
                </>
              )}
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-on-surface-variant leading-relaxed max-w-xl">
              {lang === 'ar'
                ? 'متجرك المتخصص في الهفوف للطيور الأليفة، أسماك الزينة الصغيرة، والسلاحف البرية—مع تغذية متوازنة وإرشادات رعاية دقيقة لكل فصيلة.'
                : 'Al Hofuf’s specialist store for exotic parrots, peaceful freshwater aquarium fish, and terrestrial tortoises—paired with tailored habitats, nutrition, and honest husbandry guidance.'}
            </p>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-0.5 sm:pt-1">
              <button
                type="button"
                data-path="shop-all"
                onClick={() => navigate('shop-all')}
                className="bg-secondary hover:bg-secondary-container text-on-secondary font-bold px-7 py-3.5 rounded-full inline-flex items-center gap-2 transition-colors shadow-sm cursor-pointer"
              >
                <span>{lang === 'ar' ? 'تسوق المستلزمات' : 'Shop Supplies'}</span>
                <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
              </button>

              <button
                type="button"
                data-path="birds-collection"
                onClick={() => navigate('birds-collection')}
                className="bg-surface-container-lowest hover:bg-surface-container text-primary border border-primary/25 font-bold px-5 py-3.5 rounded-full inline-flex items-center gap-2 transition-colors cursor-pointer text-sm"
              >
                <span>{lang === 'ar' ? 'الطيور' : 'Birds'}</span>
              </button>

              <button
                type="button"
                data-path="small-fish-collection"
                onClick={() => navigate('small-fish-collection')}
                className="bg-surface-container-lowest hover:bg-surface-container text-primary border border-primary/25 font-bold px-5 py-3.5 rounded-full inline-flex items-center gap-2 transition-colors cursor-pointer text-sm"
              >
                <span>{lang === 'ar' ? 'أسماك الزينة' : 'Small Fish'}</span>
              </button>

              <button
                type="button"
                data-path="tortoise-collection"
                onClick={() => navigate('tortoise-collection')}
                className="bg-surface-container-lowest hover:bg-surface-container text-primary border border-primary/25 font-bold px-5 py-3.5 rounded-full inline-flex items-center gap-2 transition-colors cursor-pointer text-sm"
              >
                <span>{lang === 'ar' ? 'السلاحف' : 'Tortoises'}</span>
              </button>
            </div>

            <div className="pt-3 sm:pt-4 border-t border-outline-variant/25 grid grid-cols-3 gap-3 sm:gap-4 max-w-lg">
              <div>
                <p className="text-lg sm:text-xl font-serif-display font-bold text-primary">
                  {lang === 'ar' ? '3 تخصصات' : '3 Specialties'}
                </p>
                <p className="text-xs text-on-surface-variant">
                  {lang === 'ar' ? 'طيور · أسماك · سلاحف' : 'Birds · Fish · Tortoises'}
                </p>
              </div>
              <div>
                <p className="text-lg sm:text-xl font-serif-display font-bold text-primary">
                  {lang === 'ar' ? 'رعاية دقيقة' : 'Care First'}
                </p>
                <p className="text-xs text-on-surface-variant">
                  {lang === 'ar' ? 'مواصفات دقيقة لكل فصيلة' : 'Species-specific specs'}
                </p>
              </div>
              <div>
                <p className="text-lg sm:text-xl font-serif-display font-bold text-primary">
                  {lang === 'ar' ? 'الهفوف' : 'Al Hofuf'}
                </p>
                <p className="text-xs text-on-surface-variant">
                  {lang === 'ar' ? 'استلام بالفرع وتوصيل محلي' : 'Pickup & local courier'}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 hidden lg:block m-0 p-0">
            <div className="relative rounded-[28px] overflow-hidden aspect-[4/4.4] bg-surface-container shadow-lg m-0 p-0">
              <ResilientImage
                src={ASSETS.scarletMacaw}
                priority
                sizes="(max-width: 1024px) 92vw, 560px"
                alt={lang === 'ar' ? 'سكارليت ماكاو استوائي' : 'Hand-raised Scarlet Macaw'}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-4 bottom-4 bg-surface-container-lowest/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 border border-outline-variant/25">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                    {lang === 'ar' ? 'وصول مميز في الحضانة' : 'Featured Nursery Arrival'}
                  </p>
                  <p className="font-serif-display text-lg font-bold text-primary truncate">
                    {lang === 'ar' ? 'سكارليت ماكاو · 8 أشهر' : 'Scarlet Macaw · 8 Months'}
                  </p>
                  <p className="text-xs text-on-surface-variant tabular-nums">
                    {formatSar(6500, lang)} · {lang === 'ar' ? 'فحص DNA' : 'DNA Sexed'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('bird-details', { birdId: 'scarlet-macaw' })}
                  className="shrink-0 px-4 py-2.5 rounded-xl bg-primary text-on-primary text-xs font-bold hover:bg-primary-container transition-colors cursor-pointer"
                >
                  {lang === 'ar' ? 'التفاصيل' : 'View Details'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Marquee Strip */}
      <div className="bg-primary text-on-primary py-3.5 overflow-hidden border-y border-primary-container">
        <div className="flex whitespace-nowrap w-max animate-marquee text-xs sm:text-sm font-semibold tracking-wide">
          {[0, 1].map((loop) => (
            <div key={loop} className="flex items-center gap-8 px-4">
              <span>
                {lang === 'ar' ? 'ببغاوات وطيور زينة مرباة بعناية' : 'Hand-Raised Exotic Parrots'}
              </span>
              <span className="text-tertiary-fixed">·</span>
              <span>
                {lang === 'ar' ? 'أسماك أحواض عذبة وإرشادات التوافق' : 'Peaceful Freshwater Fish & Compatibility Guides'}
              </span>
              <span className="text-tertiary-fixed">·</span>
              <span>
                {lang === 'ar' ? 'سلاحف هيرمان وسولكاتا بمتطلبات UVB' : 'Hermann’s & Sulcata Tortoise Husbandry'}
              </span>
              <span className="text-tertiary-fixed">·</span>
              <span>
                {lang === 'ar' ? 'مستلزمات وموائل وأغذية في الهفوف والأحساء' : 'Curated Habitats & Nutrition in Al Hofuf, Al Ahsa'}
              </span>
              <span className="text-tertiary-fixed">·</span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Bento Shop by Category (Accurate Animal Images!) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary mb-2">
              {lang === 'ar' ? 'تصفح حسب الفصيلة' : 'Browse by Species'}
            </p>
            <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-primary">
              {lang === 'ar' ? 'تسوق حسب فئة الرفيق' : 'Shop by Companion Category'}
            </h2>
          </div>
          <button
            type="button"
            data-path="shop-all"
            onClick={() => navigate('shop-all')}
            className="text-sm font-bold text-primary hover:text-secondary inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>{lang === 'ar' ? 'تصفح جميع المستلزمات' : 'Shop All Supplies'}</span>
            <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Birds tile */}
          <button
            type="button"
            onClick={() => navigate('birds-collection')}
            className="md:col-span-6 group relative rounded-3xl overflow-hidden aspect-[4/3] bg-primary text-start cursor-pointer shadow-sm"
          >
            <ResilientImage
              src={ASSETS.africanGrey}
              alt={lang === 'ar' ? 'الببغاوات والطيور النادرة' : 'Exotic Parrots & Birds'}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/25 to-transparent p-7 flex flex-col justify-end text-on-primary">
              <span className="text-xs font-bold uppercase tracking-widest text-tertiary-fixed">
                {lang === 'ar' ? '8 فصائل مرباة يدوياً' : '8 Hand-Raised Species'}
              </span>
              <h3 className="font-serif-display text-2xl sm:text-3xl font-bold mt-1">
                {lang === 'ar' ? 'الببغاوات والطيور الاستوائية' : 'Birds & Exotic Parrots'}
              </h3>
            </div>
          </button>

          {/* Right column: Small Aquarium Fish + Terrestrial Tortoises + Accessories/Nutrition */}
          <div className="md:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <button
              type="button"
              onClick={() => navigate('small-fish-collection')}
              className="group relative rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-auto bg-surface-container-low text-start cursor-pointer shadow-sm"
            >
              <ResilientImage
                src={ASSETS.fishNeonTetra}
                alt={lang === 'ar' ? 'أسماك الزينة الصغيرة' : 'Small Aquarium Fish'}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-on-surface/85 via-on-surface/20 to-transparent p-5 flex flex-col justify-end text-on-primary">
                <span className="text-[11px] font-bold uppercase tracking-widest text-tertiary-fixed">
                  {lang === 'ar' ? '6 أنواع عذبة' : '6 Freshwater Species'}
                </span>
                <h3 className="font-serif-display text-xl font-bold mt-0.5">
                  {lang === 'ar' ? 'أسماك الزينة الصغيرة' : 'Small Aquarium Fish'}
                </h3>
                <p className="text-xs text-surface-container-low/90 mt-0.5">
                  {lang === 'ar' ? 'جوبي، تترا، بلاتي، مولي وبيتا' : 'Guppies, Tetras, Platies, Bettas'}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('tortoise-collection')}
              className="group relative rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-auto bg-surface-container-low text-start cursor-pointer shadow-sm"
            >
              <ResilientImage
                src={ASSETS.tortoiseHermanns}
                alt={lang === 'ar' ? 'السلاحف البرية' : 'Terrestrial Tortoises'}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-on-surface/85 via-on-surface/20 to-transparent p-5 flex flex-col justify-end text-on-primary">
                <span className="text-[11px] font-bold uppercase tracking-widest text-tertiary-fixed">
                  {lang === 'ar' ? 'هيرمان وسولكاتا' : 'Hermann’s & Sulcata'}
                </span>
                <h3 className="font-serif-display text-xl font-bold mt-0.5">
                  {lang === 'ar' ? 'السلاحف البرية' : 'Terrestrial Tortoises'}
                </h3>
                <p className="text-xs text-surface-container-low/90 mt-0.5">
                  {lang === 'ar' ? 'إرشادات UVB، التدفئة والغذاء' : 'UVB, Heating & Diet'}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('accessories')}
              className="sm:col-span-2 bg-tertiary-fixed/45 hover:bg-tertiary-fixed/65 transition-colors rounded-3xl p-6 flex items-center justify-between gap-4 text-start cursor-pointer border border-tertiary-fixed-dim/30"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-tertiary">
                  {lang === 'ar' ? 'التغذية والموائل والمعدات' : 'Food, Habitats & Equipment'}
                </p>
                <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-primary mt-1">
                  {lang === 'ar'
                    ? 'الأقفاص والتغذية وتجهيزات الأحواض والسلاحف'
                    : 'Aviaries, Diets & Species Gear'}
                </h3>
              </div>
              <div className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0">
                <ArrowRight className={`w-5 h-5 ${lang === 'ar' ? 'rotate-180' : ''}`} />
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* 4. Featured Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary mb-2">
              {lang === 'ar' ? 'مختارات متوفرة للطلب المباشر' : 'Available to Order'}
            </p>
            <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-primary">
              {lang === 'ar' ? 'المستلزمات والتغذية المميزة' : 'Featured Supplies & Nutrition'}
            </h2>
          </div>

          <div className="flex items-center gap-2 bg-surface-container-low p-1 rounded-full border border-outline-variant/25">
            {(
              [
                { id: 'all', en: 'All', ar: 'الكل' },
                { id: 'nutrition', en: 'Food', ar: 'التغذية' },
                { id: 'habitats', en: 'Cages', ar: 'الأقفاص' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFeaturedTab(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  featuredTab === tab.id
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {lang === 'ar' ? tab.ar : tab.en}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {featuredProducts.map((product) => {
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
                      className="w-10 h-10 rounded-full bg-surface-container-lowest/95 hover:bg-surface flex items-center justify-center shadow-xs cursor-pointer"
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
                      className="w-10 h-10 rounded-full bg-surface-container-lowest/95 hover:bg-surface flex items-center justify-center shadow-xs text-primary cursor-pointer"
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
                      <h3 className="font-serif-display text-base sm:text-lg font-bold text-on-surface group-hover:text-secondary transition-colors leading-snug line-clamp-2">
                        {product.name[lang]}
                      </h3>
                    </button>
                    <p className="hidden sm:line-clamp-2 text-xs text-on-surface-variant mt-1.5">
                      {product.shortDesc[lang]}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-outline-variant/20">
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
      </section>

      {/* 5. Meet the Birds Carousel */}
      <section className="bg-surface-container-low py-12 sm:py-16 border-y border-outline-variant/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary mb-2">
                {lang === 'ar' ? 'حضانة الهفوف للطيور' : 'Al Hofuf Avian Nursery'}
              </p>
              <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-primary">
                {lang === 'ar' ? 'تعرّف على ببغاواتنا المرباة يدوياً' : 'Meet Our Hand-Raised Parrots'}
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  setBirdOffset((prev) => (prev - 1 + BIRDS_CATALOG.length) % BIRDS_CATALOG.length)
                }
                aria-label={lang === 'ar' ? 'السابق' : 'Previous Bird'}
                className="w-11 h-11 rounded-full bg-surface-container-lowest border border-outline-variant/40 flex items-center justify-center text-primary hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
              >
                <ArrowLeft className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
              </button>
              <button
                type="button"
                onClick={() => setBirdOffset((prev) => (prev + 1) % BIRDS_CATALOG.length)}
                aria-label={lang === 'ar' ? 'التالي' : 'Next Bird'}
                className="w-11 h-11 rounded-full bg-surface-container-lowest border border-outline-variant/40 flex items-center justify-center text-primary hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
              >
                <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleBirds.map((bird) => {
              const saved = isWishlisted('bird', bird.id);
              return (
                <article
                  key={bird.id}
                  className="bg-surface-container-lowest rounded-3xl overflow-hidden border border-outline-variant/25 shadow-sm flex flex-col"
                >
                  <div className="relative aspect-[4/4.2] bg-surface-container overflow-hidden">
                    <ResilientImage
                      src={bird.image}
                      alt={bird.name[lang]}
                      className={`w-full h-full object-cover ${bird.imageFocus || 'object-center'}`}
                    />
                    {bird.badge && (
                      <span className="absolute top-3.5 start-3.5 bg-primary/90 text-on-primary text-[11px] font-bold px-3 py-1 rounded-lg">
                        {bird.badge[lang]}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => toggleWishlist('bird', bird.id)}
                      aria-label={lang === 'ar' ? 'حفظ الطائر' : 'Save Parrot'}
                      className="absolute top-3.5 end-3.5 w-9 h-9 rounded-full bg-surface-container-lowest/95 flex items-center justify-center cursor-pointer shadow-xs"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          saved ? 'fill-secondary text-secondary' : 'text-on-surface-variant'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="font-serif-display text-2xl font-bold text-primary">
                        {bird.name[lang]}
                      </h3>
                      <p className="text-xs text-on-surface-variant mt-0.5">
                        {bird.scientificName} · {bird.age[lang]}
                      </p>

                      <p className="text-sm text-on-surface-variant mt-3 line-clamp-3 leading-relaxed">
                        {bird.shortDesc[lang]}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-outline-variant/20 flex items-center justify-between gap-2">
                      <ProductPriceDisplay
                        price={bird.price}
                        lang={lang}
                      />
                      <button
                        type="button"
                        onClick={() => navigate('bird-details', { birdId: bird.id })}
                        className="text-xs font-bold text-primary hover:text-secondary inline-flex items-center gap-1 cursor-pointer group whitespace-nowrap"
                      >
                        <span>{lang === 'ar' ? 'عرض الملف' : 'View Profile'}</span>
                        <ArrowRight className={`w-3.5 h-3.5 ${lang === 'ar' ? 'rotate-180' : ''} group-hover:translate-x-0.5 transition-transform`} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5b. Featured Small Fish & Terrestrial Tortoises Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Small Aquarium Fish Row */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-secondary mb-1.5">
                <Waves className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'أحواض المياه العذبة' : 'Freshwater Aquatics'}</span>
              </span>
              <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-primary">
                {lang === 'ar' ? 'أسماك الزينة الصغيرة' : 'Small Aquarium Fish'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('small-fish-collection')}
              className="text-sm font-bold text-primary hover:text-secondary inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>{lang === 'ar' ? 'استعرض الأنواع الستة' : 'Explore All 6 Fish Species'}</span>
              <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredFish.map((fish) => {
              const saved = isWishlisted('fish', fish.id);
              return (
                <article
                  key={fish.id}
                  className="bg-surface-container-lowest rounded-3xl overflow-hidden border border-outline-variant/25 shadow-sm flex flex-col group hover:shadow-md transition-shadow"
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
                      onClick={() => toggleWishlist('fish', fish.id)}
                      aria-label={lang === 'ar' ? 'حفظ السمكة' : 'Save Fish'}
                      className="absolute top-3.5 end-3.5 w-9 h-9 rounded-full bg-surface-container-lowest/95 flex items-center justify-center cursor-pointer shadow-xs"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          saved ? 'fill-secondary text-secondary' : 'text-on-surface-variant'
                        }`}
                      />
                    </button>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <p className="text-[11px] font-semibold italic text-on-surface-variant">
                        {fish.scientificName} · {fish.minTankSize[lang]}
                      </p>
                      <h3 className="font-serif-display text-xl font-bold text-primary mt-0.5">
                        {fish.name[lang]}
                      </h3>
                      <p className="text-xs text-on-surface-variant mt-1.5 line-clamp-3 leading-relaxed">
                        {fish.shortDesc[lang]}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate('fish-details', { fishId: fish.id })}
                      className="text-xs font-bold text-secondary hover:underline inline-flex items-center gap-1 cursor-pointer pt-2 border-t border-outline-variant/20"
                    >
                      <span>{lang === 'ar' ? 'معايير المياه والتوافق' : 'Water Specs & Compatibility'}</span>
                      <ArrowRight className={`w-3.5 h-3.5 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Terrestrial Tortoises Row */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-secondary mb-1.5">
                <Sun className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'موائل السلاحف البرية' : 'Terrestrial Husbandry'}</span>
              </span>
              <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-primary">
                {lang === 'ar' ? 'السلاحف البرية' : 'Terrestrial Tortoises'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('tortoise-collection')}
              className="text-sm font-bold text-primary hover:text-secondary inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>{lang === 'ar' ? 'دليل السلاحف الكامل' : 'View Tortoise Care Guides'}</span>
              <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {TORTOISE_CATALOG.map((tortoise) => {
              const saved = isWishlisted('tortoise', tortoise.id);
              return (
                <article
                  key={tortoise.id}
                  className="bg-surface-container-lowest rounded-3xl overflow-hidden border border-outline-variant/25 shadow-sm flex flex-col sm:flex-row group hover:shadow-md transition-shadow"
                >
                  <div className="relative sm:w-5/12 aspect-[4/3] sm:aspect-auto bg-surface-container overflow-hidden">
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
                      onClick={() => toggleWishlist('tortoise', tortoise.id)}
                      aria-label={lang === 'ar' ? 'حفظ السلحفاة' : 'Save Tortoise'}
                      className="absolute top-3 end-3 w-8 h-8 rounded-full bg-surface-container-lowest/95 flex items-center justify-center cursor-pointer shadow-xs"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          saved ? 'fill-secondary text-secondary' : 'text-on-surface-variant'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="sm:w-7/12 p-6 flex flex-col justify-between space-y-4">
                    <div>
                      <p className="text-[11px] font-semibold italic text-on-surface-variant">
                        {tortoise.scientificName} · {tortoise.adultSize[lang]}
                      </p>
                      <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-primary mt-0.5">
                        {tortoise.name[lang]}
                      </h3>
                      <p className="text-xs sm:text-sm text-on-surface-variant mt-2 line-clamp-2 leading-relaxed">
                        {tortoise.shortDesc[lang]}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate('tortoise-details', { tortoiseId: tortoise.id })}
                      className="text-xs font-bold text-secondary hover:underline inline-flex items-center gap-1 cursor-pointer pt-2 border-t border-outline-variant/20"
                    >
                      <span>{lang === 'ar' ? 'UVB ودرجات الحرارة والغذاء' : 'UVB, Basking & Diet Specs'}</span>
                      <ArrowRight className={`w-3.5 h-3.5 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Brand Story Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-center">
            <div className="col-span-7 rounded-3xl overflow-hidden aspect-[3/4] shadow-md">
              <ResilientImage
                src={ASSETS.boutiqueInterior}
                alt={lang === 'ar' ? 'داخل بوتيك كوزي نيست بالهفوف' : 'CozyNest Boutique Al Hofuf'}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-5 space-y-4">
              <div className="rounded-3xl overflow-hidden aspect-square shadow-md">
                <ResilientImage
                  src={ASSETS.sunConure}
                  alt={lang === 'ar' ? 'صن كونور مربى يدوياً' : 'Hand-raised Sun Conure'}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-primary text-on-primary rounded-2xl p-5">
                <p className="font-serif-display text-lg font-bold text-tertiary-fixed">
                  {lang === 'ar' ? 'بوتيك الأحساء' : 'Al Hofuf Oasis'}
                </p>
                <p className="text-xs text-primary-fixed-dim mt-1">
                  {lang === 'ar'
                    ? 'رعاية متخصصة للطيور، أسماك الزينة، والسلاحف البرية'
                    : 'Dedicated care for birds, small aquarium fish, and tortoises'}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              {lang === 'ar' ? 'رسالتنا في الأحساء' : 'Our Sanctuary Ethos'}
            </span>
            <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-primary leading-tight">
              {lang === 'ar'
                ? 'رعاية واعية تبدأ بالفهم والصبر'
                : 'Thoughtful Care, Rooted in Understanding'}
            </h2>
            <p className="text-base text-on-surface-variant leading-relaxed">
              {lang === 'ar'
                ? 'في قلب الهفوف، نركز حصرياً على ثلاث فصائل نعرف متطلباتها بدقة: الطيور الأليفة، أسماك الزينة الصغيرة، والسلاحف البرية—مع تقديم معلومات توافق صريحة حول حجم الحوض، إضاءة UVB، والتغذية السليمة.'
                : 'In Al Hofuf, we specialize exclusively in three companion worlds we know deeply—birds, small ornamental fish, and terrestrial tortoises—offering transparent guidance on tank compatibility, UVB requirements, and species-specific nutrition.'}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                data-path="about-us"
                onClick={() => navigate('about-us')}
                className="bg-primary hover:bg-primary-container text-on-primary font-bold px-6 py-3 rounded-full inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>{lang === 'ar' ? 'اقرأ قصتنا' : 'Read Our Story'}</span>
                <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
              </button>
              <button
                type="button"
                data-path="pet-care"
                onClick={() => navigate('pet-care')}
                className="bg-surface-container-low hover:bg-surface-container text-primary border border-outline-variant/40 font-bold px-6 py-3 rounded-full inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-secondary" />
                <span>{lang === 'ar' ? 'مركز الرعاية' : 'Pet Care Center'}</span>
              </button>
              <button
                type="button"
                data-path="customer-care"
                onClick={() => navigate('customer-care')}
                className="bg-surface-container-low hover:bg-surface-container text-primary border border-outline-variant/40 font-bold px-6 py-3 rounded-full inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>{lang === 'ar' ? 'بوابة الرعاية واليوميات' : 'Care Portal & Journal'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. 4 Benefit Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Compass,
              enTitle: 'Three Focused Specialties',
              arTitle: 'ثلاثة تخصصات مركزة',
              enDesc: 'Dedicated exclusively to exotic birds, small freshwater fish, and terrestrial tortoises.',
              arDesc: 'نركز حصرياً على الطيور الأليفة، أسماك الزينة الصغيرة، والسلاحف البرية.',
            },
            {
              icon: ShieldCheck,
              enTitle: 'Honest Compatibility Notes',
              arTitle: 'إرشادات توافق صريحة',
              enDesc: 'Clear tank sizing, schooling minimums, Betta solo care, and Sulcata outdoor space needs.',
              arDesc: 'ملاحظات دقيقة حول أحجام الأحواض، الأسراب، عزل البيتا، ومساحة السولكاتا.',
            },
            {
              icon: Sparkles,
              enTitle: 'Clean Diets & Safe Gear',
              arTitle: 'تغذية نقية وخامات آمنة',
              enDesc: 'Dye-free organic avian pellets, natural Java wood perches, and lead-free hardware.',
              arDesc: 'حبيبات عضوية خالية من الألوان الصناعية وأخشاب ومعادن آمنة.',
            },
            {
              icon: Truck,
              enTitle: 'Al Hofuf Pickup & Courier',
              arTitle: 'استلام وتوصيل في الأحساء',
              enDesc: 'In-person companion pickup in Al Hofuf plus local courier on stocked supplies.',
              arDesc: 'معاينة واستلام الكائنات الحية في الهفوف مع توصيل محلي للمستلزمات.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.enTitle}
                className="bg-surface-container-low rounded-3xl p-6 border border-outline-variant/25 space-y-3"
              >
                <div className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif-display text-lg font-bold text-primary">
                  {lang === 'ar' ? item.arTitle : item.enTitle}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {lang === 'ar' ? item.arDesc : item.enDesc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 8. Promo Banner Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-primary text-on-primary rounded-3xl sm:rounded-[32px] overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 p-6 sm:p-12 space-y-5">
            <span className="inline-block bg-tertiary-fixed/25 text-tertiary-fixed text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-lg">
              {lang === 'ar' ? 'تجهيز الموائل والغذاء' : 'Habitat & Nutrition Essentials'}
            </span>
            <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
              {lang === 'ar' ? 'كل ما يحتاجه رفيقك منذ اليوم الأول' : 'Prepare the Right Environment from Day One'}
            </h2>
            <p className="text-xs sm:text-sm text-primary-fixed-dim leading-relaxed max-w-xl">
              {lang === 'ar'
                ? 'استخدم الكود ALAHSA2025 في سلة الشراء لخصم 10% على مستلزمات الطيور المتوفرة، أو تواصل معنا لاستشارة تجهيز حوض الأسماك وموئل السلحفاة.'
                : 'Use code ALAHSA2025 in your shopping bag for 10% off stocked aviaries and pellets, or consult our Al Hofuf team on aquarium and tortoise enclosure setups.'}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('shop-all')}
                className="bg-surface-container-lowest text-primary hover:bg-surface font-bold px-6 py-3 rounded-full text-xs sm:text-sm transition-colors cursor-pointer shadow-xs"
              >
                {lang === 'ar' ? 'تسوق مستلزمات الموئل' : 'Shop Stocked Supplies'}
              </button>
              <a
                href={buildWhatsAppUrl('Hello CozyNest Al Hofuf! I would like guidance on setting up a habitat for my companion.')}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-on-primary/30 text-on-primary hover:bg-on-primary/10 font-bold px-6 py-3 rounded-full text-xs sm:text-sm transition-colors inline-flex items-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4 text-tertiary-fixed" />
                <span>{lang === 'ar' ? 'استشارة عبر واتساب' : 'Consult via WhatsApp'}</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto h-full overflow-hidden bg-primary-container">
            <ResilientImage
              src={ASSETS.aviaryCage}
              alt={lang === 'ar' ? 'أقفاص ومستلزمات الموائل' : 'Habitat & Aviary Essentials'}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 9. Testimonials Interactive Slider (Preserving 4s auto-rotation + smooth slide animation) */}
      <section
        className="py-12 sm:py-16 outline-none"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        tabIndex={0}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            {lang === 'ar' ? 'آراء مجتمع الهفوف والأحساء' : 'COMMUNITY VOICES'}
          </span>
          <div key={testimonialIdx} className="space-y-4 animate-fade-slide">
            <blockquote className="font-serif-display text-2xl sm:text-3xl lg:text-4xl text-primary font-bold leading-relaxed max-w-3xl mx-auto">
              {activeTestimonial.quote[lang]}
            </blockquote>
            <div className="space-y-0.5">
              <p className="font-bold text-sm text-primary">
                {activeTestimonial.author[lang]}
              </p>
              <p className="text-xs text-on-surface-variant">
                {activeTestimonial.city[lang]}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() =>
                setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
              }
              aria-label={lang === 'ar' ? 'التقييم السابق' : 'Previous review'}
              className="w-11 h-11 rounded-full border border-outline-variant/60 flex items-center justify-center text-primary hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
            >
              <ChevronLeft className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
            <div className="flex items-center gap-1">
              {TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.author.en}
                  type="button"
                  aria-label={`Testimonial ${idx + 1}`}
                  onClick={() => setTestimonialIdx(idx)}
                  className="min-w-[28px] min-h-[44px] flex items-center justify-center cursor-pointer"
                >
                  <span
                    className={`h-2 rounded-full transition-all block ${
                      testimonialIdx === idx ? 'w-6 bg-primary' : 'w-2 bg-outline-variant/60'
                    }`}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)
              }
              aria-label={lang === 'ar' ? 'التقييم التالي' : 'Next review'}
              className="w-11 h-11 rounded-full border border-outline-variant/60 flex items-center justify-center text-primary hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
            >
              <ChevronRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      </section>

      {/* 10. Visit Our Flagship Boutique with Map (Above Footer) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-surface-container-low rounded-3xl sm:rounded-[32px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center border border-outline-variant/25 shadow-xs">
          <div className="lg:col-span-6 p-6 sm:p-12 space-y-5">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">
              {lang === 'ar' ? 'تفضل بزيارتنا في الهفوف' : 'VISIT OUR FLAGSHIP BOUTIQUE'}
            </span>
            <h2 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-primary leading-tight">
              {lang === 'ar'
                ? 'طريق الملك عبدالله، الهفوف، الأحساء'
                : 'King Abdullah Road, Al Hofuf, Al Ahsa'}
            </h2>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed max-w-xl">
              {lang === 'ar'
                ? 'تفضل بزيارة متجرنا في الهفوف للاطلاع على طيورنا، وأسماك الزينة، والسلاحف البرية، والحصول على استشارة تغذية وموئل مناسبة.'
                : 'Visit our Al Hofuf store in person to inspect our birds, aquarium fish setups, and tortoise habitats alongside practical nutrition and equipment guidance.'}
            </p>
            <div className="space-y-1 text-xs sm:text-sm text-primary font-medium">
              <p>
                {lang === 'ar'
                  ? 'السبت – الخميس: 9:30 صباحاً – 10:30 مساءً'
                  : 'Sat – Thu: 9:30 AM – 10:30 PM'}
              </p>
              <p>
                {lang === 'ar'
                  ? 'الجمعة: 4:00 عصراً – 11:00 مساءً'
                  : 'Friday: 4:00 PM – 11:00 PM'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                data-path="visit-booking"
                onClick={() => navigate('visit-booking')}
                className="bg-secondary hover:bg-secondary-container text-on-secondary font-bold px-6 py-3 rounded-full text-xs sm:text-sm transition-colors inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>{lang === 'ar' ? 'حجز زيارة المتجر' : 'Book Store Visit'}</span>
              </button>
              <button
                type="button"
                data-path="vet-clinics"
                onClick={() => navigate('vet-clinics')}
                className="border border-outline-variant/60 bg-surface-container-lowest hover:bg-surface text-primary font-bold px-5 py-3 rounded-full text-xs sm:text-sm transition-colors inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Stethoscope className="w-4 h-4 text-secondary" />
                <span>{lang === 'ar' ? 'العيادات البيطرية القريبة' : 'Nearby Vet Clinics'}</span>
              </button>
              <button
                type="button"
                data-path="contact-us"
                onClick={() => navigate('contact-us')}
                className="bg-primary hover:bg-primary-container text-on-primary font-bold px-6 py-3 rounded-full text-xs sm:text-sm transition-colors cursor-pointer shadow-xs"
              >
                {lang === 'ar' ? 'مواعيد العمل والاتجاهات' : 'Show Hours & Directions'}
              </button>
              <a
                href="https://maps.google.com/?q=King+Abdullah+Road+Al+Hofuf+Al+Ahsa+Saudi+Arabia"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-outline-variant/60 bg-surface-container-lowest hover:bg-surface text-primary font-bold px-5 py-3 rounded-full text-xs sm:text-sm transition-colors inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <MapPin className="w-4 h-4 text-secondary" />
                <span>Google Maps</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-6 h-72 sm:h-80 lg:h-full min-h-[340px] overflow-hidden relative bg-surface-container">
            <ResilientImage
              src={ASSETS.boutiqueMap}
              alt={lang === 'ar' ? 'خريطة موقع بوتيك الهفوف' : 'Al Hofuf Flagship Boutique Map'}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
