import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustBanner from './components/TrustBanner';
import CounterAnimation from './components/CounterAnimation';
import ProductsSection from './components/ProductsSection';
import WhyUtopyaSection from './components/WhyUtopyaSection';
import TestimonialsSection from './components/TestimonialsSection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import AdvisorWidget from './components/AdvisorWidget';
import AdminPanel from './components/AdminPanel';
import KvkkModal from './components/KvkkModal';
import KvkkPage from './components/KvkkPage';
import CookiePolicyPage from './components/CookiePolicyPage';
import CookieConsentBanner from './components/CookieConsentBanner';
import CookiePreferencesModal from './components/CookiePreferencesModal';
import CustomerPortalModal from './components/CustomerPortalModal';
import ClaimModal from './components/ClaimModal';
import PremiumCalculatorModal from './components/PremiumCalculatorModal';
import PwaStatusBanner from './components/PwaStatusBanner';
import { siteConfig } from './config/site';

const MODAL_HASHES = [
  '#/musteri-giris',
  '#musteri-giris',
  '#/musteri',
  '#musteri',
  '#/hasar-bildir',
  '#hasar-bildir',
  '#/hasar',
  '#hasar',
  '#/prim-hesapla',
  '#prim-hesapla',
  '#/hesapla',
  '#hesapla',
];

const MODAL_PATHS = [
  '/musteri-giris',
  '/musteri',
  '/hasar-bildir',
  '/hasar',
  '/prim-hesapla',
  '/hesapla',
];

export default function App() {
  const [view, setView] = useState('site');
  const [activeProductCategory, setActiveProductCategory] = useState('arac');
  const [selectedQuote, setSelectedQuote] = useState({
    tab: 'kasko',
    productLabel: '',
    nonce: 0,
  });

  const [isKvkkOpen, setIsKvkkOpen] = useState(false);
  const [isCookieBannerOpen, setIsCookieBannerOpen] = useState(false);
  const [isCookiePreferencesOpen, setIsCookiePreferencesOpen] = useState(false);
  const [cookiePreferences, setCookiePreferences] = useState(null);
  const [isCustomerPortalOpen, setIsCustomerPortalOpen] = useState(false);
  const [isClaimModalOpen, setIsClaimModalOpen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);

  const clearModalUrl = useCallback(() => {
    if (MODAL_HASHES.includes(window.location.hash)) {
      window.history.replaceState(null, '', window.location.pathname || '/');
    }
    if (MODAL_PATHS.includes(window.location.pathname)) {
      window.history.replaceState(null, '', '/');
    }
  }, []);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('utopya_cookie_preferences');
      if (stored) {
        setCookiePreferences(JSON.parse(stored));
      }
    } catch {}

    const handleConsentUpdate = (e) => {
      if (e.detail) {
        setCookiePreferences(e.detail);
      }
    };
    window.addEventListener('cookie_consent_updated', handleConsentUpdate);

    const handleHashChange = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;

      const isPathAdmin = path === '/admin';
      const isHashAdmin = hash === '#/admin' || hash === '#admin';
      const isPathKvkk = path === '/kvkk';
      const isHashKvkk = hash === '#/kvkk' || hash === '#kvkk';
      const isPathCookie = path === '/cerez-politikasi';
      const isHashCookie = hash === '#/cerez-politikasi' || hash === '#cerez-politikasi';
      const isPathCustomer = path === '/musteri-giris' || path === '/musteri';
      const isHashCustomer =
        hash === '#/musteri-giris' ||
        hash === '#musteri-giris' ||
        hash === '#/musteri' ||
        hash === '#musteri';
      const isPathClaim = path === '/hasar-bildir' || path === '/hasar';
      const isHashClaim =
        hash === '#/hasar-bildir' ||
        hash === '#hasar-bildir' ||
        hash === '#/hasar' ||
        hash === '#hasar';
      const isPathCalculator = path === '/prim-hesapla' || path === '/hesapla';
      const isHashCalculator =
        hash === '#/prim-hesapla' ||
        hash === '#prim-hesapla' ||
        hash === '#/hesapla' ||
        hash === '#hesapla';

      if (isPathAdmin || isHashAdmin) {
        setView('admin');
      } else if (isPathKvkk || isHashKvkk) {
        setView('kvkk');
      } else if (isPathCookie || isHashCookie) {
        setView('cerez-politikasi');
      } else if (isPathCustomer || isHashCustomer) {
        setView('site');
        setIsCustomerPortalOpen(true);
      } else if (isPathClaim || isHashClaim) {
        setView('site');
        setIsClaimModalOpen(true);
      } else if (isPathCalculator || isHashCalculator) {
        setView('site');
        setIsCalculatorOpen(true);
      } else {
        setView('site');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('cookie_consent_updated', handleConsentUpdate);
    };
  }, []);

  const handleSaveCookiePreferences = (newPrefs) => {
    try {
      localStorage.setItem('utopya_cookie_preferences', JSON.stringify(newPrefs));
      setCookiePreferences(newPrefs);
      window.dispatchEvent(new CustomEvent('cookie_consent_updated', { detail: newPrefs }));
    } catch {}
  };

  const handleSelectCategory = useCallback((categoryId, { scrollToProducts = true } = {}) => {
    setActiveProductCategory(categoryId);
    if (scrollToProducts) {
      setTimeout(() => {
        const el = document.getElementById('urunler');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    }
  }, []);

  const handleRequestQuote = useCallback((tab = 'kasko', productLabel = '') => {
    setSelectedQuote((prev) => ({
      tab,
      productLabel,
      nonce: prev.nonce + 1,
    }));
    setTimeout(() => {
      const el = document.getElementById('teklif-al');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 50);
  }, []);

  const handleScrollToQuote = useCallback(() => {
    const el = document.getElementById('teklif-al');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, []);

  if (view === 'admin') {
    return (
      <AdminPanel
        onBackToSite={() => {
          window.location.hash = '';
          if (window.location.pathname === '/admin') {
            window.history.pushState(null, '', '/');
          }
          setView('site');
        }}
      />
    );
  }

  if (view === 'kvkk') {
    return (
      <KvkkPage
        onBackToSite={() => {
          window.location.hash = '';
          if (window.location.pathname === '/kvkk') {
            window.history.pushState(null, '', '/');
          }
          setView('site');
        }}
      />
    );
  }

  if (view === 'cerez-politikasi') {
    return (
      <>
        <CookiePolicyPage
          onBackToSite={() => {
            window.location.hash = '';
            if (window.location.pathname === '/cerez-politikasi') {
              window.history.pushState(null, '', '/');
            }
            setView('site');
          }}
          onOpenPreferences={() => setIsCookiePreferencesOpen(true)}
        />
        <CookiePreferencesModal
          isOpen={isCookiePreferencesOpen}
          onClose={() => setIsCookiePreferencesOpen(false)}
          currentPreferences={cookiePreferences}
          onSave={handleSaveCookiePreferences}
        />
      </>
    );
  }

  const hasPhone = Boolean(siteConfig.contact?.phone);
  const phoneRaw = siteConfig.contact?.phoneRaw || siteConfig.contact?.phone?.replace(/\D/g, '');

  return (
    <div className="min-h-screen bg-cream text-dark flex flex-col selection:bg-brand-primary-light selection:text-brand-primary overflow-x-hidden relative">
      {/* PWA Offline Connectivity & New Version Update Banner */}
      <PwaStatusBanner />

      {/* Top utility announcement bar */}
      <div className="bg-surface-soft border-b border-border-subtle py-2 px-4 text-center text-xs text-dark-muted font-medium">
        <span className="inline-flex items-center gap-1.5 flex-wrap justify-center">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
          <span>
            {siteConfig.agency?.authorizedAgency || 'Allianz Sigorta Yetkili Acentesi'} • Kişiye ve İhtiyaca Özel Sigorta Danışmanlığı
          </span>
          {hasPhone && (
            <>
              <span className="hidden sm:inline mx-1.5 text-border-subtle">|</span>
              <a
                href={`tel:${phoneRaw}`}
                className="text-brand-primary font-semibold hover:underline"
              >
                Bizi arayın: {siteConfig.contact.phone}
              </a>
            </>
          )}
        </span>
      </div>

      {/* Main Header with Allianz-style Ürünler Mega Menu */}
      <Header
        activeCategory={activeProductCategory}
        onSelectCategory={handleSelectCategory}
        onScrollToQuote={handleScrollToQuote}
        onOpenCustomerPortal={() => setIsCustomerPortalOpen(true)}
        onOpenClaimModal={() => setIsClaimModalOpen(true)}
        onOpenCalculator={() => setIsCalculatorOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full overflow-x-hidden">
        {/* 1. Hero Section with Left Content & Right Live Hızlı Teklif Al Form */}
        <Hero
          onOpenKvkk={() => setIsKvkkOpen(true)}
          onOpenCalculator={() => setIsCalculatorOpen(true)}
          selectedQuote={selectedQuote}
        />

        {/* 2. Trust Banner */}
        <TrustBanner />

        {/* 3. Animated Counter Statistics */}
        <CounterAnimation />

        {/* 4. Allianz 8-Category Products Showcase */}
        <ProductsSection
          activeCategory={activeProductCategory}
          onSelectCategory={handleSelectCategory}
          onRequestQuote={handleRequestQuote}
        />

        {/* 5. Why Utopya Section */}
        <WhyUtopyaSection />

        {/* 6. Customer Testimonials */}
        <TestimonialsSection />

        {/* 7. Frequently Asked Questions */}
        <FaqSection />

        {/* 8. Contact & Office Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenAdmin={() => {
          window.location.hash = '#/admin';
          setView('admin');
        }}
        onOpenKvkk={() => setIsKvkkOpen(true)}
        onOpenCookiePreferences={() => setIsCookiePreferencesOpen(true)}
        onSelectCategory={handleSelectCategory}
        onScrollToQuote={handleScrollToQuote}
        onOpenCustomerPortal={() => setIsCustomerPortalOpen(true)}
        onOpenClaimModal={() => setIsClaimModalOpen(true)}
        onOpenCalculator={() => setIsCalculatorOpen(true)}
      />

      {/* Floating Interactive Elements: WhatsApp bottom-left, Advisor Widget bottom-right */}
      <WhatsAppButton isBannerOpen={isCookieBannerOpen} />
      <AdvisorWidget
        isBannerOpen={isCookieBannerOpen}
        onOpenKvkk={() => setIsKvkkOpen(true)}
      />

      {/* CUSTOMER PORTAL MODAL */}
      <CustomerPortalModal
        isOpen={isCustomerPortalOpen}
        onClose={() => {
          setIsCustomerPortalOpen(false);
          clearModalUrl();
        }}
      />

      {/* ONLINE CLAIM MODAL */}
      <ClaimModal
        isOpen={isClaimModalOpen}
        onClose={() => {
          setIsClaimModalOpen(false);
          clearModalUrl();
        }}
        onOpenKvkk={() => setIsKvkkOpen(true)}
      />

      {/* PREMIUM CALCULATOR MODAL */}
      <PremiumCalculatorModal
        isOpen={isCalculatorOpen}
        onClose={() => {
          setIsCalculatorOpen(false);
          clearModalUrl();
        }}
        onRequestExactQuote={(tab, label) => {
          setIsCalculatorOpen(false);
          clearModalUrl();
          handleRequestQuote(tab, label);
        }}
      />

      {/* KVKK Aydınlatma Metni Modal */}
      <KvkkModal
        isOpen={isKvkkOpen}
        onClose={() => {
          setIsKvkkOpen(false);
          if (window.location.hash.includes('kvkk')) {
            window.history.replaceState(null, '', window.location.pathname || '/');
          }
          if (window.location.pathname === '/kvkk') {
            window.history.pushState(null, '', '/');
          }
        }}
      />

      {/* Cookie Consent Banner */}
      <CookieConsentBanner
        onOpenPreferences={() => setIsCookiePreferencesOpen(true)}
        onVisibilityChange={setIsCookieBannerOpen}
      />

      {/* Cookie Preferences Modal */}
      <CookiePreferencesModal
        isOpen={isCookiePreferencesOpen}
        onClose={() => setIsCookiePreferencesOpen(false)}
        currentPreferences={cookiePreferences}
        onSave={handleSaveCookiePreferences}
      />
    </div>
  );
}
