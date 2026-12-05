import React, { useMemo, useState } from 'react';
import { ArrowRight, Home, Sun, Waves } from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { useStore } from '../context/StoreContext';
import { PRODUCTS_CATALOG, buildWhatsAppUrl } from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';
import { AddProductButton, ProductPriceDisplay } from '../components/ProductPriceDisplay';

type AnimalAccessoryTab = 'all' | 'birds' | 'fish' | 'tortoises';
type BirdSubFilter = 'all' | 'cages' | 'perches' | 'toys';

const AQUARIUM_SUBCATEGORIES = [
  { id: 'aquariums', en: 'Aquariums', ar: 'أحواض الأسماك', descEn: 'Rimless glass and dedicated solo nano tanks sized cleanly for community schooling fish or Bettas.', descAr: 'أحواض زجاجية مخصصة لأسراب الأسماك المسالمة أو أحواض البيتا المنفردة.' },
  { id: 'filters', en: 'Filters', ar: 'الفلاتر', descEn: 'Sponge and hang-on-back biological filters offering gentle flow without stressing delicate fins.', descAr: 'فلاتر إسفنجية وخارجية بتدفق هادئ يحافظ على نقاء المياه دون إجهاد الزعانف.' },
  { id: 'pumps', en: 'Pumps', ar: 'مضخات الهواء', descEn: 'Quiet air pumps and circulation support for steady dissolved oxygen exchange.', descAr: 'مضخات هواء هادئة لتعزيز الأكسجين المذاب واستقرار البيئة المائية.' },
  { id: 'heaters', en: 'Heaters', ar: 'سخانات المياه', descEn: 'Thermostatic submersible heaters to hold tropical setups steady between 22°C and 27°C.', descAr: 'سخانات غاطسة بمنظم حرارة للحفاظ على استقرار الحوض بين 22°م و27°م.' },
  { id: 'lighting', en: 'Aquarium Lighting', ar: 'إضاءة الأحواض', descEn: 'Full-spectrum freshwater LEDs supporting aquatic plant growth and natural fish coloration.', descAr: 'إضاءة LED متكاملة لنمو النباتات الطبيعية وإبراز ألوان الأسماك.' },
  { id: 'conditioners', en: 'Water Conditioners', ar: 'معالجات المياه', descEn: 'Dechlorinators and beneficial starter bacteria to neutralize tap water safely.', descAr: 'مزيلات الكلور وبكتيريا نافعة لتهيئة المياه العذبة بأمان.' },
  { id: 'decorations', en: 'Decorations', ar: 'الديكورات والنباتات', descEn: 'Smooth driftwood, inert river gravel, and silk/live plants that will not snag flowing fins.', descAr: 'أخشاب طبيعية معالجة وحصى نهري ونباتات آمنة لا تجرح الزعانف.' },
] as const;

const TORTOISE_SUBCATEGORIES = [
  { id: 'habitats', en: 'Habitats', ar: 'الموائل وطاولات التربية', descEn: 'Breathable wooden tortoise tables for Hermann’s rather than sealed glass aquariums.', descAr: 'طاولات تربية خشبية جيدة التهوية لسلاحف هيرمان بدلاً من الأحواض المغلقة.' },
  { id: 'enclosures', en: 'Enclosures', ar: 'الحظائر الخارجية', descEn: 'Secure outdoor pens and shaded hides suitable for growing African Sulcata tortoises.', descAr: 'حظائر خارجية مؤمنة ومخابئ مظللة مناسبة لنمو سلاحف السولكاتا.' },
  { id: 'heating', en: 'Heating', ar: 'مصابيح التدفئة', descEn: 'Overhead basking heat bulbs creating a proper 32°C–38°C warm zone and cool retreat.', descAr: 'مصابيح تشمس لتوفير تدرج حراري سليم بين منطقة الدفء ومنطقة الظل.' },
  { id: 'uvb', en: 'UVB Lighting', ar: 'إضاءة UVB', descEn: 'Linear 10.0 / 12% UVB tubes critical for Vitamin D3 synthesis and healthy carapace growth.', descAr: 'أنابيب UVB أساسية لتصنيع فيتامين D3 ونمو الصدفة والعظام بشكل سليم.' },
  { id: 'bowls', en: 'Food Bowls', ar: 'أطباق الطعام والماء', descEn: 'Shallow, heavy stoneware dishes and flat slate feeding tiles that help trim beaks naturally.', descAr: 'أطباق حجرية ضحلة وثقيلة وألواح تغذية مسطحة تساعد في تهذيب المنقار.' },
  { id: 'substrate', en: 'Substrate', ar: 'فرشة التربة الطبيعية', descEn: 'Fertilizer-free organic topsoil, cypress mulch, and coco coir—never dusty wood shavings or fine sand.', descAr: 'تربة عضوية خالية من الأسمدة ولحاء السرو، مع تجنب نشارة الخشب أو الرمال الناعمة.' },
  { id: 'care-equipment', en: 'Care Equipment', ar: 'أدوات القياس والعناية', descEn: 'Digital thermometers, hygrometers, and soaking tubs for weekly hydration checks.', descAr: 'مقاييس حرارة ورطوبة رقمية وأحواض نقع أسبوعية للترطيب.' },
] as const;

export const AccessoriesPage: React.FC = () => {
  const { lang, navigate, addToCart } = useStore();
  const [tab, setTab] = useState<AnimalAccessoryTab>('all');
  const [birdSub, setBirdSub] = useState<BirdSubFilter>('all');
  const [fishSub, setFishSub] = useState<string>(AQUARIUM_SUBCATEGORIES[0].id);
  const [tortoiseSub, setTortoiseSub] = useState<string>(TORTOISE_SUBCATEGORIES[0].id);

  const accessoryProducts = useMemo(() => {
    const physicalGear = PRODUCTS_CATALOG.filter(
      (p) => p.category === 'cages' || p.category === 'toys' || p.category === 'perches'
    );
    if (tab === 'fish') return physicalGear.filter((p) => p.animalType === 'fish');
    if (tab === 'tortoises') return physicalGear.filter((p) => p.animalType === 'tortoise');

    const birdItems = physicalGear.filter((p) => p.animalType === 'bird');
    if (birdSub === 'all') return birdItems;
    return birdItems.filter((p) => p.category === birdSub);
  }, [tab, birdSub]);

  const activeFishSub = AQUARIUM_SUBCATEGORIES.find((s) => s.id === fishSub) ?? AQUARIUM_SUBCATEGORIES[0];
  const activeTortoiseSub = TORTOISE_SUBCATEGORIES.find((s) => s.id === tortoiseSub) ?? TORTOISE_SUBCATEGORIES[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-14 space-y-8">
      {/* Banner */}
      <div className="bg-surface-container-low rounded-3xl sm:rounded-[32px] p-6 sm:p-12 border border-outline-variant/25 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-9 space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            <Home className="w-4 h-4 text-secondary" />
            <span>{lang === 'ar' ? 'الموائل والمستلزمات المتخصصة' : 'Habitats, Equipment & Accessories'}</span>
          </span>
          <h1 className="font-serif-display text-2xl sm:text-3xl lg:text-4xl lg:text-5xl font-bold text-primary leading-tight">
            {lang === 'ar' ? 'تجهيزات متخصصة للطيور، الأسماك، والسلاحف' : 'Crafted Habitats & Specialist Equipment'}
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-2xl">
            {lang === 'ar'
              ? 'اختر القسم المناسب لرفيقك: أقفاص ومجاثم الطيور المتوفرة للطلب المباشر، أو تصفح متطلبات معدات الأحواض والسلاحف البرية.'
              : 'Filter cleanly by companion category: browse in-stock Bird aviaries, perches & foraging toys for direct purchase, or review specialist equipment guides for Aquarium Fish and Tortoises.'}
          </p>
        </div>
      </div>

      {/* Main Category Tabs */}
      <div className="space-y-4 pb-3 border-b border-outline-variant/20">
        <div className="flex flex-wrap items-center gap-2.5">
          {[
            { key: 'all', en: 'All Accessories', ar: 'جميع المستلزمات المتوفرة' },
            { key: 'birds', en: 'Bird Accessories', ar: 'مستلزمات الطيور' },
            { key: 'fish', en: 'Aquarium Accessories', ar: 'مستلزمات أحواض الأسماك' },
            { key: 'tortoises', en: 'Tortoise Accessories', ar: 'مستلزمات السلاحف البرية' },
          ].map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key as AnimalAccessoryTab)}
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

        {/* Sub-category filter chips per active tab */}
        {(tab === 'all' || tab === 'birds') && (
          <div className="flex flex-wrap items-center gap-2">
            {[
              { key: 'all', en: 'All Bird Gear', ar: 'جميع تجهيزات الطيور' },
              { key: 'cages', en: 'Cages & Travel Carriers', ar: 'الأقفاص وحقائب التنقل' },
              { key: 'perches', en: 'Natural Perches & Bowls', ar: 'المجاثم والأوعية' },
              { key: 'toys', en: 'Enrichment Toys & Swings', ar: 'ألعاب الاستكشاف والأراجيح' },
            ].map((sub) => (
              <button
                key={sub.key}
                type="button"
                onClick={() => setBirdSub(sub.key as BirdSubFilter)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  birdSub === sub.key
                    ? 'bg-secondary-fixed text-secondary border-secondary/35'
                    : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant/40 hover:border-primary'
                }`}
              >
                {lang === 'ar' ? sub.ar : sub.en}
              </button>
            ))}
          </div>
        )}

        {tab === 'fish' && (
          <div className="flex flex-wrap items-center gap-2">
            {AQUARIUM_SUBCATEGORIES.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => setFishSub(sub.id)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  fishSub === sub.id
                    ? 'bg-secondary-fixed text-secondary border-secondary/35'
                    : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant/40 hover:border-primary'
                }`}
              >
                {lang === 'ar' ? sub.ar : sub.en}
              </button>
            ))}
          </div>
        )}

        {tab === 'tortoises' && (
          <div className="flex flex-wrap items-center gap-2">
            {TORTOISE_SUBCATEGORIES.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => setTortoiseSub(sub.id)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  tortoiseSub === sub.id
                    ? 'bg-secondary-fixed text-secondary border-secondary/35'
                    : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant/40 hover:border-primary'
                }`}
              >
                {lang === 'ar' ? sub.ar : sub.en}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Product Grid or Species-Accurate Empty Guidance State */}
      {accessoryProducts.length > 0 ? (
        <div className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-7">
          {accessoryProducts.map((product) => (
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
      ) : tab === 'fish' ? (
        <div className="bg-surface-container-low rounded-3xl sm:rounded-[32px] p-6 sm:p-12 border border-outline-variant/25 space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Waves className="w-6 h-6" />
            </div>
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                {lang === 'ar' ? `مستلزمات الأحواض · ${activeFishSub.ar}` : `Aquarium Equipment · ${activeFishSub.en}`}
              </span>
              <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-primary">
                {lang === 'ar' ? activeFishSub.ar : activeFishSub.en}
              </h2>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {lang === 'ar' ? activeFishSub.descAr : activeFishSub.descEn}
              </p>
              <p className="text-xs text-on-surface-variant/85 pt-1">
                {lang === 'ar'
                  ? 'لا يتم خلط أقفاص ومجاثم الطيور ضمن قسم الأسماك. للتأكد من المقاسات والمخزون المتوفر حالياً من الأحواض والفلاتر والسخانات، تواصل مع فريقنا في الهفوف.'
                  : 'Bird cages and perches are strictly separated from aquarium gear. Contact our Al Hofuf store via WhatsApp to confirm current sizes, stock, and pricing for tanks, filters, heaters, and conditioners.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={buildWhatsAppUrl(
                `Hello CozyNest Al Hofuf! I would like to ask about in-store stock and pricing for Aquarium ${activeFishSub.en}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-secondary hover:bg-secondary-container text-on-secondary font-bold px-6 py-3 rounded-full text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{lang === 'ar' ? 'استفسار عن المخزون عبر واتساب' : 'Check Aquarium Gear Stock'}</span>
            </a>

            <button
              type="button"
              onClick={() => navigate('small-fish-collection')}
              className="bg-primary hover:bg-primary-container text-on-primary font-bold px-6 py-3 rounded-full text-xs sm:text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>{lang === 'ar' ? 'تصفح أسماك الزينة' : 'Browse Small Fish Species'}</span>
              <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-surface-container-low rounded-3xl sm:rounded-[32px] p-6 sm:p-12 border border-outline-variant/25 space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <Sun className="w-6 h-6" />
            </div>
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                {lang === 'ar' ? `تجهيزات السلاحف · ${activeTortoiseSub.ar}` : `Tortoise Setup · ${activeTortoiseSub.en}`}
              </span>
              <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-primary">
                {lang === 'ar' ? activeTortoiseSub.ar : activeTortoiseSub.en}
              </h2>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                {lang === 'ar' ? activeTortoiseSub.descAr : activeTortoiseSub.descEn}
              </p>
              <p className="text-xs text-on-surface-variant/85 pt-1">
                {lang === 'ar'
                  ? 'لا يتم عرض أقفاص الطيور ضمن مستلزمات السلاحف. للاستفسار عن طاولات التربية، لمبات UVB، وأطباق السلاحف المتوفرة حالياً في الهفوف، تواصل معنا مباشرة.'
                  : 'Bird cages are strictly excluded from tortoise habitats. Message our Al Hofuf team via WhatsApp to confirm current stock and sizing for tortoise tables, UVB lamps, heating fixtures, and safe substrate.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={buildWhatsAppUrl(
                `Hello CozyNest Al Hofuf! I would like to ask about in-store stock and pricing for Tortoise ${activeTortoiseSub.en}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-secondary hover:bg-secondary-container text-on-secondary font-bold px-6 py-3 rounded-full text-xs sm:text-sm inline-flex items-center gap-2 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>{lang === 'ar' ? 'استفسار عن المخزون عبر واتساب' : 'Check Tortoise Gear Stock'}</span>
            </a>

            <button
              type="button"
              onClick={() => navigate('tortoise-collection')}
              className="bg-primary hover:bg-primary-container text-on-primary font-bold px-6 py-3 rounded-full text-xs sm:text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <span>{lang === 'ar' ? 'تصفح السلاحف البرية' : 'Browse Tortoise Species'}</span>
              <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
