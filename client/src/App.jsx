import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductsSection from './components/ProductsSection';
import ProductRecommendationWizard from './components/ProductRecommendationWizard';
import BesSimulationSection from './components/BesSimulationSection';
import CampaignShowcase from './components/CampaignShowcase';
import CampaignModal from './components/CampaignModal';
import WhyAgencySection from './components/WhyAgencySection';
import AdvantageCards from './components/AdvantageCards';
import QuickQuoteForm from './components/QuickQuoteForm';
import TeamSection from './components/TeamSection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import AdvisorWidget from './components/AdvisorWidget';
import AdminPanel from './components/AdminPanel';
import OnlinePortalPage from './components/OnlinePortalPage';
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
import { getProductById } from './data/agesaProducts';

const MODAL_HASHES = [
  '#/musteri-giris',
  '#musteri-giris',
  '#/musteri',
  '#musteri',
  '#/destek',
  '#destek',
  '#/hasar-bildir',
  '#hasar-bildir',
  '#/hasar',
  '#hasar',
  '#/bes-hesapla',
  '#bes-hesapla',
  '#/prim-hesapla',
  '#prim-hesapla',
  '#/hesapla',
  '#hesapla',
];

const MODAL_PATHS = [
  '/musteri-giris',
  '/musteri',
  '/destek',
  '/hasar-bildir',
  '/hasar',
  '/bes-hesapla',
  '/prim-hesapla',
  '/hesapla',
];

export default function App() {
  const { settings } = useSiteSettings();
  const [view, setView] = useState('site');
  const [activeProductCategory, setActiveProductCategory] = useState('all');
  const [selectedQuote, setSelectedQuote] = useState({
    tab: 'bes',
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
  const [isCampaignModalOpen, setIsCampaignModalOpen] = useState(false);

  // Open Campaign Launch Modal on first entry of the session
  useEffect(() => {
    try {
      const seen = sessionStorage.getItem('vssigorta_campaign_modal_seen');
      if (!seen) {
        const timer = setTimeout(() => {
          setIsCampaignModalOpen(true);
          sessionStorage.setItem('vssigorta_campaign_modal_seen', '1');
        }, 700);
        return () => clearTimeout(timer);
      }
    } catch {
      const timer = setTimeout(() => setIsCampaignModalOpen(true), 700);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, []);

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
      const stored = localStorage.getItem('vssigorta_cookie_preferences');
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
      const isPathOnline = path === '/online-islemler';
      const isHashOnline = hash === '#/online-islemler' || hash === '#online-islemler';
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
      const isPathClaim =
        path === '/destek' || path === '/hasar-bildir' || path === '/hasar';
      const isHashClaim =
        hash === '#/destek' ||
        hash === '#destek' ||
        hash === '#/hasar-bildir' ||
        hash === '#hasar-bildir' ||
        hash === '#/hasar' ||
        hash === '#hasar';
      const isPathCalculator =
        path === '/bes-hesapla' || path === '/prim-hesapla' || path === '/hesapla';
      const isHashCalculator =
        hash === '#/bes-hesapla' ||
        hash === '#bes-hesapla' ||
        hash === '#/prim-hesapla' ||
        hash === '#prim-hesapla' ||
        hash === '#/hesapla' ||
        hash === '#hesapla';

      if (isPathAdmin || isHashAdmin) {
        setView('admin');
      } else if (isPathOnline || isHashOnline) {
        setView('online-islemler');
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
      localStorage.setItem('vssigorta_cookie_preferences', JSON.stringify(newPrefs));
      setCookiePreferences(newPrefs);
      window.dispatchEvent(new CustomEvent('cookie_consent_updated', { detail: newPrefs }));
    } catch {}
  };

  const handleSelectCategory = useCallback((categoryId, { scrollToProducts = true } = {}) => {
    setActiveProductCategory(categoryId);
    if (categoryId && categoryId !== 'all') {
      const prod = getProductById(categoryId);
      if (prod?.id) {
        setSelectedQuote((prev) => ({
          tab: prod.id,
          productLabel: prod.title || '',
          presetFields: null,
          nonce: prev.nonce + 1,
        }));
      }
    }
    if (scrollToProducts) {
      setTimeout(() => {
        const el = document.getElementById('teklif-al');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    }
  }, []);

  const handleRequestQuote = useCallback((tab = 'bes', productLabel = '', presetFields = null) => {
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

  const handleScrollToQuote = useCallback((optionalTab) => {
    if (typeof optionalTab === 'string' && optionalTab) {
      setSelectedQuote((prev) => ({
        ...prev,
        tab: optionalTab,
        nonce: prev.nonce + 1,
      }));
    }
    const el = document.getElementById('teklif-al');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  if (view === 'online-islemler') {
    return (
      <OnlinePortalPage
        onBackToSite={() => {
          window.location.hash = '';
          if (window.location.pathname === '/online-islemler') {
            window.history.pushState(null, '', '/');
          }
          setView('site');
        }}
      />
    );
  }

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

  const phone = (settings.phone || '0541 507 88 90').trim();
  const telHref = normalizeTelHref(phone) || '+905415078890';
  const levhaNo = (settings.seddkLevhaNo || 'G231116-BKID').trim();
  const agencyTitle = settings.agencyTitle || 'Volkan Özkanlı Sigorta Aracılık Hizmetleri';

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#334155] flex flex-col selection:bg-[#E6F7F8] selection:text-[#0B1F41] overflow-x-clip max-w-full relative">
      {/* PWA Offline Connectivity & New Version Update Banner */}
      <PwaStatusBanner />

      {/* Corporate Top Bar */}
      <div className="bg-[#0B1F41] text-white py-1.5 sm:py-2 px-3 sm:px-4 text-center text-[11px] sm:text-xs font-medium border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 sm:gap-3 flex-wrap">
          <span className="leading-snug font-semibold">
            {agencyTitle}
            <span className="hidden sm:inline text-[#7CE7EF]">
              {' '}• AgeSA Hayat ve Emeklilik Yetkili Acentesi
            </span>
          </span>
          {levhaNo && (
            <>
              <span className="hidden md:inline text-white/30">|</span>
              <span className="hidden md:inline text-white/80 font-mono text-[11px]">
                TOBB Levha: {levhaNo}
              </span>
            </>
          )}
          <span className="text-white/30">|</span>
          <a
            href={`tel:${telHref}`}
            className="text-[#7CE7EF] font-bold hover:text-white hover:underline whitespace-nowrap"
          >
            {phone}
          </a>
        </div>
      </div>

      {/* Main Header */}
      <Header
        onScrollToQuote={handleScrollToQuote}
        onOpenClaimModal={() => setIsClaimModalOpen(true)}
        onOpenCalculator={() => setIsCalculatorOpen(true)}
      />

      {/* Mobile & Small Tablet PWA Install Strip */}
      <InstallAppButton variant="strip" className="md:hidden" />

      {/* Main Content - Requested Order */}
      <main className="flex-1 w-full overflow-x-hidden pb-24 sm:pb-28">
        {/* 1. Giriş (Hero) */}
        <Hero
          onScrollToQuote={handleScrollToQuote}
          onScrollToWizard={() => {
            const el = document.getElementById('urun-oneri-testi');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
        />

        {/* 2. Tüm Hizmetlerimiz (Fotoğraflı Kartlar) */}
        <ProductsSection
          activeCategory={activeProductCategory}
          onSelectCategory={handleSelectCategory}
          onRequestQuote={handleRequestQuote}
        />

        {/* 3. İhtiyacınıza En Uygun Çözümü Bulalım (5 Adımlı Test) */}
        <ProductRecommendationWizard onRequestQuote={handleRequestQuote} />

        {/* 4. BES Simülasyonu */}
        <BesSimulationSection
          onOpenCalculator={() => setIsCalculatorOpen(true)}
          onRequestQuote={handleRequestQuote}
        />

        {/* 5. Güncel Kampanyalar (Tek Blok - AgeSA API) */}
        <CampaignShowcase onScrollToQuote={handleScrollToQuote} />

        {/* 6. Yetkili Danışman Volkan Özkanlı ve Kompakt Avantajlar */}
        <WhyAgencySection
          onScrollToQuote={handleScrollToQuote}
          onOpenCalculator={() => setIsCalculatorOpen(true)}
        />
        <AdvantageCards />

        {/* Hızlı Teklif Formu (#teklif-al) */}
        <QuickQuoteForm
          onOpenKvkk={() => setIsKvkkOpen(true)}
          selectedQuote={selectedQuote}
          onTabChange={(tabId) => setActiveProductCategory(tabId)}
        />

        {/* Optional Uploaded Advisor/Team Photo Section */}
        <TeamSection />

        {/* AgeSA BES, Hayat & TSS FAQs */}
        <FaqSection onScrollToQuote={handleScrollToQuote} />

        {/* Contact Info & Gaziantep Yasem İş Merkezi Map */}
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
        onSelectProduct={(productId) => handleSelectCategory(productId, { scrollToProducts: true })}
        onScrollToQuote={handleScrollToQuote}
        onOpenCustomerPortal={() => setIsCustomerPortalOpen(true)}
        onOpenClaimModal={() => setIsClaimModalOpen(true)}
        onOpenCalculator={() => setIsCalculatorOpen(true)}
      />

      {/* Floating WhatsApp & Advisor Buttons */}
      <WhatsAppButton isBannerOpen={isCookieBannerOpen} />
      <AdvisorWidget
        isBannerOpen={isCookieBannerOpen}
        onOpenKvkk={() => setIsKvkkOpen(true)}
      />

      <CampaignModal
        isOpen={isCampaignModalOpen}
        onClose={() => setIsCampaignModalOpen(false)}
        onRequestQuote={handleRequestQuote}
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
        onRequestExactQuote={(tab, label, presetFields) => {
          setIsCalculatorOpen(false);
          clearModalUrl();
          handleRequestQuote(tab, label, presetFields);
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
