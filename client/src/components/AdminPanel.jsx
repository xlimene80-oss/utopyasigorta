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
  Car,
  HeartPulse,
  Home,
  Lock,
  LogOut,
  KeyRound,
  Eye,
  EyeOff
} from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import Input from './ui/Input';

export default function AdminPanel({ onBackToSite }) {
  const [token, setToken] = useState(() => localStorage.getItem('utopya_admin_token') || '');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [productFilter, setProductFilter] = useState('all');
  const [savingNoteId, setSavingNoteId] = useState(null);
  const [notesState, setNotesState] = useState({});
  const [statusState, setStatusState] = useState({});
  const [message, setMessage] = useState('');

  const statusOptions = [
    { value: 'Yeni', label: 'Yeni Talep', color: 'bg-amber-100 text-amber-800 border-amber-300' },
    { value: 'Arandı', label: 'Müşteri Arandı', color: 'bg-blue-100 text-blue-800 border-blue-300' },
    { value: 'Teklif Gönderildi', label: 'Teklif İletildi', color: 'bg-purple-100 text-purple-800 border-purple-300' },
    { value: 'Poliçeleşti', label: 'Poliçeleşti (Başarılı)', color: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
    { value: 'İptal', label: 'İptal / Vazgeçti', color: 'bg-stone-200 text-stone-700 border-stone-300' },
  ];

  // Verify token on mount or when token changes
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

  // Load leads once authenticated
  useEffect(() => {
    if (isAuthenticated && token) {
      fetchLeads();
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
        localStorage.setItem('utopya_admin_token', data.token);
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
    localStorage.removeItem('utopya_admin_token');
    setToken('');
    setIsAuthenticated(false);
    setLeads([]);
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
        showFeedback('Durum güncellendi.');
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
        showFeedback('Not başarıyla kaydedildi.');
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

  const showFeedback = (text) => {
    setMessage(text);
    setTimeout(() => setMessage(''), 3000);
  };

  // Metrics calculation
  const totalLeadsCount = leads.length;
  const newLeadsCount = leads.filter((l) => l.status === 'Yeni').length;
  const inProgressCount = leads.filter(
    (l) => l.status === 'Arandı' || l.status === 'Teklif Gönderildi'
  ).length;
  const closedCount = leads.filter((l) => l.status === 'Poliçeleşti').length;

  // Filtered leads
  const filteredLeads = leads.filter((l) => {
    const matchesSearch =
      (l.fullName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (l.phone || '').includes(searchTerm) ||
      (l.referenceNo || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (l.details?.plateNumber || '').toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || l.status === statusFilter;
    const matchesProduct = productFilter === 'all' || l.productType === productFilter;

    return matchesSearch && matchesStatus && matchesProduct;
  });

  const getProductBadge = (type) => {
    switch (type) {
      case 'kasko':
        return { label: 'Kasko', icon: Car, color: 'text-emerald-700 bg-emerald-50' };
      case 'trafik':
        return { label: 'Trafik', icon: Car, color: 'text-blue-700 bg-blue-50' };
      case 'saglik':
        return { label: 'Sağlık', icon: HeartPulse, color: 'text-rose-700 bg-rose-50' };
      case 'konut':
        return { label: 'Konut/DASK', icon: Home, color: 'text-amber-700 bg-amber-50' };
      case 'bes':
        return { label: 'BES', icon: ShieldCheck, color: 'text-indigo-700 bg-indigo-50' };
      case 'hayat':
        return { label: 'Hayat', icon: HeartPulse, color: 'text-pink-700 bg-pink-50' };
      case 'seyahat':
        return { label: 'Seyahat', icon: FileText, color: 'text-sky-700 bg-sky-50' };
      case 'evcil_hayvan':
        return { label: 'Evcil Hayvan', icon: FileText, color: 'text-orange-700 bg-orange-50' };
      case 'hasar_bildirimi':
        return { label: 'Hasar İhbarı', icon: AlertCircle, color: 'text-red-700 bg-red-50' };
      case 'danisman_mesaji':
        return { label: 'Danışman Sorusu', icon: MessageSquare, color: 'text-teal-700 bg-teal-50' };
      default:
        return { label: type || 'Genel', icon: FileText, color: 'text-stone-700 bg-stone-100' };
    }
  };

  const formatDate = (isoString) => {
    if (!isoString) return '-';
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString('tr-TR', {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return isoString;
    }
  };

  // If NOT authenticated, render Secure Admin Login Form
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-cream text-dark flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <Card variant="white" padding="lg" className="border border-border-subtle shadow-warm-lg space-y-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-brand-primary-light border border-brand-primary/20 text-brand-primary flex items-center justify-center mx-auto shadow-warm-sm">
                <Lock className="w-6 h-6" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-dark">
                Ütopya Sigorta
              </h2>
              <p className="text-xs text-dark-muted">
                Acente Yönetici Paneli Güvenli Giriş Ekranı
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1 text-left">
                <label className="text-xs font-semibold text-dark/80 block">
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
                    className="w-full rounded-xl bg-surface-soft border border-border-subtle py-2.5 px-3.5 pr-10 text-sm text-dark placeholder:text-dark-muted/50 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 text-dark-muted hover:text-dark cursor-pointer"
                    aria-label="Şifreyi Göster/Gizle"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {loginError && (
                <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-600 font-medium">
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

            <div className="pt-3 border-t border-border-subtle flex items-center justify-between text-xs text-dark-muted">
              <button
                type="button"
                onClick={onBackToSite}
                className="flex items-center gap-1.5 hover:text-brand-primary transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Web Sitesine Dön</span>
              </button>
              <span className="text-[11px] text-dark-muted/70">
                JWT İmzalı Güvenli Oturum
              </span>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  // Authenticated Admin Dashboard
  return (
    <div className="min-h-screen bg-cream text-dark py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Navigation Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border-subtle">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToSite}
              className="p-2.5 rounded-xl bg-surface-white border border-border-subtle text-dark hover:text-brand-primary hover:bg-surface-soft shadow-warm-sm transition-all cursor-pointer flex items-center gap-2 text-xs font-semibold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Siteye Dön</span>
            </button>

            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif text-2xl font-bold text-dark">Ütopya Sigorta</span>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-primary bg-brand-primary-light px-2.5 py-0.5 rounded-md">
                  Yönetim Paneli
                </span>
              </div>
              <p className="text-xs text-dark-muted mt-0.5">
                Müşteri teklif talepleri, iletişim kayıtları ve operasyonel takip ekranı
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={fetchLeads}
              disabled={loading}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-surface-white border border-border-subtle text-xs font-semibold text-dark hover:bg-surface-soft shadow-warm-sm transition-all cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-brand-primary ${loading ? 'animate-spin' : ''}`} />
              <span>Yenile</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700 hover:bg-red-100 shadow-warm-sm transition-all cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Çıkış Yap</span>
            </button>
          </div>
        </div>

        {/* Feedback Alert */}
        {message && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-semibold flex items-center gap-2 animate-in fade-in duration-200">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            <span>{message}</span>
          </div>
        )}

        {/* 4 Metric Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-surface-white p-5 rounded-2xl border border-border-subtle shadow-warm-sm">
            <span className="text-xs text-dark-muted font-medium">Toplam Talep</span>
            <div className="font-serif text-2xl sm:text-3xl font-bold text-dark mt-1">
              {totalLeadsCount}
            </div>
            <span className="text-[11px] text-dark-muted/80 mt-1 block">Tüm gelen kayıtlar</span>
          </div>

          <div className="bg-surface-white p-5 rounded-2xl border border-amber-200 bg-amber-50/30 shadow-warm-sm">
            <span className="text-xs text-amber-800 font-medium">Yeni Bekleyen</span>
            <div className="font-serif text-2xl sm:text-3xl font-bold text-amber-900 mt-1">
              {newLeadsCount}
            </div>
            <span className="text-[11px] text-amber-700/80 mt-1 block">Henüz aranmayanlar</span>
          </div>

          <div className="bg-surface-white p-5 rounded-2xl border border-blue-200 bg-blue-50/30 shadow-warm-sm">
            <span className="text-xs text-blue-800 font-medium">Süreçte Olanlar</span>
            <div className="font-serif text-2xl sm:text-3xl font-bold text-blue-900 mt-1">
              {inProgressCount}
            </div>
            <span className="text-[11px] text-blue-700/80 mt-1 block">Arandı & Teklif iletildi</span>
          </div>

          <div className="bg-surface-white p-5 rounded-2xl border border-emerald-200 bg-emerald-50/30 shadow-warm-sm">
            <span className="text-xs text-emerald-800 font-medium">Poliçeleşen</span>
            <div className="font-serif text-2xl sm:text-3xl font-bold text-emerald-900 mt-1">
              {closedCount}
            </div>
            <span className="text-[11px] text-emerald-700/80 mt-1 block">Başarıyla tamamlandı</span>
          </div>
        </div>

        {/* Filters & Search Controls */}
        <div className="bg-surface-white p-4 sm:p-5 rounded-2xl border border-border-subtle shadow-warm-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-dark-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="İsim, telefon, referans no veya plaka ile ara..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-soft border border-border-subtle text-xs sm:text-sm text-dark placeholder:text-dark-muted/60 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl bg-surface-soft border border-border-subtle text-xs text-dark py-2.5 px-3 focus:outline-none focus:border-brand-primary"
            >
              <option value="all">Tüm Durumlar</option>
              <option value="Yeni">Yeni</option>
              <option value="Arandı">Arandı</option>
              <option value="Teklif Gönderildi">Teklif Gönderildi</option>
              <option value="Poliçeleşti">Poliçeleşti</option>
              <option value="İptal">İptal</option>
            </select>

            {/* Product Filter */}
            <select
              value={productFilter}
              onChange={(e) => setProductFilter(e.target.value)}
              className="rounded-xl bg-surface-soft border border-border-subtle text-xs text-dark py-2.5 px-3 focus:outline-none focus:border-brand-primary"
            >
              <option value="all">Tüm Ürünler</option>
              <option value="kasko">Kasko</option>
              <option value="trafik">Trafik</option>
              <option value="saglik">Sağlık</option>
              <option value="konut">Konut/DASK</option>
              <option value="bes">Bireysel Emeklilik (BES)</option>
              <option value="hayat">Bireysel Hayat</option>
              <option value="seyahat">Seyahat Sağlık</option>
              <option value="evcil_hayvan">Evcil Hayvan</option>
              <option value="diger">Diğer Ürünler</option>
              <option value="hasar_bildirimi">Online Hasar İhbarı</option>
              <option value="danisman_mesaji">Danışman Mesajı</option>
            </select>
          </div>
        </div>

        {/* Lead List Section */}
        {loading ? (
          <div className="p-12 text-center bg-surface-white rounded-3xl border border-border-subtle text-dark-muted space-y-2">
            <RefreshCw className="w-6 h-6 animate-spin mx-auto text-brand-primary" />
            <p className="text-sm">Talepler yükleniyor...</p>
          </div>
        ) : filteredLeads.length === 0 ? (
          <div className="p-12 text-center bg-surface-white rounded-3xl border border-border-subtle text-dark-muted space-y-2">
            <AlertCircle className="w-8 h-8 mx-auto text-dark-muted/50" />
            <h4 className="font-serif text-lg font-bold text-dark">Kayıt Bulunamadı</h4>
            <p className="text-xs max-w-sm mx-auto">
              Arama kriterlerinize uyan herhangi bir teklif talebi bulunmuyor.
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

              return (
                <div
                  key={lead.id}
                  className="bg-surface-white rounded-2xl md:rounded-3xl border border-border-subtle p-5 sm:p-6 shadow-warm-sm hover:shadow-warm-md transition-shadow space-y-4"
                >
                  {/* Top Bar: Name, Ref, Date, Status */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border-subtle/80">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-surface-soft border border-border-subtle flex items-center justify-center font-serif font-bold text-dark">
                        {lead.fullName ? lead.fullName.substring(0, 2).toUpperCase() : 'ÜS'}
                      </div>
                      <div className="text-left">
                        <div className="flex items-center gap-2">
                          <h4 className="font-serif text-base sm:text-lg font-bold text-dark">
                            {lead.fullName}
                          </h4>
                          <span className="text-[11px] font-mono font-semibold text-dark-muted bg-surface-soft px-2 py-0.5 rounded">
                            {lead.referenceNo}
                          </span>
                        </div>
                        <span className="text-xs text-dark-muted">
                          Kayıt: {formatDate(lead.createdAt)}
                        </span>
                      </div>
                    </div>

                    {/* Status Changer & Quick Actions */}
                    <div className="flex flex-wrap items-center gap-2.5">
                      <select
                        value={currentStatus}
                        onChange={(e) => handleUpdateStatus(lead.id, e.target.value)}
                        className={`text-xs font-bold py-1.5 px-3 rounded-xl border focus:outline-none cursor-pointer ${currentStatusConfig.color}`}
                      >
                        {statusOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>

                      {/* Direct Phone Call Button */}
                      <a
                        href={`tel:${lead.phone}`}
                        className="inline-flex items-center gap-1.5 p-2 rounded-xl bg-surface-soft hover:bg-brand-primary-light hover:text-brand-primary text-dark text-xs font-semibold border border-border-subtle transition-colors"
                        title="Müşteriyi Ara"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">{lead.phone}</span>
                      </a>

                      {/* WhatsApp Direct Link for Agent */}
                      <a
                        href={`https://web.whatsapp.com/send?phone=9${lead.phone.replace(/\D/g, '')}&text=${encodeURIComponent(`Merhaba Sayın ${lead.fullName}, Ütopya Sigorta'dan ${lead.referenceNo} numaralı teklif talebiniz için yazıyorum.`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 p-2 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 text-xs font-semibold transition-colors"
                        title="Müşteriye WhatsApp'tan Yaz"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">WhatsApp</span>
                      </a>

                      {/* Delete */}
                      <button
                        type="button"
                        onClick={() => handleDeleteLead(lead.id)}
                        className="p-2 rounded-xl hover:bg-red-50 text-dark-muted hover:text-red-600 transition-colors cursor-pointer"
                        title="Talebi Sil"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Middle Content: Product Tag, Details & Message */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs sm:text-sm">
                    {/* Left: Product & Details */}
                    <div className="md:col-span-4 space-y-2 text-left">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-semibold text-xs ${productInfo.color}`}
                        >
                          <ProductIcon className="w-3.5 h-3.5" />
                          <span>{productInfo.label}</span>
                        </span>
                        <span className="text-[11px] text-dark-muted">
                          Kaynak: {lead.source === 'advisor_widget' ? 'Danışman Widget' : 'Teklif Formu'}
                        </span>
                      </div>

                      {/* Form Details Preview */}
                      {lead.details && Object.keys(lead.details).length > 0 && (
                        <div className="bg-surface-soft/60 p-2.5 rounded-xl border border-border-subtle/80 space-y-1 text-xs">
                          {lead.details.plateNumber && (
                            <p>
                              <strong>Plaka:</strong> {lead.details.plateNumber}
                            </p>
                          )}
                          {lead.details.documentSerial && (
                            <p>
                              <strong>Belge Seri/TC:</strong> {lead.details.documentSerial}
                            </p>
                          )}
                          {lead.details.healthType && (
                            <p>
                              <strong>Poliçe:</strong> {lead.details.healthType}
                            </p>
                          )}
                          {lead.details.cityDistrict && (
                            <p>
                              <strong>Lokasyon:</strong> {lead.details.cityDistrict}
                            </p>
                          )}
                          {lead.details.buildingType && (
                            <p>
                              <strong>Konut Tipi:</strong> {lead.details.buildingType}
                            </p>
                          )}
                        </div>
                      )}

                      {lead.message && (
                        <p className="text-xs text-dark/80 bg-cream p-2.5 rounded-xl border border-border-subtle italic">
                          "{lead.message}"
                        </p>
                      )}

                      {/* KVKK & Ticari İleti Onay Durumu */}
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-semibold" title={lead.consentTimestamp ? `Onay Tarihi: ${formatDate(lead.consentTimestamp)}` : ''}>
                          <ShieldCheck className="w-3 h-3 text-emerald-600" />
                          <span>KVKK Onaylı (v{lead.kvkkVersion || '1.0'})</span>
                        </span>

                        {lead.marketingConsent ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-semibold">
                            <span>Ticari İleti: İzinli</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-stone-100 text-stone-600 border border-stone-200 text-[10px] font-medium">
                            <span>Ticari İleti: İzin Yok</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Right: Agent Working Note Field */}
                    <div className="md:col-span-8 flex flex-col justify-between gap-2">
                      <div className="flex flex-col gap-1 text-left">
                        <label className="text-[11px] font-bold uppercase tracking-wider text-dark-muted">
                          Acente Notu (İç Kullanım)
                        </label>
                        <textarea
                          rows={2}
                          value={notesState[lead.id] || ''}
                          onChange={(e) =>
                            setNotesState({ ...notesState, [lead.id]: e.target.value })
                          }
                          placeholder="Örn: Anadolu Sigorta 12.400 TL teklif iletildi, yarın aranacak..."
                          className="w-full text-xs text-dark p-2.5 rounded-xl bg-surface-soft border border-border-subtle focus:bg-white focus:outline-none focus:border-brand-primary resize-none"
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-dark-muted">
                          {lead.updatedAt ? `Son işlem: ${formatDate(lead.updatedAt)}` : ''}
                        </span>

                        <button
                          type="button"
                          onClick={() => handleSaveNote(lead.id)}
                          disabled={savingNoteId === lead.id}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-primary text-white text-xs font-semibold hover:bg-brand-primary-hover transition-all cursor-pointer"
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
    </div>
  );
}
