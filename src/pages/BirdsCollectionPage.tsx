import React, { useMemo, useState } from 'react';
import { Heart, ShieldCheck, Sparkles } from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useStore } from '../context/StoreContext';
import { BIRDS_CATALOG, buildWhatsAppUrl, formatSar } from '../data/catalog';
import { BirdSpeciesFilter } from '../types';
import { ResilientImage } from '../components/ResilientImage';

export const BirdsCollectionPage: React.FC = () => {
  const { lang, navigate, isWishlisted, toggleWishlist } = useStore();
  const [filter, setFilter] = useState<BirdSpeciesFilter>('all');

  const filters: { id: BirdSpeciesFilter; en: string; ar: string }[] = [
    { id: 'all', en: 'All Parrots', ar: 'جميع الطيور' },
    { id: 'macaws', en: 'Macaws', ar: 'مكاو' },
    { id: 'african-greys', en: 'African Greys', ar: 'كاسكو أفريقي' },
    { id: 'conures', en: 'Conures', ar: 'كونور' },
    { id: 'cockatiels', en: 'Cockatiels', ar: 'كوكتيل' },
    { id: 'hand-raised', en: 'Hand-Raised', ar: 'مرباة يدوياً' },
  ];

  const filteredBirds = useMemo(() => {
    if (filter === 'all') return BIRDS_CATALOG;
    return BIRDS_CATALOG.filter((b) => b.categories.includes(filter));
  }, [filter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-14 space-y-8">
      {/* Editorial Header + Sanctuary Standard Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-7 space-y-4">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            {lang === 'ar'
              ? 'حضانة الهفوف · تربية يدوية وألفة مضمونة'
              : 'Al Hofuf Nursery · Ethical Aviculture'}
          </span>
          <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary leading-tight text-balance">
            {lang === 'ar' ? 'تشكيلة الطيور الاستوائية' : 'Parrots & Companion Birds'}
          </h1>
          <p className="text-base text-on-surface-variant leading-relaxed max-w-2xl">
            {lang === 'ar'
              ? 'كل طائر في تشكيلتنا محجل ومفحوص بيطرياً، ومفطوم على تغذية عضوية كاملة مع تدريب مبدئي على اليد.'
              : 'Every companion bird in our collection carries a closed identification band, certified vet clearance, and calm step-up socialization.'}
          </p>
        </div>

        <div className="lg:col-span-5 bg-surface-container-low rounded-3xl p-6 border border-outline-variant/25 space-y-2.5">
          <div className="flex items-center gap-2 text-primary font-bold text-sm">
            <ShieldCheck className="w-5 h-5 text-secondary" />
            <span>
              {lang === 'ar' ? 'معيار ملاذ كوزي نيست' : 'The CozyNest Sanctuary Standard'}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
            {lang === 'ar'
              ? 'نوصي بحجز جلسة تعارف مجانية في معرضنا بحي السلمانية بالهفوف قبل اعتماد الحجز لضمان الانسجام التام بينك وبين طائرك.'
              : 'Before completing adoption, schedule a complimentary quiet bonding session at our Al Hofuf lounge with our avian specialists.'}
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-y border-outline-variant/25 py-4">
        <div className="flex flex-wrap items-center gap-2">
          {filters.map((f) => {
            const count =
              f.id === 'all'
                ? BIRDS_CATALOG.length
                : BIRDS_CATALOG.filter((b) => b.categories.includes(f.id as Exclude<BirdSpeciesFilter, 'all'>)).length;
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer inline-flex items-center gap-2 ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container hover:text-primary'
                }`}
              >
                <span>{lang === 'ar' ? f.ar : f.en}</span>
                <span className="text-[11px] opacity-75 tabular-nums">({count})</span>
              </button>
            );
          })}
        </div>

        <p className="text-xs font-semibold text-on-surface-variant tabular-nums">
          {lang === 'ar'
            ? `عرض ${filteredBirds.length} طيور متوفرة`
            : `Showing ${filteredBirds.length} available companions`}
        </p>
      </div>

      {/* 8-Bird Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {filteredBirds.map((bird) => {
          const saved = isWishlisted('bird', bird.id);
          return (
            <article
              key={bird.id}
              className="bg-surface-container-lowest rounded-3xl overflow-hidden border border-outline-variant/25 shadow-sm hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="relative aspect-[4/4.3] bg-surface-container overflow-hidden group">
                <button
                  type="button"
                  onClick={() => navigate('bird-details', { birdId: bird.id })}
                  className="w-full h-full block cursor-pointer"
                >
                  <ResilientImage
                    src={bird.image}
                    alt={bird.name[lang]}
                    className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                      bird.imageFocus || 'object-center'
                    }`}
                  />
                </button>

                {bird.badge && (
                  <span className="absolute top-3.5 start-3.5 bg-primary/90 text-on-primary text-[11px] font-bold px-3 py-1 rounded-lg">
                    {bird.badge[lang]}
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => toggleWishlist('bird', bird.id)}
                  aria-label={lang === 'ar' ? 'حفظ في المفضلة' : 'Save Bird to Wishlist'}
                  className="absolute top-3 end-3 w-11 h-11 rounded-full bg-surface-container-lowest/95 hover:bg-surface flex items-center justify-center shadow-xs cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      saved ? 'fill-secondary text-secondary' : 'text-on-surface-variant'
                    }`}
                  />
                </button>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                        {bird.familyLabel[lang]}
                      </p>
                      <button
                        type="button"
                        onClick={() => navigate('bird-details', { birdId: bird.id })}
                        className="text-start cursor-pointer group"
                      >
                        <h2 className="font-serif-display text-2xl font-bold text-primary group-hover:text-secondary transition-colors">
                          {bird.name[lang]}
                        </h2>
                      </button>
                    </div>
                    <span className="text-lg font-extrabold text-primary tabular-nums shrink-0">
                      {formatSar(bird.price, lang)}
                    </span>
                  </div>

                  <p className="text-xs text-on-surface-variant">
                    <span className="italic">{bird.scientificName}</span> · {bird.age[lang]} ·{' '}
                    {bird.dnaStatus[lang]}
                  </p>

                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {bird.shortDesc[lang]}
                  </p>
                </div>

                <div className="pt-3 border-t border-outline-variant/20 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => navigate('bird-details', { birdId: bird.id })}
                    className="flex-1 bg-primary hover:bg-primary-container text-on-primary text-xs font-bold py-3 px-4 rounded-xl transition-colors cursor-pointer"
                  >
                    {lang === 'ar' ? 'تفاصيل الطائر' : 'View Details'}
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello CozyNest Al Hofuf! I would like to reserve or visit ${bird.name.en} (Band ID: ${bird.bandId}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-3 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>{lang === 'ar' ? 'استفسار' : 'Reserve'}</span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Private Bonding Session CTA */}
      <section className="bg-primary text-on-primary rounded-3xl sm:rounded-[32px] p-6 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-tertiary-fixed">
            <Sparkles className="w-4 h-4" />
            <span>{lang === 'ar' ? 'جلسة تعارف خاصة' : 'Private Al Hofuf Viewing'}</span>
          </div>
          <h2 className="font-serif-display text-2xl sm:text-3xl font-bold">
            {lang === 'ar'
              ? 'احجز جلسة تعارف هادئة مع خبرائنا في الهفوف'
              : 'Book a Private Bonding Session in Al Hofuf'}
          </h2>
          <p className="text-sm text-primary-fixed-dim leading-relaxed">
            {lang === 'ar'
              ? 'نساعدك على اختيار الطائر الأنسب لأسلوب حياتك مع خطة تغذية وموئل مخصصة.'
              : 'Meet your future companion in our sunlit quiet room and receive a tailored diet and habitat checklist.'}
          </p>
        </div>

        <button
          type="button"
          data-path="contact-us"
          onClick={() => navigate('contact-us')}
          className="bg-secondary hover:bg-secondary-container text-on-secondary font-bold px-7 py-3.5 rounded-full text-sm transition-colors cursor-pointer shrink-0"
        >
          {lang === 'ar' ? 'احجز موعد زيارة' : 'Schedule a Boutique Visit'}
        </button>
      </section>
    </div>
  );
};
