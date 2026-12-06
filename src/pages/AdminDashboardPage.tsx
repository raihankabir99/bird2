import React, { useMemo, useRef, useState } from 'react';
import {
  BarChart3,
  Bell,
  BookOpen,
  Boxes,
  CalendarCheck,
  Edit3,
  Info,
  LayoutDashboard,
  MessageSquare,
  Package,
  PawPrint,
  Plus,
  RotateCcw,
  Settings,
  ShoppingBag,
  Users,
  X,
} from 'lucide-react';
import {
  AnimalKind,
  CareGuideCategory,
  OrderStatus,
  ProductCategory,
  ProductItem,
  StaffRole,
} from '../types';
import { ADMIN_ROLE_PERMISSIONS, TODAY_ISO } from '../data/careDemoData';
import { ASSETS, formatSar } from '../data/catalog';
import { formatDisplayDate } from '../utils/datetime';
import { useEscapeKey } from '../utils/useEscapeKey';
import { useDialogA11y } from '../utils/useDialogA11y';
import { BrandLogo } from '../components/BrandLogo';
import { useStore } from '../context/StoreContext';
import { useCare } from '../context/CareContext';
import {
  AppointmentManagerSection,
  InventoryManagerSection,
  ModerationAndInquiriesSection,
} from '../components/admin/AdminWidgets';

type AdminTab =
  | 'overview'
  | 'appointments'
  | 'customers'
  | 'pets'
  | 'orders'
  | 'products'
  | 'inventory'
  | 'moderation'
  | 'care-content'
  | 'notifications'
  | 'reports'
  | 'settings';

const STAFF_ROLES: StaffRole[] = [
  'Owner / Admin',
  'Store Manager',
  'Store Staff',
  'Content Moderator',
];

const ORDER_STATUSES: OrderStatus[] = [
  'Pending',
  'Confirmed',
  'Processing',
  'Ready for Pickup',
  'Completed',
  'Cancelled',
];

export const AdminDashboardPage: React.FC = () => {
  const { lang, navigate, showToast } = useStore();
  const {
    activeStaffRole,
    setActiveStaffRole,
    appointments,
    customers,
    pets,
    orders,
    updateOrderStatus,
    adminProducts,
    addAdminProduct,
    updateAdminProduct,
    inventory,
    reviews,
    questions,
    photoShares,
    inquiries,
    careGuides,
    addCareGuide,
    notifications,
    markNotificationRead,
    coupons,
    addCoupon,
    toggleCouponActive,
    resetDemoCareData,
  } = useCare();

  const allowedTabs = ADMIN_ROLE_PERMISSIONS[activeStaffRole].allowedTabs;
  const [selectedTab, setSelectedTab] = useState<AdminTab>('overview');
  const activeTab: AdminTab = allowedTabs.includes(selectedTab) ? selectedTab : 'overview';

  // Product Add/Edit Modal state
  const [prodModalOpen, setProdModalOpen] = useState(false);
  const prodDialogRef = useRef<HTMLFormElement>(null);

  useEscapeKey(prodModalOpen, () => setProdModalOpen(false));
  useDialogA11y(prodModalOpen, prodDialogRef);
  const [editingProd, setEditingProd] = useState<ProductItem | null>(null);
  const [pNameEn, setPNameEn] = useState('');
  const [pNameAr, setPNameAr] = useState('');
  const [pAnimal, setPAnimal] = useState<AnimalKind>('bird');
  const [pCategory, setPCategory] = useState<ProductCategory>('food');
  const [pPrice, setPPrice] = useState('145');

  // Care Guide Add state
  const [guideTitleEn, setGuideTitleEn] = useState('');
  const [guideCategory, setGuideCategory] = useState<CareGuideCategory>('Bird Care');
  const [guideSummaryEn, setGuideSummaryEn] = useState('');

  // Coupon Add state
  const [cCode, setCCode] = useState('');
  const [cType, setCType] = useState<'percentage' | 'fixed'>('percentage');
  const [cVal, setCVal] = useState('10');
  const [cEnd, setCEnd] = useState('2026-12-31');

  // Staff list filters
  const [customerSearch, setCustomerSearch] = useState('');
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<OrderStatus | 'all'>('all');

  const navItems: { id: AdminTab; en: string; ar: string; icon: React.ReactNode }[] = [
    { id: 'overview', en: 'Overview', ar: 'نظرة عامة', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'appointments', en: 'Appointments', ar: 'المواعيد', icon: <CalendarCheck className="w-4 h-4" /> },
    { id: 'customers', en: 'Customers', ar: 'العملاء', icon: <Users className="w-4 h-4" /> },
    { id: 'pets', en: 'Pet Profiles', ar: 'ملفات الحيوانات', icon: <PawPrint className="w-4 h-4" /> },
    { id: 'orders', en: 'Orders', ar: 'الطلبات', icon: <Package className="w-4 h-4" /> },
    { id: 'products', en: 'Products', ar: 'المنتجات', icon: <ShoppingBag className="w-4 h-4" /> },
    { id: 'inventory', en: 'Inventory', ar: 'المخزون', icon: <Boxes className="w-4 h-4" /> },
    { id: 'moderation', en: 'Reviews & Q&A', ar: 'المراجعة والأسئلة', icon: <MessageSquare className="w-4 h-4" /> },
    { id: 'care-content', en: 'Care Content', ar: 'أدلة الرعاية', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'notifications', en: 'Notifications', ar: 'الإشعارات', icon: <Bell className="w-4 h-4" /> },
    { id: 'reports', en: 'Reports', ar: 'التقارير', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'settings', en: 'Settings', ar: 'الإعدادات', icon: <Settings className="w-4 h-4" /> },
  ];

  const pendingModerationCount = useMemo(
    () =>
      reviews.filter((r) => r.status === 'pending').length +
      questions.filter((q) => q.status === 'pending').length +
      photoShares.filter((p) => p.status === 'pending').length,
    [reviews, questions, photoShares]
  );

  const openAddProduct = () => {
    setEditingProd(null);
    setPNameEn('');
    setPNameAr('');
    setPAnimal('bird');
    setPCategory('food');
    setPPrice('145');
    setProdModalOpen(true);
  };

  const openEditProduct = (prod: ProductItem) => {
    setEditingProd(prod);
    setPNameEn(prod.name.en);
    setPNameAr(prod.name.ar);
    setPAnimal(prod.animalType);
    setPCategory(prod.category);
    setPPrice(String(prod.price));
    setProdModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Math.max(1, Number(pPrice) || 100);
    if (!pNameEn.trim()) return;
    if (editingProd) {
      updateAdminProduct(editingProd.id, {
        name: { en: pNameEn.trim(), ar: pNameAr.trim() || pNameEn.trim() },
        animalType: pAnimal,
        category: pCategory,
        price: numericPrice,
      });
    } else {
      addAdminProduct({
        name: { en: pNameEn.trim(), ar: pNameAr.trim() || pNameEn.trim() },
        animalType: pAnimal,
        category: pCategory,
        categoryLabel: { en: pCategory, ar: pCategory },
        price: numericPrice,
        shortDesc: {
          en: 'Demo store supply added via Admin Dashboard.',
          ar: 'منتج مضاف عبر لوحة الإدارة التجريبية.',
        },
        fullDesc: {
          en: 'Demo catalog product created inside the local staff dashboard.',
          ar: 'منتج تجريبي تم إنشاؤه من لوحة تحكم الفريق.',
        },
        inStock: true,
        sameDayDelivery: true,
        rating: 5,
        reviewCount: 0,
        image:
          pAnimal === 'fish'
            ? ASSETS.fishNeonTetra
            : pAnimal === 'tortoise'
            ? ASSETS.tortoiseHermanns
            : ASSETS.organicPellets,
        specs: [],
      });
    }
    setProdModalOpen(false);
  };

  const handleAddGuide = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guideTitleEn.trim() || !guideSummaryEn.trim()) return;
    const animalType: AnimalKind =
      guideCategory === 'Aquarium Fish Care'
        ? 'fish'
        : guideCategory === 'Tortoise Care'
        ? 'tortoise'
        : 'bird';
    addCareGuide({
      category: guideCategory,
      categoryAr: guideCategory,
      animalType,
      title: { en: guideTitleEn.trim(), ar: guideTitleEn.trim() },
      summary: { en: guideSummaryEn.trim(), ar: guideSummaryEn.trim() },
      points: [{ en: 'Added via Demo Staff Console', ar: 'مضاف من لوحة الإدارة' }],
      image:
        animalType === 'fish'
          ? ASSETS.fishNeonTetra
          : animalType === 'tortoise'
          ? ASSETS.tortoiseHermanns
          : ASSETS.scarletMacaw,
      targetRoute: 'pet-care',
      cta: { en: 'View Care Guide', ar: 'عرض دليل الرعاية' },
    });
    setGuideTitleEn('');
    setGuideSummaryEn('');
  };

  const handleAddCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = cCode.trim().toUpperCase();
    if (!/^[A-Z0-9-]{3,20}$/.test(code)) {
      showToast(
        lang === 'ar'
          ? 'رمز القسيمة يجب أن يكون 3-20 حرفاً إنجليزياً أو رقماً أو شرطة.'
          : 'Coupon code must be 3–20 letters, digits or hyphens.'
      );
      return;
    }
    if (coupons.some((coupon) => coupon.code.toUpperCase() === code)) {
      showToast(
        lang === 'ar' ? 'رمز القسيمة مستخدم بالفعل.' : 'That coupon code already exists.'
      );
      return;
    }
    const value = Number(cVal);
    if (!Number.isFinite(value) || value <= 0) {
      showToast(lang === 'ar' ? 'قيمة الخصم غير صحيحة.' : 'Enter a valid discount value.');
      return;
    }
    if (cType === 'percentage' && value > 100) {
      showToast(
        lang === 'ar' ? 'نسبة الخصم لا يمكن أن تتجاوز 100%.' : 'A percentage discount cannot exceed 100%.'
      );
      return;
    }
    if (!cEnd || cEnd < TODAY_ISO) {
      showToast(
        lang === 'ar'
          ? 'تاريخ الانتهاء يجب أن يكون اليوم أو لاحقاً.'
          : 'The expiry date must be today or later.'
      );
      return;
    }
    addCoupon({
      code,
      discountType: cType,
      discountValue: value,
      startDate: TODAY_ISO,
      expiryDate: cEnd,
      active: true,
    });
    setCCode('');
  };

  const filteredCustomers = customers.filter((customer) => {
    const query = customerSearch.trim().toLowerCase();
    if (!query) return true;
    return (
      customer.name.toLowerCase().includes(query) ||
      customer.phone.toLowerCase().includes(query) ||
      customer.email.toLowerCase().includes(query) ||
      customer.city.toLowerCase().includes(query)
    );
  });

  const filteredOrders = orders.filter((order) => {
    if (orderStatusFilter !== 'all' && order.status !== orderStatusFilter) return false;
    const query = orderSearch.trim().toLowerCase();
    if (!query) return true;
    return (
      order.orderNumber.toLowerCase().includes(query) ||
      order.customerName.toLowerCase().includes(query) ||
      order.phone.toLowerCase().includes(query)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6">
      {/* Top Staff Banner & Demo Role Switcher */}
      <header className="bg-surface-container-lowest rounded-[28px] p-5 sm:p-6 border border-outline-variant/25 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <BrandLogo size="sm" lang={lang} decorative />
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-tertiary-fixed/40 text-tertiary text-[11px] font-bold">
                <Info className="w-3.5 h-3.5" />
                <span>
                  {lang === 'ar'
                    ? 'وضع المعاينة الإدارية التجريبي (بدون خادم أو صلاحيات أمان حقيقية)'
                    : 'Demo Staff Dashboard Mode — Frontend Role Preview Only (No Backend Auth)'}
                </span>
              </div>
            </div>
            <h1 className="font-serif-display text-2xl sm:text-3xl font-bold text-primary">
              {lang === 'ar' ? 'لوحة إدارة متجر كوزي نيست' : 'CozyNest — Staff Dashboard'}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="space-y-1">
              <label htmlFor="staff-role-select" className="text-[11px] font-bold text-on-surface-variant block">
                {lang === 'ar' ? 'معاينة دور الموظف:' : 'Switch Demo Staff Role:'}
              </label>
              <select
                id="staff-role-select"
                value={activeStaffRole}
                onChange={(e) => setActiveStaffRole(e.target.value as StaffRole)}
                className="px-3.5 py-2 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs font-bold text-primary"
              >
                {STAFF_ROLES.map((role) => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => navigate('home')}
              className="min-h-[40px] px-4 py-2 rounded-full bg-surface-container hover:bg-surface-container-high text-primary text-xs font-bold cursor-pointer self-end"
            >
              {lang === 'ar' ? 'العودة للمتجر' : 'Return to Storefront'}
            </button>
          </div>
        </div>

        <p className="text-xs text-on-surface-variant bg-surface-container-low rounded-xl px-4 py-2.5">
          <strong className="text-primary">{activeStaffRole}:</strong>{' '}
          {lang === 'ar'
            ? ADMIN_ROLE_PERMISSIONS[activeStaffRole].descriptionAr
            : ADMIN_ROLE_PERMISSIONS[activeStaffRole].descriptionEn}
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Responsive Sidebar */}
        <aside className="lg:col-span-3 bg-surface-container-lowest rounded-3xl p-3 border border-outline-variant/25">
          <nav
            aria-label={lang === 'ar' ? 'أقسام لوحة الإدارة' : 'Admin sections'}
            className="flex lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible pb-1 lg:pb-0"
          >
            {navItems
              .filter((item) => allowedTabs.includes(item.id))
              .map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedTab(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`min-h-[42px] px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-bold inline-flex items-center gap-2.5 shrink-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-primary text-on-primary shadow-xs'
                        : 'text-on-surface-variant hover:text-primary hover:bg-surface-container-low'
                    }`}
                  >
                    {item.icon}
                    <span>{lang === 'ar' ? item.ar : item.en}</span>
                  </button>
                );
              })}
          </nav>
        </aside>

        {/* Main Workspace */}
        <div className="lg:col-span-9 space-y-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25">
                  <p className="text-xs font-semibold text-on-surface-variant">
                    {lang === 'ar' ? 'زيارات المتجر اليوم' : 'Visits Today'}
                  </p>
                  <p className="font-serif-display text-3xl font-bold text-primary mt-1 tabular-nums">
                    {appointments.filter((a) => a.date === TODAY_ISO && a.status !== 'Cancelled').length}
                  </p>
                </div>
                <div className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25">
                  <p className="text-xs font-semibold text-on-surface-variant">
                    {lang === 'ar' ? 'قيد المراجعة' : 'Pending Moderation'}
                  </p>
                  <p className="font-serif-display text-3xl font-bold text-secondary mt-1 tabular-nums">
                    {pendingModerationCount}
                  </p>
                </div>
                <div className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25">
                  <p className="text-xs font-semibold text-on-surface-variant">
                    {lang === 'ar' ? 'استفسارات مفتوحة' : 'Open Inquiries'}
                  </p>
                  <p className="font-serif-display text-3xl font-bold text-primary mt-1 tabular-nums">
                    {inquiries.filter((i) => i.status === 'Open').length}
                  </p>
                </div>
                <div className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25">
                  <p className="text-xs font-semibold text-on-surface-variant">
                    {lang === 'ar' ? 'تنبيه مخزون تجريبي' : 'Demo Stock Alerts'}
                  </p>
                  <p className="font-serif-display text-3xl font-bold text-tertiary mt-1 tabular-nums">
                    {inventory.filter((i) => i.status !== 'In Stock').length}
                  </p>
                </div>
              </div>

              <div className="bg-surface-container-lowest rounded-3xl p-6 border border-outline-variant/25 space-y-3">
                <h2 className="font-serif-display text-xl font-bold text-primary">
                  {lang === 'ar' ? 'مهام الفريق اليومية' : 'Today’s Store Operations Summary'}
                </h2>
                <p className="text-sm text-on-surface-variant">
                  {lang === 'ar'
                    ? 'اختر قسماً من القائمة لمراجعة مواعيد زيارة المتجر، متابعة الطلبات، تعديل المخزون التجريبي، أو اعتماد تقييمات وصور العملاء.'
                    : 'Use the menu to confirm incoming Al Hofuf store visits, update order pickup readiness, adjust demo stock counts, or moderate customer reviews & Q&A.'}
                </p>
              </div>
            </div>
          )}

          {activeTab === 'appointments' && <AppointmentManagerSection />}

          {activeTab === 'customers' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-serif-display text-2xl font-bold text-primary">
                  {lang === 'ar' ? 'قائمة العملاء (تجريبي)' : 'Customers Directory (Demo)'}
                </h2>
                <input
                  value={customerSearch}
                  onChange={(e) => setCustomerSearch(e.target.value)}
                  aria-label={lang === 'ar' ? 'بحث العملاء' : 'Search customers'}
                  placeholder={lang === 'ar' ? 'بحث بالاسم أو الجوال...' : 'Search name, phone or city...'}
                  className="px-3.5 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant/40 text-xs w-full sm:w-64"
                />
              </div>
              {filteredCustomers.length === 0 && (
                <p className="text-xs text-on-surface-variant bg-surface-container-low rounded-2xl p-4">
                  {lang === 'ar' ? 'لا يوجد عملاء مطابقون للبحث.' : 'No customers match that search.'}
                </p>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredCustomers.map((c) => {
                  const petCount = pets.filter((p) => p.customerId === c.id).length;
                  return (
                    <div
                      key={c.id}
                      className="bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant/25 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-primary">{c.name}</h3>
                        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-primary-fixed/50 text-primary font-bold tabular-nums">
                          {petCount} {lang === 'ar' ? 'ملفات' : 'pets'}
                        </span>
                      </div>
                      <p className="text-xs text-on-surface-variant tabular-nums">{c.phone}</p>
                      <p className="text-xs text-on-surface-variant">{c.email} · {c.city}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'pets' && (
            <div className="space-y-4">
              <h2 className="font-serif-display text-2xl font-bold text-primary">
                {lang === 'ar' ? 'ملفات الطيور والأسماك والسلاحف' : 'Customer Pet Profiles (Birds, Fish & Tortoises)'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pets.map((p) => (
                  <div
                    key={p.id}
                    className="bg-surface-container-lowest rounded-2xl p-4 border border-outline-variant/25 flex items-center gap-4"
                  >
                    <img src={p.photo} alt={p.name} className="w-16 h-16 rounded-2xl object-cover shrink-0" />
                    <div className="space-y-0.5">
                      <h3 className="font-bold text-primary">{p.name}</h3>
                      <p className="text-xs font-semibold text-secondary">
                        {p.species} · {p.category}
                      </p>
                      <p className="text-xs text-on-surface-variant">{p.ageOrDob}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-4">
              <h2 className="font-serif-display text-2xl font-bold text-primary">
                {lang === 'ar' ? 'إدارة الطلبات' : 'Orders Management (Demo + Session)'}
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  aria-label={lang === 'ar' ? 'بحث الطلبات' : 'Search orders'}
                  placeholder={lang === 'ar' ? 'بحث برقم الطلب أو العميل...' : 'Search order number or customer...'}
                  className="px-3.5 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant/40 text-xs flex-1 min-w-[180px]"
                />
                <select
                  value={orderStatusFilter}
                  onChange={(e) => setOrderStatusFilter(e.target.value as OrderStatus | 'all')}
                  aria-label={lang === 'ar' ? 'تصفية حالة الطلب' : 'Filter order status'}
                  className="px-3 py-2 rounded-xl bg-surface-container-lowest border border-outline-variant/40 text-xs font-bold text-primary"
                >
                  <option value="all">{lang === 'ar' ? 'كل الحالات' : 'All statuses'}</option>
                  {ORDER_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
              {filteredOrders.length === 0 && (
                <p className="text-xs text-on-surface-variant bg-surface-container-low rounded-2xl p-4">
                  {lang === 'ar' ? 'لا توجد طلبات مطابقة.' : 'No orders match this filter.'}
                </p>
              )}
              <div className="space-y-3">
                {filteredOrders.map((ord) => (
                  <div
                    key={ord.id}
                    className="bg-surface-container-lowest rounded-2xl p-4 border border-outline-variant/25 flex flex-wrap items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-secondary tabular-nums">
                        {ord.orderNumber} · {formatDisplayDate(ord.date, lang)} · {formatSar(ord.totalSar, lang)}
                      </p>
                      <p className="font-bold text-sm text-primary">
                        {ord.customerName} ({ord.fulfillment === 'pickup' ? 'Store Pickup' : 'Courier'})
                      </p>
                    </div>
                    <select
                      value={ord.status}
                      onChange={(e) => updateOrderStatus(ord.id, e.target.value as OrderStatus)}
                      className="px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs font-bold text-primary"
                    >
                      {ORDER_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-serif-display text-2xl font-bold text-primary">
                  {lang === 'ar' ? 'إدارة المنتجات' : 'Products Catalog Management'} ({adminProducts.length})
                </h2>
                <button
                  type="button"
                  onClick={openAddProduct}
                  className="min-h-[40px] px-4 py-2 rounded-full bg-secondary text-on-secondary text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{lang === 'ar' ? 'إضافة منتج (تجريبي)' : 'Add Demo Product'}</span>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {adminProducts.map((prod) => (
                  <div
                    key={prod.id}
                    className="bg-surface-container-lowest rounded-2xl p-4 border border-outline-variant/25 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={prod.image}
                        alt={prod.name[lang]}
                        className="w-14 h-14 rounded-xl object-cover shrink-0"
                      />
                      <div>
                        <p className="font-bold text-sm text-primary">{prod.name[lang]}</p>
                        <p className="text-xs text-on-surface-variant">
                          {prod.animalType} · {prod.category} · {formatSar(prod.price, lang)}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => openEditProduct(prod)}
                      className="min-h-[36px] px-3 py-1.5 rounded-xl bg-surface-container text-primary text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      {lang === 'ar' ? 'تعديل' : 'Edit'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'inventory' && <InventoryManagerSection />}
          {activeTab === 'moderation' && <ModerationAndInquiriesSection />}

          {activeTab === 'care-content' && (
            <div className="space-y-6">
              <h2 className="font-serif-display text-2xl font-bold text-primary">
                {lang === 'ar' ? 'إدارة أدلة الرعاية' : 'Care Guides Content Manager'}
              </h2>
              <form
                onSubmit={handleAddGuide}
                className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25 space-y-3"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    required
                    value={guideTitleEn}
                    onChange={(e) => setGuideTitleEn(e.target.value)}
                    placeholder={lang === 'ar' ? 'عنوان الدليل الجديد' : 'New care guide title'}
                    className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm"
                  />
                  <select
                    value={guideCategory}
                    onChange={(e) => setGuideCategory(e.target.value as CareGuideCategory)}
                    className="px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs font-bold"
                  >
                    <option value="Bird Care">Bird Care</option>
                    <option value="Aquarium Fish Care">Aquarium Fish Care</option>
                    <option value="Tortoise Care">Tortoise Care</option>
                    <option value="Nutrition">Nutrition</option>
                    <option value="Habitat & Accessories">Habitat & Accessories</option>
                  </select>
                </div>
                <textarea
                  required
                  rows={2}
                  value={guideSummaryEn}
                  onChange={(e) => setGuideSummaryEn(e.target.value)}
                  placeholder={lang === 'ar' ? 'ملخص الدليل...' : 'Short practical summary...'}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm"
                />
                <button
                  type="submit"
                  className="min-h-[40px] px-5 py-2 rounded-full bg-primary text-on-primary text-xs font-bold cursor-pointer"
                >
                  {lang === 'ar' ? 'نشر الدليل' : 'Publish Guide (Demo)'}
                </button>
              </form>

              <div className="space-y-3">
                {careGuides.length === 0 && (
                  <p className="text-xs text-on-surface-variant bg-surface-container-low rounded-2xl p-4">
                    {lang === 'ar' ? 'لا توجد أدلة رعاية منشورة.' : 'No care guides published yet.'}
                  </p>
                )}
                {careGuides.map((g) => (
                  <div
                    key={g.id}
                    className="bg-surface-container-lowest rounded-2xl p-4 border border-outline-variant/25"
                  >
                    <span className="text-[11px] font-bold text-secondary">{g.category}</span>
                    <h3 className="font-bold text-sm text-primary">{g.title[lang]}</h3>
                    <p className="text-xs text-on-surface-variant">{g.summary[lang]}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-4">
              <h2 className="font-serif-display text-2xl font-bold text-primary">
                {lang === 'ar' ? 'إشعارات الفريق' : 'Staff & Store Notifications'}
              </h2>
              {notifications.length === 0 && (
                <p className="text-xs text-on-surface-variant bg-surface-container-low rounded-2xl p-4">
                  {lang === 'ar' ? 'لا توجد إشعارات للفريق.' : 'No staff notifications yet.'}
                </p>
              )}
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className="bg-surface-container-lowest rounded-2xl p-4 border border-outline-variant/25 flex items-start justify-between gap-3"
                >
                  <div className="space-y-1">
                    <p className="text-[11px] font-bold text-secondary uppercase">
                      {n.audience} · {formatDisplayDate(n.date, lang)}
                    </p>
                    <h3 className="font-bold text-sm text-primary">{n.title[lang]}</h3>
                    <p className="text-xs text-on-surface-variant">{n.body[lang]}</p>
                  </div>
                  {!n.read && (
                    <button
                      type="button"
                      onClick={() => markNotificationRead(n.id)}
                      className="px-3 py-1.5 rounded-xl bg-surface-container text-primary text-xs font-bold cursor-pointer"
                    >
                      {lang === 'ar' ? 'تعليم كمقروء' : 'Mark Read'}
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="space-y-6">
              <h2 className="font-serif-display text-2xl font-bold text-primary">
                {lang === 'ar' ? 'تقارير المتجر المختصرة (تجريبي)' : 'Lightweight Store Summary (Demo)'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25 space-y-3">
                  <h3 className="font-bold text-sm text-primary">
                    {lang === 'ar' ? 'ملخص حالات المواعيد' : 'Appointments by Status'}
                  </h3>
                  {(['Pending', 'Confirmed', 'Arrived', 'Completed', 'Cancelled'] as const).map(
                    (st) => (
                      <div key={st} className="flex justify-between text-xs sm:text-sm">
                        <span className="text-on-surface-variant">{st}</span>
                        <span className="font-bold text-primary tabular-nums">
                          {appointments.filter((a) => a.status === st).length}
                        </span>
                      </div>
                    )
                  )}
                </div>
                <div className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25 space-y-3">
                  <h3 className="font-bold text-sm text-primary">
                    {lang === 'ar' ? 'توزيع الحيوانات المسجلة' : 'Pet Profiles by Allowed Category'}
                  </h3>
                  {(['bird', 'fish', 'tortoise'] as AnimalKind[]).map((kind) => (
                    <div key={kind} className="flex justify-between text-xs sm:text-sm">
                      <span className="text-on-surface-variant capitalize">{kind}</span>
                      <span className="font-bold text-primary tabular-nums">
                        {pets.filter((p) => p.category === kind).length}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <h2 className="font-serif-display text-2xl font-bold text-primary">
                {lang === 'ar' ? 'الإعدادات والقسائم (تجريبي)' : 'Store Settings & Demo Coupons'}
              </h2>

              <div className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25 space-y-4">
                <h3 className="font-bold text-base text-primary">
                  {lang === 'ar' ? 'أكواد الخصم التجريبية' : 'Coupons & Promotions Manager'}
                </h3>
                <form onSubmit={handleAddCoupon} className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                  <input
                    required
                    aria-label={lang === 'ar' ? 'رمز القسيمة' : 'Coupon code'}
                    value={cCode}
                    onChange={(e) => setCCode(e.target.value)}
                    placeholder="CODE2026"
                    className="px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs font-bold uppercase"
                  />
                  <select
                    value={cType}
                    onChange={(e) => setCType(e.target.value as 'percentage' | 'fixed')}
                    className="px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs font-bold"
                  >
                    <option value="percentage">% Percent</option>
                    <option value="fixed">SAR Fixed</option>
                  </select>
                  <input
                    type="number"
                    min="1"
                    aria-label={lang === 'ar' ? 'قيمة الخصم' : 'Discount value'}
                    value={cVal}
                    onChange={(e) => setCVal(e.target.value)}
                    className="px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs tabular-nums"
                  />
                  <input
                    type="date"
                    aria-label="Coupon Expiry Date"
                    value={cEnd}
                    onChange={(e) => setCEnd(e.target.value)}
                    className="px-3 py-2 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs tabular-nums"
                  />
                  <button
                    type="submit"
                    className="min-h-[38px] px-4 py-2 rounded-xl bg-secondary text-on-secondary text-xs font-bold cursor-pointer col-span-2 sm:col-span-1"
                  >
                    {lang === 'ar' ? 'إضافة قسيمة' : 'Add Coupon'}
                  </button>
                </form>

                <div className="space-y-2">
                  {coupons.map((cpn) => (
                    <div
                      key={cpn.id}
                      className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-surface-container-low text-xs"
                    >
                      <span className="font-bold text-primary">
                        {cpn.code} — {cpn.discountValue}
                        {cpn.discountType === 'percentage' ? '%' : ' SAR'} (until {cpn.expiryDate})
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleCouponActive(cpn.id)}
                        className={`px-3 py-1 rounded-full font-bold cursor-pointer ${
                          cpn.active
                            ? 'bg-primary text-on-primary'
                            : 'bg-surface-container text-on-surface-variant'
                        }`}
                      >
                        {cpn.active ? 'Active' : 'Disabled'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-bold text-sm text-primary">
                    {lang === 'ar' ? 'استعادة بيانات العرض التجريبية' : 'Reset Local Demo State'}
                  </h3>
                  <p className="text-xs text-on-surface-variant">
                    {lang === 'ar'
                      ? 'يعيد المواعيد والحيوانات والمراجعات وأرصدة المخزون التجريبية الأصلية المحفوظة في هذا المتصفح.'
                      : 'Restores original demo appointments, pets, reviews, and stock counts in localStorage.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (
                      window.confirm(
                        lang === 'ar'
                          ? 'استعادة جميع البيانات التجريبية؟ سيتم فقدان تعديلات هذه الجلسة.'
                          : 'Reset all local demo data? Changes made in this session will be lost.'
                      )
                    )
                      resetDemoCareData();
                  }}
                  className="min-h-[40px] px-4 py-2 rounded-full border border-secondary text-secondary text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  {lang === 'ar' ? 'استعادة البيانات التجريبية' : 'Reset Demo Data'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Product Add/Edit Modal */}
      {prodModalOpen && (
        <div
          className="fixed inset-0 z-[70] bg-on-surface/55 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setProdModalOpen(false)}
        >
          <form
            ref={prodDialogRef}
            onSubmit={handleSaveProduct}
            onClick={(e) => e.stopPropagation()}
            aria-labelledby="admin-product-dialog-title"
            className="bg-surface-container-lowest rounded-[28px] max-w-md w-full p-6 space-y-4 border border-outline-variant/30 shadow-xl relative"
          >
            <button
              type="button"
              onClick={() => setProdModalOpen(false)}
              aria-label={lang === 'ar' ? 'إغلاق' : 'Close'}
              className="absolute top-4 end-4 w-10 h-10 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface-variant cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <h3
              id="admin-product-dialog-title"
              className="font-serif-display text-xl font-bold text-primary"
            >
              {editingProd
                ? lang === 'ar'
                  ? 'تعديل منتج (تجريبي)'
                  : 'Edit Product (Demo)'
                : lang === 'ar'
                  ? 'إضافة منتج (تجريبي)'
                  : 'Add Product (Demo)'}
            </h3>
            <input
              required
              value={pNameEn}
              onChange={(e) => setPNameEn(e.target.value)}
              placeholder="Product Name (English)"
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm"
            />
            <input
              value={pNameAr}
              onChange={(e) => setPNameAr(e.target.value)}
              placeholder="اسم المنتج (عربي)"
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={pAnimal}
                onChange={(e) => setPAnimal(e.target.value as AnimalKind)}
                className="px-3 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs font-bold"
              >
                <option value="bird">Bird</option>
                <option value="fish">Small Fish</option>
                <option value="tortoise">Tortoise</option>
              </select>
              <select
                value={pCategory}
                onChange={(e) => setPCategory(e.target.value as ProductCategory)}
                className="px-3 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-xs font-bold"
              >
                <option value="food">Food & Nutrition</option>
                <option value="cages">Cages & Tanks</option>
                <option value="perches">Perches</option>
                <option value="toys">Toys</option>
                <option value="health">Health & Care</option>
              </select>
            </div>
            <input
              type="number"
              min="1"
              required
              value={pPrice}
              onChange={(e) => setPPrice(e.target.value)}
              placeholder="Price (SAR)"
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm tabular-nums"
            />
            <button
              type="submit"
              className="w-full min-h-[42px] bg-secondary text-on-secondary rounded-full text-xs font-bold cursor-pointer"
            >
              {editingProd
                ? lang === 'ar'
                  ? 'حفظ تغييرات المنتج'
                  : 'Save Product Changes'
                : lang === 'ar'
                  ? 'إنشاء منتج تجريبي'
                  : 'Create Demo Product'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
