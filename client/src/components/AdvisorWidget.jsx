import React, { useState, useEffect } from 'react';
import {
  MessageSquareText,
  X,
  Send,
  CheckCircle2,
  ShieldCheck,
  RotateCcw,
} from 'lucide-react';
import Button from './ui/Button';
import Input from './ui/Input';
import { useSiteSettings, normalizeWhatsAppDigits } from '../context/SiteSettingsContext';

export default function AdvisorWidget({ onOpenKvkk, isBannerOpen = false }) {
  const { settings } = useSiteSettings();
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [referenceNo, setReferenceNo] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [kvkkConsent, setKvkkConsent] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);

  const advisorName = settings.advisorName || 'Volkan Özkanlı';
  const whatsappDigits =
    normalizeWhatsAppDigits(settings.whatsapp || settings.phone || '') || '905415078890';

  // Close on Escape key when panel is open
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim()) {
      setErrorMsg('Lütfen ad soyad ve telefon numaranızı giriniz.');
      return;
    }

    if (!kvkkConsent) {
      setErrorMsg('Mesajınızı iletebilmek için KVKK Aydınlatma Metni onayını işaretlemeniz zorunludur.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    const waText = [
      `Merhaba ${advisorName} Bey, web sitenizdeki Danışmana Sorun penceresinden yazıyorum:`,
      `• Ad Soyad: ${formData.fullName.trim()}`,
      `• Telefon: ${formData.phone.trim()}`,
      formData.message.trim() ? `• Mesajım: ${formData.message.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName,
          phone: formData.phone,
          message: formData.message,
          productType: 'danisman_mesaji',
          source: 'advisor_widget',
          kvkkConsent: true,
          marketingConsent: Boolean(marketingConsent),
          consentTimestamp: new Date().toISOString(),
          kvkkVersion: settings.kvkkVersion || '2.0',
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.referenceNo) {
        setReferenceNo(data.referenceNo);
      }
    } catch {
      // Non-blocking fallback to WhatsApp
    } finally {
      setLoading(false);
      setSubmitted(true);
      window.open(
        `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(waText)}`,
        '_blank',
        'noopener,noreferrer'
      );
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setKvkkConsent(false);
    setMarketingConsent(false);
    setFormData({ fullName: '', phone: '', message: '' });
  };

  if (isOpen) {
    return (
      <div
        className="fixed inset-0 z-[9999] flex items-end justify-end p-3 sm:p-5 bg-[#0B1F41]/45 backdrop-blur-[2px]"
        role="dialog"
        aria-modal="true"
        aria-label="Danışmana Sorun Sohbet Penceresi"
        onClick={() => setIsOpen(false)}
      >
        <div
          className="relative w-full max-w-[375px] bg-[#FFFFFF] rounded-2xl border border-border-subtle shadow-2xl overflow-hidden flex flex-col max-h-[min(82vh,calc(100vh-110px))]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Sticky Header - Always Visible with High-Contrast Close (X) Button */}
          <div className="sticky top-0 z-10 bg-[#0B1F41] text-white px-4 py-3 flex items-center justify-between gap-2 shrink-0 border-b border-white/10">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-10 h-10 rounded-full bg-white/15 border border-white/25 overflow-hidden shrink-0 shadow-sm flex items-center justify-center p-0.5">
                <img
                  src="/images/asistan-robot.png"
                  alt="Dijital Asistan Robot"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="text-left min-w-0">
                <div className="flex items-center gap-1.5">
                  <h4 className="font-bold text-sm leading-tight truncate">{advisorName}</h4>
                  <ShieldCheck className="w-3.5 h-3.5 text-[#00A8B5] shrink-0" />
                </div>
                <p className="text-[11px] text-[#7CE7EF] truncate">
                  AgeSA Hayat ve Emeklilik Yetkili Acentesi
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/15 hover:bg-white/25 active:scale-95 text-white transition-all cursor-pointer shrink-0 border border-white/25"
              aria-label="Asistan penceresini kapat"
              title="Kapat (ESC)"
            >
              <X className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>

          {/* Scrollable Body with Compact Spacing */}
          <div className="p-3.5 sm:p-4 flex-1 min-h-0 overflow-y-auto overscroll-contain">
            {submitted ? (
              <div className="py-4 text-center space-y-3">
                <div className="w-11 h-11 rounded-full bg-[#E6F7F8] text-[#008C97] mx-auto flex items-center justify-center border border-[#00A8B5]/25">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  {referenceNo && (
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#0B1F41] bg-[#F8FAFC] border border-border-subtle px-2.5 py-1 rounded-full">
                      Takip No: {referenceNo}
                    </span>
                  )}
                  <h5 className="text-base font-bold text-[#0B1F41] mt-2">
                    Mesajınız WhatsApp&apos;a Aktarıldı
                  </h5>
                  <p className="text-xs text-[#475569] max-w-xs mx-auto mt-1 leading-relaxed">
                    Sayın <strong>{formData.fullName}</strong>, danışmanımız{' '}
                    <strong>{advisorName}</strong> en kısa sürede size yanıt verecektir.
                  </p>
                </div>

                <div className="pt-1 flex flex-col gap-2">
                  <Button variant="subtle" size="sm" icon={RotateCcw} onClick={handleReset}>
                    Yeni Soru Sor
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
                    Kapat
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="px-3 py-2 rounded-xl bg-[#F8FAFC] border border-border-subtle text-[11px] text-[#334155] leading-snug flex items-start gap-2 text-left">
                  <MessageSquareText className="w-3.5 h-3.5 text-[#00A8B5] shrink-0 mt-0.5" />
                  <p>
                    %20 devlet katkılı BES, FonPro, çocuk BES, hayat veya tamamlayıcı sağlık
                    hakkında sorularınızı hemen iletebilirsiniz.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-2.5">
                  <Input
                    label="Adınız Soyadınız"
                    placeholder="Ad Soyad"
                    value={formData.fullName}
                    onChange={(e) => {
                      setFormData({ ...formData, fullName: e.target.value });
                      if (errorMsg) setErrorMsg('');
                    }}
                    required
                  />

                  <Input
                    label="Telefon Numaranız"
                    type="tel"
                    placeholder="05XX XXX XX XX"
                    value={formData.phone}
                    onChange={(e) => {
                      setFormData({ ...formData, phone: e.target.value });
                      if (errorMsg) setErrorMsg('');
                    }}
                    required
                  />

                  <div className="flex flex-col gap-1 text-left">
                    <label className="text-[11px] font-semibold tracking-wide text-[#334155]">
                      Sormak İstediğiniz
                    </label>
                    <textarea
                      rows={2}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Örn: BES fon dağılımı, Çocuk BES veya TSS..."
                      className="w-full rounded-xl bg-[#FFFFFF] border border-border-subtle text-sm lg:text-xs text-[#334155] placeholder:text-[#64748B]/60 p-2 focus:outline-none focus:border-[#0B1F41] focus:ring-2 focus:ring-[#0B1F41]/15 transition-all resize-none"
                    />
                  </div>

                  <div className="pt-1.5 space-y-1.5 text-left border-t border-border-subtle">
                    <label className="flex items-start gap-2 text-[11px] text-[#334155] cursor-pointer select-none">
                      <input
                        type="checkbox"
                        required
                        checked={kvkkConsent}
                        onChange={(e) => {
                          setKvkkConsent(e.target.checked);
                          if (errorMsg) setErrorMsg('');
                        }}
                        className="mt-0.5 w-3.5 h-3.5 rounded border-border-subtle text-[#0B1F41] shrink-0 accent-[#0B1F41]"
                      />
                      <span className="leading-tight">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            if (onOpenKvkk) onOpenKvkk();
                          }}
                          className="font-bold text-[#0B1F41] underline hover:text-[#008C97] cursor-pointer"
                        >
                          KVKK Aydınlatma Metni
                        </button>
                        &apos;ni okudum, kabul ediyorum.{' '}
                        <span className="text-[#FF5A36] font-bold">*</span>
                      </span>
                    </label>

                    <label className="flex items-start gap-2 text-[10.5px] text-[#64748B] cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={marketingConsent}
                        onChange={(e) => setMarketingConsent(e.target.checked)}
                        className="mt-0.5 w-3.5 h-3.5 rounded border-border-subtle text-[#0B1F41] shrink-0 accent-[#0B1F41]"
                      />
                      <span className="leading-tight">
                        Bilgilendirme ve duyurular için ticari ileti onayı veriyorum. (İsteğe bağlı)
                      </span>
                    </label>
                  </div>

                  {errorMsg && (
                    <p className="text-[11px] text-[#E54826] bg-[#FFF1EE] border border-[#FF5A36]/30 rounded-lg px-2.5 py-1.5 font-semibold">
                      {errorMsg}
                    </p>
                  )}

                  <Button
                    type="submit"
                    variant="accent"
                    size="md"
                    fullWidth
                    disabled={loading || !kvkkConsent}
                    icon={Send}
                    iconPosition="right"
                    className="font-bold text-xs min-h-[44px]"
                  >
                    {loading ? 'İletiliyor...' : 'WhatsApp ile Danışmana İlet'}
                  </Button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`fixed ${
        isBannerOpen ? 'fab-bottom-banner' : 'fab-bottom'
      } fab-right z-40 transition-all duration-300`}
    >
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="group relative block bg-transparent border-0 p-0 focus:outline-none cursor-pointer select-none"
        aria-label="Dijital Asistan - Danışmana Sorun"
        title="Dijital Asistan - Danışmana Sorun"
      >
        <span className="robot-mascot-float robot-mascot-shadow block w-[74px] h-[74px] sm:w-[90px] sm:h-[90px] lg:w-[104px] lg:h-[104px]">
          <img
            src="/images/asistan-robot.png"
            alt="Dijital Asistan"
            draggable="false"
            className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
          />
        </span>
      </button>
    </div>
  );
}
