import React, { useRef, useState } from 'react';
import {
  Bell,
  Bookmark,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  Edit3,
  HeartPulse,
  Info,
  MessageSquare,
  Package,
  PawPrint,
  RotateCcw,
  Stethoscope,
  User,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useCare } from '../context/CareContext';
import { BookingHistory } from '../components/care/BookingHistory';
import { PetProfilesSection } from '../components/care/PetProfilesSection';
import { CareJournalSection } from '../components/care/CareJournalSection';
import { RemindersAndHealthSection } from '../components/care/RemindersAndHealthSection';
import {
  CommunityInteractionSection,
  SavedCareGuidesSection,
} from '../components/care/CommunityAndGuidesSection';
import { OrderHistorySection } from '../components/care/OrderHistorySection';
import { BrandLogo } from '../components/BrandLogo';
import { formatDisplayDate } from '../utils/datetime';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type CarePortalTab =
  | 'overview'
  | 'pets'
  | 'journal'
  | 'reminders-health'
  | 'appointments'
  | 'orders'
  | 'guides'
  | 'community'
  | 'notifications';

export const CustomerCarePortalPage: React.FC = () => {
  const { lang, navigate, showToast } = useStore();
  const {
    customerProfile,
    updateCustomerProfile,
    pets,
    journalEntries,
    reminders,
    appointments,
    orders,
    savedGuideIds,
    notifications,
    markNotificationRead,
    resetDemoCareData,
  } = useCare();

  const [activeTab, setActiveTab] = useState<CarePortalTab>('overview');
  const [editingProfile, setEditingProfile] = useState(false);
  const [name, setName] = useState(customerProfile.name);
  const [phone, setPhone] = useState(customerProfile.phone);
  const [email, setEmail] = useState(customerProfile.email);
  const [city, setCity] = useState(customerProfile.city);
  const [profileError, setProfileError] = useState<string | null>(null);

  const customerNotifications = notifications.filter((n) => n.audience === 'customer');
  const unreadCount = customerNotifications.filter((n) => !n.read).length;

  const tabs: { id: CarePortalTab; labelEn: string; labelAr: string; icon: React.ReactNode }[] = [
    { id: 'overview', labelEn: 'Overview & Profile', labelAr: 'الملف الشخصي والملخص', icon: <User className="w-4 h-4" /> },
    { id: 'pets', labelEn: `My Pets (${pets.length})`, labelAr: `حيواناتي (${pets.length})`, icon: <PawPrint className="w-4 h-4" /> },
    { id: 'journal', labelEn: 'My Care Journal', labelAr: 'سجل الرعاية', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'reminders-health', labelEn: 'Reminders & Health', labelAr: 'التذكيرات والصحة', icon: <HeartPulse className="w-4 h-4" /> },
    { id: 'appointments', labelEn: 'My Appointments', labelAr: 'مواعيد الزيارة', icon: <CalendarCheck className="w-4 h-4" /> },
    { id: 'orders', labelEn: 'My Orders', labelAr: 'طلباتي', icon: <Package className="w-4 h-4" /> },
    { id: 'guides', labelEn: 'Saved Care Guides', labelAr: 'الأدلة المحفوظة', icon: <Bookmark className="w-4 h-4" /> },
    { id: 'community', labelEn: 'Q&A, Reviews & Photos', labelAr: 'الأسئلة والتقييمات', icon: <MessageSquare className="w-4 h-4" /> },
    {
      id: 'notifications',
      labelEn: unreadCount > 0 ? `Notifications (${unreadCount})` : 'Notifications',
      labelAr: unreadCount > 0 ? `الإشعارات (${unreadCount})` : 'الإشعارات',
      icon: <Bell className="w-4 h-4" />,
    },
  ];

  const tabRefs = useRef<Partial<Record<CarePortalTab, HTMLButtonElement | null>>>({});

  // Arrow keys move between tabs (RTL-aware), Home/End jump to the edges.
  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    const { key } = event;
    if (key !== 'ArrowRight' && key !== 'ArrowLeft' && key !== 'Home' && key !== 'End') return;
    event.preventDefault();
    const currentIndex = tabs.findIndex((tab) => tab.id === activeTab);
    let nextIndex = currentIndex;
    if (key === 'Home') {
      nextIndex = 0;
    } else if (key === 'End') {
      nextIndex = tabs.length - 1;
    } else {
      const step = key === 'ArrowRight' ? (lang === 'ar' ? -1 : 1) : lang === 'ar' ? 1 : -1;
      nextIndex = (currentIndex + step + tabs.length) % tabs.length;
    }
    const nextTab = tabs[nextIndex];
    if (!nextTab) return;
    setActiveTab(nextTab.id);
    tabRefs.current[nextTab.id]?.focus();
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setProfileError(
        lang === 'ar' ? 'يرجى إدخال الاسم الكامل.' : 'Please enter your full name.'
      );
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      setProfileError(
        lang === 'ar'
          ? 'يرجى إدخال رقم جوال صحيح (7 إلى 15 رقماً).'
          : 'Please enter a valid phone number (7 to 15 digits).'
      );
      return;
    }
    if (email.trim() && !EMAIL_PATTERN.test(email.trim())) {
      setProfileError(
        lang === 'ar' ? 'صيغة البريد الإلكتروني غير صحيحة.' : 'Please enter a valid email address.'
      );
      return;
    }
    setProfileError(null);
    updateCustomerProfile({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      city: city.trim(),
    });
    setEditingProfile(false);
    showToast(lang === 'ar' ? 'تم حفظ بيانات الحساب التجريبي' : 'Demo account profile saved');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12 space-y-6">
      {/* Header Banner */}
      <header className="bg-surface-container-lowest rounded-3xl sm:rounded-[32px] p-6 sm:p-8 border border-outline-variant/25 shadow-xs space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <BrandLogo size="sm" lang={lang} decorative />
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary-fixed/45 text-primary text-[11px] font-bold">
                <Info className="w-3.5 h-3.5" />
                <span>
                  {lang === 'ar'
                    ? 'حساب عميل تجريبي — تُحفظ البيانات محلياً في هذا المتصفح فقط ولا تتزامن بين الأجهزة'
                    : 'Frontend Demo — data is stored only in this browser and is not synced across devices'}
                </span>
              </div>
            </div>
            <h1 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl font-bold text-primary">
              {lang === 'ar'
                ? `مرحباً بك في بوابة الرعاية، ${customerProfile.name}`
                : `Welcome to Your Care Portal, ${customerProfile.name}`}
            </h1>
            <p className="text-sm text-on-surface-variant">
              {lang === 'ar'
                ? 'أدر ملفات طيورك وأسماكك وسلاحفك، يوميات الرعاية، التذكيرات، مواعيد زيارة المتجر، والطلبات.'
                : 'Manage your Birds, Small Aquarium Fish, and Tortoises, daily care journal, reminders, store visits, and order history.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => navigate('visit-booking')}
              className="min-h-[42px] px-4 py-2 rounded-full bg-secondary hover:bg-secondary-container text-on-secondary text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>{lang === 'ar' ? 'حجز زيارة المتجر' : 'Book Store Visit'}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('vet-clinics')}
              className="min-h-[42px] px-4 py-2 rounded-full bg-surface-container hover:bg-surface-container-high text-primary text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Stethoscope className="w-4 h-4 text-secondary" />
              <span>{lang === 'ar' ? 'العيادات البيطرية القريبة' : 'Nearby Vet Clinics'}</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav
          role="tablist"
          aria-label={lang === 'ar' ? 'أقسام بوابة العميل' : 'Customer Care Navigation'}
          onKeyDown={handleTabKeyDown}
          className="flex items-center gap-2 overflow-x-auto pb-1 pt-2 border-t border-outline-variant/20"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                ref={(element) => {
                  tabRefs.current[tab.id] = element;
                }}
                type="button"
                role="tab"
                id={`care-tab-${tab.id}`}
                aria-selected={active}
                aria-controls={`care-panel-${tab.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] px-3.5 py-2 rounded-full text-xs font-bold inline-flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  active
                    ? 'bg-primary text-on-primary shadow-xs'
                    : 'bg-surface-container-low text-on-surface-variant hover:text-primary hover:bg-surface-container'
                }`}
              >
                {tab.icon}
                <span>{lang === 'ar' ? tab.labelAr : tab.labelEn}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* Active Tab Content */}
      <section
        role="tabpanel"
        id={`care-panel-${activeTab}`}
        aria-labelledby={`care-tab-${activeTab}`}
        tabIndex={0}
        className="focus:outline-none"
      >
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <button
                type="button"
                onClick={() => setActiveTab('pets')}
                className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25 text-start hover:border-primary transition-colors cursor-pointer"
              >
                <p className="text-xs font-semibold text-on-surface-variant">
                  {lang === 'ar' ? 'ملفات حيواناتي' : 'Registered Pets'}
                </p>
                <p className="font-serif-display text-3xl font-bold text-primary mt-1 tabular-nums">
                  {pets.length}
                </p>
                <p className="text-[11px] text-secondary font-bold mt-1">
                  {lang === 'ar' ? 'طيور · أسماك · سلاحف' : 'Birds · Fish · Tortoises'}
                </p>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('journal')}
                className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25 text-start hover:border-primary transition-colors cursor-pointer"
              >
                <p className="text-xs font-semibold text-on-surface-variant">
                  {lang === 'ar' ? 'تدوينات الرعاية' : 'Journal Logs'}
                </p>
                <p className="font-serif-display text-3xl font-bold text-primary mt-1 tabular-nums">
                  {journalEntries.length}
                </p>
                <p className="text-[11px] text-secondary font-bold mt-1">
                  {lang === 'ar' ? 'إضافة أو مراجعة السجل' : 'Track daily routines'}
                </p>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('reminders-health')}
                className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25 text-start hover:border-primary transition-colors cursor-pointer"
              >
                <p className="text-xs font-semibold text-on-surface-variant">
                  {lang === 'ar' ? 'التذكيرات النشطة' : 'Open Reminders'}
                </p>
                <p className="font-serif-display text-3xl font-bold text-primary mt-1 tabular-nums">
                  {reminders.filter((r) => !r.completed).length}
                </p>
                <p className="text-[11px] text-secondary font-bold mt-1">
                  {lang === 'ar' ? 'التغذية وتغيير المياه' : 'Feeding & water tasks'}
                </p>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('guides')}
                className="bg-surface-container-lowest rounded-3xl p-5 border border-outline-variant/25 text-start hover:border-primary transition-colors cursor-pointer"
              >
                <p className="text-xs font-semibold text-on-surface-variant">
                  {lang === 'ar' ? 'الأدلة المحفوظة' : 'Saved Guides'}
                </p>
                <p className="font-serif-display text-3xl font-bold text-primary mt-1 tabular-nums">
                  {savedGuideIds.length}
                </p>
                <p className="text-[11px] text-secondary font-bold mt-1">
                  {lang === 'ar' ? 'الأدلة الرسمية للمتجر' : 'Care articles bookmarked'}
                </p>
              </button>
            </div>

            {/* Profile Card + Edit */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 bg-surface-container-lowest rounded-3xl p-6 border border-outline-variant/25 space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="font-serif-display text-2xl font-bold text-primary">
                      {lang === 'ar' ? 'الملف الشخصي (تجريبي)' : 'Customer Profile (Demo)'}
                    </h2>
                    <p className="text-xs text-on-surface-variant">
                      {lang === 'ar'
                        ? 'لا يتطلب تسجيل دخول حقيقي — يمكنك تعديل البيانات لتخصيص التجربة.'
                        : 'No backend sign-in required. Edit your demo profile details locally.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingProfile((p) => !p)}
                    className="min-h-[40px] px-4 py-2 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>{editingProfile ? (lang === 'ar' ? 'إلغاء' : 'Cancel') : lang === 'ar' ? 'تعديل' : 'Edit Profile'}</span>
                  </button>
                </div>

                {editingProfile ? (
                  <form onSubmit={handleSaveProfile} className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {profileError && (
                      <p role="alert" className="sm:col-span-2 text-xs font-semibold text-error bg-error/10 border border-error/25 rounded-xl px-3.5 py-2.5">
                        {profileError}
                      </p>
                    )}
                    <input
                      required
                      aria-label={lang === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (profileError) setProfileError(null);
                      }}
                      placeholder={lang === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                      className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm"
                    />
                    <input
                      required
                      type="tel"
                      aria-label={lang === 'ar' ? 'رقم الجوال' : 'Phone Number'}
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (profileError) setProfileError(null);
                      }}
                      placeholder={lang === 'ar' ? 'رقم الجوال' : 'Phone Number'}
                      className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm tabular-nums"
                    />
                    <input
                      type="email"
                      aria-label={lang === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (profileError) setProfileError(null);
                      }}
                      placeholder={lang === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                      className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm"
                    />
                    <input
                      aria-label={lang === 'ar' ? 'المدينة' : 'City / Area'}
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder={lang === 'ar' ? 'المدينة' : 'City / Area'}
                      className="px-4 py-2.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-sm"
                    />
                    <div className="sm:col-span-2">
                      <button
                        type="submit"
                        className="min-h-[42px] px-6 py-2.5 rounded-full bg-secondary hover:bg-secondary-container text-on-secondary text-xs font-bold cursor-pointer"
                      >
                        {lang === 'ar' ? 'حفظ التغييرات' : 'Save Demo Profile'}
                      </button>
                    </div>
                  </form>
                ) : (
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-surface-container-low rounded-2xl p-4">
                    <div>
                      <dt className="text-xs text-on-surface-variant">{lang === 'ar' ? 'الاسم' : 'Name'}</dt>
                      <dd className="font-bold text-primary">{customerProfile.name}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-on-surface-variant">{lang === 'ar' ? 'الجوال' : 'Phone'}</dt>
                      <dd className="font-bold text-primary tabular-nums">{customerProfile.phone}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-on-surface-variant">{lang === 'ar' ? 'البريد الإلكتروني' : 'Email'}</dt>
                      <dd className="font-bold text-primary">{customerProfile.email}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-on-surface-variant">{lang === 'ar' ? 'المدينة' : 'City'}</dt>
                      <dd className="font-bold text-primary">{customerProfile.city}</dd>
                    </div>
                  </dl>
                )}
              </div>

              <div className="lg:col-span-5 bg-surface-container-lowest rounded-3xl p-6 border border-outline-variant/25 space-y-4">
                <h3 className="font-serif-display text-xl font-bold text-primary">
                  {lang === 'ar' ? 'اختصارات سريعة' : 'Quick Actions'}
                </h3>
                <div className="grid grid-cols-1 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setActiveTab('appointments')}
                    className="min-h-[42px] px-4 py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-primary text-xs font-bold flex items-center justify-between cursor-pointer"
                  >
                    <span>{lang === 'ar' ? 'متابعة مواعيد زيارة المتجر' : 'View Store Visit Appointments'}</span>
                    <span className="tabular-nums text-secondary">{appointments.length}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('orders')}
                    className="min-h-[42px] px-4 py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-primary text-xs font-bold flex items-center justify-between cursor-pointer"
                  >
                    <span>{lang === 'ar' ? 'سجل الطلبات (تجريبي + الجلسة)' : 'View Order History'}</span>
                    <span className="tabular-nums text-secondary">{orders.length}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (
                        window.confirm(
                          lang === 'ar'
                            ? 'استعادة جميع بيانات العرض التجريبي؟ سيتم فقدان تعديلاتك المحلية.'
                            : 'Reset all local demo data? Your local changes will be lost.'
                        )
                      )
                        resetDemoCareData();
                    }}
                    className="min-h-[42px] px-4 py-2.5 rounded-xl border border-outline-variant/40 hover:border-secondary text-on-surface-variant hover:text-secondary text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{lang === 'ar' ? 'إعادة ضبط البيانات التجريبية' : 'Reset Demo Data'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'pets' && <PetProfilesSection />}
        {activeTab === 'journal' && <CareJournalSection />}
        {activeTab === 'reminders-health' && <RemindersAndHealthSection />}

        {activeTab === 'appointments' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-primary">
                  {lang === 'ar' ? 'مواعيد زيارة المتجر' : 'My Store Visit Appointments'}
                </h2>
                <p className="text-sm text-on-surface-variant">
                  {lang === 'ar'
                    ? 'إدارة الحجوزات القادمة لمتجر الهفوف أو إعادة جدولتها.'
                    : 'Manage, reschedule, or cancel your physical store visits to Al Hofuf.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('visit-booking')}
                className="min-h-[42px] px-5 py-2 rounded-full bg-secondary text-on-secondary text-xs font-bold cursor-pointer"
              >
                {lang === 'ar' ? '+ حجز زيارة جديدة' : '+ Book Another Visit'}
              </button>
            </div>
            <BookingHistory appointments={appointments} />
          </div>
        )}

        {activeTab === 'orders' && <OrderHistorySection />}
        {activeTab === 'guides' && <SavedCareGuidesSection />}
        {activeTab === 'community' && <CommunityInteractionSection />}

        {activeTab === 'notifications' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-serif-display text-2xl font-bold text-primary">
                {lang === 'ar' ? 'الإشعارات والتنبيهات (تجريبي)' : 'Care & Store Notifications (Demo)'}
              </h2>
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    customerNotifications
                      .filter((item) => !item.read)
                      .forEach((item) => markNotificationRead(item.id))
                  }
                  className="min-h-[38px] px-4 py-1.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary text-xs font-bold cursor-pointer"
                >
                  {lang === 'ar'
                    ? `تعليم الكل كمقروء (${unreadCount})`
                    : `Mark all as read (${unreadCount})`}
                </button>
              )}
            </div>
            {customerNotifications.length === 0 && (
              <div className="bg-surface-container-low rounded-3xl p-6 sm:p-8 text-center border border-outline-variant/25">
                <p className="font-serif-display text-lg font-bold text-primary">
                  {lang === 'ar' ? 'لا توجد إشعارات حالياً' : 'No notifications yet'}
                </p>
              </div>
            )}
            {customerNotifications.map((item) => (
              <div
                key={item.id}
                className={`rounded-2xl p-5 border flex flex-wrap items-start justify-between gap-4 ${
                  item.read
                    ? 'bg-surface-container-low border-outline-variant/20'
                    : 'bg-surface-container-lowest border-primary/30 shadow-xs'
                }`}
              >
                <div className="space-y-1 max-w-2xl">
                  <div className="flex items-center gap-2 text-xs text-on-surface-variant tabular-nums">
                    <span>{formatDisplayDate(item.date, lang)}</span>
                    {!item.read && (
                      <span className="px-2 py-0.5 rounded-full bg-secondary text-on-secondary text-[11px] font-bold">
                        {lang === 'ar' ? 'جديد' : 'New'}
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-sm sm:text-base text-primary">{item.title[lang]}</h3>
                  <p className="text-xs sm:text-sm text-on-surface-variant">{item.body[lang]}</p>
                </div>
                {!item.read && (
                  <button
                    type="button"
                    onClick={() => markNotificationRead(item.id)}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-xl bg-surface-container text-primary text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{lang === 'ar' ? 'تمت القراءة' : 'Mark as Read'}</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
