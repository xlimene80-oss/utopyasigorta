import React, { useState } from 'react';
import { FileText, Camera, Upload, CheckCircle, AlertCircle, X, Shield, ArrowRight, PhoneCall } from 'lucide-react';
import Button from './ui/Button';

export default function ClaimModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1); // 1: Form, 2: Success
  const [formData, setFormData] = useState({
    fullName: '',
    tc: '',
    phone: '',
    plate: '',
    policyNo: '',
    incidentDate: '',
    incidentLocation: '',
    description: '',
    photos: []
  });
  const [loading, setLoading] = useState(false);
  const [trackingNo, setTrackingNo] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      setFormData(prev => ({
        ...prev,
        photos: [...prev.photos, ...files.map(f => f.name)]
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const generatedCode = 'HS-2026-' + Math.floor(1000 + Math.random() * 9000);
      setTrackingNo(generatedCode);
      setLoading(false);
      setStep(2);
    }, 1000);
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      tc: '',
      phone: '',
      plate: '',
      policyNo: '',
      incidentDate: '',
      incidentLocation: '',
      description: '',
      photos: []
    });
    setStep(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-surface-white rounded-3xl shadow-warm-lg max-w-2xl w-full border border-border-subtle overflow-hidden flex flex-col max-h-[95vh]">

        {/* Modal Header */}
        <div className="bg-brand-primary text-surface-white px-6 py-5 flex items-center justify-between relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/5 rounded-full blur-xl pointer-events-none" />
          <div className="flex items-center gap-3 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-surface-white border border-white/20">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-xl font-bold tracking-tight">Online Hasar Bildirim Merkezi</h2>
              <p className="text-xs text-blue-100/80">Hasar ihbarınızı anında iletin, uzman ekibimiz sürecinizi dakikalar içinde başlatsın</p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Kapat"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-surface-white flex items-center justify-center transition-colors cursor-pointer relative z-10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto flex-1">

          {step === 1 ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="bg-brand-soft/60 border border-brand-primary/20 rounded-2xl p-4 text-xs text-dark-muted flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-brand-primary text-surface-white flex items-center justify-center shrink-0 mt-0.5 font-bold text-[11px]">!</div>
                <div>
                  <span className="font-semibold text-dark">Acil Durum Bilgisi:</span> Can güvenliğinizi tehdit eden bir kaza durumunda lütfen önce <strong className="text-dark">112 Acil Yardım</strong> hattını arayınız. Kaza tespit tutanağı veya olay yeri fotoğraflarını aşağıya ekleyebilirsiniz.
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-dark mb-1">Ad Soyad / Unvan *</label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Adınız Soyadınız"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-soft border border-border-subtle focus:border-brand-primary focus:bg-surface-white focus:outline-none text-sm transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-dark mb-1">T.C. Kimlik / Vergi No *</label>
                  <input
                    type="text"
                    name="tc"
                    required
                    maxLength={11}
                    value={formData.tc}
                    onChange={handleChange}
                    placeholder="11 haneli T.C. No"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-soft border border-border-subtle focus:border-brand-primary focus:bg-surface-white focus:outline-none text-sm font-mono transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-dark mb-1">Cep Telefonu *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="05XX XXX XX XX"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-soft border border-border-subtle focus:border-brand-primary focus:bg-surface-white focus:outline-none text-sm font-mono transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-dark mb-1">Araç Plaka / Poliçe No</label>
                  <input
                    type="text"
                    name="plate"
                    value={formData.plate}
                    onChange={handleChange}
                    placeholder="27 ABC 34 veya Poliçe No"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-soft border border-border-subtle focus:border-brand-primary focus:bg-surface-white focus:outline-none text-sm font-mono uppercase transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-dark mb-1">Olay Tarihi *</label>
                  <input
                    type="date"
                    name="incidentDate"
                    required
                    value={formData.incidentDate}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-surface-soft border border-border-subtle focus:border-brand-primary focus:bg-surface-white focus:outline-none text-sm transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-dark mb-1">Olay Yeri / Şehir *</label>
                <input
                  type="text"
                  name="incidentLocation"
                  required
                  value={formData.incidentLocation}
                  onChange={handleChange}
                  placeholder="Örn: Gaziantep / Şehitkamil - Batıkent Mah."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-soft border border-border-subtle focus:border-brand-primary focus:bg-surface-white focus:outline-none text-sm transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-dark mb-1">Hasar / Olay Açıklaması *</label>
                <textarea
                  name="description"
                  required
                  rows={3}
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Olayın nasıl gerçekleştiğini kısaca açıklayınız..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-surface-soft border border-border-subtle focus:border-brand-primary focus:bg-surface-white focus:outline-none text-sm transition-all resize-none"
                />
              </div>

              {/* File upload box */}
              <div>
                <label className="block text-xs font-semibold text-dark mb-1">Kaza Tutanağı ve Hasar Fotoğrafları (Opsiyonel)</label>
                <div className="border-2 border-dashed border-border-subtle hover:border-brand-primary/50 rounded-2xl p-4 text-center bg-surface-soft/50 transition-colors relative">
                  <input
                    type="file"
                    multiple
                    accept="image/*,.pdf"
                    onChange={handleFileChange}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <div className="flex flex-col items-center gap-1.5">
                    <Upload className="w-6 h-6 text-brand-primary" />
                    <p className="text-xs font-semibold text-dark">Fotoğraf veya Belge Yüklemek için Tıklayın</p>
                    <p className="text-[10px] text-dark-muted">PNG, JPG veya PDF formatında birden fazla dosya ekleyebilirsiniz</p>
                  </div>
                </div>

                {formData.photos.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {formData.photos.map((fileName, idx) => (
                      <span key={idx} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-brand-primary-light text-brand-primary text-xs font-mono border border-brand-primary/20">
                        <CheckCircle className="w-3 h-3" />
                        {fileName}
                      </span>
                    ))}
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
                  {loading ? 'Hasar İhbarı Gönderiliyor...' : 'Hasar İhbarını Tamamla ve Gönder'}
                </Button>
              </div>
            </form>
          ) : (
            <div className="space-y-6 py-6 text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto border border-emerald-200">
                <CheckCircle className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h3 className="font-serif text-2xl font-bold text-dark">Hasar İhbarınız Alındı!</h3>
                <p className="text-sm text-dark-muted max-w-md mx-auto">
                  Hasar dosyanız başarıyla oluşturulmuştur. Hasar takip numaranız ile acentemizden ve Allianz Hasar Departmanından anlık durum takibi yapabilirsiniz.
                </p>
              </div>

              <div className="bg-brand-soft/70 border border-brand-primary/20 rounded-2xl p-4 max-w-sm mx-auto">
                <span className="text-xs text-dark-muted block">Hasar Takip Numarası</span>
                <span className="font-mono text-xl font-bold text-brand-primary tracking-wider">{trackingNo}</span>
              </div>

              <div className="bg-surface-soft border border-border-subtle rounded-2xl p-4 text-xs text-dark-muted max-w-md mx-auto flex items-center gap-3 text-left">
                <div className="w-8 h-8 rounded-lg bg-brand-primary-light text-brand-primary flex items-center justify-center shrink-0">
                  <PhoneCall className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-semibold text-dark">Uzman Hasar Danışmanımız</span> size en kısa sürede dönüş yaparak ekspertiz ve onarım süreci hakkında rehberlik edecektir.
                </div>
              </div>

              <div className="pt-2">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleReset}
                >
                  Ana Sayfaya Dön
                </Button>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="bg-surface-soft px-6 py-4 border-t border-border-subtle flex items-center justify-between text-xs text-dark-muted">
          <span>Ütopya Sigorta • 7/24 Hasar Destek Hattı</span>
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
