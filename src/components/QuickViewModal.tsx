import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Heart, ShoppingBag, Star, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ResilientImage } from './ResilientImage';
import { ProductPriceDisplay } from './ProductPriceDisplay';

export const QuickViewModal: React.FC = () => {
  const {
    lang,
    quickViewProductId,
    setQuickViewProductId,
    getProductById,
    addToCart,
    isWishlisted,
    toggleWishlist,
    navigate,
  } = useStore();

  const [selectedFinishIdx, setSelectedFinishIdx] = useState(0);
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0);

  useEffect(() => {
    setSelectedFinishIdx(0);
    setSelectedSizeIdx(0);
  }, [quickViewProductId]);

  useEffect(() => {
    if (!quickViewProductId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickViewProductId(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quickViewProductId, setQuickViewProductId]);

  if (!quickViewProductId) return null;

  const product = getProductById(quickViewProductId);
  const saved = isWishlisted('product', product.id);
  const finishOption = product.variants?.finishes[selectedFinishIdx];
  const sizeOption = product.variants?.sizes[selectedSizeIdx];

  const handleAdd = () => {
    addToCart(product.id, 1, {
      selectedFinish: finishOption ? finishOption[lang] : undefined,
      selectedSize: sizeOption ? sizeOption.label[lang] : undefined,
    });
    setQuickViewProductId(null);
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-on-surface/55 backdrop-blur-sm p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={product.name[lang]}
      onClick={() => setQuickViewProductId(null)}
    >
      <div
        className="bg-surface-container-lowest rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-outline-variant/30 grid grid-cols-1 md:grid-cols-12 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setQuickViewProductId(null)}
          aria-label={lang === 'ar' ? 'إغلاق' : 'Close Quick View'}
          className="absolute top-3 end-3 z-10 min-w-[44px] min-h-[44px] rounded-full bg-surface/95 hover:bg-surface-container flex items-center justify-center text-on-surface transition-colors cursor-pointer shadow-sm"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {/* Image side */}
        <div
          className={`md:col-span-5 ${
            product.imageBgClass || 'bg-surface-container-low'
          } p-5 sm:p-6 flex items-center justify-center`}
        >
          <div className="w-full aspect-square rounded-2xl overflow-hidden bg-surface-container-lowest shadow-sm">
            <ResilientImage
              src={product.image}
              alt={product.name[lang]}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Content side */}
        <div className="md:col-span-7 p-5 sm:p-8 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-primary">
              <span>{product.categoryLabel[lang]}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1 text-on-surface-variant tabular-nums">
                <Star className="w-3.5 h-3.5 fill-tertiary-fixed-dim text-tertiary-fixed-dim" aria-hidden="true" />
                {product.rating} ({product.reviewCount})
              </span>
            </div>

            <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-on-surface leading-tight">
              {product.name[lang]}
            </h2>

            <div className="flex items-baseline gap-3">
              <ProductPriceDisplay
                price={product.price}
                originalPrice={product.originalPrice}
                lang={lang}
                size="large"
              />
            </div>

            <p className="text-sm text-on-surface-variant leading-relaxed">
              {product.fullDesc[lang]}
            </p>

            {/* Optional Finish Selector */}
            {product.variants?.finishes && (
              <div className="pt-2 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                  {lang === 'ar' ? 'الخامة' : 'Finish'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.finishes.map((fin, idx) => (
                    <button
                      key={fin.en}
                      type="button"
                      onClick={() => setSelectedFinishIdx(idx)}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        selectedFinishIdx === idx
                          ? 'bg-primary text-on-primary border-primary'
                          : 'bg-surface-container-low text-on-surface border-outline-variant/50 hover:border-primary'
                      }`}
                    >
                      {fin[lang]}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Optional Size Selector */}
            {product.variants?.sizes && (
              <div className="pt-1 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                  {lang === 'ar' ? 'المقاس' : 'Size'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.sizes.map((sz, idx) => (
                    <button
                      key={sz.dimensions}
                      type="button"
                      onClick={() => setSelectedSizeIdx(idx)}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        selectedSizeIdx === idx
                          ? 'bg-primary text-on-primary border-primary'
                          : 'bg-surface-container-low text-on-surface border-outline-variant/50 hover:border-primary'
                      }`}
                    >
                      {sz.label[lang]}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center gap-2 text-xs text-primary font-medium pt-1">
              <Check className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
              <span>
                {lang === 'ar'
                  ? 'متوفر للتوصيل بالأحساء أو الاستلام من فرع الهفوف'
                  : 'In stock · Al Ahsa courier or Al Hofuf pickup'}
              </span>
            </div>
          </div>

          <div className="pt-2 space-y-2.5">
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 min-h-[44px] bg-primary hover:bg-primary-container text-on-primary font-bold py-3 px-5 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>{lang === 'ar' ? 'أضف إلى السلة' : 'Add to Cart'}</span>
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist('product', product.id)}
                aria-label={lang === 'ar' ? 'حفظ في المفضلة' : 'Toggle Wishlist'}
                className={`min-w-[44px] min-h-[44px] px-3.5 rounded-xl border transition-colors cursor-pointer flex items-center justify-center ${
                  saved
                    ? 'bg-secondary-fixed text-secondary border-secondary/30'
                    : 'bg-surface-container-low text-on-surface border-outline-variant/50 hover:border-secondary'
                }`}
              >
                <Heart className={`w-5 h-5 ${saved ? 'fill-secondary' : ''}`} aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => navigate('product-details', { productId: product.id })}
              className="w-full min-h-[44px] py-2 text-xs font-bold text-primary hover:text-secondary flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>{lang === 'ar' ? 'عرض التفاصيل الكاملة والمواصفات' : 'View Full Specifications'}</span>
              <ArrowRight className={`w-3.5 h-3.5 ${lang === 'ar' ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
