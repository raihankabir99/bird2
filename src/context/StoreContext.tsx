import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  BIRDS_CATALOG,
  PRODUCTS_CATALOG,
  FISH_CATALOG,
  TORTOISE_CATALOG,
  formatSar,
} from '../data/catalog';
import {
  getPathForRoute,
  parseLocationPathname,
  syncPageSeo,
} from '../utils/seo';
import {
  BirdItem,
  FishItem,
  TortoiseItem,
  CartItem,
  FulfillmentMethod,
  Language,
  OrderConfirmation,
  PageRoute,
  ProductCategory,
  ProductItem,
  WishlistEntry,
} from '../types';

interface StoreContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLanguage: () => void;
  route: PageRoute;
  selectedBirdId: string;
  selectedProductId: string;
  shopCategoryFilter: ProductCategory | 'all';
  navigate: (
    nextRoute: PageRoute,
    options?: {
      birdId?: string;
      fishId?: string;
      tortoiseId?: string;
      productId?: string;
      shopCategory?: ProductCategory | 'all';
    }
  ) => void;

  // Cart
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  shippingFee: number;
  promoCode: string;
  promoApplied: boolean;
  discountAmount: number;
  vatIncludedAmount: number;
  cartTotal: number;
  fulfillment: FulfillmentMethod;
  setFulfillment: (m: FulfillmentMethod) => void;
  careNotes: string;
  setCareNotes: (notes: string) => void;
  addToCart: (
    productId: string,
    qty?: number,
    options?: { selectedFinish?: string; selectedSize?: string }
  ) => void;
  updateCartQty: (index: number, delta: number) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;
  applyPromoCode: (code: string) => boolean;
  clearPromoCode: () => void;

  // Checkout
  lastOrder: OrderConfirmation | null;
  completeOrder: (payload: {
    customerName: string;
    phone: string;
    city: string;
    paymentMethod: string;
  }) => OrderConfirmation;

  // Wishlist
  wishlist: WishlistEntry[];
  isWishlisted: (kind: WishlistEntry['kind'], id: string) => boolean;
  toggleWishlist: (kind: WishlistEntry['kind'], id: string, silent?: boolean) => void;
  removeWishlistEntry: (kind: WishlistEntry['kind'], id: string) => void;
  moveAllWishlistSuppliesToCart: () => number;

  // QuickView & Search & Toast
  quickViewProductId: string | null;
  setQuickViewProductId: (id: string | null) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;

  // Helpers
  getBirdById: (id: string) => BirdItem;
  getFishById: (id: string) => FishItem;
  getTortoiseById: (id: string) => TortoiseItem;
  getProductById: (id: string) => ProductItem;
  selectedFishId: string;
  selectedTortoiseId: string;
}

const STORAGE_KEYS = {
  lang: 'cozynest_lang_v1',
  cart: 'cozynest_cart_v1',
  wishlist: 'cozynest_wishlist_v1',
  fulfillment: 'cozynest_fulfillment_v1',
  promo: 'cozynest_promo_v1',
};

const LEGACY_STORAGE_KEYS = {
  lang: 'bird_lovers_lang_v1',
  cart: 'bird_lovers_cart_v1',
  wishlist: 'bird_lovers_wishlist_v1',
  fulfillment: 'bird_lovers_fulfillment_v1',
  promo: 'bird_lovers_promo_v1',
};

/** A new visitor always starts with an empty bag — never seed sample products. */
const EMPTY_CART: CartItem[] = [];

/** A new visitor always starts with an empty wishlist. */
const EMPTY_WISHLIST: WishlistEntry[] = [];

/** Per-line quantity ceiling; also enforced by the cart steppers. */
export const MAX_CART_QUANTITY = 20;

/** Orders at or above this subtotal ship free within Al Ahsa (pickup is always free). */
export const FREE_SHIPPING_THRESHOLD = 250;

function clampQuantity(value: unknown): number {
  const parsed = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(parsed)) return 1;
  return Math.min(MAX_CART_QUANTITY, Math.max(1, Math.trunc(parsed)));
}

/**
 * Repairs whatever is in storage: unknown products, duplicate lines and broken
 * quantities are dropped or merged instead of crashing the cart totals.
 */
function normalizeCartEntries(entries: unknown): CartItem[] {
  if (!Array.isArray(entries)) return EMPTY_CART;
  const productIds = new Set(PRODUCTS_CATALOG.map((p) => p.id));
  const normalized: CartItem[] = [];

  for (const entry of entries) {
    if (!entry || typeof entry !== 'object') continue;
    const candidate = entry as Partial<CartItem>;
    const productId = typeof candidate.productId === 'string' ? candidate.productId : '';
    if (!productId || !productIds.has(productId)) continue;

    const selectedFinish =
      typeof candidate.selectedFinish === 'string' ? candidate.selectedFinish : undefined;
    const selectedSize =
      typeof candidate.selectedSize === 'string' ? candidate.selectedSize : undefined;
    const quantity = clampQuantity(candidate.quantity);

    const existing = normalized.findIndex(
      (item) =>
        item.productId === productId &&
        item.selectedFinish === selectedFinish &&
        item.selectedSize === selectedSize
    );

    if (existing >= 0) {
      normalized[existing] = {
        ...normalized[existing],
        quantity: Math.min(MAX_CART_QUANTITY, normalized[existing].quantity + quantity),
      };
    } else {
      normalized.push({ productId, quantity, selectedFinish, selectedSize });
    }
  }

  return normalized;
}

function readJson<T>(key: string, legacyKey: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key) ?? localStorage.getItem(legacyKey);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function normalizeWishlistEntries(entries: unknown): WishlistEntry[] {
  if (!Array.isArray(entries)) return EMPTY_WISHLIST;
  const birdIds = new Set(BIRDS_CATALOG.map((b) => b.id));
  const fishIds = new Set(FISH_CATALOG.map((f) => f.id));
  const tortoiseIds = new Set(TORTOISE_CATALOG.map((t) => t.id));
  const productIds = new Set(PRODUCTS_CATALOG.map((p) => p.id));

  const seen = new Set<string>();
  const normalized: WishlistEntry[] = [];

  for (const item of entries) {
    if (!item || typeof item !== 'object') continue;
    const rawId = typeof (item as WishlistEntry).id === 'string' ? (item as WishlistEntry).id : '';
    const rawKind = (item as WishlistEntry).kind;
    if (!rawId) continue;

    let resolvedKind: WishlistEntry['kind'] | null = null;
    if (fishIds.has(rawId) && (rawKind === 'fish' || rawKind === 'bird')) {
      resolvedKind = 'fish';
    } else if (tortoiseIds.has(rawId) && (rawKind === 'tortoise' || rawKind === 'bird')) {
      resolvedKind = 'tortoise';
    } else if (birdIds.has(rawId) && rawKind === 'bird') {
      resolvedKind = 'bird';
    } else if (productIds.has(rawId) && rawKind === 'product') {
      resolvedKind = 'product';
    }

    if (!resolvedKind) continue;
    const key = `${resolvedKind}:${rawId}`;
    if (seen.has(key)) continue;
    seen.add(key);
    normalized.push({ kind: resolvedKind, id: rawId });
  }

  return normalized;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved =
        localStorage.getItem(STORAGE_KEYS.lang) ??
        localStorage.getItem(LEGACY_STORAGE_KEYS.lang);
      return saved === 'ar' ? 'ar' : 'en';
    } catch {
      return 'en';
    }
  });

  const initialLocation = useMemo(
    () =>
      typeof window !== 'undefined'
        ? parseLocationPathname(window.location.pathname)
        : { route: 'home' as PageRoute },
    []
  );

  const [route, setRoute] = useState<PageRoute>(initialLocation.route);
  const [selectedBirdId, setSelectedBirdId] = useState<string>(
    initialLocation.birdId ?? 'scarlet-macaw'
  );
  const [selectedFishId, setSelectedFishId] = useState<string>(
    initialLocation.fishId ?? 'guppy-fancy'
  );
  const [selectedTortoiseId, setSelectedTortoiseId] = useState<string>(
    initialLocation.tortoiseId ?? 'hermanns-tortoise'
  );
  const [selectedProductId, setSelectedProductId] = useState<string>(
    initialLocation.productId ?? 'brass-dome-aviary-cage'
  );
  const [shopCategoryFilter, setShopCategoryFilter] = useState<ProductCategory | 'all'>('all');

  const [cart, setCart] = useState<CartItem[]>(() =>
    normalizeCartEntries(readJson(STORAGE_KEYS.cart, LEGACY_STORAGE_KEYS.cart, EMPTY_CART))
  );
  const [wishlist, setWishlist] = useState<WishlistEntry[]>(() =>
    normalizeWishlistEntries(
      readJson(STORAGE_KEYS.wishlist, LEGACY_STORAGE_KEYS.wishlist, EMPTY_WISHLIST)
    )
  );
  const [fulfillment, setFulfillmentState] = useState<FulfillmentMethod>(() =>
    readJson(STORAGE_KEYS.fulfillment, LEGACY_STORAGE_KEYS.fulfillment, 'courier')
  );
  const [promoCode, setPromoCode] = useState<string>(() =>
    readJson(STORAGE_KEYS.promo, LEGACY_STORAGE_KEYS.promo, '')
  );
  const [careNotes, setCareNotes] = useState<string>('');
  const [lastOrder, setLastOrder] = useState<OrderConfirmation | null>(null);

  const [quickViewProductId, setQuickViewProductId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(STORAGE_KEYS.lang, lang);
    } catch {
      // ignore storage quota errors
    }
  }, [lang]);

  useEffect(() => {
    const handlePopState = () => {
      const parsed = parseLocationPathname(window.location.pathname);
      if (parsed.birdId) setSelectedBirdId(parsed.birdId);
      if (parsed.fishId) setSelectedFishId(parsed.fishId);
      if (parsed.tortoiseId) setSelectedTortoiseId(parsed.tortoiseId);
      if (parsed.productId) setSelectedProductId(parsed.productId);
      setRoute(parsed.route);
      setQuickViewProductId(null);
      setSearchOpen(false);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    syncPageSeo({
      route,
      lang,
      bird: BIRDS_CATALOG.find((b) => b.id === selectedBirdId) ?? BIRDS_CATALOG[0],
      fish: FISH_CATALOG.find((f) => f.id === selectedFishId) ?? FISH_CATALOG[0],
      tortoise:
        TORTOISE_CATALOG.find((t) => t.id === selectedTortoiseId) ?? TORTOISE_CATALOG[0],
      product:
        PRODUCTS_CATALOG.find((p) => p.id === selectedProductId) ?? PRODUCTS_CATALOG[0],
    });
  }, [
    route,
    lang,
    selectedBirdId,
    selectedFishId,
    selectedTortoiseId,
    selectedProductId,
  ]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.fulfillment, JSON.stringify(fulfillment));
    } catch {
      // ignore
    }
  }, [fulfillment]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.promo, JSON.stringify(promoCode));
    } catch {
      // ignore
    }
  }, [promoCode]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const setLang = (next: Language) => {
    setLangState(next);
  };

  const toggleLanguage = () => {
    setLangState((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const setFulfillment = (m: FulfillmentMethod) => {
    setFulfillmentState(m);
  };

  const getBirdById = (id: string): BirdItem =>
    BIRDS_CATALOG.find((b) => b.id === id) ?? BIRDS_CATALOG[0];

  const getFishById = (id: string): FishItem =>
    FISH_CATALOG.find((f) => f.id === id) ?? FISH_CATALOG[0];

  const getTortoiseById = (id: string): TortoiseItem =>
    TORTOISE_CATALOG.find((t) => t.id === id) ?? TORTOISE_CATALOG[0];

  const getProductById = (id: string): ProductItem =>
    PRODUCTS_CATALOG.find((p) => p.id === id) ?? PRODUCTS_CATALOG[0];

  const navigate: StoreContextValue['navigate'] = (nextRoute, options) => {
    const nextBirdId = options?.birdId ?? selectedBirdId;
    const nextFishId = options?.fishId ?? selectedFishId;
    const nextTortoiseId = options?.tortoiseId ?? selectedTortoiseId;
    const nextProductId = options?.productId ?? selectedProductId;

    if (options?.birdId) {
      setSelectedBirdId(options.birdId);
    }
    if (options?.fishId) {
      setSelectedFishId(options.fishId);
    }
    if (options?.tortoiseId) {
      setSelectedTortoiseId(options.tortoiseId);
    }
    if (options?.productId) {
      setSelectedProductId(options.productId);
    }
    if (options?.shopCategory !== undefined) {
      setShopCategoryFilter(options.shopCategory);
    } else if (nextRoute === 'shop-all' && route !== 'shop-all') {
      setShopCategoryFilter('all');
    }

    const nextPath = getPathForRoute(nextRoute, {
      birdId: nextBirdId,
      fishId: nextFishId,
      tortoiseId: nextTortoiseId,
      productId: nextProductId,
    });
    if (typeof window !== 'undefined' && window.location.pathname !== nextPath) {
      window.history.pushState(null, '', nextPath);
    }

    setRoute(nextRoute);
    setQuickViewProductId(null);
    setSearchOpen(false);
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const addToCart: StoreContextValue['addToCart'] = (productId, qty = 1, options) => {
    const product = getProductById(productId);
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.productId === productId &&
          item.selectedFinish === options?.selectedFinish &&
          item.selectedSize === options?.selectedSize
      );
      const safeQty = clampQuantity(qty);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: Math.min(MAX_CART_QUANTITY, next[idx].quantity + safeQty),
        };
        return next;
      }
      return [
        ...prev,
        {
          productId,
          quantity: safeQty,
          selectedFinish: options?.selectedFinish,
          selectedSize: options?.selectedSize,
        },
      ];
    });
    showToast(
      lang === 'ar'
        ? `تمت إضافة «${product.name.ar}» إلى سلتك (${formatSar(product.price * qty, 'ar')})`
        : `Added "${product.name.en}" to your bag (${formatSar(product.price * qty, 'en')})`
    );
  };

  const updateCartQty = (index: number, delta: number) => {
    setCart((prev) => {
      const target = prev[index];
      if (!target) return prev;
      const nextQty = target.quantity + delta;
      if (nextQty <= 0) {
        return prev.filter((_, i) => i !== index);
      }
      if (nextQty > MAX_CART_QUANTITY) return prev;
      const next = [...prev];
      next[index] = { ...target, quantity: nextQty };
      return next;
    });
  };

  const removeFromCart = (index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
    showToast(lang === 'ar' ? 'تمت إزالة المنتج من السلة' : 'Item removed from bag');
  };

  const clearCart = () => {
    setCart([]);
    showToast(lang === 'ar' ? 'تم إفراغ السلة' : 'Shopping bag cleared');
  };

  const promoApplied = promoCode.trim().toUpperCase() === 'ALAHSA2025';

  const applyPromoCode = (code: string): boolean => {
    const normalized = code.trim().toUpperCase();
    if (normalized === 'ALAHSA2025') {
      setPromoCode(normalized);
      showToast(
        lang === 'ar'
          ? 'تم تطبيق كود الخصم ALAHSA2025 (خصم 10%)'
          : 'Promo code ALAHSA2025 applied (10% off)'
      );
      return true;
    }
    showToast(
      lang === 'ar'
        ? 'كود الخصم غير صالح'
        : 'Promo code not recognized.'
    );
    return false;
  };

  const clearPromoCode = () => {
    setPromoCode('');
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const product = PRODUCTS_CATALOG.find((p) => p.id === item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);
  }, [cart]);

  const shippingFee = useMemo(() => {
    if (cart.length === 0) return 0;
    if (fulfillment === 'pickup') return 0;
    return cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 28;
  }, [cart.length, fulfillment, cartSubtotal]);

  const discountAmount = useMemo(() => {
    if (!promoApplied) return 0;
    return Math.round(cartSubtotal * 0.1);
  }, [promoApplied, cartSubtotal]);

  const cartTotal = useMemo(() => {
    return Math.max(0, cartSubtotal - discountAmount + shippingFee);
  }, [cartSubtotal, discountAmount, shippingFee]);

  const vatIncludedAmount = useMemo(() => {
    return Math.round((cartTotal * 15) / 115);
  }, [cartTotal]);

  const isWishlisted = (kind: WishlistEntry['kind'], id: string) =>
    wishlist.some((entry) => entry.kind === kind && entry.id === id);

  const toggleWishlist = (kind: WishlistEntry['kind'], id: string, silent = false) => {
    const exists = isWishlisted(kind, id);
    if (exists) {
      setWishlist((prev) => prev.filter((e) => !(e.kind === kind && e.id === id)));
      if (!silent) {
        showToast(lang === 'ar' ? 'تمت الإزالة من المفضلة' : 'Removed from Wishlist');
      }
    } else {
      setWishlist((prev) => {
        if (prev.some((e) => e.kind === kind && e.id === id)) return prev;
        return [...prev, { kind, id }];
      });
      if (!silent) {
        showToast(lang === 'ar' ? 'تم الحفظ في المفضلة' : 'Saved to Wishlist');
      }
    }
  };

  const removeWishlistEntry = (kind: WishlistEntry['kind'], id: string) => {
    setWishlist((prev) => prev.filter((e) => !(e.kind === kind && e.id === id)));
  };

  const moveAllWishlistSuppliesToCart = (): number => {
    const supplyIds = wishlist
      .filter((entry) => entry.kind === 'product')
      .map((entry) => entry.id);

    if (supplyIds.length === 0) {
      showToast(
        lang === 'ar'
          ? 'لا توجد مستلزمات محفوظة لنقلها إلى السلة'
          : 'No saved supplies in wishlist to move.'
      );
      return 0;
    }

    setCart((prev) => {
      const next = [...prev];
      supplyIds.forEach((productId) => {
        const idx = next.findIndex((i) => i.productId === productId);
        if (idx >= 0) {
          next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
        } else {
          next.push({ productId, quantity: 1 });
        }
      });
      return next;
    });

    showToast(
      lang === 'ar'
        ? `تم نقل ${supplyIds.length} مستلزمات إلى سلة التسوق`
        : `Moved ${supplyIds.length} saved supplies to your bag`
    );
    return supplyIds.length;
  };

  const completeOrder: StoreContextValue['completeOrder'] = ({
    customerName,
    phone,
    city,
    paymentMethod,
  }) => {
    const order: OrderConfirmation = {
      orderNumber: `BL-${Math.floor(100000 + Math.random() * 900000)}`,
      customerName,
      phone,
      city,
      fulfillment,
      paymentMethod,
      totalSar: cartTotal,
      itemCount: cartCount,
      notes: careNotes,
      createdAt: new Date().toLocaleString(lang === 'ar' ? 'ar-SA' : 'en-US', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };
    setLastOrder(order);
    setCart([]);
    setCareNotes('');
    return order;
  };

  const value: StoreContextValue = {
    lang,
    setLang,
    toggleLanguage,
    route,
    selectedBirdId,
    selectedProductId,
    shopCategoryFilter,
    navigate,
    cart,
    cartCount,
    cartSubtotal,
    shippingFee,
    promoCode,
    promoApplied,
    discountAmount,
    vatIncludedAmount,
    cartTotal,
    fulfillment,
    setFulfillment,
    careNotes,
    setCareNotes,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    applyPromoCode,
    clearPromoCode,
    lastOrder,
    completeOrder,
    wishlist,
    isWishlisted,
    toggleWishlist,
    removeWishlistEntry,
    moveAllWishlistSuppliesToCart,
    quickViewProductId,
    setQuickViewProductId,
    searchOpen,
    setSearchOpen,
    toastMessage,
    showToast,
    getBirdById,
    getFishById,
    getTortoiseById,
    getProductById,
    selectedFishId,
    selectedTortoiseId,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
