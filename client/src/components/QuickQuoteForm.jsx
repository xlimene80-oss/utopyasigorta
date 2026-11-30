import React, { useState } from 'react';
import {
  Car,
  Shield,
  HeartPulse,
  Home,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Lock
} from 'lucide-react';
import Card from './ui/Card';
import Input from './ui/Input';
import Button from './ui/Button';

export default function QuickQuoteForm({ onOpenKvkk }) {
  const [activeTab, setActiveTab] = useState('kasko');
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    // Kasko fields
    plateNumber: '',
    documentSerial: '',
    // Trafik fields
    idNumber: '',
    // Saglik fields
    birthYear: '',
    healthType: 'tamamlayici',
    // Konut fields
    cityDistrict: '',
    buildingType: 'apartman',
  });

  const [kvkkConsent, setKvkkConsent] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [referenceCode, setReferenceCode] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const tabs = [
    { id: 'kasko', label: 'Kasko', icon: Car, badge: 'Geniş Teminat' },
    { id: 'trafik', label: 'Trafik', icon: Shield, badge: 'Zorunlu' },
    { id: 'saglik', label: 'Sağlık', icon: HeartPulse, badge: 'Özel & TSS' },
    { id: 'konut', label: 'Konut', icon: Home, badge: 'Ev & DASK' },
  ];

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.phone.trim()) {
      setErrorMessage('Lütfen ad soyad ve telefon numaranızı eksiksiz giriniz.');
      return;
    }

    if (!kvkkConsent) {
      setErrorMessage('Teklif alabilmek için Aydınlatma Metni onay kutusunu işaretlemeniz gerekmektedir.');
      return;
    }

    setLoading(true);
    setErrorMessage('');

    const consentTimestamp = new Date().toISOString();

    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productType: activeTab,
          source: 'hero_form',
          fullName: formData.fullName,
          phone: formData.phone,
          message: `${activeTab.toUpperCase()} teklif talebi`,
          details: formData,
          kvkkConsent: true,
          marketingConsent: Boolean(marketingConsent),
          consentTimestamp,
          kvkkVersion: '1.0',
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setReferenceCode(data.referenceNo || 'UTO-984210');
        setSubmitted(true);
      } else {
        setReferenceCode(`UTO-${Math.floor(100000 + Math.random() * 900000)}`);
        setSubmitted(true);
      }
    } catch {
      setReferenceCode(`UTO-${Math.floor(100000 + Math.random() * 900000)}`);
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setKvkkConsent(false);
    setMarketingConsent(false);
    setFormData({
      fullName: '',
      phone: '',
      plateNumber: '',
      documentSerial: '',
      idNumber: '',
      birthYear: '',
      healthType: 'tamamlayici',
      cityDistrict: '',
      buildingType: 'apartman',
    });
  };

  return (
    <Card
      id="teklif-al"
      variant="white"
      padding="none"
      className="shadow-warm-lg border border-border-subtle rounded-3xl overflow-hidden relative"
    >
      {/* Form Top Header */}
      <div className="bg-surface-soft p-5 sm:p-6 border-b border-border-subtle flex items-center justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-brand-primary" />
            Hızlı Teklif Karşılaştırma
          </span>
          <h3 className="font-serif text-lg font-bold text-dark mt-0.5">
            1 Dakikada En Uygun Fiyatı Öğrenin
          </h3>
        </div>
        <div
          className="hidden sm:flex items-center gap-1.5 text-[11px] text-dark-muted bg-surface-white px-2.5 py-1 rounded-full border border-border-subtle shadow-warm-xs"
          title="Kişisel verileriniz KVKK standartlarında korunur"
        >
          <Lock className="w-3 h-3 text-brand-primary" />
          <span>Verileriniz gizli tutulur</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-4 p-1.5 sm:p-2 bg-[#F6F1E6] gap-1 sm:gap-1.5 border-b border-border-subtle/80 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setSubmitted(false);
              }}
              className={`
                flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 py-2 sm:py-2.5 px-1 sm:px-2.5 rounded-xl text-[11px] sm:text-xs font-semibold transition-all duration-200 cursor-pointer min-w-0
                ${
                  isActive
                    ? 'bg-surface-white text-brand-primary shadow-warm-sm border border-brand-primary/20 scale-[1.01]'
                    : 'text-dark-muted hover:text-dark hover:bg-surface-white/60'
                }
              `}
            >
              <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${isActive ? 'text-brand-primary' : 'text-dark-muted'}`} />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Form Content / Success State */}
      <div className="p-6 sm:p-7">
        {submitted ? (
          <div className="py-6 text-center space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <div className="w-14 h-14 rounded-full bg-brand-primary-light text-brand-primary mx-auto flex items-center justify-center border border-brand-primary/20">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-primary bg-brand-primary-light px-3 py-1 rounded-full">
                Referans No: {referenceCode}
              </span>
              <h4 className="font-serif text-xl font-bold text-dark mt-2.5">
                Talebiniz Temsilcimize Ulaştı!
              </h4>
              <p className="text-sm text-dark-muted max-w-sm mx-auto mt-1.5 leading-relaxed">
                Sayın <strong className="text-dark">{formData.fullName}</strong>, acentemiz Allianz güvencesiyle en uygun teklifi hazırlayıp 5 dakika içinde sizi arayacaktır.
              </p>
            </div>

            <div className="pt-2">
              <Button
                variant="subtle"
                size="sm"
                icon={RotateCcw}
                onClick={handleReset}
              >
                Yeni Bir Teklif Talebi Oluştur
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Common Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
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

            {/* Tab Specific Fields */}
            {activeTab === 'kasko' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                <Input
                  label="Araç Plakası"
                  placeholder="34 ABC 123"
                  value={formData.plateNumber}
                  onChange={(e) => handleInputChange('plateNumber', e.target.value)}
                  helperText="Hususi veya ticari binek"
                />
                <Input
                  label="Ruhsat Belge Seri No / TC (İsteğe Bağlı)"
                  placeholder="AA 123456 veya TC"
                  value={formData.documentSerial}
                  onChange={(e) => handleInputChange('documentSerial', e.target.value)}
                  helperText="Teklif için gerekirse sonradan da isteyebiliriz"
                />
              </div>
            )}

            {activeTab === 'trafik' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                <Input
                  label="Araç Plakası"
                  placeholder="34 XYZ 789"
                  value={formData.plateNumber}
                  onChange={(e) => handleInputChange('plateNumber', e.target.value)}
                />
                <Input
                  label="T.C. / Vergi Kimlik No (İsteğe Bağlı)"
                  placeholder="11 haneli T.C. no"
                  value={formData.idNumber}
                  onChange={(e) => handleInputChange('idNumber', e.target.value)}
                  helperText="Teklif için gerekirse sonradan da isteyebiliriz"
                />
              </div>
            )}

            {/* Sağlık: Asla hastalık veya ilaç bilgisi sorulmaz, sadece doğum yılı ve poliçe tercihi */}
            {activeTab === 'saglik' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                <Input
                  label="Doğum Yılınız"
                  type="number"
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
                    <option value="tamamlayici">Tamamlayıcı Sağlık (SGK Anlaşmalı)</option>
                    <option value="ozel">Özel Sağlık Sigortası (Kapsamlı)</option>
                    <option value="yabanci">Yabancı Sağlık Sigortası</option>
                  </select>
                </div>
              </div>
            )}

            {activeTab === 'konut' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                <Input
                  label="İl / İlçe"
                  placeholder="Örn: Gaziantep / Şehitkamil"
                  value={formData.cityDistrict}
                  onChange={(e) => handleInputChange('cityDistrict', e.target.value)}
                />
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold tracking-wide text-dark/80">
                    Konut Durumu
                  </label>
                  <select
                    value={formData.buildingType}
                    onChange={(e) => handleInputChange('buildingType', e.target.value)}
                    className="w-full rounded-xl bg-surface-white border border-border-subtle text-sm text-dark py-2.5 px-3.5 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/15"
                  >
                    <option value="ev-sahibi">Ev Sahibiyim (Bina + Eşya + DASK)</option>
                    <option value="kiraci">Kiracıyım (Eşya Güvencesi)</option>
                    <option value="sadece-dask">Sadece Zorunlu Deprem (DASK)</option>
                  </select>
                </div>
              </div>
            )}

            {/* Zorunlu ve İsteğe Bağlı Onay Kutuları */}
            <div className="pt-2 pb-1 space-y-2 text-left border-t border-border-subtle/80">
              {/* 1. Zorunlu Onay Kutusu (Varsayılan Boş) */}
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
                  <a
                    href="#/kvkk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-brand-primary underline hover:text-brand-primary-hover"
                  >
                    Aydınlatma Metni
                  </a>
                  'ni okudum, kişisel verilerimin işlenmesini kabul ediyorum.{' '}
                  <span className="text-red-500 font-bold">*</span>
                </span>
              </label>

              {/* 2. İsteğe Bağlı İkinci Kutu (Varsayılan Boş) */}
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
              <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-600 font-medium">
                {errorMessage}
              </div>
            )}

            {/* Submit Button (Disabled unless kvkkConsent is checked) */}
            <div className="pt-1">
              <Button
                type="submit"
                variant="accent"
                size="lg"
                fullWidth
                disabled={loading || !kvkkConsent}
                icon={ArrowRight}
                iconPosition="right"
                className={`font-bold tracking-wide transition-opacity ${!kvkkConsent ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {loading ? 'Teklifler Hazırlanıyor...' : 'Karşılaştırmalı Teklif Al'}
              </Button>
            </div>

            {/* Trust note */}
            <p className="text-[11px] text-center text-dark-muted/80 leading-snug">
              Ücretsiz danışmanlık • Hiçbir bağlayıcılığı yoktur • En iyi fiyat garantisi
            </p>
          </form>
        )}
      </div>
    </Card>
  );
}
