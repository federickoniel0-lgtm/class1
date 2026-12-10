/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AgeGateModal } from './components/AgeGateModal';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { QuickViewModal } from './components/QuickViewModal';
import { CartProvider } from './context/CartContext';
import { RouterProvider, useRouter } from './context/RouterContext';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ShopPage } from './pages/ShopPage';
import { TermsPage } from './pages/TermsPage';
import { Product } from './types/store';

function StorefrontShell() {
  const { path } = useRouter();
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const renderPage = () => {
    switch (path) {
      case '/shop':
        return <ShopPage onQuickView={setQuickViewProduct} />;
      case '/about':
        return <AboutPage />;
      case '/terms-and-conditions':
        return <TermsPage />;
      case '/privacy-policy':
        return <PrivacyPage />;
      case '/contact':
        return <ContactPage />;
      case '/':
      default:
        return <HomePage onQuickView={setQuickViewProduct} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F9FA] text-[#111318]">
      <AgeGateModal />
      <Navbar />
      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>
      <Footer />
      <CartDrawer />
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <CartProvider>
        <StorefrontShell />
      </CartProvider>
    </RouterProvider>
  );
}
