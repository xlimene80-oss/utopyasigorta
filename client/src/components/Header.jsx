import React, { useState, useEffect, useRef } from 'react';
import {
  Phone,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  ChevronDown,
  Calculator,
  AlertTriangle,
  UserCircle2,
} from 'lucide-react';
import Button from './ui/Button';
import InstallAppButton from './InstallAppButton';
import { siteConfig } from '../config/site';
import { ALLIANZ_CATEGORIES } from '../data/allianzProducts';

export default function Header({
  activeCategory,
  onSelectCategory,
  onScrollToQuote,
  onOpenCustomerPortal,
  onOpenClaimModal,
  onOpenCalculator,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const closeTimeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMegaMenuOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMegaMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  const hasPhone = Boolean(siteConfig.contact?.phone);
  const phoneRaw = siteConfig.contact?.phoneRaw || siteConfig.contact?.phone?.replace(/\D/g, '');

  const openMegaMenu = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setMegaMenuOpen(true);
  };

  const scheduleCloseMegaMenu = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => {
      setMegaMenuOpen(false);
    }, 180);
  };

  const handleCategoryPick = (categoryId) => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
    if (onSelectCategory) {
      onSelectCategory(categoryId, { scrollToProducts: true });
    }
  };

  const handleQuoteClick = (e) => {
    if (e) e.preventDefault();
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
    if (onScrollToQuote) {
      onScrollToQuote();
    } else {
      const el = document.getElementById('teklif-al');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleNavSection = (e, sectionId) => {
    if (e) e.preventDefault();
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      ref={headerRef}
      onMouseLeave={scheduleCloseMegaMenu}
      className={`
        sticky top-0 z-50 transition-all duration-300
        ${
          scrolled || megaMenuOpen
            ? 'bg-surface-white/98 backdrop-blur-md shadow-warm-sm border-b border-border-subtle'
            : 'bg-cream/95 backdrop-blur-md border-b border-border-subtle/70'
        }
      `}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 lg:h-20 gap-3">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setMegaMenuOpen(false);
              setMobileMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group flex items-center gap-2.5 sm:gap-3 shrink-0"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-brand-primary-light flex items-center justify-center border border-brand-primary/20 text-brand-primary group-hover:scale-105 transition-transform duration-300">
              <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2]" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-dark flex items-center leading-none">
                {siteConfig.agency?.shortName || 'Ütopya'}
                <span className="text-brand-primary ml-0.5">.</span>
                <span className="text-sm sm:text-base font-sans font-normal text-dark-muted ml-1.5">
                  Sigorta
                </span>
              </span>
              {siteConfig.agency?.tagline && (
                <span className="text-[10px] tracking-wider uppercase font-semibold text-brand-primary mt-0.5">
                  {siteConfig.agency.tagline}
                </span>
              )}
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-7" aria-label="Ana Menü">
            {/* Allianz-style Ürünler Mega Menu Trigger */}
            <button
              type="button"
              onMouseEnter={openMegaMenu}
              onClick={() => setMegaMenuOpen((prev) => !prev)}
              aria-expanded={megaMenuOpen}
              className={`inline-flex items-center gap-1.5 text-sm font-semibold py-2 transition-colors cursor-pointer relative ${
                megaMenuOpen
                  ? 'text-brand-primary after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-brand-primary'
                  : 'text-dark/90 hover:text-brand-primary'
              }`}
            >
              <span>Ürünler</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  megaMenuOpen ? 'rotate-180 text-brand-primary' : 'text-dark-muted'
                }`}
              />
            </button>

            <a
              href="#neden-utopya"
              onClick={(e) => handleNavSection(e, 'neden-utopya')}
              className="text-sm font-medium text-dark/85 hover:text-brand-primary transition-colors py-2"
            >
              Neden Ütopya
            </a>

            <button
              type="button"
              onClick={() => {
                setMegaMenuOpen(false);
                if (onOpenClaimModal) onOpenClaimModal();
              }}
              className="text-sm font-medium text-dark/85 hover:text-brand-primary transition-colors py-2 cursor-pointer"
            >
              Hasar Bildir
            </button>

            <button
              type="button"
              onClick={() => {
                setMegaMenuOpen(false);
                if (onOpenCalculator) onOpenCalculator();
              }}
              className="text-sm font-medium text-dark/85 hover:text-brand-primary transition-colors py-2 cursor-pointer"
            >
              Prim Hesapla
            </button>

            <a
              href="#sss"
              onClick={(e) => handleNavSection(e, 'sss')}
              className="text-sm font-medium text-dark/85 hover:text-brand-primary transition-colors py-2"
            >
              SSS
            </a>

            <a
              href="#iletisim"
              onClick={(e) => handleNavSection(e, 'iletisim')}
              className="text-sm font-medium text-dark/85 hover:text-brand-primary transition-colors py-2"
            >
              İletişim
            </a>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Desktop Customer Portal */}
            <button
              type="button"
              onClick={() => {
                setMegaMenuOpen(false);
                if (onOpenCustomerPortal) onOpenCustomerPortal();
              }}
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-border-subtle bg-surface-white hover:border-brand-primary/40 hover:text-brand-primary text-xs font-semibold text-dark transition-all cursor-pointer"
            >
              <UserCircle2 className="w-4 h-4 text-brand-primary" />
              <span>Online İşlemler</span>
            </button>

            {/* Desktop Phone */}
            {hasPhone && (
              <a
                href={`tel:${phoneRaw}`}
                className="hidden md:flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-dark hover:text-brand-primary hover:bg-surface-soft transition-all duration-200 group"
              >
                <div className="w-8 h-8 rounded-lg bg-surface-white border border-border-subtle flex items-center justify-center text-brand-primary group-hover:border-brand-primary/40 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="hidden xl:flex flex-col text-left">
                  <span className="text-[10px] font-semibold text-dark-muted leading-tight">
                    Müşteri Hattı
                  </span>
                  <span className="text-xs font-bold text-dark tracking-wide">
                    {siteConfig.contact.phone}
                  </span>
                </div>
              </a>
            )}

            {/* Primary CTA: Hızlı Teklif Al (visible on all screen sizes) */}
            <Button
              variant="accent"
              size="sm"
              onClick={handleQuoteClick}
              icon={ArrowRight}
              iconPosition="right"
              className="rounded-xl shadow-warm-sm sm:px-5 sm:py-2.5 sm:text-sm font-semibold"
            >
              Teklif Al
            </Button>

            {/* Mobile / Tablet Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Menüyü Kapat' : 'Menüyü Aç'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden w-10 h-10 rounded-xl bg-surface-white border border-border-subtle flex items-center justify-center text-dark hover:text-brand-primary hover:border-brand-primary/40 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* ALLIANZ-STYLE HORIZONTAL MEGA MENU BAR (Desktop Dropdown under "Ürünler") */}
      {megaMenuOpen && (
        <div
          onMouseEnter={openMegaMenu}
          onMouseLeave={scheduleCloseMegaMenu}
          className="hidden lg:block w-full bg-[#F2F7F6] border-t border-border-subtle shadow-warm-lg"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
            <div className="grid grid-cols-5 gap-x-6 gap-y-4">
              {ALLIANZ_CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryPick(cat.id)}
                    className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer ${
                      isActive
                        ? 'bg-surface-white text-brand-primary shadow-warm-xs border border-brand-primary/25'
                        : 'text-dark hover:bg-surface-white/90 hover:text-brand-primary border border-transparent'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? 'bg-brand-primary text-white'
                          : 'bg-surface-white text-brand-primary border border-border-subtle group-hover:border-brand-primary/30'
                      }`}
                    >
                      <Icon className="w-4.5 h-4.5 stroke-[1.8]" />
                    </div>
                    <span className="text-sm font-semibold leading-snug">{cat.name}</span>
                  </button>
                );
              })}

              {/* Quick action tile filling the grid nicely */}
              <button
                type="button"
                onClick={() => handleCategoryPick('all')}
                className="col-span-2 flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-brand-primary text-white hover:bg-brand-primary-hover transition-all cursor-pointer shadow-warm-xs"
              >
                <div className="text-left">
                  <span className="block text-xs font-bold uppercase tracking-wider text-white/80">
                    Allianz Yetkili Acentesi
                  </span>
                  <span className="block text-sm font-semibold">
                    Tüm Sigorta Ürünlerini İncele
                  </span>
                </div>
                <ArrowRight className="w-4.5 h-4.5 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MOBILE / TABLET DRAWER MENU */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface-white border-t border-border-subtle shadow-warm-lg max-h-[82vh] overflow-y-auto">
          <div className="px-4 py-5 space-y-5">
            {/* Allianz 8 Product Categories Grid */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">
                  Sigorta Ürünlerimiz
                </span>
                <button
                  type="button"
                  onClick={() => handleCategoryPick('all')}
                  className="text-xs font-semibold text-brand-primary hover:underline cursor-pointer"
                >
                  Tümünü Gör
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {ALLIANZ_CATEGORIES.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleCategoryPick(cat.id)}
                      className="flex items-center gap-2.5 p-2.5 rounded-xl bg-surface-soft/70 hover:bg-brand-primary-light text-left transition-colors cursor-pointer border border-border-subtle/70"
                    >
                      <Icon className="w-4 h-4 text-brand-primary shrink-0" />
                      <span className="text-xs font-semibold text-dark leading-tight">
                        {cat.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Online Services */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border-subtle">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenClaimModal) onOpenClaimModal();
                }}
                className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl bg-surface-soft text-dark hover:text-brand-primary text-xs font-semibold cursor-pointer"
              >
                <AlertTriangle className="w-4 h-4 text-brand-accent" />
                <span>Hasar Bildir</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenCalculator) onOpenCalculator();
                }}
                className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl bg-surface-soft text-dark hover:text-brand-primary text-xs font-semibold cursor-pointer"
              >
                <Calculator className="w-4 h-4 text-brand-primary" />
                <span>Prim Hesapla</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenCustomerPortal) onOpenCustomerPortal();
                }}
                className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl bg-surface-soft text-dark hover:text-brand-primary text-xs font-semibold cursor-pointer"
              >
                <UserCircle2 className="w-4 h-4 text-brand-primary" />
                <span>Online İşlem</span>
              </button>
            </div>

            {/* Section Links */}
            <div className="flex flex-wrap gap-2 pt-2 border-t border-border-subtle">
              <a
                href="#neden-utopya"
                onClick={(e) => handleNavSection(e, 'neden-utopya')}
                className="px-3 py-2 rounded-lg text-xs font-semibold text-dark bg-cream border border-border-subtle"
              >
                Neden Ütopya
              </a>
              <a
                href="#sss"
                onClick={(e) => handleNavSection(e, 'sss')}
                className="px-3 py-2 rounded-lg text-xs font-semibold text-dark bg-cream border border-border-subtle"
              >
                Sıkça Sorulan Sorular
              </a>
              <a
                href="#iletisim"
                onClick={(e) => handleNavSection(e, 'iletisim')}
                className="px-3 py-2 rounded-lg text-xs font-semibold text-dark bg-cream border border-border-subtle"
              >
                İletişim & Ofis
              </a>
            </div>

            {/* Phone + Quote CTA */}
            <div className="flex flex-col sm:flex-row gap-2.5 pt-2 border-t border-border-subtle">
              {hasPhone && (
                <a
                  href={`tel:${phoneRaw}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-surface-soft border border-border-subtle text-sm font-bold text-dark"
                >
                  <Phone className="w-4 h-4 text-brand-primary" />
                  <span>{siteConfig.contact.phone}</span>
                </a>
              )}
              <Button
                variant="accent"
                size="md"
                onClick={handleQuoteClick}
                icon={ArrowRight}
                iconPosition="right"
                className="flex-1"
              >
                Hızlı Teklif Al
              </Button>
            </div>

            {/* PWA Install Card in Mobile Drawer */}
            <div className="pt-1">
              <InstallAppButton variant="mobile" />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
