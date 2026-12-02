import React, { useState, useEffect } from 'react';
import { Camera, Upload, CheckCircle, AlertCircle, X, ArrowRight, PhoneCall } from 'lucide-react';
import Button from './ui/Button';
import { siteConfig } from '../config/site';

export default function ClaimModal({ isOpen, onClose, onOpenKvkk }) {
  const [step, setStep] = useState(1); // 1: Form, 2: Success
  const [formData, setFormData] = useState({
    fullName: '',
    tc: '',
    phone: '',
    plate: '',
    incidentDate: '',
    incidentLocation: '',
    description: '',
    photos: [],
  });
  const [kvkkConsent, setKvkkConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [trackingNo, setTrackingNo] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      setFormData((prev) => ({
        ...prev,
        photos: [...prev.photos, ...files.map((f) => f.name)],
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const digitsOnly = formData.phone.replace(/\D/g, '');

    if (formData.fullName.trim().length < 2) {
      setErrorMsg('Lütfen ad soyad veya ünvan bilgisini eksiksiz giriniz.');
      return;
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      setErrorMsg('Lütfen geçerli bir cep telefonu numarası giriniz.');
      return;
    }
    if (!kvkkConsent) {
      setErrorMsg('Hasar ihbarını iletebilmek için KVKK Aydınlatma Metni onayı gereklidir.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          phone: formData.phone.trim(),
          productType: 'hasar_bildirimi',
          source: 'claim_modal',
          message: `Hasar İhbarı (${formData.incidentDate || '-'} / ${formData.incidentLocation || '-'}): ${formData.description}`,
          details: {
            plateNumber: formData.plate,
            idNumber: formData.tc,
            incidentDate: formData.incidentDate,
            incidentLocation: formData.incidentLocation,
            attachedPhotoNames: formData.photos,
          },
          kvkkConsent: true,
          marketingConsent: false,
          consentTimestamp: new Date().toISOString(),
          kvkkVersion: '1.0',
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setTrackingNo(data.referenceNo || '');
        setStep(2);
      } else {
        setErrorMsg(
          data.error ||
            'Hasar ihbarı kaydedilirken bir hata oluştu. Acil destek için lütfen telefonla arayın.'
        );
      }
    } catch {
      setErrorMsg(
        `Sunucuya ulaşılamadı. Acil hasar desteği için doğrudan ${siteConfig.contact?.phone || '0532 681 37 41'} numarasından bizi arayabilirsiniz.`
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      tc: '',
      phone: '',
      plate: '',
      incidentDate: '',
      incidentLocation: '',
      description: '',
      photos: [],
    });
    setKvkkConsent(false);
    setErrorMsg('');
    setStep(1);
    onClose();
  };

  const whatsappNum = siteConfig.contact?.whatsapp || '905326813741';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-surface-white rounded-3xl shadow-warm-lg max-w-2xl w-full border border-border-subtle overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-brand-primary text-surface-white px-6 py-5 flex items-center justify-between relative overflow-hidden">
          <div className="flex items-center gap-3 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-surface-white border border-white/20">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-bold tracking-tight">
                Online Hasar Bildirim Merkezi
              </h2>
              <p className="text-xs text-white/85">
                Hasar ihbarınızı acentemize anında iletin, uzman ekibimiz sürecinizi başlatsın
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-surface-white flex items-center justify-center transition-colors cursor-pointer relative z-10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7 overflow-y-auto flex-1">
          {step === 1 ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="bg-brand-soft/80 border border-brand-primary/20 rounded-2xl p-3.5 text-xs text-dark-muted flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-brand-primary text-surface-white flex items-center justify-center shrink-0 mt-0.5 font-bold text-[11px]">
                  !
                </div>
                <div>
                  <span className="font-semibold text-dark">Acil Durum Bilgisi:</span> Can güvenliğinizi tehdit eden bir kaza durumunda önce{' '}
                  <strong className="text-dark">112 Acil Yardım</strong> hattını arayınız. Fotoğrafları isterseniz WhatsApp hattımızdan ({siteConfig.contact?.phone}) da iletebilirsiniz.
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-dark mb-1">
                    Ad Soyad / Unvan *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Adınız Soyadınız"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-soft border border-border-subtle focus:border-brand-primary focus:bg-surface-white focus:outline-none text-sm transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-dark mb-1">
                    T.C. Kimlik / Vergi No *
                  </label>
                  <input
                    type="text"
                    name="tc"
                    required
                    maxLength={11}
                    value={formData.tc}
                    onChange={handleChange}
                    placeholder="11 haneli T.C. No"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-soft border border-border-subtle focus:border-brand-primary focus:bg-surface-white focus:outline-none text-sm font-mono transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-dark mb-1">
                    Cep Telefonu *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="05XX XXX XX XX"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-soft border border-border-subtle focus:border-brand-primary focus:bg-surface-white focus:outline-none text-sm font-mono transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-dark mb-1">
                    Araç Plaka / Poliçe No
                  </label>
                  <input
                    type="text"
                    name="plate"
                    value={formData.plate}
                    onChange={handleChange}
                    placeholder="27 ABC 34"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-soft border border-border-subtle focus:border-brand-primary focus:bg-surface-white focus:outline-none text-sm font-mono uppercase transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-dark mb-1">
                    Olay Tarihi *
                  </label>
                  <input
                    type="date"
                    name="incidentDate"
                    required
                    value={formData.incidentDate}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-soft border border-border-subtle focus:border-brand-primary focus:bg-surface-white focus:outline-none text-sm transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-dark mb-1">
                  Olay Yeri / Şehir *
                </label>
                <input
                  type="text"
                  name="incidentLocation"
                  required
                  value={formData.incidentLocation}
                  onChange={handleChange}
                  placeholder="Örn: Gaziantep / Şehitkamil - Batıkent Mah."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-soft border border-border-subtle focus:border-brand-primary focus:bg-surface-white focus:outline-none text-sm transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-dark mb-1">
                  Hasar / Olay Açıklaması *
                </label>
                <textarea
                  name="description"
                  required
                  rows={3}
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Olayın nasıl gerçekleştiğini kısaca açıklayınız..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-soft border border-border-subtle focus:border-brand-primary focus:bg-surface-white focus:outline-none text-sm transition-all resize-none"
                />
              </div>

              {/* File list note */}
              <div>
                <label className="block text-xs font-semibold text-dark mb-1">
                  Belge / Fotoğraf Notu (Opsiyonel — Görselleri WhatsApp üzerinden de iletebilirsiniz)
                </label>
                <div className="border-2 border-dashed border-border-subtle hover:border-brand-primary/50 rounded-2xl p-3.5 text-center bg-surface-soft/50 transition-colors relative">
                  <input
                    type="file"
                    multiple
                    accept="image/*,.pdf"
                    onChange={handleFileChange}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <div className="flex flex-col items-center gap-1">
                    <Upload className="w-5 h-5 text-brand-primary" />
                    <p className="text-xs font-semibold text-dark">
                      Tutanak veya fotoğraf adlarını ihbara ekleyin
                    </p>
                  </div>
                </div>
                {formData.photos.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {formData.photos.map((fileName, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand-primary-light text-brand-primary text-xs font-mono border border-brand-primary/20"
                      >
                        <CheckCircle className="w-3 h-3" />
                        {fileName}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Mandatory KVKK Consent */}
              <label className="flex items-start gap-2.5 text-xs text-dark/90 cursor-pointer select-none pt-1">
                <input
                  type="checkbox"
                  checked={kvkkConsent}
                  onChange={(e) => {
                    setKvkkConsent(e.target.checked);
                    if (errorMsg) setErrorMsg('');
                  }}
                  className="mt-0.5 w-4 h-4 rounded border-border-subtle accent-[#0E7C66] shrink-0"
                />
                <span className="leading-tight">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      if (onOpenKvkk) onOpenKvkk();
                    }}
                    className="font-semibold text-brand-primary underline cursor-pointer"
                  >
                    KVKK Aydınlatma Metni
                  </button>
                  &apos;ni okudum, hasar ihbarı sürecim kapsamında verilerimin işlenmesini kabul ediyorum.{' '}
                  <span className="text-red-500 font-bold">*</span>
                </span>
              </label>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="pt-1">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  disabled={loading || !kvkkConsent}
                  icon={ArrowRight}
                  iconPosition="right"
                >
                  {loading ? 'Hasar İhbarı Gönderiliyor...' : 'Hasar İhbarını Tamamla ve Gönder'}
                </Button>
              </div>
            </form>
          ) : (
            <div className="space-y-5 py-6 text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto border border-emerald-200">
                <CheckCircle className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="font-serif text-2xl font-bold text-dark">Hasar İhbarınız Alındı!</h3>
                <p className="text-sm text-dark-muted max-w-md mx-auto">
                  Hasar kaydınız acente sistemimize başarıyla iletilmiştir. Uzman danışmanımız en kısa sürede sizi arayacaktır.
                </p>
              </div>

              {trackingNo && (
                <div className="bg-brand-soft/70 border border-brand-primary/20 rounded-2xl p-4 max-w-sm mx-auto">
                  <span className="text-xs text-dark-muted block">Hasar Takip Numarası</span>
                  <span className="font-mono text-xl font-bold text-brand-primary tracking-wider">
                    {trackingNo}
                  </span>
                </div>
              )}

              <div className="bg-surface-soft border border-border-subtle rounded-2xl p-4 text-xs text-dark-muted max-w-md mx-auto flex items-center gap-3 text-left">
                <div className="w-8 h-8 rounded-lg bg-brand-primary-light text-brand-primary flex items-center justify-center shrink-0">
                  <PhoneCall className="w-4 h-4" />
                </div>
                <div>
                  Kaza tutanağı ve olay yeri fotoğraflarını{' '}
                  <a
                    href={`https://wa.me/${whatsappNum}?text=${encodeURIComponent(
                      `Merhaba, ${trackingNo} numaralı hasar ihbarım için kaza fotoğraflarını paylaşıyorum.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-brand-primary underline"
                  >
                    WhatsApp hattımıza
                  </a>{' '}
                  anında gönderebilirsiniz.
                </div>
              </div>

              <div className="pt-2">
                <Button variant="primary" size="md" onClick={handleReset}>
                  Ana Sayfaya Dön
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-surface-soft px-6 py-4 border-t border-border-subtle flex items-center justify-between text-xs text-dark-muted">
          <span>Ütopya Sigorta • 7/24 Hasar Destek Hattı ({siteConfig.contact?.phone})</span>
          <button
            type="button"
            onClick={onClose}
            className="font-medium text-dark hover:text-brand-primary transition-colors cursor-pointer"
          >
            Kapat
          </button>
        </div>
      </div>
    </div>
  );
}
