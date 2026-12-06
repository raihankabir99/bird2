import React, { Suspense, lazy } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { StoreProvider, useStore } from './context/StoreContext';
import { CareProvider } from './context/CareContext';
import { buildWhatsAppUrl } from './data/catalog';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import { WhatsAppPendingGuard } from './components/WhatsAppPendingGuard';
import { HomePage } from './pages/HomePage';

const QuickViewModal = lazy(() =>
  import('./components/QuickViewModal').then((m) => ({ default: m.QuickViewModal }))
);
const SearchModal = lazy(() =>
  import('./components/SearchModal').then((m) => ({ default: m.SearchModal }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);
const BirdsCollectionPage = lazy(() =>
  import('./pages/BirdsCollectionPage').then((m) => ({ default: m.BirdsCollectionPage }))
);
const BirdDetailsPage = lazy(() =>
  import('./pages/BirdDetailsPage').then((m) => ({ default: m.BirdDetailsPage }))
);
const SmallFishCollectionPage = lazy(() =>
  import('./pages/SmallFishCollectionPage').then((m) => ({ default: m.SmallFishCollectionPage }))
);
const FishDetailsPage = lazy(() =>
  import('./pages/FishDetailsPage').then((m) => ({ default: m.FishDetailsPage }))
);
const TortoiseCollectionPage = lazy(() =>
  import('./pages/TortoiseCollectionPage').then((m) => ({ default: m.TortoiseCollectionPage }))
);
const TortoiseDetailsPage = lazy(() =>
  import('./pages/TortoiseDetailsPage').then((m) => ({ default: m.TortoiseDetailsPage }))
);
const FoodNutritionPage = lazy(() =>
  import('./pages/FoodNutritionPage').then((m) => ({ default: m.FoodNutritionPage }))
);
const AccessoriesPage = lazy(() =>
  import('./pages/AccessoriesPage').then((m) => ({ default: m.AccessoriesPage }))
);
const PetCarePage = lazy(() =>
  import('./pages/PetCarePage').then((m) => ({ default: m.PetCarePage }))
);
const ShopAllPage = lazy(() =>
  import('./pages/ShopAllPage').then((m) => ({ default: m.ShopAllPage }))
);
const ProductDetailsPage = lazy(() =>
  import('./pages/ProductDetailsPage').then((m) => ({ default: m.ProductDetailsPage }))
);
const AboutUsPage = lazy(() =>
  import('./pages/AboutUsPage').then((m) => ({ default: m.AboutUsPage }))
);
const ContactUsPage = lazy(() =>
  import('./pages/ContactUsPage').then((m) => ({ default: m.ContactUsPage }))
);
const WishlistPage = lazy(() =>
  import('./pages/WishlistPage').then((m) => ({ default: m.WishlistPage }))
);
const ShoppingCartPage = lazy(() =>
  import('./pages/ShoppingCartPage').then((m) => ({ default: m.ShoppingCartPage }))
);
const StoreVisitBookingPage = lazy(() =>
  import('./pages/StoreVisitBookingPage').then((m) => ({ default: m.StoreVisitBookingPage }))
);
const NearbyVetClinicsPage = lazy(() =>
  import('./pages/NearbyVetClinicsPage').then((m) => ({ default: m.NearbyVetClinicsPage }))
);
const CustomerCarePortalPage = lazy(() =>
  import('./pages/CustomerCarePortalPage').then((m) => ({ default: m.CustomerCarePortalPage }))
);
const AdminDashboardPage = lazy(() =>
  import('./pages/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage }))
);

const RouteLoadingFallback: React.FC = () => (
  <div
    role="status"
    aria-live="polite"
    className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-6 animate-pulse"
  >
    <div className="h-8 w-48 rounded-full bg-surface-container" />
    <div className="h-64 rounded-3xl sm:rounded-[32px] bg-surface-container-low border border-outline-variant/20" />
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
      <div className="h-64 rounded-3xl bg-surface-container-low" />
      <div className="h-64 rounded-3xl bg-surface-container-low" />
      <div className="h-64 rounded-3xl bg-surface-container-low" />
    </div>
  </div>
);

const AppShell: React.FC = () => {
  const { lang, route, toastMessage, quickViewProductId, searchOpen } = useStore();

  const renderPage = () => {
    switch (route) {
      case 'home':
        return <HomePage />;
      case 'birds-collection':
        return <BirdsCollectionPage />;
      case 'bird-details':
        return <BirdDetailsPage />;
      case 'small-fish-collection':
        return <SmallFishCollectionPage />;
      case 'fish-details':
        return <FishDetailsPage />;
      case 'tortoise-collection':
        return <TortoiseCollectionPage />;
      case 'tortoise-details':
        return <TortoiseDetailsPage />;
      case 'food-nutrition':
        return <FoodNutritionPage />;
      case 'accessories':
        return <AccessoriesPage />;
      case 'pet-care':
        return <PetCarePage />;
      case 'shop-all':
        return <ShopAllPage />;
      case 'product-details':
        return <ProductDetailsPage />;
      case 'about-us':
        return <AboutUsPage />;
      case 'contact-us':
        return <ContactUsPage />;
      case 'wishlist':
        return <WishlistPage />;
      case 'cart':
        return <ShoppingCartPage />;
      case 'visit-booking':
        return <StoreVisitBookingPage />;
      case 'vet-clinics':
        return <NearbyVetClinicsPage />;
      case 'customer-care':
        return <CustomerCarePortalPage />;
      case 'admin-dashboard':
        return <AdminDashboardPage />;
      case 'not-found':
        return <NotFoundPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface selection:bg-primary selection:text-on-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:bg-primary focus:text-on-primary focus:px-4 focus:py-2.5 focus:rounded-full focus:text-xs focus:font-bold focus:shadow-lg"
      >
        {lang === 'ar' ? 'تخطي إلى المحتوى الرئيسي' : 'Skip to main content'}
      </a>

      <Header />

      <WhatsAppPendingGuard />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Suspense fallback={<RouteLoadingFallback />}>{renderPage()}</Suspense>
      </main>

      <Footer />

      {/* Floating WhatsApp Concierge — compact borderless circle */}
      <a
        href={buildWhatsAppUrl(
          'Hello CozyNest Al Hofuf! I would like quick assistance with a bird, fish, or tortoise order.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={lang === 'ar' ? 'طلب سريع عبر واتساب' : 'Quick Order on WhatsApp'}
        title={lang === 'ar' ? 'طلب سريع عبر واتساب' : 'Quick Order on WhatsApp'}
        className={`fixed end-4 sm:end-5 z-40 inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-primary text-on-primary shadow-sm transition-colors hover:bg-primary-container focus-visible:bg-primary-container active:scale-95 ${
          route === 'product-details' ? 'bottom-24' : 'bottom-5 sm:bottom-6'
        }`}
      >
        <WhatsAppIcon className="h-5 w-5" />
      </a>

      {/* Interactive Lazy Modals */}
      <Suspense fallback={null}>
        {quickViewProductId ? <QuickViewModal /> : null}
        {searchOpen ? <SearchModal /> : null}
      </Suspense>

      {/* Global Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-24 sm:bottom-8 start-1/2 -translate-x-1/2 z-[80] bg-inverse-surface text-inverse-on-surface px-5 py-3 rounded-full shadow-xl flex items-center gap-2.5 text-xs sm:text-sm font-semibold max-w-[90vw]"
        >
          <CheckCircle2 className="w-4 h-4 text-tertiary-fixed shrink-0" aria-hidden="true" />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <CareProvider>
        <AppShell />
      </CareProvider>
    </StoreProvider>
  );
}
