export type Language = 'en' | 'ar';

export type AnimalKind = 'bird' | 'fish' | 'tortoise';

export type PageRoute =
  | 'home'
  | 'shop-all'
  | 'birds-collection'
  | 'bird-details'
  | 'small-fish-collection'
  | 'fish-details'
  | 'tortoise-collection'
  | 'tortoise-details'
  | 'food-nutrition'
  | 'accessories'
  | 'pet-care'
  | 'product-details'
  | 'about-us'
  | 'contact-us'
  | 'wishlist'
  | 'cart';

export type BirdSpeciesFilter =
  | 'all'
  | 'macaws'
  | 'african-greys'
  | 'conures'
  | 'cockatiels'
  | 'hand-raised';

export type ProductCategory = 'cages' | 'food' | 'toys' | 'perches' | 'health';

export interface BilingualText {
  en: string;
  ar: string;
}

export interface BirdItem {
  id: string;
  slug: string;
  name: BilingualText;
  scientificName: string;
  familyLabel: BilingualText;
  categories: Exclude<BirdSpeciesFilter, 'all'>[];
  age: BilingualText;
  price: number;
  dnaStatus: BilingualText;
  bandId: string;
  badge?: BilingualText;
  shortDesc: BilingualText;
  fullDesc: BilingualText;
  traits: {
    temperament: BilingualText;
    diet: BilingualText;
    lifespan: BilingualText;
    vocalization: BilingualText;
  };
  tags: BilingualText[];
  image: string;
  imageFocus?: string;
  gallery: {
    image: string;
    caption: BilingualText;
  }[];
  habitatReq: BilingualText;
  dietBreakdown: {
    pelletsPct: number;
    summary: BilingualText;
    caution: BilingualText;
  };
  enrichmentReq: BilingualText;
}

export interface FishItem {
  id: string;
  slug: string;
  name: BilingualText;
  scientificName: string;
  commonName: BilingualText;
  category: 'livebearer' | 'tetra' | 'labyrinth';
  adultSize: BilingualText;
  temperament: BilingualText;
  careLevel: BilingualText;
  waterTemp: BilingualText;
  phRange: string;
  minTankSize: BilingualText;
  schooling: BilingualText;
  diet: BilingualText;
  compatibilityNotes: BilingualText;
  shortDesc: BilingualText;
  fullDesc: BilingualText;
  image: string;
  gallery: {
    image: string;
    caption: BilingualText;
  }[];
}

export interface TortoiseItem {
  id: string;
  slug: string;
  name: BilingualText;
  scientificName: string;
  adultSize: BilingualText;
  lifespan: BilingualText;
  temperament: BilingualText;
  diet: BilingualText;
  temperature: BilingualText;
  uvbRequirement: BilingualText;
  humidity: BilingualText;
  habitatReq: BilingualText;
  legalNotice: BilingualText;
  shortDesc: BilingualText;
  fullDesc: BilingualText;
  image: string;
  gallery: {
    image: string;
    caption: BilingualText;
  }[];
}

export interface ProductItem {
  id: string;
  slug: string;
  name: BilingualText;
  animalType: AnimalKind;
  category: ProductCategory;
  categoryLabel: BilingualText;
  price: number;
  originalPrice?: number;
  badge?: 'best-seller' | 'new';
  badgeLabel?: BilingualText;
  shortDesc: BilingualText;
  fullDesc: BilingualText;
  inStock: boolean;
  sameDayDelivery: boolean;
  rating: number;
  reviewCount: number;
  image: string;
  imageBgClass?: string;
  variants?: {
    finishes: BilingualText[];
    sizes: {
      label: BilingualText;
      dimensions: string;
    }[];
  };
  specs: {
    label: BilingualText;
    value: BilingualText;
  }[];
}

export interface CartItem {
  productId: string;
  quantity: number;
  selectedFinish?: string;
  selectedSize?: string;
}

export interface WishlistEntry {
  kind: AnimalKind | 'product';
  id: string;
}

export type FulfillmentMethod = 'pickup' | 'courier';

export interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  phone: string;
  city: string;
  fulfillment: FulfillmentMethod;
  paymentMethod: string;
  totalSar: number;
  itemCount: number;
  notes?: string;
  createdAt: string;
}
