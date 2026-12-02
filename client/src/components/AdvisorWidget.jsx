import React, { useState } from 'react';
import {
  MessageSquareText,
  X,
  Send,
  CheckCircle2,
  Phone,
  ShieldCheck,
  RotateCcw
} from 'lucide-react';
import Button from './ui/Button';
import Input from './ui/Input';

export default function AdvisorWidget({ onOpenKvkk, isBannerOpen = false }) {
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
      setErrorMsg('Mesajınızı iletebilmek için Aydınlatma Metni onayını işaretlemeniz gerekmektedir.');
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
          kvkkVersion: '1.0',
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setReferenceNo(data.referenceNo || '');
        setSubmitted(true);
      } else {
        setErrorMsg(
          data.error || 'Mesajınız gönderilemedi. Lütfen telefon numaranızı kontrol edip tekrar deneyiniz.'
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
        isBannerOpen ? 'bottom-[7.5rem] sm:bottom-[5.5rem]' : 'bottom-5'
      } right-4 sm:right-6 z-40 transition-all duration-300`}
    >
      {/* Expanded Modal Card */}
      {isOpen ? (
        <div className="w-[calc(100vw-2rem)] sm:w-88 bg-surface-white rounded-3xl border border-border-subtle shadow-warm-lg overflow-hidden animate-in fade-in slide-in-from-bottom-3 duration-200">
          {/* Header */}
          <div className="bg-[#0E7C66] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="w-9 h-9 rounded-full bg-white/15 border border-white/30 flex items-center justify-center font-serif font-bold text-sm text-white">
                  ÜS
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border border-[#0E7C66] rounded-full" />
              </div>

              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <h4 className="font-serif font-bold text-sm leading-tight">
                    Müşteri Danışmanı
                  </h4>
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-200" />
                </div>
                <p className="text-[10px] text-white/80">
                  Çevrim içi • Ortalama yanıt 3 dk
                </p>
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
              <div className="py-5 text-center space-y-3.5 animate-in fade-in zoom-in-95 duration-200">
                <div className="w-12 h-12 rounded-full bg-brand-primary-light text-brand-primary mx-auto flex items-center justify-center border border-brand-primary/20">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-primary bg-brand-primary-light px-2.5 py-1 rounded-full">
                    Takip No: {referenceNo}
                  </span>
                  <h5 className="font-serif text-base font-bold text-dark mt-2">
                    Mesajınız Danışmanımıza İletildi
                  </h5>
                  <p className="text-xs text-dark-muted max-w-xs mx-auto mt-1 leading-relaxed">
                    Sayın <strong>{formData.fullName}</strong>, temsilcimiz <strong>{formData.phone}</strong> numaranızdan kısa süre içinde dönüş yapacaktır.
                  </p>
                </div>

                <div className="pt-2 flex flex-col gap-2">
                  <Button
                    variant="subtle"
                    size="sm"
                    icon={RotateCcw}
                    onClick={handleReset}
                  >
                    Yeni Soru Sor
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Kapat
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-3.5">
                {/* Friendly Greeting Speech Bubble */}
                <div className="p-3 rounded-xl bg-surface-soft border border-border-subtle/80 text-xs text-dark leading-relaxed flex items-start gap-2">
                  <MessageSquareText className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                  <p>
                    Merhaba! Ben Ütopya Sigorta danışmanınız. Poliçeler veya merak ettiğiniz her konuda bana buradan yazabilirsiniz.
                  </p>
                </div>

                {/* Form */}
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

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold tracking-wide text-dark/80">
                      Sormak İstediğiniz
                    </label>
                    <textarea
                      rows={2}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Örn: Kasko ve trafik yenilemem hakkında..."
                      className="w-full rounded-xl bg-surface-white border border-border-subtle text-xs text-dark placeholder:text-dark-muted/50 p-2.5 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15 transition-all resize-none"
                    />
                  </div>

                  {/* Onay Kutuları */}
                  <div className="pt-1 pb-1 space-y-2 text-left border-t border-border-subtle/80">
                    <label className="flex items-start gap-2 text-[11px] text-dark/90 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={kvkkConsent}
                        onChange={(e) => {
                          setKvkkConsent(e.target.checked);
                          if (errorMsg) setErrorMsg('');
                        }}
                        className="mt-0.5 w-3.5 h-3.5 rounded border-border-subtle text-brand-primary focus:ring-brand-primary shrink-0 accent-[#0E7C66]"
                      />
                      <span className="leading-tight">
                        <a
                          href="#/kvkk"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-brand-primary underline hover:text-brand-primary-hover"
                        >
                          Aydınlatma Metni
                        </a>
                        'ni okudum, kabul ediyorum.{' '}
                        <span className="text-red-500 font-bold">*</span>
                      </span>
                    </label>

                    <label className="flex items-start gap-2 text-[11px] text-dark-muted cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={marketingConsent}
                        onChange={(e) => setMarketingConsent(e.target.checked)}
                        className="mt-0.5 w-3.5 h-3.5 rounded border-border-subtle text-brand-primary focus:ring-brand-primary shrink-0 accent-[#0E7C66]"
                      />
                      <span className="leading-tight">
                        Kampanya ve duyurular için ticari ileti onayı veriyorum. (İsteğe bağlı)
                      </span>
                    </label>
                  </div>

                  {errorMsg && (
                    <p className="text-xs text-red-500 font-medium">{errorMsg}</p>
                  )}

                  {/* Primary green button (Mercan sadece ana Teklif Al butonlarında kullanılır) */}
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    fullWidth
                    disabled={loading || !kvkkConsent}
                    icon={Send}
                    iconPosition="right"
                    className={`font-semibold text-xs transition-opacity ${!kvkkConsent ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    {loading ? 'Gönderiliyor...' : 'Danışmana İlet'}
                  </Button>

                  <p className="text-[10px] text-center text-dark-muted/70 leading-normal">
                    Lisanslı uzmanlarımız yanıtlar. Verileriniz{' '}
                    <button
                      type="button"
                      onClick={onOpenKvkk}
                      className="underline hover:text-brand-primary cursor-pointer font-medium"
                    >
                      KVKK Metni
                    </button>
                    'ne uygun korunur.
                  </p>
                </form>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Collapsed Discrete Floating Button: Subtle #0E7C66 */
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-2 bg-[#0E7C66] text-white px-3 py-2 sm:px-3.5 sm:py-2 rounded-full shadow-warm-md hover:bg-[#095445] hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer border border-white/15"
          aria-label="Danışmana Sorun"
          title="Müşteri Danışmanına Sorun"
        >
          <div className="relative flex items-center justify-center">
            <MessageSquareText className="w-4 h-4 text-white" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-300 rounded-full" />
          </div>

          <span className="text-xs font-semibold tracking-wide">
            Danışmana Sorun
          </span>
        </button>
      )}
    </div>
  );
}
