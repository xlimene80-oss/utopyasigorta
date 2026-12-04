import React, { useState, useEffect } from 'react';
import { Camera, Upload, CheckCircle, AlertCircle, X, ArrowRight, PhoneCall } from 'lucide-react';
import Button from './ui/Button';
import {
  useSiteSettings,
  normalizeWhatsAppDigits,
} from '../context/SiteSettingsContext';

export default function ClaimModal({ isOpen, onClose, onOpenKvkk }) {
  const { settings } = useSiteSettings();
  const [step, setStep] = useState(1);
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

  const phone = (settings.phone || '').trim();
  const whatsappDigits = normalizeWhatsAppDigits(settings.whatsapp || '');
  const hasWhatsapp = Boolean(whatsappDigits);
  const agencyTitle = settings.agencyTitle || 'Ütopya Sigorta - Allianz Yetkili Acentesi';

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
      setErrorMsg('Lütfen ad soyad veya unvan bilgisini eksiksiz giriniz.');
      return;
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      setErrorMsg('Lütfen geçerli bir cep telefonu numarası giriniz.');
      return;
    }
    if (!kvkkConsent) {
      setErrorMsg('Hasar ihbarını iletebilmek için KVKK Aydınlatma Metni onayı zorunludur.');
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
          kvkkVersion: settings.kvkkVersion || '1.1',
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setTrackingNo(data.referenceNo || '');
        setStep(2);
      } else {
        setErrorMsg(
          data.error || 'Hasar ihbarı kaydedilirken bir hata oluştu. Lütfen tekrar deneyiniz.'
        );
      }
    } catch {
      setErrorMsg(
        phone
          ? `Sunucuya ulaşılamadı. Acil destek için doğrudan ${phone} numarasından ulaşabilirsiniz.`
          : 'Sunucuya ulaşılamadı. Lütfen birkaç saniye sonra tekrar deneyiniz.'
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#002252]/60 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-[#FFFFFF] rounded-2xl shadow-warm-xl max-w-2xl w-full border border-border-subtle overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#003781] text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-white border border-white/20">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight">Online Hasar Bildirim Merkezi</h2>
              <p className="text-xs text-white/85">
                Hasar ihbarınızı acentemize iletin, uzman ekibimiz sürecinizi başlatsın
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-7 overflow-y-auto flex-1 text-left">
          {step === 1 ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="bg-[#F4F7FA] border border-[#003781]/20 rounded-xl p-3.5 text-xs text-[#414141] flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-[#003781] text-white flex items-center justify-center shrink-0 mt-0.5 font-bold text-[11px]">
                  !
                </div>
                <div>
                  <span className="font-bold text-[#003781]">Acil Durum Bilgisi:</span> Can
                  güvenliğinizi tehdit eden bir kaza durumunda önce{' '}
                  <strong>112 Acil Yardım</strong> hattını arayınız.
                  {phone ? ` Acente destek hattımız: ${phone}` : ''}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#414141] mb-1">
                    Ad Soyad / Unvan *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Adınız Soyadınız"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F7FA] border border-border-subtle focus:border-[#003781] focus:bg-[#FFFFFF] focus:outline-none text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#414141] mb-1">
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
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F7FA] border border-border-subtle focus:border-[#003781] focus:bg-[#FFFFFF] focus:outline-none text-sm font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#414141] mb-1">
                    Cep Telefonu *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="05XX XXX XX XX"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F7FA] border border-border-subtle focus:border-[#003781] focus:bg-[#FFFFFF] focus:outline-none text-sm font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#414141] mb-1">
                    Araç Plaka / Poliçe No
                  </label>
                  <input
                    type="text"
                    name="plate"
                    value={formData.plate}
                    onChange={handleChange}
                    placeholder="34 ABC 123"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F7FA] border border-border-subtle focus:border-[#003781] focus:bg-[#FFFFFF] focus:outline-none text-sm font-mono uppercase"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#414141] mb-1">
                    Olay Tarihi *
                  </label>
                  <input
                    type="date"
                    name="incidentDate"
                    required
                    value={formData.incidentDate}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F7FA] border border-border-subtle focus:border-[#003781] focus:bg-[#FFFFFF] focus:outline-none text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#414141] mb-1">
                  Olay Yeri / Şehir *
                </label>
                <input
                  type="text"
                  name="incidentLocation"
                  required
                  value={formData.incidentLocation}
                  onChange={handleChange}
                  placeholder="Örn: İl / İlçe - Mahalle"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F7FA] border border-border-subtle focus:border-[#003781] focus:bg-[#FFFFFF] focus:outline-none text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#414141] mb-1">
                  Hasar / Olay Açıklaması *
                </label>
                <textarea
                  name="description"
                  required
                  rows={3}
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Olayın nasıl gerçekleştiğini kısaca açıklayınız..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F7FA] border border-border-subtle focus:border-[#003781] focus:bg-[#FFFFFF] focus:outline-none text-sm resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#414141] mb-1">
                  Belge / Fotoğraf Notu (Opsiyonel)
                </label>
                <div className="border-2 border-dashed border-border-subtle hover:border-[#003781]/50 rounded-xl p-3.5 text-center bg-[#F4F7FA] transition-colors relative">
                  <input
                    type="file"
                    multiple
                    accept="image/*,.pdf"
                    onChange={handleFileChange}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <div className="flex flex-col items-center gap-1">
                    <Upload className="w-5 h-5 text-[#003781]" />
                    <p className="text-xs font-semibold text-[#414141]">
                      Tutanak veya fotoğraf adlarını ihbara ekleyin
                    </p>
                  </div>
                </div>
                {formData.photos.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {formData.photos.map((fileName, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand-primary-light text-[#003781] text-xs font-mono border border-[#003781]/20"
                      >
                        <CheckCircle className="w-3 h-3" />
                        {fileName}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Mandatory KVKK Consent */}
              <label className="flex items-start gap-2.5 text-xs text-[#414141] cursor-pointer select-none pt-1">
                <input
                  type="checkbox"
                  required
                  checked={kvkkConsent}
                  onChange={(e) => {
                    setKvkkConsent(e.target.checked);
                    if (errorMsg) setErrorMsg('');
                  }}
                  className="mt-0.5 w-4 h-4 rounded border-border-subtle accent-[#003781] shrink-0"
                />
                <span className="leading-tight">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      if (onOpenKvkk) onOpenKvkk();
                    }}
                    className="font-bold text-[#003781] underline cursor-pointer"
                  >
                    KVKK Aydınlatma Metni
                  </button>
                  &apos;ni okudum, hasar ihbarı sürecim kapsamında verilerimin işlenmesini onaylıyorum.{' '}
                  <span className="text-[#003781] font-bold">*</span>
                </span>
              </label>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-[#F4F7FA] border border-[#003781] text-xs text-[#003781] font-semibold flex items-start gap-2">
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
              <div className="w-16 h-16 rounded-full bg-brand-primary-light text-[#003781] flex items-center justify-center mx-auto border border-[#003781]/20">
                <CheckCircle className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-[#003781]">Hasar İhbarınız Alındı!</h3>
                <p className="text-sm text-[#414141] max-w-md mx-auto">
                  Hasar kaydınız acente sistemimize başarıyla iletilmiştir. Uzman danışmanımız en
                  kısa sürede sizi arayacaktır.
                </p>
              </div>

              {trackingNo && (
                <div className="bg-[#F4F7FA] border border-[#003781]/20 rounded-xl p-4 max-w-sm mx-auto">
                  <span className="text-xs text-[#5F6670] block">Hasar Takip Numarası</span>
                  <span className="font-mono text-xl font-bold text-[#003781] tracking-wider">
                    {trackingNo}
                  </span>
                </div>
              )}

              {hasWhatsapp && (
                <div className="bg-[#F4F7FA] border border-border-subtle rounded-xl p-4 text-xs text-[#414141] max-w-md mx-auto flex items-center gap-3 text-left">
                  <div className="w-8 h-8 rounded-lg bg-brand-primary-light text-[#003781] flex items-center justify-center shrink-0">
                    <PhoneCall className="w-4 h-4" />
                  </div>
                  <div>
                    Kaza tutanağı ve olay yeri fotoğraflarını{' '}
                    <a
                      href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
                        `Merhaba, ${trackingNo} numaralı hasar ihbarım için belgeleri paylaşıyorum.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#003781] underline"
                    >
                      WhatsApp hattımıza
                    </a>{' '}
                    anında gönderebilirsiniz.
                  </div>
                </div>
              )}

              <div className="pt-2">
                <Button variant="primary" size="md" onClick={handleReset}>
                  Ana Sayfaya Dön
                </Button>
              </div>
            </div>
          )}
        </div>

        <div className="bg-[#F4F7FA] px-6 py-4 border-t border-border-subtle flex items-center justify-between text-xs text-[#5F6670]">
          <span>
            {agencyTitle}
            {phone ? ` • ${phone}` : ''}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="font-semibold text-[#003781] hover:text-[#007AB3] cursor-pointer"
          >
            Kapat
          </button>
        </div>
      </div>
    </div>
  );
}
