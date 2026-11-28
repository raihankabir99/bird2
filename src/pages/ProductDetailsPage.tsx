import React, { useEffect, useState } from 'react';
import {
  Check,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS_CATALOG, buildWhatsAppUrl, formatSar } from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';

export const ProductDetailsPage: React.FC = () => {
  const {
    lang,
    selectedProductId,
    getProductById,
    navigate,
    addToCart,
    isWishlisted,
    toggleWishlist,
  } = useStore();

  const product = getProductById(selectedProductId);
  const [selectedFinishIdx, setSelectedFinishIdx] = useState(0);
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'care' | 'delivery'>('specs');

  useEffect(() => {
    setSelectedFinishIdx(0);
    setSelectedSizeIdx(0);
    setQty(1);
    setActiveTab('specs');
  }, [product.id]);

  const saved = isWishlisted('product', product.id);
  const finish = product.variants?.finishes[selectedFinishIdx];
  const size = product.variants?.sizes[selectedSizeIdx];

  const handleAdd = () => {
    addToCart(product.id, qty, {
      selectedFinish: finish ? finish[lang] : undefined,
      selectedSize: size ? size.label[lang] : undefined,
    });
  };

  const related = PRODUCTS_CATALOG.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 pb-28 space-y-16">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium text-on-surface-variant">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="hover:text-primary cursor-pointer"
        >
          {lang === 'ar' ? 'الرئيسية' : 'Home'}
        </button>
        <span>/</span>
        <button
          type="button"
          onClick={() => navigate('shop-all')}
          className="hover:text-primary cursor-pointer"
        >
          {lang === 'ar' ? 'المتجر' : 'Shop All'}
        </button>
        <span>/</span>
        <span className="text-primary font-bold">{product.name[lang]}</span>
      </nav>

      {/* Product Showcase Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-6">
          <div className="rounded-[32px] overflow-hidden aspect-[4/3.6] bg-surface-container-low border border-outline-variant/25 shadow-sm">
            <ResilientImage
              src={product.image}
              alt={product.name[lang]}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-secondary">
              <span>{product.categoryLabel[lang]}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1 text-primary tabular-nums">
                <Star className="w-3.5 h-3.5 fill-tertiary-fixed-dim text-tertiary-fixed-dim" />
                {product.rating} ({product.reviewCount} {lang === 'ar' ? 'تقييم' : 'reviews'})
              </span>
            </div>

            <h1 className="font-serif-display text-3xl sm:text-4xl font-bold text-primary leading-tight">
              {product.name[lang]}
            </h1>

            <div className="flex items-baseline gap-3 pt-1">
              <span className="text-3xl font-extrabold text-primary tabular-nums">
                {formatSar(product.price, lang)}
              </span>
              {product.originalPrice && (
                <span className="text-base text-outline line-through tabular-nums">
                  {formatSar(product.originalPrice, lang)}
                </span>
              )}
              <span className="text-xs text-on-surface-variant">
                {lang === 'ar' ? 'شامل ضريبة 15%' : 'Incl. 15% VAT'}
              </span>
            </div>
          </div>

          <p className="text-base text-on-surface-variant leading-relaxed">
            {product.fullDesc[lang]}
          </p>

          {/* Variants */}
          {product.variants?.finishes && (
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                {lang === 'ar' ? 'تشطيب الخشب والمعدن' : 'Finish'}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.finishes.map((fin, idx) => (
                  <button
                    key={fin.en}
                    type="button"
                    onClick={() => setSelectedFinishIdx(idx)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      selectedFinishIdx === idx
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-container-low text-on-surface border-outline-variant/40 hover:border-primary'
                    }`}
                  >
                    {fin[lang]}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.variants?.sizes && (
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                {lang === 'ar' ? 'المقاس والأبعاد' : 'Habitat Size'}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {product.variants.sizes.map((sz, idx) => (
                  <button
                    key={sz.dimensions}
                    type="button"
                    onClick={() => setSelectedSizeIdx(idx)}
                    className={`p-3 rounded-xl text-start border transition-colors cursor-pointer ${
                      selectedSizeIdx === idx
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-container-low text-on-surface border-outline-variant/40 hover:border-primary'
                    }`}
                  >
                    <p className="text-xs font-bold">{sz.label[lang]}</p>
                    <p className="text-[11px] opacity-80 tabular-nums mt-0.5">{sz.dimensions}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity & Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="flex items-center bg-surface-container-low border border-outline-variant/40 rounded-full px-2 py-1">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label={lang === 'ar' ? 'تقليل الكمية' : 'Decrease quantity'}
                className="w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center text-primary cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-9 text-center font-bold text-sm tabular-nums text-primary">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label={lang === 'ar' ? 'زيادة الكمية' : 'Increase quantity'}
                className="w-8 h-8 rounded-full hover:bg-surface-container flex items-center justify-center text-primary cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 bg-primary hover:bg-primary-container text-on-primary font-bold py-3.5 px-6 rounded-full flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{lang === 'ar' ? 'أضف إلى السلة' : 'Add to Cart'}</span>
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist('product', product.id)}
              aria-label={lang === 'ar' ? 'حفظ بالمفضلة' : 'Save to Wishlist'}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                saved
                  ? 'bg-secondary-fixed text-secondary border-secondary/35'
                  : 'bg-surface-container-low text-on-surface border-outline-variant/40 hover:border-secondary'
              }`}
            >
              <Heart className={`w-5 h-5 ${saved ? 'fill-secondary' : ''}`} />
            </button>
          </div>

          <a
            href={buildWhatsAppUrl(
              `Hello Bird Lovers! I would like to order ${qty}x ${product.name.en} (${formatSar(
                product.price * qty,
                'en'
              )}).`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-surface-container hover:bg-surface-container-high text-primary font-bold py-3 px-6 rounded-full flex items-center justify-center gap-2 text-xs transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-secondary" />
            <span>{lang === 'ar' ? 'اطلب مباشرة عبر واتساب الهفوف' : 'Order Quickly via WhatsApp'}</span>
          </a>

          {/* 3 Feature Tiles */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            {[
              {
                icon: ShieldCheck,
                en: 'Bird-Safe Materials',
                ar: 'خامات آمنة للطيور',
              },
              {
                icon: Truck,
                en: 'Al Ahsa Same-Day',
                ar: 'توصيل نفس اليوم',
              },
              {
                icon: Check,
                en: 'Vet Endorsed',
                ar: 'موصى به بيطرياً',
              },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.en}
                  className="bg-surface-container-low rounded-2xl p-3.5 text-center space-y-1.5 border border-outline-variant/20"
                >
                  <Icon className="w-4 h-4 text-secondary mx-auto" />
                  <p className="text-[11px] font-bold text-primary">
                    {lang === 'ar' ? feat.ar : feat.en}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Specifications / Care / Delivery Tabs */}
      <section className="bg-surface-container-low rounded-[32px] p-6 sm:p-10 border border-outline-variant/25 space-y-6">
        <div className="flex flex-wrap items-center gap-2 border-b border-outline-variant/25 pb-4">
          {(
            [
              { id: 'specs', en: 'Specifications', ar: 'المواصفات الفنية' },
              { id: 'care', en: 'Care & Maintenance', ar: 'العناية والتنظيف' },
              { id: 'delivery', en: 'Al Ahsa Delivery', ar: 'التوصيل بالأحساء' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              {lang === 'ar' ? tab.ar : tab.en}
            </button>
          ))}
        </div>

        {activeTab === 'specs' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {product.specs.map((spec) => (
              <div
                key={spec.label.en}
                className="bg-surface-container-lowest rounded-2xl p-4 flex items-center justify-between gap-4 border border-outline-variant/20"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                  {spec.label[lang]}
                </span>
                <span className="text-sm font-bold text-primary text-end">
                  {spec.value[lang]}
                </span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'care' && (
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-3xl">
            {lang === 'ar'
              ? 'نظف المستلزمات أسبوعياً بالماء الدافئ ومطهرات الطيور الخالية من العطور. يُحفظ الغذاء في مكان بارد وجاف للحفاظ على الفيتامينات الطبيعية.'
              : 'Sanitize habitats weekly using warm water and avian-safe unscented cleansers. Keep organic pellets and nut mixes sealed in our climate pouch away from direct sunlight.'}
          </p>
        )}

        {activeTab === 'delivery' && (
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-3xl">
            {lang === 'ar'
              ? 'توصيل مجاني لجميع الطلبات فوق 250 ر.س في الهفوف والمبرز خلال نفس اليوم للطلبات قبل الساعة 5 مساءً، أو استلام فوري من شارع الظهران.'
              : 'Complimentary same-day courier across Al Hofuf and Al Mubarraz on orders above 250 SAR, or immediate collection from our Al Dhahran Street flagship.'}
          </p>
        )}
      </section>

      {/* Related Products */}
      <section className="space-y-6">
        <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-primary">
          {lang === 'ar' ? 'مستلزمات متكاملة أخرى' : 'Complete Your Bird’s Sanctuary'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {related.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate('product-details', { productId: item.id })}
              className="bg-surface-container-lowest rounded-3xl overflow-hidden border border-outline-variant/25 hover:shadow-md transition-shadow text-start cursor-pointer group"
            >
              <div className="aspect-[4/3] bg-surface-container-low overflow-hidden">
                <ResilientImage
                  src={item.image}
                  alt={item.name[lang]}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <p className="text-[11px] text-on-surface-variant">{item.categoryLabel[lang]}</p>
                <h3 className="font-serif-display font-bold text-primary mt-0.5 line-clamp-1">
                  {item.name[lang]}
                </h3>
                <p className="text-sm font-extrabold text-secondary mt-1.5 tabular-nums">
                  {formatSar(item.price, lang)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Compact Sticky Bottom Quick-Add Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md border-t border-outline-variant/30 py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="font-serif-display font-bold text-sm sm:text-base text-primary truncate">
              {product.name[lang]}
            </p>
            <p className="text-xs text-secondary font-bold tabular-nums">
              {formatSar(product.price * qty, lang)}
            </p>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className="bg-primary hover:bg-primary-container text-on-primary font-bold px-6 py-2.5 rounded-full text-xs sm:text-sm inline-flex items-center gap-2 transition-colors cursor-pointer shrink-0"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>{lang === 'ar' ? 'أضف للسلة الآن' : 'Quick Add to Bag'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
