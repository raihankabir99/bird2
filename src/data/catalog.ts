import { BirdItem, FishItem, TortoiseItem, ProductItem } from '../types';

export const ASSETS = {
  scarletMacaw: '/src/assets/images/hero_scarlet_macaw_1795861701782.jpg',
  africanGrey: '/src/assets/images/bird_african_grey_1795861701876.jpg',
  sunConure: '/src/assets/images/bird_sun_conure_1795861702384.jpg',
  aviaryCage: '/src/assets/images/product_aviary_cage_1795861703052.jpg',
  organicPellets: '/src/assets/images/product_organic_pellets_1795861703567.jpg',
  boutiqueInterior: '/src/assets/images/boutique_al_hofuf_1795861704121.jpg',
  boutiqueMap: '/src/assets/images/boutique_map_al_hofuf.png',
} as const;

export const WHATSAPP_NUMBER = '966501234567';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const BIRDS_CATALOG: BirdItem[] = [
  {
    id: 'scarlet-macaw',
    slug: 'scarlet-macaw',
    name: { en: 'Scarlet Macaw', ar: 'سكارليت ماكاو' },
    scientificName: 'Ara macao',
    familyLabel: { en: 'Neotropical Macaw', ar: 'مكاو استوائي' },
    categories: ['macaws', 'hand-raised'],
    age: { en: '8 Months', ar: '8 أشهر' },
    price: 6500,
    dnaStatus: { en: 'DNA Sexed (Male)', ar: 'فحص DNA (ذكر)' },
    bandId: 'SA-AH-2024-884',
    badge: { en: 'Hand-Raised', ar: 'مربى يدوياً' },
    shortDesc: {
      en: 'Affectionate, DNA-sexed, weaned onto organic pellets.',
      ar: 'شديد الوداعة والألفة، مفطوم على التغذية العضوية ومدرب على اليد.',
    },
    fullDesc: {
      en: 'Raised from 3 weeks in our Al Hofuf nursery, this vibrant Scarlet Macaw is remarkably gentle, curious, and accustomed to family environments. Already stepping up on command and enjoying fresh tropical fruits.',
      ar: 'تمت تربيته يدوياً منذ الأسبوع الثالث في حضانتنا بالهفوف. يتميز بذكاء حاد، ألوان براقة، وهدوء لافت مع العائلات. معتاد على الصعود على اليد والاستمتاع بالفواكه الاستوائية الطازجة.',
    },
    traits: {
      temperament: { en: 'Affectionate & Vocal', ar: 'أليف وذكي جداً' },
      diet: { en: 'Pellets, Nuts & Fruit', ar: 'حبيبات عضوية ومكسرات' },
      lifespan: { en: '40 – 50+ Years', ar: '40 – 50+ سنة' },
      vocalization: { en: 'High · Expressive', ar: 'عالي · معبر' },
    },
    tags: [
      { en: 'Intelligent', ar: 'ذكي' },
      { en: 'Expressive', ar: 'معبر' },
      { en: 'Social', ar: 'اجتماعي' },
    ],
    image: ASSETS.scarletMacaw,
    imageFocus: 'object-center',
    gallery: [
      {
        image: ASSETS.scarletMacaw,
        caption: { en: 'Studio Portrait · Natural Light', ar: 'صورة استوديو · إضاءة طبيعية' },
      },
      {
        image: ASSETS.boutiqueInterior,
        caption: { en: 'Al Hofuf Sanctuary Environment', ar: 'بيئة المحمية في الهفوف' },
      },
      {
        image: ASSETS.organicPellets,
        caption: { en: 'Organic Botanical Nutrition', ar: 'التغذية النباتية العضوية' },
      },
      {
        image: ASSETS.aviaryCage,
        caption: { en: 'Recommended Aviary Habitat', ar: 'الموئل المعماري الموصى به' },
      },
    ],
    habitatReq: {
      en: 'Minimum 120 × 90 × 180 cm wrought-iron or stainless steel enclosure with 2.5 cm bar spacing. Provide natural java wood perches of varying diameters.',
      ar: 'قفص واسع لا يقل عن 120 × 90 × 180 سم من الحديد المطلي الآمن أو الستانلس ستيل، مع مجاثم خشب الجافا الطبيعية.',
    },
    dietBreakdown: {
      pelletsPct: 60,
      summary: {
        en: '60% organic formulated pellets, 25% fresh vegetables & tropical fruit, 15% raw macadamia, walnuts & almonds.',
        ar: '60% حبيبات عضوية متكاملة، 25% خضروات وفواكه استوائية طازجة، 15% مكسرات نيئة غير مملحة.',
      },
      caution: {
        en: 'Avoid avocado, chocolate & caffeine',
        ar: 'تجنب الأفوكادو والشوكولاتة والكافيين',
      },
    },
    enrichmentReq: {
      en: 'Rotate chewable hardwood, leather, and coconut foraging toys weekly to support beak health. Provide warm misting 3× weekly for glossy plumage.',
      ar: 'بدّل ألعاب المضغ الخشبية وجوز الهند أسبوعياً لصحة المنقار، مع رش رذاذ الماء الدافئ 3 مرات أسبوعياً للمعان الريش.',
    },
  },
  {
    id: 'blue-gold-macaw',
    slug: 'blue-gold-macaw',
    name: { en: 'Blue & Gold Macaw', ar: 'بلو أند جولد ماكاو' },
    scientificName: 'Ara ararauna',
    familyLabel: { en: 'Neotropical Macaw', ar: 'مكاو استوائي' },
    categories: ['macaws', 'hand-raised'],
    age: { en: '6 Months', ar: '6 أشهر' },
    price: 5200,
    dnaStatus: { en: 'DNA Sexed (Male)', ar: 'فحص DNA (ذكر)' },
    bandId: 'SA-AH-2024-712',
    badge: { en: 'Family Favorite', ar: 'المفضل للعائلات' },
    shortDesc: {
      en: 'Gentle giant, harness-trained, ideal family companion.',
      ar: 'ودود للغاية ومرح، اجتماعي ومثالي للعائلات والأطفال.',
    },
    fullDesc: {
      en: 'Hand-reared in our Al Ahsa oasis sanctuary, this Blue & Gold Macaw combines dazzling turquoise-and-gold plumage with a calm, trusting personality. Accustomed to harness outings and indoor playstands.',
      ar: 'مربى يدوياً في محمية الأحساء، يجمع بين الألوان الملكية الزرقاء والذهبية وشخصية هادئة ومحببة للأطفال والعائلة.',
    },
    traits: {
      temperament: { en: 'Gentle & Playful', ar: 'لطيف ومرح' },
      diet: { en: 'Organic Pellets & Nuts', ar: 'حبيبات عضوية ومكسرات' },
      lifespan: { en: '45 – 55 Years', ar: '45 – 55 سنة' },
      vocalization: { en: 'Moderate – High', ar: 'متوسط – عالي' },
    },
    tags: [
      { en: 'Affectionate', ar: 'ودود' },
      { en: 'Playful', ar: 'مرح' },
      { en: 'Gentle', ar: 'لطيف' },
    ],
    image: ASSETS.scarletMacaw,
    imageFocus: 'object-top',
    gallery: [
      {
        image: ASSETS.scarletMacaw,
        caption: { en: 'Nursery Portrait · Al Hofuf', ar: 'صورة الحضانة · الهفوف' },
      },
      {
        image: ASSETS.boutiqueInterior,
        caption: { en: 'Boutique Socialization Lounge', ar: 'صالة التأهيل السلوكي' },
      },
      {
        image: ASSETS.organicPellets,
        caption: { en: 'Daily Botanical Feeding', ar: 'التغذية النباتية اليومية' },
      },
      {
        image: ASSETS.aviaryCage,
        caption: { en: 'Teak & Brass Habitat', ar: 'موئل التيك والنحاس' },
      },
    ],
    habitatReq: {
      en: 'Spacious flight aviary (120 × 90 × 180 cm minimum) paired with an external java wood tabletop playstand for daytime bonding.',
      ar: 'قفص طيران واسع لا يقل عن 120 × 90 × 180 سم مع حامل لعب خارجي من خشب الجافا.',
    },
    dietBreakdown: {
      pelletsPct: 60,
      summary: {
        en: '60% formulated organic pellets, 25% crisp vegetables and papaya, 15% raw walnuts, Brazil nuts, and almonds.',
        ar: '60% حبيبات عضوية، 25% خضروات وفواكه، 15% جوز ولوز نيء.',
      },
      caution: {
        en: 'Avoid salted nuts, avocado & chocolate',
        ar: 'تجنب المكسرات المملحة والأفوكادو',
      },
    },
    enrichmentReq: {
      en: 'Loves puzzle boxes, natural palm weaving toys, and daily shower misting sessions.',
      ar: 'يعشق ألعاب الذكاء وألياف النخيل الطبيعية وجلسات الرذاذ المائي.',
    },
  },
  {
    id: 'congo-african-grey',
    slug: 'congo-african-grey',
    name: { en: 'Congo African Grey', ar: 'كاسكو أفريقي كونغو' },
    scientificName: 'Psittacus erithacus',
    familyLabel: { en: 'Old World Parrot', ar: 'ببغاء أفريقي' },
    categories: ['african-greys', 'hand-raised'],
    age: { en: '5 Months', ar: '5 أشهر' },
    price: 3800,
    dnaStatus: { en: 'DNA Sexed (Female)', ar: 'فحص DNA (أنثى)' },
    bandId: 'SA-AH-2024-509',
    badge: { en: 'Best Talker', ar: 'فصيح وناطق' },
    shortDesc: {
      en: 'Exceptional mimicry potential, calm & hand-tamed.',
      ar: 'ذكاء متقد وموهبة محاكاة صوتية هائلة، هادئ ومروض يدوياً.',
    },
    fullDesc: {
      en: 'Known as the scholar of the avian world, our hand-reared Congo African Grey is already mimicking household whistles and gentle greetings. Calm, observant, and deeply bonded to patient keepers.',
      ar: 'يُعرف بذكائه الاستثنائي في عالم الطيور، وقد بدأ بالفعل في محاكاة التصفير والتحيات العائلية في محمية الهفوف.',
    },
    traits: {
      temperament: { en: 'Calm & Observant', ar: 'هادئ وشديد الملاحظة' },
      diet: { en: 'Pellets, Sprouts & Greens', ar: 'حبيبات وبذور منبتة' },
      lifespan: { en: '40 – 60 Years', ar: '40 – 60 سنة' },
      vocalization: { en: 'Articulate Mimicry', ar: 'نطق واضح ومميز' },
    },
    tags: [
      { en: 'Vocal', ar: 'ناطق' },
      { en: 'Observant', ar: 'ذكي' },
      { en: 'Calm', ar: 'هادئ' },
    ],
    image: ASSETS.africanGrey,
    imageFocus: 'object-center',
    gallery: [
      {
        image: ASSETS.africanGrey,
        caption: { en: 'Studio Portrait · Natural Light', ar: 'صورة استوديو · إضاءة طبيعية' },
      },
      {
        image: ASSETS.organicPellets,
        caption: { en: 'Calcium-Rich Whole Diet', ar: 'نظام غذائي غني بالكالسيوم' },
      },
      {
        image: ASSETS.aviaryCage,
        caption: { en: 'Teak & Brass Sanctuary', ar: 'ملاذ التيك والنحاس' },
      },
      {
        image: ASSETS.boutiqueInterior,
        caption: { en: 'Al Hofuf Nursery', ar: 'حضانة الهفوف' },
      },
    ],
    habitatReq: {
      en: 'Minimum 90 × 70 × 150 cm powder-coated or brass enclosure in a calm, brightly lit living area with steady family interaction.',
      ar: 'قفص بمساحة لا تقل عن 90 × 70 × 150 سم في غرفة معيشة هادئة ومضيئة لتشجيع التفاعل المستمر.',
    },
    dietBreakdown: {
      pelletsPct: 65,
      summary: {
        en: '65% vitamin-D3 enriched pellets, 25% dark leafy greens & red palm fruit, 10% calcium-rich almonds and sesame.',
        ar: '65% حبيبات مدعمة بفيتامين D3، 25% خضروات ورقية داكنة، 10% لوز وسمسم غني بالكالسيوم.',
      },
      caution: {
        en: 'Monitor calcium levels; provide full-spectrum UV light',
        ar: 'مراقبة الكالسيوم وتوفير إضاءة UV آمنة',
      },
    },
    enrichmentReq: {
      en: 'Requires daily cognitive foraging puzzles, shreddable balsa blocks, and 15 minutes of vocal play.',
      ar: 'يحتاج إلى ألعاب ذكاء يومية ومكعبات مضغ وتفاعل صوتي منتظم لمنع الملل.',
    },
  },
  {
    id: 'sun-conure',
    slug: 'sun-conure',
    name: { en: 'Sun Conure', ar: 'صن كونور' },
    scientificName: 'Aratinga solstitialis',
    familyLabel: { en: 'Radiant Conure', ar: 'ببغاء كونور' },
    categories: ['conures', 'hand-raised'],
    age: { en: '4 Months', ar: '4 أشهر' },
    price: 1450,
    dnaStatus: { en: 'DNA Sexed (Male)', ar: 'فحص DNA (ذكر)' },
    bandId: 'SA-CON-902',
    badge: { en: 'Hand-Raised', ar: 'مربى يدوياً' },
    shortDesc: {
      en: 'Playful, social, loves shoulder perching and cuddles.',
      ar: 'كتلة من الطاقة والحيوية، ألوان شمسية متوهجة ومحب للمداعبة.',
    },
    fullDesc: {
      en: 'Glowing with cadmium yellow, tangerine orange, and emerald green plumage, this hand-fed Sun Conure adores shoulder perching, playful acrobatics, and affectionate bonding.',
      ar: 'يمتاز بألوان شمسية متوهجة وشخصية شديدة المرح والتعلق بالبشر، محب للعب على الكتف والتدريب على الحركات الذكية.',
    },
    traits: {
      temperament: { en: 'Cuddly & Energetic', ar: 'حنون ونشيط' },
      diet: { en: 'Small Pellets & Berries', ar: 'حبيبات صغيرة وفواكه' },
      lifespan: { en: '20 – 30 Years', ar: '20 – 30 سنة' },
      vocalization: { en: 'Lively · Cheerful', ar: 'حيوي · مبهج' },
    },
    tags: [
      { en: 'Cuddly', ar: 'ودود' },
      { en: 'Energetic', ar: 'نشيط' },
      { en: 'Bonded', ar: 'متعلق بصاحبه' },
    ],
    image: ASSETS.sunConure,
    imageFocus: 'object-center',
    gallery: [
      {
        image: ASSETS.sunConure,
        caption: { en: 'Studio Portrait · Radiant Plumage', ar: 'صورة استوديو · ريش متوهج' },
      },
      {
        image: ASSETS.organicPellets,
        caption: { en: 'Fruit & Pellet Nutrition', ar: 'تغذية الفواكه والحبيبات' },
      },
      {
        image: ASSETS.aviaryCage,
        caption: { en: 'Medium Teak Aviary', ar: 'موئل التيك المتوسط' },
      },
      {
        image: ASSETS.boutiqueInterior,
        caption: { en: 'Al Hofuf Nursery', ar: 'حضانة الهفوف' },
      },
    ],
    habitatReq: {
      en: 'Minimum 75 × 55 × 100 cm enclosure with 1.5 cm bar spacing, rope swings, and a cozy sleeping hut.',
      ar: 'قفص لا يقل عن 75 × 55 × 100 سم بتباعد أسلاك 1.5 سم مع أراجيح حبال قطنية.',
    },
    dietBreakdown: {
      pelletsPct: 60,
      summary: {
        en: '60% fine tropical pellets, 30% fresh papaya, berries & bell pepper, 10% sprouted millet and pumpkin seeds.',
        ar: '60% حبيبات استوائية ناعمة، 30% بابايا وتوت وفلفل، 10% بذور منبتة.',
      },
      caution: {
        en: 'Remove fruit seeds (apple/pear) before serving',
        ar: 'أزل بذور التفاح والكمثرى قبل التقديم',
      },
    },
    enrichmentReq: {
      en: 'Adore water dish baths, woven palm shredders, and learning simple trick commands.',
      ar: 'يعشق الاستحمام في الأوعية الواسعة وتمزيق ألعاب النخيل وتعلم الحيل.',
    },
  },
  {
    id: 'lutino-cockatiel',
    slug: 'lutino-cockatiel',
    name: { en: 'Lutino Cockatiel', ar: 'لوتينو كوكتيل' },
    scientificName: 'Nymphicus hollandicus',
    familyLabel: { en: 'Crested Cockatiel', ar: 'كوكتيل متوج' },
    categories: ['cockatiels', 'hand-raised'],
    age: { en: '3 Months', ar: '3 أشهر' },
    price: 480,
    dnaStatus: { en: 'Vet-Checked · Ringed', ar: 'مفحوص بيطرياً · محجل' },
    bandId: 'SA-CK-2024-318',
    badge: { en: 'Beginner Friendly', ar: 'مثالي للمبتدئين' },
    shortDesc: {
      en: 'Melodic whistler, gentle crest, ideal first parrot.',
      ar: 'تغريد عذب ولطيف للغاية، سهل التدريب ومثالي للمبتدئين.',
    },
    fullDesc: {
      en: 'Soft cream-yellow plumage paired with cheerful rosy cheeks. Hand-raised in Al Hofuf to be calm on fingers and responsive to gentle whistling melodies.',
      ar: 'ريش كريمي ناعم مع خدود وردية جميلة. مربى يدوياً في الهفوف ليكون هادئاً على اليد ومتفاعلاً مع التصفير.',
    },
    traits: {
      temperament: { en: 'Gentle & Melodic', ar: 'لطيف ومغرد' },
      diet: { en: 'Fine Pellets & Millet', ar: 'حبيبات ناعمة ودخن' },
      lifespan: { en: '15 – 22 Years', ar: '15 – 22 سنة' },
      vocalization: { en: 'Soft Whistling', ar: 'تصفير عذب وهادئ' },
    },
    tags: [
      { en: 'Whistler', ar: 'مغرد' },
      { en: 'Gentle', ar: 'لطيف' },
      { en: 'Tame', ar: 'أليف' },
    ],
    image: ASSETS.sunConure,
    imageFocus: 'object-top',
    gallery: [
      {
        image: ASSETS.sunConure,
        caption: { en: 'Gentle Hand-Tamed Companion', ar: 'رفيق أليف مروض يدوياً' },
      },
      {
        image: ASSETS.organicPellets,
        caption: { en: 'Seed & Pellet Balance', ar: 'توازن البذور والحبيبات' },
      },
    ],
    habitatReq: {
      en: 'Wide horizontal bar cage (65 × 45 × 80 cm) with 1.2 cm spacing and natural slender perches.',
      ar: 'قفص أفقي واسع (65 × 45 × 80 سم) بفتحات 1.2 سم ومجاثم رفيعة طبيعية.',
    },
    dietBreakdown: {
      pelletsPct: 55,
      summary: {
        en: '55% mini organic pellets, 25% spray millet & clean canary seed, 20% finely chopped greens.',
        ar: '55% حبيبات صغيرة، 25% دخن وبذور نظيفة، 20% خضروات مفرومة.',
      },
      caution: {
        en: 'Keep away from drafty AC vents',
        ar: 'يُحفظ بعيداً عن تيارات التكييف المباشرة',
      },
    },
    enrichmentReq: {
      en: 'Enjoys morning whistle training, cuttlebone mineral blocks, and gentle misting.',
      ar: 'يستمتع بتعلم الألحان صباحاً وأحجار الكالسيوم والرذاذ اللطيف.',
    },
  },
  {
    id: 'eclectus-parrot',
    slug: 'eclectus-parrot',
    name: { en: 'Eclectus Parrot', ar: 'ببغاء إكلكتوس' },
    scientificName: 'Eclectus roratus',
    familyLabel: { en: 'Island Parrot', ar: 'ببغاء الجزر' },
    categories: ['hand-raised'],
    age: { en: '7 Months', ar: '7 أشهر' },
    price: 4200,
    dnaStatus: { en: 'DNA Sexed (Male)', ar: 'فحص DNA (ذكر)' },
    bandId: 'SA-EC-2024-114',
    badge: { en: 'Rare Arrival', ar: 'وصول نادر' },
    shortDesc: {
      en: 'Serene, velvet emerald plumage, quiet apartment companion.',
      ar: 'ريش زمردي مخملي ناعم، هادئ ورزين ومناسب للشقق.',
    },
    fullDesc: {
      en: 'Distinguished by jewel-toned emerald plumage and a serene, contemplative demeanor. An extraordinary match for calm households seeking a striking yet low-volume companion.',
      ar: 'يتميز بريش زمردي يشبه الحرير وشخصية متزنة وهادئة، خيار مثالي للمنازل الهادئة.',
    },
    traits: {
      temperament: { en: 'Serene & Curious', ar: 'هادئ وفضولي' },
      diet: { en: 'Fresh Fruit & Botanicals', ar: 'فواكه طازجة ونباتات' },
      lifespan: { en: '30 – 40 Years', ar: '30 – 40 سنة' },
      vocalization: { en: 'Low · Mellow', ar: 'منخفض · عذب' },
    },
    tags: [
      { en: 'Serene', ar: 'هادئ' },
      { en: 'Curious', ar: 'فضولي' },
      { en: 'Quiet', ar: 'قليل الضجيج' },
    ],
    image: ASSETS.africanGrey,
    imageFocus: 'object-center',
    gallery: [
      {
        image: ASSETS.africanGrey,
        caption: { en: 'Serene Studio Portrait', ar: 'بورتريه استوديو هادئ' },
      },
      {
        image: ASSETS.boutiqueInterior,
        caption: { en: 'Al Hofuf Sanctuary', ar: 'محمية الهفوف' },
      },
    ],
    habitatReq: {
      en: 'Large stainless or brass enclosure (100 × 75 × 150 cm) in a quiet sunlit corner.',
      ar: 'قفص واسع (100 × 75 × 150 سم) في ركن هادئ ومضيء.',
    },
    dietBreakdown: {
      pelletsPct: 45,
      summary: {
        en: '45% dye-free organic pellets, 40% fresh pomegranate, papaya, steamed sweet potato, 15% sprouted legumes.',
        ar: '45% حبيبات خالية من الأصباغ، 40% فواكه وخضروات طازجة، 15% بقوليات منبتة.',
      },
      caution: {
        en: 'Strictly dye-free diet (no artificial vitamins)',
        ar: 'نظام خالٍ تماماً من الألوان الصناعية',
      },
    },
    enrichmentReq: {
      en: 'Prefers soft pine chew toys, quiet human conversation, and fresh leafy branches.',
      ar: 'يفضل ألعاب الصنوبر اللينة والحديث الهادئ والأغصان الورقية.',
    },
  },
  {
    id: 'peach-faced-lovebird',
    slug: 'peach-faced-lovebird',
    name: { en: 'Peach-Faced Lovebird', ar: 'طائر الحب الخوخي' },
    scientificName: 'Agapornis roseicollis',
    familyLabel: { en: 'Dwarf Parrot', ar: 'ببغاء قزم' },
    categories: ['hand-raised'],
    age: { en: '3 Months', ar: '3 أشهر' },
    price: 320,
    dnaStatus: { en: 'Vet-Checked · Hand-Fed', ar: 'مفحوص بيطرياً · إطعام يدوي' },
    bandId: 'SA-LB-2024-605',
    shortDesc: {
      en: 'Lively, bold, compact pocket-sized parrot.',
      ar: 'حيوي وشجاع، متفاعل مع الألعاب ومناسب للمساحات المدمجة.',
    },
    fullDesc: {
      en: 'Compact in stature yet brimming with charisma. Our hand-reared Peach-Faced Lovebird loves exploring woven seagrass swings and riding comfortably on shirt collars.',
      ar: 'صغير الحجم لكنه مليء بالحيوية والجاذبية، يحب الاستكشاف واللعب بالأراجيح المصنوعة من أعشاب البحر.',
    },
    traits: {
      temperament: { en: 'Lively & Bold', ar: 'حيوي وشجاع' },
      diet: { en: 'Micro Pellets & Seeds', ar: 'حبيبات دقيقة وبذور' },
      lifespan: { en: '12 – 18 Years', ar: '12 – 18 سنة' },
      vocalization: { en: 'Cheerful Chirps', ar: 'زقزقة مبهجة' },
    },
    tags: [
      { en: 'Lively', ar: 'حيوي' },
      { en: 'Bold', ar: 'شجاع' },
      { en: 'Compact', ar: 'صغير الحجم' },
    ],
    image: ASSETS.sunConure,
    imageFocus: 'object-center',
    gallery: [
      {
        image: ASSETS.sunConure,
        caption: { en: 'Warm Daylight Portrait', ar: 'صورة في ضوء النهار' },
      },
      {
        image: ASSETS.organicPellets,
        caption: { en: 'Botanical Seed Mix', ar: 'خلطة البذور النباتية' },
      },
    ],
    habitatReq: {
      en: '60 × 45 × 70 cm cage with 1.2 cm bar spacing and plenty of climbing ladders.',
      ar: 'قفص 60 × 45 × 70 سم بتباعد أسلاك 1.2 سم وسلالم تسلق.',
    },
    dietBreakdown: {
      pelletsPct: 55,
      summary: {
        en: '55% micro pellets, 25% sprouted millet & oats, 20% grated carrot and parsley.',
        ar: '55% حبيبات دقيقة، 25% دخن وشوفان منبت، 20% جزر وبقدونس.',
      },
      caution: {
        en: 'Secure cage latches; lovebirds are clever escape artists',
        ar: 'أحكم إغلاق أقفال القفص لذكائه العالي',
      },
    },
    enrichmentReq: {
      en: 'Shreddable palm strips, shallow bathing bowls, and interactive bell swings.',
      ar: 'شرائط النخيل وأوعية استحمام ضحلة وأراجيح.',
    },
  },
  {
    id: 'rainbow-lorikeet',
    slug: 'rainbow-lorikeet',
    name: { en: 'Rainbow Lorikeet', ar: 'لوريكيت قوس قزح' },
    scientificName: 'Trichoglossus moluccanus',
    familyLabel: { en: 'Nectar Parrot', ar: 'ببغاء الرحيق' },
    categories: ['conures', 'hand-raised'],
    age: { en: '5 Months', ar: '5 أشهر' },
    price: 1850,
    dnaStatus: { en: 'DNA Sexed · Ringed', ar: 'فحص DNA · محجل' },
    bandId: 'SA-LR-2024-419',
    badge: { en: 'Nectar Lover', ar: 'عاشق الرحيق' },
    shortDesc: {
      en: 'Acrobatic, playful, dazzling jewel-toned nectar drinker.',
      ar: 'ألوان براقة وألعاب بهلوانية، مفعم بالحياة ومحب للفواكه.',
    },
    fullDesc: {
      en: 'One of the most visually dazzling companions in our Al Hofuf aviary. Weaned onto specialized organic nectar blends and fresh tropical fruits, with boundless acrobatic charm.',
      ar: 'من أجمل الطيور بألوانه الزاهية في محميتنا بالهفوف. مفطوم على خلطات الرحيق العضوي والفواكه الاستوائية.',
    },
    traits: {
      temperament: { en: 'Acrobatic & Playful', ar: 'بهلواني ومرح' },
      diet: { en: 'Nectar & Fresh Fruit', ar: 'رحيق وفواكه طازجة' },
      lifespan: { en: '20 – 25 Years', ar: '20 – 25 سنة' },
      vocalization: { en: 'Playful · Expressive', ar: 'مرح · معبر' },
    },
    tags: [
      { en: 'Acrobatic', ar: 'بهلواني' },
      { en: 'Playful', ar: 'مرح' },
      { en: 'Vibrant', ar: 'زاهي الألوان' },
    ],
    image: ASSETS.scarletMacaw,
    imageFocus: 'object-center',
    gallery: [
      {
        image: ASSETS.scarletMacaw,
        caption: { en: 'Jewel-Toned Plumage', ar: 'ألوان ريش براقة' },
      },
      {
        image: ASSETS.organicPellets,
        caption: { en: 'Fresh Nectar & Papaya', ar: 'رحيق وبابايا طازجة' },
      },
    ],
    habitatReq: {
      en: '80 × 60 × 120 cm easy-wipe stainless or powder-coated enclosure with ceramic nectar cups.',
      ar: 'قفص 80 × 60 × 120 سم سهل التنظيف مع أوعية سيراميك للرحيق.',
    },
    dietBreakdown: {
      pelletsPct: 70,
      summary: {
        en: '70% wet & dry organic lory nectar formula, 30% fresh mango, papaya, and soaked figs.',
        ar: '70% تركيبة رحيق عضوي مخصصة للوري، 30% مانجو وبابايا وتين طازج.',
      },
      caution: {
        en: 'Avoid high-iron fruits and heavy seed mixes',
        ar: 'تجنب الأطعمة الغنية بالحديد والبذور الجافة الثقيلة',
      },
    },
    enrichmentReq: {
      en: 'Hanging bell swings, fresh edible blossoms, and daily bathing bowls.',
      ar: 'أراجيح معلقة وأزهار آمنة وأحواض استحمام يومية.',
    },
  },
];

export const PRODUCTS_CATALOG: ProductItem[] = [
  {
    id: 'brass-dome-aviary-cage',
    slug: 'brass-dome-aviary-cage',
    name: { en: 'Brass Dome Aviary Cage', ar: 'قفص القبة النحاسي وخشب التيك' },
    category: 'cages',
    categoryLabel: { en: 'Cages & Aviaries', ar: 'الأقفاص والموائل' },
    price: 1250,
    originalPrice: 1450,
    badge: 'best-seller',
    badgeLabel: { en: 'Best Seller', ar: 'الأكثر مبيعاً' },
    shortDesc: {
      en: 'Burmese teak foundation with lead-free solid brass bars and slide-out tray.',
      ar: 'خشب تيك بورمي مع أسلاك نحاسية آمنة خالية من الرصاص ودرج تنظيف سحاب.',
    },
    fullDesc: {
      en: 'Handcrafted for discerning parrot companions, this architectural aviary pairs sustainably sourced Burmese teak with bird-safe brushed brass bars. Designed to breathe in warm climates while offering a serene, sunlit sanctuary.',
      ar: 'مصنوع يدوياً لرفاهية طائرك، يجمع بين خشب التيك البورمي المعالج والأسلاك النحاسية الآمنة الخالية من الرصاص، مع تهوية مثالية لأجواء الأحساء.',
    },
    inStock: true,
    sameDayDelivery: true,
    rating: 4.9,
    reviewCount: 42,
    image: ASSETS.aviaryCage,
    imageBgClass: 'bg-surface-container-low',
    variants: {
      finishes: [
        { en: 'Warm Teak & Brushed Brass', ar: 'تيك دافئ ونحاس مصقول' },
        { en: 'Deep Espresso & Brass', ar: 'إسبريسو داكن ونحاس' },
      ],
      sizes: [
        {
          label: { en: 'Medium (Conures & Caiques)', ar: 'وسط (كونور وكويك)' },
          dimensions: '65 × 55 × 110 cm',
        },
        {
          label: { en: 'Large (African Greys & Amazons)', ar: 'كبير (كاسكو وأمازون)' },
          dimensions: '85 × 70 × 145 cm',
        },
      ],
    },
    specs: [
      {
        label: { en: 'Materials', ar: 'الخامات' },
        value: { en: 'Solid Burmese Teak & Lead-Free Brass', ar: 'خشب تيك صلب ونحاس خالي من الرصاص' },
      },
      {
        label: { en: 'Bar Spacing', ar: 'تباعد الأسلاك' },
        value: { en: '1.8 cm (Medium & Large Parrots)', ar: '1.8 سم (مناسب للببغاوات المتوسطة والكبيرة)' },
      },
      {
        label: { en: 'Included Accessories', ar: 'الملحقات المرفقة' },
        value: { en: '2 Java Wood Perches, 2 Ceramic Bowls', ar: 'مجاثمان من خشب الجافا ووعاءان سيراميك' },
      },
      {
        label: { en: 'Tray System', ar: 'نظام التنظيف' },
        value: { en: 'Slide-Out Deep Teal Enamel Tray', ar: 'درج سحب مطلي بالمينا لسهولة التنظيف' },
      },
    ],
  },
  {
    id: 'tropican-organic-pellets',
    slug: 'tropican-organic-pellets',
    name: { en: 'Organic Tropican Pellets (2kg)', ar: 'حبوب تروبيكان العضوية (2 كجم)' },
    category: 'food',
    categoryLabel: { en: 'Food & Treats', ar: 'التغذية والمكافآت' },
    price: 145,
    badge: 'best-seller',
    badgeLabel: { en: 'Best Seller', ar: 'الأكثر مبيعاً' },
    shortDesc: {
      en: 'Lifetime maintenance whole-food diet enriched with flaxseed Omega-3.',
      ar: 'تركيبة علمية متكاملة خالية من الألوان الصناعية وغنية بأوميغا-3.',
    },
    fullDesc: {
      en: 'Veterinary-formulated lifetime maintenance granules crafted with 8 whole grains, raw almonds, tropical papaya, and flaxseed Omega-3 for glossy feathers and vibrant daily energy.',
      ar: 'تركيبة بيطرية متكاملة مصنوعة من الحبوب الكاملة واللوز والبابايا الاستوائية وزيت الكتان لصحة الريش وحيوية الطائر اليومية.',
    },
    inStock: true,
    sameDayDelivery: true,
    rating: 4.9,
    reviewCount: 68,
    image: ASSETS.organicPellets,
    imageBgClass: 'bg-primary-fixed/30',
    specs: [
      {
        label: { en: 'Weight', ar: 'الوزن الصافي' },
        value: { en: '2 kg Resealable Botanical Pouch', ar: '2 كجم في عبوة محكمة الإغلاق' },
      },
      {
        label: { en: 'Key Ingredients', ar: 'المكونات الرئيسية' },
        value: { en: 'Whole Grains, Papaya, Flaxseed, Almonds', ar: 'حبوب كاملة، بابايا، بذر الكتان، لوز' },
      },
      {
        label: { en: 'Additives', ar: 'الإضافات' },
        value: { en: 'Zero Artificial Dyes or Preservatives', ar: 'خالٍ من الأصباغ والمواد الحافظة' },
      },
      {
        label: { en: 'Recommended For', ar: 'مناسب لـ' },
        value: { en: 'African Greys, Macaws, Conures & Amazons', ar: 'الكاسكو، المكاو، الكونور والأمازون' },
      },
    ],
  },
  {
    id: 'natural-java-wood-perch',
    slug: 'natural-java-wood-perch',
    name: { en: 'Natural Java Wood Perch', ar: 'مجثم خشب الجافا الطبيعي' },
    category: 'perches',
    categoryLabel: { en: 'Natural Perches', ar: 'المجاثم الطبيعية' },
    price: 180,
    badge: 'new',
    badgeLabel: { en: 'New', ar: 'جديد' },
    shortDesc: {
      en: 'Sustainably harvested coffee hardwood with stainless steel mounting flange.',
      ar: 'خشب قهوة الجافا المعالج حرارياً بمستويات سماكة متدرجة لتمرين الأقدام.',
    },
    fullDesc: {
      en: 'Sustainably pruned Indonesian coffee timber baked and sanitized without chemicals. Natural diameter variations gently massage parrot foot tendons and keep nails naturally conditioned.',
      ar: 'أخشاب جافا صلبة ومعقمة حرارياً دون مواد كيميائية. تدرجات السماكة الطبيعية تدلك أقدام الببغاء وتمنع تقرحات المفاصل.',
    },
    inStock: true,
    sameDayDelivery: true,
    rating: 4.8,
    reviewCount: 31,
    image: ASSETS.organicPellets,
    imageBgClass: 'bg-tertiary-fixed/40',
    specs: [
      {
        label: { en: 'Material', ar: 'الخامة' },
        value: { en: 'Seasoned Indonesian Java Coffee Wood', ar: 'خشب الجافا الإندونيسي المعالج' },
      },
      {
        label: { en: 'Length', ar: 'الطول' },
        value: { en: '45 cm Multi-Branch Contour', ar: '45 سم متعدد التفرعات' },
      },
      {
        label: { en: 'Hardware', ar: 'التثبيت' },
        value: { en: '304 Food-Grade Stainless Steel Washers', ar: 'مسامير ستانلس ستيل آمنة غذائياً' },
      },
      {
        label: { en: 'Origin', ar: 'المنشأ' },
        value: { en: 'Sustainably Pruned Coffee Orchards', ar: 'مزارع مستدامة' },
      },
    ],
  },
  {
    id: 'rainbow-foraging-toy',
    slug: 'rainbow-foraging-toy',
    name: { en: 'Rainbow Foraging Toy', ar: 'برج ألعاب الاستكشاف والمضغ' },
    category: 'toys',
    categoryLabel: { en: 'Enrichment Toys', ar: 'ألعاب الإثراء' },
    price: 95,
    badge: 'new',
    badgeLabel: { en: 'New', ar: 'جديد' },
    shortDesc: {
      en: 'Natural coconut shell, seagrass rope, and food-dyed wood blocks.',
      ar: 'قشور جوز الهند وألياف السيزال ومكعبات خشب مصبوغة بألوان غذائية آمنة.',
    },
    fullDesc: {
      en: 'Designed to engage natural foraging instincts and prevent boredom. Built from untreated coconut shells, tightly braided seagrass, and vegetable-dyed softwoods.',
      ar: 'مصمم لتحفيز غريزة البحث عن الطعام ومكافحة الملل ونتف الريش، من جوز الهند الطبيعي وألياف أعشاب البحر.',
    },
    inStock: true,
    sameDayDelivery: true,
    rating: 4.9,
    reviewCount: 27,
    image: ASSETS.organicPellets,
    imageBgClass: 'bg-secondary-fixed/40',
    specs: [
      {
        label: { en: 'Dimensions', ar: 'الأبعاد' },
        value: { en: '38 cm Height × 16 cm Span', ar: 'ارتفاع 38 سم × عرض 16 سم' },
      },
      {
        label: { en: 'Materials', ar: 'المكونات' },
        value: { en: 'Coconut Husk, Seagrass, Untreated Pine', ar: 'قشور جوز الهند، أعشاب بحرية، صنوبر طبيعي' },
      },
      {
        label: { en: 'Dyes', ar: 'الألوان' },
        value: { en: '100% Vegetable Food-Grade Pigments', ar: 'أصباغ نباتية غذائية 100%' },
      },
      {
        label: { en: 'Clip Type', ar: 'المشبك' },
        value: { en: 'Heavy-Duty Stainless Quick-Link', ar: 'حلقة تعليق ستانلس ستيل آمنة' },
      },
    ],
  },
  {
    id: 'avian-feather-mist-spray',
    slug: 'avian-feather-mist-spray',
    name: { en: 'Avian Feather Mist Spray (300ml)', ar: 'رذاذ مرطب لريش الطيور بالصبار (300 مل)' },
    category: 'health',
    categoryLabel: { en: 'Health & Care', ar: 'الصحة والعناية' },
    price: 85,
    shortDesc: {
      en: 'Pure aloe vera botanical mist to soothe dry skin during desert summers.',
      ar: 'خلاصة الصبار النقي لترطيب الجلد وتقليل الجفاف ومنح الريش لمعاناً طبيعياً.',
    },
    fullDesc: {
      en: 'Specially balanced for the dry summers of Al Ahsa and the Eastern Province. Pure desert aloe vera extract gently hydrates skin and softens emerging pin feathers without oily residue.',
      ar: 'تركيبة لطيفة مصممة لأجواء المنطقة الشرقية الدافئة، غنية بخلاصة الصبار النقي لتلطيف البشرة وتسهيل تبديل الريش.',
    },
    inStock: true,
    sameDayDelivery: true,
    rating: 4.8,
    reviewCount: 19,
    image: ASSETS.boutiqueInterior,
    imageBgClass: 'bg-surface-container-low',
    specs: [
      {
        label: { en: 'Volume', ar: 'السعة' },
        value: { en: '300 ml Fine-Mist Glass Atomizer', ar: '300 مل بخاخ زجاجي ناعم' },
      },
      {
        label: { en: 'Formula', ar: 'التركيبة' },
        value: { en: 'Organic Aloe Vera & Purified Botanical Water', ar: 'صبار عضوي وماء نقي' },
      },
      {
        label: { en: 'Fragrance', ar: 'العطور' },
        value: { en: '100% Fragrance & Alcohol Free', ar: 'خالٍ تماماً من العطور والكحول' },
      },
      {
        label: { en: 'Usage', ar: 'الاستخدام' },
        value: { en: '2–3 Times Weekly Gentle Misting', ar: 'رش لطيف 2-3 مرات أسبوعياً' },
      },
    ],
  },
  {
    id: 'sun-ripened-millet-nut-mix',
    slug: 'sun-ripened-millet-nut-mix',
    name: { en: 'Sun-Ripened Millet & Nut Mix', ar: 'خلطة الدخن والمكسرات الاستوائية' },
    category: 'food',
    categoryLabel: { en: 'Food & Treats', ar: 'التغذية والمكافآت' },
    price: 110,
    badge: 'best-seller',
    badgeLabel: { en: 'Best Seller', ar: 'الأكثر مبيعاً' },
    shortDesc: {
      en: 'Golden spray millet stalks blended with raw almonds, walnuts, and pumpkin seeds.',
      ar: 'سنابل الدخن الذهبية ممزوجة باللوز والجوز وبذور اليقطين النيئة.',
    },
    fullDesc: {
      en: 'A clean, dust-free enrichment treat mix stored in our climate-controlled Al Hofuf pantry. Ideal for positive-reinforcement training sessions and foraging cups.',
      ar: 'مكافآت غذائية نظيفة محفوظة في مستودعاتنا المبردة بالهفوف، مثالية لجلسات التدريب والتحفيز الإيجابي.',
    },
    inStock: true,
    sameDayDelivery: true,
    rating: 4.9,
    reviewCount: 54,
    image: ASSETS.organicPellets,
    imageBgClass: 'bg-tertiary-fixed/40',
    specs: [
      {
        label: { en: 'Weight', ar: 'الوزن' },
        value: { en: '1.2 kg Artisanal Kraft Pouch', ar: '1.2 كجم' },
      },
      {
        label: { en: 'Nuts Included', ar: 'المكسرات' },
        value: { en: 'Raw Unsalted Almonds, Walnuts & Pecans', ar: 'لوز وجوز نيء غير مملح' },
      },
      {
        label: { en: 'Storage', ar: 'الحفظ' },
        value: { en: 'Climate-Controlled Al Hofuf Pantry', ar: 'محفوظة في تبريد مثالي' },
      },
      {
        label: { en: 'Salt / Sugar', ar: 'الملح والسكر' },
        value: { en: 'None Added', ar: 'خالٍ تماماً من الملح والسكر' },
      },
    ],
  },
  {
    id: 'panoramic-travel-carrier',
    slug: 'panoramic-travel-carrier',
    name: { en: 'Panoramic Travel Carrier', ar: 'حقيبة تنقل بانورامية للطيور' },
    category: 'cages',
    categoryLabel: { en: 'Cages & Aviaries', ar: 'الأقفاص والموائل' },
    price: 320,
    badge: 'new',
    badgeLabel: { en: 'New', ar: 'جديد' },
    shortDesc: {
      en: 'Clear-view breathable parrot travel backpack with built-in wooden perch.',
      ar: 'حقيبة تنقل بانورامية جيدة التهوية مزودة بمجثم خشبي داخلي وأوعية.',
    },
    fullDesc: {
      en: 'Take your companion safely to avian checkups or family visits across Al Ahsa. Features panoramic UV-tinted mesh windows, a sturdy natural wood perch, and stainless steel travel bowls.',
      ar: 'اصطحب طائرك بأمان في الزيارات البيطرية أو النزهات العائلية، مع نوافذ شبكية عالية التهوية ومجثم خشبي مدمج.',
    },
    inStock: true,
    sameDayDelivery: false,
    rating: 4.7,
    reviewCount: 23,
    image: ASSETS.aviaryCage,
    imageBgClass: 'bg-primary-fixed/30',
    specs: [
      {
        label: { en: 'Size', ar: 'المقاس' },
        value: { en: '42 × 32 × 48 cm (Airline Cabin Friendly)', ar: '42 × 32 × 48 سم' },
      },
      {
        label: { en: 'Ventilation', ar: 'التهوية' },
        value: { en: '360° Stainless Steel Chew-Proof Mesh', ar: 'شبك ستانلس مقاوم للعض مع تهوية شاملة' },
      },
      {
        label: { en: 'Interior', ar: 'الداخل' },
        value: { en: 'Removable Perch & Dual Locking Cups', ar: 'مجثم قابل للإزالة مع وعاءين' },
      },
      {
        label: { en: 'Weight', ar: 'الوزن' },
        value: { en: '1.8 kg Lightweight Shell', ar: '1.8 كجم خفيفة الوزن' },
      },
    ],
  },
  {
    id: 'bamboo-sisal-swing',
    slug: 'bamboo-sisal-swing',
    name: { en: 'Bamboo & Sisal Swing', ar: 'أرجوحة الخيزران وحبل السيزال' },
    category: 'toys',
    categoryLabel: { en: 'Enrichment Toys', ar: 'ألعاب الإثراء' },
    price: 130,
    shortDesc: {
      en: 'Handcrafted bamboo and natural sisal rope swing with bird-safe brass bell.',
      ar: 'أرجوحة مصنوعة يدوياً من الخيزران وحبل السيزال الطبيعي مع جرس نحاسي آمن.',
    },
    fullDesc: {
      en: 'Provides gentle motion comfort and strong grip exercise. Hand-knotted with unbleached sisal fibers and fitted with a lead-free solid brass chime.',
      ar: 'توفر متعة التأرجح وتقوية عضلات الأرجل، مجدولة يدوياً من ألياف السيزال غير المبيضة مع جرس نحاسي آمن.',
    },
    inStock: true,
    sameDayDelivery: true,
    rating: 4.8,
    reviewCount: 16,
    image: ASSETS.organicPellets,
    imageBgClass: 'bg-surface-container-low',
    specs: [
      {
        label: { en: 'Width', ar: 'العرض' },
        value: { en: '28 cm Perch Span', ar: 'عرض 28 سم' },
      },
      {
        label: { en: 'Materials', ar: 'الخامات' },
        value: { en: 'Natural Bamboo & Unbleached Sisal', ar: 'خيزران طبيعي وسيزال غير مبيض' },
      },
      {
        label: { en: 'Ideal For', ar: 'مناسب لـ' },
        value: { en: 'Conures, Cockatiels, Caiques & Lovebirds', ar: 'الكونور، الكوكتيل، وطيور الحب' },
      },
      {
        label: { en: 'Safety', ar: 'الأمان' },
        value: { en: 'Lead-Free Brass Bell', ar: 'جرس نحاسي خالٍ من الرصاص' },
      },
    ],
  },
  {
    id: 'calcium-mineral-block',
    slug: 'calcium-mineral-block',
    name: { en: 'Calcium & Mineral Block', ar: 'كتلة الكالسيوم والمعادن الطبيعية' },
    category: 'health',
    categoryLabel: { en: 'Health & Care', ar: 'الصحة والعناية' },
    price: 65,
    shortDesc: {
      en: 'Natural cuttlebone and trace mineral perch block for strong beaks and bones.',
      ar: 'عظم الحبار الطبيعي ومعادن أساسية لتقوية المنقار والعظام.',
    },
    fullDesc: {
      en: 'Essential bio-available calcium combined with sun-baked trace sea minerals to naturally trim overgrown beaks while replenishing vital nutrients.',
      ar: 'مصدر طبيعي للكالسيوم الحيوي والمعادن البحرية يساعد على تهذيب المنقار بشكل طبيعي ودعم صحة العظام.',
    },
    inStock: true,
    sameDayDelivery: true,
    rating: 4.9,
    reviewCount: 38,
    image: ASSETS.organicPellets,
    imageBgClass: 'bg-secondary-fixed/40',
    specs: [
      {
        label: { en: 'Composition', ar: 'التركيب' },
        value: { en: 'Marine Cuttlebone & Trace Sea Minerals', ar: 'عظم الحبار ومعادن بحرية طبيعية' },
      },
      {
        label: { en: 'Mounting', ar: 'التثبيت' },
        value: { en: 'Universal Stainless Cage Bracket', ar: 'مشبك ستانلس متوافق مع جميع الأقفاص' },
      },
      {
        label: { en: 'Benefit', ar: 'الفائدة' },
        value: { en: 'Beak Conditioning & Bone Strength', ar: 'تهذيب المنقار وتقوية العظام' },
      },
      {
        label: { en: 'Pack Size', ar: 'العبوة' },
        value: { en: '180g Twin Sanctuary Pack', ar: 'عبوة ثنائية 180 جم' },
      },
    ],
  },
  {
    id: 'deep-teal-ceramic-bowl-set',
    slug: 'deep-teal-ceramic-bowl-set',
    name: { en: 'Deep Teal Ceramic Bowl Set', ar: 'طقم أوعية طعام سيراميك باللون التيل' },
    category: 'perches',
    categoryLabel: { en: 'Natural Perches', ar: 'تجهيزات الأقفاص' },
    price: 110,
    shortDesc: {
      en: 'Heavy stoneware prevents accidental tipping; non-porous hygienic glaze cleans effortlessly.',
      ar: 'سيراميك ثقيل مقاوم للقلب بطلاء صحي غير مسامي سهل التنظيف.',
    },
    fullDesc: {
      en: 'Wheel-thrown heavy stoneware bowls finished in our signature deep teal food-safe glaze, complete with stainless cage-ring clamps that prevent clever parrots from tossing food.',
      ar: 'أوعية سيراميك ثقيلة مطلية باللون التيل الفاخر الآمن غذائياً، مزودة بمشبك معدني متين يمنع الببغاء من قلب الطعام أو الماء.',
    },
    inStock: true,
    sameDayDelivery: true,
    rating: 4.9,
    reviewCount: 29,
    image: ASSETS.organicPellets,
    imageBgClass: 'bg-primary-fixed/30',
    specs: [
      {
        label: { en: 'Set Includes', ar: 'محتوى الطقم' },
        value: { en: '2 Heavy Stoneware Bowls + Ring Clamps', ar: 'وعاءان سيراميك + مشبكا تثبيت' },
      },
      {
        label: { en: 'Glaze', ar: 'الطلاء' },
        value: { en: 'Lead-Free Dishwasher-Safe Ceramic', ar: 'سيراميك خالٍ من الرصاص قابل للغسل' },
      },
      {
        label: { en: 'Diameter', ar: 'القطر' },
        value: { en: '13 cm Each (450 ml Capacity)', ar: 'قطر 13 سم (سعة 450 مل)' },
      },
      {
        label: { en: 'Color', ar: 'اللون' },
        value: { en: 'Signature Al Ahsa Deep Teal', ar: 'تيل الأحساء الداكن' },
      },
    ],
  },
];

export const FISH_CATALOG: FishItem[] = [
  {
    id: 'guppy-fancy',
    slug: 'fancy-guppy',
    name: { en: 'Fancy Guppy', ar: 'جوبي فانسيز' },
    scientificName: 'Poecilia reticulata',
    commonName: { en: 'Rainbow Guppy', ar: 'سمكة الجوبي الملونة' },
    category: 'livebearer',
    adultSize: { en: '4 – 6 cm', ar: '4 – 6 سم' },
    temperament: { en: 'Peaceful & Active', ar: 'مسالم ونشيط' },
    careLevel: { en: 'Easy (Beginner Friendly)', ar: 'سهل (مناسب للمبتدئين)' },
    waterTemp: { en: '22°C – 28°C', ar: '22°م – 28°م' },
    phRange: '7.0 – 8.0',
    minTankSize: { en: '40 Liters', ar: '40 لتر' },
    schooling: { en: 'Keep in groups (1 male to 2 females)', ar: 'تفضل في مجموعات (ذكر لكل أنثيين)' },
    diet: { en: 'Flakes, Micro Pellets & Artemia', ar: 'رقائق، حبيبات دقيقة وبربايا' },
    compatibilityNotes: {
      en: 'Extremely peaceful community fish. Avoid fin-nipping tankmates like aggressive tetras or barbs.',
      ar: 'سمكة مجتمع سلمية للغاية. تجنب الأسماك التي تقرض الزعانف.',
    },
    shortDesc: {
      en: 'Vibrant, flowing tails with endless iridescent color variations.',
      ar: 'ذيل منسدل بألوان براقة ومتنوعة، نشيط ومبهج في الحوض.',
    },
    fullDesc: {
      en: 'Bred in pristine conditions, our fancy guppies bring sparkling energy and stunning color displays to planted freshwater aquariums.',
      ar: 'مُرباة بعناية في مياه نقية، تضفي أسماك الجوبي بهجة وحيوية وألواناً خلابة على أحواض الأسماك المزروعة.',
    },
    image: ASSETS.scarletMacaw,
    gallery: [
      {
        image: ASSETS.scarletMacaw,
        caption: { en: 'Vibrant Flowing Tail', ar: 'ذيل منسدل ملون' },
      },
    ],
  },
  {
    id: 'neon-tetra',
    slug: 'neon-tetra',
    name: { en: 'Neon Tetra', ar: 'نيون تترا' },
    scientificName: 'Paracheirodon innesi',
    commonName: { en: 'Blue & Red Neon Tetra', ar: 'النيون تترا الأزرق والأحمر' },
    category: 'tetra',
    adultSize: { en: '3 – 4 cm', ar: '3 – 4 سم' },
    temperament: { en: 'Peaceful Schooling', ar: 'مسالم وسابح في أسراب' },
    careLevel: { en: 'Easy', ar: 'سهل' },
    waterTemp: { en: '20°C – 26°C', ar: '20°م – 26°م' },
    phRange: '6.0 – 7.0',
    minTankSize: { en: '60 Liters', ar: '60 لتر' },
    schooling: { en: 'Schooling fish (minimum 6+ individuals)', ar: 'أسماك أسراب (حد أدنى 6 سمكات)' },
    diet: { en: 'Micro flakes, daphnia & crushed spirulina', ar: 'رقائق دقيقة، دافنيا وسبيرولينا مطحونة' },
    compatibilityNotes: {
      en: 'Must be kept in schools of 6 or more. Peaceful with all small community fish and dwarf shrimp.',
      ar: 'يجب تربيتها في أسراب من 6 سمكات أو أكثر. مسالمة تماماً مع الأسماك الصغيرة.',
    },
    shortDesc: {
      en: 'Electric blue stripe with luminous red belly, glowing in planted setups.',
      ar: 'خط أزرق كهربائي وبطن أحمر مضيء، تتألق في الأحواض المزروعة.',
    },
    fullDesc: {
      en: 'Famous for their glowing neon stripes, these schooling freshwater jewels create breathtaking synchronized movements in planted aquariums.',
      ar: 'تتميز بخطوطها النيونية المضيئة وتتحرك بتناغم ساحر داخل أحواض النباتات الطبيعية.',
    },
    image: ASSETS.africanGrey,
    gallery: [
      {
        image: ASSETS.africanGrey,
        caption: { en: 'Glowing Schooling Behavior', ar: 'سلوك الأسراب المضيئة' },
      },
    ],
  },
  {
    id: 'platy-sunburst',
    slug: 'sunburst-platy',
    name: { en: 'Sunburst Platy', ar: 'سمكة بلاتي صن برست' },
    scientificName: 'Xiphophorus maculatus',
    commonName: { en: 'Sunset Platy', ar: 'بلاتي الغروب' },
    category: 'livebearer',
    adultSize: { en: '5 – 7 cm', ar: '5 – 7 سم' },
    temperament: { en: 'Hardy & Peaceful', ar: 'قوي ومسالم' },
    careLevel: { en: 'Easy (Beginner Friendly)', ar: 'سهل (ممتاز للمبتدئين)' },
    waterTemp: { en: '21°C – 26°C', ar: '21°م – 26°م' },
    phRange: '7.0 – 8.2',
    minTankSize: { en: '50 Liters', ar: '50 لتر' },
    schooling: { en: 'Social, keep in groups', ar: 'اجتماعية، تفضل في مجموعات' },
    diet: { en: 'Omnivorous flakes, algae wafers & vegetables', ar: 'رقائق نباتية وحيوانية، رقائق الطحالب وخضروات' },
    compatibilityNotes: {
      en: 'Very adaptable and peaceful community resident. Great with live plants.',
      ar: 'متكيفة جداً ومسالمة مع كافة أسماك المجتمع. ممتازة مع النباتات الحية.',
    },
    shortDesc: {
      en: 'Warm golden-orange gradients bringing perpetual sunshine to your tank.',
      ar: 'تدرجات برتقالية وذهبية دافئة تضفي بهجة على حوض الأسماك.',
    },
    fullDesc: {
      en: 'Active, robust, and peaceful, platies graze happily on algae and readily accept a balanced flake diet.',
      ar: 'نشيطة وقوية ومسالمة، تتغذى بنشاط وتضفي حيوية مستمرة على الحوض.',
    },
    image: ASSETS.sunConure,
    gallery: [
      {
        image: ASSETS.sunConure,
        caption: { en: 'Golden Sunset Scales', ar: 'قشور ذهبية براقة' },
      },
    ],
  },
  {
    id: 'common-molly',
    slug: 'black-sailfin-molly',
    name: { en: 'Black Sailfin Molly', ar: 'سمكة مولي السوداء الشراعية' },
    scientificName: 'Poecilia sphenops',
    commonName: { en: 'Obsidian Molly', ar: 'مولي أسود فاحم' },
    category: 'livebearer',
    adultSize: { en: '6 – 10 cm', ar: '6 – 10 سم' },
    temperament: { en: 'Active & Social', ar: 'نشيط واجتماعي' },
    careLevel: { en: 'Easy', ar: 'سهل' },
    waterTemp: { en: '24°C – 28°C', ar: '24°م – 28°م' },
    phRange: '7.5 – 8.5',
    minTankSize: { en: '75 Liters', ar: '75 لتر' },
    schooling: { en: 'Best in small groups', ar: 'أفضل في مجموعات صغيرة' },
    diet: { en: 'Algae flakes, spirulina & blanched veggies', ar: 'رقائق الطحالب، سبيرولينا وخضروات مسلوقة' },
    compatibilityNotes: {
      en: 'Enjoys slightly hard water and vegetable matter in diet. Peaceful community fish.',
      ar: 'تحب المياه الصلبة قليلاً والخضروات في طعامها. سمكة مجتمع سلمية.',
    },
    shortDesc: {
      en: 'Sleek velvet black body with graceful dorsal fin sweeps.',
      ar: 'جسم أسود مخملي أنيق مع زعنفة ظهرية شراعية رائعة.',
    },
    fullDesc: {
      en: 'A striking contrast in any aquarium, our black mollies thrive in clean, well-filtered water with algae grazing opportunities.',
      ar: 'تضفي تميزاً بصرياً رائعاً في الحوض، وتزدهر في المياه النقية والمفلترة جيداً.',
    },
    image: ASSETS.aviaryCage,
    gallery: [
      {
        image: ASSETS.aviaryCage,
        caption: { en: 'Velvet Black Fins', ar: 'زعانف سوداء مخملية' },
      },
    ],
  },
  {
    id: 'harlequin-rasbora',
    slug: 'harlequin-rasbora',
    name: { en: 'Harlequin Rasbora', ar: 'هارلكوين راسبورا' },
    scientificName: 'Trigonostigma heteromorpha',
    commonName: { en: 'Triangle Rasbora', ar: 'راسبورا المثلث الأسود' },
    category: 'tetra',
    adultSize: { en: '4 – 5 cm', ar: '4 – 5 سم' },
    temperament: { en: 'Peaceful Shoaling', ar: 'مسالم ومحب للأسراب' },
    careLevel: { en: 'Easy', ar: 'سهل' },
    waterTemp: { en: '22°C – 26°C', ar: '22°م – 26°م' },
    phRange: '6.0 – 7.5',
    minTankSize: { en: '60 Liters', ar: '60 لتر' },
    schooling: { en: 'Shoaling species (6+ recommended)', ar: 'تفضل في أسراب (6 سمكات فأكثر)' },
    diet: { en: 'Quality flakes, micro pellets & frozen cyclops', ar: 'رقائق عالية الجودة، حبيبات دقيقة وسيكلوبس مجمد' },
    compatibilityNotes: {
      en: 'Exceptional peaceful community fish. Look stunning against dark substrate and green plants.',
      ar: 'سمكة مجتمع ممتازة وسلمية للغاية. تبدو مذهلة مع النباتات الخضراء.',
    },
    shortDesc: {
      en: 'Copper-pink body marked with a distinct midnight triangle wedge.',
      ar: 'جسم نحاسي وردي مميز بعلامة مثلثية سوداء دقيقة.',
    },
    fullDesc: {
      en: 'Known for their striking triangular black patches, harlequin rasboras swim in synchronized schools, adding elegance to planted aquascapes.',
      ar: 'تتميز بعلاماتها المثلثية الرائعة وتسبح في أسراب متناسقة تضفي رونقاً على الحوض المزروع.',
    },
    image: ASSETS.organicPellets,
    gallery: [
      {
        image: ASSETS.organicPellets,
        caption: { en: 'Copper & Midnight Markings', ar: 'علامات نحاسية وسوداء' },
      },
    ],
  },
  {
    id: 'betta-splendens',
    slug: 'crown-tail-betta',
    name: { en: 'Crown Tail Betta', ar: 'سيامي كراون تيل (بيتا)' },
    scientificName: 'Betta splendens',
    commonName: { en: 'Siamese Fighting Fish', ar: 'سمكة المقاتل السيامي' },
    category: 'labyrinth',
    adultSize: { en: '5 – 6 cm', ar: '5 – 6 سم' },
    temperament: { en: 'Solitary & Territorial', ar: 'انفرادي وإقليمي (يُربي منفردأ)' },
    careLevel: { en: 'Moderate', ar: 'متوسط العناية' },
    waterTemp: { en: '24°C – 27°C', ar: '24°م – 27°م' },
    phRange: '6.5 – 7.5',
    minTankSize: { en: '20 Liters (Dedicated)', ar: '20 لتر (حوض مخصص مستقل)' },
    schooling: { en: 'Solitary only — do not house males together', ar: 'فردي حصرياً — لا تجمع ذكرين معاً' },
    diet: { en: 'Betta pellets, bloodworms & brine shrimp', ar: 'حبيبات بيتا مخصصة، دود الرز وارتيميا' },
    compatibilityNotes: {
      en: '⚠️ IMPORTANT: Males must be housed ALONE. Do not keep with fin-nippers or other male bettas. Peaceful with snail or shrimp tankmates.',
      ar: '⚠️ هام: يجب تربية الذكور منفردة تماماً. لا توضع مع ذكور أخرى أو أسماك تقرض الزعانف.',
    },
    shortDesc: {
      en: 'Majestic crown-ray fins with royal crimson and metallic sapphire hues.',
      ar: 'زعانف شوكية ملكية فاخرة بألوان قرمزية وياقوتية براقة.',
    },
    fullDesc: {
      en: 'The crown jewel of nano aquariums. Requires a heated, gently filtered solitary tank with resting broad leaves.',
      ar: 'جوهرة الأحواض الصغيرة. تتطلب حوضاً دافئاً ومفلزاً بهدوء مع أوراق نباتية واسعة للاستراحة.',
    },
    image: ASSETS.boutiqueInterior,
    gallery: [
      {
        image: ASSETS.boutiqueInterior,
        caption: { en: 'Regal Crown Tail Display', ar: 'استعراض الزعانف الملكية' },
      },
    ],
  },
];

export const TORTOISE_CATALOG: TortoiseItem[] = [
  {
    id: 'hermanns-tortoise',
    slug: 'hermanns-tortoise',
    name: { en: "Hermann's Tortoise", ar: 'سلحفاة هيرمان البرية' },
    scientificName: 'Testudo hermanni',
    adultSize: { en: '15 – 20 cm (Adult)', ar: '15 – 20 سم (بالغة)' },
    lifespan: { en: '50 – 75+ Years', ar: '50 – 75+ سنة' },
    temperament: { en: 'Gentle, Active & Curious', ar: 'لطيفة، نشطة وفضولية' },
    diet: { en: 'Wild weeds, dandelion, clover & dark leafy greens', ar: 'أعشاب برية، هندبا، برسيم وخضروات داكنة' },
    temperature: { en: 'Basking spot 32°C – 35°C, ambient 24°C', ar: 'منطقة التشمس 32°م – 35°م، المحيط 24°م' },
    uvbRequirement: { en: 'High Output UVB 10.0 Desert Tube required', ar: 'مطلوب إضاءة UVB صحراوية عالية النقاء' },
    humidity: { en: '40% – 60% with fresh water dish', ar: '40% – 60% مع طبق مياه عذبة ضحل' },
    habitatReq: {
      en: 'Spacious indoor tortoise table or outdoor secure garden enclosure with organic soil and cypress mulch substrate.',
      ar: 'طاولة تربية واسعة داخلية أو حديقة خارجية مؤمنة بتربة عضوية طبيعية.',
    },
    legalNotice: {
      en: 'Cites certified captive-bred with full documentation and microchip banding.',
      ar: 'مُرباة قانونياً في الأسر بشهادات مصدقة ورقاقة تعريف إلكترونية.',
    },
    shortDesc: {
      en: 'Charming Mediterranean herbivore with distinct yellow and black patterned carapace.',
      ar: 'سلحفاة متوسطية ساحرة بنقوش صفراء وسوداء فريدة على الصدفة.',
    },
    fullDesc: {
      en: 'Raised with expert horticultural diets and full-spectrum UVB lighting. Hermann’s tortoises make delightful, intelligent lifelong companions.',
      ar: 'مُرباة بعناية تحت إضاءة متخصصة وأنظمة غذائية عشبية طبيعية لتمنحك رفيقاً عمره عقود طويلة.',
    },
    image: ASSETS.organicPellets,
    gallery: [
      {
        image: ASSETS.organicPellets,
        caption: { en: 'Distinct Carapace Patterns', ar: 'نقوش الصدفة الفريدة' },
      },
    ],
  },
  {
    id: 'sulcata-tortoise',
    slug: 'african-sulcata-tortoise',
    name: { en: 'African Sulcata Tortoise', ar: 'سلحفاة السولكاتا الإفريقية العملاقة' },
    scientificName: 'Centrochelys sulcata',
    adultSize: { en: '35 – 75+ cm (Large Adult)', ar: '35 – 75+ سم (بالغة عملاقة)' },
    lifespan: { en: '70 – 100+ Years', ar: '70 – 100+ سنة' },
    temperament: { en: 'Docile, Strong & Majestic', ar: 'هادئة، قوية ومهيبة' },
    diet: { en: 'Timothy hay, grasses, hibiscus & dandelion greens', ar: 'تبن تيموثي، أعشاب طبيعية، كركديه وأوراق الهندبا' },
    temperature: { en: 'Basking 35°C – 38°C, never below 20°C at night', ar: 'التشمس 35°م – 38°م، لا تقل عن 20°م ليلاً' },
    uvbRequirement: { en: 'Mercury Vapor 160W or high-intensity UVB', ar: 'مطلوب لمبة زئبق بخار عالية القدرة للإضاءة والحرارة' },
    humidity: { en: '30% – 50% with low humidity hide box', ar: '30% – 50% مع صندوق رطوبة مخفي' },
    habitatReq: {
      en: 'Requires substantial indoor heated enclosure during winter and secure outdoor grazing yard in summer.',
      ar: 'تتطلب مساحة دافئة واسعة شتاءً وحوشاً خارجياً واسعاً وآمناً للصيف.',
    },
    legalNotice: {
      en: 'Captive-bred with CITES documentation. Requires committed long-term owner.',
      ar: 'مُرباة أسراً بمستندات رسمية. تتطلب مالكاً ملتزماً برعاية طويلة الأجل.',
    },
    shortDesc: {
      en: 'Magnificent African grassland dweller with golden-brown dome and prominent spurs.',
      ar: 'سلحفاة المراعي الإفريقية المهيبة بدرع ذهبي وقوائم شوكية قوية.',
    },
    fullDesc: {
      en: 'The third-largest tortoise species in the world, renowned for their gentle curiosity and impressive golden-brown textured shells.',
      ar: 'ثالث أكبر أنواع السلاحف البرية في العالم، تتميز بشخصية هادئة ودرع ذهبي خلاب.',
    },
    image: ASSETS.boutiqueInterior,
    gallery: [
      {
        image: ASSETS.boutiqueInterior,
        caption: { en: 'Majestic Growth & Spurs', ar: 'نمو مهيب وقوائم قوية' },
      },
    ],
  },
];

export const TESTIMONIALS = [
  {
    quote: {
      en: '“Our Congo African Grey arrived healthy, calm, and already stepping up on command. The Al Hofuf team still checks in on his diet!”',
      ar: '«وصل الكاسكو الأفريقي بصحة ممتازة وهدوء رائع ومعتاد على اليد. فريق الهفوف ما زال يتابع نظامه الغذائي معنا!»',
    },
    author: { en: 'Faisal Al-Qahtani', ar: 'فيصل القحطاني' },
    city: { en: 'Al Hofuf, Al Ahsa', ar: 'الهفوف، الأحساء' },
  },
  {
    quote: {
      en: '“The best selection of organic pellets and natural wood toys in the Eastern Province. My Sun Conure loves the Coconut Foraging Tower.”',
      ar: '«أفضل تشكيلة من الحبيبات العضوية والألعاب الخشبية الطبيعية في المنطقة الشرقية. طائر الصن كونور يعشق برج جوز الهند.»',
    },
    author: { en: 'Noura Al-Dosari', ar: 'نورة الدوسري' },
    city: { en: 'Al Mubarraz, Al Ahsa', ar: 'المبرز، الأحساء' },
  },
  {
    quote: {
      en: '“A true boutique experience. Clean, warm, and genuinely passionate about every bird’s wellbeing.”',
      ar: '«تجربة بوتيك حقيقية؛ نظافة واهتمام دافئ وشغف صادق برفاهية وصحة كل طائر.»',
    },
    author: { en: 'Tariq Al-Subaie', ar: 'طارق السبيعي' },
    city: { en: 'Dammam, KSA', ar: 'الدمام، المملكة العربية السعودية' },
  },
];

export function formatSar(amount: number, lang: 'en' | 'ar'): string {
  const formatted = amount.toLocaleString('en-US');
  return lang === 'ar' ? `${formatted} ر.س` : `${formatted} SAR`;
}
