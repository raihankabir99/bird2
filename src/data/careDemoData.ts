import {
  AdminCoupon,
  CareGuideArticle,
  CareJournalEntry,
  CareNotification,
  CareReminder,
  CustomerInquiry,
  CustomerOrderRecord,
  CustomerPhotoShare,
  CustomerProfile,
  CustomerQuestion,
  CustomerReview,
  HealthRecord,
  InventoryItemState,
  PetProfile,
  StaffRole,
  StoreAppointment,
  VetClinicItem,
  VisitPurpose,
} from '../types';
import { ASSETS, PRODUCTS_CATALOG } from './catalog';

export const STORE_INFO = {
  nameEn: 'CozyNest',
  nameAr: 'كوزي نيست',
  addressEn: 'King Abdullah Road, Al Hofuf, Al Ahsa 36362, Eastern Province, Saudi Arabia',
  addressAr: 'طريق الملك عبدالله، الهفوف، الأحساء 36362، المنطقة الشرقية، المملكة العربية السعودية',
  hoursSatThuEn: 'Sat – Thu: 9:30 AM – 10:30 PM',
  hoursSatThuAr: 'السبت – الخميس: 9:30 صباحاً – 10:30 مساءً',
  hoursFriEn: 'Friday: 4:00 PM – 11:00 PM',
  hoursFriAr: 'الجمعة: 4:00 عصراً – 11:00 مساءً',
  mapsUrl: 'https://maps.google.com/?q=King+Abdullah+Road+Al+Hofuf+Al+Ahsa+Saudi+Arabia',
};

export const STORE_VISIT_PURPOSES: {
  id: VisitPurpose;
  en: string;
  ar: string;
}[] = [
  { id: 'browse-birds', en: 'Browse Birds', ar: 'استكشاف الطيور' },
  { id: 'browse-fish', en: 'Browse Aquarium Fish', ar: 'استكشاف أسماك الزينة' },
  { id: 'browse-tortoises', en: 'Browse Tortoises', ar: 'استكشاف السلاحف البرية' },
  { id: 'explore-supplies', en: 'Explore Food & Accessories', ar: 'استكشاف الأغذية والمستلزمات' },
  { id: 'discuss-purchase', en: 'Discuss a Purchase', ar: 'مناقشة الشراء والتجهيز' },
  { id: 'speak-staff', en: 'Speak with Store Staff', ar: 'التحدث مع فريق المتجر' },
  { id: 'general-visit', en: 'General Store Visit', ar: 'زيارة عامة للمتجر' },
];

export const STORE_VISIT_SLOTS: string[] = [
  '10:00 AM',
  '11:30 AM',
  '01:30 PM',
  '04:30 PM',
  '06:00 PM',
  '07:30 PM',
  '09:00 PM',
];

function formatDateOffset(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

export const TODAY_ISO = formatDateOffset(0);
export const TOMORROW_ISO = formatDateOffset(1);
export const IN_THREE_DAYS_ISO = formatDateOffset(3);
export const PAST_ISO = formatDateOffset(-6);

export const DEMO_CUSTOMER_PROFILE: CustomerProfile = {
  id: 'cust-demo-1',
  name: 'Noura Al-Dosari',
  phone: '+966 50 000 1122',
  email: 'noura.demo@example.com',
  city: 'Al Hofuf, Al Ahsa',
  joinedDate: '2025-01-14',
  isDemo: true,
};

export const DEMO_ADDITIONAL_CUSTOMERS: CustomerProfile[] = [
  DEMO_CUSTOMER_PROFILE,
  {
    id: 'cust-demo-2',
    name: 'Faisal Al-Qahtani',
    phone: '+966 55 000 3344',
    email: 'faisal.demo@example.com',
    city: 'Al Mubarraz, Al Ahsa',
    joinedDate: '2025-01-20',
    isDemo: true,
  },
  {
    id: 'cust-demo-3',
    name: 'Tariq Al-Subaie',
    phone: '+966 54 000 5566',
    email: 'tariq.demo@example.com',
    city: 'Dammam, KSA',
    joinedDate: '2025-02-02',
    isDemo: true,
  },
];

export const DEMO_APPOINTMENTS: StoreAppointment[] = [
  {
    id: 'apt-1',
    reference: 'BLV-1042',
    purpose: 'browse-birds',
    date: TODAY_ISO,
    timeSlot: '04:30 PM',
    customerName: 'Noura Al-Dosari',
    phone: '+966 50 000 1122',
    email: 'noura.demo@example.com',
    visitors: 2,
    notes: 'Interested in meeting the Congo African Grey and Sun Conure.',
    status: 'Confirmed',
    staffNotes: 'Demo entry: prepared quiet lounge viewing perch.',
    isDemo: true,
    createdAt: PAST_ISO,
  },
  {
    id: 'apt-2',
    reference: 'BLV-1043',
    purpose: 'browse-fish',
    date: TODAY_ISO,
    timeSlot: '06:00 PM',
    customerName: 'Faisal Al-Qahtani',
    phone: '+966 55 000 3344',
    visitors: 1,
    notes: 'Checking compatible tankmates for a 60L Neon Tetra aquarium.',
    status: 'Pending',
    staffNotes: 'Demo entry: awaiting customer reconfirmation.',
    isDemo: true,
    createdAt: PAST_ISO,
  },
  {
    id: 'apt-3',
    reference: 'BLV-1044',
    purpose: 'explore-supplies',
    date: TOMORROW_ISO,
    timeSlot: '07:30 PM',
    customerName: 'Tariq Al-Subaie',
    phone: '+966 54 000 5566',
    visitors: 2,
    notes: 'Reviewing UVB lighting and high-fiber feed for Hermann’s Tortoise.',
    status: 'Confirmed',
    isDemo: true,
    createdAt: PAST_ISO,
  },
  {
    id: 'apt-4',
    reference: 'BLV-1019',
    purpose: 'general-visit',
    date: PAST_ISO,
    timeSlot: '04:30 PM',
    customerName: 'Noura Al-Dosari',
    phone: '+966 50 000 1122',
    visitors: 1,
    notes: 'Picked up Tropican organic pellets.',
    status: 'Completed',
    isDemo: true,
    createdAt: PAST_ISO,
  },
];

// Clearly marked sample/demo clinic directory entries (never fake phone numbers or fabricated opening hours)
export const DEMO_VET_CLINICS: VetClinicItem[] = [
  {
    id: 'vet-demo-1',
    name: {
      en: 'Al Ahsa Avian & Exotic Care (Sample Directory Listing)',
      ar: 'عيادة الأحساء للطيور والحيوانات النادرة (بيانات تجريبية)',
    },
    area: { en: 'Al Hofuf · Central District', ar: 'الهفوف · وسط المدينة' },
    address: {
      en: 'Search live address via Google Maps (Sample Location Pin: Al Hofuf)',
      ar: 'تحقق من العنوان الفعلي عبر خرائط جوجل (موقع تقريبي في الهفوف)',
    },
    specialty: 'avian',
    specialtyLabel: { en: 'Birds / Avian Veterinary', ar: 'طب الطيور' },
    phone: null,
    hours: null,
    verified: false,
    lat: 25.3833,
    lng: 49.5833,
    notes: {
      en: 'Sample placeholder entry. Always verify avian capabilities and hours directly via Google Maps before traveling.',
      ar: 'سجل تجريبي توضيحي. يرجى دائماً التحقق من تخصص الطيور وساعات العمل عبر خرائط جوجل قبل الزيارة.',
    },
    mapQuery: 'Avian veterinary clinic near Al Hofuf Al Ahsa Saudi Arabia',
  },
  {
    id: 'vet-demo-2',
    name: {
      en: 'Eastern Province Exotic & Tortoise Vet (Sample Listing)',
      ar: 'عيادة المنطقة الشرقية للسلاحف والحيوانات غير التقليدية (تجريبي)',
    },
    area: { en: 'Al Mubarraz · Al Ahsa', ar: 'المبرز · الأحساء' },
    address: {
      en: 'Search live address via Google Maps (Sample Location Pin: Al Mubarraz)',
      ar: 'تحقق من العنوان الفعلي عبر خرائط جوجل (موقع تقريبي في المبرز)',
    },
    specialty: 'exotic-tortoise',
    specialtyLabel: { en: 'Tortoises / Exotic Animal Veterinary', ar: 'السلاحف والحيوانات النادرة' },
    phone: null,
    hours: null,
    verified: false,
    lat: 25.412,
    lng: 49.571,
    notes: {
      en: 'Not every clinic treats reptiles or tortoises. Call ahead or check Google Maps reviews before bringing a tortoise.',
      ar: 'ليست كل العيادات البيطرية تعالج الزواحف والسلاحف؛ تأكد هاتفياً أو عبر خرائط جوجل أولاً.',
    },
    mapQuery: 'Exotic reptile tortoise veterinary clinic near Al Ahsa Dammam Saudi Arabia',
  },
  {
    id: 'vet-demo-3',
    name: {
      en: 'Al Ahsa General Veterinary Search (Sample Listing)',
      ar: 'البحث عن عيادة بيطرية عامة في الأحساء (تجريبي)',
    },
    area: { en: 'King Abdullah Road Corridor · Al Hofuf', ar: 'محور طريق الملك عبدالله · الهفوف' },
    address: {
      en: 'Open Google Maps to view currently open clinics near you',
      ar: 'افتح خرائط جوجل لعرض العيادات المفتوحة حالياً بالقرب منك',
    },
    specialty: 'general',
    specialtyLabel: { en: 'General Veterinary', ar: 'طب بيطري عام' },
    phone: null,
    hours: null,
    verified: false,
    lat: 25.367,
    lng: 49.605,
    notes: {
      en: 'General veterinary clinics vary in exotic and avian experience. Confirm whether an avian or aquatic specialist is on duty.',
      ar: 'تختلف خبرة العيادات العامة مع الطيور والأسماك؛ يُرجى السؤال عن توفر طبيب مختص قبل التوجه.',
    },
    mapQuery: 'Veterinary clinic near Al Hofuf Al Ahsa Saudi Arabia',
  },
  {
    id: 'vet-demo-4',
    name: {
      en: 'Aquatic & Ornamental Fish Diagnostics Search (Sample Listing)',
      ar: 'البحث عن فحص ورعاية أسماك الزينة المائية (تجريبي)',
    },
    area: { en: 'Eastern Province · Dammam / Al Ahsa', ar: 'المنطقة الشرقية · الدمام / الأحساء' },
    address: {
      en: 'Use Google Maps to locate aquatic veterinary specialists',
      ar: 'استخدم خرائط جوجل للعثور على المختصين البيطريين للأسماك',
    },
    specialty: 'aquatic',
    specialtyLabel: { en: 'Aquarium Fish / Aquatic Veterinary', ar: 'طب أسماك الزينة المائية' },
    phone: null,
    hours: null,
    verified: false,
    lat: 25.43,
    lng: 49.59,
    notes: {
      en: 'For small aquarium fish, prepare recent water test values (ammonia, nitrite, nitrate, temperature, pH) when consulting an aquatic vet.',
      ar: 'لأسماك الزينة، يُنصح بتجهيز قياسات المياه (الأمونيا، النيتريت، الحرارة، pH) عند استشارة المختص البيطري.',
    },
    mapQuery: 'Aquatic fish veterinary clinic Eastern Province Saudi Arabia',
  },
];

export const DEMO_PET_PROFILES: PetProfile[] = [
  {
    id: 'pet-1',
    customerId: 'cust-demo-1',
    name: 'Koko',
    category: 'bird',
    species: 'Congo African Grey',
    breedOrType: 'Psittacus erithacus',
    ageOrDob: '6 Months',
    gender: 'male',
    photo: ASSETS.africanGrey,
    careNotes: 'Weaned onto Tropican organic pellets; enjoys java wood perches and gentle morning misting.',
  },
  {
    id: 'pet-2',
    customerId: 'cust-demo-1',
    name: 'Azure School',
    category: 'fish',
    species: 'Neon Tetra',
    breedOrType: 'School of 8 · Planted 60L Tank',
    ageOrDob: 'Approx. 8 Months',
    gender: 'unknown',
    photo: ASSETS.fishNeonTetra,
    careNotes: 'Keep water temp 23°C–24°C, weekly 20% conditioned water change, micro floating flakes.',
  },
  {
    id: 'pet-3',
    customerId: 'cust-demo-3',
    name: 'Rami',
    category: 'tortoise',
    species: "Hermann's Tortoise",
    breedOrType: 'Testudo hermanni',
    ageOrDob: '2 Years',
    gender: 'male',
    photo: ASSETS.tortoiseHermanns,
    careNotes: 'Indoor wooden table with 10.0 UVB lamp; fiber-rich dandelion & clover weeds; weekly shallow soak.',
  },
];

export const DEMO_JOURNAL_ENTRIES: CareJournalEntry[] = [
  {
    id: 'jrn-1',
    petId: 'pet-1',
    date: TODAY_ISO,
    category: 'Feeding',
    notes: 'Ate full morning portion of organic pellets plus finely chopped greens and a small almond piece. Active vocalization.',
    photo: ASSETS.organicPellets,
    createdAt: TODAY_ISO,
  },
  {
    id: 'jrn-2',
    petId: 'pet-1',
    date: PAST_ISO,
    category: 'Weight Update',
    notes: 'Morning weigh-in: 418g before breakfast. Steady weight and smooth plumage.',
    createdAt: PAST_ISO,
  },
  {
    id: 'jrn-3',
    petId: 'pet-2',
    date: PAST_ISO,
    category: 'Cleaning & Maintenance',
    notes: 'Performed 25% dechlorinated water change, rinsed sponge filter gently in old tank water. Ammonia 0 ppm, Nitrite 0 ppm.',
    createdAt: PAST_ISO,
  },
  {
    id: 'jrn-4',
    petId: 'pet-3',
    date: PAST_ISO,
    category: 'Daily Care',
    notes: 'Checked basking zone at 33°C and UVB lamp height. Enjoyed hibiscus leaf greens after 15-minute warm soak.',
    createdAt: PAST_ISO,
  },
];

export const DEMO_REMINDERS: CareReminder[] = [
  {
    id: 'rem-1',
    title: 'Replace fresh organic pellets & clean water bowl',
    type: 'Feeding Reminder',
    petId: 'pet-1',
    date: TODAY_ISO,
    time: '08:30',
    repeat: 'Daily',
    completed: false,
  },
  {
    id: 'rem-2',
    title: 'Weekly 25% dechlorinated tank water change',
    type: 'Water Change Reminder',
    petId: 'pet-2',
    date: TOMORROW_ISO,
    time: '17:00',
    repeat: 'Weekly',
    completed: false,
  },
  {
    id: 'rem-3',
    title: 'Warm shallow soak & basking temp check',
    type: 'Custom Reminder',
    petId: 'pet-3',
    date: IN_THREE_DAYS_ISO,
    time: '10:00',
    repeat: 'Weekly',
    completed: true,
  },
];

export const DEMO_HEALTH_RECORDS: HealthRecord[] = [
  {
    id: 'hr-1',
    petId: 'pet-1',
    type: 'Weight Record',
    date: PAST_ISO,
    title: 'Personal Weight Log — 418g',
    details: 'Logged at home scale prior to feeding. Active step-up and clear nares.',
  },
  {
    id: 'hr-2',
    petId: 'pet-2',
    type: 'Health Observation',
    date: PAST_ISO,
    title: 'Tank Water Chemistry Note',
    details: 'pH 6.8, Temp 23.5°C, Ammonia 0, Nitrite 0. School swimming briskly.',
  },
];

export const CARE_GUIDES_CATALOG: CareGuideArticle[] = [
  {
    id: 'bird-care-weaning',
    category: 'Bird Care',
    categoryAr: 'رعاية الطيور',
    animalType: 'bird',
    title: {
      en: 'Exotic Parrot Care & Weaning Guide',
      ar: 'دليل تربية وفطام الببغاوات الاستوائية',
    },
    summary: {
      en: 'Practical guidance on organic pellet transitions, natural java-wood perching diameters, foraging enrichment, and gentle misting routines.',
      ar: 'إرشادات عملية حول التحول للحبيبات العضوية، مجاثم خشب الجافا، ألعاب الاستكشاف، والترطيب الآمن.',
    },
    points: [
      { en: '50–60% clean formulated pellets daily', ar: '50–60% حبيبات عضوية يومياً' },
      { en: 'Zero avocado, chocolate, or Teflon fumes', ar: 'تجنب الأفوكادو والشوكولاتة وأبخرة الطهي' },
      { en: 'Varied wood perch diameters for foot health', ar: 'تنوع سماكة المجاثم لصحة الأقدام' },
    ],
    image: ASSETS.scarletMacaw,
    targetRoute: 'birds-collection',
    cta: { en: 'Explore Birds Collection', ar: 'تصفح قسم الطيور' },
  },
  {
    id: 'fish-care-cycling',
    category: 'Aquarium Fish Care',
    categoryAr: 'رعاية أسماك الزينة',
    animalType: 'fish',
    title: {
      en: 'Aquarium Cycling & Community Compatibility',
      ar: 'تأسيس الحوض وتوافق أسماك الزينة',
    },
    summary: {
      en: 'Understand biological nitrogen cycling, temperature stability, schooling sizes for Neon Tetras & Rasboras, and solitary tank rules for male Bettas.',
      ar: 'فهم الدورة البيولوجية للحوض، استقرار الحرارة، أعداد الأسراب المناسبة للتترا والراسبورا، وعزل ذكر البيتا في حوض مستقل.',
    },
    points: [
      { en: 'Cycle filter 3–4 weeks before stocking', ar: 'تشغيل الدورة البيولوجية للفلتر قبل إضافة الأسماك' },
      { en: 'Keep Neon Tetras & Rasboras in schools of 6+', ar: 'تربية النيون تترا والراسبورا في أسراب 6 فأكثر' },
      { en: 'House male Bettas strictly alone in heated tanks', ar: 'تربية ذكر البيتا منفرداً في حوض دافئ' },
    ],
    image: ASSETS.fishNeonTetra,
    targetRoute: 'small-fish-collection',
    cta: { en: 'Explore Small Fish', ar: 'تصفح أسماك الزينة' },
  },
  {
    id: 'tortoise-care-uvb',
    category: 'Tortoise Care',
    categoryAr: 'رعاية السلاحف البرية',
    animalType: 'tortoise',
    title: {
      en: 'Tortoise UVB Lighting, Heat & Fiber Diets',
      ar: 'إضاءة UVB والحرارة والألياف للسلاحف',
    },
    summary: {
      en: 'Learn how to build breathable tortoise tables or outdoor pens with calibrated 10.0 UVB light, basking heat zones, and high-fiber wild weeds.',
      ar: 'تعرف على تجهيز طاولات التربية أو المساحات الخارجية بإضاءة 10.0 UVB ومنطقة تشمس وتغذية عشبية غنية بالألياف.',
    },
    points: [
      { en: 'High-output UVB lamp replaced every 6–12 months', ar: 'توفير إضاءة UVB متخصصة واستبدالها دورياً' },
      { en: 'Thermal gradient from warm basking spot to shade', ar: 'تدرج حراري بين منطقة التشمس والجانب المظلل' },
      { en: 'Fiber-rich weeds & hay; avoid sugary fruits', ar: 'أعشاب وتبن غني بالألياف وتجنب الفواكه السكرية' },
    ],
    image: ASSETS.tortoiseHermanns,
    targetRoute: 'tortoise-collection',
    cta: { en: 'Explore Tortoises', ar: 'تصفح السلاحف البرية' },
  },
  {
    id: 'nutrition-balanced-50-30-20',
    category: 'Nutrition',
    categoryAr: 'التغذية المتوازنة',
    animalType: 'bird',
    title: {
      en: 'Balanced Daily Diets Across Birds, Fish & Tortoises',
      ar: 'التغذية المتوازنة اليومية للطيور والأسماك والسلاحف',
    },
    summary: {
      en: 'Avoid nutrient imbalances: pair clean avian pellets with dark greens, avoid overfeeding aquarium flakes, and prioritize fibrous weeds over fruit for tortoises.',
      ar: 'تجنب اختلال العناصر الغذائية عبر الحبيبات العضوية للطيور، التقنين في رقائق الأسماك، والأعشاب الغنية بالألياف للسلاحف.',
    },
    points: [
      { en: 'Parrots: 50% pellets, 30% fresh greens, 20% raw nuts', ar: 'الطيور: 50% حبيبات، 30% خضروات، 20% مكسرات نيئة' },
      { en: 'Fish: feed small pinches consumed within 2 minutes', ar: 'الأسماك: كمية صغيرة تُستهلك خلال دقيقتين' },
      { en: 'Tortoises: high fiber & pure calcium carbonate balance', ar: 'السلاحف: ألياف عالية وتوازن كالسيوم نقي' },
    ],
    image: ASSETS.organicPellets,
    targetRoute: 'food-nutrition',
    cta: { en: 'Explore Food & Nutrition', ar: 'استكشف قسم التغذية' },
  },
  {
    id: 'habitat-equipment-essentials',
    category: 'Habitat & Accessories',
    categoryAr: 'الموائل والمستلزمات',
    animalType: 'bird',
    title: {
      en: 'Safe Enclosures, Filtration & Perch Sizing',
      ar: 'الموائل الآمنة، الفلترة، ومقاسات المجاثم',
    },
    summary: {
      en: 'Match bar spacing safely to parrot size, use gentle sponge filters for small community fish, and choose open breathable tables over glass tanks for tortoises.',
      ar: 'اختيار تباعد قضبان القفص المناسب، الفلاتر الهادئة لأسماك الزينة، وطاولات التربية جيدة التهوية للسلاحف.',
    },
    points: [
      { en: 'Verify lead-free brass, teak, or stainless aviaries', ar: 'اختر أقفاصاً من النحاس أو الستيل الآمن الخالي من الرصاص' },
      { en: 'Soft water flow preserves Betta and Guppy fins', ar: 'تيار مائي لطيف يحافظ على زعانف البيتا والجوبي' },
      { en: 'Fertilizer-free soil & stone feeding slate for tortoises', ar: 'تربة خالية من الأسمدة وأطباق حجرية مسطحة للسلاحف' },
    ],
    image: ASSETS.aviaryCage,
    targetRoute: 'accessories',
    cta: { en: 'Explore Accessories', ar: 'تصفح المستلزمات' },
  },
];

export const DEMO_QUESTIONS: CustomerQuestion[] = [
  {
    id: 'q-1',
    authorName: 'Khalid M. (Demo)',
    category: 'bird',
    productId: 'brass-dome-aviary-cage',
    question: 'Is the Burmese Teak & Brass Aviary large enough for one Congo African Grey?',
    answer: 'Yes — the 90 × 70 × 150 cm size comfortably supports an African Grey with room for two natural Java wood perches and foraging toys.',
    date: PAST_ISO,
    status: 'approved',
    isDemo: true,
  },
  {
    id: 'q-2',
    authorName: 'Sara H. (Demo)',
    category: 'fish',
    question: 'Can I house a male Crown Tail Betta inside the same 60L tank as Fancy Guppies?',
    answer: 'We strongly recommend housing male Bettas in a separate dedicated 20L+ heated tank, as flowing Guppy tails can trigger territorial stress.',
    date: PAST_ISO,
    status: 'approved',
    isDemo: true,
  },
  {
    id: 'q-3',
    authorName: 'Omar A. (Demo)',
    category: 'tortoise',
    question: 'Does a Hermann’s Tortoise need UVB lighting even near a closed window?',
    answer: 'Yes — standard window glass blocks essential UVB rays. Use a dedicated 10.0 / 12% linear UVB fixture above the enclosure or supervised safe outdoor shade/sun.',
    date: TODAY_ISO,
    status: 'pending',
    isDemo: true,
  },
];

export const DEMO_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    authorName: 'Noura Al-Dosari (Demo)',
    productId: 'tropican-organic-pellets',
    rating: 5,
    title: 'Clean aroma and zero artificial food dyes',
    body: 'Sample review: Our African Grey switched cleanly from seed mixes onto these formulated pellets without colored droppings.',
    date: PAST_ISO,
    verifiedPurchase: false,
    status: 'approved',
    isDemo: true,
  },
  {
    id: 'rev-2',
    authorName: 'Faisal Al-Qahtani (Demo)',
    productId: 'brass-dome-aviary-cage',
    rating: 5,
    title: 'Sturdy stainless latch and smooth pull-out tray',
    body: 'Sample review: Very solid craftsmanship and easy daily cleaning tray for living room placement.',
    date: PAST_ISO,
    verifiedPurchase: false,
    status: 'approved',
    isDemo: true,
  },
  {
    id: 'rev-3',
    authorName: 'Guest Sample',
    productId: 'rainbow-foraging-toy',
    rating: 4,
    title: 'Waiting for moderation example',
    body: 'Sample pending review showing staff moderation workflow before public listing.',
    date: TODAY_ISO,
    verifiedPurchase: false,
    status: 'pending',
    isDemo: true,
  },
];

export const DEMO_PHOTO_SUBMISSIONS: CustomerPhotoShare[] = [
  {
    id: 'pho-1',
    authorName: 'Noura (Demo)',
    animalCategory: 'bird',
    caption: 'Morning perch time on natural Java wood in Al Hofuf.',
    imageUrl: ASSETS.africanGrey,
    date: PAST_ISO,
    status: 'approved',
    isDemo: true,
  },
  {
    id: 'pho-2',
    authorName: 'Faisal (Demo)',
    animalCategory: 'fish',
    caption: 'Planted 60L aquarium with Neon Tetras schooling peacefully.',
    imageUrl: ASSETS.fishNeonTetra,
    date: PAST_ISO,
    status: 'approved',
    isDemo: true,
  },
  {
    id: 'pho-3',
    authorName: 'Tariq (Demo)',
    animalCategory: 'tortoise',
    caption: 'Hermann’s Tortoise basking spot check (awaiting moderator approval).',
    imageUrl: ASSETS.tortoiseHermanns,
    date: TODAY_ISO,
    status: 'pending',
    isDemo: true,
  },
];

export const DEMO_ORDERS: CustomerOrderRecord[] = [
  {
    id: 'ord-demo-1',
    orderNumber: 'DEMO-4012',
    customerId: 'cust-demo-1',
    customerName: 'Noura Al-Dosari',
    phone: '+966 50 000 1122',
    city: 'Al Hofuf, Al Ahsa',
    date: PAST_ISO,
    items: [
      {
        productId: 'tropican-organic-pellets',
        name: 'Tropican Organic Avian Pellets (1.8 kg)',
        quantity: 2,
        unitPriceSar: 145,
      },
      {
        productId: 'natural-java-wood-perch',
        name: 'Natural Java Wood Standing Perch',
        quantity: 1,
        unitPriceSar: 210,
      },
    ],
    totalSar: 500,
    fulfillment: 'pickup',
    status: 'Ready for Pickup',
    isDemo: true,
  },
  {
    id: 'ord-demo-2',
    orderNumber: 'DEMO-3988',
    customerId: 'cust-demo-2',
    customerName: 'Faisal Al-Qahtani',
    phone: '+966 55 000 3344',
    city: 'Al Mubarraz, Al Ahsa',
    date: PAST_ISO,
    items: [
      {
        productId: 'brass-dome-aviary-cage',
        name: 'Burmese Teak & Brushed Brass Aviary',
        quantity: 1,
        unitPriceSar: 1850,
      },
    ],
    totalSar: 1850,
    fulfillment: 'courier',
    status: 'Completed',
    isDemo: true,
  },
];

// Clearly marked sample inventory numbers (not live ERP warehouse sync)
export const DEMO_INVENTORY: InventoryItemState[] = PRODUCTS_CATALOG.map((p, idx) => ({
  productId: p.id,
  sku: `BL-SUP-${String(idx + 101).padStart(3, '0')}`,
  demoStockCount: idx === 2 || idx === 6 ? 2 : idx === 8 ? 0 : 12 - (idx % 5),
  status:
    idx === 8
      ? 'Out of Stock'
      : idx === 2 || idx === 6
      ? 'Low Stock'
      : 'In Stock',
}));

export const DEMO_COUPONS: AdminCoupon[] = [
  {
    id: 'cpn-1',
    code: 'ALAHSA2025',
    discountType: 'percentage',
    discountValue: 10,
    startDate: '2025-01-01',
    expiryDate: '2026-12-31',
    active: true,
  },
  {
    id: 'cpn-2',
    code: 'SANCTUARY50',
    discountType: 'fixed',
    discountValue: 50,
    startDate: '2025-02-01',
    expiryDate: '2026-06-30',
    active: false,
  },
];

export const DEMO_INQUIRIES: CustomerInquiry[] = [
  {
    id: 'inq-1',
    category: 'Tortoises',
    customerName: 'Tariq Al-Subaie (Demo)',
    phone: '+966 54 000 5566',
    date: TODAY_ISO,
    message: 'Checking current Al Hofuf boutique stock for linear 10.0 UVB tortoise lamps.',
    status: 'Open',
    isDemo: true,
  },
  {
    id: 'inq-2',
    category: 'Small Fish',
    customerName: 'Maha S. (Demo)',
    phone: '+966 50 000 7788',
    date: PAST_ISO,
    message: 'Looking for 6 peaceful Neon Tetras once our 60L tank completes cycling.',
    status: 'Resolved',
    isDemo: true,
  },
];

export const DEMO_NOTIFICATIONS: CareNotification[] = [
  {
    id: 'not-1',
    title: {
      en: 'Store Visit Request Reminder (Demo)',
      ar: 'تذكير بموعد زيارة المتجر (تجريبي)',
    },
    body: {
      en: 'Your demo store visit BLV-1042 for Browse Birds is scheduled at 04:30 PM at King Abdullah Road, Al Hofuf.',
      ar: 'موعد زيارتك التجريبي رقم BLV-1042 لاستكشاف الطيور مجدول الساعة 4:30 عصراً في طريق الملك عبدالله، الهفوف.',
    },
    date: TODAY_ISO,
    read: false,
    audience: 'customer',
  },
  {
    id: 'not-2',
    title: {
      en: '1 Pending Review & 1 Pending Photo in Moderation Queue',
      ar: 'تقييم واحد وصورة واحدة بانتظار المراجعة',
    },
    body: {
      en: 'Review community submissions in Reviews & Q&A before publishing publicly.',
      ar: 'راجع مشاركات المجتمع في قسم التقييمات والأسئلة قبل النشر العام.',
    },
    date: TODAY_ISO,
    read: false,
    audience: 'admin',
  },
];

export const ADMIN_ROLE_PERMISSIONS: Record<
  StaffRole,
  {
    descriptionEn: string;
    descriptionAr: string;
    allowedTabs: (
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
      | 'settings'
    )[];
  }
> = {
  'Owner / Admin': {
    descriptionEn: 'Full dashboard access across staff roles, products, inventory, orders, appointments, customers, reports, and settings.',
    descriptionAr: 'صلاحية كاملة على جميع أقسام الإدارة والموظفين والمنتجات والمخزون والمواعيد والتقارير.',
    allowedTabs: [
      'overview',
      'appointments',
      'customers',
      'pets',
      'orders',
      'products',
      'inventory',
      'moderation',
      'care-content',
      'notifications',
      'reports',
      'settings',
    ],
  },
  'Store Manager': {
    descriptionEn: 'Manage store appointments, customers, orders, inventory, reviews & inquiries, and view store reports.',
    descriptionAr: 'إدارة مواعيد المتجر، العملاء، الطلبات، المخزون، المراجعات، وعرض التقارير الأساسية.',
    allowedTabs: [
      'overview',
      'appointments',
      'customers',
      'pets',
      'orders',
      'inventory',
      'moderation',
      'notifications',
      'reports',
    ],
  },
  'Store Staff': {
    descriptionEn: 'View and update daily appointments, assist visiting customers, check order status, and add internal visit notes.',
    descriptionAr: 'عرض وتحديث مواعيد الزيارة اليومية، مساعدة الزوار، متابعة الطلبات، وإضافة ملاحظات داخلية.',
    allowedTabs: ['overview', 'appointments', 'customers', 'orders', 'notifications'],
  },
  'Content Moderator': {
    descriptionEn: 'Moderate customer reviews, community Q&A, customer photos, and maintain published care guides.',
    descriptionAr: 'مراجعة واعتماد التقييمات والأسئلة والصور وإدارة أدلة الرعاية.',
    allowedTabs: ['overview', 'moderation', 'care-content', 'notifications'],
  },
};
