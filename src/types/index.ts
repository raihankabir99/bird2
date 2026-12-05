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
  | 'cart'
  | 'visit-booking'
  | 'vet-clinics'
  | 'customer-care'
  | 'admin-dashboard'
  | 'not-found';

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

/* --- Customer Care, Store Visit Booking, Vet Finder & Admin Types --- */

export type VisitPurpose =
  | 'browse-birds'
  | 'browse-fish'
  | 'browse-tortoises'
  | 'explore-supplies'
  | 'discuss-purchase'
  | 'speak-staff'
  | 'general-visit';

export type AppointmentStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Arrived'
  | 'Completed'
  | 'Cancelled';

export interface StoreAppointment {
  id: string;
  reference: string;
  purpose: VisitPurpose;
  date: string; // YYYY-MM-DD
  timeSlot: string;
  customerName: string;
  phone: string;
  email?: string;
  visitors: number;
  notes?: string;
  status: AppointmentStatus;
  staffNotes?: string;
  isDemo: boolean;
  createdAt: string;
}

export type VetSpecialty = 'avian' | 'aquatic' | 'exotic-tortoise' | 'general';

export interface VetClinicItem {
  id: string;
  name: BilingualText;
  area: BilingualText;
  address: BilingualText;
  specialty: VetSpecialty;
  specialtyLabel: BilingualText;
  phone: string | null; // null unless verified
  hours: string | null; // null unless verified
  verified: boolean;
  lat: number;
  lng: number;
  notes: BilingualText;
  mapQuery: string;
}

export interface CustomerProfile {
  id: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  joinedDate: string;
  isDemo: boolean;
}

export type PetGender = 'male' | 'female' | 'unknown';

export interface PetProfile {
  id: string;
  customerId: string;
  name: string;
  category: AnimalKind;
  species: string;
  breedOrType: string;
  ageOrDob: string;
  gender?: PetGender;
  photo: string;
  careNotes: string;
}

export type JournalCategory =
  | 'Daily Care'
  | 'Feeding'
  | 'Health Observation'
  | 'Behaviour'
  | 'Cleaning & Maintenance'
  | 'Weight Update'
  | 'General Notes';

export interface CareJournalEntry {
  id: string;
  petId: string;
  date: string;
  category: JournalCategory;
  notes: string;
  photo?: string;
  createdAt: string;
}

export type ReminderType =
  | 'Feeding Reminder'
  | 'Aquarium Cleaning Reminder'
  | 'Water Change Reminder'
  | 'Medicine Reminder'
  | 'Vet Visit Reminder'
  | 'Custom Reminder';

export type RepeatFrequency = 'Once' | 'Daily' | 'Weekly' | 'Monthly';

export interface CareReminder {
  id: string;
  title: string;
  type: ReminderType;
  petId: string;
  date: string;
  time: string;
  repeat: RepeatFrequency;
  completed: boolean;
}

export type HealthRecordType =
  | 'Health Observation'
  | 'Weight Record'
  | 'Medication Notes'
  | 'Vaccination Record'
  | 'Vet Visit Notes';

export interface HealthRecord {
  id: string;
  petId: string;
  type: HealthRecordType;
  date: string;
  title: string;
  details: string;
  attachmentName?: string;
  attachmentPreview?: string;
}

export type CareGuideCategory =
  | 'Bird Care'
  | 'Aquarium Fish Care'
  | 'Tortoise Care'
  | 'Nutrition'
  | 'Habitat & Accessories';

export interface CareGuideArticle {
  id: string;
  category: CareGuideCategory;
  categoryAr: string;
  animalType: AnimalKind;
  title: BilingualText;
  summary: BilingualText;
  points: BilingualText[];
  image: string;
  targetRoute: PageRoute;
  cta: BilingualText;
}

export type ModerationStatus = 'pending' | 'approved' | 'rejected' | 'hidden';

export interface CustomerQuestion {
  id: string;
  authorName: string;
  category: AnimalKind | 'general';
  productId?: string;
  question: string;
  answer?: string;
  date: string;
  status: ModerationStatus;
  isDemo: boolean;
}

export interface CustomerReview {
  id: string;
  authorName: string;
  productId: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  verifiedPurchase: boolean;
  status: ModerationStatus;
  isDemo: boolean;
}

export interface CustomerPhotoShare {
  id: string;
  authorName: string;
  animalCategory: AnimalKind;
  caption: string;
  imageUrl: string;
  date: string;
  status: ModerationStatus;
  isDemo: boolean;
}

export type OrderStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Processing'
  | 'Ready for Pickup'
  | 'Completed'
  | 'Cancelled';

export interface CustomerOrderRecord {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  phone: string;
  city: string;
  date: string;
  items: { productId: string; name: string; quantity: number; unitPriceSar: number }[];
  totalSar: number;
  fulfillment: FulfillmentMethod;
  status: OrderStatus;
  isDemo: boolean;
}

export type InventoryStatus = 'In Stock' | 'Low Stock' | 'Out of Stock';

export interface InventoryItemState {
  productId: string;
  sku: string;
  demoStockCount: number;
  status: InventoryStatus;
}

export interface AdminCoupon {
  id: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  startDate: string;
  expiryDate: string;
  active: boolean;
}

export interface CustomerInquiry {
  id: string;
  category: string;
  customerName: string;
  phone: string;
  date: string;
  message: string;
  status: 'Open' | 'Resolved';
  isDemo: boolean;
}

export interface CareNotification {
  id: string;
  title: BilingualText;
  body: BilingualText;
  date: string;
  read: boolean;
  audience: 'customer' | 'admin';
}

export type StaffRole =
  | 'Owner / Admin'
  | 'Store Manager'
  | 'Store Staff'
  | 'Content Moderator';

