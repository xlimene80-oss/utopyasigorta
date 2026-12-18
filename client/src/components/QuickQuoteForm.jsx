import React, { useState, useEffect, useRef } from 'react';
import {
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Lock,
  AlertCircle,
  MessageCircle,
  Phone,
} from 'lucide-react';
import Card from './ui/Card';
import Input from './ui/Input';
import Button from './ui/Button';
import { AGESA_PRODUCTS } from '../data/agesaProducts';
import {
  useSiteSettings,
  normalizeWhatsAppDigits,
  normalizeTelHref,
} from '../context/SiteSettingsContext';

export default function QuickQuoteForm({ onOpenKvkk, selectedQuote, onTabChange }) {
  const { settings } = useSiteSettings();
  const nameInputRef = useRef(null);
  const [activeTab, setActiveTab] = useState('bes');
  const [selectedProductLabel, setSelectedProductLabel] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    birthYear: '',
    // BES
    monthlyContribution: '',
    fundPreference: 'FonPro Uzman Fon Yönetimi',
    // 18 Yaş Altı BES
    childAge: '',
    // Hayat
    lifeProductType: 'Vergi Avantajlı Hayat Sigortası',
    // Sağlık (TSS & ÖSS)
    healthPlanType: 'Tamamlayıcı Sağlık (TSS) - Bireysel',
    // Ferdi Kaza
    occupation: '',
    // Kurumsal
    companyName: '',
    employeeCount: '',
    corporatePlanType: 'İşveren Grup Emeklilik / OKS',
    // Ortak Not
    extraNote: '',
  });

  const [kvkkConsent, setKvkkConsent] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState('');
  const [referenceCode, setReferenceCode] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!selectedQuote || !selectedQuote.tab) return;
    const validTab = AGESA_PRODUCTS.some((t) => t.id === selectedQuote.tab)
      ? selectedQuote.tab
      : 'bes';
    setActiveTab(validTab);
    setSelectedProductLabel(selectedQuote.productLabel || '');
    if (selectedQuote.presetFields && typeof selectedQuote.presetFields === 'object') {
      setFormData((prev) => ({
        ...prev,
        ...selectedQuote.presetFields,
      }));
    }
    setSubmitted(false);
    setErrorMessage('');
    if (selectedQuote.nonce > 0) {
      setTimeout(() => {
        if (nameInputRef.current) {
          nameInputRef.current.focus({ preventScroll: true });
        }
      }, 350);
    }
  }, [selectedQuote]);

  const handleTabSelect = (prod) => {
    setActiveTab(prod.id);
    setSelectedProductLabel('');
    setSubmitted(false);
    if (onTabChange) {
      onTabChange(prod.id);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errorMessage) setErrorMessage('');
  };

  const buildBranchSummaryLines = (branchId) => {
    const lines = [];
    if (branchId === 'bes') {
      if (formData.birthYear) lines.push(`• Doğum Yılı: ${formData.birthYear}`);
      if (formData.monthlyContribution)
        lines.push(`• Aylık Hedef Katkı Payı: ${formData.monthlyContribution}`);
      if (formData.fundPreference) lines.push(`• Fon Tercihi: ${formData.fundPreference}`);
    } else if (branchId === 'cocuk_bes') {
      if (formData.childAge) lines.push(`• Çocuğun Yaşı / Doğum Yılı: ${formData.childAge}`);
      if (formData.monthlyContribution)
        lines.push(`• Aylık Hedef Katkı Payı: ${formData.monthlyContribution}`);
    } else if (branchId === 'hayat') {
      if (formData.birthYear) lines.push(`• Doğum Yılı: ${formData.birthYear}`);
      if (formData.lifeProductType) lines.push(`• Plan Tercihi: ${formData.lifeProductType}`);
    } else if (branchId === 'saglik') {
      if (formData.birthYear) lines.push(`• Doğum Yılı: ${formData.birthYear}`);
      if (formData.healthPlanType) lines.push(`• Sağlık Kapsamı: ${formData.healthPlanType}`);
    } else if (branchId === 'ferdi_kaza') {
      if (formData.birthYear) lines.push(`• Doğum Yılı: ${formData.birthYear}`);
      if (formData.occupation) lines.push(`• Meslek: ${formData.occupation}`);
    } else if (branchId === 'kurumsal') {
      if (formData.companyName) lines.push(`• Kurum / Firma: ${formData.companyName}`);
      if (formData.employeeCount) lines.push(`• Çalışan Sayısı: ${formData.employeeCount}`);
      if (formData.corporatePlanType)
        lines.push(`• Kurumsal Çözüm: ${formData.corporatePlanType}`);
    }
    if (formData.extraNote.trim()) {
      lines.push(`• Not: ${formData.extraNote.trim()}`);
    }
    return lines;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = formData.fullName.trim();
    const digitsOnly = formData.phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setErrorMessage('Lütfen adınızı ve soyadınızı eksiksiz giriniz.');
      return;
    }

    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      setErrorMessage('Lütfen geçerli bir telefon numarası giriniz (ör: 05XX XXX XX XX).');
      return;
    }

    if (!kvkkConsent) {
      setErrorMessage(
        'Teklif talebinizi iletebilmek için KVKK Aydınlatma Metni onay kutusunu işaretlemeniz zorunludur.'
      );
      return;
    }

    setLoading(true);
    setErrorMessage('');

    const consentTimestamp = new Date().toISOString();
    const activeProd = AGESA_PRODUCTS.find((t) => t.id === activeTab) || AGESA_PRODUCTS[0];
    const productTitle = selectedProductLabel || activeProd.title;
    const detailLines = buildBranchSummaryLines(activeTab);

    const whatsappDigits = normalizeWhatsAppDigits(settings.whatsapp || '905415078890');
    const formattedMsg = [
      'Merhaba Volkan Bey,',
      'web siteniz üzerinden hızlı teklif / danışmanlık talebi iletiyorum:',
      '',
      `• Branş: ${productTitle}`,
      `• Ad Soyad: ${trimmedName}`,
      `• Telefon: ${formData.phone.trim()}`,
      ...detailLines,
    ].join('\n');

    const waUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(formattedMsg)}`;
    setLastWhatsappUrl(waUrl);

    // Open WhatsApp directly within the user gesture so browser popup blockers allow it
    try {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    } catch {}

    // Also persist lead to local/backend CRM database asynchronously
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productType: activeTab,
          source: 'hero_whatsapp_form',
          fullName: trimmedName,
          phone: formData.phone.trim(),
          message: `${productTitle}${formData.extraNote ? ` — ${formData.extraNote}` : ''}`,
          details: {
            ...formData,
            selectedProduct: productTitle,
          },
          kvkkConsent: true,
          marketingConsent: Boolean(marketingConsent),
          consentTimestamp,
          kvkkVersion: settings.kvkkVersion || '2.0',
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setReferenceCode(data.referenceNo || '');
      }
    } catch {
      // WhatsApp redirection already succeeded even if offline/static
    } finally {
      setLoading(false);
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setKvkkConsent(false);
    setMarketingConsent(false);
    setErrorMessage('');
    setSelectedProductLabel('');
    setLastWhatsappUrl('');
    setFormData({
      fullName: '',
      phone: '',
      birthYear: '',
      monthlyContribution: '',
      fundPreference: 'FonPro Uzman Fon Yönetimi',
      childAge: '',
      lifeProductType: 'Vergi Avantajlı Hayat Sigortası',
      healthPlanType: 'Tamamlayıcı Sağlık (TSS) - Bireysel',
      occupation: '',
      companyName: '',
      employeeCount: '',
      corporatePlanType: 'İşveren Grup Emeklilik / OKS',
      extraNote: '',
    });
  };

  const agencyPhone = (settings.phone || '0541 507 88 90').trim();
  const agencyTelHref = normalizeTelHref(agencyPhone);

  return (
    <Card
      id="teklif-al"
      variant="white"
      padding="none"
      className="scroll-mt-24 shadow-warm-lg border border-border-subtle rounded-2xl overflow-hidden relative bg-[#FFFFFF]"
    >
      {/* Form Top Header */}
      <div className="bg-gradient-to-r from-[#0B1F41] to-[#102A54] text-white px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-3">
        <div className="text-left">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#00A8B5] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            AgeSA Yetkili Acentesi • Hızlı Teklif
          </span>
          <h2 className="text-lg sm:text-xl font-extrabold text-white mt-0.5">
            Hızlı Teklif &amp; Uzman Fon Danışmanlığı Alın
          </h2>
        </div>
        <div
          className="hidden sm:flex items-center gap-1.5 text-[11px] text-white/90 bg-white/10 px-3 py-1.5 rounded-full border border-white/15 shrink-0"
          title="Kişisel verileriniz 6698 sayılı KVKK standartlarında korunur"
        >
          <Lock className="w-3 h-3 text-[#00A8B5]" />
          <span>KVKK Güvencesi</span>
        </div>
      </div>

      {/* 6 AgeSA Product Tabs (2 cols on 6" phones, 3 cols on tablets & desktop) */}
      <div className="p-2.5 sm:p-3 bg-[#F8FAFC] border-b border-border-subtle">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
          {AGESA_PRODUCTS.map((prod) => {
            const Icon = prod.icon;
            const isActive = activeTab === prod.id;
            return (
              <button
                key={prod.id}
                type="button"
                onClick={() => handleTabSelect(prod)}
                className={`
                  flex items-center justify-start gap-2 min-h-[44px] py-2 px-2.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer min-w-0 text-left
                  ${
                    isActive
                      ? 'bg-[#0B1F41] text-white shadow-warm-xs border border-[#0B1F41]'
                      : 'bg-[#FFFFFF] text-[#0B1F41] hover:border-[#00A8B5] border border-border-subtle'
                  }
                `}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-[#00A8B5]' : 'text-[#00A8B5]'
                  }`}
                />
                <span className="truncate">{prod.shortName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Form Body */}
      <div className="p-5 sm:p-6">
        {submitted ? (
          <div className="py-5 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#E6F7F8] text-[#00A8B5] mx-auto flex items-center justify-center border border-[#00A8B5]/30">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-1.5">
              {referenceCode && (
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#0B1F41] bg-[#E6F7F8] px-3 py-1 rounded-full">
                  Talep No: {referenceCode}
                </span>
              )}
              <h4 className="text-xl font-extrabold text-[#0B1F41]">
                Talebiniz WhatsApp&apos;a Aktarıldı!
              </h4>
              <p className="text-sm text-[#475569] max-w-md mx-auto leading-relaxed">
                Sayın <strong className="text-[#0B1F41]">{formData.fullName}</strong>, teklif
                mesajınız doğrudan Finansal Danışman <strong>Volkan Özkanlı</strong>&apos;nın
                WhatsApp hattına hazırlandı. Pencere otomatik açılmadıysa aşağıdaki butona
                tıklayabilirsiniz.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-1">
              {lastWhatsappUrl && (
                <a
                  href={lastWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-[#FF5A36] hover:bg-[#E54826] text-white text-xs sm:text-sm font-bold shadow-warm-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Mesajını Gönder</span>
                </a>
              )}
              {agencyTelHref && (
                <a
                  href={`tel:${agencyTelHref}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-xl bg-[#F8FAFC] hover:bg-[#E6F7F8] border border-border-subtle text-xs sm:text-sm font-bold text-[#0B1F41] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#00A8B5]" />
                  <span>{agencyPhone}</span>
                </a>
              )}
            </div>

            <div className="pt-2">
              <Button variant="subtle" size="sm" icon={RotateCcw} onClick={handleReset}>
                Yeni Teklif Formu Oluştur
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {selectedProductLabel && (
              <div className="px-3.5 py-2 rounded-xl bg-[#E6F7F8] border border-[#00A8B5]/30 text-xs text-[#0B1F41] font-semibold flex items-center justify-between gap-2">
                <span>Seçili Hizmet: {selectedProductLabel}</span>
                <button
                  type="button"
                  onClick={() => setSelectedProductLabel('')}
                  className="text-[11px] text-[#008C97] underline cursor-pointer"
                >
                  Değiştir
                </button>
              </div>
            )}

            {/* Dynamic Branch Info Strip */}
            {(activeTab === 'bes' || activeTab === 'cocuk_bes') && (
              <div className="px-3.5 py-2.5 rounded-xl bg-[#E6F7F8]/70 border border-[#00A8B5]/25 text-xs text-[#0B1F41] text-left leading-snug">
                <strong className="text-[#008C97]">%20 Devlet Katkısı + FonPro:</strong>{' '}
                {activeTab === 'cocuk_bes'
                  ? '18 yaş altı çocuklarınız için ayrı %20 devlet katkısı ve uzun vadeli eğitim/gelecek fon sepeti oluşturulur.'
                  : 'Uzman Fon Yöneticisi Volkan Özkanlı rehberliğinde birikimleriniz aktif fon dağılımıyla yönetilir.'}
              </div>
            )}

            {/* Common Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                ref={nameInputRef}
                label="Adınız Soyadınız"
                placeholder="Örn: Ahmet Yılmaz"
                value={formData.fullName}
                onChange={(e) => handleInputChange('fullName', e.target.value)}
                required
              />
              <Input
                label="Cep Telefonunuz"
                type="tel"
                placeholder="05XX XXX XX XX"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                required
              />
            </div>

            {/* Branch-Specific Fields */}
            {activeTab === 'bes' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  label="Aylık Hedef Katkı Payı (TL)"
                  placeholder="Örn: 3.500 TL"
                  value={formData.monthlyContribution}
                  onChange={(e) => handleInputChange('monthlyContribution', e.target.value)}
                />
                <div className="flex flex-col gap-1.5 text-left">
                  <label className="text-xs font-semibold tracking-wide text-[#0B1F41]">
                    Fon &amp; Danışmanlık Tercihi
                  </label>
                  <select
                    value={formData.fundPreference}
                    onChange={(e) => handleInputChange('fundPreference', e.target.value)}
                    className="w-full min-w-0 max-w-full min-h-[44px] rounded-xl bg-[#FFFFFF] border border-border-subtle text-[15px] sm:text-sm text-[#0B1F41] py-2.5 px-3.5 focus:outline-none focus:border-[#00A8B5] focus:ring-2 focus:ring-[#00A8B5]/15"
                  >
                    <option value="FonPro Uzman Fon Yönetimi">FonPro / Uzman Fon Yönetimi</option>
                    <option value="Altın & Kıymetli Maden Fonları">Altın &amp; Kıymetli Maden Fonları</option>
                    <option value="Dengeli / Döviz Endeksli Sepet">Dengeli &amp; Döviz Endeksli Sepet</option>
                    <option value="Büyüme & Hisse Senedi Fonları">Büyüme &amp; Hisse Senedi Fonları</option>
                    <option value="Mevcut BES Fon Danışmanlığı / Aktarım">Mevcut BES Aktarım &amp; Fon Analizi</option>
                  </select>
                </div>
              </div>
            )}

            {activeTab === 'cocuk_bes' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  label="Çocuğunuzun Yaşı veya Doğum Yılı"
                  placeholder="Örn: 4 Yaş veya 2022"
                  value={formData.childAge}
                  onChange={(e) => handleInputChange('childAge', e.target.value)}
                />
                <Input
                  label="Aylık Hedef Birikim Tutarı (TL)"
                  placeholder="Örn: 2.500 TL"
                  value={formData.monthlyContribution}
                  onChange={(e) => handleInputChange('monthlyContribution', e.target.value)}
                />
              </div>
            )}

            {activeTab === 'hayat' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  label="Doğum Yılınız"
                  type="number"
                  min="1940"
                  max="2008"
                  placeholder="Örn: 1986"
                  value={formData.birthYear}
                  onChange={(e) => handleInputChange('birthYear', e.target.value)}
                />
                <div className="flex flex-col gap-1.5 text-left">
                  <label className="text-xs font-semibold tracking-wide text-[#0B1F41]">
                    Hayat Sigortası Çözümü
                  </label>
                  <select
                    value={formData.lifeProductType}
                    onChange={(e) => handleInputChange('lifeProductType', e.target.value)}
                    className="w-full min-w-0 max-w-full min-h-[44px] rounded-xl bg-[#FFFFFF] border border-border-subtle text-[15px] sm:text-sm text-[#0B1F41] py-2.5 px-3.5 focus:outline-none focus:border-[#00A8B5] focus:ring-2 focus:ring-[#00A8B5]/15"
                  >
                    <option value="Vergi Avantajlı Hayat Sigortası">Vergi Avantajlı Hayat Sigortası</option>
                    <option value="Hayata Yatırım (Birikimli Hayat)">Hayata Yatırım (Döviz/TL Birikimli)</option>
                    <option value="Hayat Güvencem">Hayat Güvencem (Aile Koruma)</option>
                    <option value="Kredim Güvende">Kredim Güvende Hayat Sigortası</option>
                  </select>
                </div>
              </div>
            )}

            {activeTab === 'saglik' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  label="Doğum Yılınız"
                  type="number"
                  min="1940"
                  max="2026"
                  placeholder="Örn: 1990"
                  value={formData.birthYear}
                  onChange={(e) => handleInputChange('birthYear', e.target.value)}
                />
                <div className="flex flex-col gap-1.5 text-left">
                  <label className="text-xs font-semibold tracking-wide text-[#0B1F41]">
                    Sağlık Poliçesi Tercihi
                  </label>
                  <select
                    value={formData.healthPlanType}
                    onChange={(e) => handleInputChange('healthPlanType', e.target.value)}
                    className="w-full min-w-0 max-w-full min-h-[44px] rounded-xl bg-[#FFFFFF] border border-border-subtle text-[15px] sm:text-sm text-[#0B1F41] py-2.5 px-3.5 focus:outline-none focus:border-[#00A8B5] focus:ring-2 focus:ring-[#00A8B5]/15"
                  >
                    <option value="Tamamlayıcı Sağlık (TSS) - Bireysel">Tamamlayıcı Sağlık (TSS) — Bireysel</option>
                    <option value="Tamamlayıcı Sağlık (TSS) - Aile Paketi">Tamamlayıcı Sağlık (TSS) — Aile Paketi</option>
                    <option value="Özel Sağlık Sigortası (ÖSS)">Özel Sağlık Sigortası (ÖSS)</option>
                  </select>
                </div>
              </div>
            )}

            {activeTab === 'ferdi_kaza' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  label="Doğum Yılınız"
                  type="number"
                  min="1940"
                  max="2008"
                  placeholder="Örn: 1985"
                  value={formData.birthYear}
                  onChange={(e) => handleInputChange('birthYear', e.target.value)}
                />
                <Input
                  label="Mesleğiniz (Opsiyonel)"
                  placeholder="Örn: Mühendis, Esnaf, Öğretmen..."
                  value={formData.occupation}
                  onChange={(e) => handleInputChange('occupation', e.target.value)}
                />
              </div>
            )}

            {activeTab === 'kurumsal' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Input
                  label="Firma / Kurum Adı"
                  placeholder="Firma Ünvanı"
                  value={formData.companyName}
                  onChange={(e) => handleInputChange('companyName', e.target.value)}
                />
                <Input
                  label="Çalışan Sayısı"
                  placeholder="Örn: 25 Kişi"
                  value={formData.employeeCount}
                  onChange={(e) => handleInputChange('employeeCount', e.target.value)}
                />
                <div className="flex flex-col gap-1.5 text-left">
                  <label className="text-xs font-semibold tracking-wide text-[#0B1F41]">
                    Kurumsal Ürün
                  </label>
                  <select
                    value={formData.corporatePlanType}
                    onChange={(e) => handleInputChange('corporatePlanType', e.target.value)}
                    className="w-full min-w-0 max-w-full min-h-[44px] rounded-xl bg-[#FFFFFF] border border-border-subtle text-[15px] sm:text-sm text-[#0B1F41] py-2.5 px-3.5 focus:outline-none focus:border-[#00A8B5] focus:ring-2 focus:ring-[#00A8B5]/15"
                  >
                    <option value="İşveren Grup Emeklilik / OKS">İşveren Grup Emeklilik / OKS</option>
                    <option value="Grup Hayat Sigortası">Grup Hayat Sigortası</option>
                    <option value="Grup Sağlık & Ferdi Kaza">Grup Sağlık &amp; Ferdi Kaza</option>
                  </select>
                </div>
              </div>
            )}

            <Input
              label="Eklemek İstediğiniz Not (Opsiyonel)"
              placeholder="Sorunuz veya özel beklentinizi kısaca yazabilirsiniz..."
              value={formData.extraNote}
              onChange={(e) => handleInputChange('extraNote', e.target.value)}
            />

            {/* Mandatory KVKK Consent */}
            <div className="pt-2.5 pb-1 space-y-2 text-left border-t border-border-subtle">
              <label className="flex items-start gap-2.5 text-xs text-[#0B1F41] cursor-pointer select-none">
                <input
                  type="checkbox"
                  required
                  checked={kvkkConsent}
                  onChange={(e) => {
                    setKvkkConsent(e.target.checked);
                    if (errorMessage) setErrorMessage('');
                  }}
                  className="mt-0.5 w-4 h-4 rounded border-border-subtle text-[#0B1F41] focus:ring-[#00A8B5] shrink-0 accent-[#0B1F41]"
                />
                <span className="leading-snug">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      if (onOpenKvkk) onOpenKvkk();
                    }}
                    className="font-bold text-[#008C97] underline hover:text-[#0B1F41] cursor-pointer"
                  >
                    KVKK Aydınlatma Metni
                  </button>
                  &apos;ni okudum, kişisel verilerimin{' '}
                  <strong>
                    {settings.agencyTitle || 'Volkan Özkanlı Sigorta Aracılık Hizmetleri'}
                  </strong>{' '}
                  tarafından teklif ve danışmanlık süreçleri kapsamında işlenmesini onaylıyorum.{' '}
                  <span className="text-[#FF5A36] font-bold">*</span>
                </span>
              </label>

              <label className="flex items-start gap-2.5 text-xs text-[#475569] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={marketingConsent}
                  onChange={(e) => setMarketingConsent(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-border-subtle text-[#0B1F41] focus:ring-[#00A8B5] shrink-0 accent-[#0B1F41]"
                />
                <span className="leading-snug">
                  Fon bültenleri ve bilgilendirmeler için ileti almak istiyorum. (İsteğe bağlı)
                </span>
              </label>
            </div>

            {errorMessage && (
              <div className="p-2.5 rounded-xl bg-[#FFF1EE] border border-[#FF5A36]/40 text-xs text-[#0B1F41] font-semibold flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-[#FF5A36] shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="pt-1">
              <Button
                type="submit"
                variant="accent"
                size="lg"
                fullWidth
                disabled={loading || !kvkkConsent}
                icon={MessageCircle}
                iconPosition="left"
                className="font-bold tracking-wide min-h-[48px] shadow-warm-sm"
              >
                {loading
                  ? 'WhatsApp Teklif Mesajı Hazırlanıyor...'
                  : 'WhatsApp ile Hızlı Teklif Al (0541 507 88 90)'}
              </Button>
            </div>

            <p className="text-[11px] text-center text-[#475569] leading-snug">
              Ücretsiz birebir danışmanlık • AgeSA Hayat ve Emeklilik Yetkili Acentesi • TOBB Levha No:{' '}
              <strong className="text-[#0B1F41]">{settings.seddkLevhaNo || 'G231116-BKID'}</strong>
            </p>
          </form>
        )}
      </div>
    </Card>
  );
}
