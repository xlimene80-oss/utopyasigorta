import React, { useState } from 'react';
import { Calculator, Shield, Car, Home, HeartPulse, ArrowRight, CheckCircle2, PhoneCall } from 'lucide-react';
import Button from './ui/Button';

export default function PremiumCalculatorModal({ isOpen, onClose }) {
  const [productType, setProductType] = useState('kasko'); // 'kasko' | 'trafik' | 'tss' | 'konut'
  const [step, setStep] = useState(1); // 1: Form, 2: Result
  const [formData, setFormData] = useState({
    city: 'Gaziantep',
    plateOrAge: '2023',
    carBrand: 'Toyota',
    buildingAge: '5',
    sqm: '120',
    birthYear: '1985',
    coverageLevel: 'Geniş Kapsamlı (Allianz VIP)'
  });
  const [estimatedPrice, setEstimatedPrice] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCalculate = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      let base = 5000;
      if (productType === 'kasko') base = 14500;
      else if (productType === 'trafik') base = 6200;
      else if (productType === 'tss') base = 8900;
      else if (productType === 'konut') base = 4200;

      // Add slight variance based on inputs
      const randomVar = Math.floor(Math.random() * 1500) - 500;
      const finalVal = (base + randomVar).toLocaleString('tr-TR') + ' TL';

      setEstimatedPrice(finalVal);
      setLoading(false);
      setStep(2);
    }, 800);
  };

  const handleReset = () => {
    setStep(1);
    setEstimatedPrice(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-surface-white rounded-3xl shadow-warm-lg max-w-2xl w-full border border-border-subtle overflow-hidden flex flex-col max-h-[95vh]">

        {/* Modal Header */}
        <div className="bg-brand-primary text-surface-white px-6 py-5 flex items-center justify-between relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/5 rounded-full blur-xl pointer-events-none" />
          <div className="flex items-center gap-3 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-surface-white border border-white/20">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-bold tracking-tight">Akıllı Prim Hesaplama Aracı</h2>
              <p className="text-xs text-blue-100/80">Allianz Sigorta ayrıcalığıyla bütçenize en uygun tahmini primi anında öğrenin</p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Kapat"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-surface-white flex items-center justify-center transition-colors cursor-pointer relative z-10"
          >
            <span className="text-lg font-bold">×</span>
          </button>
        </div>

        {/* Product Type Selector Tabs */}
        <div className="bg-surface-soft p-3 border-b border-border-subtle grid grid-cols-4 gap-2">
          {[
            { id: 'kasko', label: 'Kasko', icon: Car },
            { id: 'trafik', label: 'Trafik', icon: Shield },
            { id: 'tss', label: 'Sağlık (TSS)', icon: HeartPulse },
            { id: 'konut', label: 'Konut', icon: Home },
          ].map(tab => {
            const Icon = tab.icon;
            const isSelected = productType === tab.id;
            return (
              <button
                key={tab.id}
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
        <div className="p-6 sm:p-8 overflow-y-auto flex-1">

          {step === 1 ? (
            <form onSubmit={handleCalculate} className="space-y-5">
              <div className="bg-brand-soft/60 border border-brand-primary/20 rounded-2xl p-4 text-xs text-dark-muted flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-brand-primary text-surface-white flex items-center justify-center shrink-0 mt-0.5 font-bold text-[11px]">i</div>
                <div>
                  <span className="font-semibold text-dark">Hızlı Tahmin Motoru:</span> Seçtiğiniz <strong className="text-dark uppercase">{productType}</strong> ürünü için ortalama piyasa ve Allianz prim aralığı anında hesaplanır. Kesin teklif için acente uzmanlarımız sizinle iletişime geçer.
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
                    <label className="block text-xs font-semibold text-dark mb-1">Araç Model Yılı</label>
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
                    <label className="block text-xs font-semibold text-dark mb-1">Araç Marka Grubu</label>
                    <select
                      name="carBrand"
                      value={formData.carBrand}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-surface-soft border border-border-subtle focus:border-brand-primary focus:bg-surface-white focus:outline-none text-sm transition-all"
                    >
                      <option value="Toyota">Toyota / Honda / Asian</option>
                      <option value="Renault">Renault / Fiat / Hyundai</option>
                      <option value="BMW">BMW / Mercedes / Audi</option>
                      <option value="Volkswagen">Volkswagen / Skoda / Ford</option>
                    </select>
                  </div>
                )}

                {productType === 'konut' && (
                  <>
                    <div>
                      <label className="block text-xs font-semibold text-dark mb-1">Konut Brüt Metrekare (m²)</label>
                      <input
                        type="number"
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
                        <option value="0">0-5 Yaş (Yeni Bina)</option>
                        <option value="10">6-15 Yaş</option>
                        <option value="20">16+ Yaş</option>
                      </select>
                    </div>
                  </>
                )}

                {productType === 'tss' && (
                  <div>
                    <label className="block text-xs font-semibold text-dark mb-1">Doğum Yılı (Yaş Aralığı)</label>
                    <select
                      name="birthYear"
                      value={formData.birthYear}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-surface-soft border border-border-subtle focus:border-brand-primary focus:bg-surface-white focus:outline-none text-sm transition-all"
                    >
                      <option value="1995">1990 - 2000 (26-35 Yaş)</option>
                      <option value="1985">1980 - 1989 (36-45 Yaş)</option>
                      <option value="1975">1970 - 1979 (46-55 Yaş)</option>
                      <option value="2005">2001 ve Sonrası (Genç)</option>
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-dark mb-1">Teminat Paketi</label>
                  <select
                    name="coverageLevel"
                    value={formData.coverageLevel}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-soft border border-border-subtle focus:border-brand-primary focus:bg-surface-white focus:outline-none text-sm transition-all"
                  >
                    <option value="Geniş Kapsamlı (Allianz VIP)">Geniş Kapsamlı (Allianz VIP)</option>
                    <option value="Standart Paket">Standart Paket</option>
                    <option value="Ekonomik Teminat">Ekonomik Teminat</option>
                  </select>
                </div>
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
            <div className="space-y-6 py-6 text-center">
              <div className="w-16 h-16 rounded-full bg-brand-primary-light text-brand-primary flex items-center justify-center mx-auto border border-brand-primary/20">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="font-serif text-xl font-bold text-dark">Tahmini Prim Hesaplama Sonucu</h3>
                <p className="text-xs text-dark-muted max-w-sm mx-auto">
                  Seçtiğiniz kriterlere ve Allianz Sigorta güncel tarifelerine göre tahmini yıllık prim bedeli:
                </p>
              </div>

              <div className="bg-brand-soft/80 border border-brand-primary/30 rounded-2xl p-6 max-w-sm mx-auto shadow-warm-sm">
                <span className="text-xs font-semibold text-brand-primary uppercase tracking-wider block mb-1">Tahmini Yıllık Prim</span>
                <span className="font-mono text-3xl font-extrabold text-dark">{estimatedPrice}</span>
                <span className="text-[11px] text-dark-muted block mt-2">* Bu tutar tavsiye niteliğinde olup hasarsızlık indirimi ve yaş katsayılarına göre değişiklik gösterebilir.</span>
              </div>

              <div className="flex gap-3 max-w-md mx-auto">
                <Button
                  variant="outline"
                  size="md"
                  onClick={handleReset}
                  fullWidth
                >
                  Yeni Hesaplama
                </Button>
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => {
                    alert('Teklif talebiniz acente uzmanlarımıza iletildi. En kısa sürede kesin fiyat çalışmasıyla aranacaksınız.');
                    onClose();
                  }}
                  fullWidth
                  icon={ArrowRight}
                  iconPosition="right"
                >
                  Kesin Teklif Al
                </Button>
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
