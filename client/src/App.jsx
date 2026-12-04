import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustBanner from './components/TrustBanner';
import ProductsSection from './components/ProductsSection';
import WhyUtopyaSection from './components/WhyUtopyaSection';
import TeamSection from './components/TeamSection';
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
import InstallAppButton from './components/InstallAppButton';
import {
  useSiteSettings,
  normalizeTelHref,
} from './context/SiteSettingsContext';
import { getCategoryById } from './data/allianzProducts';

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
  const { settings } = useSiteSettings();
  const [view, setView] = useState('site');
  const [activeProductCategory, setActiveProductCategory] = useState('all');
  const [selectedQuote, setSelectedQuote] = useState({
    tab: 'kasko',
    productLabel: '',
    presetFields: null,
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

  // When a product category is chosen from menu or products bar, sync the top Quote Form tab too!
  const handleSelectCategory = useCallback((categoryId, { scrollToProducts = true } = {}) => {
    setActiveProductCategory(categoryId);
    if (categoryId !== 'all') {
      const cat = getCategoryById(categoryId);
      if (cat?.quoteTab) {
        setSelectedQuote((prev) => ({
          tab: cat.quoteTab,
          productLabel: '',
          nonce: prev.nonce + 1,
        }));
      }
    }
    if (scrollToProducts) {
      setTimeout(() => {
        // Ürün/teklif görünümünde hem masaüstü hem mobilde ÖNCE Teklif Alma Formu en üstte görünecek şekilde konumlandır
        const el = document.getElementById('teklif-al');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    }
  }, []);

  const handleQuoteTabChange = useCallback((tabId) => {
    setSelectedQuote((prev) => ({
      ...prev,
      tab: tabId,
    }));
  }, []);

  const handleRequestQuote = useCallback((tab = 'kasko', productLabel = '', presetFields = null) => {
    setSelectedQuote((prev) => ({
      tab,
      productLabel,
      presetFields,
      nonce: prev.nonce + 1,
    }));
    setTimeout(() => {
      const el = document.getElementById('teklif-al');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  }, []);

  const handleScrollToQuote = useCallback(() => {
    const el = document.getElementById('teklif-al');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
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

  const phone = (settings.phone || '').trim();
  const telHref = normalizeTelHref(phone);
  const hasPhone = Boolean(phone && telHref);
  const agencyTitle = settings.agencyTitle || 'Ütopya Sigorta - Allianz Yetkili Acentesi';

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#414141] flex flex-col selection:bg-brand-primary-light selection:text-[#003781] overflow-x-clip max-w-full relative">
      {/* PWA Offline Connectivity & New Version Update Banner */}
      <PwaStatusBanner />

      {/* Corporate Top Bar */}
      <div className="bg-[#003781] text-white py-1.5 sm:py-2 px-3 sm:px-4 text-center text-[11px] sm:text-xs font-medium">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 flex-wrap">
          <span className="leading-snug">
            {agencyTitle}
            <span className="hidden sm:inline">
              {' '}• Allianz Sigorta A.Ş. &amp; Allianz Yaşam ve Emeklilik A.Ş.
            </span>
          </span>
          {hasPhone && (
            <>
              <span className="text-white/40">|</span>
              <a href={`tel:${telHref}`} className="text-[#9EDAF2] font-bold hover:underline whitespace-nowrap">
                {phone}
              </a>
            </>
          )}
        </div>
      </div>

      {/* Main Header: Left Allianz SVG Logo, Right Transparent Ütopya Logo + Install Button (md+) + Hamburger */}
      <Header
        activeCategory={activeProductCategory}
        onSelectCategory={handleSelectCategory}
        onScrollToQuote={handleScrollToQuote}
        onOpenCustomerPortal={() => setIsCustomerPortalOpen(true)}
        onOpenClaimModal={() => setIsClaimModalOpen(true)}
        onOpenCalculator={() => setIsCalculatorOpen(true)}
      />

      {/* 6" Phone & 7" Tablet (< md): Slim, Non-Intrusive, Dismissible PWA Install Strip Right Under Header */}
      <InstallAppButton variant="strip" className="md:hidden" />

      {/* Main Content Area: Teklif Formu ALWAYS FIRST, followed by features & coverages underneath */}
      <main className="flex-1 w-full overflow-x-hidden">
        {/* 1. Hero Section — Quote Form First on Both Desktop & Mobile + Framed Daylight Hero Photo */}
        <Hero
          onOpenKvkk={() => setIsKvkkOpen(true)}
          onOpenCalculator={() => setIsCalculatorOpen(true)}
          selectedQuote={selectedQuote}
          onQuoteTabChange={handleQuoteTabChange}
        />

        {/* 2. Allianz 8-Category Insurance Features & Coverages (Directly below Quote Form) */}
        <ProductsSection
          activeCategory={activeProductCategory}
          onSelectCategory={handleSelectCategory}
          onRequestQuote={handleRequestQuote}
        />

        {/* 3. Trust Highlights */}
        <TrustBanner />

        {/* 4. About / Why Utopya */}
        <WhyUtopyaSection onScrollToQuote={handleScrollToQuote} />

        {/* 5. Acente Yöneticisi / Ekibimiz (Hidden until photo is uploaded from Admin Panel) */}
        <TeamSection />

        {/* 6. Frequently Asked Questions */}
        <FaqSection onScrollToQuote={handleScrollToQuote} />

        {/* 7. Contact & Conditional Office Info */}
        <ContactSection onScrollToQuote={handleScrollToQuote} />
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

      {/* Floating Interactive Elements (WhatsApp renders ONLY when number is entered in Admin) */}
      <WhatsAppButton isBannerOpen={isCookieBannerOpen} />
      <AdvisorWidget
        isBannerOpen={isCookieBannerOpen}
        onOpenKvkk={() => setIsKvkkOpen(true)}
      />

      <CustomerPortalModal
        isOpen={isCustomerPortalOpen}
        onClose={() => {
          setIsCustomerPortalOpen(false);
          clearModalUrl();
        }}
      />

      <ClaimModal
        isOpen={isClaimModalOpen}
        onClose={() => {
          setIsClaimModalOpen(false);
          clearModalUrl();
        }}
        onOpenKvkk={() => setIsKvkkOpen(true)}
      />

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

      <CookieConsentBanner
        onOpenPreferences={() => setIsCookiePreferencesOpen(true)}
        onVisibilityChange={setIsCookieBannerOpen}
      />

      <CookiePreferencesModal
        isOpen={isCookiePreferencesOpen}
        onClose={() => setIsCookiePreferencesOpen(false)}
        currentPreferences={cookiePreferences}
        onSave={handleSaveCookiePreferences}
      />
    </div>
  );
}
