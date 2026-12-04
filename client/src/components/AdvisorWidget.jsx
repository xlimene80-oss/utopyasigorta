import React, { useState } from 'react';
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
import { useSiteSettings } from '../context/SiteSettingsContext';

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
          kvkkVersion: settings.kvkkVersion || '1.1',
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setReferenceNo(data.referenceNo || '');
        setSubmitted(true);
      } else {
        setErrorMsg(
          data.error ||
            'Mesajınız gönderilemedi. Lütfen telefon numaranızı kontrol edip tekrar deneyiniz.'
        );
      }
    } catch {
      setErrorMsg('Sunucuya ulaşılamadı. Lütfen birkaç saniye sonra tekrar deneyiniz.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setKvkkConsent(false);
    setMarketingConsent(false);
    setFormData({ fullName: '', phone: '', message: '' });
  };

  return (
    <div
      className={`fixed ${
        isBannerOpen ? 'bottom-[7.5rem] sm:bottom-[5.5rem]' : 'bottom-3 sm:bottom-4 md:bottom-5'
      } right-3 sm:right-4 md:right-6 z-40 transition-all duration-300`}
    >
      {isOpen ? (
        <div className="w-[calc(100vw-2rem)] sm:w-88 bg-[#FFFFFF] rounded-2xl border border-border-subtle shadow-warm-lg overflow-hidden">
          {/* Header */}
          <div className="bg-[#003781] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center p-1 shrink-0">
                <img src="/icon-192.png" alt="Ütopya Sigorta" className="w-full h-full object-contain" />
              </div>

              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <h4 className="font-bold text-sm leading-tight">Acente Danışmanı</h4>
                  <ShieldCheck className="w-3.5 h-3.5 text-[#9EDAF2]" />
                </div>
                <p className="text-[10px] text-white/80">Allianz Yetkili Acentesi</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
              aria-label="Kapat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4.5 max-h-[75vh] overflow-y-auto">
            {submitted ? (
              <div className="py-5 text-center space-y-3.5">
                <div className="w-12 h-12 rounded-full bg-brand-primary-light text-[#003781] mx-auto flex items-center justify-center border border-[#003781]/20">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#003781] bg-brand-primary-light px-2.5 py-1 rounded-full">
                    Takip No: {referenceNo}
                  </span>
                  <h5 className="text-base font-bold text-[#003781] mt-2">
                    Mesajınız Danışmanımıza İletildi
                  </h5>
                  <p className="text-xs text-[#414141] max-w-xs mx-auto mt-1 leading-relaxed">
                    Sayın <strong>{formData.fullName}</strong>, temsilcimiz{' '}
                    <strong>{formData.phone}</strong> numaranızdan en kısa sürede dönüş yapacaktır.
                  </p>
                </div>

                <div className="pt-2 flex flex-col gap-2">
                  <Button variant="subtle" size="sm" icon={RotateCcw} onClick={handleReset}>
                    Yeni Soru Sor
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
                    Kapat
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-3.5">
                <div className="p-3 rounded-xl bg-[#F4F7FA] border border-border-subtle text-xs text-[#414141] leading-relaxed flex items-start gap-2 text-left">
                  <MessageSquareText className="w-4 h-4 text-[#003781] shrink-0 mt-0.5" />
                  <p>
                    Merhaba! {settings.agencyTitle || 'Ütopya Sigorta - Allianz Yetkili Acentesi'}{' '}
                    olarak poliçeler ve teminatlar hakkında tüm sorularınızı buradan iletebilirsiniz.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3">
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

                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="text-xs font-semibold tracking-wide text-[#414141]">
                      Sormak İstediğiniz
                    </label>
                    <textarea
                      rows={2}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Örn: Kasko, TSS veya %20 devlet katkılı BES hakkında..."
                      className="w-full rounded-xl bg-[#FFFFFF] border border-border-subtle text-xs text-[#414141] placeholder:text-[#5F6670]/60 p-2.5 focus:outline-none focus:border-[#003781] focus:ring-2 focus:ring-[#003781]/15 transition-all resize-none"
                    />
                  </div>

                  {/* Mandatory KVKK Consent */}
                  <div className="pt-1 pb-1 space-y-2 text-left border-t border-border-subtle">
                    <label className="flex items-start gap-2 text-[11px] text-[#414141] cursor-pointer select-none">
                      <input
                        type="checkbox"
                        required
                        checked={kvkkConsent}
                        onChange={(e) => {
                          setKvkkConsent(e.target.checked);
                          if (errorMsg) setErrorMsg('');
                        }}
                        className="mt-0.5 w-3.5 h-3.5 rounded border-border-subtle text-[#003781] shrink-0 accent-[#003781]"
                      />
                      <span className="leading-tight">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            if (onOpenKvkk) onOpenKvkk();
                          }}
                          className="font-bold text-[#003781] underline hover:text-[#007AB3] cursor-pointer"
                        >
                          KVKK Aydınlatma Metni
                        </button>
                        &apos;ni okudum, kabul ediyorum.{' '}
                        <span className="text-[#003781] font-bold">*</span>
                      </span>
                    </label>

                    <label className="flex items-start gap-2 text-[11px] text-[#5F6670] cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={marketingConsent}
                        onChange={(e) => setMarketingConsent(e.target.checked)}
                        className="mt-0.5 w-3.5 h-3.5 rounded border-border-subtle text-[#003781] shrink-0 accent-[#003781]"
                      />
                      <span className="leading-tight">
                        Kampanya ve duyurular için ticari ileti onayı veriyorum. (İsteğe bağlı)
                      </span>
                    </label>
                  </div>

                  {errorMsg && (
                    <p className="text-xs text-[#003781] bg-[#F4F7FA] border border-[#003781]/30 rounded-lg p-2 font-semibold">
                      {errorMsg}
                    </p>
                  )}

                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    fullWidth
                    disabled={loading || !kvkkConsent}
                    icon={Send}
                    iconPosition="right"
                    className="font-semibold text-xs"
                  >
                    {loading ? 'Gönderiliyor...' : 'Danışmana İlet'}
                  </Button>
                </form>
              </div>
            )}
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="group flex items-center justify-center gap-1.5 bg-[#003781] text-white w-11 h-11 md:w-auto md:h-auto md:px-3.5 md:py-2.5 rounded-full shadow-warm-md hover:bg-[#002860] active:scale-95 transition-all duration-200 cursor-pointer border border-white/20"
          aria-label="Danışmana Sorun"
          title="Acente Danışmanına Sorun"
        >
          <MessageSquareText className="w-4.5 h-4.5 md:w-4 md:h-4 text-white shrink-0" />
          <span className="hidden md:inline text-xs font-semibold tracking-wide">Danışmana Sorun</span>
        </button>
      )}
    </div>
  );
}
