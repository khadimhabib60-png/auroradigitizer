import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { NotificationProvider } from './context/NotificationContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { ToastContainer } from './components/ToastContainer';
import { TransactionalEmailModal } from './components/TransactionalEmailModal';

import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CustomQuotePage } from './pages/CustomQuotePage';
import { ServicesPage } from './pages/ServicesPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AccountPage } from './pages/AccountPage';
import { ContactPage } from './pages/ContactPage';
import { WhatsAppFloatingWidget } from './components/WhatsAppFloatingWidget';

const VIEW_SEO: Record<string, { title: string; description: string }> = {
  home: {
    title: 'The Aurora Custom Digitizers | Custom Patches & Digitizing',
    description: '10+ years of embroidery digitizing (DST, PES), custom patches (embroidered, PVC, leather, chenille), and vector art with 4h–24h turnaround.'
  },
  services: {
    title: 'Custom Patches, Digitizing & Vector Services | The Aurora',
    description: 'Explore custom embroidered, PVC, leather, and chenille patches, machine-tested embroidery digitizing, vector art conversion, and color separation.'
  },
  'custom-quote': {
    title: 'Request a Custom Patch or Digitizing Quote | The Aurora',
    description: 'Upload your artwork for a fast embroidery digitizing, custom patch, or vector conversion quote with 4h rush and 24h standard delivery.'
  },
  shop: {
    title: 'Apparel Blanks & Custom Patches Catalog | The Aurora',
    description: 'Browse commercial-grade hoodies, structured caps, tees, and custom patch specifications engineered for clean embroidery and decoration.'
  },
  contact: {
    title: 'Contact & FAQ | The Aurora Custom Digitizers',
    description: 'Reach master digitizer James via WhatsApp, email, or inquiry form. Read answers on custom patches, DST/PES formats, and turnaround times.'
  }
};

function AppContent() {
  const { user } = useAuth();
  const [currentView, setCurrentView] = useState<string>('home');
  const [viewParam, setViewParam] = useState<string | undefined>(undefined);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  useEffect(() => {
    const seo =
      currentView === 'services' && viewParam === 'patches'
        ? {
            title: 'Custom Patches Maker: Embroidered, PVC, Leather | The Aurora',
            description: 'Order custom embroidered, PVC, leather, chenille, woven, and sublimated patches with iron-on, Velcro, or sew-on backings backed by 10+ years experience.'
          }
        : VIEW_SEO[currentView] || VIEW_SEO.home;

    document.title = seo.title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', seo.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', seo.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', seo.description);

    const canonicalUrl = window.location.origin + window.location.pathname;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', canonicalUrl);
  }, [currentView, viewParam]);

  const handleNavigate = (view: string, param?: string) => {
    setCurrentView(view);
    setViewParam(param);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 flex flex-col font-sans selection:bg-amber-500 selection:text-stone-950">
      {/* Navbar */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        onOpenEmailLogs={() => setIsEmailModalOpen(true)}
      />

      {/* Main Page View Container */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomePage onNavigate={handleNavigate} />
        )}

        {currentView === 'shop' && (
          <ShopPage initialCategory={viewParam} onNavigate={handleNavigate} />
        )}

        {currentView === 'product-detail' && viewParam && (
          <ProductDetailPage productId={viewParam} onNavigate={handleNavigate} />
        )}

        {currentView === 'custom-quote' && (
          <CustomQuotePage initialService={viewParam as any || 'digitizing'} onNavigate={handleNavigate} />
        )}

        {currentView === 'services' && (
          <ServicesPage initialService={viewParam} onNavigate={handleNavigate} />
        )}

        {currentView === 'contact' && (
          <ContactPage onNavigate={handleNavigate} />
        )}

        {currentView === 'checkout' && (
          <CheckoutPage onNavigate={handleNavigate} />
        )}

        {currentView === 'account' && (
          <AccountPage initialJobId={viewParam} onNavigate={handleNavigate} />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Slide-over Cart Drawer */}
      <CartDrawer onNavigate={handleNavigate} />

      {/* Floating WhatsApp Live Widget */}
      <WhatsAppFloatingWidget />

      {/* Live Notification Toasts */}
      <ToastContainer />

      {/* Transactional Email Modal (shows real emails dispatched by the server) */}
      <TransactionalEmailModal
        isOpen={isEmailModalOpen}
        onClose={() => setIsEmailModalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <NotificationProvider>
          <AppContent />
        </NotificationProvider>
      </CartProvider>
    </AuthProvider>
  );
}
