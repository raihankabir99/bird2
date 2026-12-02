import React from 'react';
import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ASSETS } from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';

export const PetCarePage: React.FC = () => {
  const { lang, navigate } = useStore();

  const guides = [
    {
      id: 'bird-care',
      badge: { en: 'Aviculture', ar: 'رعاية الطيور' },
      title: { en: 'Exotic Parrot Care & Weaning Guide', ar: 'دليل تربية وفطام الببغاوات الاستوائية' },
      desc: {
        en: 'Practical guidance on organic pellet transitions, natural java-wood perching, foraging enrichment, and safe misting routines in Al Hofuf.',
        ar: 'إرشادات عملية حول التحول للحبيبات العضوية، مجاثم خشب الجافا، ألعاب الاستكشاف، والترطيب الآمن في الهفوف.',
      },
      points: [
        { en: '50–60% clean formulated pellets daily', ar: '50–60% حبيبات عضوية يومياً' },
        { en: 'Zero avocado, chocolate, or Teflon fumes', ar: 'تجنب الأفوكادو والشوكولاتة وأبخرة الطهي' },
        { en: 'Varied wood perch diameters for foot health', ar: 'تنوع سماكة المجاثم لصحة الأقدام' },
      ],
      image: ASSETS.scarletMacaw,
      route: 'birds-collection' as const,
      cta: { en: 'Explore Birds Collection', ar: 'تصفح قسم الطيور' },
    },
    {
      id: 'fish-care',
      badge: { en: 'Freshwater Aquatics', ar: 'الأسماك والأحواض' },
      title: { en: 'Aquarium Cycling & Community Compatibility', ar: 'تأسيس الحوض وتوافق أسماك الزينة' },
      desc: {
        en: 'Understand biological nitrogen cycling, temperature stability, schooling sizes for Neon Tetras & Rasboras, and solitary tank rules for male Bettas.',
        ar: 'فهم الدورة البيولوجية للحوض، استقرار الحرارة، أعداد الأسراب المناسبة للتترا والراسبورا، وعزل ذكر البيتا في حوض مستقل.',
      },
      points: [
        { en: 'Cycle filter 3–4 weeks before stocking', ar: 'تشغيل الدورة البيولوجية للفلتر قبل إضافة الأسماك' },
        { en: 'Keep Neon Tetras & Rasboras in schools of 6+', ar: 'تربية النيون تترا والراسبورا في أسراب 6 فأكثر' },
        { en: 'House male Bettas strictly alone in heated tanks', ar: 'تربية ذكر البيتا منفرداً في حوض دافئ' },
      ],
      image: ASSETS.fishNeonTetra,
      route: 'small-fish-collection' as const,
      cta: { en: 'Explore Small Fish', ar: 'تصفح أسماك الزينة' },
    },
    {
      id: 'tortoise-care',
      badge: { en: 'Terrestrial Husbandry', ar: 'رعاية السلاحف البرية' },
      title: { en: 'Tortoise UVB Lighting, Heat & Fiber Diets', ar: 'إضاءة UVB والحرارة والألياف للسلاحف' },
      desc: {
        en: 'Learn how to build breathable tortoise tables or outdoor pens with calibrated 10.0 UVB light, basking heat zones, and high-fiber wild weeds.',
        ar: 'تعرف على تجهيز طاولات التربية أو المساحات الخارجية بإضاءة 10.0 UVB ومنطقة تشمس وتغذية عشبية غنية بالألياف.',
      },
      points: [
        { en: 'High-output UVB lamp replaced every 6–12 months', ar: 'توفير إضاءة UVB متخصصة واستبدالها دورياً' },
        { en: 'Thermal gradient from warm basking spot to shade', ar: 'تدرج حراري بين منطقة التشمس والجانب المظلل' },
        { en: 'Fiber-rich weeds & hay; avoid sugary fruits', ar: 'أعشاب وتبن غني بالألياف وتجنب الفواكه السكرية' },
      ],
      image: ASSETS.tortoiseHermanns,
      route: 'tortoise-collection' as const,
      cta: { en: 'Explore Tortoises', ar: 'تصفح السلاحف البرية' },
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      {/* Banner */}
      <div className="bg-surface-container-low rounded-[32px] p-8 sm:p-12 border border-outline-variant/25 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-9 space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            <BookOpen className="w-4 h-4 text-secondary" />
            <span>{lang === 'ar' ? 'مركز المعرفة والرعاية المتخصصة' : 'Companion Husbandry & Care Center'}</span>
          </span>
          <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary leading-tight">
            {lang === 'ar' ? 'دليلك الشامل لرفاهية طيورك، أسماكك، وسلاحفك' : 'Practical Care Guides for Birds, Fish & Tortoises'}
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-2xl">
            {lang === 'ar'
              ? 'مراجع رعاية واضحة وعملية تغطي التغذية السليمة، جودة المياه، التدفئة والإضاءة لكل فصيلة في متجرنا بالهفوف.'
              : 'Clear, species-accurate husbandry essentials covering balanced nutrition, water quality, heating, and habitat design for every category we specialize in.'}
          </p>
        </div>
      </div>

      {/* Guides Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {guides.map((g) => (
          <article
            key={g.id}
            className="bg-surface-container-lowest rounded-[32px] overflow-hidden border border-outline-variant/30 shadow-xs flex flex-col group hover:shadow-md transition-all"
          >
            <div className="relative aspect-[16/10] bg-surface-container overflow-hidden">
              <ResilientImage
                src={g.image}
                alt={g.title[lang]}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3.5 start-3.5 bg-surface-container-lowest/95 text-primary text-[11px] font-bold px-3 py-1 rounded-full shadow-xs">
                {g.badge[lang]}
              </span>
            </div>
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <h2 className="font-serif-display text-xl font-bold text-primary">
                  {g.title[lang]}
                </h2>
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  {g.desc[lang]}
                </p>
                <ul className="space-y-2 pt-2 border-t border-outline-variant/20">
                  {g.points.map((pt) => (
                    <li key={pt.en} className="flex items-start gap-2 text-xs text-primary font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-secondary shrink-0 mt-0.5" />
                      <span>{pt[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => navigate(g.route)}
                className="w-full bg-primary hover:bg-primary-container text-on-primary font-bold py-3 px-6 rounded-full text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{g.cta[lang]}</span>
                <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
