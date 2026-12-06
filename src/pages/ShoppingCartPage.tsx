import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD,
  MAX_CART_QUANTITY,
  useStore,
} from '../context/StoreContext';
import { useEscapeKey } from '../utils/useEscapeKey';
import { useDialogA11y } from '../utils/useDialogA11y';
import {
  PRODUCTS_CATALOG,
  buildWhatsAppUrl,
  formatSar,
  WHATSAPP_CONFIGURED,
} from '../data/catalog';
import { OrderConfirmation } from '../types';
import { ResilientImage } from '../components/ResilientImage';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

export const ShoppingCartPage: React.FC = () => {
  const {
    lang,
    cart,
    cartCount,
    cartSubtotal,
    shippingFee,
    promoCode,
    promoApplied,
    discountAmount,
    vatIncludedAmount,
    cartTotal,
    fulfillment,
    setFulfillment,
    careNotes,
    setCareNotes,
    updateCartQty,
    removeFromCart,
    clearCart,
    applyPromoCode,
    clearPromoCode,
    toggleWishlist,
    wishlist,
    addToCart,
    navigate,
    getProductById,
    lastOrder,
    completeOrder,
    showToast,
  } = useStore();

  const [promoInput, setPromoInput] = useState(promoCode || '');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Al Hofuf, Al Ahsa');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [confirmedReceipt, setConfirmedReceipt] = useState(false);
  const [submittedItemsText, setSubmittedItemsText] = useState('');
  const [preparedMessage, setPreparedMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  useEscapeKey(checkoutOpen, () => setCheckoutOpen(false));

  const checkoutDialogRef = useRef<HTMLDivElement>(null);
  useDialogA11y(checkoutOpen, checkoutDialogRef);

  const freeThreshold = FREE_SHIPPING_THRESHOLD;
  const remainingForFree = Math.max(0, freeThreshold - cartSubtotal);
  const progressPct = Math.min(100, Math.round((cartSubtotal / freeThreshold) * 100));

  const pairedAddOns = PRODUCTS_CATALOG.filter(
    (p) => !cart.some((c) => c.productId === p.id)
  ).slice(0, 3);

  const whatsAppOrderText =
    lang === 'ar'
      ? `مرحباً كوزي نيست بالهفوف! أود إتمام طلب سلة المشتريات (${cartCount} منتجات):
${cart
  .map((i) => {
    const p = getProductById(i.productId);
    return `• ${p?.name?.ar || 'منتج'} × ${i.quantity} (${((p?.price || 0) * i.quantity).toLocaleString('en-US', { minimumFractionDigits: 2 })} ر.س) [${p?.slug || i.productId}]`;
  })
  .join('\n')}
الإجمالي: ${cartTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ر.س
طريقة الاستلام: ${fulfillment === 'pickup' ? 'استلام من فرع الهفوف' : 'توصيل في الأحساء'}${careNotes.trim() ? `\nملاحظات: ${careNotes.trim()}` : ''}`
      : `Hello CozyNest Al Hofuf! I would like to place a request for my shopping bag (${cartCount} items):
${cart
  .map((i) => {
    const p = getProductById(i.productId);
    return `• ${p?.name?.en || 'Product'} x${i.quantity} (${((p?.price || 0) * i.quantity).toLocaleString('en-US', { minimumFractionDigits: 2 })} SAR) [${p?.slug || i.productId}]`;
  })
  .join('\n')}
Total: ${cartTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} SAR
Fulfillment: ${fulfillment === 'pickup' ? 'Al Hofuf Boutique Pickup' : 'Al Ahsa Courier Delivery'}${careNotes.trim() ? `\nNotes: ${careNotes.trim()}` : ''}`;

  /** The exact WhatsApp text for a prepared order — previewed before it is sent. */
  const buildOrderMessage = (order: OrderConfirmation, itemsSummary: string): string => {
    const items = itemsSummary || `${order.itemCount}`;
    const fulfillmentLabel =
      order.fulfillment === 'pickup'
        ? lang === 'ar'
          ? 'استلام من فرع الهفوف'
          : 'Al Hofuf Pickup'
        : lang === 'ar'
        ? `توصيل إلى ${order.city}`
        : `Delivery to ${order.city}`;
    const notes = order.notes ? (lang === 'ar' ? ` ملاحظات: ${order.notes}` : ` Notes: ${order.notes}`) : '';

    if (lang === 'ar') {
      return `مرحباً كوزي نيست بالهفوف! أعددت الطلب #${order.orderNumber} (${items}) — الإجمالي: ${order.totalSar.toFixed(
        2
      )} ر.س (${fulfillmentLabel}، الدفع: ${order.paymentMethod}). الاسم: ${order.customerName}، الجوال: ${order.phone}.${notes}`;
    }
    return `Hello CozyNest Al Hofuf! I prepared Order #${order.orderNumber} (${items}) — Total: ${order.totalSar.toFixed(
      2
    )} SAR (${fulfillmentLabel}, Payment: ${order.paymentMethod}). Name: ${order.customerName}, Phone: ${order.phone}.${notes}`;
  };

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    applyPromoCode(promoInput);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !city.trim()) {
      const msg =
        lang === 'ar'
          ? 'يرجى إكمال الاسم ورقم الجوال والمدينة.'
          : 'Please complete your name, phone, and city.';
      setFormError(msg);
      showToast(msg);
      return;
    }
    setFormError(null);
    const itemsSummary = cart
      .map((i) => {
        const p = getProductById(i.productId);
        return `${p.name.en} x${i.quantity}`;
      })
      .join(', ');
    setSubmittedItemsText(itemsSummary);
    const order = completeOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      city: city.trim(),
      paymentMethod,
    });
    setPreparedMessage(buildOrderMessage(order, itemsSummary));
    setConfirmedReceipt(true);
    setCheckoutOpen(false);
  };

  // Show Order Confirmation Receipt right after checkout
  if (confirmedReceipt && lastOrder) {
    const receiptMessage = preparedMessage || buildOrderMessage(lastOrder, submittedItemsText);
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="bg-surface-container-lowest rounded-3xl sm:rounded-[32px] p-6 sm:p-12 border border-outline-variant/25 shadow-sm text-center space-y-6">
          <div className="w-16 h-16 rounded-full bg-primary/10 text-primary mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-9 h-9 text-secondary" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              {lang === 'ar' ? 'تم تجهيز ملخص طلبك محلياً' : 'Order Request Prepared'}
            </p>
            <h1 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-primary">
              {lang === 'ar' ? `شكراً لك، ${lastOrder.customerName}` : `Thank You, ${lastOrder.customerName}`}
            </h1>
            <p className="text-sm text-on-surface-variant max-w-lg mx-auto leading-relaxed">
              {lang === 'ar'
                ? `مرجع الطلب #${lastOrder.orderNumber} محفوظ في متصفحك. أرسل الطلب الآن عبر واتساب لتأكيد التوصيل والدفع مع فريق الهفوف.`
                : `Reference #${lastOrder.orderNumber} is saved in your browser. Send this summary via WhatsApp below so our Al Hofuf team can confirm availability, scheduling, and payment.`}
            </p>
          </div>

          <div className="bg-surface-container-low rounded-2xl p-5 text-start space-y-2.5 text-sm border border-outline-variant/20">
            <div className="flex justify-between">
              <span className="text-on-surface-variant">{lang === 'ar' ? 'طريقة الاستلام' : 'Fulfillment'}</span>
              <span className="font-bold text-primary">
                {lastOrder.fulfillment === 'pickup'
                  ? lang === 'ar'
                    ? 'استلام من الهفوف'
                    : 'Al Hofuf Boutique Pickup'
                  : lang === 'ar'
                  ? 'توصيل في الأحساء'
                  : 'Al Ahsa Local Courier'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">{lang === 'ar' ? 'خيار الدفع المختار' : 'Preferred Payment'}</span>
              <span className="font-bold text-primary">{lastOrder.paymentMethod}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">{lang === 'ar' ? 'المدينة' : 'Destination'}</span>
              <span className="font-bold text-primary">{lastOrder.city}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-outline-variant/20">
              <span className="font-bold text-primary">{lang === 'ar' ? 'الإجمالي المقدر' : 'Estimated Total'}</span>
              <span className="font-extrabold text-secondary tabular-nums">
                {formatSar(lastOrder.totalSar, lang)}
              </span>
            </div>
          </div>

          {/* Final-message preview: the customer reads exactly what will be sent. */}
          <details className="text-start rounded-2xl border border-outline-variant/25 bg-surface-container-lowest overflow-hidden">
            <summary className="cursor-pointer px-4 py-3 min-h-[44px] flex items-center gap-2 text-xs font-bold text-primary hover:bg-surface-container-low transition-colors">
              <span aria-hidden="true">📋</span>
              <span>
                {lang === 'ar'
                  ? 'معاينة رسالة الطلب قبل الإرسال'
                  : 'Preview the order message before sending'}
              </span>
            </summary>
            <pre
              dir="auto"
              className="max-h-60 overflow-auto whitespace-pre-wrap break-words px-4 pb-4 text-[11px] leading-relaxed text-on-surface-variant font-sans"
            >
              {receiptMessage}
            </pre>
          </details>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a
              href={buildWhatsAppUrl(receiptMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-secondary hover:bg-secondary-container text-on-secondary font-bold px-7 py-3 rounded-full text-sm inline-flex items-center gap-2 transition-colors"
            >
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-on-secondary/15 text-on-secondary">
                <WhatsAppIcon className="h-3.5 w-3.5" />
              </span>
              <span>{lang === 'ar' ? 'إرسال الطلب عبر واتساب الآن' : 'Send Order via WhatsApp'}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setConfirmedReceipt(false);
                navigate('shop-all');
              }}
              className="bg-primary text-on-primary font-bold px-7 py-3 rounded-full text-sm cursor-pointer"
            >
              {lang === 'ar' ? 'متابعة التسوق' : 'Continue Shopping'}
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmedReceipt(false);
                navigate('home');
              }}
              className="bg-surface-container text-primary font-bold px-7 py-3 rounded-full text-sm cursor-pointer"
            >
              {lang === 'ar' ? 'العودة للرئيسية' : 'Return Home'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-14 space-y-8">
      {/* Header + Free Delivery Progress */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-outline-variant/25 pb-8">
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            {lang === 'ar' ? 'حقيبة كوزي نيست' : 'Your CozyNest Bag'}
          </span>
          <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary">
            {lang === 'ar' ? 'سلة المشتريات' : 'Shopping Bag'}{' '}
            <span className="text-xl sm:text-2xl font-sans font-bold text-on-surface-variant tabular-nums">
              ({cartCount})
            </span>
          </h1>
        </div>

        <div className="bg-surface-container-low rounded-2xl p-4 sm:min-w-[340px] border border-outline-variant/25 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 text-primary">
              <Truck className="w-4 h-4 text-secondary" />
              {remainingForFree === 0
                ? lang === 'ar'
                  ? 'تأهلت للتوصيل المجاني في الأحساء'
                  : 'Qualified for Free Al Ahsa Delivery'
                : lang === 'ar'
                ? `أضف ${formatSar(remainingForFree, 'ar')} للتوصيل المجاني`
                : `Add ${formatSar(remainingForFree, 'en')} for Free Delivery`}
            </span>
            <span className="tabular-nums text-primary">{progressPct}%</span>
          </div>
          <div className="h-2 rounded-full bg-surface-container-highest overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="bg-surface-container-low rounded-3xl sm:rounded-[32px] p-8 sm:p-12 text-center space-y-5">
          <ShoppingBag className="w-12 h-12 text-primary/45 mx-auto" />
          <h2 className="font-serif-display text-3xl font-bold text-primary">
            {lang === 'ar' ? 'سلتك فارغة' : 'Your Bag Is Empty'}
          </h2>
          <p className="text-sm text-on-surface-variant max-w-md mx-auto">
            {lang === 'ar'
              ? 'استكشف الأقفاص المصممة من خشب التيك والحبوب العضوية ومكافآت الطيور.'
              : 'Explore our handcrafted Burmese teak aviaries, organic Tropican diets, and natural enrichment toys.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate('shop-all')}
              className="bg-primary hover:bg-primary-container text-on-primary font-bold px-8 py-3.5 rounded-full text-sm transition-colors cursor-pointer"
            >
              {lang === 'ar' ? 'تصفح المستلزمات' : 'Explore Supplies'}
            </button>
            {wishlist.length > 0 && (
              <button
                type="button"
                onClick={() => navigate('wishlist')}
                className="bg-surface-container hover:bg-surface-container-high text-primary font-bold px-6 py-3.5 rounded-full text-sm transition-colors cursor-pointer"
              >
                {lang === 'ar'
                  ? `عرض المفضلة (${wishlist.length})`
                  : `View Wishlist (${wishlist.length})`}
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Cart Items & Fulfillment */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-display text-xl font-bold text-primary">
                {lang === 'ar' ? 'المنتجات المختارة' : 'Selected Supplies'}
              </h2>
              <button
                type="button"
                onClick={clearCart}
                className="text-xs font-bold text-error hover:underline cursor-pointer"
              >
                {lang === 'ar' ? 'إفراغ السلة' : 'Clear Bag'}
              </button>
            </div>

            <div className="space-y-4">
              {cart.map((item, idx) => {
                const product = getProductById(item.productId);
                return (
                  <article
                    key={`${item.productId}-${idx}`}
                    className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25 shadow-xs flex flex-col sm:flex-row gap-5 items-start sm:items-center"
                  >
                    <button
                      type="button"
                      onClick={() => navigate('product-details', { productId: product.id })}
                      className="w-24 h-24 rounded-2xl overflow-hidden bg-surface-container-low shrink-0 cursor-pointer"
                    >
                      <ResilientImage
                        src={product.image}
                        alt={product.name[lang]}
                        className="w-full h-full object-cover"
                      />
                    </button>

                    <div className="flex-1 min-w-0 space-y-1.5">
                      <p className="text-[11px] font-semibold text-on-surface-variant">
                        {product.categoryLabel[lang]}
                      </p>
                      <button
                        type="button"
                        onClick={() => navigate('product-details', { productId: product.id })}
                        className="text-start cursor-pointer"
                      >
                        <h3 className="font-serif-display text-lg font-bold text-primary hover:text-secondary transition-colors">
                          {product.name[lang]}
                        </h3>
                      </button>

                      {(item.selectedFinish || item.selectedSize) && (
                        <p className="text-xs text-on-surface-variant">
                          {[item.selectedFinish, item.selectedSize].filter(Boolean).join(' · ')}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold">
                        <button
                          type="button"
                          onClick={() => {
                            toggleWishlist('product', product.id, true);
                            removeFromCart(idx);
                            showToast(
                              lang === 'ar' ? 'تم الحفظ في المفضلة' : 'Saved for later in Wishlist'
                            );
                          }}
                          className="text-on-surface-variant hover:text-primary inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Heart className="w-3.5 h-3.5" />
                          <span>{lang === 'ar' ? 'حفظ لاحقاً' : 'Save for Later'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromCart(idx)}
                          className="text-on-surface-variant hover:text-error inline-flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>{lang === 'ar' ? 'إزالة' : 'Remove'}</span>
                        </button>
                      </div>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-3 shrink-0">
                      <span className="text-lg font-extrabold text-primary tabular-nums">
                        {formatSar(product.price * item.quantity, lang)}
                      </span>

                      <div className="flex items-center bg-surface-container-low border border-outline-variant/40 rounded-full px-1 py-0.5">
                        <button
                          type="button"
                          onClick={() =>
                            item.quantity === 1 ? removeFromCart(idx) : updateCartQty(idx, -1)
                          }
                          aria-label={
                            item.quantity === 1
                              ? lang === 'ar'
                                ? `إزالة ${product.name.ar} من السلة`
                                : `Remove ${product.name.en} from bag`
                              : lang === 'ar'
                                ? 'تقليل الكمية'
                                : 'Decrease quantity'
                          }
                          className="w-10 h-10 rounded-full hover:bg-surface-container flex items-center justify-center text-primary cursor-pointer"
                        >
                          <Minus className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <span className="w-8 text-center text-sm font-bold tabular-nums text-primary">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(idx, 1)}
                          disabled={item.quantity >= MAX_CART_QUANTITY}
                          aria-label={
                            item.quantity >= MAX_CART_QUANTITY
                              ? lang === 'ar'
                                ? `الحد الأقصى ${MAX_CART_QUANTITY} لكل منتج`
                                : `Limit of ${MAX_CART_QUANTITY} per item reached`
                              : lang === 'ar'
                                ? 'زيادة الكمية'
                                : 'Increase quantity'
                          }
                          className="w-10 h-10 rounded-full hover:bg-surface-container flex items-center justify-center text-primary cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent"
                        >
                          <Plus className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Fulfillment Selector + Care Notes */}
            <div className="bg-surface-container-low rounded-3xl p-6 border border-outline-variant/25 space-y-5">
              <h2 className="font-serif-display text-xl font-bold text-primary">
                {lang === 'ar' ? 'طريقة الاستلام والتوصيل' : 'Fulfillment & Care Notes'}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <button
                  type="button"
                  onClick={() => setFulfillment('courier')}
                  className={`p-4 rounded-2xl border text-start transition-colors cursor-pointer ${
                    fulfillment === 'courier'
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface-container-lowest text-on-surface border-outline-variant/40'
                  }`}
                >
                  <p className="font-bold text-sm">
                    {lang === 'ar' ? 'توصيل في الأحساء والشرقية' : 'Al Ahsa Courier Delivery'}
                  </p>
                  <p className="text-xs opacity-80 mt-1">
                    {lang === 'ar'
                      ? `توصيل مجاني للطلبات فوق ${FREE_SHIPPING_THRESHOLD} ر.س`
                      : `Free local delivery over ${FREE_SHIPPING_THRESHOLD} SAR`}
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setFulfillment('pickup')}
                  className={`p-4 rounded-2xl border text-start transition-colors cursor-pointer ${
                    fulfillment === 'pickup'
                      ? 'bg-primary text-on-primary border-primary'
                      : 'bg-surface-container-lowest text-on-surface border-outline-variant/40'
                  }`}
                >
                  <p className="font-bold text-sm">
                    {lang === 'ar' ? 'استلام من فرع الهفوف' : 'Al Hofuf Boutique Pickup'}
                  </p>
                  <p className="text-xs opacity-80 mt-1">
                    {lang === 'ar'
                      ? 'طريق الملك عبدالله، الهفوف، الأحساء'
                      : 'King Abdullah Road, Al Hofuf'}
                  </p>
                </button>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="care-notes" className="block text-xs font-bold text-primary">
                  {lang === 'ar' ? 'ملاحظات خاصة بطلبك (اختياري)' : 'Companion Care Notes (Optional)'}
                </label>
                <input
                  id="care-notes"
                  type="text"
                  value={careNotes}
                  onChange={(e) => setCareNotes(e.target.value)}
                  placeholder={
                    lang === 'ar'
                      ? 'مثال: يرجى إرفاق إرشادات التغذية أو الموئل...'
                      : 'e.g. Include feeding guide or habitat dimension check...'
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/40 text-sm text-on-surface focus:outline-none focus:border-primary"
                />
              </div>
            </div>
          </div>

          {/* Right: Sticky Summary */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="bg-surface-container-low rounded-3xl sm:rounded-[32px] p-6 sm:p-7 border border-outline-variant/30 shadow-xs space-y-5">
              <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-primary">
                {lang === 'ar' ? 'ملخص الطلب' : 'Order Summary'}
              </h2>

              {/* Promo Voucher */}
              <form onSubmit={handlePromoSubmit} className="space-y-2">
                <label htmlFor="promo-code" className="text-xs font-semibold text-on-surface-variant block">
                  {lang === 'ar'
                    ? 'قسيمة نادي كوزي نيست (جرب ALAHSA2025)'
                    : 'CozyNest Club Voucher (Try ALAHSA2025)'}
                </label>
                <div className="flex gap-2">
                  <input
                    id="promo-code"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="ALAHSA2025"
                    className="flex-1 min-w-0 px-4 py-2.5 rounded-xl bg-surface-container-lowest border border-outline-variant/60 text-xs sm:text-sm font-semibold uppercase text-primary placeholder:text-on-surface-variant/40 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                  {promoApplied ? (
                    <button
                      type="button"
                      onClick={() => {
                        clearPromoCode();
                        setPromoInput('');
                      }}
                      className="px-4 py-2.5 rounded-xl bg-surface-container text-xs font-bold text-error hover:bg-surface-container-high transition-colors cursor-pointer shrink-0"
                    >
                      {lang === 'ar' ? 'إزالة' : 'Clear'}
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-primary hover:bg-[#002624] text-on-primary text-xs sm:text-sm font-bold transition-colors cursor-pointer shrink-0"
                    >
                      {lang === 'ar' ? 'تطبيق' : 'Apply'}
                    </button>
                  )}
                </div>
              </form>

              {/* Breakdown lines */}
              <div className="space-y-2.5 pt-1 text-sm">
                <div className="flex justify-between items-center text-on-surface-variant">
                  <span>{lang === 'ar' ? 'المجموع الفرعي' : 'Subtotal'}</span>
                  <span className="font-bold text-primary tabular-nums">
                    {cartSubtotal.toLocaleString('en-US', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}{' '}
                    {lang === 'ar' ? 'ر.س' : 'SAR'}
                  </span>
                </div>

                {promoApplied && (
                  <div className="flex justify-between items-center text-secondary font-semibold">
                    <span>{lang === 'ar' ? 'خصم نادي كوزي نيست (10%)' : 'CozyNest Club Discount (10%)'}</span>
                    <span className="tabular-nums">
                      -
                      {discountAmount.toLocaleString('en-US', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}{' '}
                      {lang === 'ar' ? 'ر.س' : 'SAR'}
                    </span>
                  </div>
                )}

                <div className="flex justify-between items-center text-on-surface-variant">
                  <span>{lang === 'ar' ? 'الشحن والتوصيل' : 'Delivery'}</span>
                  <span className="font-bold text-primary tabular-nums">
                    {shippingFee === 0
                      ? lang === 'ar'
                        ? 'مجاني'
                        : 'Free'
                      : `${shippingFee.toLocaleString('en-US', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })} ${lang === 'ar' ? 'ر.س' : 'SAR'}`}
                  </span>
                </div>

                <div className="flex justify-between items-center text-xs text-on-surface-variant">
                  <span>{lang === 'ar' ? 'ضريبة القيمة المضافة (15% مشمولة)' : 'VAT (15% Included)'}</span>
                  <span className="tabular-nums">
                    {Math.round(vatIncludedAmount)} {lang === 'ar' ? 'ر.س' : 'SAR'}
                  </span>
                </div>

                {/* Total Row */}
                <div className="flex justify-between items-baseline pt-4">
                  <span className="font-bold text-lg sm:text-xl text-primary font-serif-display">
                    {lang === 'ar' ? 'الإجمالي' : 'Total'}
                  </span>
                  <div className="text-end">
                    <span className="font-serif-display text-2xl sm:text-3xl font-bold text-primary tabular-nums tracking-tight block">
                      {cartTotal.toLocaleString('en-US', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}{' '}
                      <span className="font-serif-display">{lang === 'ar' ? 'ر.س' : 'SAR'}</span>
                    </span>
                    <span className="text-xs text-on-surface-variant font-medium tabular-nums block mt-0.5">
                      ≈ $
                      {(cartTotal / 3.75).toLocaleString('en-US', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}{' '}
                      USD
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-3">
                <button
                  type="button"
                  onClick={() => setCheckoutOpen(true)}
                  className="w-full bg-primary hover:bg-[#002624] text-on-primary font-bold py-3.5 px-6 rounded-full text-sm sm:text-base transition-colors shadow-xs cursor-pointer text-center block"
                >
                  {lang === 'ar' ? 'متابعة الدفع السريع' : 'Continue to Checkout'}
                </button>

                <a
                  href={buildWhatsAppUrl(whatsAppOrderText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={lang === 'ar' ? 'إرسال طلب السلة عبر واتساب' : 'Send shopping bag inquiry via WhatsApp'}
                  className="w-full bg-surface-container-low hover:bg-surface-container text-primary font-semibold py-3.5 px-6 rounded-full text-sm sm:text-base transition-colors flex items-center justify-center gap-2 cursor-pointer text-center"
                >
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                  </span>
                  <span>{lang === 'ar' ? 'الطلب عبر واتساب' : 'Order via WhatsApp'}</span>
                </a>

                {!WHATSAPP_CONFIGURED && (
                  <p className="text-[11px] leading-relaxed text-tertiary bg-tertiary-fixed/25 rounded-xl px-3 py-2">
                    {lang === 'ar'
                      ? 'الإرسال عبر واتساب غير متاح بعد: رقم المتجر بانتظار تأكيد المالك. يمكنك مراجعة ملخص الطلب الآن وإرساله بعد إعداد الرقم.'
                      : 'Sending via WhatsApp is not available yet: the store number is pending owner confirmation. You can review the order summary now and send it once the number is configured.'}
                  </p>
                )}
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Frequently Paired Essentials */}
      {pairedAddOns.length > 0 && (
        <section className="space-y-5 pt-6 border-t border-outline-variant/25">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-secondary" />
            <h2 className="font-serif-display text-2xl font-bold text-primary">
              {lang === 'ar' ? 'غالباً ما يُضاف مع طلبك' : 'Frequently Paired Avian Essentials'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pairedAddOns.map((prod) => (
              <div
                key={prod.id}
                className="bg-surface-container-lowest rounded-3xl p-4 border border-outline-variant/25 flex items-center gap-4"
              >
                <ResilientImage
                  src={prod.image}
                  alt={prod.name[lang]}
                  className="w-16 h-16 rounded-2xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-sm text-primary leading-snug line-clamp-3">{prod.name[lang]}</h3>
                  <p className="text-xs font-bold text-secondary tabular-nums mt-0.5">
                    {formatSar(prod.price, lang)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => addToCart(prod.id, 1)}
                  className="px-3.5 py-2 rounded-xl bg-primary text-on-primary text-xs font-bold shrink-0 cursor-pointer"
                >
                  {lang === 'ar' ? 'أضف' : 'Add'}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Checkout Verification Modal */}
      {checkoutOpen && (
        <div
          className="fixed inset-0 z-[70] bg-on-surface/55 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setCheckoutOpen(false)}
        >
          <div
            ref={checkoutDialogRef}
            role="document"
            aria-labelledby="checkout-dialog-title"
            className="bg-surface-container-lowest rounded-3xl sm:rounded-[32px] max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-outline-variant/30 space-y-5 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setCheckoutOpen(false)}
              aria-label={lang === 'ar' ? 'إغلاق' : 'Close checkout modal'}
              className="absolute top-4 end-4 w-11 h-11 rounded-full hover:bg-surface-container text-on-surface-variant flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-secondary">
                {lang === 'ar' ? 'تأكيد بيانات التوصيل والدفع' : 'Checkout Verification'}
              </p>
              <h2
                id="checkout-dialog-title"
                className="font-serif-display text-2xl font-bold text-primary mt-1"
              >
                {lang === 'ar' ? 'إتمام الطلب' : 'Finalize Your Order'}
              </h2>
            </div>

            <form onSubmit={handleCheckoutSubmit} className="space-y-4">
              {formError && (
                <p role="alert" className="text-xs font-semibold text-error bg-error/10 border border-error/25 rounded-xl px-3.5 py-2.5">
                  {formError}
                </p>
              )}

              <div className="space-y-1">
                <label htmlFor="checkout-name" className="text-xs font-bold text-primary">
                  {lang === 'ar' ? 'الاسم الكامل' : 'Recipient Name'}
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    if (formError) setFormError(null);
                  }}
                  aria-invalid={Boolean(formError && !customerName.trim())}
                  placeholder={lang === 'ar' ? 'نورة الدوسري' : 'Noura Al-Dosari'}
                  className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm focus:outline-none focus:border-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label htmlFor="checkout-phone" className="text-xs font-bold text-primary">
                    {lang === 'ar' ? 'رقم الجوال' : 'Phone Number'}
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    aria-invalid={Boolean(formError && !phone.trim())}
                    placeholder="05X XXX XXXX"
                    className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm tabular-nums focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="checkout-city" className="text-xs font-bold text-primary">
                    {lang === 'ar' ? 'المدينة / الحي' : 'City / District'}
                  </label>
                  <input
                    id="checkout-city"
                    type="text"
                    value={city}
                    onChange={(e) => {
                      setCity(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    aria-invalid={Boolean(formError && !city.trim())}
                    className="w-full px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-bold text-primary block">
                  {lang === 'ar' ? 'وسيلة الدفع' : 'Payment Method'}
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {['Cash on Delivery', 'Pay on Pickup', 'Card on Delivery'].map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`min-h-[44px] py-2 px-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        paymentMethod === method
                          ? 'bg-primary text-on-primary border-primary'
                          : 'bg-surface-container-low text-on-surface border-outline-variant/40'
                      }`}
                    >
                      {lang === 'ar'
                        ? method === 'Cash on Delivery'
                          ? 'نقداً عند الاستلام'
                          : method === 'Pay on Pickup'
                          ? 'الدفع بالفرع'
                          : 'شبكة عند التسليم'
                        : method}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-surface-container-low rounded-2xl p-4 flex items-center justify-between text-sm">
                <span className="font-bold text-primary">
                  {lang === 'ar' ? 'الإجمالي المستحق' : 'Order Total'}
                </span>
                <span className="text-lg font-extrabold text-secondary tabular-nums">
                  {formatSar(cartTotal, lang)}
                </span>
              </div>

              <button
                type="submit"
                className="w-full bg-secondary hover:bg-secondary-container text-on-secondary font-bold py-3.5 rounded-full text-sm transition-colors cursor-pointer"
              >
                {lang === 'ar' ? 'تأكيد وتجهيز الطلب' : 'Confirm Order Summary'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
