import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Heart,
  ShieldCheck,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useStore } from '../context/StoreContext';
import {
  BIRDS_CATALOG,
  FISH_CATALOG,
  PRODUCTS_CATALOG,
  TORTOISE_CATALOG,
  buildWhatsAppUrl,
  formatSar,
} from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';
import { ProductPriceDisplay, AddProductButton } from '../components/ProductPriceDisplay';

type WishlistFilter = 'all' | 'birds' | 'fish' | 'tortoises' | 'supplies';

export const WishlistPage: React.FC = () => {
  const {
    lang,
    wishlist,
    removeWishlistEntry,
    moveAllWishlistSuppliesToCart,
    addToCart,
    navigate,
  } = useStore();

  const [tab, setTab] = useState<WishlistFilter>('all');

  const savedBirds = useMemo(
    () =>
      wishlist
        .filter((e) => e.kind === 'bird')
        .map((e) => BIRDS_CATALOG.find((b) => b.id === e.id))
        .filter((b): b is NonNullable<typeof b> => Boolean(b)),
    [wishlist]
  );

  const savedFish = useMemo(
    () =>
      wishlist
        .filter((e) => e.kind === 'fish')
        .map((e) => FISH_CATALOG.find((f) => f.id === e.id))
        .filter((f): f is NonNullable<typeof f> => Boolean(f)),
    [wishlist]
  );

  const savedTortoises = useMemo(
    () =>
      wishlist
        .filter((e) => e.kind === 'tortoise')
        .map((e) => TORTOISE_CATALOG.find((t) => t.id === e.id))
        .filter((t): t is NonNullable<typeof t> => Boolean(t)),
    [wishlist]
  );

  const savedProducts = useMemo(
    () =>
      wishlist
        .filter((e) => e.kind === 'product')
        .map((e) => PRODUCTS_CATALOG.find((p) => p.id === e.id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [wishlist]
  );

  const totalPricedSar = useMemo(() => {
    const bTotal = savedBirds.reduce((s, b) => s + b.price, 0);
    const pTotal = savedProducts.reduce((s, p) => s + p.price, 0);
    return bTotal + pTotal;
  }, [savedBirds, savedProducts]);

  const filteredBirds = useMemo(
    () => (tab === 'all' || tab === 'birds' ? savedBirds : []),
    [tab, savedBirds]
  );
  const filteredFish = useMemo(
    () => (tab === 'all' || tab === 'fish' ? savedFish : []),
    [tab, savedFish]
  );
  const filteredTortoises = useMemo(
    () => (tab === 'all' || tab === 'tortoises' ? savedTortoises : []),
    [tab, savedTortoises]
  );
  const filteredProducts = useMemo(
    () => (tab === 'all' || tab === 'supplies' ? savedProducts : []),
    [tab, savedProducts]
  );

  const handleBatchMove = () => {
    const count = moveAllWishlistSuppliesToCart();
    if (count > 0) {
      navigate('cart');
    }
  };

  const shareSummary = buildWhatsAppUrl(
    `Hello CozyNest Al Hofuf! Here is my saved wishlist (${wishlist.length} items): ${[
      ...savedBirds.map((b) => b.name.en),
      ...savedFish.map((f) => f.name.en),
      ...savedTortoises.map((t) => t.name.en),
      ...savedProducts.map((p) => p.name.en),
    ].join(', ')}.`
  );

  const hasVisibleItems =
    filteredBirds.length > 0 ||
    filteredFish.length > 0 ||
    filteredTortoises.length > 0 ||
    filteredProducts.length > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-14 space-y-8">
      {/* Header + Registry Summary Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            {lang === 'ar' ? 'سجل الاختيارات المفضلة' : 'Personal Companion Registry'}
          </span>
          <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary">
            {lang === 'ar' ? 'قائمة أمنياتك المحفوظة' : 'Your Saved Companions & Supplies'}
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant max-w-xl">
            {lang === 'ar'
              ? 'احفظ الطيور، أسماك الزينة، والسلاحف البرية المفضلة لديك للاستفسار عنها، أو انقل المستلزمات مباشرة إلى سلة الشراء.'
              : 'Keep track of parrots, small aquarium fish, tortoises, and matching supplies you are considering—or move stocked supplies straight to your bag.'}
          </p>
        </div>

        <div className="lg:col-span-5 bg-surface-container-low rounded-3xl p-6 border border-outline-variant/25 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                {lang === 'ar' ? 'قيمة العناصر المسعّرة' : 'Listed Items Total'}
              </p>
              <p className="font-serif-display text-2xl sm:text-3xl font-bold text-primary tabular-nums mt-0.5">
                {formatSar(totalPricedSar, lang)}
              </p>
              {(savedFish.length > 0 || savedTortoises.length > 0) && (
                <p className="text-[11px] text-on-surface-variant mt-0.5">
                  {lang === 'ar'
                    ? '+ أنواع مسجلة بالاستفسار المباشر'
                    : '+ inquiry-only fish/tortoise profiles'}
                </p>
              )}
            </div>
            <div className="text-end shrink-0">
              <p className="text-xs font-bold text-secondary tabular-nums">
                {wishlist.length} {lang === 'ar' ? 'عناصر' : 'Saved'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              id="btn-batch-cart"
              type="button"
              onClick={handleBatchMove}
              className="flex-1 bg-primary hover:bg-primary-container text-on-primary font-bold text-xs px-4 py-3 rounded-xl inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{lang === 'ar' ? 'نقل المستلزمات للسلة' : 'Move Supplies to Cart'}</span>
            </button>

            <a
              href={shareSummary}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 rounded-xl bg-surface-container-lowest border border-outline-variant/40 text-primary hover:border-primary text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-secondary" />
              <span>{lang === 'ar' ? 'مشاركة واتساب' : 'Share via WhatsApp'}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-y border-outline-variant/25 py-4">
        {(
          [
            { id: 'all', en: 'All Saved', ar: 'الكل', count: wishlist.length },
            { id: 'birds', en: 'Birds', ar: 'الطيور', count: savedBirds.length },
            { id: 'fish', en: 'Small Fish', ar: 'أسماك الزينة', count: savedFish.length },
            { id: 'tortoises', en: 'Tortoises', ar: 'السلاحف', count: savedTortoises.length },
            { id: 'supplies', en: 'Supplies', ar: 'المستلزمات', count: savedProducts.length },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
              tab === item.id
                ? 'bg-primary text-on-primary'
                : 'bg-surface-container-low text-on-surface-variant hover:text-primary'
            }`}
          >
            <span>{lang === 'ar' ? item.ar : item.en}</span>
            <span className="text-[11px] opacity-75 tabular-nums">({item.count})</span>
          </button>
        ))}
      </div>

      {!hasVisibleItems ? (
        <div className="bg-surface-container-low rounded-3xl p-8 sm:p-12 text-center space-y-4">
          <Heart className="w-10 h-10 text-secondary/60 mx-auto" />
          <h2 className="font-serif-display text-2xl font-bold text-primary">
            {lang === 'ar' ? 'لا توجد عناصر محفوظة في هذا القسم' : 'No saved items in this category yet'}
          </h2>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('birds-collection')}
              className="bg-primary text-on-primary font-bold px-5 py-2.5 rounded-full text-xs cursor-pointer"
            >
              {lang === 'ar' ? 'تصفح الطيور' : 'Browse Birds'}
            </button>
            <button
              type="button"
              onClick={() => navigate('small-fish-collection')}
              className="bg-surface-container text-primary font-bold px-5 py-2.5 rounded-full text-xs cursor-pointer"
            >
              {lang === 'ar' ? 'تصفح أسماك الزينة' : 'Browse Small Fish'}
            </button>
            <button
              type="button"
              onClick={() => navigate('tortoise-collection')}
              className="bg-surface-container text-primary font-bold px-5 py-2.5 rounded-full text-xs cursor-pointer"
            >
              {lang === 'ar' ? 'تصفح السلاحف' : 'Browse Tortoises'}
            </button>
            <button
              type="button"
              onClick={() => navigate('shop-all')}
              className="bg-surface-container text-primary font-bold px-5 py-2.5 rounded-full text-xs cursor-pointer"
            >
              {lang === 'ar' ? 'تصفح المستلزمات' : 'Browse Supplies'}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-12">
          {/* Saved Exotic Birds */}
          {filteredBirds.length > 0 && (
            <section className="space-y-5">
              <h2 className="font-serif-display text-2xl font-bold text-primary">
                {lang === 'ar' ? 'الطيور الاستوائية المحفوظة' : 'Saved Parrot Companions'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredBirds.map((bird) => (
                  <article
                    key={bird.id}
                    className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25 shadow-sm grid grid-cols-1 sm:grid-cols-12 gap-5 items-center"
                  >
                    <button
                      type="button"
                      onClick={() => navigate('bird-details', { birdId: bird.id })}
                      className="sm:col-span-5 aspect-square rounded-2xl overflow-hidden bg-surface-container cursor-pointer"
                    >
                      <ResilientImage
                        src={bird.image}
                        alt={bird.name[lang]}
                        className="w-full h-full object-cover"
                      />
                    </button>

                    <div className="sm:col-span-7 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                            {bird.bandId}
                          </p>
                          <h3 className="font-serif-display text-2xl font-bold text-primary">
                            {bird.name[lang]}
                          </h3>
                          <p className="text-xs text-on-surface-variant">
                            {bird.age[lang]} · {bird.dnaStatus[lang]}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeWishlistEntry('bird', bird.id)}
                          aria-label={lang === 'ar' ? 'إزالة' : 'Remove'}
                          className="w-10 h-10 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-error flex items-center justify-center shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-lg font-extrabold text-primary tabular-nums">
                        {formatSar(bird.price, lang)}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => navigate('bird-details', { birdId: bird.id })}
                          className="bg-primary text-on-primary text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer inline-flex items-center gap-1"
                        >
                          <span>{lang === 'ar' ? 'التفاصيل' : 'View Details'}</span>
                          <ArrowRight className={`w-3.5 h-3.5 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                        </button>
                        <a
                          href={buildWhatsAppUrl(
                            `Hello CozyNest! I would like to inquire about ${bird.name.en} (${bird.bandId}).`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-surface-container text-primary text-xs font-bold px-4 py-2.5 rounded-xl inline-flex items-center gap-1.5"
                        >
                          <WhatsAppIcon className="w-3.5 h-3.5 text-secondary" />
                          <span>{lang === 'ar' ? 'استفسار واتساب' : 'Inquire'}</span>
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Saved Small Aquarium Fish */}
          {filteredFish.length > 0 && (
            <section className="space-y-5">
              <h2 className="font-serif-display text-2xl font-bold text-primary">
                {lang === 'ar' ? 'أسماك الزينة المحفوظة' : 'Saved Small Aquarium Fish'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredFish.map((fish) => (
                  <article
                    key={fish.id}
                    className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25 shadow-sm grid grid-cols-1 sm:grid-cols-12 gap-5 items-center"
                  >
                    <button
                      type="button"
                      onClick={() => navigate('fish-details', { fishId: fish.id })}
                      className="sm:col-span-5 aspect-[4/3] rounded-2xl overflow-hidden bg-surface-container cursor-pointer"
                    >
                      <ResilientImage
                        src={fish.image}
                        alt={fish.name[lang]}
                        className="w-full h-full object-cover"
                      />
                    </button>

                    <div className="sm:col-span-7 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[11px] font-semibold italic text-secondary">
                            {fish.scientificName}
                          </p>
                          <h3 className="font-serif-display text-2xl font-bold text-primary">
                            {fish.name[lang]}
                          </h3>
                          <p className="text-xs text-on-surface-variant">
                            {fish.waterTemp[lang]} · {fish.minTankSize[lang]}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeWishlistEntry('fish', fish.id)}
                          aria-label={lang === 'ar' ? 'إزالة' : 'Remove'}
                          className="w-10 h-10 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-error flex items-center justify-center shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-xs text-on-surface-variant line-clamp-2">
                        {fish.compatibilityNotes[lang]}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => navigate('fish-details', { fishId: fish.id })}
                          className="bg-primary text-on-primary text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer inline-flex items-center gap-1"
                        >
                          <span>{lang === 'ar' ? 'ملف السمكة' : 'View Profile'}</span>
                          <ArrowRight className={`w-3.5 h-3.5 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                        </button>
                        <a
                          href={buildWhatsAppUrl(
                            `Hello CozyNest! I would like to inquire about availability for ${fish.name.en} (${fish.scientificName}).`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-surface-container text-primary text-xs font-bold px-4 py-2.5 rounded-xl inline-flex items-center gap-1.5"
                        >
                          <WhatsAppIcon className="w-3.5 h-3.5 text-secondary" />
                          <span>{lang === 'ar' ? 'استفسار التوفر' : 'Ask Availability'}</span>
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Saved Terrestrial Tortoises */}
          {filteredTortoises.length > 0 && (
            <section className="space-y-5">
              <h2 className="font-serif-display text-2xl font-bold text-primary">
                {lang === 'ar' ? 'السلاحف البرية المحفوظة' : 'Saved Terrestrial Tortoises'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredTortoises.map((tortoise) => (
                  <article
                    key={tortoise.id}
                    className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25 shadow-sm grid grid-cols-1 sm:grid-cols-12 gap-5 items-center"
                  >
                    <button
                      type="button"
                      onClick={() => navigate('tortoise-details', { tortoiseId: tortoise.id })}
                      className="sm:col-span-5 aspect-[4/3] rounded-2xl overflow-hidden bg-surface-container cursor-pointer"
                    >
                      <ResilientImage
                        src={tortoise.image}
                        alt={tortoise.name[lang]}
                        className="w-full h-full object-cover"
                      />
                    </button>

                    <div className="sm:col-span-7 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[11px] font-semibold italic text-secondary">
                            {tortoise.scientificName}
                          </p>
                          <h3 className="font-serif-display text-2xl font-bold text-primary">
                            {tortoise.name[lang]}
                          </h3>
                          <p className="text-xs text-on-surface-variant">
                            {tortoise.adultSize[lang]} · {tortoise.lifespan[lang]}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeWishlistEntry('tortoise', tortoise.id)}
                          aria-label={lang === 'ar' ? 'إزالة' : 'Remove'}
                          className="w-10 h-10 rounded-full hover:bg-surface-container text-on-surface-variant hover:text-error flex items-center justify-center shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-xs text-on-surface-variant line-clamp-2">
                        {tortoise.uvbRequirement[lang]}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => navigate('tortoise-details', { tortoiseId: tortoise.id })}
                          className="bg-primary text-on-primary text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer inline-flex items-center gap-1"
                        >
                          <span>{lang === 'ar' ? 'دليل الرعاية' : 'Care Guide'}</span>
                          <ArrowRight className={`w-3.5 h-3.5 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                        </button>
                        <a
                          href={buildWhatsAppUrl(
                            `Hello CozyNest! I would like to inquire about availability and habitat setup for ${tortoise.name.en} (${tortoise.scientificName}).`
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-surface-container text-primary text-xs font-bold px-4 py-2.5 rounded-xl inline-flex items-center gap-1.5"
                        >
                          <WhatsAppIcon className="w-3.5 h-3.5 text-secondary" />
                          <span>{lang === 'ar' ? 'استفسار التوفر' : 'Ask Availability'}</span>
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Saved Supplies */}
          {filteredProducts.length > 0 && (
            <section className="space-y-5">
              <h2 className="font-serif-display text-2xl font-bold text-primary">
                {lang === 'ar' ? 'الموائل والمستلزمات المحفوظة' : 'Saved Supplies & Habitats'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <article
                    key={product.id}
                    className="bg-surface-container-lowest rounded-3xl overflow-hidden border border-outline-variant/25 shadow-sm flex flex-col"
                  >
                    <div className="relative aspect-[4/3] bg-surface-container-low">
                      <button
                        type="button"
                        onClick={() => navigate('product-details', { productId: product.id })}
                        className="w-full h-full block cursor-pointer"
                      >
                        <ResilientImage
                          src={product.image}
                          alt={product.name[lang]}
                          className="w-full h-full object-cover"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeWishlistEntry('product', product.id)}
                        aria-label={lang === 'ar' ? 'إزالة' : 'Remove'}
                        className="absolute top-2.5 end-2.5 w-11 h-11 rounded-full bg-surface-container-lowest/95 flex items-center justify-center text-on-surface-variant hover:text-error cursor-pointer shadow-xs"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <p className="text-[11px] font-semibold text-on-surface-variant">
                          {product.categoryLabel[lang]}
                        </p>
                        <h3 className="font-serif-display text-lg font-bold text-primary mt-0.5">
                          {product.name[lang]}
                        </h3>
                        <div className="mt-1.5">
                          <ProductPriceDisplay
                            price={product.price}
                            originalPrice={product.originalPrice}
                            lang={lang}
                          />
                        </div>
                      </div>

                      <AddProductButton
                        onClick={() => {
                          addToCart(product.id, 1);
                          removeWishlistEntry('product', product.id);
                        }}
                        lang={lang}
                        label={lang === 'ar' ? 'نقل إلى السلة' : 'Move to Bag'}
                        className="w-full justify-center py-3 rounded-2xl"
                      />
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* Responsible Live-Animal Collection Notice */}
      <section className="bg-surface-container-low rounded-3xl p-6 sm:p-8 border border-outline-variant/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <ShieldCheck className="w-6 h-6 text-secondary shrink-0 mt-0.5" />
          <div>
            <h2 className="font-bold text-sm sm:text-base text-primary">
              {lang === 'ar'
                ? 'بروتوكول المعاينة والاستلام الآمن للكائنات الحية'
                : 'Responsible Live-Companion Inquiry & Collection'}
            </h2>
            <p className="text-xs sm:text-sm text-on-surface-variant mt-0.5">
              {lang === 'ar'
                ? 'لا تُشحن الطيور أو الأسماك أو السلاحف الحية عبر البريد العادي؛ يتم تأكيد التوفر وترتيب الاستلام الآمن في فرع الهفوف.'
                : 'Live birds, fish, and tortoises are never sent via standard parcel post; availability and safe Al Hofuf pickup are arranged directly with our team.'}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
