import React from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { StoreProvider, useStore } from './context/StoreContext';
import { buildWhatsAppUrl } from './data/catalog';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { QuickViewModal } from './components/QuickViewModal';
import { SearchModal } from './components/SearchModal';
import { HomePage } from './pages/HomePage';
import { BirdsCollectionPage } from './pages/BirdsCollectionPage';
import { BirdDetailsPage } from './pages/BirdDetailsPage';
import { SmallFishCollectionPage } from './pages/SmallFishCollectionPage';
import { FishDetailsPage } from './pages/FishDetailsPage';
import { TortoiseCollectionPage } from './pages/TortoiseCollectionPage';
import { TortoiseDetailsPage } from './pages/TortoiseDetailsPage';
import { FoodNutritionPage } from './pages/FoodNutritionPage';
import { AccessoriesPage } from './pages/AccessoriesPage';
import { PetCarePage } from './pages/PetCarePage';
import { ShopAllPage } from './pages/ShopAllPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { AboutUsPage } from './pages/AboutUsPage';
import { ContactUsPage } from './pages/ContactUsPage';
import { WishlistPage } from './pages/WishlistPage';
import { ShoppingCartPage } from './pages/ShoppingCartPage';

const AppShell: React.FC = () => {
  const { lang, route, toastMessage } = useStore();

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
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface selection:bg-primary selection:text-on-primary">
      <Header />

      <main className="flex-1">{renderPage()}</main>

      <Footer />

      {/* Floating WhatsApp Concierge Pill */}
      <a
        href={buildWhatsAppUrl(
          'Hello Bird Lovers Al Hofuf! I would like quick assistance with a bird, fish, or tortoise order.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={lang === 'ar' ? 'طلب سريع عبر واتساب' : 'Quick Order on WhatsApp'}
        className={`fixed end-5 z-40 bg-primary hover:bg-primary-container text-on-primary px-4 py-3 rounded-full shadow-lg flex items-center gap-2 text-xs font-bold transition-all ${
          route === 'product-details' ? 'bottom-20' : 'bottom-6'
        }`}
      >
        <MessageCircle className="w-4 h-4 text-tertiary-fixed" />
        <span className="hidden sm:inline">
          {lang === 'ar' ? 'طلب سريع' : 'Quick Order'}
        </span>
      </a>

      {/* Interactive Modals */}
      <QuickViewModal />
      <SearchModal />

      {/* Global Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 sm:bottom-8 start-1/2 -translate-x-1/2 z-[80] bg-inverse-surface text-inverse-on-surface px-5 py-3 rounded-full shadow-xl flex items-center gap-2.5 text-xs sm:text-sm font-semibold max-w-[90vw]"
        >
          <CheckCircle2 className="w-4 h-4 text-tertiary-fixed shrink-0" />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}
