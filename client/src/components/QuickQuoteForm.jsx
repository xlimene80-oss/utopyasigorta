import React, { useState, useEffect } from 'react';
import {
  Car,
  Shield,
  HeartPulse,
  Home,
  UserCheck,
  Plane,
  PawPrint,
  Signpost,
  Heart,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Lock,
  AlertCircle,
} from 'lucide-react';
import Card from './ui/Card';
import Input from './ui/Input';
import Button from './ui/Button';

const PRIMARY_TABS = [
  { id: 'kasko', label: 'Kasko', icon: Car },
  { id: 'trafik', label: 'Trafik', icon: Shield },
  { id: 'saglik', label: 'Sağlık', icon: HeartPulse },
  { id: 'konut', label: 'Konut & DASK', icon: Home },
];

const EXTRA_TABS = [
  { id: 'bes', label: 'BES', icon: UserCheck },
  { id: 'hayat', label: 'Hayat', icon: Heart },
  { id: 'seyahat', label: 'Seyahat', icon: Plane },
  { id: 'evcil_hayvan', label: 'Evcil Hayvan', icon: PawPrint },
  { id: 'diger', label: 'Diğer', icon: Signpost },
];

const ALL_TABS = [...PRIMARY_TABS, ...EXTRA_TABS];

export default function QuickQuoteForm({ onOpenKvkk, selectedQuote }) {
  const [activeTab, setActiveTab] = useState('kasko');
  const [selectedProductLabel, setSelectedProductLabel] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    // Kasko & Trafik
    plateNumber: '',
    documentSerial: '',
    idNumber: '',
    // Sağlık
    birthYear: '',
    healthType: 'tamamlayici',
    // Konut
    cityDistrict: '',
    buildingType: 'ev-sahibi',
    // BES / Hayat
    monthlyBudget: '',
    lifePlanType: 'birikimli',
    // Seyahat
    travelRegion: 'schengen',
    travelDuration: '',
    // Evcil Hayvan
    petType: 'kedi',
    petAge: '',
    // Diğer / Not
    extraNote: '',
  });

  const [kvkkConsent, setKvkkConsent] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [referenceCode, setReferenceCode] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Sync when user clicks a product card or mega menu item
  useEffect(() => {
    if (!selectedQuote || !selectedQuote.tab) return;
    const validTab = ALL_TABS.some((t) => t.id === selectedQuote.tab)
      ? selectedQuote.tab
      : 'kasko';
    setActiveTab(validTab);
    setSelectedProductLabel(selectedQuote.productLabel || '');
    setSubmitted(false);
    setErrorMessage('');
  }, [selectedQuote]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errorMessage) setErrorMessage('');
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
      setErrorMessage('Lütfen geçerli bir telefon numarası giriniz (ör: 0532 123 45 67).');
      return;
    }

    if (!kvkkConsent) {
      setErrorMessage(
        'Teklif alabilmek için Aydınlatma Metni onay kutusunu işaretlemeniz gerekmektedir.'
      );
      return;
    }

    setLoading(true);
    setErrorMessage('');

    const consentTimestamp = new Date().toISOString();
    const activeTabObj = ALL_TABS.find((t) => t.id === activeTab);
    const productTitle = selectedProductLabel || activeTabObj?.label || activeTab.toUpperCase();

    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productType: activeTab,
          source: 'hero_form',
          fullName: trimmedName,
          phone: formData.phone.trim(),
          message: formData.extraNote
            ? `${productTitle} teklif talebi — ${formData.extraNote}`
            : `${productTitle} teklif talebi`,
          details: {
            ...formData,
            selectedProduct: productTitle,
          },
          kvkkConsent: true,
          marketingConsent: Boolean(marketingConsent),
          consentTimestamp,
          kvkkVersion: '1.0',
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setReferenceCode(data.referenceNo || '');
        setSubmitted(true);
      } else {
        setErrorMessage(
          data.error ||
            'Talebiniz gönderilirken bir hata oluştu. Lütfen bilgilerinizi kontrol edip tekrar deneyiniz.'
        );
      }
    } catch {
      setErrorMessage(
        'Sunucuya şu an ulaşılamıyor. Lütfen birkaç saniye sonra tekrar deneyin veya WhatsApp hattımızdan bize ulaşın.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setKvkkConsent(false);
    setMarketingConsent(false);
    setErrorMessage('');
    setSelectedProductLabel('');
    setFormData({
      fullName: '',
      phone: '',
      plateNumber: '',
      documentSerial: '',
      idNumber: '',
      birthYear: '',
      healthType: 'tamamlayici',
      cityDistrict: '',
      buildingType: 'ev-sahibi',
      monthlyBudget: '',
      lifePlanType: 'birikimli',
      travelRegion: 'schengen',
      travelDuration: '',
      petType: 'kedi',
      petAge: '',
      extraNote: '',
    });
  };

  return (
    <Card
      id="teklif-al"
      variant="white"
      padding="none"
      className="scroll-mt-24 shadow-warm-lg border border-border-subtle rounded-3xl overflow-hidden relative"
    >
      {/* Form Top Header */}
      <div className="bg-surface-soft px-5 py-4 sm:px-6 sm:py-5 border-b border-border-subtle flex items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-brand-primary uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-brand-primary" />
            Hızlı Teklif Al
          </span>
          <h3 className="font-serif text-lg sm:text-xl font-bold text-dark mt-0.5">
            1 Dakikada Allianz Teklifinizi Alın
          </h3>
        </div>
        <div
          className="hidden sm:flex items-center gap-1.5 text-[11px] text-dark-muted bg-surface-white px-2.5 py-1 rounded-full border border-border-subtle shadow-warm-xs shrink-0"
          title="Kişisel verileriniz KVKK standartlarında korunur"
        >
          <Lock className="w-3 h-3 text-brand-primary" />
          <span>KVKK Güvencesi</span>
        </div>
      </div>

      {/* Primary 4 Tabs */}
      <div className="p-2 bg-[#F6F1E6] border-b border-border-subtle/80 space-y-1.5">
        <div className="grid grid-cols-4 gap-1 sm:gap-1.5">
          {PRIMARY_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setSelectedProductLabel('');
                  setSubmitted(false);
                }}
                className={`
                  flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 py-2 px-1 sm:px-2 rounded-xl text-[11px] sm:text-xs font-semibold transition-all duration-200 cursor-pointer min-w-0
                  ${
                    isActive
                      ? 'bg-surface-white text-brand-primary shadow-warm-sm border border-brand-primary/25'
                      : 'text-dark-muted hover:text-dark hover:bg-surface-white/60 border border-transparent'
                  }
                `}
              >
                <Icon
                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${
                    isActive ? 'text-brand-primary' : 'text-dark-muted'
                  }`}
                />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Secondary Allianz Categories Pill Row */}
        <div className="flex flex-wrap items-center gap-1 pt-0.5">
          {EXTRA_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setSelectedProductLabel('');
                  setSubmitted(false);
                }}
                className={`
                  inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all cursor-pointer
                  ${
                    isActive
                      ? 'bg-brand-primary text-white shadow-warm-xs'
                      : 'bg-surface-white/80 text-dark-muted hover:text-brand-primary hover:bg-surface-white border border-border-subtle/70'
                  }
                `}
              >
                <Icon className="w-3 h-3 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Form Content / Success State */}
      <div className="p-5 sm:p-6">
        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-brand-primary-light text-brand-primary mx-auto flex items-center justify-center border border-brand-primary/20">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              {referenceCode && (
                <span className="text-xs font-bold uppercase tracking-wider text-brand-primary bg-brand-primary-light px-3 py-1 rounded-full">
                  Referans No: {referenceCode}
                </span>
              )}
              <h4 className="font-serif text-xl font-bold text-dark mt-2.5">
                Talebiniz Temsilcimize Ulaştı!
              </h4>
              <p className="text-sm text-dark-muted max-w-sm mx-auto mt-1.5 leading-relaxed">
                Sayın <strong className="text-dark">{formData.fullName}</strong>, acentemiz Allianz güvencesiyle en uygun teklifi hazırlayıp en kısa sürede sizi arayacaktır.
              </p>
            </div>

            <div className="pt-2">
              <Button variant="subtle" size="sm" icon={RotateCcw} onClick={handleReset}>
                Yeni Bir Teklif Talebi Oluştur
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            {selectedProductLabel && (
              <div className="px-3 py-2 rounded-xl bg-brand-primary-light/80 border border-brand-primary/20 text-xs text-brand-primary font-semibold flex items-center justify-between gap-2">
                <span>Seçili Ürün: {selectedProductLabel}</span>
                <button
                  type="button"
                  onClick={() => setSelectedProductLabel('')}
                  className="text-[11px] underline cursor-pointer"
                >
                  Temizle
                </button>
              </div>
            )}

            {/* Common Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                label="Adınız Soyadınız"
                placeholder="Örn: Ahmet Yılmaz"
                value={formData.fullName}
                onChange={(e) => handleInputChange('fullName', e.target.value)}
                required
              />
              <Input
                label="Telefon Numaranız"
                type="tel"
                placeholder="05XX XXX XX XX"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                required
              />
            </div>

            {/* Tab-Specific Fields */}
            {activeTab === 'kasko' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  label="Araç Plakası"
                  placeholder="27 ABC 123"
                  value={formData.plateNumber}
                  onChange={(e) => handleInputChange('plateNumber', e.target.value)}
                />
                <Input
                  label="Ruhsat Seri No / TC (Opsiyonel)"
                  placeholder="AA 123456 veya TC"
                  value={formData.documentSerial}
                  onChange={(e) => handleInputChange('documentSerial', e.target.value)}
                />
              </div>
            )}

            {activeTab === 'trafik' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  label="Araç Plakası"
                  placeholder="27 XYZ 789"
                  value={formData.plateNumber}
                  onChange={(e) => handleInputChange('plateNumber', e.target.value)}
                />
                <Input
                  label="T.C. / Vergi No (Opsiyonel)"
                  placeholder="11 haneli T.C. no"
                  value={formData.idNumber}
                  onChange={(e) => handleInputChange('idNumber', e.target.value)}
                />
              </div>
            )}

            {activeTab === 'saglik' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  label="Doğum Yılınız"
                  type="number"
                  min="1930"
                  max="2026"
                  placeholder="Örn: 1988"
                  value={formData.birthYear}
                  onChange={(e) => handleInputChange('birthYear', e.target.value)}
                />
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold tracking-wide text-dark/80">
                    Poliçe Türü
                  </label>
                  <select
                    value={formData.healthType}
                    onChange={(e) => handleInputChange('healthType', e.target.value)}
                    className="w-full rounded-xl bg-surface-white border border-border-subtle text-sm text-dark py-2.5 px-3.5 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
                  >
                    <option value="tamamlayici">Tamamlayıcı Sağlık (TSS)</option>
                    <option value="moduler-ozel">Modüler / Özel Sağlık (ÖSS)</option>
                    <option value="yabanci">Yabancı Sağlık Sigortası</option>
                    <option value="kritik-dijital">Kritik Hastalık / Dijital Doktorum</option>
                  </select>
                </div>
              </div>
            )}

            {activeTab === 'konut' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  label="İl / İlçe"
                  placeholder="Örn: Gaziantep / Şehitkamil"
                  value={formData.cityDistrict}
                  onChange={(e) => handleInputChange('cityDistrict', e.target.value)}
                />
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold tracking-wide text-dark/80">
                    Mülk / Poliçe Türü
                  </label>
                  <select
                    value={formData.buildingType}
                    onChange={(e) => handleInputChange('buildingType', e.target.value)}
                    className="w-full rounded-xl bg-surface-white border border-border-subtle text-sm text-dark py-2.5 px-3.5 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
                  >
                    <option value="ev-sahibi">Ev Sahibiyim (Yuvam Konut + DASK)</option>
                    <option value="kiraci">Kiracıyım (Kiracı Eşya Güvencesi)</option>
                    <option value="sadece-dask">Sadece Zorunlu Deprem (DASK)</option>
                    <option value="isyeri">İş Yerim / KOBİ / Site Sigortası</option>
                  </select>
                </div>
              </div>
            )}

            {activeTab === 'bes' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  label="Doğum Yılınız (veya Çocuğun)"
                  type="number"
                  placeholder="Örn: 1990"
                  value={formData.birthYear}
                  onChange={(e) => handleInputChange('birthYear', e.target.value)}
                />
                <Input
                  label="Aylık Hedef Katkı Payı (TL)"
                  placeholder="Örn: 2.500 TL"
                  value={formData.monthlyBudget}
                  onChange={(e) => handleInputChange('monthlyBudget', e.target.value)}
                />
              </div>
            )}

            {activeTab === 'hayat' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  label="Doğum Yılınız"
                  type="number"
                  placeholder="Örn: 1986"
                  value={formData.birthYear}
                  onChange={(e) => handleInputChange('birthYear', e.target.value)}
                />
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold tracking-wide text-dark/80">
                    Hayat Planı Tercihi
                  </label>
                  <select
                    value={formData.lifePlanType}
                    onChange={(e) => handleInputChange('lifePlanType', e.target.value)}
                    className="w-full rounded-xl bg-surface-white border border-border-subtle text-sm text-dark py-2.5 px-3.5 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
                  >
                    <option value="birikimli">Yaşamaya Değer (TL / USD Birikimli)</option>
                    <option value="geri-odeyen">Geri Ödeyen / Prim İadeli</option>
                    <option value="yillik">Yıllık Hayat Sigortası</option>
                  </select>
                </div>
              </div>
            )}

            {activeTab === 'seyahat' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold tracking-wide text-dark/80">
                    Seyahat Bölgesi
                  </label>
                  <select
                    value={formData.travelRegion}
                    onChange={(e) => handleInputChange('travelRegion', e.target.value)}
                    className="w-full rounded-xl bg-surface-white border border-border-subtle text-sm text-dark py-2.5 px-3.5 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
                  >
                    <option value="schengen">Avrupa / Schengen (Vize Uyumlu)</option>
                    <option value="tum-dunya">Tüm Dünya (ABD / İngiltere dahil)</option>
                    <option value="yurtici">Yurt İçi Seyahat</option>
                    <option value="ogrenci">Yurt Dışı Eğitim / Erasmus</option>
                  </select>
                </div>
                <Input
                  label="Tahmini Tarih / Gün Sayısı"
                  placeholder="Örn: 15 gün / Mayıs"
                  value={formData.travelDuration}
                  onChange={(e) => handleInputChange('travelDuration', e.target.value)}
                />
              </div>
            )}

            {activeTab === 'evcil_hayvan' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold tracking-wide text-dark/80">
                    Patili Dostunuz
                  </label>
                  <select
                    value={formData.petType}
                    onChange={(e) => handleInputChange('petType', e.target.value)}
                    className="w-full rounded-xl bg-surface-white border border-border-subtle text-sm text-dark py-2.5 px-3.5 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
                  >
                    <option value="kedi">Kedi</option>
                    <option value="kopek">Köpek</option>
                  </select>
                </div>
                <Input
                  label="Yaşı & Irkı (Opsiyonel)"
                  placeholder="Örn: 2 yaş, Golden"
                  value={formData.petAge}
                  onChange={(e) => handleInputChange('petAge', e.target.value)}
                />
              </div>
            )}

            {activeTab === 'diger' && (
              <Input
                label="İlgilendiğiniz Sigorta Branşı / Notunuz"
                placeholder="Örn: Ferdi Kaza, Siber Güvence, Tarım, Nakliyat..."
                value={formData.extraNote}
                onChange={(e) => handleInputChange('extraNote', e.target.value)}
              />
            )}

            {/* KVKK & Marketing Consents */}
            <div className="pt-2 pb-1 space-y-2 text-left border-t border-border-subtle/80">
              <label className="flex items-start gap-2.5 text-xs text-dark/90 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={kvkkConsent}
                  onChange={(e) => {
                    setKvkkConsent(e.target.checked);
                    if (errorMessage) setErrorMessage('');
                  }}
                  className="mt-0.5 w-4 h-4 rounded border-border-subtle text-brand-primary focus:ring-brand-primary shrink-0 accent-[#0E7C66]"
                />
                <span className="leading-tight">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      if (onOpenKvkk) onOpenKvkk();
                    }}
                    className="font-semibold text-brand-primary underline hover:text-brand-primary-hover cursor-pointer"
                  >
                    Aydınlatma Metni
                  </button>
                  &apos;ni okudum, kişisel verilerimin işlenmesini kabul ediyorum.{' '}
                  <span className="text-red-500 font-bold">*</span>
                </span>
              </label>

              <label className="flex items-start gap-2.5 text-xs text-dark-muted cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={marketingConsent}
                  onChange={(e) => setMarketingConsent(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-border-subtle text-brand-primary focus:ring-brand-primary shrink-0 accent-[#0E7C66]"
                />
                <span className="leading-tight">
                  Kampanya ve duyurular için ticari elektronik ileti almak istiyorum. (İsteğe bağlı)
                </span>
              </label>
            </div>

            {errorMessage && (
              <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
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
                icon={ArrowRight}
                iconPosition="right"
                className="font-bold tracking-wide"
              >
                {loading ? 'Teklif Talebiniz İletiliyor...' : 'Hızlı Teklif Al'}
              </Button>
            </div>

            <p className="text-[11px] text-center text-dark-muted/85 leading-snug">
              Ücretsiz danışmanlık • Bağlayıcılığı yoktur • Allianz Sigorta Yetkili Acentesi
            </p>
          </form>
        )}
      </div>
    </Card>
  );
}
