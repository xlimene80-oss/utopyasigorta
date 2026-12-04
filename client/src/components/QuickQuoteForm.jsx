import React, { useState, useEffect, useRef } from 'react';
import {
  Car,
  Shield,
  HeartPulse,
  Home,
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
import GoldBarIcon from './GoldBarIcon';
import { useSiteSettings } from '../context/SiteSettingsContext';

const PRIMARY_TABS = [
  { id: 'kasko', label: 'Kasko', icon: Car, categoryId: 'arac' },
  { id: 'trafik', label: 'Trafik', icon: Shield, categoryId: 'arac' },
  { id: 'saglik', label: 'Sağlık', icon: HeartPulse, categoryId: 'saglik' },
  { id: 'konut', label: 'Konut & DASK', icon: Home, categoryId: 'konut' },
];

const EXTRA_TABS = [
  { id: 'bes', label: 'BES (%20)', icon: GoldBarIcon, categoryId: 'bes' },
  { id: 'hayat', label: 'Hayat', icon: Heart, categoryId: 'hayat' },
  { id: 'seyahat', label: 'Seyahat', icon: Plane, categoryId: 'seyahat' },
  { id: 'evcil_hayvan', label: 'Evcil Hayvan', icon: PawPrint, categoryId: 'evcil_hayvan' },
  { id: 'diger', label: 'Diğer', icon: Signpost, categoryId: 'diger' },
];

const ALL_TABS = [...PRIMARY_TABS, ...EXTRA_TABS];

export default function QuickQuoteForm({ onOpenKvkk, selectedQuote, onTabChange }) {
  const { settings } = useSiteSettings();
  const nameInputRef = useRef(null);
  const [activeTab, setActiveTab] = useState('kasko');
  const [selectedProductLabel, setSelectedProductLabel] = useState('');
  const [formData, setFormData] = useState({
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

  const [kvkkConsent, setKvkkConsent] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [referenceCode, setReferenceCode] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (!selectedQuote || !selectedQuote.tab) return;
    const validTab = ALL_TABS.some((t) => t.id === selectedQuote.tab)
      ? selectedQuote.tab
      : 'kasko';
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

  const handleTabSelect = (tab) => {
    setActiveTab(tab.id);
    setSelectedProductLabel('');
    setSubmitted(false);
    if (onTabChange) {
      onTabChange(tab.id, tab.categoryId);
    }
  };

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
      setErrorMessage('Lütfen geçerli bir telefon numarası giriniz (ör: 05XX XXX XX XX).');
      return;
    }

    if (!kvkkConsent) {
      setErrorMessage(
        'Teklif alabilmek için KVKK Aydınlatma Metni onay kutusunu işaretlemeniz zorunludur.'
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
          kvkkVersion: settings.kvkkVersion || '1.1',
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
        'Sunucuya şu an ulaşılamıyor. Lütfen birkaç saniye sonra tekrar deneyiniz.'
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
      className="scroll-mt-24 shadow-warm-lg border-2 border-[#003781]/20 rounded-2xl overflow-hidden relative bg-[#FFFFFF]"
    >
      {/* Form Top Header */}
      <div className="bg-[#003781] text-white px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-3">
        <div className="text-left">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#9EDAF2] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Hızlı Teklif Formu
          </span>
          <h2 className="text-lg sm:text-xl font-extrabold text-white mt-0.5">
            1 Dakikada Allianz Teklifinizi Alın
          </h2>
        </div>
        <div
          className="hidden sm:flex items-center gap-1.5 text-[11px] text-white bg-white/10 px-3 py-1.5 rounded-full border border-white/20 shrink-0"
          title="Kişisel verileriniz 6698 sayılı KVKK standartlarında korunur"
        >
          <Lock className="w-3 h-3 text-[#9EDAF2]" />
          <span>KVKK Güvencesi</span>
        </div>
      </div>

      {/* Primary & Secondary Category Tabs (2 cols on 6" phone for comfortable 44px touch, 4 cols on 7"/10" tablet & desktop) */}
      <div className="p-2.5 sm:p-3 bg-[#F4F7FA] border-b border-border-subtle space-y-2">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {PRIMARY_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabSelect(tab)}
                className={`
                  flex items-center justify-center gap-1.5 min-h-[44px] py-2 px-2 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer min-w-0
                  ${
                    isActive
                      ? 'bg-[#003781] text-white shadow-warm-xs'
                      : 'bg-[#FFFFFF] text-[#414141] hover:text-[#003781] border border-border-subtle'
                  }
                `}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-white' : 'text-[#003781]'
                  }`}
                />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          {EXTRA_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabSelect(tab)}
                className={`
                  inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer
                  ${
                    isActive
                      ? 'bg-[#007AB3] text-white shadow-warm-xs'
                      : 'bg-[#FFFFFF] text-[#414141] hover:text-[#003781] border border-border-subtle'
                  }
                `}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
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
            <div className="w-14 h-14 rounded-full bg-brand-primary-light text-[#003781] mx-auto flex items-center justify-center border border-[#003781]/20">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              {referenceCode && (
                <span className="text-xs font-bold uppercase tracking-wider text-[#003781] bg-brand-primary-light px-3 py-1 rounded-full">
                  Referans No: {referenceCode}
                </span>
              )}
              <h4 className="text-xl font-bold text-[#003781] mt-2.5">
                Talebiniz Acentemize Ulaştı!
              </h4>
              <p className="text-sm text-[#414141] max-w-sm mx-auto mt-1.5 leading-relaxed">
                Sayın <strong>{formData.fullName}</strong>,{' '}
                {settings.agencyTitle || 'Ütopya Sigorta - Allianz Yetkili Acentesi'} temsilcimiz
                teklifinizi hazırlayıp en kısa sürede sizi arayacaktır.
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
              <div className="px-3.5 py-2 rounded-xl bg-brand-primary-light border border-[#003781]/20 text-xs text-[#003781] font-semibold flex items-center justify-between gap-2">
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

            {activeTab === 'bes' && (
              <div className="px-3.5 py-2.5 rounded-xl bg-[#F4F7FA] border border-[#007AB3]/25 text-xs text-[#003781] flex items-center gap-2.5">
                <GoldBarIcon className="w-5 h-5 text-[#007AB3] shrink-0" />
                <span>
                  <strong>%20 Devlet Katkısı</strong> ve altın / değerli maden fonu seçenekleriyle
                  Allianz Yaşam ve Emeklilik BES planınızı birlikte oluşturalım.
                </span>
              </div>
            )}

            {/* Common Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                ref={nameInputRef}
                label="Adınız Soyadınız"
                placeholder="Örn: Ad Soyad"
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
                  placeholder="34 ABC 123"
                  value={formData.plateNumber}
                  onChange={(e) => handleInputChange('plateNumber', e.target.value)}
                />
                <Input
                  label="Ruhsat Seri No / T.C. (Opsiyonel)"
                  placeholder="AA 123456 veya T.C."
                  value={formData.documentSerial}
                  onChange={(e) => handleInputChange('documentSerial', e.target.value)}
                />
              </div>
            )}

            {activeTab === 'trafik' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  label="Araç Plakası"
                  placeholder="34 XYZ 789"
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
                <div className="flex flex-col gap-1.5 text-left">
                  <label className="text-xs font-semibold tracking-wide text-[#414141]">
                    Poliçe Türü
                  </label>
                  <select
                    value={formData.healthType}
                    onChange={(e) => handleInputChange('healthType', e.target.value)}
                    className="w-full min-w-0 max-w-full min-h-[44px] rounded-xl bg-[#FFFFFF] border border-border-subtle text-[15px] sm:text-sm text-[#414141] py-2.5 px-3.5 focus:outline-none focus:border-[#003781] focus:ring-2 focus:ring-[#003781]/15"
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
                  placeholder="Örn: İl / İlçe"
                  value={formData.cityDistrict}
                  onChange={(e) => handleInputChange('cityDistrict', e.target.value)}
                />
                <div className="flex flex-col gap-1.5 text-left">
                  <label className="text-xs font-semibold tracking-wide text-[#414141]">
                    Mülk / Poliçe Türü
                  </label>
                  <select
                    value={formData.buildingType}
                    onChange={(e) => handleInputChange('buildingType', e.target.value)}
                    className="w-full min-w-0 max-w-full min-h-[44px] rounded-xl bg-[#FFFFFF] border border-border-subtle text-[15px] sm:text-sm text-[#414141] py-2.5 px-3.5 focus:outline-none focus:border-[#003781] focus:ring-2 focus:ring-[#003781]/15"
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
                  placeholder="Örn: 3.000 TL"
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
                <div className="flex flex-col gap-1.5 text-left">
                  <label className="text-xs font-semibold tracking-wide text-[#414141]">
                    Hayat Planı Tercihi
                  </label>
                  <select
                    value={formData.lifePlanType}
                    onChange={(e) => handleInputChange('lifePlanType', e.target.value)}
                    className="w-full min-w-0 max-w-full min-h-[44px] rounded-xl bg-[#FFFFFF] border border-border-subtle text-[15px] sm:text-sm text-[#414141] py-2.5 px-3.5 focus:outline-none focus:border-[#003781] focus:ring-2 focus:ring-[#003781]/15"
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
                <div className="flex flex-col gap-1.5 text-left">
                  <label className="text-xs font-semibold tracking-wide text-[#414141]">
                    Seyahat Bölgesi
                  </label>
                  <select
                    value={formData.travelRegion}
                    onChange={(e) => handleInputChange('travelRegion', e.target.value)}
                    className="w-full min-w-0 max-w-full min-h-[44px] rounded-xl bg-[#FFFFFF] border border-border-subtle text-[15px] sm:text-sm text-[#414141] py-2.5 px-3.5 focus:outline-none focus:border-[#003781] focus:ring-2 focus:ring-[#003781]/15"
                  >
                    <option value="schengen">Avrupa / Schengen (Vize Uyumlu)</option>
                    <option value="tum-dunya">Tüm Dünya (ABD / İngiltere dahil)</option>
                    <option value="yurtici">Yurt İçi Seyahat</option>
                    <option value="ogrenci">Yurt Dışı Eğitim / Erasmus</option>
                  </select>
                </div>
                <Input
                  label="Tahmini Tarih / Gün Sayısı"
                  placeholder="Örn: 15 gün"
                  value={formData.travelDuration}
                  onChange={(e) => handleInputChange('travelDuration', e.target.value)}
                />
              </div>
            )}

            {activeTab === 'evcil_hayvan' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5 text-left">
                  <label className="text-xs font-semibold tracking-wide text-[#414141]">
                    Patili Dostunuz
                  </label>
                  <select
                    value={formData.petType}
                    onChange={(e) => handleInputChange('petType', e.target.value)}
                    className="w-full min-w-0 max-w-full min-h-[44px] rounded-xl bg-[#FFFFFF] border border-border-subtle text-[15px] sm:text-sm text-[#414141] py-2.5 px-3.5 focus:outline-none focus:border-[#003781] focus:ring-2 focus:ring-[#003781]/15"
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

            {/* ZORUNLU KVKK ONAY KUTUSU (Gönder butonunun hemen üzerinde) */}
            <div className="pt-2.5 pb-1 space-y-2 text-left border-t border-border-subtle">
              <label className="flex items-start gap-2.5 text-xs text-[#414141] cursor-pointer select-none">
                <input
                  type="checkbox"
                  required
                  checked={kvkkConsent}
                  onChange={(e) => {
                    setKvkkConsent(e.target.checked);
                    if (errorMessage) setErrorMessage('');
                  }}
                  className="mt-0.5 w-4 h-4 rounded border-border-subtle text-[#003781] focus:ring-[#003781] shrink-0 accent-[#003781]"
                />
                <span className="leading-snug">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      if (onOpenKvkk) onOpenKvkk();
                    }}
                    className="font-bold text-[#003781] underline hover:text-[#007AB3] cursor-pointer"
                  >
                    KVKK Aydınlatma Metni
                  </button>
                  &apos;ni okudum, kişisel verilerimin{' '}
                  <strong>{settings.agencyTitle || 'Ütopya Sigorta - Allianz Yetkili Acentesi'}</strong>{' '}
                  tarafından teklif ve aracılık süreçleri kapsamında işlenmesini onaylıyorum.{' '}
                  <span className="text-[#003781] font-bold">*</span>
                </span>
              </label>

              <label className="flex items-start gap-2.5 text-xs text-[#5F6670] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={marketingConsent}
                  onChange={(e) => setMarketingConsent(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-border-subtle text-[#003781] focus:ring-[#003781] shrink-0 accent-[#003781]"
                />
                <span className="leading-snug">
                  Kampanya ve duyurular için ticari elektronik ileti almak istiyorum. (İsteğe bağlı)
                </span>
              </label>
            </div>

            {errorMessage && (
              <div className="p-2.5 rounded-xl bg-[#F4F7FA] border border-[#003781] text-xs text-[#003781] font-semibold flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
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
                className="font-bold tracking-wide min-h-[48px]"
              >
                {loading ? 'Teklif Talebiniz İletiliyor...' : 'Ücretsiz Allianz Teklifi Al'}
              </Button>
            </div>

            <p className="text-[11px] text-center text-[#5F6670] leading-snug">
              Ücretsiz danışmanlık • Bağlayıcılığı yoktur • Allianz Sigorta A.Ş. & Allianz Yaşam ve Emeklilik A.Ş. Yetkili Acentesi
            </p>
          </form>
        )}
      </div>
    </Card>
  );
}
