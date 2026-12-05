import React, { useState } from 'react';
import { PackageCheck, ShoppingBag, X } from 'lucide-react';
import { CustomerOrderRecord, OrderStatus } from '../../types';
import { formatSar } from '../../data/catalog';
import { formatDisplayDate } from '../../utils/datetime';
import { useEscapeKey } from '../../utils/useEscapeKey';
import { useStore } from '../../context/StoreContext';
import { useCare } from '../../context/CareContext';

const ORDER_STATUS_STYLES: Record<OrderStatus, string> = {
  Pending: 'text-tertiary bg-tertiary-fixed/40 border-tertiary-fixed-dim/60',
  Confirmed: 'text-primary bg-primary-fixed/50 border-primary/25',
  Processing: 'text-secondary bg-secondary-fixed/40 border-secondary/30',
  'Ready for Pickup': 'text-primary bg-primary-fixed/70 border-primary/40',
  Completed: 'text-on-surface-variant bg-surface-container border-outline-variant/40',
  Cancelled: 'text-error bg-error-container/50 border-error/30',
};

export const OrderHistorySection: React.FC = () => {
  const { lang, navigate } = useStore();
  const { orders } = useCare();
  const [selectedOrder, setSelectedOrder] = useState<CustomerOrderRecord | null>(null);

  useEscapeKey(Boolean(selectedOrder), () => setSelectedOrder(null));

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-primary">
            {lang === 'ar' ? 'سجل الطلبات' : 'My Orders'}
          </h2>
          <p className="text-sm text-on-surface-variant">
            {lang === 'ar'
              ? 'يعرض الطلبات التجريبية وطلبات سلة التسوق المنفذة خلال هذه الجلسة.'
              : 'Displays clearly labeled demo orders alongside orders placed during this browser session.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate('shop-all')}
          className="min-h-[40px] px-4 py-2 rounded-full bg-surface-container hover:bg-surface-container-high text-primary text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>{lang === 'ar' ? 'متابعة التسوق' : 'Shop Supplies'}</span>
        </button>
      </div>

      {orders.length === 0 && (
        <div className="bg-surface-container-low rounded-3xl p-6 sm:p-8 text-center border border-outline-variant/25 space-y-3">
          <p className="font-serif-display text-lg font-bold text-primary">
            {lang === 'ar' ? 'لا توجد طلبات محفوظة بعد' : 'No orders recorded yet'}
          </p>
          <button
            type="button"
            onClick={() => navigate('shop-all')}
            className="min-h-[40px] px-5 py-2 rounded-full bg-primary text-on-primary text-xs font-bold cursor-pointer"
          >
            {lang === 'ar' ? 'تصفح المستلزمات' : 'Browse Supplies'}
          </button>
        </div>
      )}

      <div className="space-y-4">
        {orders.map((order) => (
          <article
            key={order.id}
            className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25 shadow-xs space-y-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-on-surface-variant tabular-nums">
                  <span className="font-bold text-secondary">{order.orderNumber}</span>
                  <span>·</span>
                  <span>{formatDisplayDate(order.date, lang)}</span>
                  <span>·</span>
                  <span>{lang === 'ar' ? 'بيانات تجريبية (Demo)' : 'Demo Order Record'}</span>
                </div>
                <p className="font-serif-display text-lg font-bold text-primary">
                  {order.items.map((i) => `${i.name} × ${i.quantity}`).join(' • ')}
                </p>
              </div>
              <span
                className={`text-[11px] font-bold px-3 py-1 rounded-full border ${
                  ORDER_STATUS_STYLES[order.status]
                }`}
              >
                {order.status}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-outline-variant/20 text-xs sm:text-sm">
              <div className="flex items-center gap-4 text-on-surface-variant">
                <span className="inline-flex items-center gap-1.5 font-semibold text-primary">
                  <PackageCheck className="w-4 h-4 text-secondary" />
                  {order.fulfillment === 'pickup'
                    ? lang === 'ar'
                      ? 'استلام من متجر الهفوف'
                      : 'Al Hofuf Store Pickup'
                    : lang === 'ar'
                    ? 'توصيل مبرد'
                    : 'Courier Delivery'}
                </span>
                <span className="font-bold text-primary tabular-nums">
                  {formatSar(order.totalSar, lang)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedOrder(order)}
                className="min-h-[38px] px-4 py-1.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary text-xs font-bold cursor-pointer"
              >
                {lang === 'ar' ? 'عرض الفاتورة والتفاصيل' : 'View Order Details'}
              </button>
            </div>
          </article>
        ))}
      </div>

      {selectedOrder && (
        <div
          className="fixed inset-0 z-[70] bg-on-surface/55 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-surface-container-lowest rounded-[28px] max-w-md w-full p-6 space-y-4 border border-outline-variant/30 shadow-xl relative"
          >
            <button
              type="button"
              onClick={() => setSelectedOrder(null)}
              aria-label="Close"
              className="absolute top-4 end-4 w-10 h-10 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface-variant cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <p className="text-xs font-bold uppercase tracking-wider text-secondary tabular-nums">
              {selectedOrder.orderNumber} · {formatDisplayDate(selectedOrder.date, lang)}
            </p>
            <h3 className="font-serif-display text-2xl font-bold text-primary">
              {lang === 'ar' ? 'تفاصيل الطلب (تجريبي)' : 'Order Details (Demo)'}
            </h3>
            <div className="space-y-2 bg-surface-container-low rounded-2xl p-4 text-xs sm:text-sm">
              {selectedOrder.items.map((item, idx) => (
                <div key={idx} className="flex justify-between gap-2">
                  <span className="text-primary font-medium">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="font-bold text-primary tabular-nums">
                    {formatSar(item.unitPriceSar * item.quantity, lang)}
                  </span>
                </div>
              ))}
              <div className="pt-2 border-t border-outline-variant/25 flex justify-between font-bold text-primary">
                <span>{lang === 'ar' ? 'الإجمالي' : 'Total'}</span>
                <span className="tabular-nums">{formatSar(selectedOrder.totalSar, lang)}</span>
              </div>
            </div>
            <p className="text-xs text-on-surface-variant">
              {selectedOrder.customerName} · {selectedOrder.city} ({selectedOrder.phone})
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
