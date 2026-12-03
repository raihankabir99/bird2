import React, { useEffect, useState } from 'react';
import {
  CalendarCheck,
  Globe,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PageRoute } from '../types';

export const Header: React.FC = () => {
  const {
    lang,
    toggleLanguage,
    route,
    navigate,
    cartCount,
    wishlist,
    setSearchOpen,
  } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const navItems: { route: PageRoute; labelEn: string; labelAr: string }[] = [
    { route: 'home', labelEn: 'Home', labelAr: 'الرئيسية' },
    { route: 'birds-collection', labelEn: 'Birds', labelAr: 'الطيور' },
    { route: 'small-fish-collection', labelEn: 'Small Fish', labelAr: 'أسماك الزينة' },
    { route: 'tortoise-collection', labelEn: 'Tortoises', labelAr: 'السلاحف' },
    { route: 'food-nutrition', labelEn: 'Food & Nutrition', labelAr: 'التغذية' },
    { route: 'accessories', labelEn: 'Accessories', labelAr: 'المستلزمات' },
    { route: 'pet-care', labelEn: 'Pet Care', labelAr: 'رعاية الحيوان' },
    { route: 'about-us', labelEn: 'About Us', labelAr: 'من نحن' },
    { route: 'contact-us', labelEn: 'Contact', labelAr: 'تواصل معنا' },
  ];

  const handleNav = (target: PageRoute) => {
    setMobileMenuOpen(false);
    navigate(target);
  };

  return (
    <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-md border-b border-outline-variant/30">
      {/* Slim desktop-only store announcement bar */}
      <div className="hidden md:block bg-primary text-on-primary text-[11px] font-medium py-1.5 px-6 text-center tracking-wide">
        {lang === 'ar'
          ? 'متجر متخصص للطيور، أسماك الزينة الصغيرة، والسلاحف · طريق الملك عبدالله، الهفوف · توصيل مجاني للمستلزمات فوق 250 ر.س'
          : 'Specialist Sanctuary for Birds, Small Aquarium Fish & Tortoises · Al Hofuf · Free Supply Delivery Over 250 SAR'}
      </div>

      {/* Main single-row 3-zone header */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-2 sm:gap-3">
        {/* Left: Brand identity */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0 min-w-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden min-w-[44px] min-h-[44px] rounded-lg hover:bg-surface-container transition-colors text-primary cursor-pointer flex items-center justify-center"
            aria-label={lang === 'ar' ? 'القائمة' : 'Toggle Menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>

          <button
            type="button"
            data-path="home"
            onClick={() => handleNav('home')}
            className="flex items-center gap-2 sm:gap-2.5 text-start cursor-pointer group min-h-[44px]"
          >
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform shrink-0 overflow-hidden p-1">
              <img
                src="/assets/aistudio/Remove_dog_keep_cat_bird_52af5c48_dde03bcb.png"
                alt={lang === 'ar' ? 'شعار كوزي نيست' : 'CozyNest Logo'}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="leading-none">
              <span className="font-serif-display font-bold text-base sm:text-xl text-primary tracking-tight block whitespace-nowrap">
                {lang === 'ar' ? 'كوزي نيست' : 'CozyNest'}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-on-surface-variant hidden sm:block mt-0.5">
                {lang === 'ar' ? 'الأحساء · الهفوف' : 'Al Hofuf · Al Ahsa'}
              </span>
            </div>
          </button>
        </div>

        {/* Center: Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] xl:text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive =
              route === item.route ||
              (item.route === 'birds-collection' && route === 'bird-details') ||
              (item.route === 'small-fish-collection' && route === 'fish-details') ||
              (item.route === 'tortoise-collection' && route === 'tortoise-details') ||
              (item.route === 'accessories' && (route === 'shop-all' || route === 'product-details'));
            return (
              <button
                key={item.route}
                type="button"
                data-path={item.route}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleNav(item.route)}
                className={`whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-secondary border-secondary font-semibold'
                    : 'text-on-surface border-transparent hover:text-primary hover:border-primary/30'
                }`}
              >
                {lang === 'ar' ? item.labelAr : item.labelEn}
              </button>
            );
          })}
        </nav>

        {/* Right: Utility Action Group */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label={lang === 'ar' ? 'بحث' : 'Search'}
            className="min-w-[44px] min-h-[44px] rounded-full hover:bg-surface-container transition-colors text-on-surface-variant hover:text-primary cursor-pointer flex items-center justify-center"
          >
            <Search className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
            className="flex items-center justify-center gap-1 min-h-[44px] min-w-[44px] px-2.5 sm:px-3 rounded-full bg-surface-container hover:bg-surface-container-high text-xs font-bold text-primary transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Globe className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'ar' ? 'EN' : 'AR'}</span>
          </button>

          <button
            type="button"
            data-path="visit-booking"
            onClick={() => handleNav('visit-booking')}
            aria-label={lang === 'ar' ? 'حجز زيارة المتجر' : 'Book Store Visit'}
            title={lang === 'ar' ? 'حجز زيارة المتجر' : 'Book Store Visit'}
            className={`hidden sm:flex min-w-[44px] min-h-[44px] rounded-full transition-colors cursor-pointer items-center justify-center ${
              route === 'visit-booking'
                ? 'bg-secondary-fixed/50 text-secondary'
                : 'hover:bg-surface-container text-on-surface-variant hover:text-primary'
            }`}
          >
            <CalendarCheck className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            data-path="customer-care"
            onClick={() => handleNav('customer-care')}
            aria-label={lang === 'ar' ? 'بوابة العميل والرعاية' : 'Customer Care Portal'}
            title={lang === 'ar' ? 'بوابة العميل والرعاية' : 'Customer Care Portal'}
            className={`min-w-[44px] min-h-[44px] rounded-full transition-colors cursor-pointer flex items-center justify-center ${
              route === 'customer-care'
                ? 'bg-primary-fixed/60 text-primary'
                : 'hover:bg-surface-container text-on-surface-variant hover:text-primary'
            }`}
          >
            <User className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            data-path="wishlist"
            onClick={() => handleNav('wishlist')}
            aria-label={lang === 'ar' ? `المفضلة (${wishlist.length})` : `Wishlist (${wishlist.length})`}
            className={`relative min-w-[44px] min-h-[44px] rounded-full transition-colors cursor-pointer flex items-center justify-center ${
              route === 'wishlist'
                ? 'bg-secondary-fixed/50 text-secondary'
                : 'hover:bg-surface-container text-on-surface-variant hover:text-secondary'
            }`}
          >
            <Heart className="w-5 h-5" aria-hidden="true" />
            {wishlist.length > 0 && (
              <span className="absolute top-1 end-1 min-w-[18px] h-[18px] px-1 bg-secondary text-on-secondary text-[10px] font-bold rounded-full flex items-center justify-center tabular-nums">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            type="button"
            data-path="cart"
            onClick={() => handleNav('cart')}
            aria-label={lang === 'ar' ? `سلة التسوق (${cartCount})` : `Shopping Cart (${cartCount})`}
            className="relative flex items-center justify-center gap-1.5 min-h-[44px] px-3 sm:px-3.5 rounded-full bg-primary text-on-primary hover:bg-primary-container transition-colors cursor-pointer shrink-0"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span className="text-xs font-bold tabular-nums">{cartCount}</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-surface-container-low border-t border-outline-variant/30 px-4 py-4 space-y-1.5 max-h-[calc(100vh-68px)] overflow-y-auto"
        >
          {navItems.map((item) => {
            const isActive =
              route === item.route ||
              (item.route === 'birds-collection' && route === 'bird-details') ||
              (item.route === 'small-fish-collection' && route === 'fish-details') ||
              (item.route === 'tortoise-collection' && route === 'tortoise-details') ||
              (item.route === 'accessories' && (route === 'shop-all' || route === 'product-details'));
            return (
              <button
                key={item.route}
                type="button"
                data-path={item.route}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleNav(item.route)}
                className={`w-full text-start px-4 min-h-[44px] rounded-xl text-sm font-semibold transition-colors cursor-pointer flex items-center justify-between ${
                  isActive
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface hover:bg-surface-container'
                }`}
              >
                <span>{lang === 'ar' ? item.labelAr : item.labelEn}</span>
              </button>
            );
          })}
          <button
            type="button"
            data-path="shop-all"
            aria-current={route === 'shop-all' ? 'page' : undefined}
            onClick={() => handleNav('shop-all')}
            className={`w-full text-start px-4 min-h-[44px] rounded-xl text-sm font-semibold transition-colors cursor-pointer flex items-center justify-between ${
              route === 'shop-all'
                ? 'bg-primary text-on-primary'
                : 'text-on-surface hover:bg-surface-container'
            }`}
          >
            <span>{lang === 'ar' ? 'تسوق جميع المستلزمات' : 'Shop All Supplies'}</span>
          </button>
          <div className="pt-2 border-t border-outline-variant/20 space-y-1">
            {(
              [
                { route: 'visit-booking' as PageRoute, en: 'Book Store Visit', ar: 'حجز زيارة المتجر' },
                { route: 'vet-clinics' as PageRoute, en: 'Nearby Vet Clinics', ar: 'العيادات البيطرية القريبة' },
                { route: 'customer-care' as PageRoute, en: 'Customer Care Portal', ar: 'بوابة العميل والرعاية' },
                { route: 'admin-dashboard' as PageRoute, en: 'Staff Dashboard (Demo)', ar: 'لوحة إدارة الفريق (تجريبي)' },
              ]
            ).map((extra) => (
              <button
                key={extra.route}
                type="button"
                data-path={extra.route}
                aria-current={route === extra.route ? 'page' : undefined}
                onClick={() => handleNav(extra.route)}
                className={`w-full text-start px-4 min-h-[44px] rounded-xl text-sm font-semibold transition-colors cursor-pointer flex items-center justify-between ${
                  route === extra.route
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface hover:bg-surface-container'
                }`}
              >
                <span>{lang === 'ar' ? extra.ar : extra.en}</span>
              </button>
            ))}
          </div>
          <div className="pt-2 border-t border-outline-variant/25 flex items-center justify-between px-4 py-1 text-xs text-on-surface-variant">
            <span>{lang === 'ar' ? 'طريق الملك عبدالله، الهفوف' : 'King Abdullah Rd, Al Hofuf'}</span>
            <button
              type="button"
              data-path="wishlist"
              onClick={() => handleNav('wishlist')}
              className="font-bold text-secondary cursor-pointer min-h-[44px] inline-flex items-center"
            >
              {lang === 'ar' ? `المفضلة (${wishlist.length})` : `Wishlist (${wishlist.length})`}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
