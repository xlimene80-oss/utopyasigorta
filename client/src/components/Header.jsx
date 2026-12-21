import React, { useState, useEffect, useRef } from 'react';
import {
  Phone,
  MessageCircle,
  Menu,
  X,
  ArrowRight,
  ChevronDown,
  Calculator,
  FileCheck2,
  ShieldCheck,
  Share2,
  UserCheck,
} from 'lucide-react';
import Button from './ui/Button';
import BrandLogo from './BrandLogo';
import InstallAppButton from './InstallAppButton';
import { useSiteSettings, normalizeTelHref, normalizeWhatsAppDigits } from '../context/SiteSettingsContext';

export default function Header({
  onScrollToQuote,
  onOpenClaimModal,
  onOpenCalculator,
}) {
  const { settings } = useSiteSettings();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const phone = (settings.phone || '0541 507 88 90').trim();
  const telHref = normalizeTelHref(phone);
  const hasPhone = Boolean(phone && telHref);

  const whatsappDigits = normalizeWhatsAppDigits(settings.whatsapp || '905415078890');
  const hasWhatsapp = Boolean(whatsappDigits);
  const whatsappUrl = hasWhatsapp
    ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
        'Merhaba Volkan Bey, web siteniz üzerinden ulaşıyorum. AgeSA BES, Hayat ve Sağlık ürünleri hakkında bilgi almak istiyorum.'
      )}`
    : '';

  const instagramUrl =
    (settings.instagramUrl || '').trim() ||
    'https://www.instagram.com/danismanimvolkanozkanli/';

  const handleQuoteClick = (e) => {
    if (e) e.preventDefault();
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
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      ref={headerRef}
      className={`
        sticky top-0 z-50 w-full transition-all duration-300 bg-[#FFFFFF]/98 backdrop-blur-md
        ${
          scrolled
            ? 'shadow-warm-sm border-b border-border-subtle'
            : 'border-b border-border-subtle/85'
        }
      `}
    >
      <div className="max-w-7xl mx-auto pl-3 pr-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between flex-nowrap min-h-[70px] sm:min-h-[78px] lg:min-h-[86px] py-2 gap-2 sm:gap-3">
          {/* LEFT: Volkan Özkanlı Horizontal Logo (180-210px) */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="shrink-0 flex items-center rounded-xl focus-visible:outline-[#00A8B5]"
            title="Volkan Özkanlı Sigorta Aracılık Hizmetleri"
          >
            <BrandLogo theme="dark" customLogoUrl={settings.customLogoUrl} compact />
          </a>

          {/* CENTER: Single-Row Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-4 min-w-0"
            aria-label="Ana Menü"
          >
            <a
              href="#hakkimizda"
              onClick={(e) => handleNavSection(e, 'hakkimizda')}
              className="text-sm font-medium text-[#0B1F41] hover:text-[#00A8B5] transition-colors py-2 whitespace-nowrap"
            >
              Danışmanınız
            </a>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenCalculator) onOpenCalculator();
              }}
              className="text-sm font-medium text-[#0B1F41] hover:text-[#00A8B5] transition-colors py-2 cursor-pointer whitespace-nowrap"
            >
              BES Simülasyonu
            </button>

            <a
              href="#sss"
              onClick={(e) => handleNavSection(e, 'sss')}
              className="text-sm font-medium text-[#0B1F41] hover:text-[#00A8B5] transition-colors py-2 whitespace-nowrap"
            >
              SSS
            </a>

            <a
              href="#iletisim"
              onClick={(e) => handleNavSection(e, 'iletisim')}
              className="text-sm font-medium text-[#0B1F41] hover:text-[#00A8B5] transition-colors py-2 whitespace-nowrap"
            >
              İletişim
            </a>

            <a
              href="#kampanyalar"
              onClick={(e) => handleNavSection(e, 'kampanyalar')}
              className="text-sm font-medium text-[#0B1F41] hover:text-[#00A8B5] transition-colors py-2 whitespace-nowrap"
            >
              Kampanyalar
            </a>
          </nav>

          {/* RIGHT: Contact + Social + PWA Install + Coral Quote CTA + Hamburger */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {hasPhone && (
              <a
                href={`tel:${telHref}`}
                className="hidden xl:inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#F8FAFC] hover:bg-[#E6F7F8] border border-border-subtle text-xs font-bold text-[#0B1F41] transition-colors whitespace-nowrap"
                title={`Hemen Ara: ${phone}`}
              >
                <Phone className="w-3.5 h-3.5 text-[#00A8B5] shrink-0" />
                <span>{phone}</span>
              </a>
            )}

            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex w-9 h-9 rounded-xl bg-[#F8FAFC] hover:bg-[#FFF1EE] border border-border-subtle items-center justify-center text-[#0B1F41] hover:text-[#FF5A36] transition-colors"
              title="Instagram: @danismanimvolkanozkanli"
              aria-label="Instagram sayfamız"
            >
              <Share2 className="w-4 h-4" />
            </a>

            <InstallAppButton variant="header" className="hidden lg:inline-flex" />

            <a
              href="/online-islemler"
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                window.history.pushState(null, '', '/online-islemler');
                window.dispatchEvent(new HashChangeEvent('hashchange'));
              }}
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#E6F7F8] hover:bg-[#00A8B5] text-[#0B1F41] hover:text-white border border-[#00A8B5]/40 text-xs font-bold transition-all whitespace-nowrap shadow-warm-xs"
            >
              <UserCheck className="w-3.5 h-3.5 shrink-0" />
              <span>Online İşlemler</span>
            </a>

            <Button
              variant="accent"
              size="sm"
              onClick={handleQuoteClick}
              icon={ArrowRight}
              iconPosition="right"
              className="hidden lg:inline-flex rounded-xl px-4 py-2 text-xs font-bold whitespace-nowrap shadow-warm-xs"
            >
              Hızlı Teklif Al
            </Button>

            {/* Mobile & Tablet Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Menüyü Kapat' : 'Menüyü Aç'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden w-11 h-11 rounded-xl bg-[#F8FAFC] border border-border-subtle flex items-center justify-center text-[#0B1F41] hover:bg-[#E6F7F8] active:scale-95 transition-all cursor-pointer shrink-0"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET DRAWER MENU */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FFFFFF] border-t border-border-subtle shadow-warm-lg max-h-[82vh] overflow-y-auto">
          <div className="px-4 py-4 sm:px-6 space-y-4">
            <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#0B1F41] text-white text-xs">
              <span className="inline-flex items-center gap-1.5 font-bold">
                <ShieldCheck className="w-4 h-4 text-[#00A8B5]" />
                <span>AgeSA Hayat ve Emeklilik Yetkili Acentesi</span>
              </span>
              <span className="text-[11px] text-white/75 font-mono">
                Levha: {settings.seddkLevhaNo || 'G231116-BKID'}
              </span>
            </div>

            <InstallAppButton
              variant="mobile"
              onAfterClick={() => setMobileMenuOpen(false)}
            />

            <a
              href="/online-islemler"
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                window.history.pushState(null, '', '/online-islemler');
                window.dispatchEvent(new HashChangeEvent('hashchange'));
              }}
              className="w-full min-h-[48px] flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#00A8B5] hover:bg-[#008C97] text-white text-sm font-bold shadow-warm-sm transition-colors"
            >
              <UserCheck className="w-4 h-4 shrink-0" />
              <span>Online İşlemler (Müşteri Girişi)</span>
            </a>

            {/* Quick Navigation Links */}
            <div className="space-y-2">
              <a
                href="#hakkimizda"
                onClick={(e) => handleNavSection(e, 'hakkimizda')}
                className="flex items-center gap-2.5 p-2.5 min-h-[44px] rounded-xl bg-[#F8FAFC] hover:bg-[#E6F7F8] text-left transition-colors cursor-pointer border border-border-subtle"
              >
                <span className="text-xs font-semibold text-[#0B1F41] leading-tight">Danışmanınız</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenCalculator) onOpenCalculator();
                }}
                className="flex items-center gap-2.5 p-2.5 min-h-[44px] rounded-xl bg-[#F8FAFC] hover:bg-[#E6F7F8] text-left transition-colors cursor-pointer border border-border-subtle"
              >
                <Calculator className="w-4 h-4 text-[#00A8B5] shrink-0" />
                <span className="text-xs font-semibold text-[#0B1F41] leading-tight">BES Birikim Simülasyonu</span>
              </button>
              <a
                href="#sss"
                onClick={(e) => handleNavSection(e, 'sss')}
                className="flex items-center gap-2.5 p-2.5 min-h-[44px] rounded-xl bg-[#F8FAFC] hover:bg-[#E6F7F8] text-left transition-colors cursor-pointer border border-border-subtle"
              >
                <span className="text-xs font-semibold text-[#0B1F41] leading-tight">SSS</span>
              </a>
              <a
                href="#iletisim"
                onClick={(e) => handleNavSection(e, 'iletisim')}
                className="flex items-center gap-2.5 p-2.5 min-h-[44px] rounded-xl bg-[#F8FAFC] hover:bg-[#E6F7F8] text-left transition-colors cursor-pointer border border-border-subtle"
              >
                <span className="text-xs font-semibold text-[#0B1F41] leading-tight">İletişim</span>
              </a>
              <a
                href="#kampanyalar"
                onClick={(e) => handleNavSection(e, 'kampanyalar')}
                className="flex items-center gap-2.5 p-2.5 min-h-[44px] rounded-xl bg-[#F8FAFC] hover:bg-[#E6F7F8] text-left transition-colors cursor-pointer border border-border-subtle"
              >
                <span className="text-xs font-semibold text-[#0B1F41] leading-tight">Kampanyalar</span>
              </a>
            </div>

            {/* Quick Tools */}
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border-subtle">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenCalculator) onOpenCalculator();
                }}
                className="flex items-center justify-center gap-2 p-2.5 min-h-[46px] rounded-xl bg-[#F8FAFC] text-[#0B1F41] hover:text-[#00A8B5] text-xs font-semibold cursor-pointer border border-border-subtle"
              >
                <Calculator className="w-4 h-4 text-[#00A8B5]" />
                <span>BES Simülasyonu</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenClaimModal) onOpenClaimModal();
                }}
                className="flex items-center justify-center gap-2 p-2.5 min-h-[46px] rounded-xl bg-[#F8FAFC] text-[#0B1F41] hover:text-[#00A8B5] text-xs font-semibold cursor-pointer border border-border-subtle"
              >
                <FileCheck2 className="w-4 h-4 text-[#FF5A36]" />
                <span>Poliçe &amp; Fon Destek</span>
              </button>
            </div>

            {/* Section & Instagram Links */}
            <div className="flex flex-wrap gap-2 pt-2 border-t border-border-subtle">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-2 min-h-[40px] inline-flex items-center gap-1.5 rounded-lg text-xs font-semibold text-[#0B1F41] bg-[#FFF1EE] border border-[#FF5A36]/25"
              >
                <Share2 className="w-3.5 h-3.5 text-[#FF5A36]" />
                <span>Instagram</span>
              </a>
            </div>

            {/* Phone + WhatsApp + Quote CTA */}
            <div className="flex flex-col sm:flex-row gap-2.5 pt-2 border-t border-border-subtle">
              {hasPhone && (
                <a
                  href={`tel:${telHref}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 min-h-[44px] rounded-xl bg-[#F8FAFC] border border-border-subtle text-sm font-bold text-[#0B1F41]"
                >
                  <Phone className="w-4 h-4 text-[#00A8B5]" />
                  <span>{phone}</span>
                </a>
              )}
              {hasWhatsapp && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 min-h-[44px] rounded-xl bg-[#E6F7F8] border border-[#00A8B5]/35 text-sm font-bold text-[#0B1F41]"
                >
                  <MessageCircle className="w-4 h-4 text-[#00A8B5]" />
                  <span>WhatsApp</span>
                </a>
              )}
              <Button
                variant="accent"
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
