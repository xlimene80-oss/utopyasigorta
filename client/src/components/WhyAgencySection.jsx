import React from 'react';
import {
  ShieldCheck,
  TrendingUp,
  Award,
  CheckCircle2,
  Phone,
  MessageCircle,
  Share2,
  Sparkles,
  LineChart,
  Users,
} from 'lucide-react';
import BesGrowthGraphic from './BesGrowthGraphic';
import {
  useSiteSettings,
  normalizeTelHref,
  normalizeWhatsAppDigits,
} from '../context/SiteSettingsContext';

export default function WhyAgencySection({ onScrollToQuote, onOpenCalculator }) {
  const { settings } = useSiteSettings();

  const agencyTitle = settings.agencyTitle || 'Volkan Özkanlı Sigorta Aracılık Hizmetleri';
  const advisorName = settings.advisorName || 'Volkan Özkanlı';
  const advisorRole =
    settings.advisorRole ||
    'Finansal Danışman & Bireysel Emeklilik Uzman Fon Yöneticisi';
  const levhaNo = (settings.seddkLevhaNo || 'G231116-BKID').trim();
  const phone = (settings.phone || '0541 507 88 90').trim();
  const telHref = normalizeTelHref(phone) || '+905415078890';
  const whatsappDigits = normalizeWhatsAppDigits(settings.whatsapp || phone) || '905415078890';
  const instagramUrl =
    (settings.instagramUrl || 'https://www.instagram.com/danismanimvolkanozkanli/').trim();

  const whatsappText = encodeURIComponent(
    `Merhaba ${advisorName} Bey, AgeSA BES fon yönetimi ve sigorta çözümleri hakkında danışmanlık almak istiyorum.`
  );

  const pillars = [
    {
      icon: TrendingUp,
      title: 'Uzman Fon Yönetimi & FonPro Takibi',
      desc: 'BES birikimleriniz kendi haline bırakılmaz; piyasa koşullarına, enflasyona ve risk profilinize göre altın, hisse, döviz endeksli ve dengeli fon dağılımları aktif olarak planlanır.',
      accent: 'bg-[#E6F7F8] text-[#008C97] border-[#00A8B5]/25',
    },
    {
      icon: ShieldCheck,
      title: 'AgeSA Hayat ve Emeklilik Güvencesi',
      desc: 'Sabancı Holding ve Ageas ortaklığındaki AgeSA Hayat ve Emeklilik A.Ş. Yetkili Acentesi olarak bireysel emeklilik, hayat ve sağlık poliçelerinde resmi, şeffaf ve sürdürülebilir güvence sunuyoruz.',
      accent: 'bg-[#E7EEF8] text-[#0B1F41] border-[#0B1F41]/20',
    },
    {
      icon: LineChart,
      title: '%20 Devlet Katkısı & Vergi Avantajı Planlaması',
      desc: 'BES ve 18 yaş altı çocuk BES sözleşmelerinde %20 devlet katkısını, birikimli/risk hayat ve sağlık poliçelerinde ise gelir vergisi matrah indirimi avantajını maksimum verimle kurguluyoruz.',
      accent: 'bg-[#FFF1EE] text-[#E54826] border-[#FF5A36]/25',
    },
    {
      icon: Users,
      title: 'Birebir Danışmanlık & Uzun Vadeli Yol Arkadaşlığı',
      desc: 'Poliçe başlangıcından fon değişikliğine, sağlık provizyon desteğinden emeklilik hak ediş sürecine kadar doğrudan danışmanınız Volkan Özkanlı ile muhatap olursunuz.',
      accent: 'bg-[#E6F7F8] text-[#008C97] border-[#00A8B5]/25',
    },
  ];

  return (
    <section
      id="hakkimizda"
      className="py-12 md:py-16 bg-[#FFFFFF] border-b border-border-subtle relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Advisor & Corporate Identity Card */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl bg-gradient-to-br from-[#0B1F41] via-[#102A54] to-[#0B1F41] text-white p-6 sm:p-8 shadow-warm-lg relative overflow-hidden">
              <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#00A8B5]/15 blur-2xl pointer-events-none" />
              <div className="absolute -bottom-16 -left-16 w-44 h-44 rounded-full bg-[#FF5A36]/15 blur-2xl pointer-events-none" />

              <div className="relative space-y-5 text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-[#7CE7EF]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#00A8B5]" />
                  <span>AgeSA Hayat ve Emeklilik Yetkili Acentesi</span>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs uppercase tracking-widest text-white/70 font-semibold">
                    Kurucu & Yetkili Danışman
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                    {advisorName}
                  </h2>
                  <p className="text-sm text-[#7CE7EF] font-medium leading-snug">{advisorRole}</p>
                </div>

                <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                  <strong>{agencyTitle}</strong> olarak amacımız yalnızca bir poliçe düzenlemek
                  değil; ailenizin geleceğini, çocuklarınızın eğitim birikimini ve emeklilik
                  refahınızı doğru fon stratejileriyle büyütmektir.
                </p>

                {/* Official Registry Strip */}
                <div className="rounded-2xl bg-white/10 border border-white/15 p-4 space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-white/70">Acente Ünvanı</span>
                    <span className="font-bold text-white text-right">{agencyTitle}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-2">
                    <span className="text-white/70">Ana Şirket</span>
                    <span className="font-semibold text-[#7CE7EF] text-right">
                      AgeSA Hayat ve Emeklilik A.Ş.
                    </span>
                  </div>
                  {levhaNo && (
                    <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-2">
                      <span className="text-white/70">TOBB Levha Kayıt No</span>
                      <span className="font-mono font-bold text-white">{levhaNo}</span>
                    </div>
                  )}
                </div>

                {/* Direct Contact Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  <a
                    href={`https://wa.me/${whatsappDigits}?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#FF5A36] hover:bg-[#E54826] text-white text-xs sm:text-sm font-bold transition-colors shadow-warm-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Danışmanlık</span>
                  </a>
                  <a
                    href={`tel:${telHref}`}
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-bold transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#00A8B5]" />
                    <span>{phone}</span>
                  </a>
                </div>

                {instagramUrl && (
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-white/80 hover:text-white transition-colors pt-1"
                  >
                    <Share2 className="w-4 h-4 text-[#FF5A36]" />
                    <span>@danismanimvolkanozkanli Instagram hesabından güncel fon notlarını takip edin</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Value Proposition & 4 Pillars */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="grid lg:grid-cols-2 gap-8 items-start">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6F7F8] border border-[#00A8B5]/25 text-xs font-bold text-[#008C97]">
                  <Award className="w-3.5 h-3.5 text-[#00A8B5]" />
                  <span>Neden Volkan Özkanlı Sigorta?</span>
                </div>
                <h3 className="text-2xl sm:text-4xl font-extrabold text-[#0B1F41] tracking-tight leading-tight">
                  Emeklilik, Hayat ve Sağlıkta Uzman Finansal Rehberlik
                </h3>
                <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                  Elementer karmaşadan uzak, tamamen <strong>AgeSA Hayat ve Emeklilik</strong>{' '}
                  uzmanlık alanlarına odaklanıyoruz. Bireysel Emeklilik fon yönetiminden vergi
                  avantajlı hayat sigortalarına ve tamamlayıcı sağlığa kadar her adımda ölçülebilir
                  finansal fayda üretiyoruz.
                </p>
              </div>
              <div className="w-full max-w-[340px] mx-auto hidden lg:block">
                <BesGrowthGraphic />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pillars.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="rounded-2xl bg-[#F8FAFC] border border-border-subtle p-5 space-y-3 hover:border-[#00A8B5]/45 hover:bg-white transition-all shadow-warm-xs"
                  >
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center ${item.accent}`}
                    >
                      <Icon className="w-5 h-5 stroke-[2]" />
                    </div>
                    <h4 className="text-base font-bold text-[#0B1F41] leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Bottom Quick Action Bar */}
            <div className="rounded-2xl bg-[#F8FAFC] border border-border-subtle p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#00A8B5] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-[#0B1F41]">
                    %20 Devlet Katkılı BES Birikiminizi Hemen Simüle Edin
                  </p>
                  <p className="text-xs text-[#475569]">
                    Aylık katkı payınıza göre devlet katkısı ve tahmini birikim tablosunu inceleyin.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
                {onOpenCalculator && (
                  <button
                    type="button"
                    onClick={onOpenCalculator}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-[#0B1F41]/20 text-xs font-bold text-[#0B1F41] hover:border-[#00A8B5] hover:text-[#008C97] transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#00A8B5]" />
                    <span>BES Simülatörü</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onScrollToQuote && onScrollToQuote('bes')}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B1F41] hover:bg-[#102A54] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  <span>Ücretsiz Teklif Al</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
