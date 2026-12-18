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
  Share2,
} from 'lucide-react';
import Card from './ui/Card';
import {
  useSiteSettings,
  normalizeTelHref,
  normalizeWhatsAppDigits,
} from '../context/SiteSettingsContext';

export default function ContactSection({ onScrollToQuote }) {
  const { settings } = useSiteSettings();

  const agencyTitle = settings.agencyTitle || 'Volkan Özkanlı Sigorta Aracılık Hizmetleri';
  const advisorName = settings.advisorName || 'Volkan Özkanlı';
  const phone = (settings.phone || '0541 507 88 90').trim();
  const telHref = normalizeTelHref(phone) || '+905415078890';
  const whatsappDigits = normalizeWhatsAppDigits(settings.whatsapp || phone) || '905415078890';
  const email = (settings.email || 'info@volkan-ozkanli-sigorta.com').trim();
  const address = (
    settings.address ||
    'Mücahitler Mah. 52083 Nolu Sk. Yasem İş Merkezi No: 42/111 Şehitkamil / Gaziantep'
  ).trim();
  const cityDistrict =
    [settings.district || 'Şehitkamil', settings.city || 'Gaziantep']
      .filter(Boolean)
      .join(' / ');
  const mapsUrl =
    (settings.mapsUrl || '').trim() ||
    'https://www.google.com/maps/search/?api=1&query=Yasem+%C4%B0%C5%9F+Merkezi+M%C3%BCcahitler+Mah+52083+Nolu+Sk+No+42+%C5%9Eehitkamil+Gaziantep';
  const levhaNo = (settings.seddkLevhaNo || 'G231116-BKID').trim();
  const instagramUrl = (
    settings.instagramUrl || 'https://www.instagram.com/danismanimvolkanozkanli/'
  ).trim();

  const whatsappDefaultMsg = encodeURIComponent(
    `Merhaba ${advisorName} Bey, AgeSA BES ve sigorta çözümleri hakkında bilgi ve teklif almak istiyorum.`
  );

  const handleQuoteClick = () => {
    if (onScrollToQuote) {
      onScrollToQuote('bes');
    } else {
      const el = document.getElementById('teklif-al');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="iletisim"
      className="py-14 md:py-20 bg-[#FFFFFF] border-t border-border-subtle relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6F7F8] border border-[#00A8B5]/25 text-xs font-bold text-[#008C97]">
            <Building2 className="w-3.5 h-3.5 text-[#00A8B5]" />
            <span>İletişim & Gaziantep Ofisimiz</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B1F41] tracking-tight">
            Doğrudan Danışmanınıza Ulaşın
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            <strong>{agencyTitle}</strong> (AgeSA Hayat ve Emeklilik Yetkili Acentesi) olarak
            Gaziantep Şehitkamil Yasem İş Merkezi ofisimizde ve Türkiye genelinde yanınızdayız.
          </p>
        </div>

        {/* 3-Column Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Card 1: Office Address */}
          <Card
            variant="white"
            padding="lg"
            className="flex flex-col justify-between bg-[#F8FAFC] border border-border-subtle hover:border-[#00A8B5]/45 transition-all duration-300 shadow-warm-sm"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#E7EEF8] border border-[#0B1F41]/15 flex items-center justify-center text-[#0B1F41]">
                <MapPin className="w-6 h-6 stroke-[2]" />
              </div>
              <div className="space-y-1.5 text-left">
                <h3 className="text-lg sm:text-xl font-bold text-[#0B1F41]">Ofis Adresimiz</h3>
                <p className="text-xs font-bold text-[#008C97]">
                  Yasem İş Merkezi • {cityDistrict}
                </p>
                <p className="text-xs sm:text-sm text-[#334155] leading-relaxed pt-1">{address}</p>
              </div>
            </div>

            <div className="pt-6">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white hover:bg-[#0B1F41] hover:text-white border border-border-subtle hover:border-[#0B1F41] text-xs sm:text-sm font-bold text-[#0B1F41] transition-all duration-200 group"
              >
                <Navigation className="w-4 h-4 text-[#00A8B5] group-hover:text-[#7CE7EF] transition-colors" />
                <span>Google Haritalar&apos;da Yol Tarifi Al</span>
              </a>
            </div>
          </Card>

          {/* Card 2: Direct Channels */}
          <Card
            variant="white"
            padding="lg"
            className="flex flex-col justify-between bg-[#F8FAFC] border border-border-subtle hover:border-[#00A8B5]/45 transition-all duration-300 shadow-warm-sm"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#E6F7F8] border border-[#00A8B5]/25 flex items-center justify-center text-[#008C97]">
                <Phone className="w-6 h-6 stroke-[2]" />
              </div>
              <div className="space-y-2 text-left">
                <h3 className="text-lg sm:text-xl font-bold text-[#0B1F41]">Doğrudan İletişim</h3>
                <p className="text-xs font-bold text-[#008C97]">Telefon, WhatsApp & E-posta</p>

                <div className="space-y-2 pt-1 text-xs sm:text-sm">
                  <a
                    href={`tel:${telHref}`}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white border border-border-subtle hover:border-[#0B1F41]/30 transition-colors font-bold text-[#0B1F41]"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#E7EEF8] flex items-center justify-center text-[#0B1F41] shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <span>{phone}</span>
                  </a>

                  <a
                    href={`https://wa.me/${whatsappDigits}?text=${whatsappDefaultMsg}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white border border-border-subtle hover:border-[#00A8B5]/50 transition-colors font-bold text-[#008C97]"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#E6F7F8] flex items-center justify-center text-[#008C97] shrink-0">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                    <span>WhatsApp Hattı ({phone})</span>
                  </a>

                  <a
                    href={`mailto:${email}`}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white border border-border-subtle hover:border-[#0B1F41]/30 transition-colors font-semibold text-[#334155] hover:text-[#0B1F41]"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#F8FAFC] border border-border-subtle flex items-center justify-center text-[#0B1F41] shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <span className="break-all">{email}</span>
                  </a>

                  {instagramUrl && (
                    <a
                      href={instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white border border-border-subtle hover:border-[#FF5A36]/45 transition-colors font-semibold text-[#334155] hover:text-[#0B1F41]"
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#FFF1EE] flex items-center justify-center text-[#FF5A36] shrink-0">
                        <Share2 className="w-4 h-4" />
                      </div>
                      <span>@danismanimvolkanozkanli</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </Card>

          {/* Card 3: Working Hours & Official Registry */}
          <Card
            variant="white"
            padding="lg"
            className="flex flex-col justify-between bg-[#F8FAFC] border border-border-subtle hover:border-[#00A8B5]/45 transition-all duration-300 shadow-warm-sm"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#FFF1EE] border border-[#FF5A36]/25 flex items-center justify-center text-[#FF5A36]">
                <Clock className="w-6 h-6 stroke-[2]" />
              </div>
              <div className="space-y-2 text-left">
                <h3 className="text-lg sm:text-xl font-bold text-[#0B1F41]">
                  Çalışma Saatleri & Yetki
                </h3>
                <p className="text-xs font-bold text-[#008C97]">Resmi Acente Bilgilerimiz</p>

                <div className="space-y-2 pt-1 text-xs sm:text-sm">
                  <div className="py-2 px-3 rounded-xl bg-white border border-border-subtle text-[#334155] font-medium">
                    {settings.workingHoursWeekday ||
                      'Pazartesi - Cumartesi: 09:00 - 18:30'}
                  </div>
                  {settings.workingHoursSunday && (
                    <div className="py-2 px-3 rounded-xl bg-white border border-border-subtle text-[#64748B]">
                      {settings.workingHoursSunday}
                    </div>
                  )}
                  <div className="p-3 rounded-xl bg-white border border-border-subtle space-y-1 text-xs text-[#334155]">
                    <p className="font-bold text-[#0B1F41] flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#00A8B5]" />
                      <span>AgeSA Hayat ve Emeklilik Yetkili Acentesi</span>
                    </p>
                    {levhaNo && (
                      <p>
                        TOBB Levha Kayıt No: <strong className="font-mono">{levhaNo}</strong>
                      </p>
                    )}
                    <p>
                      Web: <strong>volkan-ozkanli-sigorta.onrender.com</strong>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <button
                type="button"
                onClick={handleQuoteClick}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#FF5A36] hover:bg-[#E54826] text-white text-xs sm:text-sm font-bold shadow-warm-sm transition-colors cursor-pointer"
              >
                <span>Hızlı Teklif Formuna Git</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </Card>
        </div>

        {/* Interactive Google Map Embed: Gaziantep Şehitkamil Yasem İş Merkezi */}
        <div className="rounded-3xl overflow-hidden border border-border-subtle shadow-warm-md bg-[#F8FAFC]">
          <div className="px-5 py-3.5 bg-[#0B1F41] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
              <MapPin className="w-4 h-4 text-[#00A8B5] shrink-0" />
              <span>
                Konum: Yasem İş Merkezi — Mücahitler Mah. 52083 Nolu Sk. No: 42/111 Şehitkamil /
                Gaziantep
              </span>
            </div>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-[#7CE7EF] hover:text-white underline underline-offset-4 shrink-0"
            >
              Haritada Büyük Aç →
            </a>
          </div>
          <iframe
            title="Volkan Özkanlı Sigorta Aracılık Hizmetleri - Gaziantep Şehitkamil Yasem İş Merkezi Konumu"
            src="https://maps.google.com/maps?q=Yasem%20%C4%B0%C5%9F%20Merkezi%20M%C3%BCcahitler%20Mah%2052083%20Nolu%20Sk%20No%2042%20%C5%9Eehitkamil%20Gaziantep&t=&z=16&ie=UTF8&iwloc=&output=embed"
            className="w-full h-64 sm:h-80 border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
