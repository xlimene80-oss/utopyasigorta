import React, { useEffect } from 'react';
import {
  ShieldCheck,
  FileText,
  TrendingUp,
  MessageCircle,
  Phone,
  X,
  ExternalLink,
} from 'lucide-react';
import {
  useSiteSettings,
  normalizeTelHref,
  normalizeWhatsAppDigits,
} from '../context/SiteSettingsContext';

export default function CustomerPortalModal({ isOpen, onClose }) {
  const { settings } = useSiteSettings();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const agencyTitle =
    settings.agencyTitle || 'Volkan Özkanlı Sigorta Aracılık Hizmetleri';
  const phone = (settings.phone || '0541 507 88 90').trim();
  const telHref = normalizeTelHref(phone) || '+905415078890';
  const whatsappDigits =
    normalizeWhatsAppDigits(settings.whatsapp || phone) || '905415078890';

  const quickActions = [
    {
      icon: TrendingUp,
      title: 'BES Fon Dağılımı & FonPro Güncelleme Talebi',
      desc: 'Mevcut AgeSA BES sözleşmeniz için güncel piyasa koşullarına uygun fon dağılımı değerlendirmesi isteyin.',
      waMsg:
        'Merhaba Volkan Bey, mevcut AgeSA BES sözleşmemin fon dağılımını gözden geçirmek istiyorum.',
    },
    {
      icon: FileText,
      title: 'Poliçe PDF & Vergi İndirimi Ödeme Belgesi',
      desc: 'Hayat veya sağlık sigortası primlerinizin maaş/gelir vergisi matrahından düşülmesi için resmi ödeme makbuzu talep edin.',
      waMsg:
        'Merhaba Volkan Bey, poliçe PDF kopyamı ve gelir vergisi indirimi için prim ödeme belgemi rica ediyorum.',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1F41]/65 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-[#FFFFFF] rounded-3xl shadow-warm-xl max-w-xl w-full border border-border-subtle overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0B1F41] text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-xl bg-[#00A8B5]/20 flex items-center justify-center text-[#7CE7EF] border border-[#00A8B5]/35">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight">
                Müşteri Poliçe & AgeSA Bi&apos;Dünya İşlemleri
              </h2>
              <p className="text-xs text-white/80">
                Poliçe belge talebi, fon danışmanlığı ve dijital erişim
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-7 overflow-y-auto flex-1 text-left space-y-4">
          {quickActions.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-2xl bg-[#F8FAFC] border border-border-subtle space-y-3"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E6F7F8] border border-[#00A8B5]/25 text-[#008C97] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm sm:text-base font-bold text-[#0B1F41]">{item.title}</h3>
                    <p className="text-xs text-[#475569] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
                <a
                  href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(item.waMsg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A36] hover:bg-[#E54826] text-white text-xs font-bold transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp ile Hemen Talep Et</span>
                </a>
              </div>
            );
          })}

          <div className="p-4 rounded-2xl bg-[#E7EEF8]/60 border border-[#0B1F41]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-[#0B1F41]">AgeSA Bi&apos;Dünya Mobil & Web</p>
              <p className="text-[11px] text-[#475569]">
                Sözleşme birikimlerinizi resmi AgeSA internet şubesinden de anlık izleyebilirsiniz.
              </p>
            </div>
            <a
              href="https://www.agesa.com.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B1F41] text-white text-xs font-bold hover:bg-[#102A54] shrink-0"
            >
              <span>agesa.com.tr</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="pt-1 flex items-center justify-between text-xs text-[#475569]">
            <span>Doğrudan Danışman Hattı:</span>
            <a href={`tel:${telHref}`} className="inline-flex items-center gap-1.5 font-bold text-[#0B1F41] hover:underline">
              <Phone className="w-3.5 h-3.5 text-[#00A8B5]" />
              <span>{phone}</span>
            </a>
          </div>
        </div>

        <div className="bg-[#F8FAFC] px-6 py-3.5 border-t border-border-subtle flex items-center justify-between text-xs text-[#64748B]">
          <span>{agencyTitle}</span>
          <button
            type="button"
            onClick={onClose}
            className="font-bold text-[#0B1F41] hover:text-[#008C97] cursor-pointer"
          >
            Kapat
          </button>
        </div>
      </div>
    </div>
  );
}
