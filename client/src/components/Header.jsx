import React, { useState, useEffect, useRef } from 'react';
import {
  Phone,
  MessageCircle,
  Menu,
  X,
  ArrowRight,
  ChevronDown,
  Calculator,
  AlertTriangle,
  UserCircle2,
} from 'lucide-react';
import Button from './ui/Button';
import AllianzLogo from './AllianzLogo';
import InstallAppButton from './InstallAppButton';
import { ALLIANZ_CATEGORIES } from '../data/allianzProducts';
import {
  useSiteSettings,
  normalizeTelHref,
  normalizeWhatsAppDigits,
} from '../context/SiteSettingsContext';

export default function Header({
  activeCategory,
  onSelectCategory,
  onScrollToQuote,
  onOpenCustomerPortal,
  onOpenClaimModal,
  onOpenCalculator,
}) {
  const { settings } = useSiteSettings();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const closeTimeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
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

  const phone = (settings.phone || '').trim();
  const telHref = normalizeTelHref(phone);
  const hasPhone = Boolean(phone && telHref);

  const whatsappDigits = normalizeWhatsAppDigits(settings.whatsapp || '');
  const hasWhatsapp = Boolean(whatsappDigits);
  const whatsappUrl = hasWhatsapp
    ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
        'Merhaba Ütopya Sigorta, Allianz sigorta ürünleri hakkında bilgi ve teklif alabilir miyim?'
      )}`
    : '';

  const utopyaLogoSrc = settings.customLogoUrl || '/images/utopya-logo.png';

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
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
        sticky top-0 z-50 w-full transition-all duration-300 bg-[#FFFFFF]/98 backdrop-blur-md
        ${
          scrolled || megaMenuOpen
            ? 'shadow-warm-sm border-b border-border-subtle'
            : 'border-b border-border-subtle/80'
        }
      `}
    >
      {/* Generous right padding (pr-4) ensures hamburger menu never hugs or clips on 360px phones */}
      <div className="max-w-7xl mx-auto pl-3 pr-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between flex-nowrap min-h-[68px] sm:min-h-[76px] lg:min-h-[86px] py-1.5 sm:py-2 gap-2 sm:gap-3">
          {/* LEFT: Official Allianz Vector SVG Logo (#003781, transparent bg) */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setMegaMenuOpen(false);
              setMobileMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="shrink-0 flex items-center rounded-xl focus-visible:outline-[#003781]"
            title="Ütopya Sigorta - Allianz Yetkili Acentesi"
          >
            <AllianzLogo showAgencyLabel />
          </a>

          {/* CENTER: Desktop Navigation (>= 1024px lg breakpoint; keeps 10" portrait tablets clean) */}
          <nav
            className="hidden lg:flex items-center gap-4 xl:gap-6 min-w-0"
            aria-label="Ana Menü"
          >
            <button
              type="button"
              onMouseEnter={openMegaMenu}
              onClick={() => setMegaMenuOpen((prev) => !prev)}
              aria-expanded={megaMenuOpen}
              className={`inline-flex items-center gap-1 text-[13px] xl:text-sm font-semibold py-2 transition-colors cursor-pointer relative whitespace-nowrap ${
                megaMenuOpen
                  ? 'text-[#003781] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#003781]'
                  : 'text-[#414141] hover:text-[#003781]'
              }`}
            >
              <span>Ürünler</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  megaMenuOpen ? 'rotate-180 text-[#003781]' : 'text-[#5F6670]'
                }`}
              />
            </button>

            <a
              href="#neden-utopya"
              onClick={(e) => handleNavSection(e, 'neden-utopya')}
              className="text-[13px] xl:text-sm font-medium text-[#414141] hover:text-[#003781] transition-colors py-2 whitespace-nowrap"
            >
              Hakkımızda
            </a>

            <button
              type="button"
              onClick={() => {
                setMegaMenuOpen(false);
                if (onOpenClaimModal) onOpenClaimModal();
              }}
              className="text-[13px] xl:text-sm font-medium text-[#414141] hover:text-[#003781] transition-colors py-2 cursor-pointer whitespace-nowrap"
            >
              Hasar Bildir
            </button>

            <button
              type="button"
              onClick={() => {
                setMegaMenuOpen(false);
                if (onOpenCalculator) onOpenCalculator();
              }}
              className="text-[13px] xl:text-sm font-medium text-[#414141] hover:text-[#003781] transition-colors py-2 cursor-pointer whitespace-nowrap"
            >
              Prim Hesapla
            </button>

            <a
              href="#sss"
              onClick={(e) => handleNavSection(e, 'sss')}
              className="text-[13px] xl:text-sm font-medium text-[#414141] hover:text-[#003781] transition-colors py-2 whitespace-nowrap"
            >
              SSS
            </a>

            <a
              href="#iletisim"
              onClick={(e) => handleNavSection(e, 'iletisim')}
              className="text-[13px] xl:text-sm font-medium text-[#414141] hover:text-[#003781] transition-colors py-2 whitespace-nowrap"
            >
              İletişim
            </a>
          </nav>

          {/* RIGHT: Conditional Contact + 10" Tablet/Desktop Install Button + Ütopya Logo + Hamburger */}
          <div className="flex items-center gap-2 sm:gap-2.5 lg:gap-3 shrink-0">
            {/* Conditional Phone / WhatsApp Controls (visible on 10" tablet & desktop when configured) */}
            {(hasPhone || hasWhatsapp) && (
              <div className="hidden md:flex items-center gap-1 pr-1.5 border-r border-border-subtle">
                {hasPhone && (
                  <a
                    href={`tel:${telHref}`}
                    className="inline-flex items-center gap-1.5 p-2 xl:px-2.5 xl:py-1.5 rounded-xl text-[#003781] hover:bg-brand-primary-light transition-colors"
                    title={`Telefon: ${phone}`}
                    aria-label={`Telefon: ${phone}`}
                  >
                    <Phone className="w-4 h-4 shrink-0" />
                    <span className="hidden xl:inline text-xs font-bold tracking-wide whitespace-nowrap">
                      {phone}
                    </span>
                  </a>
                )}
                {hasWhatsapp && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 p-2 2xl:px-2.5 2xl:py-1.5 rounded-xl border border-[#007AB3]/30 bg-brand-primary-light/70 hover:bg-[#007AB3] hover:text-white text-[#007AB3] text-xs font-semibold transition-colors"
                    title="WhatsApp İletişim Hattı"
                    aria-label="WhatsApp İletişim Hattı"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span className="hidden 2xl:inline">WhatsApp</span>
                  </a>
                )}
              </div>
            )}

            {/* Compact "Uygulamayı Yükle" Button on 10" Tablets (md >= 768px) & Desktop */}
            <InstallAppButton variant="header" className="hidden md:inline-flex" />

            {/* Primary Quote CTA on 10" Tablets (md+) & Desktop */}
            <Button
              variant="primary"
              size="sm"
              onClick={handleQuoteClick}
              icon={ArrowRight}
              iconPosition="right"
              className="hidden md:inline-flex rounded-xl px-3.5 py-2 text-xs font-semibold whitespace-nowrap"
            >
              Teklif Al
            </Button>

            {/* Transparent Ütopya Sigorta Agency Logo */}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setMegaMenuOpen(false);
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="shrink-0 flex items-center md:pl-2 md:border-l md:border-border-subtle/80"
              title={settings.agencyTitle || 'Ütopya Sigorta - Allianz Yetkili Acentesi'}
            >
              <img
                src={utopyaLogoSrc}
                alt="Ütopya Sigorta"
                className="h-11 sm:h-12 md:h-13 lg:h-14 w-auto max-w-[96px] sm:max-w-[120px] lg:max-w-[140px] object-contain bg-transparent"
              />
            </a>

            {/* Mobile (6" Phone) & Tablet (7" + 10" Portrait < 1024px) Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Menüyü Kapat' : 'Menüyü Aç'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden w-11 h-11 rounded-xl bg-[#FFFFFF] border border-[#003781]/25 flex items-center justify-center text-[#003781] hover:bg-brand-primary-light active:scale-95 transition-all cursor-pointer shrink-0 shadow-warm-xs"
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
          className="hidden lg:block w-full bg-[#F4F7FA] border-t border-border-subtle shadow-warm-lg"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
            <div className="grid grid-cols-5 gap-x-5 gap-y-3.5">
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
                        ? 'bg-[#FFFFFF] text-[#003781] shadow-warm-xs border border-[#003781]/30'
                        : 'text-[#414141] hover:bg-[#FFFFFF] hover:text-[#003781] border border-transparent'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? 'bg-[#003781] text-white'
                          : 'bg-[#FFFFFF] text-[#003781] border border-border-subtle group-hover:border-[#003781]/30'
                      }`}
                    >
                      <Icon className="w-4.5 h-4.5 stroke-[1.8]" />
                    </div>
                    <span className="text-sm font-semibold leading-snug">{cat.name}</span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => handleCategoryPick('all')}
                className="col-span-2 flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#003781] text-white hover:bg-[#002860] transition-all cursor-pointer shadow-warm-xs"
              >
                <div className="text-left">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-white/80">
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

      {/* MOBILE (6") & TABLET (7" / 10" Portrait) DRAWER MENU */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FFFFFF] border-t border-border-subtle shadow-warm-lg max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-4 sm:px-6 space-y-4">
            {/* TOP OF DRAWER: Always-Visible Prominent PWA Install Card */}
            <InstallAppButton
              variant="mobile"
              onAfterClick={() => setMobileMenuOpen(false)}
            />

            {/* Allianz Product Categories Grid */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#003781]">
                  Allianz Sigorta Branşları
                </span>
                <button
                  type="button"
                  onClick={() => handleCategoryPick('all')}
                  className="text-xs font-semibold text-[#007AB3] hover:underline cursor-pointer"
                >
                  Tümünü Gör (10)
                </button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {ALLIANZ_CATEGORIES.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleCategoryPick(cat.id)}
                      className="flex items-center gap-2 p-2.5 min-h-[44px] rounded-xl bg-[#F4F7FA] hover:bg-brand-primary-light text-left transition-colors cursor-pointer border border-border-subtle/80"
                    >
                      <Icon className="w-4 h-4 text-[#003781] shrink-0" />
                      <span className="text-xs font-semibold text-[#414141] leading-tight">
                        {cat.shortName || cat.name}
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
                className="flex flex-col items-center justify-center gap-1 p-2.5 min-h-[56px] rounded-xl bg-[#F4F7FA] text-[#414141] hover:text-[#003781] text-xs font-semibold cursor-pointer"
              >
                <AlertTriangle className="w-4 h-4 text-[#007AB3]" />
                <span>Hasar Bildir</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenCalculator) onOpenCalculator();
                }}
                className="flex flex-col items-center justify-center gap-1 p-2.5 min-h-[56px] rounded-xl bg-[#F4F7FA] text-[#414141] hover:text-[#003781] text-xs font-semibold cursor-pointer"
              >
                <Calculator className="w-4 h-4 text-[#003781]" />
                <span>Prim Hesapla</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenCustomerPortal) onOpenCustomerPortal();
                }}
                className="flex flex-col items-center justify-center gap-1 p-2.5 min-h-[56px] rounded-xl bg-[#F4F7FA] text-[#414141] hover:text-[#003781] text-xs font-semibold cursor-pointer"
              >
                <UserCircle2 className="w-4 h-4 text-[#003781]" />
                <span>Online İşlem</span>
              </button>
            </div>

            {/* Section Links */}
            <div className="flex flex-wrap gap-2 pt-2 border-t border-border-subtle">
              <a
                href="#neden-utopya"
                onClick={(e) => handleNavSection(e, 'neden-utopya')}
                className="px-3 py-2 min-h-[40px] inline-flex items-center rounded-lg text-xs font-semibold text-[#414141] bg-[#F4F7FA] border border-border-subtle"
              >
                Hakkımızda
              </a>
              <a
                href="#sss"
                onClick={(e) => handleNavSection(e, 'sss')}
                className="px-3 py-2 min-h-[40px] inline-flex items-center rounded-lg text-xs font-semibold text-[#414141] bg-[#F4F7FA] border border-border-subtle"
              >
                Sıkça Sorulan Sorular
              </a>
              <a
                href="#iletisim"
                onClick={(e) => handleNavSection(e, 'iletisim')}
                className="px-3 py-2 min-h-[40px] inline-flex items-center rounded-lg text-xs font-semibold text-[#414141] bg-[#F4F7FA] border border-border-subtle"
              >
                İletişim
              </a>
            </div>

            {/* Conditional Phone / WhatsApp + Quote CTA */}
            <div className="flex flex-col sm:flex-row gap-2.5 pt-2 border-t border-border-subtle">
              {hasPhone && (
                <a
                  href={`tel:${telHref}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 min-h-[44px] rounded-xl bg-[#F4F7FA] border border-border-subtle text-sm font-bold text-[#003781]"
                >
                  <Phone className="w-4 h-4 text-[#003781]" />
                  <span>{phone}</span>
                </a>
              )}
              {hasWhatsapp && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 min-h-[44px] rounded-xl bg-brand-primary-light border border-[#007AB3]/30 text-sm font-bold text-[#007AB3]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              )}
              <Button
                variant="primary"
                size="md"
                onClick={handleQuoteClick}
                icon={ArrowRight}
                iconPosition="right"
                className="flex-1 min-h-[44px]"
              >
                Hızlı Teklif Al
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
