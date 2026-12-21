import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Search,
  Phone,
  MessageSquare,
  CheckCircle,
  AlertCircle,
  FileText,
  Trash2,
  Save,
  ArrowLeft,
  RefreshCw,
  TrendingUp,
  Baby,
  HeartPulse,
  ShieldAlert,
  Building2,
  Lock,
  LogOut,
  KeyRound,
  Eye,
  EyeOff,
  Settings,
  Inbox,
  Upload,
  Plus,
  Image as ImageIcon,
  Users,
  RotateCcw,
} from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import BrandLogo from './BrandLogo';
import {
  AdminCustomersPoliciesTab,
  AdminDocumentsTab,
} from './AdminCustomerManager';
import {
  useSiteSettings,
  DEFAULT_CLIENT_SETTINGS,
  normalizeWhatsAppDigits,
} from '../context/SiteSettingsContext';

async function fileToCompressedDataUrl(file, { maxDim = 1200, preserveTransparency = false } = {}) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Dosya okunamadı.'));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error('Geçersiz görsel dosyası.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const scale = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * scale);
          height = Math.round(height * scale);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        const mime = preserveTransparency ? 'image/png' : 'image/jpeg';
        const dataUrl = preserveTransparency
          ? canvas.toDataURL(mime)
          : canvas.toDataURL(mime, 0.84);
        resolve(dataUrl);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export default function AdminPanel({ onBackToSite }) {
  const { settings, setSettingsDirectly } = useSiteSettings();
  const [token, setToken] = useState(() => localStorage.getItem('vssigorta_admin_token') || '');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  const [activeTab, setActiveTab] = useState('leads'); // 'leads' | 'settings'
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [productFilter, setProductFilter] = useState('all');
  const [savingNoteId, setSavingNoteId] = useState(null);
  const [notesState, setNotesState] = useState({});
  const [statusState, setStatusState] = useState({});
  const [message, setMessage] = useState('');
  const [errorBanner, setErrorBanner] = useState('');

  const [settingsForm, setSettingsForm] = useState({ ...DEFAULT_CLIENT_SETTINGS });
  const [savingSettings, setSavingSettings] = useState(false);
  const [newStaff, setNewStaff] = useState({ fullName: '', role: '', segemNo: '' });

  const statusOptions = [
    {
      value: 'Yeni',
      label: 'Yeni Talep',
      color: 'bg-[#FFF1EE] text-[#E54826] border-[#FF5A36]/35',
    },
    {
      value: 'Arandı',
      label: 'Danışan Arandı',
      color: 'bg-[#E6F7F8] text-[#008C97] border-[#00A8B5]/35',
    },
    {
      value: 'Teklif Gönderildi',
      label: 'Teklif / Plan İletildi',
      color: 'bg-[#E7EEF8] text-[#0B1F41] border-[#0B1F41]/30',
    },
    {
      value: 'Poliçeleşti',
      label: 'Sözleşme / Poliçe Tamamlandı',
      color: 'bg-[#0B1F41] text-white border-[#0B1F41]',
    },
    {
      value: 'İptal',
      label: 'İptal / Vazgeçti',
      color: 'bg-[#F8FAFC] text-[#64748B] border-border-subtle',
    },
  ];

  useEffect(() => {
    setSettingsForm({
      ...DEFAULT_CLIENT_SETTINGS,
      ...settings,
      segemStaff: Array.isArray(settings.segemStaff) ? settings.segemStaff : [],
    });
  }, [settings]);

  useEffect(() => {
    if (!token) {
      setIsAuthenticated(false);
      return;
    }

    const verifyToken = async () => {
      try {
        const res = await fetch('/api/auth/verify', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          setIsAuthenticated(true);
        } else {
          handleLogout();
        }
      } catch {
        handleLogout();
      }
    };

    verifyToken();
  }, [token]);

  useEffect(() => {
    if (isAuthenticated && token) {
      fetchLeads();
      fetchFreshSettings();
    }
  }, [isAuthenticated, token]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!password.trim()) {
      setLoginError('Lütfen yönetici şifrenizi giriniz.');
      return;
    }

    setLoginLoading(true);
    setLoginError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();
      if (res.ok && data.success && data.token) {
        localStorage.setItem('vssigorta_admin_token', data.token);
        setToken(data.token);
        setIsAuthenticated(true);
        setPassword('');
      } else {
        setLoginError(data.error || 'Hatalı şifre. Lütfen tekrar deneyiniz.');
      }
    } catch {
      setLoginError('Giriş yapılırken sunucuyla bağlantı kurulamadı.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('vssigorta_admin_token');
    setToken('');
    setIsAuthenticated(false);
    setLeads([]);
  };

  const fetchFreshSettings = async () => {
    try {
      const res = await fetch('/api/settings', { cache: 'no-store' });
      const data = await res.json();
      if (res.ok && data.success && data.settings) {
        setSettingsDirectly(data.settings);
        setSettingsForm({
          ...DEFAULT_CLIENT_SETTINGS,
          ...data.settings,
          segemStaff: Array.isArray(data.settings.segemStaff) ? data.settings.segemStaff : [],
        });
      }
    } catch {
      // ignore
    }
  };

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/leads', {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 401) {
        handleLogout();
        return;
      }

      const data = await res.json();
      if (data.success && data.leads) {
        setLeads(data.leads);
        const initialNotes = {};
        const initialStatus = {};
        data.leads.forEach((l) => {
          initialNotes[l.id] = l.adminNote || '';
          initialStatus[l.id] = l.status || 'Yeni';
        });
        setNotesState(initialNotes);
        setStatusState(initialStatus);
      }
    } catch (err) {
      console.error('Leads yüklenirken hata:', err);
    } finally {
      setLoading(false);
    }
  };

  const showFeedback = (text) => {
    setErrorBanner('');
    setMessage(text);
    setTimeout(() => setMessage(''), 3500);
  };

  const showError = (text) => {
    setMessage('');
    setErrorBanner(text);
    setTimeout(() => setErrorBanner(''), 5000);
  };

  const handleUpdateStatus = async (leadId, newStatus) => {
    setStatusState((prev) => ({ ...prev, [leadId]: newStatus }));
    try {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.status === 401) {
        handleLogout();
        return;
      }

      const data = await res.json();
      if (data.success) {
        setLeads((prev) =>
          prev.map((l) => (l.id === leadId ? { ...l, status: newStatus } : l))
        );
        showFeedback('Talep durumu güncellendi.');
      }
    } catch (err) {
      console.error('Durum güncellenemedi:', err);
    }
  };

  const handleSaveNote = async (leadId) => {
    setSavingNoteId(leadId);
    const noteText = notesState[leadId] || '';
    try {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ adminNote: noteText }),
      });

      if (res.status === 401) {
        handleLogout();
        return;
      }

      const data = await res.json();
      if (data.success) {
        setLeads((prev) =>
          prev.map((l) => (l.id === leadId ? { ...l, adminNote: noteText } : l))
        );
        showFeedback('Danışman notu kaydedildi.');
      }
    } catch (err) {
      console.error('Not kaydedilemedi:', err);
    } finally {
      setSavingNoteId(null);
    }
  };

  const handleDeleteLead = async (leadId) => {
    if (!window.confirm('Bu teklif talebini silmek istediğinize emin misiniz?')) {
      return;
    }
    try {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.status === 401) {
        handleLogout();
        return;
      }

      const data = await res.json();
      if (data.success) {
        setLeads((prev) => prev.filter((l) => l.id !== leadId));
        showFeedback('Talep silindi.');
      }
    } catch (err) {
      console.error('Lead silinemedi:', err);
    }
  };

  const handleSettingsChange = (field, value) => {
    setSettingsForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleLogoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await fileToCompressedDataUrl(file, {
        maxDim: 600,
        preserveTransparency: true,
      });
      handleSettingsChange('customLogoUrl', dataUrl);
      showFeedback('Yeni logo önizlemeye yüklendi. Kalıcı olması için "Ayarları Kaydet" butonuna basınız.');
    } catch (err) {
      showError(err.message || 'Logo yüklenemedi.');
    }
  };

  const handleTeamPhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await fileToCompressedDataUrl(file, {
        maxDim: 1200,
        preserveTransparency: false,
      });
      handleSettingsChange('teamPhotoUrl', dataUrl);
      showFeedback('Danışman fotoğrafı yüklendi. Ön yüzde görünmesi için "Ayarları Kaydet" butonuna basınız.');
    } catch (err) {
      showError(err.message || 'Fotoğraf yüklenemedi.');
    }
  };

  const handleAddSegemStaff = () => {
    const fullName = newStaff.fullName.trim();
    const segemNo = newStaff.segemNo.trim();
    if (!fullName && !segemNo) return;
    const item = {
      id: `segem-${Date.now()}`,
      fullName,
      role: newStaff.role.trim(),
      segemNo,
    };
    setSettingsForm((prev) => ({
      ...prev,
      segemStaff: [...(prev.segemStaff || []), item],
    }));
    setNewStaff({ fullName: '', role: '', segemNo: '' });
  };

  const handleRemoveSegemStaff = (id) => {
    setSettingsForm((prev) => ({
      ...prev,
      segemStaff: (prev.segemStaff || []).filter((s) => s.id !== id),
    }));
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(settingsForm),
      });

      if (res.status === 401) {
        handleLogout();
        return;
      }

      const data = await res.json();
      if (res.ok && data.success && data.settings) {
        setSettingsDirectly(data.settings);
        setSettingsForm(data.settings);
        showFeedback('Kurumsal ve yasal ayarlar veritabanına başarıyla kaydedildi.');
      } else {
        showError(data.error || 'Ayarlar kaydedilirken bir hata oluştu.');
      }
    } catch {
      showError('Sunucuya bağlanılamadı. Lütfen tekrar deneyiniz.');
    } finally {
      setSavingSettings(false);
    }
  };

  const totalLeadsCount = leads.length;
  const newLeadsCount = leads.filter((l) => l.status === 'Yeni').length;
  const inProgressCount = leads.filter(
    (l) => l.status === 'Arandı' || l.status === 'Teklif Gönderildi'
  ).length;
  const closedCount = leads.filter((l) => l.status === 'Poliçeleşti').length;

  const filteredLeads = leads.filter((l) => {
    const matchesSearch =
      (l.fullName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (l.phone || '').includes(searchTerm) ||
      (l.referenceNo || '').toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || l.status === statusFilter;
    const matchesProduct = productFilter === 'all' || l.productType === productFilter;

    return matchesSearch && matchesStatus && matchesProduct;
  });

  const getProductBadge = (type) => {
    switch (type) {
      case 'bes':
        return { label: 'BES (%20 Devlet Katkısı)', icon: TrendingUp };
      case 'cocuk_bes':
        return { label: '18 Yaş Altı Çocuk BES', icon: Baby };
      case 'hayat':
        return { label: 'Hayat Sigortası', icon: ShieldCheck };
      case 'saglik':
        return { label: 'Tamamlayıcı / Özel Sağlık', icon: HeartPulse };
      case 'ferdi_kaza':
        return { label: 'Ferdi Kaza Sigortası', icon: ShieldAlert };
      case 'kurumsal':
        return { label: 'Kurumsal Grup / OKS', icon: Building2 };
      case 'police_fon_destek':
        return { label: 'Poliçe & Fon Destek', icon: FileText };
      case 'danisman_mesaji':
        return { label: 'Danışman Mesajı', icon: MessageSquare };
      default:
        return { label: type || 'Genel Talep', icon: FileText };
    }
  };

  const formatDate = (isoString) => {
    if (!isoString) return '-';
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString('tr-TR', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return isoString;
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] text-[#334155] flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <Card
            variant="white"
            padding="lg"
            className="border border-border-subtle shadow-warm-lg space-y-6"
          >
            <div className="text-center space-y-2">
              <div className="w-14 h-14 rounded-2xl bg-[#E6F7F8] border border-[#00A8B5]/25 text-[#0B1F41] flex items-center justify-center mx-auto">
                <Lock className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-extrabold text-[#0B1F41]">
                Volkan Özkanlı Sigorta
              </h2>
              <p className="text-xs text-[#64748B]">
                AgeSA Hayat ve Emeklilik Yetkili Acentesi • Yönetici Girişi
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1 text-left">
                <label className="text-xs font-semibold text-[#334155] block">
                  Yönetici Şifresi
                </label>
                <div className="relative flex items-center">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Şifrenizi giriniz"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (loginError) setLoginError('');
                    }}
                    autoFocus
                    required
                    className="w-full rounded-xl bg-[#F8FAFC] border border-border-subtle py-2.5 px-3.5 pr-10 text-sm text-[#334155] focus:outline-none focus:border-[#0B1F41] focus:bg-[#FFFFFF]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 text-[#64748B] hover:text-[#0B1F41] cursor-pointer"
                    aria-label="Şifreyi Göster/Gizle"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {loginError && (
                <div className="p-2.5 rounded-xl bg-[#FFF1EE] border border-[#FF5A36]/40 text-xs text-[#E54826] font-semibold">
                  {loginError}
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="md"
                fullWidth
                disabled={loginLoading}
                icon={KeyRound}
                iconPosition="left"
                className="font-bold tracking-wide"
              >
                {loginLoading ? 'Doğrulanıyor...' : 'Panele Giriş Yap'}
              </Button>
            </form>

            <div className="pt-3 border-t border-border-subtle flex items-center justify-between text-xs text-[#64748B]">
              <button
                type="button"
                onClick={onBackToSite}
                className="flex items-center gap-1.5 hover:text-[#0B1F41] transition-colors cursor-pointer font-semibold"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Web Sitesine Dön</span>
              </button>
              <span className="text-[11px]">JWT İmzalı Oturum</span>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#334155] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Navigation Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-border-subtle">
          <div className="flex items-center gap-3 text-left">
            <button
              type="button"
              onClick={onBackToSite}
              className="p-2.5 rounded-xl bg-[#FFFFFF] border border-border-subtle text-[#0B1F41] hover:bg-[#E6F7F8] shadow-warm-xs transition-all cursor-pointer flex items-center gap-2 text-xs font-semibold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Siteye Dön</span>
            </button>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xl sm:text-2xl font-extrabold text-[#0B1F41]">
                  Volkan Özkanlı Sigorta
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#008C97] bg-[#E6F7F8] px-2.5 py-0.5 rounded-md">
                  Yönetim Paneli
                </span>
              </div>
              <p className="text-xs text-[#64748B] mt-0.5">
                AgeSA Teklif Talepleri, KVKK Kayıtları ve Kurumsal Ayarlar
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                fetchLeads();
                fetchFreshSettings();
              }}
              disabled={loading}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FFFFFF] border border-border-subtle text-xs font-semibold text-[#0B1F41] hover:bg-[#E6F7F8] shadow-warm-xs cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>Yenile</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FFFFFF] border border-[#0B1F41]/25 text-xs font-semibold text-[#0B1F41] hover:bg-[#0B1F41] hover:text-white transition-all cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Çıkış Yap</span>
            </button>
          </div>
        </div>

        {/* Main Section Switcher Tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('leads')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
              activeTab === 'leads'
                ? 'bg-[#0B1F41] text-white border-[#0B1F41] shadow-warm-sm'
                : 'bg-[#FFFFFF] text-[#334155] border-border-subtle hover:border-[#0B1F41]/40'
            }`}
          >
            <Inbox className="w-4 h-4" />
            <span>Teklif Talepleri ({totalLeadsCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('settings')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
              activeTab === 'settings'
                ? 'bg-[#0B1F41] text-white border-[#0B1F41] shadow-warm-sm'
                : 'bg-[#FFFFFF] text-[#334155] border-border-subtle hover:border-[#0B1F41]/40'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Kurumsal & Yasal Ayarlar</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('customers')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
              activeTab === 'customers'
                ? 'bg-[#0B1F41] text-white border-[#0B1F41] shadow-warm-sm'
                : 'bg-[#FFFFFF] text-[#334155] border-border-subtle hover:border-[#0B1F41]/40'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Müşteriler &amp; Poliçeler</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('documents')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
              activeTab === 'documents'
                ? 'bg-[#0B1F41] text-white border-[#0B1F41] shadow-warm-sm'
                : 'bg-[#FFFFFF] text-[#334155] border-border-subtle hover:border-[#0B1F41]/40'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Gelen Müşteri Belgeleri</span>
          </button>
        </div>

        {/* Feedback Alerts */}
        {message && (
          <div className="p-3.5 rounded-xl bg-[#E6F7F8] border border-[#00A8B5]/35 text-xs text-[#0B1F41] font-semibold flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-[#008C97] shrink-0" />
            <span>{message}</span>
          </div>
        )}
        {errorBanner && (
          <div className="p-3.5 rounded-xl bg-[#FFF1EE] border border-[#FF5A36]/40 text-xs text-[#E54826] font-bold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorBanner}</span>
          </div>
        )}

        {/* TAB: CUSTOMERS & POLICIES */}
        {activeTab === 'customers' && (
          <AdminCustomersPoliciesTab
            token={token}
            onFeedback={showFeedback}
            onError={showError}
          />
        )}

        {/* TAB: CUSTOMER DOCUMENTS */}
        {activeTab === 'documents' && (
          <AdminDocumentsTab
            token={token}
            onFeedback={showFeedback}
            onError={showError}
          />
        )}

        {/* TAB 1: LEADS MANAGEMENT */}
        {activeTab === 'leads' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-[#FFFFFF] p-5 rounded-2xl border border-border-subtle shadow-warm-xs text-left">
                <span className="text-xs text-[#64748B] font-medium">Toplam Talep</span>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#0B1F41] mt-1">
                  {totalLeadsCount}
                </div>
                <span className="text-[11px] text-[#64748B] mt-1 block">Tüm gelen kayıtlar</span>
              </div>

              <div className="bg-[#FFFFFF] p-5 rounded-2xl border border-[#FF5A36]/30 shadow-warm-xs text-left">
                <span className="text-xs text-[#E54826] font-semibold">Yeni Bekleyen</span>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#0B1F41] mt-1">
                  {newLeadsCount}
                </div>
                <span className="text-[11px] text-[#64748B] mt-1 block">Henüz aranmayanlar</span>
              </div>

              <div className="bg-[#FFFFFF] p-5 rounded-2xl border border-[#00A8B5]/30 shadow-warm-xs text-left">
                <span className="text-xs text-[#008C97] font-semibold">Süreçte Olanlar</span>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#008C97] mt-1">
                  {inProgressCount}
                </div>
                <span className="text-[11px] text-[#64748B] mt-1 block">Arandı & Plan iletildi</span>
              </div>

              <div className="bg-[#0B1F41] text-white p-5 rounded-2xl shadow-warm-xs text-left">
                <span className="text-xs text-white/80 font-medium">Tamamlanan</span>
                <div className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                  {closedCount}
                </div>
                <span className="text-[11px] text-white/75 mt-1 block">Sözleşme / Poliçe oldu</span>
              </div>
            </div>

            {/* Filters & Search */}
            <div className="bg-[#FFFFFF] p-4 sm:p-5 rounded-2xl border border-border-subtle shadow-warm-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="İsim, telefon veya referans no ile ara..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-border-subtle text-xs sm:text-sm text-[#334155] focus:outline-none focus:border-[#0B1F41] focus:bg-[#FFFFFF]"
                />
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-xl bg-[#F8FAFC] border border-border-subtle text-xs text-[#334155] py-2.5 px-3 focus:outline-none focus:border-[#0B1F41]"
                >
                  <option value="all">Tüm Durumlar</option>
                  <option value="Yeni">Yeni</option>
                  <option value="Arandı">Arandı</option>
                  <option value="Teklif Gönderildi">Teklif Gönderildi</option>
                  <option value="Poliçeleşti">Tamamlandı</option>
                  <option value="İptal">İptal</option>
                </select>

                <select
                  value={productFilter}
                  onChange={(e) => setProductFilter(e.target.value)}
                  className="rounded-xl bg-[#F8FAFC] border border-border-subtle text-xs text-[#334155] py-2.5 px-3 focus:outline-none focus:border-[#0B1F41]"
                >
                  <option value="all">Tüm Branşlar</option>
                  <option value="bes">Bireysel Emeklilik (BES %20)</option>
                  <option value="cocuk_bes">18 Yaş Altı Çocuğuma BES</option>
                  <option value="hayat">Hayat Sigortaları</option>
                  <option value="saglik">Tamamlayıcı / Özel Sağlık</option>
                  <option value="ferdi_kaza">Ferdi Kaza Sigortası</option>
                  <option value="kurumsal">Kurumsal Grup / OKS</option>
                  <option value="police_fon_destek">Poliçe & Fon Destek</option>
                  <option value="danisman_mesaji">Danışman Mesajı</option>
                </select>
              </div>
            </div>

            {/* Lead List */}
            {loading ? (
              <div className="p-12 text-center bg-[#FFFFFF] rounded-2xl border border-border-subtle text-[#64748B] space-y-2">
                <RefreshCw className="w-6 h-6 animate-spin mx-auto text-[#0B1F41]" />
                <p className="text-sm">Talepler yükleniyor...</p>
              </div>
            ) : filteredLeads.length === 0 ? (
              <div className="p-12 text-center bg-[#FFFFFF] rounded-2xl border border-border-subtle text-[#64748B] space-y-2">
                <AlertCircle className="w-8 h-8 mx-auto text-[#0B1F41]/40" />
                <h4 className="text-lg font-bold text-[#0B1F41]">Henüz Kayıt Bulunamadı</h4>
                <p className="text-xs max-w-sm mx-auto">
                  Web sitesinden gelen teklif ve destek kayıtları burada listelenecektir.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredLeads.map((lead) => {
                  const productInfo = getProductBadge(lead.productType);
                  const ProductIcon = productInfo.icon;
                  const currentStatus = statusState[lead.id] || lead.status || 'Yeni';
                  const currentStatusConfig =
                    statusOptions.find((s) => s.value === currentStatus) || statusOptions[0];
                  const customerWaDigits = normalizeWhatsAppDigits(lead.phone || '');

                  return (
                    <div
                      key={lead.id}
                      className="bg-[#FFFFFF] rounded-2xl border border-border-subtle p-5 sm:p-6 shadow-warm-xs space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border-subtle">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-[#E6F7F8] border border-[#00A8B5]/25 flex items-center justify-center font-bold text-[#0B1F41]">
                            {lead.fullName ? lead.fullName.substring(0, 2).toUpperCase() : 'VÖ'}
                          </div>
                          <div className="text-left">
                            <div className="flex items-center gap-2">
                              <h4 className="text-base sm:text-lg font-bold text-[#0B1F41]">
                                {lead.fullName}
                              </h4>
                              <span className="text-[11px] font-mono font-semibold text-[#64748B] bg-[#F8FAFC] px-2 py-0.5 rounded">
                                {lead.referenceNo}
                              </span>
                            </div>
                            <span className="text-xs text-[#64748B]">
                              Kayıt: {formatDate(lead.createdAt)}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <select
                            value={currentStatus}
                            onChange={(e) => handleUpdateStatus(lead.id, e.target.value)}
                            className={`text-xs font-bold py-1.5 px-3 rounded-xl border focus:outline-none cursor-pointer ${currentStatusConfig.color}`}
                          >
                            {statusOptions.map((opt) => (
                              <option
                                key={opt.value}
                                value={opt.value}
                                className="bg-white text-[#334155]"
                              >
                                {opt.label}
                              </option>
                            ))}
                          </select>

                          <a
                            href={`tel:${lead.phone}`}
                            className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-[#F8FAFC] hover:bg-[#E6F7F8] text-[#0B1F41] text-xs font-semibold border border-border-subtle"
                          >
                            <Phone className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">{lead.phone}</span>
                          </a>

                          {customerWaDigits && (
                            <a
                              href={`https://wa.me/${customerWaDigits}?text=${encodeURIComponent(
                                `Merhaba Sayın ${lead.fullName}, Volkan Özkanlı Sigorta Aracılık Hizmetleri (AgeSA Yetkili Acentesi) olarak ${lead.referenceNo} numaralı talebiniz için ulaşıyorum.`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-[#E6F7F8] text-[#008C97] hover:bg-[#00A8B5] hover:text-white border border-[#00A8B5]/30 text-xs font-semibold transition-colors"
                            >
                              <MessageSquare className="w-3.5 h-3.5" />
                              <span className="hidden sm:inline">WhatsApp</span>
                            </a>
                          )}

                          <button
                            type="button"
                            onClick={() => handleDeleteLead(lead.id)}
                            className="p-2 rounded-xl hover:bg-[#FFF1EE] text-[#64748B] hover:text-[#E54826] transition-colors cursor-pointer"
                            title="Talebi Sil"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs sm:text-sm">
                        <div className="md:col-span-5 space-y-2 text-left">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-semibold text-xs bg-[#E6F7F8] text-[#0B1F41]">
                              <ProductIcon className="w-3.5 h-3.5 text-[#008C97]" />
                              <span>{productInfo.label}</span>
                            </span>
                            <span className="text-[11px] text-[#64748B]">
                              Kaynak:{' '}
                              {lead.source === 'advisor_widget'
                                ? 'Danışman Widget'
                                : lead.source === 'support_modal'
                                ? 'Poliçe & Fon Destek'
                                : 'Hızlı Teklif Formu'}
                            </span>
                          </div>

                          {lead.details && Object.keys(lead.details).length > 0 && (
                            <div className="bg-[#F8FAFC] p-2.5 rounded-xl border border-border-subtle space-y-1 text-xs">
                              {Object.entries(lead.details)
                                .filter(([, val]) => val !== '' && val !== null && val !== undefined)
                                .map(([key, val]) => (
                                  <p key={key}>
                                    <strong className="text-[#0B1F41]">{key}:</strong>{' '}
                                    {Array.isArray(val) ? val.join(', ') : String(val)}
                                  </p>
                                ))}
                            </div>
                          )}

                          {lead.message && (
                            <p className="text-xs text-[#334155] bg-[#F8FAFC] p-2.5 rounded-xl border border-border-subtle italic">
                              &quot;{lead.message}&quot;
                            </p>
                          )}

                          <div className="flex flex-wrap items-center gap-1.5 pt-1">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#E6F7F8] text-[#0B1F41] border border-[#00A8B5]/25 text-[10px] font-semibold">
                              <ShieldCheck className="w-3 h-3 text-[#008C97]" />
                              <span>
                                KVKK Onaylı (v{lead.kvkkVersion || '2.0'}) •{' '}
                                {formatDate(lead.consentTimestamp)}
                              </span>
                            </span>

                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#F8FAFC] text-[#64748B] border border-border-subtle text-[10px] font-semibold">
                              Ticari İleti: {lead.marketingConsent ? 'İzinli' : 'İzin Yok'}
                            </span>
                          </div>
                        </div>

                        <div className="md:col-span-7 flex flex-col justify-between gap-2">
                          <div className="flex flex-col gap-1 text-left">
                            <label className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                              Danışman Notu (İç Kullanım)
                            </label>
                            <textarea
                              rows={2}
                              value={notesState[lead.id] || ''}
                              onChange={(e) =>
                                setNotesState({ ...notesState, [lead.id]: e.target.value })
                              }
                              placeholder="Örn: AgeSA BES %20 devlet katkılı plan ve FonPro dağılım önerisi WhatsApp üzerinden paylaşıldı..."
                              className="w-full text-xs text-[#334155] p-2.5 rounded-xl bg-[#F8FAFC] border border-border-subtle focus:bg-[#FFFFFF] focus:outline-none focus:border-[#0B1F41] resize-none"
                            />
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="text-[10px] text-[#64748B]">
                              {lead.updatedAt ? `Son işlem: ${formatDate(lead.updatedAt)}` : ''}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleSaveNote(lead.id)}
                              disabled={savingNoteId === lead.id}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B1F41] text-white text-xs font-semibold hover:bg-[#102A54] cursor-pointer"
                            >
                              <Save className="w-3.5 h-3.5" />
                              <span>{savingNoteId === lead.id ? 'Kaydediliyor...' : 'Notu Kaydet'}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: KURUMSAL & YASAL AYARLAR */}
        {activeTab === 'settings' && (
          <form onSubmit={handleSaveSettings} className="space-y-6 text-left">
            <div className="bg-[#FFFFFF] rounded-2xl border border-border-subtle p-6 shadow-warm-xs space-y-5">
              <div className="flex items-center gap-2.5 pb-3 border-b border-border-subtle">
                <Building2 className="w-5 h-5 text-[#0B1F41]" />
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#0B1F41]">
                    Kurumsal Bilgiler, Danışman Ünvanı ve İletişim Kanalları
                  </h3>
                  <p className="text-xs text-[#64748B]">
                    Header, Footer, İletişim, WhatsApp ve KVKK metinlerindeki bilgiler buradan
                    güncellenir.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">
                    Acente Ünvanı
                  </label>
                  <input
                    type="text"
                    value={settingsForm.agencyTitle}
                    onChange={(e) => handleSettingsChange('agencyTitle', e.target.value)}
                    placeholder="Volkan Özkanlı Sigorta Aracılık Hizmetleri"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-border-subtle focus:border-[#0B1F41] focus:bg-[#FFFFFF] focus:outline-none text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">
                    Resmi Ticaret Ünvanı (KVKK & Footer)
                  </label>
                  <input
                    type="text"
                    value={settingsForm.legalName}
                    onChange={(e) => handleSettingsChange('legalName', e.target.value)}
                    placeholder="Volkan Özkanlı Sigorta Aracılık Hizmetleri"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-border-subtle focus:border-[#0B1F41] focus:bg-[#FFFFFF] focus:outline-none text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">
                    Yetkili Danışman Adı Soyadı
                  </label>
                  <input
                    type="text"
                    value={settingsForm.advisorName || ''}
                    onChange={(e) => handleSettingsChange('advisorName', e.target.value)}
                    placeholder="Volkan Özkanlı"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-border-subtle focus:border-[#0B1F41] focus:bg-[#FFFFFF] focus:outline-none text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">
                    Yetkili Danışman Uzmanlık Ünvanı
                  </label>
                  <input
                    type="text"
                    value={settingsForm.advisorRole || ''}
                    onChange={(e) => handleSettingsChange('advisorRole', e.target.value)}
                    placeholder="Finansal Danışman & Bireysel Emeklilik Uzman Fon Yöneticisi"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-border-subtle focus:border-[#0B1F41] focus:bg-[#FFFFFF] focus:outline-none text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">
                    Telefon Numarası
                  </label>
                  <input
                    type="text"
                    value={settingsForm.phone}
                    onChange={(e) => handleSettingsChange('phone', e.target.value)}
                    placeholder="0541 507 88 90"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-border-subtle focus:border-[#0B1F41] focus:bg-[#FFFFFF] focus:outline-none text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">
                    WhatsApp Hattı (905415078890)
                  </label>
                  <input
                    type="text"
                    value={settingsForm.whatsapp}
                    onChange={(e) => handleSettingsChange('whatsapp', e.target.value)}
                    placeholder="905415078890"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-border-subtle focus:border-[#0B1F41] focus:bg-[#FFFFFF] focus:outline-none text-sm font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">
                    Kurumsal E-posta Adresi
                  </label>
                  <input
                    type="email"
                    value={settingsForm.email}
                    onChange={(e) => handleSettingsChange('email', e.target.value)}
                    placeholder="info@volkan-ozkanli-sigorta.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-border-subtle focus:border-[#0B1F41] focus:bg-[#FFFFFF] focus:outline-none text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">
                    Instagram Profil Bağlantısı
                  </label>
                  <input
                    type="url"
                    value={settingsForm.instagramUrl || ''}
                    onChange={(e) => handleSettingsChange('instagramUrl', e.target.value)}
                    placeholder="https://www.instagram.com/danismanimvolkanozkanli/"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-border-subtle focus:border-[#0B1F41] focus:bg-[#FFFFFF] focus:outline-none text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">İl</label>
                  <input
                    type="text"
                    value={settingsForm.city}
                    onChange={(e) => handleSettingsChange('city', e.target.value)}
                    placeholder="Gaziantep"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-border-subtle focus:border-[#0B1F41] focus:bg-[#FFFFFF] focus:outline-none text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">İlçe</label>
                  <input
                    type="text"
                    value={settingsForm.district}
                    onChange={(e) => handleSettingsChange('district', e.target.value)}
                    placeholder="Şehitkamil"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-border-subtle focus:border-[#0B1F41] focus:bg-[#FFFFFF] focus:outline-none text-sm"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-[#334155] mb-1">
                    Açık Ofis Adresi
                  </label>
                  <textarea
                    rows={2}
                    value={settingsForm.address}
                    onChange={(e) => handleSettingsChange('address', e.target.value)}
                    placeholder="Mücahitler Mah. 52083 Nolu Sk. Yasem İş Merkezi No: 42/111 Şehitkamil / Gaziantep"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-border-subtle focus:border-[#0B1F41] focus:bg-[#FFFFFF] focus:outline-none text-sm resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Official Legal & Regulatory Identifiers */}
            <div className="bg-[#FFFFFF] rounded-2xl border border-border-subtle p-6 shadow-warm-xs space-y-5">
              <div className="flex items-center gap-2.5 pb-3 border-b border-border-subtle">
                <ShieldCheck className="w-5 h-5 text-[#008C97]" />
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#0B1F41]">
                    TOBB Levha Kayıt No, Yasal Sicil ve AgeSA Acente Bilgileri
                  </h3>
                  <p className="text-xs text-[#64748B]">
                    Resmi TOBB Levha ve sicil bilgilerinizi buradan yönetebilirsiniz.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">
                    TOBB Levha Kayıt No
                  </label>
                  <input
                    type="text"
                    value={settingsForm.seddkLevhaNo}
                    onChange={(e) => handleSettingsChange('seddkLevhaNo', e.target.value)}
                    placeholder="G231116-BKID"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-border-subtle focus:border-[#0B1F41] focus:bg-[#FFFFFF] focus:outline-none text-sm font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">
                    AgeSA Acente Kodu (Opsiyonel)
                  </label>
                  <input
                    type="text"
                    value={settingsForm.agencyPartnerCode || ''}
                    onChange={(e) => handleSettingsChange('agencyPartnerCode', e.target.value)}
                    placeholder="Opsiyonel"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-border-subtle focus:border-[#0B1F41] focus:bg-[#FFFFFF] focus:outline-none text-sm font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#334155] mb-1">
                    MERSİS / Vergi No (Opsiyonel)
                  </label>
                  <input
                    type="text"
                    value={settingsForm.mersisNo}
                    onChange={(e) => handleSettingsChange('mersisNo', e.target.value)}
                    placeholder="Opsiyonel"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-border-subtle focus:border-[#0B1F41] focus:bg-[#FFFFFF] focus:outline-none text-sm font-mono"
                  />
                </div>
              </div>

              {/* SEGEM Staff List */}
              <div className="pt-4 border-t border-border-subtle space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B1F41]">
                  Yetkili Teknik Personel Kayıtları (Opsiyonel)
                </h4>

                {(settingsForm.segemStaff || []).length > 0 && (
                  <div className="space-y-2">
                    {settingsForm.segemStaff.map((person) => (
                      <div
                        key={person.id}
                        className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#F8FAFC] border border-border-subtle text-xs"
                      >
                        <div>
                          <strong className="text-[#0B1F41]">{person.fullName}</strong>
                          {person.role && <span className="text-[#64748B]"> — {person.role}</span>}
                          {person.segemNo && (
                            <span className="ml-2 font-mono text-[#008C97]">
                              (Belge No: {person.segemNo})
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveSegemStaff(person.id)}
                          className="p-1.5 rounded-lg text-[#64748B] hover:text-[#E54826] hover:bg-white cursor-pointer"
                          title="Kaldır"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
                  <input
                    type="text"
                    value={newStaff.fullName}
                    onChange={(e) => setNewStaff({ ...newStaff, fullName: e.target.value })}
                    placeholder="Ad Soyad"
                    className="px-3 py-2 rounded-xl bg-[#F8FAFC] border border-border-subtle text-xs"
                  />
                  <input
                    type="text"
                    value={newStaff.role}
                    onChange={(e) => setNewStaff({ ...newStaff, role: e.target.value })}
                    placeholder="Ünvanı"
                    className="px-3 py-2 rounded-xl bg-[#F8FAFC] border border-border-subtle text-xs"
                  />
                  <input
                    type="text"
                    value={newStaff.segemNo}
                    onChange={(e) => setNewStaff({ ...newStaff, segemNo: e.target.value })}
                    placeholder="SEGEM / Belge No"
                    className="px-3 py-2 rounded-xl bg-[#F8FAFC] border border-border-subtle text-xs font-mono"
                  />
                  <button
                    type="button"
                    onClick={handleAddSegemStaff}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#E6F7F8] text-[#0B1F41] border border-[#00A8B5]/30 text-xs font-bold hover:bg-[#0B1F41] hover:text-white transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Personel Ekle</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Visual Assets Upload */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Brand Logo Upload */}
              <div className="bg-[#FFFFFF] rounded-2xl border border-border-subtle p-6 shadow-warm-xs space-y-4">
                <div className="flex items-center gap-2.5 pb-2 border-b border-border-subtle">
                  <ImageIcon className="w-5 h-5 text-[#0B1F41]" />
                  <div>
                    <h3 className="text-base font-bold text-[#0B1F41]">
                      Kurumsal Logo (Header & Footer)
                    </h3>
                    <p className="text-xs text-[#64748B]">
                      <code>public/logo.png</code> eklendiğinde otomatik görünür; dilerseniz buradan
                      da PNG logo yükleyebilirsiniz.
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-[#F8FAFC] border border-border-subtle flex items-center justify-center min-h-[110px]">
                  <BrandLogo theme="dark" customLogoUrl={settingsForm.customLogoUrl} />
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0B1F41] text-white text-xs font-semibold hover:bg-[#102A54] cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Yeni Logo Yükle (PNG)</span>
                    <input
                      type="file"
                      accept="image/png,image/webp,image/svg+xml"
                      onChange={handleLogoUpload}
                      className="hidden"
                    />
                  </label>

                  {settingsForm.customLogoUrl && (
                    <button
                      type="button"
                      onClick={() => handleSettingsChange('customLogoUrl', '')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F8FAFC] border border-border-subtle text-xs font-semibold text-[#334155] hover:text-[#0B1F41] cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Varsayılana Dön</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Advisor / Team Photo Upload */}
              <div className="bg-[#FFFFFF] rounded-2xl border border-border-subtle p-6 shadow-warm-xs space-y-4">
                <div className="flex items-center gap-2.5 pb-2 border-b border-border-subtle">
                  <Users className="w-5 h-5 text-[#008C97]" />
                  <div>
                    <h3 className="text-base font-bold text-[#0B1F41]">
                      Danışman / Ofis Fotoğrafı
                    </h3>
                    <p className="text-xs text-[#64748B]">
                      Fotoğraf yüklenene kadar ana sayfadaki ek fotoğraf alanı gizli kalır.
                    </p>
                  </div>
                </div>

                {settingsForm.teamPhotoUrl ? (
                  <div className="agesa-photo-frame rounded-xl overflow-hidden max-w-xs">
                    <img
                      src={settingsForm.teamPhotoUrl}
                      alt="Danışman Önizleme"
                      className="w-full aspect-[4/3] object-cover rounded-lg"
                    />
                  </div>
                ) : (
                  <div className="p-6 rounded-xl bg-[#F8FAFC] border border-dashed border-border-subtle text-center text-xs text-[#64748B]">
                    Henüz fotoğraf yüklenmedi — bu bölüm şu an ön yüzde gizlidir.
                  </div>
                )}

                <div className="flex flex-wrap gap-2.5">
                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#00A8B5] text-white text-xs font-semibold hover:bg-[#008C97] cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Fotoğraf Yükle</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleTeamPhotoUpload}
                      className="hidden"
                    />
                  </label>

                  {settingsForm.teamPhotoUrl && (
                    <button
                      type="button"
                      onClick={() => handleSettingsChange('teamPhotoUrl', '')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F8FAFC] border border-border-subtle text-xs font-semibold text-[#334155] hover:text-[#E54826] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Fotoğrafı Kaldır</span>
                    </button>
                  )}
                </div>

                <div className="space-y-3 pt-1">
                  <input
                    type="text"
                    value={settingsForm.teamTitle}
                    onChange={(e) => handleSettingsChange('teamTitle', e.target.value)}
                    placeholder="Bölüm Başlığı"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#F8FAFC] border border-border-subtle text-xs"
                  />
                  <textarea
                    rows={2}
                    value={settingsForm.teamDescription}
                    onChange={(e) => handleSettingsChange('teamDescription', e.target.value)}
                    placeholder="Danışmanlık yaklaşımınız hakkında kısa tanıtım yazısı..."
                    className="w-full px-3.5 py-2 rounded-xl bg-[#F8FAFC] border border-border-subtle text-xs resize-none"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={savingSettings}
                icon={Save}
              >
                {savingSettings
                  ? 'Ayarlar Kaydediliyor...'
                  : 'Kurumsal & Yasal Ayarları Veritabanına Kaydet'}
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
