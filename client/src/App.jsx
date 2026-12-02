import React, { useState, useEffect } from 'react';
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
import { siteConfig } from './config/site';

export default function App() {
  const [view, setView] = useState('site');
  const [isKvkkOpen, setIsKvkkOpen] = useState(false);
  const [isCookieBannerOpen, setIsCookieBannerOpen] = useState(false);
  const [isCookiePreferencesOpen, setIsCookiePreferencesOpen] = useState(false);
  const [cookiePreferences, setCookiePreferences] = useState(null);
  const [isCustomerPortalOpen, setIsCustomerPortalOpen] = useState(false);
  const [isClaimModalOpen, setIsClaimModalOpen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);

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
      const isHashCustomer = hash === '#/musteri-giris' || hash === '#musteri-giris' || hash === '#/musteri' || hash === '#musteri';
      const isPathClaim = path === '/hasar-bildir' || path === '/hasar';
      const isHashClaim = hash === '#/hasar-bildir' || hash === '#hasar-bildir' || hash === '#/hasar' || hash === '#hasar';
      const isPathCalculator = path === '/prim-hesapla' || path === '/hesapla';
      const isHashCalculator = hash === '#/prim-hesapla' || hash === '#prim-hesapla' || hash === '#/hesapla' || hash === '#hesapla';

      if (isPathAdmin || isHashAdmin) {
        setView('admin');
      } else if (isPathKvkk || isHashKvkk) {
        setView('kvkk');
      } else if (isPathCookie || isHashCookie) {
        setView('cerez-politikasi');
      } else if (isPathCustomer || isHashCustomer) {
        setView('site');
        setTimeout(() => setIsCustomerPortalOpen(true), 100);
      } else if (isPathClaim || isHashClaim) {
        setView('site');
        setTimeout(() => setIsClaimModalOpen(true), 100);
      } else if (isPathCalculator || isHashCalculator) {
        setView('site');
        setTimeout(() => setIsCalculatorOpen(true), 100);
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
      {/* Top utility alert/announcement bar */}
      <div className="bg-surface-soft border-b border-border-subtle py-2 px-4 text-center text-xs text-dark-muted font-medium">
        <span className="inline-flex items-center gap-1.5 flex-wrap justify-center">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
          <span>{siteConfig.agency?.authorizedAgency || 'Allianz Sigorta Yetkili Acentesi'} • Kişiye ve İhtiyaca Özel Sigorta Danışmanlığı</span>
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

      {/* Main Header with navigation and action buttons */}
      <Header
        onOpenCustomerPortal={() => setIsCustomerPortalOpen(true)}
        onOpenClaimModal={() => setIsClaimModalOpen(true)}
        onOpenCalculator={() => setIsCalculatorOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full overflow-x-hidden">
        {/* 1. Hero Section with Left Content & Right Tabbed Quote Form */}
        <Hero onOpenKvkk={() => setIsKvkkOpen(true)} />

        {/* 2. Trust Banner with 4 Badges */}
        <TrustBanner />

        {/* 3. Animated Counter Statistics */}
        <CounterAnimation />

        {/* 4. Products Showcase (9 Products across 3 Categories) */}
        <ProductsSection />

        {/* 5. Why Utopya Section (4 Core Human-Centered Pillars) */}
        <WhyUtopyaSection />

        {/* 5. Customer Testimonials (Authentic Social Proof) */}
        <TestimonialsSection />

        {/* 6. Frequently Asked Questions (Interactive Accordion) */}
        <FaqSection />

        {/* 7. Contact & Office Section */}
        <ContactSection />
      </main>

      {/* 8. Comprehensive Warm Footer with Admin Access Link */}
      <Footer
        onOpenAdmin={() => {
          window.location.hash = '#/admin';
          setView('admin');
        }}
        onOpenKvkk={() => setIsKvkkOpen(true)}
        onOpenCookiePreferences={() => setIsCookiePreferencesOpen(true)}
      />

      {/* Floating Interactive Elements: WhatsApp on bottom-left, Advisor Widget on bottom-right */}
      <WhatsAppButton isBannerOpen={isCookieBannerOpen} />
      <AdvisorWidget
        isBannerOpen={isCookieBannerOpen}
        onOpenKvkk={() => setIsKvkkOpen(true)}
      />

      {/* CUSTOMER PORTAL MODAL */}
      <CustomerPortalModal
        isOpen={isCustomerPortalOpen}
        onClose={() => setIsCustomerPortalOpen(false)}
      />

      {/* ONLINE CLAIM MODAL */}
      <ClaimModal
        isOpen={isClaimModalOpen}
        onClose={() => setIsClaimModalOpen(false)}
      />

      {/* PREMIUM CALCULATOR MODAL */}
      <PremiumCalculatorModal
        isOpen={isCalculatorOpen}
        onClose={() => setIsCalculatorOpen(false)}
      />

      {/* KVKK Aydınlatma Metni Modal */}
      <KvkkModal
        isOpen={isKvkkOpen}
        onClose={() => {
          setIsKvkkOpen(false);
          if (window.location.hash.includes('kvkk')) {
            window.location.hash = '';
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
