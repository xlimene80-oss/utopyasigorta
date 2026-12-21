import React, { useState } from 'react';
import {
  ShieldCheck,
  ArrowRight,
  Users,
  Award,
  TrendingUp,
  Sparkles,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';
import { useSiteSettings, normalizeWhatsAppDigits } from '../context/SiteSettingsContext';

const HERO_TABS = [
  {
    id: 'bes',
    label: 'BES',
    title: 'Bireysel Emeklilik (BES) Planı',
    desc: '%20 devlet katkısı ve FonPro uzman fon yönetimi ile birikimlerinizi güvenle büyütün.',
    bullets: ['%20 Devlet Katkısı', 'Aktif Fon Dağılımı', '18 Yaş Altı Çocuk BES'],
    cta: 'BES Teklifi Al',
  },
  {
    id: 'hayat',
    label: 'Hayat',
    title: 'Hayat Sigortası Paketleri',
    desc: 'Sevdikleriniz için güçlü yaşam güvencesi ve gelir vergisi indirimi avantajı.',
    bullets: ['Vergi Avantajı', 'Esnek Teminat', 'Aile Koruması'],
    cta: 'Hayat Teklifi Al',
  },
  {
    id: 'saglik',
    label: 'Sağlık',
    title: 'Tamamlayıcı Sağlık (TSS)',
    desc: 'Anlaşmalı özel hastanelerde SGK güvencenizi tamamlayın, fark ücreti ödemeyin.',
    bullets: ['Geniş Hastane Ağı', 'Aile İndirimi', 'Hızlı Provizyon'],
    cta: 'Sağlık Teklifi Al',
  },
  {
    id: 'ferdi_kaza',
    label: 'Kaza',
    title: 'Ferdi Kaza & Ek Güvence',
    desc: 'Beklenmedik kazalara karşı 7/24 ekonomik ve kapsamlı kişisel koruma.',
    bullets: ['7/24 Koruma', 'Tedavi Desteği', 'Uygun Primler'],
    cta: 'Kaza Teklifi Al',
  },
];

export default function Hero({ onScrollToQuote, onScrollToWizard }) {
  const { settings } = useSiteSettings();
  const [activeTab, setActiveTab] = useState(0);

  const levhaNo = settings.seddkLevhaNo || 'G231116-BKID';
  const whatsappDigits =
    normalizeWhatsAppDigits(settings.whatsapp || settings.phone || '') || '905415078890';
  const currentTab = HERO_TABS[activeTab] || HERO_TABS[0];

  const handleFindProduct = () => {
    if (onScrollToWizard) {
      onScrollToWizard();
    } else {
      const el = document.getElementById('urun-oneri-testi');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleQuickQuote = (tabId = currentTab.id) => {
    if (onScrollToQuote) {
      onScrollToQuote(tabId);
    } else {
      const el = document.getElementById('teklif-al');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleWhatsApp = () => {
    const msg = encodeURIComponent(
      `Merhaba Volkan Bey, "${currentTab.title}" hakkında hızlı bilgi ve teklif almak istiyorum.`
    );
    window.open(`https://wa.me/${whatsappDigits}?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-border-subtle bg-[#FAF8F4]"
      aria-labelledby="hero-title"
    >
      {/* Full-Bleed Warm Multi-Generational Family Photo Background */}
      <div
        className="absolute inset-0 bg-cover bg-[68%_22%] sm:bg-[64%_24%] lg:bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-aile.png')" }}
        aria-hidden="true"
      />

      {/* Left-to-Right Soft Warm White/Cream Gradient for Crystal-Clear Text Readability */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,253,249,0.96) 0%, rgba(255,252,246,0.90) 36%, rgba(255,252,246,0.62) 60%, rgba(255,250,242,0.18) 82%, rgba(255,250,242,0.06) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Mobile/Tablet Vertical Soft Veil so stacked content stays readable while keeping smiles bright */}
      <div
        className="absolute inset-0 pointer-events-none lg:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,253,249,0.88) 0%, rgba(255,252,246,0.72) 55%, rgba(255,252,246,0.88) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Main Content Container - Generous bottom padding so WhatsApp FAB never overlaps */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-32 sm:pt-14 sm:pb-36 lg:pt-20 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT COLUMN: Clean Headline + Two Clear CTAs */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-sm border border-[#0B1F41]/15 shadow-sm text-xs sm:text-sm font-semibold text-[#0B1F41]">
              <ShieldCheck className="w-4 h-4 text-[#00A8B5] shrink-0" />
              <span>AgeSA Hayat ve Emeklilik Yetkili Acentesi</span>
            </div>

            <div className="space-y-3.5">
              <h1
                id="hero-title"
                className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold leading-[1.14] tracking-tight text-[#0B1F41]"
              >
                Emekliliğiniz, Sağlığınız ve{' '}
                <span className="text-[#008C97]">Geleceğiniz</span> İçin Güvenilir Adres
              </h1>
              <p className="text-sm sm:text-base lg:text-lg text-[#1E293B] font-medium leading-relaxed max-w-xl">
                %20 devlet katkılı Bireysel Emeklilik (BES), 18 yaş altı Çocuk BES, vergi avantajlı
                hayat ve tamamlayıcı sağlık sigortalarında Volkan Özkanlı&apos;dan birebir
                danışmanlık alın.
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleFindProduct}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#FF5A36] hover:bg-[#E54826] text-white text-sm font-bold shadow-warm-md transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>Bana Uygun Ürünü Bul</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => handleQuickQuote(currentTab.id)}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0B1F41] hover:bg-[#102A54] text-white text-sm font-bold shadow-warm-sm transition-all cursor-pointer"
              >
                <span>Hızlı Teklif Al</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>

            {/* Trust Strip - Clear backdrop so it stays crisp */}
            <div className="inline-flex flex-wrap items-center gap-x-4 gap-y-2 px-3.5 py-2.5 rounded-2xl bg-white/85 backdrop-blur-sm border border-[#E2E8F0]/90 shadow-xs">
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#334155]">
                <Award className="w-4 h-4 text-[#00A8B5] shrink-0" />
                <span>
                  TOBB Levha: <strong className="text-[#0B1F41] font-mono">{levhaNo}</strong>
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#334155]">
                <Users className="w-4 h-4 text-[#00A8B5] shrink-0" />
                <span>Birebir Danışmanlık</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-[#334155]">
                <TrendingUp className="w-4 h-4 text-[#FF5A36] shrink-0" />
                <span>
                  <strong className="text-[#0B1F41]">%20</strong> Devlet Katkısı
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Sleek Translucent Quick Quote Card keeping family smiles visible */}
          <div className="lg:col-span-5 lg:col-start-8 w-full">
            <div className="relative w-full rounded-3xl bg-white/92 backdrop-blur-md border border-white/80 shadow-[0_20px_48px_-14px_rgba(11,31,65,0.22)] overflow-hidden p-5 sm:p-6 space-y-4">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#00A8B5] via-[#FF5A36] to-[#0B1F41]" />

              <div className="flex items-center justify-between gap-3 pt-1">
                <div>
                  <h2 className="text-lg sm:text-xl font-extrabold text-[#0B1F41]">
                    Hızlı Plan Seçimi
                  </h2>
                  <p className="text-xs text-[#475569] mt-0.5">
                    İlgilendiğiniz ürünü seçin, hemen teklif alın
                  </p>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E6F7F8] text-[#008C97] text-[11px] font-bold shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  AgeSA Yetkili
                </span>
              </div>

              {/* Clean 4-column tab grid */}
              <div className="grid grid-cols-4 gap-1.5" role="tablist" aria-label="Ürün seçimi">
                {HERO_TABS.map((tab, idx) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === idx}
                    onClick={() => setActiveTab(idx)}
                    className={`min-h-[44px] px-2 py-2 rounded-xl text-xs font-bold text-center transition-all cursor-pointer border ${
                      activeTab === idx
                        ? 'bg-[#00A8B5] text-white border-[#00A8B5] shadow-sm'
                        : 'bg-[#F8FAFC] text-[#0B1F41] border-[#E2E8F0] hover:bg-[#E6F7F8]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Active Tab Panel */}
              <div className="rounded-2xl bg-[#F8FAFC]/95 border border-[#E2E8F0] p-4 space-y-2.5">
                <h3 className="text-base font-extrabold text-[#0B1F41]">{currentTab.title}</h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {currentTab.desc}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {currentTab.bullets.map((b) => (
                    <span
                      key={b}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-[#E2E8F0] text-[11px] font-semibold text-[#0B1F41]"
                    >
                      <CheckCircle2 className="w-3 h-3 text-[#00A8B5] shrink-0" />
                      {b}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Actions */}
              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => handleQuickQuote(currentTab.id)}
                  className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#FF5A36] hover:bg-[#E54826] text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  <span>{currentTab.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="min-h-[48px] inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-[#E6F7F8] hover:bg-[#D1F0F3] text-[#008C97] text-sm font-bold transition-colors cursor-pointer"
                  aria-label="WhatsApp ile danış"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
