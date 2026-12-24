import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BestSellersSection } from './components/BestSellersSection';
import { MenuSection } from './components/MenuSection';
import { AboutSection } from './components/AboutSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { GallerySection } from './components/GallerySection';
import { ContactSection } from './components/ContactSection';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import type { ProductItem } from './data/snowBitesData';

const WaveDivider: React.FC<{ topColor: string; bottomColor: string }> = ({
  topColor,
  bottomColor,
}) => (
  <div
    className="wave-divider"
    style={{ backgroundColor: topColor }}
    aria-hidden="true"
  >
    <svg viewBox="0 0 1440 72" preserveAspectRatio="none">
      <path
        d="M0,32 C240,72 480,0 720,36 C960,72 1200,12 1440,36 L1440,72 L0,72 Z"
        fill={bottomColor}
      />
    </svg>
  </div>
);

export function App() {
  const [cartQuantities, setCartQuantities] = useState<Record<string, number>>(
    {}
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    const elements = document.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2400);
  }, []);

  const handleAddToCart = useCallback(
    (item: ProductItem) => {
      setCartQuantities((prev) => ({
        ...prev,
        [item.id]: (prev[item.id] || 0) + 1,
      }));
      showToast(`Added ${item.name} to your cart`);
    },
    [showToast]
  );

  const handleRemoveFromCart = useCallback((itemId: string) => {
    setCartQuantities((prev) => {
      const current = prev[itemId] || 0;
      if (current <= 1) {
        const next = { ...prev };
        delete next[itemId];
        return next;
      }
      return { ...prev, [itemId]: current - 1 };
    });
  }, []);

  const handleClearCart = useCallback(() => {
    setCartQuantities({});
  }, []);

  const totalCartCount = Object.values(cartQuantities).reduce(
    (sum, q) => sum + q,
    0
  );

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main style={{ flexGrow: 1 }}>
        <HeroSection onOpenCart={() => setIsCartOpen(true)} />

        <WaveDivider topColor="#FFF9F5" bottomColor="#FFF0F4" />

        <BestSellersSection
          onAddToCart={handleAddToCart}
          cartQuantities={cartQuantities}
        />

        <WaveDivider topColor="#FFF0F4" bottomColor="#FFF9F5" />

        <MenuSection
          onAddToCart={handleAddToCart}
          onRemoveFromCart={handleRemoveFromCart}
          cartQuantities={cartQuantities}
        />

        <WaveDivider topColor="#FFF9F5" bottomColor="#FFF0F4" />

        <AboutSection />

        <WaveDivider topColor="#FFF0F4" bottomColor="#FFF9F5" />

        <WhyChooseUsSection />

        <WaveDivider topColor="#FFF9F5" bottomColor="#FFF0F4" />

        <GallerySection />

        <WaveDivider topColor="#FFF0F4" bottomColor="#FFF9F5" />

        <ContactSection />
      </main>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartQuantities={cartQuantities}
        onAddToCart={handleAddToCart}
        onRemoveFromCart={handleRemoveFromCart}
        onClearCart={handleClearCart}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="animate-pop-in"
          style={{
            position: 'fixed',
            bottom: '24px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 80,
            backgroundColor: '#4A2C2A',
            color: '#FFF9F5',
            padding: '0.75rem 1.35rem',
            borderRadius: '999px',
            border: '2px solid #FFE89E',
            fontWeight: 600,
            fontSize: '0.9rem',
            boxShadow: '0 14px 30px rgba(74, 44, 42, 0.28)',
            whiteSpace: 'nowrap',
          }}
        >
          🍨 {toastMessage}
        </div>
      )}
    </div>
  );
}

export default App;
