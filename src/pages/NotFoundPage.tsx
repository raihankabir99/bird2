import React from 'react';
import { useStore } from '../context/StoreContext';

export const NotFoundPage: React.FC = () => {
  const { lang, navigate } = useStore();

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center space-y-6">
      <p className="text-xs font-bold uppercase tracking-[0.24em] text-secondary">
        404
      </p>
      <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary">
        {lang === 'ar' ? 'الصفحة غير موجودة' : 'Page Not Found'}
      </h1>
      <p className="text-sm sm:text-base text-on-surface-variant max-w-md mx-auto leading-relaxed">
        {lang === 'ar'
          ? 'لم نتمكن من العثور على هذه الصفحة. ربما نُقلت أو لم تعد متاحة.'
          : 'We couldn’t find that page. It may have moved or no longer exists.'}
      </p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="bg-primary hover:bg-primary-container text-on-primary font-bold px-8 py-3.5 rounded-full text-sm transition-colors cursor-pointer"
        >
          {lang === 'ar' ? 'العودة للرئيسية' : 'Return Home'}
        </button>
        <button
          type="button"
          onClick={() => navigate('shop-all')}
          className="bg-surface-container text-primary font-bold px-8 py-3.5 rounded-full text-sm transition-colors cursor-pointer"
        >
          {lang === 'ar' ? 'تصفح المتجر' : 'Browse the Store'}
        </button>
      </div>
    </div>
  );
};