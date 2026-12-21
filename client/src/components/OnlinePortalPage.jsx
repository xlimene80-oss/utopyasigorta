import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  ShieldCheck,
  ArrowLeft,
  User,
  LogOut,
  AlertTriangle,
  Clock,
  CheckCircle2,
  FileText,
  Upload,
  Camera,
  Eye,
  Download,
  RefreshCw,
  Send,
  Lock,
  Mail,
  Phone,
  EyeOff,
  Calendar,
  AlertCircle,
  UserPlus,
  LogIn,
} from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useSiteSettings } from '../context/SiteSettingsContext';

const TOKEN_KEY = 'vssigorta_customer_token';
const DOC_CATEGORIES = [
  'Hasar Bildirimi',
  'Ruhsat/Kimlik',
  'Sağlık Faturası',
  'BES İşlemi',
  'Diğer',
];

function formatDateTR(val) {
  if (!val) return '-';
  try {
    const d = new Date(val.length === 10 ? `${val}T00:00:00` : val);
    if (Number.isNaN(d.getTime())) return val;
    return d.toLocaleDateString('tr-TR', { day: '2-digit', month: 'short', year: 'numeric' });
  } catch {
    return val;
  }
}

function formatFileSize(bytes = 0) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function OnlinePortalPage({ onBackToSite }) {
  const { settings } = useSiteSettings();
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '');
  const [user, setUser] = useState(null);
  const [authTab, setAuthTab] = useState('login'); // 'login' | 'register'
  const [showPass, setShowPass] = useState(false);

  const [loginForm, setLoginForm] = useState({ identifier: '', password: '' });
  const [registerForm, setRegisterForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
  });
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const [policies, setPolicies] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [activePortalTab, setActivePortalTab] = useState('policies'); // 'policies' | 'documents'

  const [uploadFile, setUploadFile] = useState(null);
  const [uploadCategory, setUploadCategory] = useState(DOC_CATEGORIES[0]);
  const [uploadDesc, setUploadDesc] = useState('');
  const [uploading, setUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });
  const [renewalBusyId, setRenewalBusyId] = useState(null);

  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const showMsg = (type, text) => {
    setFeedback({ type, text });
    setTimeout(() => setFeedback({ type: '', text: '' }), 5500);
  };

  const handleLogout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setToken('');
    setUser(null);
    setPolicies([]);
    setDocuments([]);
  }, []);

  const loadPortalData = useCallback(
    async (activeToken) => {
      if (!activeToken) return;
      setDataLoading(true);
      try {
        const headers = { Authorization: `Bearer ${activeToken}` };
        const [meRes, polRes, docRes] = await Promise.all([
          fetch('/api/customer/me', { headers }),
          fetch('/api/customer/policies', { headers }),
          fetch('/api/customer/documents', { headers }),
        ]);

        if (meRes.status === 401 || polRes.status === 401) {
          handleLogout();
          return;
        }

        const [meData, polData, docData] = await Promise.all([
          meRes.json(),
          polRes.json(),
          docRes.json(),
        ]);

        if (meData.success) setUser(meData.user);
        if (polData.success) setPolicies(polData.policies || []);
        if (docData.success) setDocuments(docData.documents || []);
      } catch {
        showMsg('error', 'Veriler alınırken bağlantı hatası oluştu.');
      } finally {
        setDataLoading(false);
      }
    },
    [handleLogout]
  );

  useEffect(() => {
    if (token) {
      loadPortalData(token);
    }
  }, [token, loadPortalData]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');
    try {
      const res = await fetch('/api/customer/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setAuthError(data.error || 'Giriş yapılamadı.');
        return;
      }
      localStorage.setItem(TOKEN_KEY, data.token);
      setUser(data.user);
      setToken(data.token);
    } catch {
      setAuthError('Sunucuya bağlanılamadı. Lütfen tekrar deneyiniz.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');
    try {
      const res = await fetch('/api/customer/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(registerForm),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setAuthError(data.error || 'Üyelik oluşturulamadı.');
        return;
      }
      localStorage.setItem(TOKEN_KEY, data.token);
      setUser(data.user);
      setToken(data.token);
      showMsg('success', 'Üyeliğiniz başarıyla oluşturuldu! Hoş geldiniz.');
    } catch {
      setAuthError('Sunucuya bağlanılamadı. Lütfen tekrar deneyiniz.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleFileSelect = (file) => {
    if (!file) return;
    const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'application/pdf'];
    if (!allowed.includes(file.type)) {
      showMsg('error', 'Sadece JPG, PNG, WEBP veya PDF dosyaları yükleyebilirsiniz.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      showMsg('error', 'Dosya boyutu en fazla 10 MB olabilir.');
      return;
    }
    setUploadFile(file);
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    if (!uploadFile) {
      showMsg('error', 'Lütfen yüklenecek bir fotoğraf veya PDF seçiniz.');
      return;
    }
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', uploadFile);
      formData.append('category', uploadCategory);
      formData.append('description', uploadDesc);

      const res = await fetch('/api/customer/documents', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        showMsg('error', data.error || 'Belge yüklenemedi.');
        return;
      }
      setUploadFile(null);
      setUploadDesc('');
      if (fileInputRef.current) fileInputRef.current.value = '';
      if (cameraInputRef.current) cameraInputRef.current.value = '';
      showMsg('success', 'Belgeniz başarıyla acentemize iletildi.');
      loadPortalData(token);
    } catch {
      showMsg('error', 'Yükleme sırasında bağlantı hatası oluştu.');
    } finally {
      setUploading(false);
    }
  };

  const handleRenewalRequest = async (pol) => {
    setRenewalBusyId(pol.id);
    try {
      const res = await fetch('/api/customer/renewal-request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          policyNo: pol.policyNo,
          branch: pol.branch,
          endDate: pol.endDate,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showMsg(
          'success',
          `Yenileme talebiniz alındı (${data.referenceNo}). Danışmanınız sizinle iletişime geçecektir.`
        );
      } else {
        showMsg('error', data.error || 'Talep gönderilemedi.');
      }
    } catch {
      showMsg('error', 'Sunucuya bağlanılamadı.');
    } finally {
      setRenewalBusyId(null);
    }
  };

  const upcomingPolicies = policies.filter((p) => p.alertStatus === 'upcoming');
  const expiredPolicies = policies.filter((p) => p.alertStatus === 'expired');
  const activePolicies = policies.filter((p) => p.alertStatus === 'active');

  const getDocStatusStyle = (status) => {
    if (status === 'Onaylandı' || status === 'Tamamlandı') {
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    }
    if (status === 'İşleme Alındı') {
      return 'bg-[#E6F7F8] text-[#008C97] border-[#00A8B5]/30';
    }
    return 'bg-amber-50 text-amber-700 border-amber-200';
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#334155] flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-border-subtle">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBackToSite}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F8FAFC] border border-border-subtle text-xs font-bold text-[#0B1F41] hover:bg-[#E6F7F8] transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Ana Sayfa</span>
            </button>
            <div className="hidden md:block shrink-0">
              <BrandLogo theme="dark" customLogoUrl={settings.customLogoUrl} compact />
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E6F7F8] text-[#008C97] text-xs font-bold truncate">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>Online İşlemler</span>
            </span>
            {user && (
              <button
                type="button"
                onClick={handleLogout}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#0B1F41]/25 text-xs font-bold text-[#0B1F41] hover:bg-[#0B1F41] hover:text-white transition-all cursor-pointer shrink-0"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Çıkış</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {!user ? (
          /* AUTH VIEW (LOGIN & REGISTER TABS) */
          <div className="max-w-lg mx-auto py-4 sm:py-8">
            <div className="bg-white rounded-3xl border border-border-subtle shadow-warm-lg overflow-hidden">
              <div className="bg-gradient-to-r from-[#0B1F41] via-[#102A54] to-[#005866] text-white p-6 sm:p-7 text-center space-y-2">
                <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/25 mx-auto flex items-center justify-center">
                  <Lock className="w-6 h-6 text-[#7CE7EF]" />
                </div>
                <h1 className="text-xl sm:text-2xl font-extrabold">Müşteri Online İşlemler</h1>
                <p className="text-xs sm:text-sm text-white/80">
                  Poliçe ve BES sözleşmelerinizi takip edin, yaklaşan yenilemeleri görün ve
                  belge/fotoğraf yükleyin.
                </p>
              </div>

              {/* 2 Tabs */}
              <div className="grid grid-cols-2 border-b border-border-subtle bg-[#F8FAFC] p-1.5 gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('login');
                    setAuthError('');
                  }}
                  className={`min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    authTab === 'login'
                      ? 'bg-[#0B1F41] text-white shadow-sm'
                      : 'text-[#475569] hover:text-[#0B1F41]'
                  }`}
                >
                  <LogIn className="w-4 h-4" />
                  <span>Müşteri Girişi</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthTab('register');
                    setAuthError('');
                  }}
                  className={`min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    authTab === 'register'
                      ? 'bg-[#00A8B5] text-white shadow-sm'
                      : 'text-[#475569] hover:text-[#0B1F41]'
                  }`}
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Yeni Üyelik Oluştur</span>
                </button>
              </div>

              <div className="p-5 sm:p-7">
                {authError && (
                  <div className="mb-4 p-3 rounded-xl bg-[#FFF1EE] border border-[#FF5A36]/40 text-xs font-bold text-[#E54826] flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{authError}</span>
                  </div>
                )}

                {authTab === 'login' ? (
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-bold text-[#0B1F41]">
                        Telefon Numarası veya E-posta
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          placeholder="05XX XXX XX XX veya ornek@mail.com"
                          value={loginForm.identifier}
                          onChange={(e) =>
                            setLoginForm({ ...loginForm, identifier: e.target.value })
                          }
                          className="w-full min-h-[48px] pl-10 pr-4 rounded-xl bg-[#F8FAFC] border border-border-subtle text-sm text-[#0B1F41] focus:outline-none focus:border-[#00A8B5] focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5 text-left">
                      <label className="text-xs font-bold text-[#0B1F41]">Şifreniz</label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type={showPass ? 'text' : 'password'}
                          required
                          placeholder="Şifrenizi giriniz"
                          value={loginForm.password}
                          onChange={(e) =>
                            setLoginForm({ ...loginForm, password: e.target.value })
                          }
                          className="w-full min-h-[48px] pl-10 pr-11 rounded-xl bg-[#F8FAFC] border border-border-subtle text-sm text-[#0B1F41] focus:outline-none focus:border-[#00A8B5] focus:bg-white"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPass((v) => !v)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0B1F41] cursor-pointer p-1"
                          aria-label="Şifreyi göster/gizle"
                        >
                          {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={authLoading}
                      className="w-full min-h-[48px] rounded-xl bg-[#FF5A36] hover:bg-[#E54826] text-white text-sm font-bold shadow-warm-md transition-colors cursor-pointer disabled:opacity-60"
                    >
                      {authLoading ? 'Giriş Yapılıyor...' : 'Giriş Yap'}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleRegister} className="space-y-3.5">
                    <div className="space-y-1 text-left">
                      <label className="text-xs font-bold text-[#0B1F41]">Adınız Soyadınız</label>
                      <div className="relative">
                        <User className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          placeholder="Ad Soyad"
                          value={registerForm.fullName}
                          onChange={(e) =>
                            setRegisterForm({ ...registerForm, fullName: e.target.value })
                          }
                          className="w-full min-h-[48px] pl-10 pr-4 rounded-xl bg-[#F8FAFC] border border-border-subtle text-sm text-[#0B1F41] focus:outline-none focus:border-[#00A8B5] focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="space-y-1 text-left">
                      <label className="text-xs font-bold text-[#0B1F41]">
                        Telefon Numarası (Giriş kimliği olarak kullanılır)
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          required
                          placeholder="05XX XXX XX XX"
                          value={registerForm.phone}
                          onChange={(e) =>
                            setRegisterForm({ ...registerForm, phone: e.target.value })
                          }
                          className="w-full min-h-[48px] pl-10 pr-4 rounded-xl bg-[#F8FAFC] border border-border-subtle text-sm text-[#0B1F41] focus:outline-none focus:border-[#00A8B5] focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="space-y-1 text-left">
                      <label className="text-xs font-bold text-[#0B1F41]">E-posta Adresiniz</label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          required
                          placeholder="ornek@mail.com"
                          value={registerForm.email}
                          onChange={(e) =>
                            setRegisterForm({ ...registerForm, email: e.target.value })
                          }
                          className="w-full min-h-[48px] pl-10 pr-4 rounded-xl bg-[#F8FAFC] border border-border-subtle text-sm text-[#0B1F41] focus:outline-none focus:border-[#00A8B5] focus:bg-white"
                        />
                      </div>
                    </div>

                    <div className="space-y-1 text-left">
                      <label className="text-xs font-bold text-[#0B1F41]">
                        Şifre (En az 6 karakter)
                      </label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type={showPass ? 'text' : 'password'}
                          required
                          minLength={6}
                          placeholder="Güçlü bir şifre belirleyin"
                          value={registerForm.password}
                          onChange={(e) =>
                            setRegisterForm({ ...registerForm, password: e.target.value })
                          }
                          className="w-full min-h-[48px] pl-10 pr-11 rounded-xl bg-[#F8FAFC] border border-border-subtle text-sm text-[#0B1F41] focus:outline-none focus:border-[#00A8B5] focus:bg-white"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPass((v) => !v)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0B1F41] cursor-pointer p-1"
                          aria-label="Şifreyi göster/gizle"
                        >
                          {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={authLoading}
                      className="w-full min-h-[48px] rounded-xl bg-[#00A8B5] hover:bg-[#008C97] text-white text-sm font-bold shadow-warm-md transition-colors cursor-pointer disabled:opacity-60"
                    >
                      {authLoading ? 'Hesap Oluşturuluyor...' : 'Üyeliğimi Oluştur ve Giriş Yap'}
                    </button>
                  </form>
                )}

                <p className="mt-5 text-[11px] text-[#64748B] text-center leading-relaxed">
                  Tüm şifreler bcrypt ile şifrelenir. Her üye yalnızca kendi poliçe, BES ve belge
                  kayıtlarını görebilir.
                </p>
              </div>
            </div>
          </div>
        ) : (
          /* LOGGED-IN CUSTOMER DASHBOARD */
          <div className="space-y-6">
            {/* Welcome Bar */}
            <div className="bg-gradient-to-r from-[#0B1F41] via-[#102A54] to-[#005866] text-white rounded-3xl p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-warm-lg">
              <div className="space-y-1 text-left">
                <span className="text-xs font-bold uppercase tracking-wider text-[#7CE7EF]">
                  Hoş Geldiniz
                </span>
                <h1 className="text-xl sm:text-3xl font-extrabold">{user.fullName}</h1>
                <p className="text-xs sm:text-sm text-white/80">
                  {user.phone} • {user.email}
                </p>
              </div>
              <button
                type="button"
                onClick={() => loadPortalData(token)}
                disabled={dataLoading}
                className="min-h-[44px] self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-xs font-bold text-white cursor-pointer"
              >
                <RefreshCw className={`w-4 h-4 ${dataLoading ? 'animate-spin' : ''}`} />
                <span>Yenile</span>
              </button>
            </div>

            {feedback.text && (
              <div
                className={`p-3.5 rounded-2xl border text-xs sm:text-sm font-semibold flex items-center gap-2 ${
                  feedback.type === 'success'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-[#FFF1EE] border-[#FF5A36]/40 text-[#E54826]'
                }`}
              >
                {feedback.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{feedback.text}</span>
              </div>
            )}

            {/* Smart Status Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-white rounded-2xl border-2 border-[#FF5A36]/40 p-5 flex items-start gap-4 shadow-warm-xs">
                <div className="w-12 h-12 rounded-2xl bg-[#FFF1EE] text-[#FF5A36] flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-[#E54826] uppercase tracking-wider">
                    Yaklaşan Yenileme / Ödeme
                  </p>
                  <p className="text-3xl font-extrabold text-[#0B1F41] mt-0.5">
                    {upcomingPolicies.length}
                  </p>
                  <p className="text-xs text-[#64748B]">30 gün veya daha az kalanlar</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl border-2 border-red-300 p-5 flex items-start gap-4 shadow-warm-xs">
                <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-red-600 uppercase tracking-wider">
                    Süresi Doldu / Bekliyor
                  </p>
                  <p className="text-3xl font-extrabold text-[#0B1F41] mt-0.5">
                    {expiredPolicies.length}
                  </p>
                  <p className="text-xs text-[#64748B]">Tek tıkla yenileme isteyin</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl border-2 border-emerald-300 p-5 flex items-start gap-4 shadow-warm-xs">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                    Aktif Güvence
                  </p>
                  <p className="text-3xl font-extrabold text-[#0B1F41] mt-0.5">
                    {activePolicies.length}
                  </p>
                  <p className="text-xs text-[#64748B]">Devam eden sözleşmeler</p>
                </div>
              </div>
            </div>

            {/* Dashboard Tab Switcher */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActivePortalTab('policies')}
                className={`min-h-[46px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                  activePortalTab === 'policies'
                    ? 'bg-[#0B1F41] text-white border-[#0B1F41]'
                    : 'bg-white text-[#334155] border-border-subtle hover:border-[#00A8B5]'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Poliçelerim &amp; Sözleşmelerim ({policies.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setActivePortalTab('documents')}
                className={`min-h-[46px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                  activePortalTab === 'documents'
                    ? 'bg-[#00A8B5] text-white border-[#00A8B5]'
                    : 'bg-white text-[#334155] border-border-subtle hover:border-[#00A8B5]'
                }`}
              >
                <Upload className="w-4 h-4" />
                <span>Belge / Fotoğraf Gönder ({documents.length})</span>
              </button>
            </div>

            {activePortalTab === 'policies' ? (
              <div className="space-y-4">
                {policies.length === 0 ? (
                  <div className="bg-white rounded-2xl border border-border-subtle p-8 sm:p-10 text-center space-y-2">
                    <ShieldCheck className="w-10 h-10 text-[#00A8B5] mx-auto" />
                    <h2 className="text-base sm:text-lg font-extrabold text-[#0B1F41]">
                      Henüz Tanımlı Poliçe veya BES Sözleşmeniz Bulunmuyor
                    </h2>
                    <p className="text-xs sm:text-sm text-[#64748B] max-w-md mx-auto">
                      Danışmanınız Volkan Özkanlı poliçelerinizi hesabınıza tanımladığında burada
                      yaklaşan ve aktif tarihleriyle otomatik olarak görünecektir.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {policies.map((pol) => {
                      const isExpired = pol.alertStatus === 'expired';
                      const isUpcoming = pol.alertStatus === 'upcoming';
                      return (
                        <article
                          key={pol.id}
                          className={`bg-white rounded-2xl border-2 p-5 flex flex-col justify-between gap-4 shadow-warm-xs ${
                            isExpired
                              ? 'border-red-300'
                              : isUpcoming
                              ? 'border-[#FF5A36]/50'
                              : 'border-emerald-200'
                          }`}
                        >
                          <div className="space-y-3 text-left">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <span className="text-[11px] font-bold text-[#64748B] uppercase">
                                  {pol.company || 'AgeSA'}
                                </span>
                                <h3 className="text-base font-extrabold text-[#0B1F41]">
                                  {pol.branch}
                                </h3>
                              </div>
                              {isExpired ? (
                                <span className="px-2.5 py-1 rounded-full bg-red-100 text-red-700 text-[11px] font-bold shrink-0">
                                  Süresi Doldu
                                </span>
                              ) : isUpcoming ? (
                                <span className="px-2.5 py-1 rounded-full bg-[#FFF1EE] text-[#E54826] border border-[#FF5A36]/30 text-[11px] font-bold shrink-0">
                                  {pol.daysRemaining} Gün Kaldı
                                </span>
                              ) : (
                                <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[11px] font-bold shrink-0">
                                  Aktif Güvence
                                </span>
                              )}
                            </div>

                            <div className="rounded-xl bg-[#F8FAFC] border border-border-subtle p-3 space-y-1.5 text-xs">
                              <div className="flex justify-between gap-2">
                                <span className="text-[#64748B]">Poliçe / Sözleşme No</span>
                                <span className="font-mono font-bold text-[#0B1F41]">
                                  {pol.policyNo}
                                </span>
                              </div>
                              <div className="flex justify-between gap-2">
                                <span className="text-[#64748B] inline-flex items-center gap-1">
                                  <Calendar className="w-3.5 h-3.5" /> Başlangıç
                                </span>
                                <span className="font-semibold text-[#0B1F41]">
                                  {formatDateTR(pol.startDate)}
                                </span>
                              </div>
                              <div className="flex justify-between gap-2">
                                <span className="text-[#64748B] inline-flex items-center gap-1">
                                  <Calendar className="w-3.5 h-3.5" /> Bitiş / Yenileme
                                </span>
                                <span className="font-semibold text-[#0B1F41]">
                                  {formatDateTR(pol.endDate)}
                                </span>
                              </div>
                              <div className="flex justify-between gap-2 pt-1 border-t border-border-subtle">
                                <span className="text-[#64748B]">Kalan Süre</span>
                                <span
                                  className={`font-extrabold ${
                                    isExpired
                                      ? 'text-red-600'
                                      : isUpcoming
                                      ? 'text-[#E54826]'
                                      : 'text-emerald-700'
                                  }`}
                                >
                                  {pol.daysRemaining === null
                                    ? '-'
                                    : pol.daysRemaining < 0
                                    ? `${Math.abs(pol.daysRemaining)} gün geçti`
                                    : `${pol.daysRemaining} gün`}
                                </span>
                              </div>
                            </div>

                            {pol.notes && (
                              <p className="text-xs text-[#475569] leading-relaxed">{pol.notes}</p>
                            )}
                          </div>

                          {(isExpired || isUpcoming) && (
                            <button
                              type="button"
                              onClick={() => handleRenewalRequest(pol)}
                              disabled={renewalBusyId === pol.id}
                              className={`w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white transition-colors cursor-pointer ${
                                isExpired
                                  ? 'bg-red-600 hover:bg-red-700'
                                  : 'bg-[#FF5A36] hover:bg-[#E54826]'
                              }`}
                            >
                              <Send className="w-3.5 h-3.5" />
                              <span>
                                {renewalBusyId === pol.id
                                  ? 'İletiliyor...'
                                  : 'Yenileme Teklifi İste'}
                              </span>
                            </button>
                          )}
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              /* DOCUMENT UPLOAD & TRACKING */
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Upload Form */}
                <form
                  onSubmit={handleUploadSubmit}
                  className="lg:col-span-5 bg-white rounded-2xl border border-border-subtle p-5 sm:p-6 shadow-warm-xs space-y-4 text-left"
                >
                  <div className="space-y-1">
                    <h2 className="text-base sm:text-lg font-extrabold text-[#0B1F41]">
                      Fotoğraf / Belge Yükle
                    </h2>
                    <p className="text-xs text-[#64748B]">
                      Hasar fotoğrafı, ruhsat, kimlik, sağlık faturası veya PDF belgelerinizi güvenle
                      gönderin (Maks. 10 MB).
                    </p>
                  </div>

                  {/* Drag & Drop Zone */}
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragging(false);
                      handleFileSelect(e.dataTransfer.files?.[0]);
                    }}
                    className={`rounded-2xl border-2 border-dashed p-5 text-center transition-colors ${
                      isDragging
                        ? 'border-[#00A8B5] bg-[#E6F7F8]'
                        : 'border-[#CBD5E1] bg-[#F8FAFC]'
                    }`}
                  >
                    <Upload className="w-7 h-7 text-[#00A8B5] mx-auto mb-2" />
                    {uploadFile ? (
                      <div className="space-y-1">
                        <p className="text-xs font-extrabold text-[#0B1F41] break-all">
                          {uploadFile.name}
                        </p>
                        <p className="text-[11px] text-[#64748B]">
                          {formatFileSize(uploadFile.size)}
                        </p>
                      </div>
                    ) : (
                      <p className="text-xs text-[#475569]">
                        Dosyayı buraya sürükleyin veya aşağıdan seçin (JPG, PNG, WEBP, PDF)
                      </p>
                    )}

                    <div className="flex flex-wrap justify-center gap-2 mt-3">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp,application/pdf"
                        className="hidden"
                        onChange={(e) => handleFileSelect(e.target.files?.[0])}
                      />
                      <input
                        ref={cameraInputRef}
                        type="file"
                        accept="image/*"
                        capture="environment"
                        className="hidden"
                        onChange={(e) => handleFileSelect(e.target.files?.[0])}
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs font-bold text-[#0B1F41] hover:border-[#00A8B5] cursor-pointer"
                      >
                        <FileText className="w-4 h-4 text-[#00A8B5]" />
                        <span>Dosya / Galeri</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => cameraInputRef.current?.click()}
                        className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B1F41] text-white text-xs font-bold hover:bg-[#102A54] cursor-pointer"
                      >
                        <Camera className="w-4 h-4 text-[#7CE7EF]" />
                        <span>Fotoğraf Çek</span>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#0B1F41]">Belge Kategorisi</label>
                    <select
                      value={uploadCategory}
                      onChange={(e) => setUploadCategory(e.target.value)}
                      className="w-full min-h-[46px] px-3 rounded-xl bg-[#F8FAFC] border border-border-subtle text-sm text-[#0B1F41] focus:outline-none focus:border-[#00A8B5]"
                    >
                      {DOC_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#0B1F41]">Kısa Açıklama Notu</label>
                    <textarea
                      rows={3}
                      value={uploadDesc}
                      onChange={(e) => setUploadDesc(e.target.value)}
                      placeholder="Örn: Kaza tespit tutanağı ve araç arka tampon fotoğrafı..."
                      className="w-full p-3 rounded-xl bg-[#F8FAFC] border border-border-subtle text-sm text-[#0B1F41] focus:outline-none focus:border-[#00A8B5] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={uploading || !uploadFile}
                    className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF5A36] hover:bg-[#E54826] text-white text-sm font-bold shadow-warm-md transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{uploading ? 'Yükleniyor...' : 'Acenteye Gönder'}</span>
                  </button>
                </form>

                {/* Uploaded Docs List */}
                <div className="lg:col-span-7 bg-white rounded-2xl border border-border-subtle p-5 sm:p-6 shadow-warm-xs space-y-4 text-left">
                  <h2 className="text-base sm:text-lg font-extrabold text-[#0B1F41]">
                    Gönderdiğim Belgeler ({documents.length})
                  </h2>

                  {documents.length === 0 ? (
                    <p className="text-xs sm:text-sm text-[#64748B] py-8 text-center">
                      Henüz yüklediğiniz bir belge bulunmuyor.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {documents.map((doc) => {
                        const fileUrl = `/api/documents/${doc.id}/file?token=${encodeURIComponent(token)}`;
                        return (
                          <div
                            key={doc.id}
                            className="p-4 rounded-xl bg-[#F8FAFC] border border-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                          >
                            <div className="space-y-1 min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="px-2 py-0.5 rounded-md bg-[#0B1F41] text-white text-[10px] font-bold">
                                  {doc.category}
                                </span>
                                <span
                                  className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${getDocStatusStyle(
                                    doc.status
                                  )}`}
                                >
                                  {doc.status}
                                </span>
                              </div>
                              <p className="text-sm font-bold text-[#0B1F41] truncate">
                                {doc.originalName}
                              </p>
                              <p className="text-[11px] text-[#64748B]">
                                {formatFileSize(doc.fileSize)} • {formatDateTR(doc.createdAt)}
                              </p>
                              {doc.description && (
                                <p className="text-xs text-[#475569]">{doc.description}</p>
                              )}
                              {doc.adminNote && (
                                <p className="text-xs text-[#008C97] font-semibold">
                                  Danışman Notu: {doc.adminNote}
                                </p>
                              )}
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <a
                                href={fileUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-[#CBD5E1] text-xs font-bold text-[#0B1F41] hover:border-[#00A8B5]"
                              >
                                <Eye className="w-4 h-4 text-[#00A8B5]" />
                                <span>Aç</span>
                              </a>
                              <a
                                href={`${fileUrl}&download=1`}
                                className="min-h-[44px] inline-flex items-center justify-center px-3 py-2 rounded-xl bg-[#E6F7F8] text-[#008C97] hover:bg-[#D1F0F3]"
                                aria-label="İndir"
                              >
                                <Download className="w-4 h-4" />
                              </a>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
