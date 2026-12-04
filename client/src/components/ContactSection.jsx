import React from 'react';
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  Navigation,
  MessageCircle,
  ShieldCheck,
  Building2,
  ArrowRight,
  FileText,
} from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import {
  useSiteSettings,
  normalizeTelHref,
  normalizeWhatsAppDigits,
} from '../context/SiteSettingsContext';

export default function ContactSection({ onScrollToQuote }) {
  const { settings } = useSiteSettings();

  const agencyTitle = settings.agencyTitle || 'Ütopya Sigorta - Allianz Yetkili Acentesi';
  const phone = (settings.phone || '').trim();
  const telHref = normalizeTelHref(phone);
  const hasPhone = Boolean(phone && telHref);

  const whatsappDigits = normalizeWhatsAppDigits(settings.whatsapp || '');
  const hasWhatsapp = Boolean(whatsappDigits);

  const email = (settings.email || '').trim();
  const hasEmail = Boolean(email);

  const address = (settings.address || '').trim();
  const hasAddress = Boolean(address);
  const cityDistrict = [settings.city, settings.district].filter(Boolean).join(' / ');
  const mapsUrl = (settings.mapsUrl || '').trim();

  const levhaNo = (settings.seddkLevhaNo || '').trim();
  const agentCode = (settings.allianzAgentCode || '').trim();
  const mersisNo = (settings.mersisNo || '').trim();
  const hasOfficialIds = Boolean(levhaNo || agentCode || mersisNo);

  const hasDirectChannels = hasPhone || hasWhatsapp || hasEmail;

  const whatsappDefaultMsg = encodeURIComponent(
    'Merhaba Ütopya Sigorta, Allianz sigorta teklifleri hakkında bilgi almak istiyorum.'
  );

  const handleQuoteClick = () => {
    if (onScrollToQuote) {
      onScrollToQuote();
    } else {
      const el = document.getElementById('teklif-al');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="iletisim"
      className="py-14 md:py-20 bg-[#F4F7FA] border-t border-border-subtle relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#003781]/20 text-xs font-semibold text-[#003781] shadow-warm-xs">
            <Building2 className="w-3.5 h-3.5 text-[#007AB3]" />
            <span>İletişim & Danışmanlık</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#003781] tracking-tight">
            Size Nasıl Yardımcı Olabiliriz?
          </h2>
          <p className="text-sm sm:text-base text-[#414141] leading-relaxed">
            <strong>{agencyTitle}</strong> olarak tüm sigorta teklif, poliçe yenileme ve hasar
            süreçlerinizde yanınızdayız.
          </p>
        </div>

        {/* Dynamic Responsive Grid — renders ONLY filled corporate info cleanly */}
        <div
          className={`grid grid-cols-1 gap-6 lg:gap-8 ${
            hasAddress && hasDirectChannels
              ? 'md:grid-cols-3'
              : hasAddress || hasDirectChannels
              ? 'md:grid-cols-2'
              : 'md:grid-cols-2 max-w-4xl mx-auto'
          }`}
        >
          {/* Card 1: Office Address (Only rendered when address is filled in Admin Panel) */}
          {hasAddress && (
            <Card
              variant="white"
              padding="lg"
              className="flex flex-col justify-between border border-border-subtle hover:border-[#003781]/35 transition-all duration-300 shadow-warm-sm"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-brand-primary-light border border-[#003781]/20 flex items-center justify-center text-[#003781]">
                  <MapPin className="w-6 h-6 stroke-[2]" />
                </div>
                <div className="space-y-1.5 text-left">
                  <h3 className="text-lg sm:text-xl font-bold text-[#003781]">Ofis Adresimiz</h3>
                  {cityDistrict && (
                    <p className="text-xs font-semibold text-[#007AB3]">{cityDistrict}</p>
                  )}
                  <p className="text-xs sm:text-sm text-[#414141] leading-relaxed pt-1">
                    {address}
                  </p>
                </div>
              </div>

              {mapsUrl && (
                <div className="pt-6">
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F4F7FA] hover:bg-[#003781] hover:text-white border border-border-subtle hover:border-[#003781] text-xs sm:text-sm font-semibold text-[#003781] transition-all duration-200 group"
                  >
                    <Navigation className="w-4 h-4 text-[#007AB3] group-hover:text-white transition-colors" />
                    <span>Yol Tarifi Al</span>
                  </a>
                </div>
              )}
            </Card>
          )}

          {/* Card 2: Working Hours */}
          <Card
            variant="white"
            padding="lg"
            className="flex flex-col justify-between border border-border-subtle hover:border-[#003781]/35 transition-all duration-300 shadow-warm-sm"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-brand-primary-light border border-[#003781]/20 flex items-center justify-center text-[#003781]">
                <Clock className="w-6 h-6 stroke-[2]" />
              </div>
              <div className="space-y-2 text-left">
                <h3 className="text-lg sm:text-xl font-bold text-[#003781]">Çalışma Saatlerimiz</h3>
                <p className="text-xs font-semibold text-[#007AB3]">Haftalık Mesai Düzeni</p>

                <div className="space-y-2 pt-1 text-xs sm:text-sm">
                  {settings.workingHoursWeekday && (
                    <div className="py-1.5 border-b border-border-subtle text-[#414141] font-medium">
                      {settings.workingHoursWeekday}
                    </div>
                  )}
                  {settings.workingHoursSunday && (
                    <div className="py-1.5 border-b border-border-subtle text-[#5F6670]">
                      {settings.workingHoursSunday}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-6">
              <div className="p-3 rounded-xl bg-[#F4F7FA] border border-border-subtle text-left text-xs text-[#414141]">
                <p className="font-bold text-[#003781] flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#007AB3]" />
                  <span>{settings.workingHoursEmergency || '7/24 Hasar Danışmanlığı'}</span>
                </p>
                <p className="text-[11px] text-[#5F6670] mt-0.5">
                  Poliçe sahiplerimizin acil hasar bildirimleri kesintisiz takip edilir.
                </p>
              </div>
            </div>
          </Card>

          {/* Card 3: Direct Channels (if filled) OR Online Quote & Credentials Card */}
          <Card
            variant="white"
            padding="lg"
            className="flex flex-col justify-between border border-border-subtle hover:border-[#003781]/35 transition-all duration-300 shadow-warm-sm"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-brand-primary-light border border-[#003781]/20 flex items-center justify-center text-[#003781]">
                {hasDirectChannels ? (
                  <Phone className="w-6 h-6 stroke-[2]" />
                ) : (
                  <FileText className="w-6 h-6 stroke-[2]" />
                )}
              </div>
              <div className="space-y-2 text-left">
                <h3 className="text-lg sm:text-xl font-bold text-[#003781]">
                  {hasDirectChannels ? 'Doğrudan İletişim' : 'Online Teklif & Başvuru'}
                </h3>
                <p className="text-xs font-semibold text-[#007AB3]">
                  {hasDirectChannels
                    ? 'Acente İletişim Kanallarımız'
                    : '7/24 Dijital Teklif Talebi'}
                </p>

                {hasDirectChannels ? (
                  <div className="space-y-2 pt-1 text-xs sm:text-sm text-[#414141]">
                    {hasPhone && (
                      <a
                        href={`tel:${telHref}`}
                        className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#F4F7FA] transition-colors font-semibold text-[#003781]"
                      >
                        <div className="w-7 h-7 rounded-lg bg-brand-primary-light border border-[#003781]/15 flex items-center justify-center text-[#003781] shrink-0">
                          <Phone className="w-3.5 h-3.5" />
                        </div>
                        <span>{phone}</span>
                      </a>
                    )}

                    {hasWhatsapp && (
                      <a
                        href={`https://wa.me/${whatsappDigits}?text=${whatsappDefaultMsg}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#F4F7FA] transition-colors font-semibold text-[#007AB3]"
                      >
                        <div className="w-7 h-7 rounded-lg bg-brand-primary-light border border-[#007AB3]/20 flex items-center justify-center text-[#007AB3] shrink-0">
                          <MessageCircle className="w-3.5 h-3.5" />
                        </div>
                        <span>WhatsApp Destek Hattı</span>
                      </a>
                    )}

                    {hasEmail && (
                      <a
                        href={`mailto:${email}`}
                        className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#F4F7FA] transition-colors font-medium text-[#414141] hover:text-[#003781]"
                      >
                        <div className="w-7 h-7 rounded-lg bg-[#F4F7FA] border border-border-subtle flex items-center justify-center text-[#003781] shrink-0">
                          <Mail className="w-3.5 h-3.5" />
                        </div>
                        <span className="break-all">{email}</span>
                      </a>
                    )}
                  </div>
                ) : (
                  <p className="text-xs sm:text-sm text-[#414141] leading-relaxed pt-1">
                    Teklif formumuz üzerinden bilgilerinizi bırakarak Allianz sigorta danışmanımızın
                    sizi en kısa sürede aramasını sağlayabilirsiniz.
                  </p>
                )}

                {hasOfficialIds && (
                  <div className="pt-2 mt-2 border-t border-border-subtle text-xs text-[#414141] space-y-1">
                    {levhaNo && <p>SEDDK Levha No: <strong>{levhaNo}</strong></p>}
                    {agentCode && <p>Allianz Bayi Kodu: <strong>{agentCode}</strong></p>}
                    {mersisNo && <p>MERSİS No: <strong>{mersisNo}</strong></p>}
                  </div>
                )}
              </div>
            </div>

            <div className="pt-6">
              <Button
                variant="primary"
                size="sm"
                fullWidth
                icon={ArrowRight}
                iconPosition="right"
                onClick={handleQuoteClick}
              >
                Hızlı Teklif Formuna Git
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
