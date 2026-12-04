import React from 'react';
import {
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUp,
  FileText,
  Lock,
  Cookie,
  Award,
  MessageCircle,
} from 'lucide-react';
import { siteConfig } from '../config/site';
import { ALLIANZ_CATEGORIES } from '../data/allianzProducts';
import InstallAppButton from './InstallAppButton';
import AllianzLogo from './AllianzLogo';
import {
  useSiteSettings,
  normalizeTelHref,
  normalizeWhatsAppDigits,
} from '../context/SiteSettingsContext';

export default function Footer({
  onOpenAdmin,
  onOpenKvkk,
  onOpenCookiePreferences,
  onSelectCategory,
  onScrollToQuote,
  onOpenCustomerPortal,
  onOpenClaimModal,
  onOpenCalculator,
}) {
  const { settings } = useSiteSettings();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Yalnızca resmi Allianz şirketleri
  const partnerCompanies = siteConfig.partnerCompanies;

  const agencyTitle = settings.agencyTitle || siteConfig.agency.title;
  const legalTitle = settings.legalName || agencyTitle;
  const utopyaLogoSrc = settings.customLogoUrl || '/images/utopya-logo.png';

  const phone = (settings.phone || '').trim();
  const telHref = normalizeTelHref(phone);
  const hasPhone = Boolean(phone && telHref);

  const whatsappDigits = normalizeWhatsAppDigits(settings.whatsapp || '');
  const hasWhatsapp = Boolean(whatsappDigits);

  const email = (settings.email || '').trim();
  const hasEmail = Boolean(email);

  const address = (settings.address || '').trim();
  const hasAddress = Boolean(address);

  const levhaNo = (settings.seddkLevhaNo || '').trim();
  const mersisNo = (settings.mersisNo || '').trim();
  const agentCode = (settings.allianzAgentCode || '').trim();
  const saikStatus = (settings.saikStatus || '').trim();
  const segemStaff = Array.isArray(settings.segemStaff)
    ? settings.segemStaff.filter((s) => s.fullName || s.segemNo)
    : [];

  const hasCredentials = Boolean(
    levhaNo || mersisNo || agentCode || saikStatus || segemStaff.length > 0
  );

  const hasWeekday = Boolean((settings.workingHoursWeekday || '').trim());
  const hasSunday = Boolean((settings.workingHoursSunday || '').trim());
  const hasEmergency = Boolean((settings.workingHoursEmergency || '').trim());
  const hasWorkingHours = hasWeekday || hasSunday || hasEmergency;

  return (
    <footer className="bg-[#FFFFFF] border-t border-border-subtle pt-12 pb-20 md:pb-12 text-[#414141]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Authorized Allianz Companies Strip (Sadece Allianz) */}
        <div className="pb-10 border-b border-border-subtle text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#5F6670]">
            Yetkili Acentesi Olduğumuz Sigorta Şirketleri
          </span>
          <div className="flex flex-wrap items-center justify-center gap-3 max-w-3xl mx-auto">
            {partnerCompanies.map((name) => (
              <span
                key={name}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-primary-light border border-[#003781]/20 text-xs sm:text-sm font-bold text-[#003781]"
              >
                <ShieldCheck className="w-4 h-4 text-[#007AB3]" />
                <span>{name}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Middle: Grid Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 py-12">
          {/* Col 1 & 2: Brand & Conditional Agency Legal Info */}
          <div className="lg:col-span-2 space-y-4 text-left">
            <div className="flex flex-wrap items-center gap-4">
              <AllianzLogo showAgencyLabel compact />
              <div className="h-10 w-px bg-border-subtle hidden sm:block" />
              <img
                src={utopyaLogoSrc}
                alt="Ütopya Sigorta"
                className="h-14 w-auto object-contain bg-transparent"
              />
            </div>

            <div className="space-y-1.5 pt-1">
              <p className="text-sm font-bold text-[#003781]">{legalTitle}</p>
              <p className="text-xs sm:text-sm text-[#414141] leading-relaxed max-w-sm">
                Allianz Sigorta A.Ş. ve Allianz Yaşam ve Emeklilik A.Ş. ürünlerinde şeffaf,
                güvenilir ve birebir sigorta danışmanlığı.
              </p>
            </div>

            {/* Compact PWA App Install Trigger */}
            <div className="pt-1">
              <InstallAppButton variant="desktop" />
            </div>

            {/* Conditional Official Credentials (Hidden until entered in Admin Panel) */}
            {hasCredentials && (
              <div className="pt-2 space-y-1.5 text-xs text-[#414141] bg-[#F4F7FA] p-3.5 rounded-xl border border-border-subtle max-w-md">
                <p className="font-bold text-[#003781] flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-[#007AB3]" />
                  <span>Resmi Yetki & Sicil Bilgileri</span>
                </p>
                {levhaNo && <p>SEDDK Levha No: <strong>{levhaNo}</strong></p>}
                {agentCode && <p>Allianz Bayi Kodu: <strong>{agentCode}</strong></p>}
                {mersisNo && <p>MERSİS No: <strong>{mersisNo}</strong></p>}
                {saikStatus && <p>{saikStatus}</p>}
                {segemStaff.length > 0 && (
                  <div className="pt-1.5 mt-1.5 border-t border-border-subtle space-y-1">
                    <p className="font-semibold text-[#003781] flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-[#007AB3]" />
                      <span>SEGEM Teknik Personel:</span>
                    </p>
                    {segemStaff.map((person) => (
                      <p key={person.id || person.fullName} className="text-[11px] text-[#414141]">
                        {person.fullName}
                        {person.role ? ` (${person.role})` : ''}
                        {person.segemNo ? ` — SEGEM: ${person.segemNo}` : ''}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Col 3: Allianz 8 Product Categories */}
          <div className="space-y-3 text-left">
            <h4 className="font-bold text-[#003781] text-base">Allianz Ürünlerimiz</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#414141]">
              {ALLIANZ_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => {
                      if (onSelectCategory) onSelectCategory(cat.id, { scrollToProducts: true });
                    }}
                    className="hover:text-[#003781] transition-colors cursor-pointer text-left"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Corporate & Online Services */}
          <div className="space-y-3 text-left">
            <h4 className="font-bold text-[#003781] text-base">Kurumsal & Online</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#414141]">
              <li>
                <a href="#neden-utopya" className="hover:text-[#003781] transition-colors">
                  Hakkımızda
                </a>
              </li>
              <li>
                <a href="#sss" className="hover:text-[#003781] transition-colors">
                  Sıkça Sorulan Sorular
                </a>
              </li>
              <li>
                <a href="#iletisim" className="hover:text-[#003781] transition-colors">
                  İletişim
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    if (onScrollToQuote) onScrollToQuote();
                  }}
                  className="hover:text-[#003781] transition-colors cursor-pointer text-left"
                >
                  Hızlı Teklif Al
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    if (onOpenCustomerPortal) onOpenCustomerPortal();
                  }}
                  className="hover:text-[#003781] transition-colors cursor-pointer text-left"
                >
                  Online Müşteri İşlemleri
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    if (onOpenClaimModal) onOpenClaimModal();
                  }}
                  className="hover:text-[#003781] transition-colors cursor-pointer text-left"
                >
                  Online Hasar Bildirimi
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    if (onOpenCalculator) onOpenCalculator();
                  }}
                  className="hover:text-[#003781] transition-colors cursor-pointer text-left"
                >
                  Prim Hesaplama Aracı
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    if (onOpenKvkk) onOpenKvkk();
                  }}
                  className="hover:text-[#003781] transition-colors cursor-pointer text-left"
                >
                  KVKK Aydınlatma Metni
                </button>
              </li>
              <li>
                <a
                  href="#/cerez-politikasi"
                  className="hover:text-[#003781] transition-colors cursor-pointer text-left inline-block"
                >
                  Çerez Politikası
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Conditional Contact & Working Hours */}
          <div className="space-y-3 text-left">
            <h4 className="font-bold text-[#003781] text-base">İletişim & Mesai</h4>
            <div className="space-y-2.5 text-xs sm:text-sm text-[#414141]">
              {hasPhone && (
                <a
                  href={`tel:${telHref}`}
                  className="flex items-center gap-2.5 hover:text-[#003781] transition-colors font-semibold text-[#003781]"
                >
                  <div className="w-8 h-8 rounded-lg bg-brand-primary-light border border-[#003781]/15 flex items-center justify-center text-[#003781] shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span>{phone}</span>
                </a>
              )}

              {hasWhatsapp && (
                <a
                  href={`https://wa.me/${whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-[#007AB3] transition-colors font-semibold text-[#414141]"
                >
                  <div className="w-8 h-8 rounded-lg bg-brand-primary-light border border-[#007AB3]/20 flex items-center justify-center text-[#007AB3] shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <span>WhatsApp Destek Hattı</span>
                </a>
              )}

              {hasEmail && (
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-2.5 hover:text-[#003781] transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#F4F7FA] border border-border-subtle flex items-center justify-center text-[#003781] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="break-all">{email}</span>
                </a>
              )}

              {hasAddress && (
                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#F4F7FA] border border-border-subtle flex items-center justify-center text-[#003781] shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="leading-snug">{address}</span>
                </div>
              )}

              {hasWorkingHours && (
                <div className="pt-2 border-t border-border-subtle flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-brand-primary-light flex items-center justify-center text-[#003781] shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div className="text-xs space-y-0.5">
                    {hasWeekday && (
                      <p className="font-semibold text-[#414141]">{settings.workingHoursWeekday}</p>
                    )}
                    {hasSunday && <p className="text-[#5F6670]">{settings.workingHoursSunday}</p>}
                    {hasEmergency && (
                      <p className="text-[#007AB3] font-semibold pt-0.5">
                        {settings.workingHoursEmergency}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5F6670]">
          <p>
            © {new Date().getFullYear()} {legalTitle}. Tüm hakları saklıdır.
          </p>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={onOpenCookiePreferences}
              className="flex items-center gap-1.5 text-[#5F6670] hover:text-[#003781] transition-colors cursor-pointer"
            >
              <Cookie className="w-3.5 h-3.5 text-[#007AB3]" />
              <span>Çerez Tercihleri</span>
            </button>

            <button
              type="button"
              onClick={onOpenAdmin}
              className="flex items-center gap-1.5 text-[#5F6670] hover:text-[#003781] transition-colors cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5 text-[#003781]" />
              <span>Yönetici Paneli</span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-[#003781] font-semibold hover:text-[#007AB3] transition-colors cursor-pointer"
            >
              <span>Yukarı Çık</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
