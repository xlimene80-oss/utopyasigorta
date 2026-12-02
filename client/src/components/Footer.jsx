import React from 'react';
import {
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  Clock,
  Heart,
  ArrowUp,
  FileText,
  Lock,
  Building2,
  Cookie
} from 'lucide-react';
import { siteConfig } from '../config/site';

export default function Footer({ onOpenAdmin, onOpenKvkk, onOpenCookiePreferences }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const partnerCompanies = siteConfig.partnerCompanies || [];
  const hasPartners = Array.isArray(partnerCompanies) && partnerCompanies.length > 0;

  const hasPhone = Boolean(siteConfig.contact?.phone);
  const phoneRaw = siteConfig.contact?.phoneRaw || siteConfig.contact?.phone?.replace(/\D/g, '');
  const hasEmail = Boolean(siteConfig.contact?.email);
  const hasAddress = Boolean(siteConfig.contact?.address);

  // SEDDK Levha No: Yalnızca doluysa gösterilir, sahte numara kesinlikle basılmaz.
  const hasLevha = Boolean(siteConfig.credentials?.seddkLevhaNo && siteConfig.credentials.seddkLevhaNo.trim() !== '');
  const hasSaik = Boolean(siteConfig.credentials?.saikStatus && siteConfig.credentials.saikStatus.trim() !== '');
  const hasCredentials = hasLevha || hasSaik;

  const hasWeekday = Boolean(siteConfig.workingHours?.weekday);
  const hasSaturday = Boolean(siteConfig.workingHours?.saturday);
  const hasSunday = Boolean(siteConfig.workingHours?.sunday);
  const hasEmergency = Boolean(siteConfig.workingHours?.emergency);
  const hasWorkingHours = hasWeekday || hasSaturday || hasSunday || hasEmergency;

  const legalTitle = siteConfig.agency?.legalName || 'ÜTOPYA SİGORTA ARACILIK HİZMETLERİ LTD.ŞTİ.';

  return (
    <footer className="bg-surface-white border-t border-border-subtle pt-14 pb-10 text-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top: Partner Brands Strip (Rendered ONLY if partnerCompanies is non-empty) */}
        {hasPartners && (
          <div className="pb-12 border-b border-border-subtle/80 text-center space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-dark-muted/80">
              Anlaşmalı ve Yetkili Sigorta Şirketleri İle En Uygun Teklif
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 max-w-4xl mx-auto">
              {partnerCompanies.map((name, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 rounded-xl bg-surface-soft/80 border border-border-subtle text-xs font-semibold text-dark/75 hover:text-brand-primary transition-colors"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Middle: Grid Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 py-12">
          {/* Col 1 & 2: Brand, Legal Title & Agency Info */}
          <div className="lg:col-span-2 space-y-4 text-left">
            <a href="#" className="inline-flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-brand-primary-light flex items-center justify-center border border-brand-primary/20 text-brand-primary">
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

            {/* Commercial Title & Authorized Agency Badge */}
            <div className="space-y-1 pt-1">
              <p className="text-xs font-bold text-dark tracking-wide uppercase">
                {legalTitle}
              </p>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-brand-primary-light/70 text-brand-primary text-xs font-semibold border border-brand-primary/20">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{siteConfig.agency?.authorizedAgency || 'Allianz Sigorta Yetkili Acentesi'}</span>
              </div>
            </div>

            <p className="text-sm text-dark-muted leading-relaxed max-w-sm">
              Ailenizin, evinizin, sağlığınızın ve emeğinizin güvencesi için karmaşık terimler yerine şeffaf, samimi ve güvenilir çözümler üretiyoruz.
            </p>

            {/* Official Credentials Box (Rendered ONLY if levha or saik info is genuinely present) */}
            {hasCredentials && (
              <div className="pt-2 space-y-1 text-xs text-dark-muted/90 bg-cream p-3 rounded-xl border border-border-subtle max-w-sm">
                <p className="font-semibold text-dark flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-brand-primary" />
                  Resmi Yetki Bilgileri
                </p>
                {hasLevha && (
                  <p>T.C. Hazine ve Maliye Bakanlığı SEDDK Levha No: {siteConfig.credentials.seddkLevhaNo}</p>
                )}
                {hasSaik && <p>{siteConfig.credentials.saikStatus}</p>}
              </div>
            )}
          </div>

          {/* Col 3: Quick Products */}
          <div className="space-y-3 text-left">
            <h4 className="font-serif font-bold text-dark text-base">Hızlı Ürünler</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-dark-muted">
              <li>
                <a href="#urunler" className="hover:text-brand-primary transition-colors">
                  Genişletilmiş Kasko
                </a>
              </li>
              <li>
                <a href="#urunler" className="hover:text-brand-primary transition-colors">
                  Zorunlu Trafik Sigortası
                </a>
              </li>
              <li>
                <a href="#urunler" className="hover:text-brand-primary transition-colors">
                  Limitsiz İMM Sigortası
                </a>
              </li>
              <li>
                <a href="#urunler" className="hover:text-brand-primary transition-colors">
                  Tamamlayıcı Sağlık (TSS)
                </a>
              </li>
              <li>
                <a href="#urunler" className="hover:text-brand-primary transition-colors">
                  Özel Sağlık Sigortası (ÖSS)
                </a>
              </li>
              <li>
                <a href="#urunler" className="hover:text-brand-primary transition-colors">
                  Konut & DASK Poliçesi
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Corporate & Info */}
          <div className="space-y-3 text-left">
            <h4 className="font-serif font-bold text-dark text-base">Kurumsal</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-dark-muted">
              <li>
                <a href="#neden-utopya" className="hover:text-brand-primary transition-colors">
                  Neden {siteConfig.agency?.name || 'Ütopya Sigorta'}?
                </a>
              </li>
              <li>
                <a href="#sss" className="hover:text-brand-primary transition-colors">
                  Sıkça Sorulan Sorular
                </a>
              </li>
              <li>
                <a href="#iletisim" className="hover:text-brand-primary transition-colors">
                  İletişim & Ofisimiz
                </a>
              </li>
              <li>
                <a href="#teklif-al" className="hover:text-brand-primary transition-colors">
                  Hızlı Teklif Karşılaştırma
                </a>
              </li>
              <li>
                <a
                  href="#/kvkk"
                  className="hover:text-brand-primary transition-colors cursor-pointer text-left inline-block"
                >
                  KVKK Aydınlatma Metni
                </a>
              </li>
              <li>
                <a
                  href="#/cerez-politikasi"
                  className="hover:text-brand-primary transition-colors cursor-pointer text-left inline-block"
                >
                  Çerez Politikası
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCookiePreferences}
                  className="hover:text-brand-primary transition-colors cursor-pointer text-left inline-block"
                >
                  Çerez Tercihleri
                </button>
              </li>
              <li>
                <a
                  href="#/musteri-giris"
                  className="hover:text-brand-primary transition-colors cursor-pointer text-left inline-block"
                >
                  Müşteri Girişi & Poliçem
                </a>
              </li>
              <li>
                <a
                  href="#/hasar-bildir"
                  className="hover:text-brand-primary transition-colors cursor-pointer text-left inline-block"
                >
                  Online Hasar Bildirimi
                </a>
              </li>
              <li>
                <a
                  href="#/prim-hesapla"
                  className="hover:text-brand-primary transition-colors cursor-pointer text-left inline-block"
                >
                  Prim Hesaplama Aracı
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Contact & Hours */}
          <div className="space-y-3 text-left">
            <h4 className="font-serif font-bold text-dark text-base">İletişim & Ulaşım</h4>
            <div className="space-y-2.5 text-xs sm:text-sm text-dark-muted">
              {hasPhone && (
                <a
                  href={`tel:${phoneRaw}`}
                  className="flex items-center gap-2.5 hover:text-brand-primary transition-colors font-semibold text-dark"
                >
                  <div className="w-8 h-8 rounded-lg bg-surface-soft border border-border-subtle flex items-center justify-center text-brand-primary shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span>{siteConfig.contact.phone}</span>
                </a>
              )}

              {hasEmail && (
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-2.5 hover:text-brand-primary transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-surface-soft border border-border-subtle flex items-center justify-center text-brand-primary shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span>{siteConfig.contact.email}</span>
                </a>
              )}

              {hasAddress && (
                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-surface-soft border border-border-subtle flex items-center justify-center text-brand-primary shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="leading-snug">{siteConfig.contact.address}</span>
                </div>
              )}

              {hasWorkingHours && (
                <div className="pt-2 border-t border-border-subtle flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-brand-primary-light flex items-center justify-center text-brand-primary shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div className="text-xs space-y-0.5">
                    {hasWeekday && <p className="font-semibold text-dark">{siteConfig.workingHours.weekday}</p>}
                    {hasSunday && <p className="text-dark-muted">{siteConfig.workingHours.sunday}</p>}
                    {hasEmergency && (
                      <p className="text-brand-primary font-semibold pt-0.5">
                        {siteConfig.workingHours.emergency}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-dark-muted">
          <p>© {new Date().getFullYear()} {legalTitle} Tüm hakları saklıdır.</p>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <span className="flex items-center gap-1">
              Güven ve samimiyetle tasarlandı{' '}
              <Heart className="w-3.5 h-3.5 text-brand-primary fill-brand-primary inline" />
            </span>

            {/* Cookie Preferences Link */}
            <button
              type="button"
              onClick={onOpenCookiePreferences}
              className="flex items-center gap-1.5 text-dark-muted hover:text-brand-primary transition-colors cursor-pointer"
            >
              <Cookie className="w-3 h-3 text-brand-primary" />
              <span>Çerez Tercihleri</span>
            </button>

            {/* Admin Panel Entry Link */}
            <button
              type="button"
              onClick={onOpenAdmin}
              className="flex items-center gap-1.5 text-dark-muted hover:text-brand-primary transition-colors cursor-pointer"
            >
              <Lock className="w-3 h-3 text-brand-primary" />
              <span>Yönetici Paneli</span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-dark hover:text-brand-primary transition-colors cursor-pointer"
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
