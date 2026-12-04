import React, { useState, useEffect } from 'react';
import {
  User,
  FileText,
  Shield,
  KeyRound,
  Download,
  CheckCircle,
  AlertCircle,
  X,
  LogOut,
  ArrowRight,
} from 'lucide-react';
import Button from './ui/Button';
import {
  useSiteSettings,
  normalizeTelHref,
  normalizeWhatsAppDigits,
} from '../context/SiteSettingsContext';

export default function CustomerPortalModal({ isOpen, onClose }) {
  const { settings } = useSiteSettings();
  const [tc, setTc] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [step, setStep] = useState('login');
  const [otpCode, setOtpCode] = useState('');
  const [activeUser, setActiveUser] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [policyNotice, setPolicyNotice] = useState('');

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

  const agencyTitle = settings.agencyTitle || 'Ütopya Sigorta - Allianz Yetkili Acentesi';
  const agencyPhone = (settings.phone || '').trim();
  const agencyTelHref = normalizeTelHref(agencyPhone);
  const whatsappDigits = normalizeWhatsAppDigits(settings.whatsapp || '');
  const hasWhatsapp = Boolean(whatsappDigits);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (tc.length !== 11) {
      setErrorMsg('Lütfen 11 haneli T.C. Kimlik Numaranızı giriniz.');
      return;
    }
    if (phoneInput.replace(/\D/g, '').length < 10) {
      setErrorMsg('Lütfen geçerli bir cep telefonu numarası giriniz.');
      return;
    }

    setActiveUser({
      tc,
      fullName: 'Değerli Allianz Sigortalımız',
      phone: phoneInput,
      policies: [
        {
          id: 'ALL-2026-01',
          type: 'Allianz Kasko / Trafik Sorgulama',
          company: 'Allianz Sigorta A.Ş.',
          status: 'Acente Doğrulaması',
          coverage: 'Güncel poliçe dökümü acente temsilciniz üzerinden paylaşılır.',
        },
      ],
    });
    setStep('otp');
    setSuccessMsg('Önizleme doğrulama kodu: 1234');
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (otpCode !== '1234' && otpCode !== '0000') {
      setErrorMsg('Doğrulama kodu geçersiz. Önizleme için 1234 giriniz.');
      return;
    }
    setStep('dashboard');
    setSuccessMsg('');
  };

  const handleLogout = () => {
    setActiveUser(null);
    setStep('login');
    setTc('');
    setPhoneInput('');
    setOtpCode('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#002252]/60 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-[#FFFFFF] rounded-2xl shadow-warm-xl max-w-2xl w-full border border-border-subtle overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#003781] text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-white border border-white/20">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight">Online Müşteri İşlemleri</h2>
              <p className="text-xs text-white/80">
                Poliçe bilgi ve belge taleplerinizi hızla oluşturun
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

        <div className="p-6 sm:p-8 overflow-y-auto flex-1 text-left">
          {step === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-5">
              <div className="bg-[#F4F7FA] border border-[#003781]/20 rounded-xl p-4 text-xs text-[#414141]">
                Poliçe belge talepleriniz için T.C. Kimlik Numaranız ve cep telefonunuzla doğrulama
                başlatabilirsiniz.
              </div>

              {errorMsg && (
                <div className="bg-[#F4F7FA] border border-[#003781] text-[#003781] px-4 py-3 rounded-xl text-xs font-semibold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#414141] mb-1.5">
                    T.C. Kimlik Numarası
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#5F6670]">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      maxLength={11}
                      value={tc}
                      onChange={(e) => setTc(e.target.value.replace(/\D/g, ''))}
                      placeholder="11 haneli T.C. Kimlik No"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F4F7FA] border border-border-subtle focus:border-[#003781] focus:bg-[#FFFFFF] focus:outline-none text-sm font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#414141] mb-1.5">
                    Cep Telefonu Numarası
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#5F6670]">
                      <KeyRound className="w-4 h-4" />
                    </div>
                    <input
                      type="tel"
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value)}
                      placeholder="05XX XXX XX XX"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F4F7FA] border border-border-subtle focus:border-[#003781] focus:bg-[#FFFFFF] focus:outline-none text-sm font-mono"
                    />
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                icon={ArrowRight}
                iconPosition="right"
              >
                Doğrulama Kodu Gönder
              </Button>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={handleVerifyOtp} className="space-y-6 py-4 text-center">
              <div className="w-12 h-12 rounded-2xl bg-brand-primary-light text-[#003781] flex items-center justify-center mx-auto border border-[#003781]/20">
                <KeyRound className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#003781]">Doğrulama Kodu</h3>
              {successMsg && (
                <div className="bg-brand-primary-light border border-[#003781]/20 text-[#003781] px-4 py-3 rounded-xl text-xs font-semibold">
                  {successMsg}
                </div>
              )}
              {errorMsg && (
                <div className="bg-[#F4F7FA] border border-[#003781] text-[#003781] px-4 py-3 rounded-xl text-xs font-semibold">
                  {errorMsg}
                </div>
              )}
              <div className="max-w-xs mx-auto">
                <input
                  type="text"
                  maxLength={4}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="1234"
                  className="w-full text-center tracking-[1em] text-2xl font-mono py-3 rounded-xl bg-[#F4F7FA] border border-border-subtle focus:border-[#003781] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>
              <div className="flex gap-3">
                <Button type="button" variant="outline" size="md" onClick={() => setStep('login')} fullWidth>
                  Geri Dön
                </Button>
                <Button type="submit" variant="primary" size="md" fullWidth>
                  Devam Et
                </Button>
              </div>
            </form>
          )}

          {step === 'dashboard' && activeUser && (
            <div className="space-y-6">
              <div className="bg-[#F4F7FA] border border-[#003781]/20 rounded-xl p-4 flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-[#003781]">{activeUser.fullName}</h3>
                  <p className="text-xs text-[#5F6670] font-mono">
                    T.C.: {activeUser.tc.replace(/(\d{3})\d{5}(\d{3})/, '$1*****$2')} • {activeUser.phone}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  title="Çıkış Yap"
                  className="p-2 rounded-xl bg-[#FFFFFF] border border-border-subtle hover:text-[#003781] text-[#5F6670] cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                {activeUser.policies.map((pol) => (
                  <div
                    key={pol.id}
                    className="bg-[#FFFFFF] border border-border-subtle rounded-xl p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <h5 className="text-sm font-bold text-[#003781] flex items-center gap-2">
                        <FileText className="w-4 h-4 text-[#007AB3]" />
                        <span>{pol.type}</span>
                      </h5>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-primary-light text-[#003781]">
                        {pol.status}
                      </span>
                    </div>
                    <p className="text-xs text-[#414141]">{pol.company} — {pol.coverage}</p>
                    {hasWhatsapp && (
                      <a
                        href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
                          'Merhaba Ütopya Sigorta, güncel Allianz poliçemin PDF kopyasını rica edebilir miyim?'
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setPolicyNotice('Poliçe belgesi talebiniz için WhatsApp açıldı.')}
                        className="inline-flex items-center gap-1.5 text-xs text-[#003781] hover:text-[#007AB3] font-semibold"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Poliçe PDF Talep Et</span>
                      </a>
                    )}
                  </div>
                ))}
                {policyNotice && (
                  <p className="text-xs text-[#003781] bg-brand-primary-light rounded-xl px-3 py-2 flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 shrink-0" />
                    <span>{policyNotice}</span>
                  </p>
                )}
              </div>

              {agencyPhone && (
                <div className="bg-[#F4F7FA] border border-border-subtle rounded-xl p-4 text-xs text-[#414141] flex items-center justify-between">
                  <span>Poliçe yenileme ve belge talepleriniz için acentemize ulaşabilirsiniz.</span>
                  <a
                    href={`tel:${agencyTelHref}`}
                    className="font-bold text-[#003781] hover:underline shrink-0 ml-4"
                  >
                    {agencyPhone}
                  </a>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="bg-[#F4F7FA] px-6 py-4 border-t border-border-subtle flex items-center justify-between text-xs text-[#5F6670]">
          <span>{agencyTitle}</span>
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
