import React, { useMemo, useState } from 'react';
import {
  Calendar,
  Check,
  EyeOff,
  MessageSquare,
  Search,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import {
  AppointmentStatus,
  InventoryStatus,
  ModerationStatus,
} from '../../types';
import { TODAY_ISO } from '../../data/careDemoData';
import { formatSar } from '../../data/catalog';
import { formatDisplayDate } from '../../utils/datetime';
import { useStore } from '../../context/StoreContext';
import { useCare } from '../../context/CareContext';
import {
  getPurposeLabel,
  STATUS_LABELS_AR,
  STATUS_STYLES,
} from '../care/BookingHistory';

const APPOINTMENT_STATUSES: AppointmentStatus[] = [
  'Pending',
  'Confirmed',
  'Arrived',
  'Completed',
  'Cancelled',
];

export const AppointmentManagerSection: React.FC = () => {
  const { lang } = useStore();
  const {
    appointments,
    updateAppointmentStatus,
    addAppointmentStaffNotes,
  } = useCare();

  const [filterMode, setFilterMode] = useState<'all' | 'today' | 'upcoming'>('all');
  const [search, setSearch] = useState('');
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return appointments.filter((apt) => {
      if (filterMode === 'today' && apt.date !== TODAY_ISO) return false;
      if (filterMode === 'upcoming' && (apt.date < TODAY_ISO || apt.status === 'Cancelled'))
        return false;
      if (
        q &&
        !apt.customerName.toLowerCase().includes(q) &&
        !apt.reference.toLowerCase().includes(q) &&
        !apt.phone.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [appointments, filterMode, search]);

  // Simple lightweight grouped day view for BookingCalendar
  const calendarDays = useMemo(() => {
    const map = new Map<string, number>();
    appointments.forEach((a) => {
      if (a.status !== 'Cancelled') {
        map.set(a.date, (map.get(a.date) ?? 0) + 1);
      }
    });
    return Array.from(map.entries()).sort(([d1], [d2]) => d1.localeCompare(d2));
  }, [appointments]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif-display text-2xl font-bold text-primary">
            {lang === 'ar' ? 'إدارة مواعيد زيارة المتجر' : 'Store Visit Appointments'}
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant">
            {lang === 'ar'
              ? 'مواعيد الحضور الفعلي لمتجر الهفوف فقط (تأكيد، حضور، إكمال، وملاحظات الموظفين).'
              : 'Manage physical boutique store visits: filter today/upcoming, confirm bookings, and record internal staff notes.'}
          </p>
        </div>
      </div>

      {/* Simple Schedule Strip (BookingCalendar) */}
      <div className="bg-surface-container-lowest rounded-3xl p-4 border border-outline-variant/25 space-y-2.5">
        <div className="flex items-center gap-2 text-xs font-bold text-primary">
          <Calendar className="w-4 h-4 text-secondary" />
          <span>{lang === 'ar' ? 'نظرة سريعة على الأيام المحجوزة' : 'Upcoming Days Schedule Snapshot'}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {calendarDays.map(([dateStr, count]) => (
            <button
              key={dateStr}
              type="button"
              onClick={() => setSearch('')}
              className="px-3.5 py-2 rounded-2xl bg-surface-container-low border border-outline-variant/25 text-xs font-semibold text-primary tabular-nums"
            >
              <span>{formatDisplayDate(dateStr, lang)}</span>
              <span className="ms-2 px-2 py-0.5 rounded-full bg-primary text-on-primary text-[11px] font-bold">
                {count} {lang === 'ar' ? 'زيارة' : count === 1 ? 'visit' : 'visits'}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-surface-container-lowest p-4 rounded-2xl border border-outline-variant/25">
        <div className="flex flex-wrap gap-2">
          {(['all', 'today', 'upcoming'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setFilterMode(m)}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                filterMode === m
                  ? 'bg-primary text-on-primary'
                  : 'bg-surface-container-low text-primary hover:bg-surface-container'
              }`}
            >
              {m === 'all'
                ? lang === 'ar'
                  ? 'الكل'
                  : 'All Visits'
                : m === 'today'
                ? lang === 'ar'
                  ? 'اليوم'
                  : 'Today'
                : lang === 'ar'
                ? 'القادمة'
                : 'Upcoming'}
            </button>
          ))}
        </div>

        <div className="relative flex-1 min-w-[220px] max-w-xs">
          <Search className="w-4 h-4 text-on-surface-variant absolute top-1/2 -translate-y-1/2 start-3" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={lang === 'ar' ? 'بحث بالاسم أو الرقم المرجعي...' : 'Search by name, phone, or ref...'}
            className="w-full ps-9 pe-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs sm:text-sm"
          />
        </div>
      </div>

      {/* Appointments List */}
      <div className="space-y-4">
        {filtered.length === 0 && (
          <div className="bg-surface-container-low rounded-3xl p-6 sm:p-8 text-center border border-outline-variant/25">
            <p className="font-serif-display text-lg font-bold text-primary">
              {lang === 'ar' ? 'لا توجد مواعيد مطابقة للتصفية' : 'No appointments match this filter'}
            </p>
            <p className="text-xs text-on-surface-variant mt-1">
              {lang === 'ar'
                ? 'جرّب "الكل" أو امسح عبارة البحث.'
                : 'Try “All Visits” or clear the search box.'}
            </p>
          </div>
        )}
        {filtered.map((apt) => {
          const noteValue = noteDrafts[apt.id] ?? apt.staffNotes ?? '';
          return (
            <article
              key={apt.id}
              className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25 shadow-xs space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-on-surface-variant tabular-nums">
                    <span className="font-bold text-secondary">{apt.reference}</span>
                    <span>·</span>
                    <span>{formatDisplayDate(apt.date, lang)}</span>
                    <span>·</span>
                    <span>{apt.timeSlot}</span>
                    <span>·</span>
                    <span>
                      {apt.visitors} {lang === 'ar' ? 'زوار' : 'visitors'}
                    </span>
                  </div>
                  <h3 className="font-serif-display text-lg font-bold text-primary">
                    {apt.customerName} — {getPurposeLabel(apt.purpose, lang)}
                  </h3>
                  <p className="text-xs text-on-surface-variant tabular-nums">{apt.phone}</p>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`text-[11px] font-bold px-3 py-1 rounded-full border ${
                      STATUS_STYLES[apt.status]
                    }`}
                  >
                    {lang === 'ar' ? STATUS_LABELS_AR[apt.status] : apt.status}
                  </span>
                  <select
                    aria-label={`Change status for ${apt.reference}`}
                    value={apt.status}
                    onChange={(e) =>
                      updateAppointmentStatus(apt.id, e.target.value as AppointmentStatus)
                    }
                    className="px-3 py-1.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs font-bold text-primary"
                  >
                    {APPOINTMENT_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {lang === 'ar' ? STATUS_LABELS_AR[st] : st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {apt.notes && (
                <p className="text-xs text-on-surface-variant bg-surface-container-low rounded-xl p-3">
                  <strong className="text-primary">{lang === 'ar' ? 'ملاحظة الزائر: ' : 'Visitor Note: '}</strong>
                  {apt.notes}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-outline-variant/20">
                <input
                  value={noteValue}
                  onChange={(e) =>
                    setNoteDrafts((prev) => ({ ...prev, [apt.id]: e.target.value }))
                  }
                  placeholder={lang === 'ar' ? 'ملاحظة داخلية للفريق (تجريبي)...' : 'Add internal staff note...'}
                  className="flex-1 min-w-[200px] px-3.5 py-2 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs"
                />
                <button
                  type="button"
                  onClick={() => addAppointmentStaffNotes(apt.id, noteValue)}
                  className="min-h-[38px] px-4 py-1.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary text-xs font-bold cursor-pointer"
                >
                  {lang === 'ar' ? 'حفظ الملاحظة' : 'Save Staff Note'}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export const InventoryManagerSection: React.FC = () => {
  const { lang } = useStore();
  const { adminProducts, inventory, updateInventoryItem } = useCare();
  const [search, setSearch] = useState('');

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return inventory.filter((item) => {
      const product = adminProducts.find((p) => p.id === item.productId);
      if (!product) return false;
      if (!q) return true;
      return (
        product.name.en.toLowerCase().includes(q) ||
        product.name.ar.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q)
      );
    });
  }, [inventory, adminProducts, search]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif-display text-2xl font-bold text-primary">
            {lang === 'ar' ? 'إدارة المخزون التجريبية' : 'Inventory Control (Demo Stock)'}
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant">
            {lang === 'ar'
              ? 'أرقام مخزون تجريبية محفوظة في المتصفح فقط لتجربة لوحة التحكم.'
              : 'Sample inventory quantities stored locally in your browser (not live warehouse ERP sync).'}
          </p>
        </div>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={lang === 'ar' ? 'بحث بالاسم أو SKU...' : 'Search by SKU or product...'}
          className="px-4 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant/40 text-xs sm:text-sm w-full sm:w-64"
        />
      </div>

      <div className="bg-surface-container-lowest rounded-3xl border border-outline-variant/25 overflow-x-auto">
        <table className="w-full text-start text-xs sm:text-sm">
          <thead className="bg-surface-container-low text-primary border-b border-outline-variant/25">
            <tr>
              <th className="p-4 text-start font-bold">SKU</th>
              <th className="p-4 text-start font-bold">{lang === 'ar' ? 'المنتج' : 'Product'}</th>
              <th className="p-4 text-start font-bold">{lang === 'ar' ? 'السعر' : 'Price'}</th>
              <th className="p-4 text-start font-bold">{lang === 'ar' ? 'الكمية التجريبية' : 'Demo Qty'}</th>
              <th className="p-4 text-start font-bold">{lang === 'ar' ? 'الحالة' : 'Status'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/15">
            {rows.map((item) => {
              const product = adminProducts.find((p) => p.id === item.productId);
              if (!product) return null;
              return (
                <tr key={item.productId} className="hover:bg-surface-container-low/40">
                  <td className="p-4 font-bold text-secondary tabular-nums">{item.sku}</td>
                  <td className="p-4 font-semibold text-primary">{product.name[lang]}</td>
                  <td className="p-4 tabular-nums">{formatSar(product.price, lang)}</td>
                  <td className="p-4">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          const next = Math.max(0, item.demoStockCount - 1);
                          updateInventoryItem(
                            item.productId,
                            next,
                            next === 0 ? 'Out of Stock' : next <= 3 ? 'Low Stock' : 'In Stock'
                          );
                        }}
                        className="w-8 h-8 rounded-lg bg-surface-container text-primary font-bold cursor-pointer"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-bold tabular-nums">
                        {item.demoStockCount}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const next = item.demoStockCount + 1;
                          updateInventoryItem(
                            item.productId,
                            next,
                            next <= 3 ? 'Low Stock' : 'In Stock'
                          );
                        }}
                        className="w-8 h-8 rounded-lg bg-surface-container text-primary font-bold cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td className="p-4">
                    <select
                      value={item.status}
                      onChange={(e) =>
                        updateInventoryItem(
                          item.productId,
                          item.demoStockCount,
                          e.target.value as InventoryStatus
                        )
                      }
                      className="px-3 py-1.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs font-bold text-primary"
                    >
                      <option value="In Stock">In Stock</option>
                      <option value="Low Stock">Low Stock</option>
                      <option value="Out of Stock">Out of Stock</option>
                    </select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const ModerationAndInquiriesSection: React.FC = () => {
  const { lang } = useStore();
  const {
    reviews,
    moderateReview,
    deleteReview,
    questions,
    answerOrModerateQuestion,
    deleteQuestion,
    photoShares,
    moderatePhotoShare,
    deletePhotoShare,
    inquiries,
    resolveInquiry,
  } = useCare();

  const [answerDrafts, setAnswerDrafts] = useState<Record<string, string>>({});
  const [moderationSearch, setModerationSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<ModerationStatus | 'all'>('all');

  const query = moderationSearch.trim().toLowerCase();
  const visibleReviews = reviews.filter((rev) => {
    if (statusFilter !== 'all' && rev.status !== statusFilter) return false;
    if (!query) return true;
    return (
      rev.authorName.toLowerCase().includes(query) ||
      rev.title.toLowerCase().includes(query) ||
      rev.body.toLowerCase().includes(query)
    );
  });
  const visibleQuestions = questions.filter((q) => {
    if (statusFilter !== 'all' && q.status !== statusFilter) return false;
    if (!query) return true;
    return q.authorName.toLowerCase().includes(query) || q.question.toLowerCase().includes(query);
  });
  const visiblePhotos = photoShares.filter((pho) => {
    if (statusFilter !== 'all' && pho.status !== statusFilter) return false;
    if (!query) return true;
    return pho.authorName.toLowerCase().includes(query) || pho.caption.toLowerCase().includes(query);
  });

  const statusBadge = (status: ModerationStatus) => {
    const styles: Record<ModerationStatus, string> = {
      pending: 'bg-tertiary-fixed/40 text-tertiary',
      approved: 'bg-primary-fixed/60 text-primary',
      rejected: 'bg-error-container/50 text-error',
      hidden: 'bg-surface-container text-on-surface-variant',
    };
    return (
      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${styles[status]}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="space-y-8">
      {/* Search & status filters for all moderation queues */}
      <div className="flex flex-wrap items-center gap-2 bg-surface-container-lowest p-4 rounded-2xl border border-outline-variant/25">
        <input
          value={moderationSearch}
          onChange={(e) => setModerationSearch(e.target.value)}
          aria-label={lang === 'ar' ? 'بحث في المحتوى' : 'Search moderation content'}
          placeholder={lang === 'ar' ? 'بحث بالاسم أو النص...' : 'Search author or text...'}
          className="flex-1 min-w-[180px] px-3.5 py-2 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs sm:text-sm"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as ModerationStatus | 'all')}
          aria-label={lang === 'ar' ? 'تصفية الحالة' : 'Filter by status'}
          className="px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs font-bold text-primary"
        >
          <option value="all">{lang === 'ar' ? 'كل الحالات' : 'All statuses'}</option>
          <option value="pending">{lang === 'ar' ? 'قيد المراجعة' : 'Pending'}</option>
          <option value="approved">{lang === 'ar' ? 'معتمد' : 'Approved'}</option>
          <option value="hidden">{lang === 'ar' ? 'مخفي' : 'Hidden'}</option>
          <option value="rejected">{lang === 'ar' ? 'مرفوض' : 'Rejected'}</option>
        </select>
      </div>

      {/* Reviews Queue */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-2xl font-bold text-primary">
          {lang === 'ar' ? 'مراجعة التقييمات' : 'Reviews Moderation'} ({reviews.length})
        </h2>
        <div className="space-y-3">
          {visibleReviews.length === 0 && (
            <p className="text-xs text-on-surface-variant bg-surface-container-low rounded-2xl p-4">
              {lang === 'ar' ? 'لا توجد تقييمات مطابقة للتصفية.' : 'No reviews match this filter.'}
            </p>
          )}
          {visibleReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-surface-container-lowest rounded-2xl p-4 border border-outline-variant/25 flex flex-wrap items-start justify-between gap-4"
            >
              <div className="space-y-1 max-w-xl">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-bold text-primary">{rev.authorName}</span>
                  {statusBadge(rev.status)}
                  <span className="inline-flex items-center gap-0.5 text-tertiary">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    {rev.rating}
                  </span>
                </div>
                <p className="font-bold text-sm text-primary">{rev.title}</p>
                <p className="text-xs text-on-surface-variant">{rev.body}</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => moderateReview(rev.id, 'approved')}
                  className="min-h-[40px] px-3 py-1 rounded-xl bg-primary-fixed/60 text-primary text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" /> Approve
                </button>
                <button
                  type="button"
                  onClick={() => moderateReview(rev.id, 'hidden')}
                  className="min-h-[40px] px-3 py-1 rounded-xl bg-surface-container text-on-surface-variant text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <EyeOff className="w-3.5 h-3.5" /> Hide
                </button>
                <button
                  type="button"
                  onClick={() => moderateReview(rev.id, 'rejected')}
                  className="min-h-[40px] px-3 py-1 rounded-xl bg-error-container/40 text-error text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" /> Reject
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (
                      window.confirm(
                        lang === 'ar'
                          ? 'حذف هذا التقييم نهائياً من البيانات التجريبية؟'
                          : 'Permanently delete this review from the demo data?'
                      )
                    )
                      deleteReview(rev.id);
                  }}
                  aria-label="Delete review"
                  className="min-h-[40px] px-2.5 py-1 rounded-xl bg-error-container/25 text-error text-xs font-bold cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Q&A Queue */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-2xl font-bold text-primary">
          {lang === 'ar' ? 'الأسئلة والأجوبة' : 'Customer Q&A Moderation'} ({questions.length})
        </h2>
        <div className="space-y-3">
          {visibleQuestions.length === 0 && (
            <p className="text-xs text-on-surface-variant bg-surface-container-low rounded-2xl p-4">
              {lang === 'ar' ? 'لا توجد أسئلة مطابقة للتصفية.' : 'No questions match this filter.'}
            </p>
          )}
          {visibleQuestions.map((q) => {
            const draft = answerDrafts[q.id] ?? q.answer ?? '';
            return (
              <div
                key={q.id}
                className="bg-surface-container-lowest rounded-2xl p-4 border border-outline-variant/25 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-bold text-primary">{q.authorName}</span>
                    {statusBadge(q.status)}
                    <span className="text-on-surface-variant">{q.category}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        answerOrModerateQuestion(q.id, { answer: draft, status: 'approved' })
                      }
                      className="min-h-[40px] px-3 py-1 rounded-xl bg-primary text-on-primary text-xs font-bold cursor-pointer"
                    >
                      Save Reply & Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => answerOrModerateQuestion(q.id, { status: 'hidden' })}
                      className="min-h-[40px] px-3 py-1 rounded-xl bg-surface-container text-primary text-xs font-bold cursor-pointer"
                    >
                      Hide
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (
                          window.confirm(
                            lang === 'ar'
                              ? 'حذف هذا السؤال نهائياً من البيانات التجريبية؟'
                              : 'Permanently delete this customer question from the demo data?'
                          )
                        )
                          deleteQuestion(q.id);
                      }}
                      className="min-h-[40px] px-2.5 py-1 rounded-xl bg-error-container/40 text-error text-xs font-bold cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <p className="font-bold text-sm text-primary">{q.question}</p>
                <input
                  value={draft}
                  onChange={(e) => setAnswerDrafts((p) => ({ ...p, [q.id]: e.target.value }))}
                  placeholder={lang === 'ar' ? 'أضف إجابة فريق المتجر...' : 'Write store staff reply...'}
                  className="w-full px-3.5 py-2 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs sm:text-sm"
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* Customer Photos */}
      <section className="space-y-4">
        <h2 className="font-serif-display text-2xl font-bold text-primary">
          {lang === 'ar' ? 'مراجعات الصور المرفوعة' : 'Customer Pet Photos Moderation'} ({photoShares.length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visiblePhotos.length === 0 && (
            <p className="text-xs text-on-surface-variant bg-surface-container-low rounded-2xl p-4 sm:col-span-2 lg:col-span-3">
              {lang === 'ar' ? 'لا توجد صور مطابقة للتصفية.' : 'No photos match this filter.'}
            </p>
          )}
          {visiblePhotos.map((pho) => (
            <div
              key={pho.id}
              className="bg-surface-container-lowest rounded-2xl overflow-hidden border border-outline-variant/25 flex flex-col"
            >
              <img src={pho.imageUrl} alt={pho.caption} className="w-full h-36 object-cover" />
              <div className="p-3.5 space-y-2 flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-primary">{pho.authorName}</span>
                    {statusBadge(pho.status)}
                  </div>
                  <p className="text-xs text-on-surface-variant">{pho.caption}</p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-outline-variant/15">
                  <button
                    type="button"
                    onClick={() => moderatePhotoShare(pho.id, 'approved')}
                    className="px-2.5 py-1 rounded-lg bg-primary-fixed/60 text-primary text-[11px] font-bold cursor-pointer"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => moderatePhotoShare(pho.id, 'rejected')}
                    className="px-2.5 py-1 rounded-lg bg-error-container/40 text-error text-[11px] font-bold cursor-pointer"
                  >
                    Reject
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (
                        window.confirm(
                          lang === 'ar'
                            ? 'حذف صورة العميل نهائياً؟'
                            : 'Permanently delete this customer photo?'
                        )
                      )
                        deletePhotoShare(pho.id);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-surface-container text-error text-[11px] font-bold cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Customer Support Inquiries */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-secondary" />
          <h2 className="font-serif-display text-2xl font-bold text-primary">
            {lang === 'ar' ? 'استفسارات العملاء (اتصل بنا)' : 'Contact Us Customer Inquiries'} ({inquiries.length})
          </h2>
        </div>
        <div className="space-y-3">
          {inquiries.length === 0 && (
            <p className="text-xs text-on-surface-variant bg-surface-container-low rounded-2xl p-4">
              {lang === 'ar' ? 'لا توجد استفسارات واردة حالياً.' : 'No contact-form inquiries yet.'}
            </p>
          )}
          {inquiries.map((inq) => (
            <div
              key={inq.id}
              className="bg-surface-container-lowest rounded-2xl p-4 border border-outline-variant/25 flex flex-wrap items-start justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-on-surface-variant tabular-nums">
                  <span className="font-bold text-primary">{inq.customerName}</span>
                  <span>·</span>
                  <span>{inq.phone}</span>
                  <span>·</span>
                  <span className="font-semibold text-secondary">{inq.category}</span>
                  <span>·</span>
                  <span>{formatDisplayDate(inq.date, lang)}</span>
                </div>
                <p className="text-xs sm:text-sm text-primary">{inq.message}</p>
              </div>
              <button
                type="button"
                onClick={() => resolveInquiry(inq.id)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
                  inq.status === 'Resolved'
                    ? 'bg-primary-fixed/50 text-primary'
                    : 'bg-secondary text-on-secondary'
                }`}
              >
                {inq.status === 'Resolved' ? 'Resolved' : 'Mark Resolved'}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
