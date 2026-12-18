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
  Share2,
} from 'lucide-react';
import { siteConfig } from '../config/site';
import { AGESA_PRODUCTS } from '../data/agesaProducts';
import InstallAppButton from './InstallAppButton';
import BrandLogo from './BrandLogo';
import {
  useSiteSettings,
  normalizeTelHref,
  normalizeWhatsAppDigits,
} from '../context/SiteSettingsContext';

export default function Footer({
  onOpenAdmin,
  onOpenKvkk,
  onOpenCookiePreferences,
  onSelectProduct,
  onScrollToQuote,
  onOpenCustomerPortal,
  onOpenClaimModal,
  onOpenCalculator,
}) {
  const { settings } = useSiteSettings();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const agencyTitle = settings.agencyTitle || siteConfig.agency.title;
  const legalTitle = settings.legalName || agencyTitle;
  const advisorName = settings.advisorName || 'Volkan Özkanlı';
  const advisorRole =
    settings.advisorRole ||
    'Finansal Danışman & Bireysel Emeklilik Uzman Fon Yöneticisi';

  const phone = (settings.phone || '0541 507 88 90').trim();
  const telHref = normalizeTelHref(phone) || '+905415078890';
  const whatsappDigits = normalizeWhatsAppDigits(settings.whatsapp || phone) || '905415078890';
  const email = (settings.email || 'info@volkan-ozkanli-sigorta.com').trim();
  const address = (
    settings.address ||
    'Mücahitler Mah. 52083 Nolu Sk. Yasem İş Merkezi No: 42/111 Şehitkamil / Gaziantep'
  ).trim();
  const levhaNo = (settings.seddkLevhaNo || 'G231116-BKID').trim();
  const instagramUrl = (
    settings.instagramUrl || 'https://www.instagram.com/danismanimvolkanozkanli/'
  ).trim();

  const segemStaff = Array.isArray(settings.segemStaff)
    ? settings.segemStaff.filter((s) => s.fullName || s.segemNo)
    : [];

  return (
    <footer className="bg-[#0B1F41] text-white/85 pt-12 pb-20 md:pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Trust Strip: AgeSA Hayat ve Emeklilik Yetkili Acentesi */}
        <div className="pb-8 border-b border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 border border-white/15 text-xs sm:text-sm font-bold text-white">
              <ShieldCheck className="w-4 h-4 text-[#00A8B5]" />
              <span>AgeSA Hayat ve Emeklilik A.Ş. — Yetkili Acentesi</span>
            </span>
            {levhaNo && (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#00A8B5]/15 border border-[#00A8B5]/30 text-xs font-semibold text-[#7CE7EF]">
                <FileText className="w-3.5 h-3.5 text-[#00A8B5]" />
                <span>TOBB Levha Kayıt No: {levhaNo}</span>
              </span>
            )}
          </div>

          {/* Only active social media channel: Instagram */}
          {instagramUrl && (
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-[#FF5A36] border border-white/15 hover:border-[#FF5A36] text-xs font-bold text-white transition-all"
              aria-label="Instagram - @danismanimvolkanozkanli"
            >
              <Share2 className="w-4 h-4" />
              <span>@danismanimvolkanozkanli</span>
            </a>
          )}
        </div>

        {/* Middle Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 py-12">
          {/* Col 1 & 2: Brand Logo & Corporate Credentials */}
          <div className="lg:col-span-2 space-y-4 text-left">
            <BrandLogo theme="light" customLogoUrl={settings.customLogoUrl} />

            <div className="space-y-1.5 pt-1">
              <p className="text-sm font-bold text-white">{legalTitle}</p>
              <p className="text-xs font-semibold text-[#7CE7EF]">
                {advisorName} — {advisorRole}
              </p>
              <p className="text-xs sm:text-sm text-white/75 leading-relaxed max-w-sm">
                AgeSA Hayat ve Emeklilik güvencesiyle %20 devlet katkılı Bireysel Emeklilik (BES),
                FonPro uzman fon yönetimi, vergi avantajlı hayat ve tamamlayıcı sağlık
                çözümlerinde birebir danışmanlık.
              </p>
            </div>

            {/* PWA Install Button */}
            <div className="pt-1">
              <InstallAppButton variant="footer" />
            </div>

            {/* Official Registry Box */}
            <div className="pt-1 space-y-1.5 text-xs text-white/80 bg-white/5 p-4 rounded-2xl border border-white/10 max-w-md">
              <p className="font-bold text-white flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-[#00A8B5]" />
                <span>Resmi Yetki & Sicil Bilgileri</span>
              </p>
              <p>
                Ana Şirket: <strong className="text-white">AgeSA Hayat ve Emeklilik A.Ş.</strong>
              </p>
              {levhaNo && (
                <p>
                  TOBB Sigorta Acenteleri Levha Kayıt No:{' '}
                  <strong className="text-white font-mono">{levhaNo}</strong>
                </p>
              )}
              <p>
                Resmi Web Adresi: <strong className="text-white">volkan-ozkanli-sigorta.onrender.com</strong>
              </p>
              {segemStaff.length > 0 && (
                <div className="pt-1.5 mt-1.5 border-t border-white/10 space-y-1">
                  {segemStaff.map((person) => (
                    <p key={person.id || person.fullName} className="text-[11px] text-white/75">
                      {person.fullName}
                      {person.role ? ` (${person.role})` : ''}
                      {person.segemNo ? ` — SEGEM: ${person.segemNo}` : ''}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Col 3: AgeSA 6 Branches */}
          <div className="space-y-3 text-left">
            <h4 className="font-bold text-white text-base">Emeklilik & Sigorta</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/75">
              {AGESA_PRODUCTS.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => {
                      if (onSelectProduct) {
                        onSelectProduct(product.id);
                      } else if (onScrollToQuote) {
                        onScrollToQuote(product.id);
                      }
                    }}
                    className="hover:text-[#7CE7EF] transition-colors cursor-pointer text-left"
                  >
                    {product.shortName}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Corporate & Digital Tools */}
          <div className="space-y-3 text-left">
            <h4 className="font-bold text-white text-base">Hızlı Erişim</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-white/75">
              <li>
                <a href="#hakkimizda" className="hover:text-[#7CE7EF] transition-colors">
                  Hakkımızda & Uzmanlık
                </a>
              </li>
              <li>
                <a href="#urunler" className="hover:text-[#7CE7EF] transition-colors">
                  AgeSA Ürün Gamımız
                </a>
              </li>
              <li>
                <a href="#sss" className="hover:text-[#7CE7EF] transition-colors">
                  Sıkça Sorulan Sorular
                </a>
              </li>
              <li>
                <a href="#iletisim" className="hover:text-[#7CE7EF] transition-colors">
                  İletişim & Konum
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToQuote && onScrollToQuote('bes')}
                  className="hover:text-[#FF5A36] font-semibold text-white transition-colors cursor-pointer text-left"
                >
                  Hızlı Teklif Al (WhatsApp)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenCalculator && onOpenCalculator()}
                  className="hover:text-[#7CE7EF] transition-colors cursor-pointer text-left"
                >
                  BES %20 Devlet Katkısı Simülatörü
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenCustomerPortal && onOpenCustomerPortal()}
                  className="hover:text-[#7CE7EF] transition-colors cursor-pointer text-left"
                >
                  Poliçe & Bi&apos;Dünya Destek
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenClaimModal && onOpenClaimModal()}
                  className="hover:text-[#7CE7EF] transition-colors cursor-pointer text-left"
                >
                  Fon Değişimi & Tazminat Destek
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenKvkk && onOpenKvkk()}
                  className="hover:text-[#7CE7EF] transition-colors cursor-pointer text-left"
                >
                  KVKK Aydınlatma Metni
                </button>
              </li>
              <li>
                <a
                  href="#/cerez-politikasi"
                  className="hover:text-[#7CE7EF] transition-colors inline-block"
                >
                  Çerez Politikası
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Contact Info */}
          <div className="space-y-3 text-left">
            <h4 className="font-bold text-white text-base">İletişim & Ofis</h4>
            <div className="space-y-3 text-xs sm:text-sm text-white/80">
              <a
                href={`tel:${telHref}`}
                className="flex items-center gap-2.5 hover:text-white transition-colors font-bold text-white"
              >
                <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-[#00A8B5] shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <span>{phone}</span>
              </a>

              <a
                href={`https://wa.me/${whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[#7CE7EF] transition-colors font-semibold"
              >
                <div className="w-8 h-8 rounded-lg bg-[#00A8B5]/15 border border-[#00A8B5]/30 flex items-center justify-center text-[#7CE7EF] shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <span>WhatsApp Danışmanlık Hattı</span>
              </a>

              <a
                href={`mailto:${email}`}
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-[#00A8B5] shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="break-all">{email}</span>
              </a>

              <div className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-[#FF5A36] shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="leading-snug text-white/75">{address}</span>
              </div>

              <div className="pt-2 border-t border-white/10 flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-[#00A8B5] shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="text-xs space-y-0.5 text-white/75">
                  <p className="font-semibold text-white">
                    {settings.workingHoursWeekday || 'Pazartesi - Cumartesi: 09:00 - 18:30'}
                  </p>
                  {settings.workingHoursEmergency && (
                    <p className="text-[#7CE7EF] font-medium pt-0.5">
                      {settings.workingHoursEmergency}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>© {new Date().getFullYear()} {legalTitle}. Tüm hakları saklıdır.</p>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <button
              type="button"
              onClick={onOpenCookiePreferences}
              className="flex items-center gap-1.5 text-white/70 hover:text-white transition-colors cursor-pointer"
            >
              <Cookie className="w-3.5 h-3.5 text-[#00A8B5]" />
              <span>Çerez Tercihleri</span>
            </button>

            <button
              type="button"
              onClick={onOpenAdmin}
              className="flex items-center gap-1.5 text-white/70 hover:text-white transition-colors cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5 text-[#7CE7EF]" />
              <span>Yönetici Paneli</span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-[#7CE7EF] font-semibold hover:text-white transition-colors cursor-pointer"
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
