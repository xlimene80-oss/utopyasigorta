import React, { useEffect } from 'react';
import {
  X,
  Sparkles,
  ArrowRight,
  MessageCircle,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import { useAgesaCampaigns } from '../hooks/useAgesaCampaigns';
import { useSiteSettings, normalizeWhatsAppDigits } from '../context/SiteSettingsContext';

export default function CampaignModal({ isOpen, onClose, onRequestQuote }) {
  const { settings } = useSiteSettings();
  const { campaigns, source } = useAgesaCampaigns();

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const whatsappDigits =
    normalizeWhatsAppDigits(settings.whatsapp || settings.phone || '') || '905415078890';

  const handleCampaignQuote = (camp) => {
    onClose();
    if (onRequestQuote) {
      onRequestQuote(camp.productTab || 'bes', camp.title, {
        extraNote: `Kampanya talebi: ${camp.title}`,
      });
    }
  };

  const handleWhatsApp = (campTitle) => {
    const text = encodeURIComponent(
      `Merhaba Volkan Bey, "${campTitle}" kampanyası hakkında bilgi almak istiyorum.`
    );
    window.open(`https://wa.me/${whatsappDigits}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-5 bg-[#0B1F41]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="campaign-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-[#E2E8F0] overflow-hidden flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative bg-gradient-to-r from-[#0B1F41] via-[#102A54] to-[#005866] text-white px-5 py-4 sm:px-7 sm:py-5 shrink-0">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1.5 pr-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-[#7CE7EF] text-[11px] font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {source === 'agesa.com.tr'
                    ? 'AgeSA Resmi Güncel Fırsatlar'
                    : 'AgeSA Yetkili Acente Fırsatları'}
                </span>
              </div>
              <h2
                id="campaign-modal-title"
                className="text-lg sm:text-2xl font-extrabold leading-tight text-white"
              >
                Güncel Kampanyalarımız &amp; Özel Fırsatlar
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors shrink-0 cursor-pointer"
              aria-label="Kampanya penceresini kapat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="p-4 sm:p-6 overflow-y-auto overscroll-contain flex-1 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            {campaigns.slice(0, 4).map((camp) => (
              <div
                key={camp.id}
                className="group bg-[#F8FAFC] rounded-2xl border border-[#E2E8F0] hover:border-[#00A8B5] overflow-hidden flex flex-col transition-all shadow-warm-xs"
              >
                <div className="relative h-32 sm:h-36 bg-[#E2E8F0] overflow-hidden shrink-0">
                  <img
                    src={camp.image || '/images/photos/bes.jpg'}
                    alt={camp.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/images/photos/bes.jpg';
                    }}
                  />
                  <span
                    className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full text-[10px] font-bold text-white shadow-sm"
                    style={{ backgroundColor: camp.color || '#FF5A36' }}
                  >
                    {camp.tag || camp.badge || 'Güncel Fırsat'}
                  </span>
                </div>

                <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between gap-3">
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-extrabold text-[#0B1F41] leading-snug line-clamp-2">
                      {camp.title}
                    </h3>
                    <p className="text-xs text-[#475569] leading-relaxed line-clamp-3">
                      {camp.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => handleCampaignQuote(camp)}
                      className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#0B1F41] hover:bg-[#102A54] text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      <span>Teklif Al</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleWhatsApp(camp.title)}
                      className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl bg-white border border-[#CBD5E1] hover:border-[#00A8B5] text-[#00A8B5] transition-colors cursor-pointer"
                      aria-label="WhatsApp ile bilgi al"
                      title="WhatsApp ile sor"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 py-3.5 sm:px-6 sm:py-4 bg-[#F8FAFC] border-t border-[#E2E8F0] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 shrink-0">
          <div className="flex items-center gap-2 text-xs text-[#475569]">
            <ShieldCheck className="w-4 h-4 text-[#00A8B5] shrink-0" />
            <span>Volkan Özkanlı Sigorta • AgeSA Yetkili Acentesi</span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="https://www.agesa.com.tr/kampanyalar"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs font-bold text-[#0B1F41] hover:border-[#00A8B5] transition-colors"
            >
              <span>AgeSA.com.tr</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 sm:flex-none min-h-[44px] px-5 py-2 rounded-xl bg-[#FF5A36] hover:bg-[#E54826] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              Siteye Devam Et
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
