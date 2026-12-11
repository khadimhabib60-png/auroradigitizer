import React, { useState } from 'react';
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

function AppContent() {
  const { user } = useAuth();
  const [currentView, setCurrentView] = useState<string>('home');
  const [viewParam, setViewParam] = useState<string | undefined>(undefined);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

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
