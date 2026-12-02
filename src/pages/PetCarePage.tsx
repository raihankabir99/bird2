import React from 'react';
import { ArrowRight, BookOpen, ShieldCheck, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ASSETS } from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';

export const PetCarePage: React.FC = () => {
  const { lang, navigate } = useStore();

  const guides = [
    {
      id: 'bird-care',
      title: { en: 'Exotic Parrot Care & Weaning Guide', ar: 'دليل تربية وفطام الببغاوات الاستوائية' },
      desc: {
        en: 'Expert advice on hand-feeding transitions, organic pellet integration, foraging enrichment, and seasonal molting support in Al Hofuf.',
        ar: 'إرشادات الخبراء حول مراحل الفطام، إدماج الحبيبات العضوية، ألعاب الاستكشاف، ودعم موسم تبديل الريش.',
      },
      image: ASSETS.scarletMacaw,
      route: 'birds-collection',
    },
    {
      id: 'fish-care',
      title: { en: 'Aquarium Water Quality & Nano Tank Setup', ar: 'جودة مياه الحوض وإعداد أحواض النانو' },
      desc: {
        en: 'Essential chemistry parameters, temperature regulation, biological filtration cycling, and peaceful community compatibility.',
        ar: 'معايير الكيمياء الأساسية، تنظيم درجات الحرارة، دورة الفلترة البيولوجية، والتوافق بين أسماك المجتمع.',
      },
      image: ASSETS.africanGrey,
      route: 'small-fish-collection',
    },
    {
      id: 'tortoise-care',
      title: { en: 'Tortoise UVB Lighting, Diet & Enclosures', ar: 'إضاءة UVB، التغذية والمساكن البرية للسلاحف' },
      desc: {
        en: 'Creating optimal basking zones, high-fiber wild weed nutrition, substrate hydration, and responsible lifelong husbandry.',
        ar: 'تأسيس مناطق التشمس المثالية، التغذية الغنية بالألياف، ترطيب التربة، والمسؤولية طويلة الأمد للرعاية.',
      },
      image: ASSETS.sunConure,
      route: 'tortoise-collection',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      {/* Banner */}
      <div className="bg-surface-container-low rounded-[32px] p-8 sm:p-12 border border-outline-variant/25 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 space-y-4">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            <BookOpen className="w-4 h-4 text-secondary" />
            <span>{lang === 'ar' ? 'مركز المعرفة والرعاية البيطرية' : 'Avian & Aquatic Knowledge Center'}</span>
          </span>
          <h1 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary leading-tight">
            {lang === 'ar' ? 'دليلك الشامل لرفاهية طيورك، أسماكك، وسلاحفك' : 'Expert Husbandry Guides for Thriving Companions'}
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-2xl">
            {lang === 'ar'
              ? 'مستندات وإرشادات دقيقة أعدّها فريقنا المتخصص في الهفوف لضمان حياة صحية، آمنة، ومبهجة لكل رفيق في منزلك.'
              : 'Verified specialist care guides crafted by our Al Hofuf team to ensure optimal health, longevity, and happiness for your pets.'}
          </p>
        </div>
      </div>

      {/* Guides Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {guides.map((g) => (
          <div
            key={g.id}
            className="bg-surface-container-lowest rounded-[32px] overflow-hidden border border-outline-variant/30 shadow-xs flex flex-col group hover:shadow-md transition-all"
          >
            <div className="relative aspect-[16/10] bg-surface-container overflow-hidden">
              <ResilientImage
                src={g.image}
                alt={g.title[lang]}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <h3 className="font-serif-display text-xl font-bold text-primary">
                  {g.title[lang]}
                </h3>
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  {g.desc[lang]}
                </p>
              </div>

              <button
                type="button"
                onClick={() => navigate(g.route as any)}
                className="w-full bg-primary hover:bg-primary-container text-on-primary font-bold py-3 px-6 rounded-full text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{lang === 'ar' ? 'استكشف القسم والمنتجات' : 'Explore Category & Gear'}</span>
                <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
