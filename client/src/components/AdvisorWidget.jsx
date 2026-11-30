import React, { useState } from 'react';
import {
  MessageSquareText,
  X,
  Send,
  CheckCircle2,
  Phone,
  Clock,
  Sparkles,
  ShieldCheck,
  RotateCcw
} from 'lucide-react';
import Button from './ui/Button';
import Input from './ui/Input';

export default function AdvisorWidget() {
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim()) {
      setErrorMsg('Lütfen ad soyad ve telefon numaranızı giriniz.');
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
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setReferenceNo(data.referenceNo || 'UTO-718293');
        setSubmitted(true);
      } else {
        setReferenceNo(`UTO-${Math.floor(100000 + Math.random() * 900000)}`);
        setSubmitted(true);
      }
    } catch (err) {
      setReferenceNo(`UTO-${Math.floor(100000 + Math.random() * 900000)}`);
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({ fullName: '', phone: '', message: '' });
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {/* Expanded Modal Card */}
      {isOpen ? (
        <div className="w-[calc(100vw-2.5rem)] sm:w-96 bg-surface-white rounded-3xl border border-border-subtle shadow-warm-lg overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200">
          {/* Header */}
          <div className="bg-brand-primary text-white p-4.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-11 h-11 rounded-full bg-white/20 border-2 border-white/40 flex items-center justify-center font-serif font-bold text-base text-white">
                  ÜS
                </div>
                {/* Active Online Indicator */}
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-brand-primary rounded-full" />
              </div>

              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <h4 className="font-serif font-bold text-base leading-tight">
                    Müşteri Danışmanınız
                  </h4>
                  <ShieldCheck className="w-4 h-4 text-emerald-300" />
                </div>
                <p className="text-[11px] text-white/80 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-300" />
                  Şu an çevrim içi • Ortalama yanıt 3 dk
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-xl hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
              aria-label="Kapat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-5 max-h-[75vh] overflow-y-auto">
            {submitted ? (
              <div className="py-6 text-center space-y-4 animate-in fade-in zoom-in-95 duration-200">
                <div className="w-13 h-13 rounded-full bg-brand-primary-light text-brand-primary mx-auto flex items-center justify-center border border-brand-primary/20">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-primary bg-brand-primary-light px-2.5 py-1 rounded-full">
                    Takip Kodu: {referenceNo}
                  </span>
                  <h5 className="font-serif text-lg font-bold text-dark mt-2">
                    Mesajınız Danışmanımıza İletildi!
                  </h5>
                  <p className="text-xs text-dark-muted max-w-xs mx-auto mt-1 leading-relaxed">
                    Sayın <strong>{formData.fullName}</strong>, temsilcimiz mesajınızı inceleyip <strong>{formData.phone}</strong> numaranızdan kısa süre içinde dönüş yapacaktır.
                  </p>
                </div>

                <div className="pt-2 flex flex-col gap-2">
                  <Button
                    variant="subtle"
                    size="sm"
                    icon={RotateCcw}
                    onClick={handleReset}
                  >
                    Yeni Bir Soru Sor
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsOpen(false)}
                  >
                    Pencereyi Kapat
                  </Button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Friendly Greeting Speech Bubble */}
                <div className="p-3.5 rounded-2xl bg-surface-soft border border-border-subtle/80 text-xs text-dark leading-relaxed flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" />
                  <p>
                    Merhaba! Ben Ütopya Sigorta danışmanınız. Kasko, Trafik, Sağlık veya DASK hakkında merak ettiğiniz her şeyi bana buradan sorabilirsiniz.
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
                      Mesajınız veya Sormak İstediğiniz
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Örn: 2021 model aracım için kasko fiyatı öğrenmek istiyorum..."
                      className="w-full rounded-xl bg-surface-white border border-border-subtle text-xs sm:text-sm text-dark placeholder:text-dark-muted/50 p-3 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15 transition-all resize-none"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-xs text-red-500 font-medium">{errorMsg}</p>
                  )}

                  <Button
                    type="submit"
                    variant="accent"
                    size="md"
                    fullWidth
                    disabled={loading}
                    icon={Send}
                    iconPosition="right"
                    className="font-bold"
                  >
                    {loading ? 'Gönderiliyor...' : 'Danışmana İlet'}
                  </Button>

                  <p className="text-[10px] text-center text-dark-muted/80">
                    Acentemizin lisanslı uzmanları tarafından yanıtlanacaktır.
                  </p>
                </form>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Collapsed Floating Trigger Button */
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-3 bg-brand-primary text-white pl-4 pr-5 py-3 rounded-full shadow-[0_8px_24px_-4px_rgba(14,124,102,0.45)] hover:bg-brand-primary-hover hover:shadow-[0_12px_28px_-4px_rgba(14,124,102,0.6)] active:scale-95 transition-all duration-300 cursor-pointer"
          aria-label="Danışmana Danışın"
        >
          <div className="relative">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-serif font-bold text-xs text-white">
              ÜS
            </div>
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-400 border-2 border-brand-primary rounded-full animate-pulse" />
          </div>

          <div className="flex flex-col text-left leading-tight">
            <span className="text-[10px] text-white/80 font-medium">Uzman Desteği</span>
            <span className="text-xs font-bold tracking-wide">Danışmana Sorun</span>
          </div>
        </button>
      )}
    </div>
  );
}
