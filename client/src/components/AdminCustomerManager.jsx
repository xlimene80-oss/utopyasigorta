import React, { useState, useEffect, useCallback } from 'react';
import {
  Users,
  Plus,
  Trash2,
  Eye,
  Download,
  FileText,
  CheckCircle,
  AlertCircle,
  Calendar,
  Save,
  RefreshCw,
} from 'lucide-react';

const POLICY_BRANCHES = [
  'BES',
  '18 Yaş Altı Çocuk BES',
  'Hayat Sigortası',
  'Tamamlayıcı Sağlık',
  'Özel Sağlık',
  'Kasko',
  'Trafik',
  'Konut',
  'Ferdi Kaza',
];

const DOC_STATUS_OPTIONS = ['İnceleniyor', 'İşleme Alındı', 'Onaylandı', 'Tamamlandı'];

function formatDateTR(val) {
  if (!val) return '-';
  try {
    const d = new Date(val.length === 10 ? `${val}T00:00:00` : val);
    return Number.isNaN(d.getTime())
      ? val
      : d.toLocaleDateString('tr-TR', { day: '2-digit', month: 'short', year: 'numeric' });
  } catch {
    return val;
  }
}

export function AdminCustomersPoliciesTab({ token, onFeedback, onError }) {
  const [customers, setCustomers] = useState([]);
  const [policies, setPolicies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    userId: '',
    branch: POLICY_BRANCHES[0],
    policyNo: '',
    company: 'AgeSA',
    startDate: '',
    endDate: '',
    premiumAmount: '',
    notes: '',
  });

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const [cRes, pRes] = await Promise.all([
        fetch('/api/admin/customers', { headers }),
        fetch('/api/admin/policies', { headers }),
      ]);
      const [cData, pData] = await Promise.all([cRes.json(), pRes.json()]);
      if (cData.success) setCustomers(cData.customers || []);
      if (pData.success) setPolicies(pData.policies || []);
    } catch {
      onError?.('Müşteri ve poliçe listesi alınamadı.');
    } finally {
      setLoading(false);
    }
  }, [token, onError]);

  useEffect(() => {
    if (token) loadData();
  }, [token, loadData]);

  const handleCreatePolicy = async (e) => {
    e.preventDefault();
    if (!form.userId || !form.policyNo || !form.startDate || !form.endDate) {
      onError?.('Lütfen müşteri, poliçe no, başlangıç ve bitiş tarihini doldurun.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/admin/policies', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        onError?.(data.error || 'Poliçe eklenemedi.');
        return;
      }
      onFeedback?.('Poliçe / BES kaydı başarıyla müşteriye tanımlandı.');
      setForm({
        userId: form.userId,
        branch: POLICY_BRANCHES[0],
        policyNo: '',
        company: 'AgeSA',
        startDate: '',
        endDate: '',
        premiumAmount: '',
        notes: '',
      });
      loadData();
    } catch {
      onError?.('Sunucu hatası oluştu.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeletePolicy = async (id) => {
    if (!window.confirm('Bu poliçe kaydını silmek istediğinize emin misiniz?')) return;
    try {
      const res = await fetch(`/api/admin/policies/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        onFeedback?.('Poliçe kaydı silindi.');
        loadData();
      }
    } catch {
      onError?.('Silme işlemi başarısız.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Add Policy Form */}
      <form
        onSubmit={handleCreatePolicy}
        className="bg-white rounded-2xl border border-border-subtle p-5 sm:p-6 shadow-warm-xs space-y-4 text-left"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Plus className="w-5 h-5 text-[#00A8B5]" />
            <h2 className="text-base sm:text-lg font-extrabold text-[#0B1F41]">
              Müşteriye Yeni Poliçe / BES Tanımla
            </h2>
          </div>
          <button
            type="button"
            onClick={loadData}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-border-subtle text-xs font-semibold text-[#0B1F41] cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Yenile</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="space-y-1">
            <label className="text-xs font-bold text-[#0B1F41]">Kayıtlı Müşteri *</label>
            <select
              required
              value={form.userId}
              onChange={(e) => setForm({ ...form, userId: e.target.value })}
              className="w-full min-h-[44px] px-3 rounded-xl bg-[#F8FAFC] border border-border-subtle text-sm text-[#0B1F41]"
            >
              <option value="">Müşteri seçiniz...</option>
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.fullName} ({c.phone})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-[#0B1F41]">Branş *</label>
            <select
              value={form.branch}
              onChange={(e) => setForm({ ...form, branch: e.target.value })}
              className="w-full min-h-[44px] px-3 rounded-xl bg-[#F8FAFC] border border-border-subtle text-sm text-[#0B1F41]"
            >
              {POLICY_BRANCHES.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-[#0B1F41]">Poliçe / Sözleşme No *</label>
            <input
              type="text"
              required
              placeholder="Örn: 12345678"
              value={form.policyNo}
              onChange={(e) => setForm({ ...form, policyNo: e.target.value })}
              className="w-full min-h-[44px] px-3 rounded-xl bg-[#F8FAFC] border border-border-subtle text-sm text-[#0B1F41]"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-[#0B1F41]">Şirket</label>
            <input
              type="text"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              className="w-full min-h-[44px] px-3 rounded-xl bg-[#F8FAFC] border border-border-subtle text-sm text-[#0B1F41]"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-[#0B1F41]">Başlangıç Tarihi *</label>
            <input
              type="date"
              required
              value={form.startDate}
              onChange={(e) => setForm({ ...form, startDate: e.target.value })}
              className="w-full min-h-[44px] px-3 rounded-xl bg-[#F8FAFC] border border-border-subtle text-sm text-[#0B1F41]"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-[#0B1F41]">Bitiş / Yenileme Tarihi *</label>
            <input
              type="date"
              required
              value={form.endDate}
              onChange={(e) => setForm({ ...form, endDate: e.target.value })}
              className="w-full min-h-[44px] px-3 rounded-xl bg-[#F8FAFC] border border-border-subtle text-sm text-[#0B1F41]"
            />
          </div>

          <div className="space-y-1 sm:col-span-2">
            <label className="text-xs font-bold text-[#0B1F41]">Kısa Not (İsteğe bağlı)</label>
            <input
              type="text"
              placeholder="Örn: FonPro dengeli dağılım, aylık 3.500 TL"
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              className="w-full min-h-[44px] px-3 rounded-xl bg-[#F8FAFC] border border-border-subtle text-sm text-[#0B1F41]"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FF5A36] hover:bg-[#E54826] text-white text-xs sm:text-sm font-bold cursor-pointer disabled:opacity-50"
        >
          <Plus className="w-4 h-4" />
          <span>{submitting ? 'Kaydediliyor...' : 'Poliçeyi Tanımla'}</span>
        </button>
      </form>

      {/* Registered Customers List */}
      <div className="bg-white rounded-2xl border border-border-subtle p-5 sm:p-6 shadow-warm-xs space-y-3 text-left">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-[#0B1F41]" />
          <h3 className="text-base font-extrabold text-[#0B1F41]">
            Kayıtlı Müşteriler ({customers.length})
          </h3>
        </div>
        {customers.length === 0 ? (
          <p className="text-xs text-[#64748B] py-4">Henüz kayıtlı online müşteri bulunmuyor.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="border-b border-border-subtle text-[#64748B]">
                  <th className="py-2 pr-3 font-bold">Ad Soyad</th>
                  <th className="py-2 pr-3 font-bold">Telefon</th>
                  <th className="py-2 pr-3 font-bold">E-posta</th>
                  <th className="py-2 pr-3 font-bold">Poliçe</th>
                  <th className="py-2 font-bold">Belge</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((c) => (
                  <tr key={c.id} className="border-b border-[#F1F5F9]">
                    <td className="py-2.5 pr-3 font-bold text-[#0B1F41]">{c.fullName}</td>
                    <td className="py-2.5 pr-3">{c.phone}</td>
                    <td className="py-2.5 pr-3">{c.email}</td>
                    <td className="py-2.5 pr-3 font-bold text-[#008C97]">{c.policyCount}</td>
                    <td className="py-2.5 font-bold text-[#FF5A36]">{c.documentCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* All Policies List */}
      <div className="bg-white rounded-2xl border border-border-subtle p-5 sm:p-6 shadow-warm-xs space-y-3 text-left">
        <h3 className="text-base font-extrabold text-[#0B1F41]">
          Tanımlı Poliçeler &amp; BES Kayıtları ({policies.length})
        </h3>
        {policies.length === 0 ? (
          <p className="text-xs text-[#64748B] py-4">Henüz tanımlanmış poliçe bulunmuyor.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {policies.map((pol) => (
              <div
                key={pol.id}
                className="p-4 rounded-xl bg-[#F8FAFC] border border-border-subtle flex items-start justify-between gap-3"
              >
                <div className="space-y-1 text-xs min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-extrabold text-[#0B1F41]">{pol.branch}</span>
                    <span className="font-mono text-[#64748B]">#{pol.policyNo}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        pol.alertStatus === 'expired'
                          ? 'bg-red-100 text-red-700'
                          : pol.alertStatus === 'upcoming'
                          ? 'bg-[#FFF1EE] text-[#E54826]'
                          : 'bg-emerald-100 text-emerald-700'
                      }`}
                    >
                      {pol.daysRemaining < 0
                        ? `Süresi Doldu (${Math.abs(pol.daysRemaining)}g)`
                        : `${pol.daysRemaining} Gün Kaldı`}
                    </span>
                  </div>
                  <p className="font-semibold text-[#334155]">
                    {pol.customerName || 'Müşteri'} • {pol.customerPhone || ''}
                  </p>
                  <p className="text-[#64748B] inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {formatDateTR(pol.startDate)} → {formatDateTR(pol.endDate)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeletePolicy(pol.id)}
                  className="p-2 rounded-lg text-red-500 hover:bg-red-50 cursor-pointer shrink-0"
                  aria-label="Poliçeyi sil"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function AdminDocumentsTab({ token, onFeedback, onError }) {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [draftStatus, setDraftStatus] = useState({});
  const [draftNote, setDraftNote] = useState({});
  const [savingId, setSavingId] = useState(null);

  const loadDocs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/documents', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setDocuments(data.documents || []);
      }
    } catch {
      onError?.('Belgeler yüklenemedi.');
    } finally {
      setLoading(false);
    }
  }, [token, onError]);

  useEffect(() => {
    if (token) loadDocs();
  }, [token, loadDocs]);

  const handleSave = async (doc) => {
    setSavingId(doc.id);
    try {
      const res = await fetch(`/api/admin/documents/${doc.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status: draftStatus[doc.id] ?? doc.status,
          adminNote: draftNote[doc.id] ?? doc.adminNote,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        onFeedback?.('Belge durumu güncellendi.');
        loadDocs();
      } else {
        onError?.(data.error || 'Güncellenemedi.');
      }
    } catch {
      onError?.('Sunucu hatası.');
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-border-subtle p-5 sm:p-6 shadow-warm-xs space-y-4 text-left">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-[#00A8B5]" />
          <h2 className="text-base sm:text-lg font-extrabold text-[#0B1F41]">
            Gelen Müşteri Belgeleri ({documents.length})
          </h2>
        </div>
        <button
          type="button"
          onClick={loadDocs}
          className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-border-subtle text-xs font-semibold text-[#0B1F41] cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Yenile</span>
        </button>
      </div>

      {documents.length === 0 ? (
        <p className="text-xs sm:text-sm text-[#64748B] py-8 text-center">
          Müşterilerden gelen belge veya fotoğraf bulunmuyor.
        </p>
      ) : (
        <div className="space-y-4">
          {documents.map((doc) => {
            const fileUrl = `/api/documents/${doc.id}/file?token=${encodeURIComponent(token)}`;
            const isImage = (doc.mimeType || '').startsWith('image/');
            return (
              <div
                key={doc.id}
                className="p-4 rounded-2xl bg-[#F8FAFC] border border-border-subtle flex flex-col lg:flex-row gap-4 justify-between"
              >
                <div className="flex items-start gap-3 min-w-0">
                  {isImage ? (
                    <a
                      href={fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-16 h-16 rounded-xl overflow-hidden border border-border-subtle bg-white shrink-0"
                    >
                      <img src={fileUrl} alt={doc.originalName} className="w-full h-full object-cover" />
                    </a>
                  ) : (
                    <div className="w-16 h-16 rounded-xl bg-white border border-border-subtle flex items-center justify-center text-[#FF5A36] shrink-0">
                      <FileText className="w-7 h-7" />
                    </div>
                  )}

                  <div className="space-y-1 text-xs min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-[#0B1F41] text-white text-[10px] font-bold">
                        {doc.category}
                      </span>
                      <span className="font-bold text-[#008C97]">
                        {doc.customerName || 'Müşteri'} ({doc.customerPhone || ''})
                      </span>
                    </div>
                    <p className="font-bold text-[#0B1F41] break-all">{doc.originalName}</p>
                    <p className="text-[#64748B]">{formatDateTR(doc.createdAt)}</p>
                    {doc.description && <p className="text-[#475569]">{doc.description}</p>}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0">
                  <select
                    value={draftStatus[doc.id] ?? doc.status}
                    onChange={(e) => setDraftStatus({ ...draftStatus, [doc.id]: e.target.value })}
                    className="min-h-[42px] px-3 rounded-xl bg-white border border-[#CBD5E1] text-xs font-bold text-[#0B1F41]"
                  >
                    {DOC_STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    placeholder="Müşteriye not..."
                    value={draftNote[doc.id] ?? doc.adminNote ?? ''}
                    onChange={(e) => setDraftNote({ ...draftNote, [doc.id]: e.target.value })}
                    className="min-h-[42px] px-3 rounded-xl bg-white border border-[#CBD5E1] text-xs text-[#0B1F41]"
                  />
                  <button
                    type="button"
                    onClick={() => handleSave(doc)}
                    disabled={savingId === doc.id}
                    className="min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3.5 rounded-xl bg-[#0B1F41] hover:bg-[#102A54] text-white text-xs font-bold cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Kaydet</span>
                  </button>
                  <a
                    href={fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[42px] inline-flex items-center justify-center gap-1 px-3 rounded-xl bg-white border border-[#CBD5E1] text-xs font-bold text-[#0B1F41]"
                  >
                    <Eye className="w-4 h-4 text-[#00A8B5]" />
                  </a>
                  <a
                    href={`${fileUrl}&download=1`}
                    className="min-h-[42px] inline-flex items-center justify-center px-3 rounded-xl bg-[#E6F7F8] text-[#008C97]"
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
  );
}
