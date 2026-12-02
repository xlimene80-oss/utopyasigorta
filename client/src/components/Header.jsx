import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, ArrowRight, ShieldCheck, User, FileText, Calculator } from 'lucide-react';
import Button from './ui/Button';
import InstallAppButton from './InstallAppButton';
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
    { name: 'Hasar Bildir', href: '#/hasar-bildir', mobileOnly: true },
    { name: 'Sorular (SSS)', href: '#sss' },
    { name: 'İletişim', href: '#iletisim' },
  ];

  const specialActions = [
    { name: 'Müşteri Girişi', icon: User, hash: '#/musteri-giris' },
    { name: 'Hasar Bildir', icon: FileText, hash: '#/hasar-bildir' },
    { name: 'Prim Hesapla', icon: Calculator, hash: '#/prim-hesapla' },
  ];

  const handleScrollToQuote = (e) => {
    if (e) e.preventDefault();
    setMobileMenuOpen(false);
    const quoteElement = document.getElementById('teklif-al');
    if (quoteElement) {
      quoteElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const hasPhone = Boolean(siteConfig.contact?.phone);
  const phoneRaw = siteConfig.contact?.phoneRaw || siteConfig.contact?.phone?.replace(/\D/g, '');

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

          {/* Desktop Navigation Menu */}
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

          {/* Desktop Action Buttons */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-4">
            <InstallAppButton variant="desktop" />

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

          {/* Desktop Quick Actions */}
          <div className="hidden xl:flex items-center gap-2 ml-1">
            {specialActions.map((action) => {
              const ActionIcon = action.icon;
              const handleClick = () => {
                setMobileMenuOpen(false);
                if (action.name === 'Müşteri Girişi' && onOpenCustomerPortal) {
                  onOpenCustomerPortal();
                } else if (action.name === 'Hasar Bildir' && onOpenClaimModal) {
                  onOpenClaimModal();
                } else if (action.name === 'Prim Hesapla' && onOpenCalculator) {
                  onOpenCalculator();
                }
              };
              const shouldRender = action.name === 'Müşteri Girişi' ? Boolean(onOpenCustomerPortal) : action.name === 'Hasar Bildir' ? Boolean(onOpenClaimModal) : Boolean(onOpenCalculator);
              if (!shouldRender) return null;

              return (
                <button
                  key={action.name}
                  type="button"
                  onClick={handleClick}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-surface-white border border-border-subtle text-dark hover:border-brand-primary/50 hover:text-brand-primary hover:bg-surface-soft transition-all duration-200 cursor-pointer text-xs font-semibold"
                >
                  <ActionIcon className="w-3.5 h-3.5 text-brand-primary" />
                  <span>{action.name}</span>
                </button>
              );
            })}
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex items-center gap-2 lg:hidden">
            {hasPhone && (
              <a
                href={`tel:${phoneRaw}`}
                aria-label="Telefon ile ara"
                className="p-2 rounded-xl bg-surface-white border border-border-subtle text-brand-primary hover:bg-surface-soft"
              >
                <Phone className="w-5 h-5" />
              </a>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menüyü aç/kapat"
              className="p-2 rounded-xl bg-surface-white border border-border-subtle text-dark hover:bg-surface-soft transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-border-subtle bg-cream/98 px-5 py-6 space-y-4 shadow-warm-lg animate-in fade-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col space-y-3 pb-3 border-b border-border-subtle">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-dark hover:text-brand-primary py-2 px-2 rounded-lg hover:bg-surface-soft transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Mobile Special Action Buttons */}
          <div className="grid grid-cols-3 gap-2 pt-1 pb-1">
            {specialActions.map((action) => {
              const ActionIcon = action.icon;
              const handleClick = () => {
                setMobileMenuOpen(false);
                if (action.name === 'Müşteri Girişi' && onOpenCustomerPortal) {
                  onOpenCustomerPortal();
                } else if (action.name === 'Hasar Bildir' && onOpenClaimModal) {
                  onOpenClaimModal();
                } else if (action.name === 'Prim Hesapla' && onOpenCalculator) {
                  onOpenCalculator();
                }
              };
              const shouldRender = action.name === 'Müşteri Girişi' ? Boolean(onOpenCustomerPortal) : action.name === 'Hasar Bildir' ? Boolean(onOpenClaimModal) : Boolean(onOpenCalculator);

              if (!shouldRender) return null;

              return (
                <button
                  key={action.name}
                  type="button"
                  onClick={handleClick}
                  className="flex flex-col items-center justify-center p-2.5 rounded-xl bg-surface-white border border-border-subtle text-dark hover:border-brand-primary/50 hover:text-brand-primary hover:bg-surface-soft transition-all text-center gap-1.5 cursor-pointer"
                >
                  <ActionIcon className="w-4 h-4 text-brand-primary" />
                  <span className="text-[11px] font-semibold leading-tight">{action.name}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-2 flex flex-col gap-3">
            <InstallAppButton
              variant="mobile"
              onAfterClick={() => setMobileMenuOpen(false)}
            />

            {hasPhone && (
              <a
                href={`tel:${phoneRaw}`}
                className="flex items-center justify-between p-3 rounded-xl bg-surface-white border border-border-subtle text-dark"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-brand-primary-light flex items-center justify-center text-brand-primary">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <p className="text-xs text-dark-muted font-medium">Bizi Hemen Arayın</p>
                    <p className="text-sm font-bold text-dark">{siteConfig.contact.phone}</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-brand-primary">Ücretsiz Danışma</span>
              </a>
            )}

            <Button
              variant="accent"
              size="lg"
              fullWidth
              onClick={handleScrollToQuote}
              icon={ArrowRight}
              iconPosition="right"
            >
              Hemen Teklif Al
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
