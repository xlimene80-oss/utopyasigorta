import React from 'react';
import {
  Sparkles,
  ArrowRight,
  MessageCircle,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import { useAgesaCampaigns } from '../hooks/useAgesaCampaigns';
import { useSiteSettings, normalizeWhatsAppDigits } from '../context/SiteSettingsContext';

export default function CampaignShowcase({ onScrollToQuote }) {
  const { settings } = useSiteSettings();
  const { campaigns, source } = useAgesaCampaigns();

  const whatsappDigits =
    normalizeWhatsAppDigits(settings.whatsapp || settings.phone || '') || '905415078890';
  const instagramUrl =
    settings.instagramUrl || 'https://www.instagram.com/danismanimvolkanozkanli/';

  const handleWhatsAppCampaign = (campaignTitle) => {
    const text = encodeURIComponent(
      `Merhaba Volkan Bey, "${campaignTitle}" kampanyası hakkında bilgi almak istiyorum.`
    );
    window.open(`https://wa.me/${whatsappDigits}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="kampanyalar"
      className="scroll-mt-24 py-12 sm:py-16 lg:py-20 bg-[#F8FAFC] border-b border-border-subtle overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2.5 max-w-2xl text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF5A36]/10 text-[#FF5A36] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {source === 'agesa.com.tr' ? 'AgeSA Güncel Kampanyalar' : 'Güncel Kampanyalar'}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1F41] leading-tight">
              Geleceğinizi Korurken <span className="text-[#00A8B5]">Kazandıran</span> Fırsatlar
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              AgeSA&apos;nın güncel kampanyaları ve acentemize özel avantajları buradan takip
              edebilirsiniz.
            </p>
          </div>

          <a
            href="https://www.agesa.com.tr/kampanyalar"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-[#CBD5E1] text-xs font-bold text-[#0B1F41] hover:border-[#00A8B5] hover:text-[#008C97] transition-colors shrink-0 self-start sm:self-auto"
          >
            <span>Tüm AgeSA Kampanyaları</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Campaigns Grid: 1 col phone, 2 cols tablet & desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
          {campaigns.slice(0, 4).map((camp) => (
            <article
              key={camp.id}
              className="group bg-white rounded-2xl border border-[#E2E8F0] hover:border-[#00A8B5]/60 hover:shadow-warm-lg transition-all duration-300 overflow-hidden flex flex-col"
            >
              <div className="relative h-44 sm:h-48 bg-[#E2E8F0] overflow-hidden shrink-0">
                <img
                  src={camp.image || '/images/photos/bes.jpg'}
                  alt={camp.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = '/images/photos/bes.jpg';
                  }}
                />
                <span
                  className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold text-white shadow-sm"
                  style={{ backgroundColor: camp.color || '#FF5A36' }}
                >
                  {camp.tag || camp.badge || 'Güncel Avantaj'}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#008C97]">
                    <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                    <span>Güncel Avantaj • AgeSA Özel</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#0B1F41] leading-snug group-hover:text-[#00A8B5] transition-colors">
                    {camp.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {camp.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onScrollToQuote && onScrollToQuote(camp.productTab || 'bes')}
                    className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B1F41] hover:bg-[#102A54] text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <span>Hemen Başvur</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleWhatsAppCampaign(camp.title)}
                    className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-bold text-[#0B1F41] hover:bg-[#E6F7F8] hover:border-[#00A8B5] transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 text-[#00A8B5]" />
                    <span>Detaylı Bilgi</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Compact Follow Strip */}
        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="text-left">
            <h3 className="text-sm sm:text-base font-extrabold text-[#0B1F41]">
              Güncel BES fon yorumları ve kampanya duyuruları için bizi takip edin
            </h3>
            <p className="text-xs text-[#64748B]">@danismanimvolkanozkanli • Instagram</p>
          </div>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#FF5A36] hover:bg-[#E54826] text-white text-xs font-bold transition-colors shrink-0"
          >
            <span>Instagram&apos;da Takip Et</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
