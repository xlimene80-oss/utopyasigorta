import React, { useState, useEffect } from 'react';
import {
  FileCheck2,
  CheckCircle,
  AlertCircle,
  X,
  MessageCircle,
} from 'lucide-react';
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
    supportType: 'BES Fon Dağılımı / FonPro Danışmanlığı',
    policyNo: '',
    description: '',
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

  const phone = (settings.phone || '0541 507 88 90').trim();
  const whatsappDigits =
    normalizeWhatsAppDigits(settings.whatsapp || phone) || '905415078890';
  const agencyTitle =
    settings.agencyTitle || 'Volkan Özkanlı Sigorta Aracılık Hizmetleri';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const digitsOnly = formData.phone.replace(/\D/g, '');

    if (formData.fullName.trim().length < 2) {
      setErrorMsg('Lütfen ad soyad bilgisini eksiksiz giriniz.');
      return;
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      setErrorMsg('Lütfen geçerli bir cep telefonu numarası giriniz.');
      return;
    }
    if (!kvkkConsent) {
      setErrorMsg('Destek talebini iletebilmek için KVKK Aydınlatma Metni onayı zorunludur.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    const waText = [
      'Merhaba Volkan Bey, web sitenizden Poliçe / Fon Destek talebi iletiyorum:',
      `• Ad Soyad: ${formData.fullName.trim()}`,
      `• Telefon: ${formData.phone.trim()}`,
      formData.tc ? `• T.C. / Vergi No: ${formData.tc.trim()}` : null,
      `• Konu: ${formData.supportType}`,
      formData.policyNo ? `• Sözleşme / Poliçe No: ${formData.policyNo.trim()}` : null,
      formData.description ? `• Açıklama: ${formData.description.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          phone: formData.phone.trim(),
          productType: 'police_fon_destek',
          source: 'support_modal',
          message: `${formData.supportType}: ${formData.description}`,
          details: {
            idNumber: formData.tc,
            policyNo: formData.policyNo,
            supportType: formData.supportType,
          },
          kvkkConsent: true,
          marketingConsent: false,
          consentTimestamp: new Date().toISOString(),
          kvkkVersion: settings.kvkkVersion || '2.0',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.referenceNo) {
        setTrackingNo(data.referenceNo);
      }
    } catch {
      // Background persistence is non-blocking; WhatsApp forwarding still proceeds
    } finally {
      setLoading(false);
      setStep(2);
      window.open(
        `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(waText)}`,
        '_blank',
        'noopener,noreferrer'
      );
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      tc: '',
      phone: '',
      supportType: 'BES Fon Dağılımı / FonPro Danışmanlığı',
      policyNo: '',
      description: '',
    });
    setKvkkConsent(false);
    setErrorMsg('');
    setStep(1);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1F41]/65 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-[#FFFFFF] rounded-3xl shadow-warm-xl max-w-2xl w-full border border-border-subtle overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0B1F41] text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-xl bg-[#00A8B5]/20 flex items-center justify-center text-[#7CE7EF] border border-[#00A8B5]/35">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight">
                Poliçe, Fon Değişimi & Tazminat Destek Merkezi
              </h2>
              <p className="text-xs text-white/80">
                BES fon dağılımı, sağlık provizyon/fatura veya hayat poliçesi destek talebi oluşturun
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

        <div className="p-6 sm:p-7 overflow-y-auto flex-1 text-left">
          {step === 1 ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0B1F41] mb-1">
                    Ad Soyad / Unvan *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Adınız Soyadınız"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-border-subtle focus:border-[#0B1F41] focus:bg-[#FFFFFF] focus:outline-none text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0B1F41] mb-1">
                    Cep Telefonu *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="05XX XXX XX XX"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-border-subtle focus:border-[#0B1F41] focus:bg-[#FFFFFF] focus:outline-none text-sm font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#0B1F41] mb-1">
                    Destek Konusu *
                  </label>
                  <select
                    name="supportType"
                    value={formData.supportType}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-border-subtle focus:border-[#0B1F41] focus:bg-[#FFFFFF] focus:outline-none text-sm"
                  >
                    <option value="BES Fon Dağılımı / FonPro Danışmanlığı">
                      BES Fon Dağılımı / FonPro Danışmanlığı
                    </option>
                    <option value="Tamamlayıcı Sağlık Provizyon / Fatura Desteği">
                      Tamamlayıcı Sağlık Provizyon / Fatura Desteği
                    </option>
                    <option value="Hayat / Ferdi Kaza Tazminat Bildirimi">
                      Hayat / Ferdi Kaza Tazminat Bildirimi
                    </option>
                    <option value="Vergi İndirimi Ödeme Belgesi Talebi">
                      Vergi İndirimi Ödeme Belgesi Talebi
                    </option>
                    <option value="Sözleşme / Katkı Payı Güncelleme">
                      Sözleşme / Katkı Payı Güncelleme
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0B1F41] mb-1">
                    Sözleşme / Poliçe No veya T.C. No (Opsiyonel)
                  </label>
                  <input
                    type="text"
                    name="policyNo"
                    value={formData.policyNo}
                    onChange={handleChange}
                    placeholder="Örn: Sözleşme numaranız"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-border-subtle focus:border-[#0B1F41] focus:bg-[#FFFFFF] focus:outline-none text-sm font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B1F41] mb-1">
                  Talebiniz / Açıklama *
                </label>
                <textarea
                  name="description"
                  required
                  rows={3}
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Talebinizi kısaca yazınız..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-border-subtle focus:border-[#0B1F41] focus:bg-[#FFFFFF] focus:outline-none text-sm resize-none"
                />
              </div>

              <label className="flex items-start gap-2.5 text-xs text-[#334155] cursor-pointer select-none pt-1">
                <input
                  type="checkbox"
                  required
                  checked={kvkkConsent}
                  onChange={(e) => {
                    setKvkkConsent(e.target.checked);
                    if (errorMsg) setErrorMsg('');
                  }}
                  className="mt-0.5 w-4 h-4 rounded border-border-subtle accent-[#0B1F41] shrink-0"
                />
                <span className="leading-tight">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      if (onOpenKvkk) onOpenKvkk();
                    }}
                    className="font-bold text-[#0B1F41] underline cursor-pointer"
                  >
                    KVKK Aydınlatma Metni
                  </button>
                  &apos;ni okudum, destek talebim kapsamında verilerimin işlenmesini onaylıyorum.{' '}
                  <span className="text-[#FF5A36] font-bold">*</span>
                </span>
              </label>

              {errorMsg && (
                <div className="p-3 rounded-xl bg-[#FFF1EE] border border-[#FF5A36]/40 text-xs text-[#E54826] font-semibold flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading || !kvkkConsent}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#FF5A36] hover:bg-[#E54826] disabled:opacity-50 text-white text-sm font-bold shadow-warm-sm transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{loading ? 'İletiliyor...' : 'WhatsApp ile Danışmana İlet'}</span>
              </button>
            </form>
          ) : (
            <div className="space-y-5 py-6 text-center">
              <div className="w-16 h-16 rounded-full bg-[#E6F7F8] text-[#008C97] flex items-center justify-center mx-auto border border-[#00A8B5]/30">
                <CheckCircle className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-[#0B1F41]">Destek Talebiniz Hazır!</h3>
                <p className="text-sm text-[#475569] max-w-md mx-auto">
                  Talebiniz sistemimize kaydedildi ve Volkan Özkanlı&apos;nın WhatsApp danışmanlık
                  hattına yönlendirildi.
                </p>
              </div>

              {trackingNo && (
                <div className="bg-[#F8FAFC] border border-border-subtle rounded-xl p-4 max-w-sm mx-auto">
                  <span className="text-xs text-[#64748B] block">Kayıt Referans Numarası</span>
                  <span className="font-mono text-xl font-bold text-[#0B1F41] tracking-wider">
                    {trackingNo}
                  </span>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-3 rounded-xl bg-[#0B1F41] hover:bg-[#102A54] text-white text-xs sm:text-sm font-bold cursor-pointer"
                >
                  Ana Sayfaya Dön
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="bg-[#F8FAFC] px-6 py-3.5 border-t border-border-subtle flex items-center justify-between text-xs text-[#64748B]">
          <span>
            {agencyTitle} • {phone}
          </span>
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
