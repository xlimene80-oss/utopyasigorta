import React, { useState, useEffect } from 'react';
import { User, FileText, Shield, KeyRound, Download, CheckCircle, AlertCircle, X, LogOut, ArrowRight } from 'lucide-react';
import Button from './ui/Button';
import { siteConfig } from '../config/site';

// Mock active customer policies for demo login
const MOCK_POLICIES_DB = {
  '12345678901': {
    tc: '12345678901',
    fullName: 'Ahmet Yılmaz',
    phone: '0532 555 4433',
    email: 'ahmet.yilmaz@ornek.com',
    policies: [
      {
        id: 'POL-2026-8841',
        type: 'Tamamlayıcı Sağlık Sigortası (TSS)',
        company: 'Allianz Sigorta',
        startDate: '12.01.2026',
        endDate: '12.01.2027',
        status: 'Aktif',
        premium: '8.450 TL',
        coverage: 'Yatarak + Ayakta Tedavi (Geniş Ağ)',
        documentUrl: '#'
      },
      {
        id: 'POL-2025-4412',
        type: 'Kasko Sigortası',
        company: 'Allianz Sigorta',
        startDate: '05.05.2025',
        endDate: '05.05.2026',
        status: 'Aktif',
        premium: '14.200 TL',
        coverage: 'Full Kasko (İKS + Yol Yardımı + Ferdi Kaza)',
        documentUrl: '#'
      },
      {
        id: 'POL-2024-1092',
        type: 'Zorunlu Deprem Sigortası (DASK)',
        company: 'Allianz Sigorta',
        startDate: '18.09.2024',
        endDate: '18.09.2025',
        status: 'Süresi Doldu',
        premium: '1.250 TL',
        coverage: 'Standart Deprem Teminatı',
        documentUrl: '#'
      }
    ]
  },
  '98765432109': {
    tc: '98765432109',
    fullName: 'Ayşe Demir',
    phone: '0533 222 1100',
    email: 'ayse.demir@ornek.com',
    policies: [
      {
        id: 'POL-2026-3392',
        type: 'Konut Sigortası (Yuvam)',
        company: 'Allianz Sigorta',
        startDate: '01.03.2026',
        endDate: '01.03.2027',
        status: 'Aktif',
        premium: '4.800 TL',
        coverage: 'Bina + Eşya + Hırsızlık + Su Baskını',
        documentUrl: '#'
      }
    ]
  }
};

export default function CustomerPortalModal({ isOpen, onClose }) {
  const [tc, setTc] = useState('');
  const [phone, setPhone] = useState('');
  const [step, setStep] = useState('login'); // 'login' | 'otp' | 'dashboard'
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

  const phoneDisplay = siteConfig.contact?.phone || '0532 681 37 41';
  const phoneRaw = siteConfig.contact?.phoneRaw || '+905326813741';
  const whatsappNum = siteConfig.contact?.whatsapp || '905326813741';

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (tc.length !== 11) {
      setErrorMsg('Lütfen 11 haneli T.C. Kimlik Numaranızı giriniz.');
      return;
    }
    if (phone.length < 10) {
      setErrorMsg('Lütfen geçerli bir cep telefonu numarası giriniz.');
      return;
    }

    // Check mock database or create default demo record
    const user = MOCK_POLICIES_DB[tc] || {
      tc,
      fullName: 'Değerli Sigortalımız',
      phone,
      email: 'musteri@utopyasigorta.com',
      policies: [
        {
          id: 'POL-2026-9901',
          type: 'Zorunlu Trafik Sigortası',
          company: 'Allianz Sigorta',
          startDate: '10.02.2026',
          endDate: '10.02.2027',
          status: 'Aktif',
          premium: '6.150 TL',
          coverage: 'Yasal Zorunlu Teminatlar + Asistans',
          documentUrl: '#'
        }
      ]
    };

    setActiveUser(user);
    setStep('otp');
    setSuccessMsg('Doğrulama kodunuz cep telefonunuza SMS olarak gönderildi. (Demo Kod: 1234)');
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (otpCode !== '1234' && otpCode !== '0000') {
      setErrorMsg('Hatalı doğrulama kodu! Demo için lütfen "1234" giriniz.');
      return;
    }
    setStep('dashboard');
    setSuccessMsg('');
  };

  const handleLogout = () => {
    setActiveUser(null);
    setStep('login');
    setTc('');
    setPhone('');
    setOtpCode('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-surface-white rounded-3xl shadow-warm-lg max-w-2xl w-full border border-border-subtle overflow-hidden flex flex-col max-h-[90vh]">

        {/* Modal Header */}
        <div className="bg-brand-primary text-surface-white px-6 py-5 flex items-center justify-between relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/5 rounded-full blur-xl pointer-events-none" />
          <div className="flex items-center gap-3 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-surface-white border border-white/20">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-bold tracking-tight">Ütopya Müşteri Portalı</h2>
              <p className="text-xs text-blue-100/80">Poliçelerinizi görüntüleyin, yenileme takip edin ve belgelerinizi indirin</p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Kapat"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-surface-white flex items-center justify-center transition-colors cursor-pointer relative z-10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1">

          {/* STEP 1: LOGIN FORM */}
          {step === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-5">
              <div className="bg-brand-soft/60 border border-brand-primary/20 rounded-2xl p-4 text-xs text-dark-muted flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-brand-primary text-surface-white flex items-center justify-center shrink-0 mt-0.5 font-bold text-[11px]">i</div>
                <div>
                  <span className="font-semibold text-dark">Güvenli Giriş:</span> Poliçe bilgilerinize anında ulaşmak için T.C. Kimlik Numaranızı ve kayıtlı telefon numaranızı girin. SMS doğrulaması ile güvenle bağlanın.
                  <div className="mt-1 text-[11px] text-brand-primary font-medium">
                    Demo için T.C.: <strong className="font-mono">12345678901</strong>, Tel: <strong className="font-mono">0532 555 4433</strong> deneyebilirsiniz.
                  </div>
                </div>
              </div>

              {errorMsg && (
                <div className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-xl text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-dark mb-1.5">T.C. Kimlik Numarası</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-dark-muted">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      maxLength={11}
                      value={tc}
                      onChange={(e) => setTc(e.target.value.replace(/\D/g, ''))}
                      placeholder="11 haneli T.C. Kimlik No"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-surface-soft border border-border-subtle focus:border-brand-primary focus:bg-surface-white focus:outline-none text-sm font-mono tracking-wider transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-dark mb-1.5">Cep Telefonu Numarası</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-dark-muted">
                      <KeyRound className="w-4 h-4" />
                    </div>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="05XX XXX XX XX"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-surface-soft border border-border-subtle focus:border-brand-primary focus:bg-surface-white focus:outline-none text-sm font-mono tracking-wider transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2">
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
              </div>

              <p className="text-center text-[11px] text-dark-muted">
                KVKK kapsamında kişisel verileriniz güvenle korunmaktadır. Şifreniz SMS ile iletilir.
              </p>
            </form>
          )}

          {/* STEP 2: OTP VERIFICATION */}
          {step === 'otp' && (
            <form onSubmit={handleVerifyOtp} className="space-y-6 py-4">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-brand-primary-light text-brand-primary flex items-center justify-center mx-auto border border-brand-primary/20">
                  <KeyRound className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-dark">SMS Doğrulama Kodu</h3>
                <p className="text-xs text-dark-muted max-w-sm mx-auto">
                  <strong className="text-dark font-mono">{phone}</strong> numaralı telefonunuza gönderilen 4 haneli tek kullanımlık doğrulama kodunu girin.
                </p>
              </div>

              {successMsg && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl text-xs text-center font-medium">
                  {successMsg}
                </div>
              )}

              {errorMsg && (
                <div className="bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-xl text-xs flex items-center justify-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="max-w-xs mx-auto">
                <input
                  type="text"
                  maxLength={4}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="1234"
                  className="w-full text-center tracking-[1em] text-2xl font-mono py-3 rounded-xl bg-surface-soft border border-border-subtle focus:border-brand-primary focus:bg-surface-white focus:outline-none"
                />
              </div>

              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={() => setStep('login')}
                  fullWidth
                >
                  Geri Dön
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  fullWidth
                >
                  Giriş Yap
                </Button>
              </div>
            </form>
          )}

          {/* STEP 3: DASHBOARD */}
          {step === 'dashboard' && activeUser && (
            <div className="space-y-6">

              {/* User info banner */}
              <div className="bg-brand-soft/70 border border-brand-primary/20 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-brand-primary text-surface-white flex items-center justify-center font-serif text-lg font-bold shadow-warm-sm">
                    {activeUser.fullName.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-serif text-base font-bold text-dark">{activeUser.fullName}</h3>
                    <p className="text-xs text-dark-muted font-mono">T.C.: {activeUser.tc.replace(/(\d{3})\d{5}(\d{3})/, '$1*****$2')} • {activeUser.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                    Doğrulanmış Müşteri
                  </span>
                  <button
                    onClick={handleLogout}
                    title="Çıkış Yap"
                    className="p-2 rounded-xl bg-surface-white border border-border-subtle hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 text-dark-muted transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Policies list */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-serif text-base font-bold text-dark flex items-center gap-2">
                    <FileText className="w-5 h-5 text-brand-primary" />
                    <span>Poliçelerim ve Teminatlarım ({activeUser.policies.length})</span>
                  </h4>
                  <span className="text-xs text-dark-muted">Allianz Sigorta Acenteliği</span>
                </div>

                <div className="space-y-3">
                  {activeUser.policies.map((pol) => {
                    const isActive = pol.status === 'Aktif';
                    return (
                      <div
                        key={pol.id}
                        className="bg-surface-white border border-border-subtle rounded-2xl p-4 sm:p-5 shadow-warm-sm hover:border-brand-primary/40 transition-all space-y-3"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono text-xs font-bold text-brand-primary bg-brand-primary-light px-2.5 py-1 rounded-lg border border-brand-primary/20">
                              {pol.id}
                            </span>
                            <h5 className="font-serif text-sm font-bold text-dark">{pol.type}</h5>
                          </div>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            isActive ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                          }`}>
                            {pol.status}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-border-subtle text-xs">
                          <div>
                            <span className="text-dark-muted block">Şirket</span>
                            <span className="font-medium text-dark">{pol.company}</span>
                          </div>
                          <div>
                            <span className="text-dark-muted block">Vade Başlangıç</span>
                            <span className="font-mono font-medium text-dark">{pol.startDate}</span>
                          </div>
                          <div>
                            <span className="text-dark-muted block">Vade Bitiş</span>
                            <span className="font-mono font-medium text-dark">{pol.endDate}</span>
                          </div>
                          <div>
                            <span className="text-dark-muted block">Yıllık Prim</span>
                            <span className="font-bold text-brand-primary">{pol.premium}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-2 text-xs gap-2 flex-wrap">
                          <span className="text-dark-muted italic">Teminat: {pol.coverage}</span>
                          <a
                            href={`https://wa.me/${whatsappNum}?text=${encodeURIComponent(`Merhaba Ütopya Sigorta, ${pol.id} (${pol.type}) numaralı poliçemin güncel PDF kopyasını rica edebilir miyim?`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setPolicyNotice(`${pol.id} numaralı poliçe belgesi için WhatsApp talebi açıldı.`)}
                            className="inline-flex items-center gap-1.5 text-brand-primary hover:text-brand-dark font-semibold transition-colors cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Poliçe PDF Talep Et</span>
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
                {policyNotice && (
                  <p className="mt-3 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
                    {policyNotice}
                  </p>
                )}
              </div>

              {/* Help & Support note inside portal */}
              <div className="bg-surface-soft border border-border-subtle rounded-2xl p-4 text-xs text-dark-muted flex items-center justify-between">
                <span>Poliçe yenileme, hasar dosyası veya ek teminat talepleriniz için acentemize 7/24 ulaşabilirsiniz.</span>
                <a
                  href={`tel:${phoneRaw}`}
                  className="font-bold text-brand-primary hover:underline shrink-0 ml-4"
                >
                  {phoneDisplay}
                </a>
              </div>

            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="bg-surface-soft px-6 py-4 border-t border-border-subtle flex items-center justify-between text-xs text-dark-muted">
          <span>Ütopya Sigorta • Yetkili Allianz Acentesi</span>
          <button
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
