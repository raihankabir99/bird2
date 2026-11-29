import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  Heart,
  MapPin,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Stethoscope,
  Truck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  ASSETS,
  BIRDS_CATALOG,
  PRODUCTS_CATALOG,
  TESTIMONIALS,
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

  const activeTestimonial = TESTIMONIALS[testimonialIdx % TESTIMONIALS.length];

  return (
    <div className="space-y-20 sm:space-y-24 pb-20">
      {/* 1. Split Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
        <div className="bg-surface-container-low rounded-[32px] p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border border-outline-variant/25">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              {lang === 'ar'
                ? 'بوتيك الطيور الاستوائية · الهفوف، الأحساء'
                : 'Tropical Aviculture Sanctuary · Al Hofuf'}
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

            <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed max-w-xl">
              {lang === 'ar'
                ? 'اكتشف الببغاوات المرباة يدوياً والأليفة، التغذية العضوية النقية، والأقفاص المعمارية المصممة لرفاهية طيورك في الأحساء.'
                : 'Discover hand-raised, DNA-sexed exotic parrots, veterinary-formulated organic nutrition, and handcrafted Burmese teak habitats curated in Al Hofuf.'}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                data-path="shop-all"
                onClick={() => navigate('shop-all')}
                className="bg-secondary hover:bg-secondary-container text-on-secondary font-bold px-7 py-3.5 rounded-full inline-flex items-center gap-2 transition-colors shadow-sm cursor-pointer"
              >
                <span>{lang === 'ar' ? 'تسوق الآن' : 'Shop Now'}</span>
                <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
              </button>

              <button
                type="button"
                data-path="birds-collection"
                onClick={() => navigate('birds-collection')}
                className="bg-surface-container-lowest hover:bg-surface-container text-primary border border-primary/25 font-bold px-7 py-3.5 rounded-full inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>{lang === 'ar' ? 'تصفح تشكيلة الطيور' : 'Explore Birds'}</span>
              </button>
            </div>

            <div className="pt-4 border-t border-outline-variant/25 grid grid-cols-3 gap-4 max-w-md">
              <div>
                <p className="text-xl sm:text-2xl font-serif-display font-bold text-primary tabular-nums">
                  12+
                </p>
                <p className="text-xs text-on-surface-variant">
                  {lang === 'ar' ? 'عاماً في الأحساء' : 'Years in Al Ahsa'}
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-serif-display font-bold text-primary tabular-nums">
                  100%
                </p>
                <p className="text-xs text-on-surface-variant">
                  {lang === 'ar' ? 'فحص بيطري وDNA' : 'Vet & DNA Checked'}
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-serif-display font-bold text-primary tabular-nums">
                  24h
                </p>
                <p className="text-xs text-on-surface-variant">
                  {lang === 'ar' ? 'توصيل في الأحساء' : 'Al Ahsa Delivery'}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-[28px] overflow-hidden aspect-[4/4.4] bg-surface-container shadow-lg">
              <ResilientImage
                src={ASSETS.scarletMacaw}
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
                  {lang === 'ar' ? 'التفاصيل' : 'Inspect'}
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
                {lang === 'ar' ? 'ببغاوات مرباة يدوياً وأليفة 100%' : '100% Hand-Raised Exotic Parrots'}
              </span>
              <span className="text-tertiary-fixed">·</span>
              <span>
                {lang === 'ar' ? 'تغذية عضوية خالية من الألوان الصناعية' : 'Certified Organic Botanical Pellets'}
              </span>
              <span className="text-tertiary-fixed">·</span>
              <span>
                {lang === 'ar' ? 'أقفاص تيك بورمي ونحاس آمن للطيور' : 'Heirloom Teak & Lead-Free Brass Aviaries'}
              </span>
              <span className="text-tertiary-fixed">·</span>
              <span>
                {lang === 'ar' ? 'توصيل في نفس اليوم في الهفوف والمبرز' : 'Same-Day Delivery Across Al Hofuf & Al Ahsa'}
              </span>
              <span className="text-tertiary-fixed">·</span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Bento Shop by Category */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary mb-2">
              {lang === 'ar' ? 'تصفح حسب القسم' : 'Curated Sanctuaries'}
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-primary">
              {lang === 'ar' ? 'تسوق حسب الفئة' : 'Shop by Category'}
            </h2>
          </div>
          <button
            type="button"
            data-path="shop-all"
            onClick={() => navigate('shop-all')}
            className="text-sm font-bold text-primary hover:text-secondary inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>{lang === 'ar' ? 'عرض جميع الأقسام' : 'Browse Full Store'}</span>
            <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Exotic Birds large tile */}
          <button
            type="button"
            onClick={() => navigate('birds-collection')}
            className="md:col-span-6 group relative rounded-3xl overflow-hidden aspect-[4/3] bg-primary text-start cursor-pointer shadow-sm"
          >
            <ResilientImage
              src={ASSETS.africanGrey}
              alt={lang === 'ar' ? 'الببغاوات والطيور النادرة' : 'Exotic Parrots'}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/25 to-transparent p-7 flex flex-col justify-end text-on-primary">
              <span className="text-xs font-bold uppercase tracking-widest text-tertiary-fixed">
                {lang === 'ar' ? '8 فصائل مرباة يدوياً' : '8 Hand-Raised Species'}
              </span>
              <h3 className="font-serif-display text-2xl sm:text-3xl font-bold mt-1">
                {lang === 'ar' ? 'الببغاوات والطيور النادرة' : 'Exotic Parrots & Companions'}
              </h3>
            </div>
          </button>

          {/* Right column 2 stacked / bento tiles */}
          <div className="md:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <button
              type="button"
              onClick={() => navigate('shop-all', { shopCategory: 'cages' })}
              className="group relative rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-auto bg-surface-container-low text-start cursor-pointer shadow-sm"
            >
              <ResilientImage
                src={ASSETS.aviaryCage}
                alt={lang === 'ar' ? 'الأقفاص الفاخرة' : 'Aviaries & Cages'}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 via-transparent to-transparent p-5 flex flex-col justify-end text-on-primary">
                <h3 className="font-serif-display text-xl font-bold">
                  {lang === 'ar' ? 'الأقفاص والموائل' : 'Teak & Brass Aviaries'}
                </h3>
                <p className="text-xs text-surface-container-low/90 mt-1">
                  {lang === 'ar' ? 'أقفاص ومناضد وحقائب تنقل' : 'Sanctuaries & travel carriers'}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('shop-all', { shopCategory: 'food' })}
              className="group relative rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-auto bg-surface-container-low text-start cursor-pointer shadow-sm"
            >
              <ResilientImage
                src={ASSETS.organicPellets}
                alt={lang === 'ar' ? 'التغذية العضوية' : 'Organic Food & Treats'}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 via-transparent to-transparent p-5 flex flex-col justify-end text-on-primary">
                <h3 className="font-serif-display text-xl font-bold">
                  {lang === 'ar' ? 'التغذية والمكافآت' : 'Botanical Nutrition'}
                </h3>
                <p className="text-xs text-surface-container-low/90 mt-1">
                  {lang === 'ar' ? 'حبوب تروبيكان وبذور عضوية' : 'Organic pellets & raw nuts'}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('shop-all', { shopCategory: 'toys' })}
              className="sm:col-span-2 bg-tertiary-fixed/45 hover:bg-tertiary-fixed/65 transition-colors rounded-3xl p-6 flex items-center justify-between gap-4 text-start cursor-pointer border border-tertiary-fixed-dim/30"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-tertiary">
                  {lang === 'ar' ? 'الرفاهية والذكاء' : 'Cognitive Enrichment'}
                </p>
                <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-primary mt-1">
                  {lang === 'ar' ? 'المجاثم الطبيعية وألعاب المضغ الآمنة' : 'Java Perches, Swings & Foraging Towers'}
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
              {lang === 'ar' ? 'مختارات العناية اليومية' : 'Boutique Essentials'}
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-primary">
              {lang === 'ar' ? 'الأكثر طلباً في المتجر' : 'Featured Supplies'}
            </h2>
          </div>

          <div className="flex items-center gap-2 bg-surface-container-low p-1 rounded-full border border-outline-variant/25">
            {(
              [
                { id: 'all', en: 'All', ar: 'الكل' },
                { id: 'nutrition', en: 'Nutrition', ar: 'التغذية' },
                { id: 'habitats', en: 'Habitats & Toys', ar: 'الموائل والألعاب' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFeaturedTab(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => {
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
                      className="w-8 h-8 rounded-full bg-surface-container-lowest/95 hover:bg-surface flex items-center justify-center shadow-xs cursor-pointer"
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
                      className="w-8 h-8 rounded-full bg-surface-container-lowest/95 hover:bg-surface flex items-center justify-center shadow-xs text-primary cursor-pointer"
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
                      <h3 className="font-serif-display text-lg font-bold text-on-surface group-hover:text-secondary transition-colors leading-snug">
                        {product.name[lang]}
                      </h3>
                    </button>
                    <p className="text-xs text-on-surface-variant mt-1.5 line-clamp-2">
                      {product.shortDesc[lang]}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-outline-variant/20">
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
      <section className="bg-surface-container-low py-16 border-y border-outline-variant/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary mb-2">
                {lang === 'ar' ? 'بإشراف بيطري كامل' : 'Al Hofuf Nursery'}
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-primary">
                {lang === 'ar' ? 'تعرف على طيورنا الأليفة' : 'Meet Our Hand-Raised Parrots'}
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  setBirdOffset((prev) => (prev - 1 + BIRDS_CATALOG.length) % BIRDS_CATALOG.length)
                }
                aria-label={lang === 'ar' ? 'السابق' : 'Previous Bird'}
                className="w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant/40 flex items-center justify-center text-primary hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
              >
                <ArrowLeft className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
              </button>
              <button
                type="button"
                onClick={() => setBirdOffset((prev) => (prev + 1) % BIRDS_CATALOG.length)}
                aria-label={lang === 'ar' ? 'التالي' : 'Next Bird'}
                className="w-10 h-10 rounded-full bg-surface-container-lowest border border-outline-variant/40 flex items-center justify-center text-primary hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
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

                      <p className="text-sm text-on-surface-variant mt-3 line-clamp-2 leading-relaxed">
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
                        className="text-xs font-bold text-primary hover:text-secondary inline-flex items-center gap-1 cursor-pointer group"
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

      {/* 6. Brand Story Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-center">
            <div className="col-span-7 rounded-3xl overflow-hidden aspect-[3/4] shadow-md">
              <ResilientImage
                src={ASSETS.boutiqueInterior}
                alt={lang === 'ar' ? 'داخل بوتيك هواة الببغاء بالهفوف' : 'Al Hofuf Aviculture Boutique'}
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
                <p className="font-serif-display text-2xl font-bold tabular-nums text-tertiary-fixed">
                  12+ {lang === 'ar' ? 'سنة' : 'Yrs'}
                </p>
                <p className="text-xs text-primary-fixed-dim mt-1">
                  {lang === 'ar'
                    ? 'خبرة في رعاية وتربية الطيور الأليفة بالأحساء'
                    : 'Serving Al Ahsa aviculture enthusiasts'}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              {lang === 'ar' ? 'رسالتنا في الأحساء' : 'Our Sanctuary Ethos'}
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-primary leading-tight">
              {lang === 'ar'
                ? 'لأن كل طائر يستحق بيئة محبة وتغذية علمية متكاملة'
                : 'Aviculture Rooted in Patience, Warmth, and Ethical Sourcing'}
            </h2>
            <p className="text-base text-on-surface-variant leading-relaxed">
              {lang === 'ar'
                ? 'في قلب واحة الأحساء، نربي طيورنا يدوياً بالصبر والحنان، مع الالتزام الكامل بفحوصات الـ DNA والفطام على التغذية العضوية النقية ليكون طائرك رفيقاً مدى الحياة.'
                : 'Nestled in Al Hofuf, every parrot in our care is hand-weaned onto organic pellets, fresh oasis greens, and calm family socialization—never rushed, always vet-verified.'}
            </p>
            <div className="pt-2">
              <button
                type="button"
                data-path="about-us"
                onClick={() => navigate('about-us')}
                className="bg-primary hover:bg-primary-container text-on-primary font-bold px-6 py-3 rounded-full inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>{lang === 'ar' ? 'اقرأ قصتنا' : 'Read Our Story'}</span>
                <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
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
              icon: Stethoscope,
              enTitle: 'Certified Vet & DNA Check',
              arTitle: 'فحص بيطري وDNA معتمد',
              enDesc: 'Every bird includes health clearance and closed leg-band documentation.',
              arDesc: 'شهادة صحية موثقة وفحص تحديد الجنس لكل طائر.',
            },
            {
              icon: ShieldCheck,
              enTitle: 'Hand-Raised Socialization',
              arTitle: 'تربية يدوية وألفة عالية',
              enDesc: 'Weaned calmly in small family-oriented Al Hofuf nursery groups.',
              arDesc: 'مفطومة بصبر وعناية في مجموعات صغيرة لتكون أليفة.',
            },
            {
              icon: Sparkles,
              enTitle: 'Botanical Nutrition First',
              arTitle: 'تغذية عضوية خالصة',
              enDesc: 'Zero artificial dyes; rich whole grains, raw nuts, and organic pellets.',
              arDesc: 'خالية من الألوان الصناعية وغنية بالحبوب الكاملة.',
            },
            {
              icon: Truck,
              enTitle: 'Same-Day Al Ahsa Delivery',
              arTitle: 'توصيل في نفس اليوم بالأحساء',
              enDesc: 'Climate-controlled courier across Al Hofuf, Al Mubarraz & Eastern Province.',
              arDesc: 'توصيل مبرد وآمن للهفوف والمبرز والمنطقة الشرقية.',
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

      {/* 8. Promo Banner Card (Exact match to Image 2) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-primary text-on-primary rounded-[32px] overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 p-8 sm:p-12 space-y-5">
            <span className="inline-block bg-tertiary-fixed/25 text-tertiary-fixed text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-lg">
              {lang === 'ar' ? 'تجهيز مستلزمات الببغاء والأقفاص' : 'STARTING NEW BIRD & AVIARY ESSENTIALS'}
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold leading-tight">
              {lang === 'ar' ? 'كل ما يحتاجه رفيقك منذ اليوم الأول' : 'Everything Your Companion Needs from Day One'}
            </h2>
            <p className="text-xs sm:text-sm text-primary-fixed-dim leading-relaxed max-w-xl">
              {lang === 'ar'
                ? 'استخدم الكود ALAHSA2025 في سلة الشراء للحصول على خصم 10% على الأقفاص، الحبيبات العضوية، والمجاثم الطبيعية.'
                : 'Apply Avian Club code on ALAHSA2025 in your shopping bag for 10% off our Cages & Teak Aviaries, organic Tropican pellets, and live perches.'}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('shop-all')}
                className="bg-surface-container-lowest text-primary hover:bg-surface font-bold px-6 py-3 rounded-full text-xs sm:text-sm transition-colors cursor-pointer shadow-xs"
              >
                {lang === 'ar' ? 'تسوق مستلزمات الموئل' : 'Shop Habitat Essentials'}
              </button>
              <a
                href={buildWhatsAppUrl('Hello Bird Lovers Al Hofuf! I would like a consultation on new bird and aviary essentials.')}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-on-primary/30 text-on-primary hover:bg-on-primary/10 font-bold px-6 py-3 rounded-full text-xs sm:text-sm transition-colors inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-tertiary-fixed" />
                <span>{lang === 'ar' ? 'استشارة عبر واتساب' : 'Consult via WhatsApp'}</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto h-full overflow-hidden bg-primary-container">
            <ResilientImage
              src={ASSETS.aviaryCage}
              alt={lang === 'ar' ? 'أقفاص ومستلزمات الطيور' : 'Aviary Cage & Essentials'}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 9. Testimonials Interactive Slider */}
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
            {lang === 'ar' ? 'آراء ومجتمع هواة الببغاء' : 'COMMUNITY VOICES'}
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
              className="w-8 h-8 rounded-full border border-outline-variant/60 flex items-center justify-center text-primary hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
            >
              <ChevronLeft className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.author.en}
                  type="button"
                  aria-label={`Testimonial ${idx + 1}`}
                  onClick={() => setTestimonialIdx(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    testimonialIdx === idx ? 'w-6 bg-primary' : 'w-2 bg-outline-variant/60'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() =>
                setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)
              }
              aria-label={lang === 'ar' ? 'التقييم التالي' : 'Next review'}
              className="w-8 h-8 rounded-full border border-outline-variant/60 flex items-center justify-center text-primary hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
            >
              <ChevronRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      </section>

      {/* 10. Visit Our Flagship Boutique with Map (Above Footer) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-surface-container-low rounded-[32px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center border border-outline-variant/25 shadow-xs">
          <div className="lg:col-span-6 p-8 sm:p-12 space-y-5">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">
              {lang === 'ar' ? 'تفضل بزيارتنا في الهفوف' : 'VISIT OUR FLAGSHIP BOUTIQUE'}
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-primary leading-tight">
              {lang === 'ar'
                ? 'طريق الملك عبدالله، الهفوف، الأحساء'
                : 'King Abdullah Road, Al Hofuf, Al Ahsa'}
            </h2>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed max-w-xl">
              {lang === 'ar'
                ? 'استمتع بجلسة تعارف هادئة مع طيورنا المرباة يدوياً، واستشر خبراء التغذية لدينا مباشرة في صالة العرض المبردة.'
                : 'Meet our hand-reared parrots in person, inspect our handcrafted teak & brass aviaries, and receive tailored nutrition advice.'}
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
                className="border border-outline-variant/60 bg-surface-container-lowest hover:bg-surface text-primary font-bold px-6 py-3 rounded-full text-xs sm:text-sm transition-colors inline-flex items-center gap-1.5 cursor-pointer shadow-xs"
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
