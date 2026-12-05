import React, { useMemo, useState } from 'react';
import { ArrowRight, Leaf, Sun, Utensils, Waves } from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useStore } from '../context/StoreContext';
import { PRODUCTS_CATALOG, buildWhatsAppUrl, formatSar } from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';
import { AddProductButton, ProductPriceDisplay } from '../components/ProductPriceDisplay';

type NutritionTab = 'all' | 'birds' | 'fish' | 'tortoises';

export const FoodNutritionPage: React.FC = () => {
  const { lang, navigate, addToCart } = useStore();
  const [tab, setTab] = useState<NutritionTab>('all');

  const nutritionProducts = useMemo(() => {
    const base = PRODUCTS_CATALOG.filter((p) => p.category === 'food' || p.category === 'health');
    if (tab === 'all') return base;
    if (tab === 'birds') return base.filter((p) => p.animalType === 'bird');
    if (tab === 'fish') return base.filter((p) => p.animalType === 'fish');
    return base.filter((p) => p.animalType === 'tortoise');
  }, [tab]);

  const tabOverview = {
    all: {
      en: 'Showing all currently stocked nutrition and dietary care products. Select a species tab to filter strictly by animal category.',
      ar: 'عرض جميع منتجات التغذية والعناية المتوفرة حالياً في المخزون. اختر فصيلة محددة للتصفية الدقيقة.',
    },
    birds: {
      en: 'Organic formulated pellets, clean millet & raw nut mixes, feather care mist, and trace mineral blocks tailored for parrots.',
      ar: 'حبيبات عضوية متكاملة، خلطات دخن ومكسرات نقية، رذاذ عناية بالريش، وأملاح ومعادن طبيعية للطيور.',
    },
    fish: {
      en: 'Small ornamental fish thrive on micro floating flakes, spirulina wafers for livebearers, and high-protein granules for Betta splendens.',
      ar: 'تحتاج أسماك الزينة الصغيرة لرقائق دقيقة، أقراص سبيرولينا للمولدات الحية، وحبيبات غنية بالبروتين لأسماك البيتا.',
    },
    tortoises: {
      en: 'Terrestrial tortoises require high-fiber wild weeds, dandelion, clover, hay (for Sulcatas), and pure calcium supplementation—never sugary fruit-heavy diets.',
      ar: 'تتطلب السلاحف البرية أعشاباً غنية بالألياف مثل الهندباء والبرسيم والتبن (للسولكاتا) مع الكالسيوم النقي، وتجنب السكريات.',
    },
  }[tab];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-14 space-y-8">
      {/* Banner */}
      <div className="bg-primary text-on-primary rounded-3xl sm:rounded-[32px] p-6 sm:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-4">
          <span className="inline-flex items-center gap-2 bg-tertiary-fixed/25 text-tertiary-fixed text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-lg">
            <Utensils className="w-4 h-4" />
            <span>{lang === 'ar' ? 'التغذية المتخصصة لكل فصيلة' : 'Species-Specific Nutrition'}</span>
          </span>
          <h1 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl lg:text-5xl font-bold leading-tight">
            {lang === 'ar' ? 'التغذية السليمة للطيور والأسماك والسلاحف' : 'Balanced Diets for Birds, Fish & Tortoises'}
          </h1>
          <p className="text-sm sm:text-base text-primary-fixed-dim leading-relaxed max-w-2xl">
            {lang === 'ar'
              ? 'تصفح منتجات تغذية الطيور المتوفرة للطلب المباشر، واطلع على متطلبات التغذية الدقيقة لأسماك الزينة والسلاحف البرية.'
              : 'Browse in-stock organic bird nutrition for direct bag checkout, alongside specialist feeding guidance for small aquarium fish and terrestrial tortoises.'}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="space-y-4 pb-3 border-b border-outline-variant/20">
        <div className="flex flex-wrap items-center gap-2.5">
          {[
            { key: 'all', en: 'All Stocked Nutrition', ar: 'جميع منتجات التغذية المتوفرة' },
            { key: 'birds', en: 'Bird Nutrition & Supplements', ar: 'تغذية ومكملات الطيور' },
            { key: 'fish', en: 'Fish Food', ar: 'أغذية أسماك الزينة' },
            { key: 'tortoises', en: 'Tortoise Food & Calcium', ar: 'أغذية ومكملات السلاحف' },
          ].map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key as NutritionTab)}
                className={`min-h-[44px] px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  tab === t.key
                    ? 'bg-primary text-on-primary shadow-xs'
                    : 'bg-surface-container hover:bg-surface-container-high text-on-surface-variant'
                }`}
              >
                {lang === 'ar' ? t.ar : t.en}
              </button>
          ))}
        </div>

        <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
          {tabOverview[lang]}
        </p>
      </div>

      {/* Filtered Products Grid OR Species-Accurate Empty Guidance State */}
      {nutritionProducts.length > 0 ? (
        <div className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-7">
          {nutritionProducts.map((product) => (
            <article
              key={product.id}
              className="bg-surface-container-lowest rounded-3xl sm:rounded-[32px] overflow-hidden border border-outline-variant/30 shadow-xs flex flex-col group hover:shadow-md transition-all"
            >
              <button
                type="button"
                onClick={() => navigate('product-details', { productId: product.id })}
                className="relative aspect-[4/3] bg-surface-container overflow-hidden block w-full cursor-pointer"
              >
                <ResilientImage
                  src={product.image}
                  alt={product.name[lang]}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </button>
              <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between space-y-3 sm:space-y-4">
                <div className="space-y-1.5">
                  <span className="text-[11px] font-semibold text-on-surface-variant uppercase tracking-wider">
                    {product.categoryLabel[lang]}
                  </span>
                  <button
                    type="button"
                    onClick={() => navigate('product-details', { productId: product.id })}
                    className="text-start block cursor-pointer"
                  >
                    <h2 className="font-serif-display text-base sm:text-lg font-bold text-primary hover:text-secondary transition-colors">
                      {product.name[lang]}
                    </h2>
                  </button>
                  <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
                    {product.shortDesc[lang]}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-outline-variant/20 gap-2">
                  <ProductPriceDisplay
                    price={product.price}
                    originalPrice={product.originalPrice}
                    lang={lang}
                  />
                  <AddProductButton
                    onClick={() => addToCart(product.id, 1)}
                    lang={lang}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="bg-surface-container-low rounded-3xl sm:rounded-[32px] p-6 sm:p-12 border border-outline-variant/25 space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              {tab === 'fish' ? <Waves className="w-6 h-6" /> : <Sun className="w-6 h-6" />}
            </div>
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                {tab === 'fish'
                  ? lang === 'ar'
                    ? 'تغذية أسماك الزينة · استفسار المخزون'
                    : 'Aquarium Fish Food · In-Store Inquiry'
                  : lang === 'ar'
                  ? 'تغذية السلاحف البرية · استفسار المخزون'
                  : 'Tortoise Nutrition · In-Store Inquiry'}
              </span>
              <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-primary">
                {tab === 'fish'
                  ? lang === 'ar'
                    ? 'الأغذية المتخصصة لأسماك الزينة تُأكد في المتجر'
                    : 'Specialist Fish Foods Confirmed Upon Inquiry'
                  : lang === 'ar'
                  ? 'مكملات الكالسيوم والأعشاب للسلاحف تُأكد في المتجر'
                  : 'Tortoise Herbal & Calcium Supplies Confirmed Upon Inquiry'}
              </h2>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {tab === 'fish'
                  ? lang === 'ar'
                    ? 'لا نعرض منتجات الطيور ضمن قسم الأسماك. للتأكد من توفر رقائق النانو، أقراص السبيرولينا، أو حبيبات البيتا عالية البروتين وأسعارها الحالية في فرع الهفوف، تواصل معنا مباشرة.'
                    : 'We never list bird products under aquarium fish nutrition. To check current Al Hofuf boutique stock and pricing for micro tropical flakes, spirulina algae wafers, or Betta granules, please inquire directly.'
                  : lang === 'ar'
                  ? 'لا نعرض منتجات الطيور ضمن قسم السلاحف. للتأكد من توفر تبن التيموثي، الأعشاب المجففة، أو مسحوق الكالسيوم النقي في فرع الهفوف، تواصل معنا مباشرة.'
                  : 'We never mix bird diets into tortoise nutrition. To check current Al Hofuf stock and pricing for Timothy hay, herbal toppers, or pure calcium supplements, please contact our boutique team.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {(tab === 'fish'
              ? [
                  {
                    enTitle: 'Micro Floating Flakes',
                    arTitle: 'رقائق دقيقة طافية',
                    enDesc: 'Ideal for Guppies, Neon Tetras, Platies, and Harlequin Rasboras.',
                    arDesc: 'مناسبة للجوبي، النيون تترا، البلاتي، والراسبورا.',
                  },
                  {
                    enTitle: 'Spirulina & Algae Wafers',
                    arTitle: 'أقراص السبيرولينا والطحالب',
                    enDesc: 'Plant-rich grazing support for Sailfin Mollies and Platies.',
                    arDesc: 'دعم غذائي نباتي لأسماك المولي الشراعية والبلاتي.',
                  },
                  {
                    enTitle: 'High-Protein Betta Pellets',
                    arTitle: 'حبيبات بيتا عالية البروتين',
                    enDesc: 'Small sinking/floating carnivore granules formulated for Bettas.',
                    arDesc: 'حبيبات مخصصة للبيتا السيامية دون تلويث المياه.',
                  },
                ]
              : [
                  {
                    enTitle: 'High-Fiber Wild Greens',
                    arTitle: 'خضروات وأعشاب عالية الألياف',
                    enDesc: 'Dandelion, clover, hibiscus leaves, and dark leafy greens for Hermann’s.',
                    arDesc: 'هندباء، برسيم، أوراق الكركديه وخضروات ورقية داكنة لهيرمان.',
                  },
                  {
                    enTitle: 'Timothy & Orchard Grass Hay',
                    arTitle: 'تبن تيموثي وأعشاب جافة',
                    enDesc: 'Essential dry roughage forming the dietary base for African Sulcatas.',
                    arDesc: 'الألياف الجافة الأساسية لنظام السولكاتا الغذائي.',
                  },
                  {
                    enTitle: 'Pure Calcium & D3 Balance',
                    arTitle: 'توازن الكالسيوم وفيتامين D3',
                    enDesc: 'Supports healthy shell density alongside calibrated UVB lighting.',
                    arDesc: 'يدعم صلابة الدرع وصحة العظام مع إضاءة UVB المناسبة.',
                  },
                ]
            ).map((guide) => (
              <div
                key={guide.enTitle}
                className="bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant/25 space-y-1.5"
              >
                <div className="flex items-center gap-2 text-primary font-bold text-sm">
                  <Leaf className="w-4 h-4 text-secondary shrink-0" />
                  <span>{lang === 'ar' ? guide.arTitle : guide.enTitle}</span>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {lang === 'ar' ? guide.arDesc : guide.enDesc}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={buildWhatsAppUrl(
                tab === 'fish'
                  ? 'Hello CozyNest Al Hofuf! Could you share available aquarium fish foods and pricing?'
                  : 'Hello CozyNest Al Hofuf! Could you share available tortoise hay, herbal diets, and calcium supplements?'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-secondary hover:bg-secondary-container text-on-secondary font-bold px-6 py-3 rounded-full text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{lang === 'ar' ? 'استفسر عن التوفر عبر واتساب' : 'Check Stock via WhatsApp'}</span>
            </a>

            <button
              type="button"
              onClick={() => navigate(tab === 'fish' ? 'small-fish-collection' : 'tortoise-collection')}
              className="bg-primary hover:bg-primary-container text-on-primary font-bold px-6 py-3 rounded-full text-xs sm:text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>
                {tab === 'fish'
                  ? lang === 'ar'
                    ? 'تصفح أسماك الزينة'
                    : 'Browse Fish Species'
                  : lang === 'ar'
                  ? 'تصفح السلاحف البرية'
                  : 'Browse Tortoise Species'}
              </span>
              <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
