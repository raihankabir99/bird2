import React from 'react';
import { Check, Eye, Heart, Minus, Plus, ShoppingCart } from 'lucide-react';
import { MAX_CART_QUANTITY, useStore } from '../context/StoreContext';
import { ProductItem } from '../types';
import { ResilientImage } from './ResilientImage';
import { ProductPriceDisplay } from './ProductPriceDisplay';

interface ProductCardProps {
  product: ProductItem;
  /**
   * Heading level for the product name. Use 'h3' when the grid already sits
   * under a section heading (e.g. the homepage featured row) so the page keeps
   * a single h1 > h2 > h3 outline.
   */
  headingLevel?: 'h2' | 'h3';
}

/**
 * One supply card for every listing (Shop All, Accessories, Food & Nutrition).
 *
 * States covered: default/hover/focus-within, saved wishlist, quick view,
 * catalogue badge, availability from the catalog's own `inStock` /
 * `sameDayDelivery` fields, and an in-bag stepper once the product is in the
 * cart. Quantities respect MAX_CART_QUANTITY and go through the same context
 * setters as the cart page, so nothing can exceed the 1–20 clamp.
 */
export const ProductCard: React.FC<ProductCardProps> = ({ product, headingLevel = 'h2' }) => {
  const Heading = headingLevel;

  const {
    lang,
    cart,
    addToCart,
    updateCartQty,
    isWishlisted,
    toggleWishlist,
    navigate,
    setQuickViewProductId,
  } = useStore();

  const saved = isWishlisted('product', product.id);
  const cartIndex = cart.findIndex(
    (item) =>
      item.productId === product.id && !item.selectedFinish && !item.selectedSize
  );
  const inBagQuantity = cartIndex >= 0 ? cart[cartIndex].quantity : 0;
  const atLimit = inBagQuantity >= MAX_CART_QUANTITY;

  const availabilityLabel = !product.inStock
    ? lang === 'ar'
      ? 'غير متوفر حالياً'
      : 'Out of stock'
    : product.sameDayDelivery
      ? lang === 'ar'
        ? 'متوفر · توصيل في نفس اليوم'
        : 'In stock · same-day dispatch'
      : lang === 'ar'
        ? 'متوفر · توصيل مجدول'
        : 'In stock · standard dispatch';

  return (
    <article className="bg-surface-container-lowest rounded-2xl sm:rounded-3xl overflow-hidden border border-outline-variant/25 shadow-sm hover:shadow-md focus-within:border-primary/40 transition-shadow flex flex-col">
      <div className="relative aspect-[4/3] bg-surface-container-low overflow-hidden group">
        <button
          type="button"
          onClick={() => navigate('product-details', { productId: product.id })}
          className="w-full h-full block cursor-pointer"
          aria-label={
            lang === 'ar' ? `عرض تفاصيل ${product.name.ar}` : `View ${product.name.en} details`
          }
        >
          <ResilientImage
            src={product.image}
            alt={product.name[lang]}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </button>

        {product.badgeLabel && (
          <span className="absolute top-2.5 start-2.5 bg-surface-container-lowest/95 text-primary text-[11px] font-bold px-2 sm:px-2.5 py-1 rounded-lg shadow-xs">
            {product.badgeLabel[lang]}
          </span>
        )}

        <div className="absolute top-2 end-2 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist('product', product.id)}
            aria-pressed={saved}
            aria-label={
              saved
                ? lang === 'ar'
                  ? `إزالة ${product.name.ar} من المفضلة`
                  : `Remove ${product.name.en} from Wishlist`
                : lang === 'ar'
                  ? `حفظ ${product.name.ar} في المفضلة`
                  : `Save ${product.name.en} to Wishlist`
            }
            className="w-10 h-10 rounded-full bg-surface-container-lowest/95 flex items-center justify-center shadow-xs transition-colors cursor-pointer hover:bg-surface"
          >
            <Heart
              className={`w-4 h-4 ${
                saved ? 'fill-secondary text-secondary' : 'text-on-surface-variant'
              }`}
              aria-hidden="true"
            />
          </button>
          <button
            type="button"
            onClick={() => setQuickViewProductId(product.id)}
            aria-label={
              lang === 'ar'
                ? `معاينة سريعة لـ ${product.name.ar}`
                : `Quick view ${product.name.en}`
            }
            className="w-10 h-10 rounded-full bg-surface-container-lowest/95 flex items-center justify-center shadow-xs text-primary transition-colors cursor-pointer hover:bg-surface"
          >
            <Eye className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="p-3.5 sm:p-5 flex-1 flex flex-col justify-between gap-3 sm:gap-4">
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
            <Heading className="font-serif-display text-base sm:text-lg font-bold text-primary group-hover:text-secondary transition-colors line-clamp-3 sm:line-clamp-2">
              {product.name[lang]}
            </Heading>
          </button>
          <p className="hidden sm:line-clamp-2 text-xs text-on-surface-variant mt-1.5 leading-relaxed">
            {product.shortDesc[lang]}
          </p>

          <p
            className={`mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold ${
              product.inStock ? 'text-primary' : 'text-secondary'
            }`}
          >
            {product.inStock && (
              <Check className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" />
            )}
            <span>{availabilityLabel}</span>
          </p>
        </div>

        <div className="pt-3 border-t border-outline-variant/20 flex flex-wrap items-center justify-between gap-2">
          <ProductPriceDisplay
            price={product.price}
            originalPrice={product.originalPrice}
            lang={lang}
          />

          {inBagQuantity > 0 ? (
            <div
              role="group"
              aria-label={
                lang === 'ar'
                  ? `كمية ${product.name.ar} في السلة`
                  : `${product.name.en} quantity in bag`
              }
              className="inline-flex items-center gap-0.5 rounded-full border border-outline-variant/50 bg-surface-container-low p-0.5"
            >
              <button
                type="button"
                onClick={() => updateCartQty(cartIndex, -1)}
                aria-label={lang === 'ar' ? 'إنقاص الكمية' : 'Decrease quantity'}
                className="grid place-items-center w-9 h-9 rounded-full text-primary hover:bg-surface-container-high transition-colors cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <span
                aria-live="polite"
                className="min-w-[1.5rem] text-center text-xs font-bold text-primary tabular-nums"
              >
                {inBagQuantity}
              </span>
              <button
                type="button"
                onClick={() => updateCartQty(cartIndex, 1)}
                disabled={atLimit}
                aria-label={
                  atLimit
                    ? lang === 'ar'
                      ? `الحد الأقصى ${MAX_CART_QUANTITY} لكل منتج`
                      : `Limit of ${MAX_CART_QUANTITY} per item reached`
                    : lang === 'ar'
                      ? 'زيادة الكمية'
                      : 'Increase quantity'
                }
                className="grid place-items-center w-9 h-9 rounded-full text-primary hover:bg-surface-container-high transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => addToCart(product.id, 1)}
              disabled={!product.inStock}
              className="min-h-[40px] px-4 py-2 rounded-full bg-primary hover:bg-primary-container text-on-primary text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-primary"
            >
              <span className="relative inline-flex items-center justify-center">
                <ShoppingCart className="w-3.5 h-3.5" aria-hidden="true" />
                <Plus
                  className="w-2.5 h-2.5 absolute -top-1 -end-1 stroke-[3]"
                  aria-hidden="true"
                />
              </span>
              <span>
                {!product.inStock
                  ? lang === 'ar'
                    ? 'غير متوفر'
                    : 'Out of stock'
                  : lang === 'ar'
                    ? 'أضف'
                    : 'Add'}
              </span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
