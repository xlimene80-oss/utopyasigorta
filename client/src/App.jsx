import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustBanner from './components/TrustBanner';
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
import { siteConfig } from './config/site';

export default function App() {
  const [view, setView] = useState('site');
  const [isKvkkOpen, setIsKvkkOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const isPathAdmin = window.location.pathname === '/admin';
      const isHashAdmin = window.location.hash === '#/admin' || window.location.hash === '#admin';
      if (isPathAdmin || isHashAdmin) {
        setView('admin');
      } else {
        setView('site');
      }

      const isKvkk =
        window.location.hash === '#/kvkk' ||
        window.location.hash === '#kvkk' ||
        window.location.pathname === '/kvkk';
      if (isKvkk) {
        setIsKvkkOpen(true);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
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
      <Header />

      {/* Main Content Area */}
      <main className="flex-1 w-full overflow-x-hidden">
        {/* 1. Hero Section with Left Content & Right Tabbed Quote Form */}
        <Hero onOpenKvkk={() => setIsKvkkOpen(true)} />

        {/* 2. Trust Banner with 4 Badges */}
        <TrustBanner />

        {/* 3. Products Showcase (9 Products across 3 Categories) */}
        <ProductsSection />

        {/* 4. Why Utopya Section (4 Core Human-Centered Pillars) */}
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
      />

      {/* Floating Interactive Elements: WhatsApp on bottom-left, Advisor Widget on bottom-right */}
      <WhatsAppButton />
      <AdvisorWidget onOpenKvkk={() => setIsKvkkOpen(true)} />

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
    </div>
  );
}
