import React, { useEffect, useState } from 'react';
import {
  Check,
  Heart,
  MessageSquare,
  Minus,
  Plus,
  Send,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useStore } from '../context/StoreContext';
import { useCare } from '../context/CareContext';
import { PRODUCTS_CATALOG, buildWhatsAppUrl, formatSar } from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';
import { ProductPriceDisplay, AddProductButton } from '../components/ProductPriceDisplay';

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
  const { reviews, questions, submitReview, submitQuestion, customerProfile } = useCare();

  const product = getProductById(selectedProductId);
  const [selectedFinishIdx, setSelectedFinishIdx] = useState(0);
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<'specs' | 'care' | 'delivery'>('specs');
  const [newQuestion, setNewQuestion] = useState('');
  const [newReviewTitle, setNewReviewTitle] = useState('');
  const [newReviewBody, setNewReviewBody] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);

  const productReviews = reviews.filter(
    (r) => r.status === 'approved' && r.productId === product.id
  );
  const productQuestions = questions.filter(
    (q) => q.status === 'approved' && (!q.productId || q.productId === product.id)
  );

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12 pb-28 space-y-10">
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
          <div className="rounded-3xl sm:rounded-[32px] overflow-hidden aspect-[4/3.6] bg-surface-container-low border border-outline-variant/25 shadow-sm">
            <ResilientImage
              src={product.image}
              priority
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

            <h1 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-primary leading-tight">
              {product.name[lang]}
            </h1>

            <div className="flex items-baseline gap-3 pt-1">
              <ProductPriceDisplay
                price={product.price}
                originalPrice={product.originalPrice}
                lang={lang}
                size="large"
              />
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
            <div className="flex items-center bg-surface-container-low border border-outline-variant/40 rounded-full px-1.5 py-0.5">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label={lang === 'ar' ? 'تقليل الكمية' : 'Decrease quantity'}
                className="w-10 h-10 rounded-full hover:bg-surface-container flex items-center justify-center text-primary cursor-pointer"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="w-9 text-center font-bold text-sm tabular-nums text-primary">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label={lang === 'ar' ? 'زيادة الكمية' : 'Increase quantity'}
                className="w-10 h-10 rounded-full hover:bg-surface-container flex items-center justify-center text-primary cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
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
              `Hello CozyNest! I would like to order ${qty}x ${product.name.en} (${formatSar(
                product.price * qty,
                'en'
              )}).`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-surface-container hover:bg-surface-container-high text-primary font-bold py-3 px-6 rounded-full flex items-center justify-center gap-2 text-xs transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4 text-secondary" />
            <span>{lang === 'ar' ? 'اطلب عبر واتساب' : 'Order via WhatsApp'}</span>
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
                en: 'Al Ahsa Courier',
                ar: 'توصيل في الأحساء',
              },
              {
                icon: Check,
                en: 'Curated Quality',
                ar: 'جودة مختارة بعناية',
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
      <section className="bg-surface-container-low rounded-3xl sm:rounded-[32px] p-6 sm:p-10 border border-outline-variant/25 space-y-6">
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
              ? 'توصيل مجاني داخل الأحساء للطلبات فوق 250 ر.س، أو الاستلام المباشر من فرعنا في طريق الملك عبدالله بالهفوف.'
              : 'Complimentary local courier across Al Hofuf and Al Mubarraz on orders above 250 SAR, or direct pickup from our King Abdullah Road boutique.'}
          </p>
        )}
      </section>

      {/* Customer Reviews & Product Q&A (Moderated Demo Feed) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-surface-container-lowest rounded-3xl sm:rounded-[32px] p-6 sm:p-8 border border-outline-variant/25 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-serif-display text-2xl font-bold text-primary">
              {lang === 'ar' ? 'تقييمات المنتج (تجريبي)' : 'Customer Reviews (Demo)'}
            </h2>
            <span className="text-xs font-bold text-secondary tabular-nums">
              {productReviews.length} {lang === 'ar' ? 'معتمد' : 'approved'}
            </span>
          </div>

          {productReviews.length === 0 ? (
            <p className="text-xs sm:text-sm text-on-surface-variant">
              {lang === 'ar'
                ? 'لا توجد تقييمات منشورة لهذا المنتج بعد. أرسل تقييمك للمراجعة.'
                : 'No published reviews for this item yet. Submit one below for moderator review.'}
            </p>
          ) : (
            <div className="space-y-3">
              {productReviews.map((r) => (
                <div key={r.id} className="bg-surface-container-low rounded-2xl p-4 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-primary">{r.authorName}</span>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: r.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-3.5 h-3.5 fill-tertiary-fixed-dim text-tertiary-fixed-dim"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="font-bold text-sm text-primary">{r.title}</p>
                  <p className="text-xs text-on-surface-variant">{r.body}</p>
                </div>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newReviewTitle.trim() || !newReviewBody.trim()) return;
              submitReview({
                authorName: customerProfile.name,
                productId: product.id,
                rating: newReviewRating,
                title: newReviewTitle.trim(),
                body: newReviewBody.trim(),
              });
              setNewReviewTitle('');
              setNewReviewBody('');
            }}
            className="pt-4 border-t border-outline-variant/20 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-primary">
                {lang === 'ar' ? 'أضف تقييمك (يخضع للمراجعة)' : 'Add Review (Moderated)'}
              </span>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNewReviewRating(star)}
                    className="cursor-pointer"
                    aria-label={`${star} stars`}
                  >
                    <Star
                      className={`w-4 h-4 ${
                        star <= newReviewRating
                          ? 'fill-tertiary-fixed-dim text-tertiary-fixed-dim'
                          : 'text-outline'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
            <input
              required
              value={newReviewTitle}
              onChange={(e) => setNewReviewTitle(e.target.value)}
              placeholder={lang === 'ar' ? 'عنوان التقييم' : 'Review headline'}
              className="w-full px-3.5 py-2 rounded-xl bg-surface-container-low border border-outline-variant/35 text-xs sm:text-sm"
            />
            <textarea
              required
              rows={2}
              value={newReviewBody}
              onChange={(e) => setNewReviewBody(e.target.value)}
              placeholder={lang === 'ar' ? 'اكتب تجربتك...' : 'Share your honest thoughts...'}
              className="w-full px-3.5 py-2 rounded-xl bg-surface-container-low border border-outline-variant/35 text-xs sm:text-sm"
            />
            <button
              type="submit"
              className="min-h-[40px] px-5 py-2 rounded-full bg-primary text-on-primary text-xs font-bold cursor-pointer"
            >
              {lang === 'ar' ? 'إرسال للمراجعة' : 'Submit Review'}
            </button>
          </form>
        </div>

        <div className="bg-surface-container-lowest rounded-3xl sm:rounded-[32px] p-6 sm:p-8 border border-outline-variant/25 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-serif-display text-2xl font-bold text-primary inline-flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-secondary" />
              <span>{lang === 'ar' ? 'أسئلة العملاء (تجريبي)' : 'Product Q&A (Demo)'}</span>
            </h2>
          </div>

          <div className="space-y-3">
            {productQuestions.slice(0, 3).map((q) => (
              <div key={q.id} className="bg-surface-container-low rounded-2xl p-4 space-y-1.5">
                <p className="text-xs font-bold text-secondary">{q.authorName}</p>
                <p className="text-sm font-bold text-primary">{q.question}</p>
                {q.answer && (
                  <p className="text-xs text-on-surface-variant">{q.answer}</p>
                )}
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newQuestion.trim()) return;
              submitQuestion({
                authorName: customerProfile.name,
                category: product.animalType,
                productId: product.id,
                question: newQuestion.trim(),
              });
              setNewQuestion('');
            }}
            className="pt-4 border-t border-outline-variant/20 space-y-3"
          >
            <input
              required
              value={newQuestion}
              onChange={(e) => setNewQuestion(e.target.value)}
              placeholder={lang === 'ar' ? 'اسأل فريق الهفوف عن هذا المنتج...' : 'Ask our Al Hofuf team about sizing or usage...'}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/35 text-xs sm:text-sm"
            />
            <button
              type="submit"
              className="min-h-[40px] px-5 py-2 rounded-full bg-secondary text-on-secondary text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'إرسال السؤال' : 'Submit Question'}</span>
            </button>
          </form>
        </div>
      </section>

      {/* Related Products */}
      <section className="space-y-6">
        <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-primary">
          {lang === 'ar' ? 'أكمل تجهيزك' : 'Complete Your Setup'}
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
                <h3 className="font-serif-display font-bold text-primary mt-0.5 line-clamp-2">
                  {item.name[lang]}
                </h3>
                <div className="mt-1.5">
                  <ProductPriceDisplay
                    price={item.price}
                    originalPrice={item.originalPrice}
                    lang={lang}
                  />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Compact Sticky Bottom Quick-Add Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-surface-container-lowest/95 backdrop-blur-md border-t border-outline-variant/30 py-3 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="font-serif-display font-bold text-sm sm:text-base text-primary leading-tight line-clamp-2">
              {product.name[lang]}
            </p>
            <div className="mt-0.5">
              <ProductPriceDisplay
                price={product.price * qty}
                lang={lang}
              />
            </div>
          </div>
          <AddProductButton
            onClick={handleAdd}
            lang={lang}
            label={lang === 'ar' ? 'أضف للسلة الآن' : 'Quick Add to Bag'}
            className="px-6 py-2.5 rounded-full text-xs sm:text-sm shrink-0"
          />
        </div>
      </div>
    </div>
  );
};
