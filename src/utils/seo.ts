import {
  ASSETS,
  BIRDS_CATALOG,
  FISH_CATALOG,
  PRODUCTS_CATALOG,
  TORTOISE_CATALOG,
} from '../data/catalog';
import { BRAND } from '../data/brand';
import {
  BirdItem,
  FishItem,
  Language,
  PageRoute,
  ProductItem,
  TortoiseItem,
} from '../types';

export interface ParsedLocationState {
  route: PageRoute;
  birdId?: string;
  fishId?: string;
  tortoiseId?: string;
  productId?: string;
}

export function getPathForRoute(
  route: PageRoute,
  ids?: {
    birdId?: string;
    fishId?: string;
    tortoiseId?: string;
    productId?: string;
  }
): string {
  switch (route) {
    case 'home':
      return '/';
    case 'birds-collection':
      return '/birds';
    case 'bird-details': {
      const bird = BIRDS_CATALOG.find((b) => b.id === ids?.birdId) ?? BIRDS_CATALOG[0];
      return `/birds/${bird.slug}`;
    }
    case 'small-fish-collection':
      return '/fish';
    case 'fish-details': {
      const fish = FISH_CATALOG.find((f) => f.id === ids?.fishId) ?? FISH_CATALOG[0];
      return `/fish/${fish.slug}`;
    }
    case 'tortoise-collection':
      return '/tortoises';
    case 'tortoise-details': {
      const tortoise =
        TORTOISE_CATALOG.find((t) => t.id === ids?.tortoiseId) ?? TORTOISE_CATALOG[0];
      return `/tortoises/${tortoise.slug}`;
    }
    case 'food-nutrition':
      return '/food-nutrition';
    case 'accessories':
      return '/accessories';
    case 'pet-care':
      return '/pet-care';
    case 'shop-all':
      return '/shop';
    case 'product-details': {
      const product =
        PRODUCTS_CATALOG.find((p) => p.id === ids?.productId) ?? PRODUCTS_CATALOG[0];
      return `/products/${product.slug}`;
    }
    case 'about-us':
      return '/about';
    case 'contact-us':
      return '/contact';
    case 'wishlist':
      return '/wishlist';
    case 'cart':
      return '/cart';
    case 'visit-booking':
      return '/visit-booking';
    case 'vet-clinics':
      return '/vet-clinics';
    case 'customer-care':
      return '/customer-care';
    case 'admin-dashboard':
      return '/admin';
    case 'not-found':
      return '/404';
    default:
      return '/';
  }
}

export function parseLocationPathname(pathname: string): ParsedLocationState {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const parts = clean.split('/').filter(Boolean);

  if (parts.length === 0) return { route: 'home' };

  const [section, slug] = parts;

  if (section === 'birds') {
    if (slug) {
      const match = BIRDS_CATALOG.find((b) => b.slug === slug || b.id === slug);
      if (match) return { route: 'bird-details', birdId: match.id };
    }
    return { route: 'birds-collection' };
  }

  if (section === 'fish') {
    if (slug) {
      const match = FISH_CATALOG.find((f) => f.slug === slug || f.id === slug);
      if (match) return { route: 'fish-details', fishId: match.id };
    }
    return { route: 'small-fish-collection' };
  }

  if (section === 'tortoises') {
    if (slug) {
      const match = TORTOISE_CATALOG.find((t) => t.slug === slug || t.id === slug);
      if (match) return { route: 'tortoise-details', tortoiseId: match.id };
    }
    return { route: 'tortoise-collection' };
  }

  if (section === 'products' && slug) {
    const match = PRODUCTS_CATALOG.find((p) => p.slug === slug || p.id === slug);
    if (match) return { route: 'product-details', productId: match.id };
    return { route: 'shop-all' };
  }

  switch (section) {
    case 'food-nutrition':
      return { route: 'food-nutrition' };
    case 'accessories':
      return { route: 'accessories' };
    case 'pet-care':
      return { route: 'pet-care' };
    case 'shop':
    case 'shop-all':
      return { route: 'shop-all' };
    case 'about':
    case 'about-us':
      return { route: 'about-us' };
    case 'contact':
    case 'contact-us':
      return { route: 'contact-us' };
    case 'wishlist':
      return { route: 'wishlist' };
    case 'cart':
      return { route: 'cart' };
    case 'visit-booking':
      return { route: 'visit-booking' };
    case 'vet-clinics':
      return { route: 'vet-clinics' };
    case 'customer-care':
      return { route: 'customer-care' };
    case 'admin':
    case 'admin-dashboard':
      return { route: 'admin-dashboard' };
    default:
      return { route: 'not-found' };
  }
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(payload: Record<string, unknown>): void {
  const id = 'bird-lovers-jsonld';
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload).replace(/</g, '\\u003c');
}

interface SeoSyncInput {
  route: PageRoute;
  lang: Language;
  bird: BirdItem;
  fish: FishItem;
  tortoise: TortoiseItem;
  product: ProductItem;
}

export function syncPageSeo({
  route,
  lang,
  bird,
  fish,
  tortoise,
  product,
}: SeoSyncInput): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const origin = window.location.origin;
  const path = getPathForRoute(route, {
    birdId: bird.id,
    fishId: fish.id,
    tortoiseId: tortoise.id,
    productId: product.id,
  });
  const canonicalUrl = `${origin}${path}`;

  let title = '';
  let description = '';
  let ogImage: string = '/assets/brand/og-card.jpg';
  let ogType = 'website';
  let robots = 'index, follow';

  const breadcrumbItems: { name: string; item: string }[] = [
    { name: lang === 'ar' ? 'الرئيسية' : 'Home', item: `${origin}/` },
  ];

  const graphNodes: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': `${origin}/#organization`,
      name: 'CozyNest',
      alternateName: 'كوزي نيست',
      url: origin,
      logo: `${origin}${BRAND.logoLarge}`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'King Abdullah Road',
        addressLocality: 'Al Hofuf',
        addressRegion: 'Al Ahsa',
        postalCode: '36362',
        addressCountry: 'SA',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${origin}/#website`,
      url: origin,
      name: lang === 'ar' ? 'كوزي نيست | CozyNest' : 'CozyNest',
      inLanguage: lang === 'ar' ? 'ar-SA' : 'en-SA',
      publisher: { '@id': `${origin}/#organization` },
    },
  ];

  switch (route) {
    case 'home':
      title =
        lang === 'ar'
          ? 'كوزي نيست | متجر الطيور وأسماك الزينة والسلاحف بالهفوف'
          : 'CozyNest | Birds, Small Aquarium Fish & Tortoises — Al Hofuf';
      description =
        lang === 'ar'
          ? 'متجر كوزي نيست المتخصص في الهفوف للطيور الاستوائية، أسماك الزينة الصغيرة، والسلاحف البرية مع التغذية المتوازنة والموائل وإرشادات الرعاية.'
          : 'Al Hofuf specialist boutique CozyNest for hand-raised birds, small freshwater aquarium fish, terrestrial tortoises, nutrition, and habitat equipment.';
      ogImage = '/assets/brand/og-card.jpg';
      break;

    case 'birds-collection':
      title =
        lang === 'ar'
          ? 'تشكيلة الطيور والببغاوات الاستوائية | كوزي نيست الهفوف'
          : 'Exotic Birds & Hand-Raised Parrots | CozyNest Al Hofuf';
      description =
        lang === 'ar'
          ? 'استكشف الببغاوات المرباة يدوياً في كوزي نيست بالهفوف: المكاو، الكاسكو الأفريقي، الكونور والكوكتيل مع إرشادات التغذية والموئل.'
          : 'Browse hand-raised macaws, African Greys, conures, and cockatiels at CozyNest Al Hofuf with closed identification bands and species care guides.';
      ogImage = ASSETS.africanGrey;
      breadcrumbItems.push({
        name: lang === 'ar' ? 'الطيور' : 'Birds',
        item: `${origin}/birds`,
      });
      break;

    case 'bird-details':
      title =
        lang === 'ar'
          ? `${bird.name.ar} (${bird.scientificName}) | كوزي نيست`
          : `${bird.name.en} (${bird.scientificName}) | CozyNest`;
      description = bird.shortDesc[lang];
      ogImage = bird.image;
      ogType = 'product';
      breadcrumbItems.push(
        { name: lang === 'ar' ? 'الطيور' : 'Birds', item: `${origin}/birds` },
        { name: bird.name[lang], item: canonicalUrl }
      );
      graphNodes.push({
        '@type': 'Product',
        name: bird.name[lang],
        description: bird.fullDesc[lang],
        image: `${origin}${bird.image}`,
        sku: bird.bandId,
        category: 'Birds',
        offers: {
          '@type': 'Offer',
          priceCurrency: 'SAR',
          price: bird.price,
          availability: 'https://schema.org/InStoreOnly',
          url: canonicalUrl,
        },
      });
      break;

    case 'small-fish-collection':
      title =
        lang === 'ar'
          ? 'أسماك الزينة الصغيرة وأحواض النانو | كوزي نيست'
          : 'Small Freshwater Aquarium Fish & Care Guides | CozyNest';
      description =
        lang === 'ar'
          ? 'دليل أسماك الزينة الصغيرة: الجوبي، النيون تترا، البلاتي، المولي، الهارلكوين راسبورا والبيتا مع معايير المياه والتوافق.'
          : 'Explore small aquarium fish including Fancy Guppy, Neon Tetra, Sunburst Platy, Black Molly, Harlequin Rasbora, and Crown Tail Betta.';
      ogImage = ASSETS.fishNeonTetra;
      breadcrumbItems.push({
        name: lang === 'ar' ? 'أسماك الزينة' : 'Small Aquarium Fish',
        item: `${origin}/fish`,
      });
      break;

    case 'fish-details':
      title =
        lang === 'ar'
          ? `${fish.name.ar} — متطلبات المياه والتوافق | كوزي نيست`
          : `${fish.name.en} (${fish.scientificName}) Care & Tank Specs | CozyNest`;
      description = fish.shortDesc[lang];
      ogImage = fish.image;
      ogType = 'article';
      breadcrumbItems.push(
        { name: lang === 'ar' ? 'أسماك الزينة' : 'Small Fish', item: `${origin}/fish` },
        { name: fish.name[lang], item: canonicalUrl }
      );
      graphNodes.push({
        '@type': 'Article',
        headline: `${fish.name[lang]} (${fish.scientificName})`,
        description: fish.fullDesc[lang],
        image: `${origin}${fish.image}`,
        inLanguage: lang === 'ar' ? 'ar' : 'en',
        author: { '@id': `${origin}/#organization` },
      });
      break;

    case 'tortoise-collection':
      title =
        lang === 'ar'
          ? 'السلاحف البرية — هيرمان وسولكاتا | كوزي نيست'
          : 'Terrestrial Tortoises & UVB Care Guides | CozyNest';
      description =
        lang === 'ar'
          ? 'تعرف على رعاية سلاحف هيرمان المتوسطية وسلاحف السولكاتا الإفريقية: إضاءة UVB، الحرارة، الموئل والغذاء العشبي.'
          : 'Specialist care guides for Hermann’s and African Sulcata tortoises covering UVB lighting, thermal gradients, enclosures, and fiber diets.';
      ogImage = ASSETS.tortoiseHermanns;
      breadcrumbItems.push({
        name: lang === 'ar' ? 'السلاحف البرية' : 'Tortoises',
        item: `${origin}/tortoises`,
      });
      break;

    case 'tortoise-details':
      title =
        lang === 'ar'
          ? `${tortoise.name.ar} — دليل UVB والموئل | كوزي نيست`
          : `${tortoise.name.en} (${tortoise.scientificName}) Care | CozyNest`;
      description = tortoise.shortDesc[lang];
      ogImage = tortoise.image;
      ogType = 'article';
      breadcrumbItems.push(
        { name: lang === 'ar' ? 'السلاحف البرية' : 'Tortoises', item: `${origin}/tortoises` },
        { name: tortoise.name[lang], item: canonicalUrl }
      );
      graphNodes.push({
        '@type': 'Article',
        headline: `${tortoise.name[lang]} (${tortoise.scientificName})`,
        description: tortoise.fullDesc[lang],
        image: `${origin}${tortoise.image}`,
        inLanguage: lang === 'ar' ? 'ar' : 'en',
        author: { '@id': `${origin}/#organization` },
      });
      break;

    case 'food-nutrition':
      title =
        lang === 'ar'
          ? 'التغذية والمكملات للطيور والأسماك والسلاحف | كوزي نيست'
          : 'Species-Specific Food & Nutrition | CozyNest Al Hofuf';
      description =
        lang === 'ar'
          ? 'تغذية عضوية للطيور، وإرشادات تغذية أسماك الزينة الصغيرة والسلاحف البرية عالية الألياف والكالسيوم في الهفوف.'
          : 'Shop organic bird pellets and treats or review species nutrition guidance for small freshwater aquarium fish and terrestrial tortoises.';
      ogImage = ASSETS.organicPellets;
      breadcrumbItems.push({
        name: lang === 'ar' ? 'التغذية' : 'Food & Nutrition',
        item: canonicalUrl,
      });
      break;

    case 'accessories':
      title =
        lang === 'ar'
          ? 'الموائل والمستلزمات للطيور والأحواض والسلاحف | كوزي نيست'
          : 'Habitats, Cages, Aquarium & Tortoise Accessories | CozyNest';
      description =
        lang === 'ar'
          ? 'أقفاص الطيور ومجاثم خشب الجافا إلى جانب دليل تجهيزات أحواض الأسماك وإضاءة UVB للسلاحف البرية.'
          : 'Browse avian cages and natural perches plus structured equipment guides for freshwater aquariums and terrestrial tortoise enclosures.';
      ogImage = ASSETS.aviaryCage;
      breadcrumbItems.push({
        name: lang === 'ar' ? 'المستلزمات' : 'Accessories',
        item: canonicalUrl,
      });
      break;

    case 'pet-care':
      title =
        lang === 'ar'
          ? 'مركز رعاية الطيور وأسماك الزينة والسلاحف | كوزي نيست'
          : 'Pet Care Guides — Birds, Fish & Tortoises | CozyNest';
      description =
        lang === 'ar'
          ? 'أدلة عملية لفطام الطيور، تأسيس الدورة البيولوجية لأحواض الأسماك، وإعداد إضاءة UVB للسلاحف البرية.'
          : 'Practical care guides covering parrot nutrition, aquarium nitrogen cycling, Betta solo setups, and tortoise UVB thermal requirements.';
      ogImage = ASSETS.boutiqueInterior;
      ogType = 'article';
      breadcrumbItems.push({
        name: lang === 'ar' ? 'رعاية الحيوان' : 'Pet Care',
        item: canonicalUrl,
      });
      graphNodes.push({
        '@type': 'Article',
        headline:
          lang === 'ar'
            ? 'دليل رعاية الطيور وأسماك الزينة والسلاحف'
            : 'Practical Care Guides for Birds, Fish & Tortoises',
        description,
        image: `${origin}${ASSETS.boutiqueInterior}`,
        inLanguage: lang === 'ar' ? 'ar' : 'en',
        author: { '@id': `${origin}/#organization` },
      });
      break;

    case 'shop-all':
      title =
        lang === 'ar'
          ? 'تسوق جميع المستلزمات والتغذية | كوزي نيست الهفوف'
          : 'Shop All Supplies, Habitats & Nutrition | CozyNest';
      description =
        lang === 'ar'
          ? 'تصفح الأقفاص والموائل، الحبيبات العضوية، المجاثم الطبيعية وألعاب الإثراء المتوفرة للطلب في الأحساء.'
          : 'Filter and shop stocked habitats, organic diets, natural perches, and enrichment accessories for local pickup or courier in Al Ahsa.';
      ogImage = ASSETS.aviaryCage;
      breadcrumbItems.push({
        name: lang === 'ar' ? 'المتجر' : 'Shop All',
        item: canonicalUrl,
      });
      break;

    case 'product-details':
      title = `${product.name[lang]} | ${lang === 'ar' ? 'كوزي نيست' : 'CozyNest'}`;
      description = product.shortDesc[lang];
      ogImage = product.image;
      ogType = 'product';
      breadcrumbItems.push(
        { name: lang === 'ar' ? 'المتجر' : 'Shop All', item: `${origin}/shop` },
        { name: product.name[lang], item: canonicalUrl }
      );
      graphNodes.push({
        '@type': 'Product',
        name: product.name[lang],
        description: product.fullDesc[lang],
        image: `${origin}${product.image}`,
        category: product.categoryLabel[lang],
        offers: {
          '@type': 'Offer',
          priceCurrency: 'SAR',
          price: product.price,
          availability: product.inStock
            ? 'https://schema.org/InStock'
            : 'https://schema.org/OutOfStock',
          url: canonicalUrl,
        },
      });
      break;

    case 'about-us':
      title =
        lang === 'ar'
          ? 'من نحن — متجر كوزي نيست بالهفوف والأحساء'
          : 'About CozyNest | Specialist Store in Al Hofuf, Al Ahsa';
      description =
        lang === 'ar'
          ? 'تعرف على رسالة كوزي نيست في الهفوف لخدمة مقتني الطيور الأليفة، أسماك الزينة الصغيرة، والسلاحف البرية بمعايير رعاية واضحة.'
          : 'Learn about CozyNest in Al Hofuf, Al Ahsa—dedicated to ethical care for exotic birds, small freshwater fish, and terrestrial tortoises.';
      ogImage = ASSETS.boutiqueInterior;
      breadcrumbItems.push({
        name: lang === 'ar' ? 'من نحن' : 'About Us',
        item: canonicalUrl,
      });
      break;

    case 'contact-us':
      title =
        lang === 'ar'
          ? 'تواصل معنا وساعات العمل بالهفوف | كوزي نيست'
          : 'Contact & Visit Us in Al Hofuf | CozyNest';
      description =
        lang === 'ar'
          ? 'موقع كوزي نيست في طريق الملك عبدالله بالهفوف، ساعات العمل، ونموذج الاستفسار المباشر عن الطيور، الأسماك، السلاحف والمستلزمات.'
          : 'Visit CozyNest on King Abdullah Road in Al Hofuf, view opening hours, or send an inquiry for birds, aquarium fish, tortoises, and gear.';
      ogImage = ASSETS.boutiqueMap;
      breadcrumbItems.push({
        name: lang === 'ar' ? 'تواصل معنا' : 'Contact',
        item: canonicalUrl,
      });
      break;

    case 'wishlist':
      title = lang === 'ar' ? 'المفضلة المحفوظة | كوزي نيست' : 'Saved Wishlist | CozyNest';
      description =
        lang === 'ar'
          ? 'قائمة المفضلة الخاصة بك للطيور، أسماك الزينة، السلاحف، والمستلزمات.'
          : 'Review your saved birds, aquarium fish, tortoises, and supplies.';
      robots = 'noindex, nofollow';
      break;

    case 'cart':
      title = lang === 'ar' ? 'سلة التسوق | كوزي نيست' : 'Shopping Bag | CozyNest';
      description =
        lang === 'ar'
          ? 'مراجعة سلة المشتريات واختيار التوصيل بالأحساء أو الاستلام من فرع الهفوف.'
          : 'Review your stocked supplies and choose Al Hofuf pickup or Al Ahsa local courier.';
      robots = 'noindex, nofollow';
      break;

    case 'visit-booking':
      title =
        lang === 'ar'
          ? 'حجز موعد زيارة المتجر | كوزي نيست الهفوف'
          : 'Book a Store Visit Appointment | CozyNest Al Hofuf';
      description =
        lang === 'ar'
          ? 'احجز موعداً لزيارة متجر كوزي نيست في الهفوف لاستكشاف الطيور وأسماك الزينة والسلاحف والتحدث مع فريقنا.'
          : 'Reserve a convenient time to visit the CozyNest store in Al Hofuf to browse birds, small fish, tortoises, and speak with store staff.';
      ogImage = ASSETS.boutiqueInterior;
      breadcrumbItems.push({
        name: lang === 'ar' ? 'حجز زيارة المتجر' : 'Book Store Visit',
        item: canonicalUrl,
      });
      break;

    case 'vet-clinics':
      title =
        lang === 'ar'
          ? 'العيادات البيطرية القريبة | كوزي نيست'
          : 'Nearby Veterinary Clinics Finder | CozyNest';
      description =
        lang === 'ar'
          ? 'دليل البحث عن العيادات البيطرية القريبة للطيور وأسماك الزينة والسلاحف البرية عبر خرائط جوجل.'
          : 'Discover nearby veterinary clinics by area and animal specialty using search tools and Google Maps directions.';
      ogImage = ASSETS.boutiqueMap;
      breadcrumbItems.push({
        name: lang === 'ar' ? 'العيادات البيطرية القريبة' : 'Nearby Vet Clinics',
        item: canonicalUrl,
      });
      break;

    case 'customer-care':
      title =
        lang === 'ar'
          ? 'بوابة العميل ورعاية الحيوان | كوزي نيست'
          : 'Customer Account & Care Journal (Demo) | CozyNest';
      description =
        lang === 'ar'
          ? 'إدارة ملفات حيواناتك الأليفة، يوميات الرعاية، التذكيرات، السجلات، المواعيد والطلبات.'
          : 'Manage your demo pet profiles, care journal, feeding reminders, saved care guides, appointments, and order history.';
      robots = 'noindex, nofollow';
      break;

    case 'admin-dashboard':
      title =
        lang === 'ar'
          ? 'لوحة إدارة المتجر (تجريبية) | كوزي نيست'
          : 'Store Admin Dashboard (Demo) | CozyNest';
      description =
        lang === 'ar'
          ? 'لوحة إدارة خفيفة لموظفي المتجر لمتابعة المواعيد، العملاء، المخزون والمحتوى.'
          : 'Lightweight staff dashboard for store visit appointments, customers, inventory, reviews moderation, and reports.';
      robots = 'noindex, nofollow';
      break;

    case 'not-found':
      title = lang === 'ar' ? '404 | كوزي نيست' : '404 | CozyNest';
      description =
        lang === 'ar'
          ? 'الصفحة غير موجودة.'
          : 'The page you are looking for could not be found.';
      robots = 'noindex, nofollow';
      break;
  }

  if (breadcrumbItems.length > 1) {
    graphNodes.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems.map((b, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: b.name,
        item: b.item,
      })),
    });
  }

  const absoluteOgImage = ogImage.startsWith('http') ? ogImage : `${origin}${ogImage}`;

  document.title = title;
  upsertMeta('name', 'description', description);
  upsertMeta('name', 'robots', robots);
  upsertCanonical(canonicalUrl);

  upsertMeta('property', 'og:site_name', lang === 'ar' ? 'كوزي نيست | CozyNest' : 'CozyNest');
  upsertMeta('property', 'og:type', ogType);
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:image', absoluteOgImage);
  upsertMeta('property', 'og:locale', lang === 'ar' ? 'ar_SA' : 'en_SA');

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', absoluteOgImage);

  upsertJsonLd({
    '@context': 'https://schema.org',
    '@graph': graphNodes,
  });
}
