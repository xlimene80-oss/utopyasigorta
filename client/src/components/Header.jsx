import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, ArrowRight, ShieldCheck } from 'lucide-react';
import Button from './ui/Button';
import { siteConfig } from '../config/site';

export default function Header({
  onOpenCustomerPortal,
  onOpenClaimModal,
  onOpenCalculator,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Ürünler', href: '#urunler' },
    { name: 'Neden Ütopya', href: '#neden-utopya' },
    { name: 'Hasar Bildir', mobileOnly: true },
    { name: 'SSS', href: '#sss' },
    { name: 'İletişim', href: '#iletisim' },
  ];

  // Phone/WhatsApp contact info from siteConfig
  const hasPhone = Boolean(siteConfig.contact?.phone);
  const phoneRaw = siteConfig.contact?.phoneRaw || siteConfig.contact?.phone?.replace(/\D/g, '');

  const handleScrollToQuote = (e) => {
    if (e) e.preventDefault();
    setMobileMenuOpen(false);
    const quoteElement = document.getElementById('teklif-al');
    if (quoteElement) {
      quoteElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`
        sticky top-0 z-50 transition-all duration-300
        ${scrolled ? 'bg-cream/95 backdrop-blur-md shadow-warm-sm border-b border-border-subtle/80' : 'bg-cream/80 backdrop-blur-xs border-b border-border-subtle/50'}
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Area */}
          <a
            href="#"
            className="group flex items-center gap-3 transition-opacity hover:opacity-90"
          >
            <div className="w-10 h-10 rounded-2xl bg-brand-primary-light flex items-center justify-center border border-brand-primary/20 text-brand-primary group-hover:scale-105 transition-transform duration-300">
              <ShieldCheck className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold tracking-tight text-dark flex items-center">
                {siteConfig.agency?.shortName || 'Ütopya'}
                <span className="text-brand-primary ml-0.5">.</span>
                <span className="text-base font-sans font-normal text-dark-muted ml-1.5 opacity-80">
                  Sigorta
                </span>
              </span>
              {siteConfig.agency?.tagline && (
                <span className="text-[10px] tracking-wider uppercase font-semibold text-brand-primary">
                  {siteConfig.agency.tagline}
                </span>
              )}
            </div>
          </a>

          {/* Desktop Navigation + Right Actions - SINGLE ROW */}
          <div className="flex items-center gap-2">
            {/* Desktop Nav: 5 items centered */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-dark/85 hover:text-brand-primary transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-brand-primary hover:after:w-full after:transition-all after:duration-300"
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Right-side single-row actions: phone/WhatsApp, Müşteri Girişi, orange Teklif Al */}
            <div className="hidden lg:flex items-center gap-3">
              {hasPhone && (
                <a
                  href={`tel:${phoneRaw}`}
                  className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-dark hover:text-brand-primary hover:bg-surface-soft transition-all duration-200 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-surface-white border border-border-subtle flex items-center justify-center text-brand-primary group-hover:border-brand-primary/40 transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-[10px] font-semibold text-dark-muted leading-tight">Müşteri Hattı</span>
                    <span className="text-xs font-bold text-dark tracking-wide">{siteConfig.contact.phone}</span>
                  </div>
                </a>
              )}

              <Button
                variant="accent"
                size="md"
                onClick={handleScrollToQuote}
                icon={ArrowRight}
                iconPosition="right"
                className="rounded-xl shadow-warm-sm"
              >
                Teklif Al
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}