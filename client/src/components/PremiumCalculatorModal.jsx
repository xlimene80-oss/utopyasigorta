import React, { useState, useEffect } from 'react';
import { Calculator, Shield, Car, Home, HeartPulse, ArrowRight, CheckCircle2, X } from 'lucide-react';
import Button from './ui/Button';

export default function PremiumCalculatorModal({ isOpen, onClose, onRequestExactQuote }) {
  const [productType, setProductType] = useState('kasko'); // 'kasko' | 'trafik' | 'saglik' | 'konut'
  const [step, setStep] = useState(1); // 1: Form, 2: Result
  const [formData, setFormData] = useState({
    city: 'Gaziantep',
    plateOrAge: '2024',
    carBrand: 'Toyota',
    buildingAge: '5',
    sqm: '120',
    birthYear: '1988',
    coverageLevel: 'Geniş Kapsamlı (Allianz VIP)',
  });
  const [estimatedRange, setEstimatedRange] = useState(null);
  const [loading, setLoading] = useState(false);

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCalculate = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const cityMultiplier =
        formData.city === 'İstanbul'
          ? 1.18
          : formData.city === 'Ankara' || formData.city === 'İzmir'
          ? 1.08
          : 1.0;

      const coverageMultiplier =
        formData.coverageLevel === 'Geniş Kapsamlı (Allianz VIP)'
          ? 1.22
          : formData.coverageLevel === 'Standart Paket'
          ? 1.0
          : 0.82;

      let base = 10000;

      if (productType === 'kasko') {
        const brandMultiplier =
          formData.carBrand === 'BMW'
            ? 1.55
            : formData.carBrand === 'Volkswagen'
            ? 1.15
            : formData.carBrand === 'Toyota'
            ? 1.05
            : 0.92;
        const yearMultiplier =
          formData.plateOrAge === '2026'
            ? 1.25
            : formData.plateOrAge === '2025'
            ? 1.15
            : formData.plateOrAge === '2024'
            ? 1.05
            : 0.9;
        base = 13500 * brandMultiplier * yearMultiplier * cityMultiplier * coverageMultiplier;
      } else if (productType === 'trafik') {
        const yearAdj = formData.plateOrAge === '2026' || formData.plateOrAge === '2025' ? 0.96 : 1.04;
        base = 6400 * cityMultiplier * yearAdj;
      } else if (productType === 'saglik') {
        const ageFactor =
          formData.birthYear === '1975'
            ? 1.38
            : formData.birthYear === '1985'
            ? 1.12
            : formData.birthYear === '1995'
            ? 0.95
            : 0.82;
        base = 9200 * ageFactor * cityMultiplier * coverageMultiplier;
      } else if (productType === 'konut') {
        const sqmVal = Math.max(40, Math.min(600, parseInt(formData.sqm, 10) || 120));
        const ageFactor =
          formData.buildingAge === '20' ? 1.25 : formData.buildingAge === '10' ? 1.08 : 0.95;
        base = (2400 + sqmVal * 18) * ageFactor * cityMultiplier * coverageMultiplier;
      }

      const low = Math.round((base * 0.92) / 100) * 100;
      const high = Math.round((base * 1.1) / 100) * 100;

      setEstimatedRange({
        low: low.toLocaleString('tr-TR') + ' TL',
        high: high.toLocaleString('tr-TR') + ' TL',
      });
      setLoading(false);
      setStep(2);
    }, 450);
  };

  const handleReset = () => {
    setStep(1);
    setEstimatedRange(null);
  };

  const productLabels = {
    kasko: 'Allianz Kasko',
    trafik: 'Zorunlu Trafik Sigortası',
    saglik: 'Tamamlayıcı / Özel Sağlık Sigortası',
    konut: 'Yuvam Konut & DASK',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-surface-white rounded-3xl shadow-warm-lg max-w-2xl w-full border border-border-subtle overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-brand-primary text-surface-white px-6 py-5 flex items-center justify-between relative overflow-hidden">
          <div className="flex items-center gap-3 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-surface-white border border-white/20">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-bold tracking-tight">
                Tahmini Prim Hesaplama Aracı
              </h2>
              <p className="text-xs text-white/85">
                Seçtiğiniz kriterlere göre ortalama yıllık prim aralığını anında görün
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-surface-white flex items-center justify-center transition-colors cursor-pointer relative z-10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Product Type Selector Tabs */}
        <div className="bg-surface-soft p-3 border-b border-border-subtle grid grid-cols-4 gap-2">
          {[
            { id: 'kasko', label: 'Kasko', icon: Car },
            { id: 'trafik', label: 'Trafik', icon: Shield },
            { id: 'saglik', label: 'Sağlık (TSS)', icon: HeartPulse },
            { id: 'konut', label: 'Konut', icon: Home },
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = productType === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setProductType(tab.id);
                  handleReset();
                }}
                className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-brand-primary text-surface-white shadow-warm-sm'
                    : 'bg-surface-white text-dark hover:bg-surface-soft border border-border-subtle'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-7 overflow-y-auto flex-1">
          {step === 1 ? (
            <form onSubmit={handleCalculate} className="space-y-5">
              <div className="bg-brand-soft/80 border border-brand-primary/20 rounded-2xl p-4 text-xs text-dark-muted flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-brand-primary text-surface-white flex items-center justify-center shrink-0 mt-0.5 font-bold text-[11px]">
                  i
                </div>
                <div>
                  <span className="font-semibold text-dark">Hızlı Tahmin Motoru:</span> Seçtiğiniz{' '}
                  <strong className="text-dark">{productLabels[productType]}</strong> için kriterlerinize göre tahmini piyasa aralığı hesaplanır. Kesin Allianz teklifi için bir sonraki adımda teklif formuna geçebilirsiniz.
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-dark mb-1">İl / Bölge</label>
                  <select
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-soft border border-border-subtle focus:border-brand-primary focus:bg-surface-white focus:outline-none text-sm transition-all"
                  >
                    <option value="Gaziantep">Gaziantep (Merkez)</option>
                    <option value="İstanbul">İstanbul</option>
                    <option value="Ankara">Ankara</option>
                    <option value="İzmir">İzmir</option>
                    <option value="Diğer">Diğer İller</option>
                  </select>
                </div>

                {(productType === 'kasko' || productType === 'trafik') && (
                  <div>
                    <label className="block text-xs font-semibold text-dark mb-1">
                      Araç Model Yılı
                    </label>
                    <select
                      name="plateOrAge"
                      value={formData.plateOrAge}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-surface-soft border border-border-subtle focus:border-brand-primary focus:bg-surface-white focus:outline-none text-sm transition-all"
                    >
                      <option value="2026">2026 Model</option>
                      <option value="2025">2025 Model</option>
                      <option value="2024">2024 Model</option>
                      <option value="2023">2023 ve Öncesi</option>
                    </select>
                  </div>
                )}

                {productType === 'kasko' && (
                  <div>
                    <label className="block text-xs font-semibold text-dark mb-1">
                      Araç Marka Grubu
                    </label>
                    <select
                      name="carBrand"
                      value={formData.carBrand}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-surface-soft border border-border-subtle focus:border-brand-primary focus:bg-surface-white focus:outline-none text-sm transition-all"
                    >
                      <option value="Toyota">Toyota / Honda / Japon-Kore</option>
                      <option value="Renault">Renault / Fiat / Hyundai</option>
                      <option value="BMW">BMW / Mercedes / Audi</option>
                      <option value="Volkswagen">Volkswagen / Skoda / Ford</option>
                    </select>
                  </div>
                )}

                {productType === 'konut' && (
                  <>
                    <div>
                      <label className="block text-xs font-semibold text-dark mb-1">
                        Konut Brüt Metrekare (m²)
                      </label>
                      <input
                        type="number"
                        min="40"
                        max="600"
                        name="sqm"
                        value={formData.sqm}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-surface-soft border border-border-subtle focus:border-brand-primary focus:bg-surface-white focus:outline-none text-sm font-mono transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-dark mb-1">Bina Yaşı</label>
                      <select
                        name="buildingAge"
                        value={formData.buildingAge}
                        onChange={handleChange}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-surface-soft border border-border-subtle focus:border-brand-primary focus:bg-surface-white focus:outline-none text-sm transition-all"
                      >
                        <option value="5">0-5 Yaş (Yeni Bina)</option>
                        <option value="10">6-15 Yaş</option>
                        <option value="20">16+ Yaş</option>
                      </select>
                    </div>
                  </>
                )}

                {productType === 'saglik' && (
                  <div>
                    <label className="block text-xs font-semibold text-dark mb-1">
                      Yaş Aralığı
                    </label>
                    <select
                      name="birthYear"
                      value={formData.birthYear}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-surface-soft border border-border-subtle focus:border-brand-primary focus:bg-surface-white focus:outline-none text-sm transition-all"
                    >
                      <option value="2005">18-25 Yaş</option>
                      <option value="1995">26-35 Yaş</option>
                      <option value="1985">36-45 Yaş</option>
                      <option value="1975">46-55 Yaş</option>
                    </select>
                  </div>
                )}

                {productType !== 'trafik' && (
                  <div>
                    <label className="block text-xs font-semibold text-dark mb-1">
                      Teminat Paketi
                    </label>
                    <select
                      name="coverageLevel"
                      value={formData.coverageLevel}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-surface-soft border border-border-subtle focus:border-brand-primary focus:bg-surface-white focus:outline-none text-sm transition-all"
                    >
                      <option value="Geniş Kapsamlı (Allianz VIP)">
                        Geniş Kapsamlı (Allianz VIP)
                      </option>
                      <option value="Standart Paket">Standart Paket</option>
                      <option value="Ekonomik Teminat">Ekonomik Teminat</option>
                    </select>
                  </div>
                )}
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  disabled={loading}
                  icon={ArrowRight}
                  iconPosition="right"
                >
                  {loading ? 'Prim Hesaplanıyor...' : 'Tahmini Primi Hesapla'}
                </Button>
              </div>
            </form>
          ) : (
            <div className="space-y-6 py-4 text-center">
              <div className="w-16 h-16 rounded-full bg-brand-primary-light text-brand-primary flex items-center justify-center mx-auto border border-brand-primary/20">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="font-serif text-xl font-bold text-dark">
                  Tahmini Prim Hesaplama Sonucu
                </h3>
                <p className="text-xs text-dark-muted max-w-md mx-auto">
                  {productLabels[productType]} — {formData.city} için seçtiğiniz kriterlere göre tahmini yıllık prim aralığı:
                </p>
              </div>

              <div className="bg-brand-soft/80 border border-brand-primary/30 rounded-2xl p-6 max-w-md mx-auto shadow-warm-sm">
                <span className="text-xs font-semibold text-brand-primary uppercase tracking-wider block mb-1">
                  Tahmini Yıllık Prim Aralığı
                </span>
                <span className="font-mono text-2xl sm:text-3xl font-extrabold text-dark">
                  {estimatedRange?.low} – {estimatedRange?.high}
                </span>
                <span className="text-[11px] text-dark-muted block mt-2">
                  * Bu tutar bilgilendirme amaçlıdır; hasarsızlık basamağı, SBM kaydı ve ek indirimlerle kesin Allianz fiyatınız daha avantajlı çıkabilir.
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <Button variant="outline" size="md" onClick={handleReset} fullWidth>
                  Yeni Hesaplama
                </Button>
                <Button
                  variant="accent"
                  size="md"
                  onClick={() => {
                    if (onRequestExactQuote) {
                      onRequestExactQuote(
                        productType,
                        `${productLabels[productType]} (Tahmini: ${estimatedRange?.low} - ${estimatedRange?.high})`
                      );
                    } else {
                      onClose();
                    }
                  }}
                  fullWidth
                  icon={ArrowRight}
                  iconPosition="right"
                >
                  Kesin Teklif Formuna Geç
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-surface-soft px-6 py-4 border-t border-border-subtle flex items-center justify-between text-xs text-dark-muted">
          <span>Ütopya Sigorta • Yetkili Allianz Acentesi</span>
          <button
            type="button"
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
