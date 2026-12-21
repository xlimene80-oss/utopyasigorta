import React, { useState, useMemo } from 'react';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  RotateCcw,
  MessageCircle,
  ShieldCheck,
  TrendingUp,
  Baby,
  HeartPulse,
  Briefcase,
  ShieldAlert,
  Users,
  Wallet,
  Target,
  UserCheck,
} from 'lucide-react';
import { useSiteSettings, normalizeWhatsAppDigits } from '../context/SiteSettingsContext';

const STEPS = [
  {
    id: 'age',
    stepNo: 1,
    title: 'Yaş aralığınızı seçin',
    subtitle: 'Size ve bütçenize en uygun vade ve teminat yapısını belirleyelim.',
    icon: UserCheck,
    options: [
      { value: '18 yaş altı', label: '18 yaş altı', hint: 'Çocuk & eğitim başlangıcı' },
      { value: '18-34', label: '18 - 34 yaş', hint: 'Uzun vadeli büyüme avantajı' },
      { value: '35-44', label: '35 - 44 yaş', hint: 'Aile & birikim dengesi' },
      { value: '45-64', label: '45 - 64 yaş', hint: 'Emeklilik yakınlaşma planı' },
      { value: '65+', label: '65+ yaş', hint: 'Sağlık & güvence odaklı' },
    ],
  },
  {
    id: 'beneficiary',
    stepNo: 2,
    title: 'Kim faydalanacak?',
    subtitle: 'Planı öncelikli olarak kimin geleceği ve güvencesi için oluşturuyoruz?',
    icon: Users,
    options: [
      { value: 'Kendim', label: 'Kendim', hint: 'Bireysel planlama' },
      { value: 'Kendim ve Ailem', label: 'Kendim ve Ailem', hint: 'Aile boyu indirim & koruma' },
      { value: 'Sadece Çocuğum', label: 'Sadece Çocuğum', hint: '18 yaş altı özel plan' },
      { value: 'Çalışanlarım', label: 'Çalışanlarım', hint: 'Kurumsal grup çözümleri' },
      { value: 'Annem ve Babam', label: 'Annem ve Babam', hint: 'Ebeveyn güvence planı' },
    ],
  },
  {
    id: 'goal',
    stepNo: 3,
    title: 'Öncelikli hedefiniz nedir?',
    subtitle: 'Sizin için en önemli finansal önceliği işaretleyin.',
    icon: Target,
    options: [
      {
        value: 'Geleceğim için birikim yapmak',
        label: 'Geleceğim için birikim yapmak',
        hint: '%20 devlet katkısı & FonPro yönetimi',
      },
      {
        value: 'Çocuğuma rahat bir gelecek sunmak',
        label: 'Çocuğuma rahat bir gelecek sunmak',
        hint: 'Eğitim ve başlangıç fonu',
      },
      {
        value: 'Risklere karşı güvende hissetmek',
        label: 'Risklere karşı güvende hissetmek',
        hint: 'Hayat, sağlık ve kaza koruması',
      },
      {
        value: 'Hem birikim hem güvence',
        label: 'Hem birikim hem güvence',
        hint: 'Birikimli hayat + BES karması',
      },
    ],
  },
  {
    id: 'budget',
    stepNo: 4,
    title: 'Aylık planlanan tutar',
    subtitle: 'Rahatça ayırabileceğiniz aylık yaklaşık katkı / prim aralığı.',
    icon: Wallet,
    options: [
      { value: '1.500 - 3.000 TL', label: '1.500 - 3.000 TL', hint: 'Başlangıç planı' },
      { value: '3.000 - 6.000 TL', label: '3.000 - 6.000 TL', hint: 'Dengeli büyüme planı' },
      { value: '6.000 - 10.000 TL', label: '6.000 - 10.000 TL', hint: 'Güçlü birikim & vergi avantajı' },
      { value: '10.000 TL +', label: '10.000 TL +', hint: 'Yüksek katkı & maksimum fayda' },
    ],
  },
  {
    id: 'risk',
    stepNo: 5,
    title: 'Hazırlıklı olunmak istenen ek risk',
    subtitle: 'Beklenmedik durumlara karşı hangi ek güvence sizi daha rahat hissettirir?',
    icon: ShieldAlert,
    options: [
      {
        value: 'Düzenli gelir ihtiyacı',
        label: 'Düzenli gelir ihtiyacı',
        hint: 'Emeklilikte sürdürülebilir gelir',
      },
      {
        value: 'Ciddi hastalıklar',
        label: 'Ciddi hastalıklar',
        hint: 'Tamamlayıcı / Kritik hastalık güvencesi',
      },
      {
        value: 'Kaza riski',
        label: 'Kaza riski',
        hint: 'Ferdi kaza & tedavi desteği',
      },
      {
        value: 'Aileye gelecek güvencesi',
        label: 'Aileye gelecek güvencesi',
        hint: 'Vefat / yaşam standardı koruması',
      },
    ],
  },
];

function buildRecommendations(answers) {
  const recs = [];
  const addRec = (item) => {
    if (!recs.some((r) => r.id === item.id) && recs.length < 3) {
      recs.push(item);
    }
  };

  if (
    answers.age === '18 yaş altı' ||
    answers.beneficiary === 'Sadece Çocuğum' ||
    answers.goal === 'Çocuğuma rahat bir gelecek sunmak'
  ) {
    addRec({
      id: 'cocuk_bes',
      tab: 'cocuk_bes',
      badge: 'En Uygun Öneri',
      title: '18 Yaş Altı Çocuk BES',
      desc: 'Çocuğunuz adına bugünden ayrı %20 devlet katkılı birikim başlatın. FonPro ile üniversite ve iş hayatına güçlü bir birikimle adım atsın.',
      highlights: ['%20 Devlet Katkısı', 'Uzman Fon Yönetimi', 'Esnek Ödeme Seçeneği'],
      icon: Baby,
      accent: 'text-[#008C97] bg-[#E6F7F8] border-[#00A8B5]/25',
    });
  }

  if (answers.beneficiary === 'Çalışanlarım') {
    addRec({
      id: 'kurumsal',
      tab: 'kurumsal',
      badge: 'Kurumsal Çözüm',
      title: 'İşveren Grup Emeklilik & Sağlık',
      desc: 'Şirketinizde çalışan bağlılığını artırırken kurumlar vergisi avantajından yararlanın. Grup BES, OKS ve kurumsal sağlık çözümleri.',
      highlights: ['Kurumlar Vergisi Avantajı', 'Çalışan Sadakati', 'Özel Portföy Danışmanlığı'],
      icon: Briefcase,
      accent: 'text-[#0B1F41] bg-[#E7EEF8] border-[#0B1F41]/20',
    });
  }

  if (
    answers.goal === 'Geleceğim için birikim yapmak' ||
    answers.goal === 'Hem birikim hem güvence' ||
    answers.risk === 'Düzenli gelir ihtiyacı'
  ) {
    addRec({
      id: 'bes',
      tab: 'bes',
      badge: recs.length === 0 ? 'En Uygun Öneri' : 'Birikim Tavsiyesi',
      title: 'AgeSA Bireysel Emeklilik (BES) + FonPro',
      desc: 'Düzenli birikimlerinize %20 devlet katkısı ekleyin, FonPro uzman yönetimi ile piyasa koşullarına göre getirinizi aktif olarak optimize edin.',
      highlights: ['%20 Devlet Katkısı', 'Aktif Fon Dağılımı', 'Emeklilikte Düzenli Gelir'],
      icon: TrendingUp,
      accent: 'text-[#008C97] bg-[#E6F7F8] border-[#00A8B5]/25',
    });
  }

  if (
    answers.goal === 'Risklere karşı güvende hissetmek' ||
    answers.goal === 'Hem birikim hem güvence' ||
    answers.risk === 'Aileye gelecek güvencesi'
  ) {
    addRec({
      id: 'hayat',
      tab: 'hayat',
      badge: recs.length === 0 ? 'En Uygun Öneri' : 'Vergi Avantajlı',
      title: 'Hayata Yatırım / Vergi Avantajlı Hayat Sigortası',
      desc: 'Ailenizin yaşam standardını korurken gelir vergisi matrah indirimi avantajıyla primlerinizin önemli bir kısmını vergiden düşürün.',
      highlights: ['Vergi İndirimi Avantajı', 'Aile Finansal Koruması', 'Esnek Teminat Limiti'],
      icon: ShieldCheck,
      accent: 'text-[#E54826] bg-[#FFF1EE] border-[#FF5A36]/25',
    });
  }

  if (
    answers.risk === 'Ciddi hastalıklar' ||
    answers.beneficiary === 'Annem ve Babam' ||
    answers.beneficiary === 'Kendim ve Ailem' ||
    answers.age === '65+'
  ) {
    addRec({
      id: 'saglik',
      tab: 'saglik',
      badge: 'Sağlık Güvencesi',
      title: 'Tamamlayıcı Sağlık Sigortası (TSS)',
      desc: 'Geniş anlaşmalı özel hastanelerde SGK güvencenizi tamamlayın; muayene, tahlil ve yatarak tedavilerde fark ücreti ödemeyin.',
      highlights: ['Özel Hastane Ağı', 'Aile İndirim Fırsatı', 'Yatarak & Ayakta Teminat'],
      icon: HeartPulse,
      accent: 'text-[#008C97] bg-[#E6F7F8] border-[#00A8B5]/25',
    });
  }

  if (answers.risk === 'Kaza riski') {
    addRec({
      id: 'ferdi_kaza',
      tab: 'ferdi_kaza',
      badge: 'Ek Koruma',
      title: 'Ferdi Kaza Sigortası',
      desc: 'Günlük yaşamda ve seyahatlerde oluşabilecek beklenmedik kazalara karşı ekonomik, hızlı ve kapsamlı güvence sağlar.',
      highlights: ['7/24 Kaza Teminatı', 'Tedavi Masraf Desteği', 'Ekonomik Prim'],
      icon: ShieldAlert,
      accent: 'text-[#0B1F41] bg-[#E7EEF8] border-[#0B1F41]/20',
    });
  }

  // Ensure at least 2 recommendations
  if (recs.length < 2) {
    addRec({
      id: 'bes',
      tab: 'bes',
      badge: 'Popüler Plan',
      title: 'AgeSA Bireysel Emeklilik (BES)',
      desc: '%20 devlet katkısı ve uzman fon yönetimi ile geleceğinize bugünden güçlü bir birikim oluşturun.',
      highlights: ['%20 Devlet Katkısı', 'FonPro Desteği', 'Esnek Katkı Payı'],
      icon: TrendingUp,
      accent: 'text-[#008C97] bg-[#E6F7F8] border-[#00A8B5]/25',
    });
  }
  if (recs.length < 2) {
    addRec({
      id: 'hayat',
      tab: 'hayat',
      badge: 'Güvence Planı',
      title: 'Vergi Avantajlı Hayat Sigortası',
      desc: 'Kendinizi ve ailenizi güvence altına alırken ödediğiniz primlerde gelir vergisi avantajı elde edin.',
      highlights: ['Vergi Avantajı', 'Yüksek Teminat', 'Birebir Danışmanlık'],
      icon: ShieldCheck,
      accent: 'text-[#E54826] bg-[#FFF1EE] border-[#FF5A36]/25',
    });
  }

  return recs.slice(0, 3);
}

export default function ProductRecommendationWizard({ onRequestQuote }) {
  const { settings } = useSiteSettings();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({
    age: '',
    beneficiary: '',
    goal: '',
    budget: '',
    risk: '',
  });
  const [showResults, setShowResults] = useState(false);

  const step = STEPS[currentStep];
  const currentValue = step ? answers[step.id] : '';

  const recommendations = useMemo(() => buildRecommendations(answers), [answers]);

  const whatsappDigits =
    normalizeWhatsAppDigits(settings.whatsapp || settings.phone || '') || '905415078890';

  const handleSelectOption = (value) => {
    setAnswers((prev) => ({ ...prev, [step.id]: value }));
  };

  const handleNext = () => {
    if (!currentValue) return;
    if (currentStep < STEPS.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleBack = () => {
    if (showResults) {
      setShowResults(false);
    } else if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    setAnswers({ age: '', beneficiary: '', goal: '', budget: '', risk: '' });
    setCurrentStep(0);
    setShowResults(false);
  };

  const buildSummaryText = (recTitle = '') => {
    const recNames = recTitle || recommendations.map((r) => r.title).join(', ');
    return [
      'Merhaba Volkan Bey, "İhtiyacınıza En Uygun Çözümü Bulalım" testini tamamladım. Seçimlerim:',
      `• Yaş Aralığı: ${answers.age}`,
      `• Faydalanacak Kişi: ${answers.beneficiary}`,
      `• Öncelikli Hedef: ${answers.goal}`,
      `• Aylık Planlanan Tutar: ${answers.budget}`,
      `• Ek Risk Önceliği: ${answers.risk}`,
      `• Önerilen Plan: ${recNames}`,
      'Bu plan için özel teklif rica ediyorum.',
    ].join('\n');
  };

  const handleTransferToQuote = (rec) => {
    const note = buildSummaryText(rec?.title);
    if (onRequestQuote) {
      onRequestQuote(rec?.tab || 'bes', rec?.title || 'Kişisel Öneri Planı', {
        monthlyContribution: answers.budget,
        extraNote: note,
      });
    }
  };

  const handleWhatsAppSend = (rec) => {
    const msg = encodeURIComponent(buildSummaryText(rec?.title));
    window.open(`https://wa.me/${whatsappDigits}?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="urun-oneri-testi"
      className="scroll-mt-24 py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-[#F8FAFC] via-[#FFFFFF] to-[#F8FAFC] border-b border-border-subtle"
      aria-labelledby="wizard-title"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-9 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E6F7F8] border border-[#00A8B5]/30 text-xs font-bold text-[#008C97]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Kişiye Özel 5 Adımlı Analiz</span>
          </div>
          <h2
            id="wizard-title"
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B1F41] leading-tight"
          >
            İhtiyacınıza En Uygun Çözümü Birlikte Bulalım!
          </h2>
          <p className="text-sm sm:text-base text-[#475569]">
            5 kısa soruyu yanıtlayın, size en uygun AgeSA emeklilik, hayat ve sağlık planlarını
            anında listeleyelim.
          </p>
        </div>

        {/* Wizard Card */}
        <div className="bg-white rounded-3xl border border-[#E2E8F0] shadow-warm-lg overflow-hidden">
          {/* Top Accent Bar */}
          <div className="h-1.5 bg-gradient-to-r from-[#0B1F41] via-[#00A8B5] to-[#FF5A36]" />

          {/* 5-Step Progress Bar - Compact for 6.5" phones (375px-430px) */}
          <div className="px-4 py-4 sm:px-8 sm:py-5 bg-[#F8FAFC] border-b border-[#E2E8F0]">
            <div className="flex items-center justify-between max-w-md mx-auto">
              {STEPS.map((s, idx) => {
                const isCompleted = showResults || idx < currentStep;
                const isActive = !showResults && idx === currentStep;
                return (
                  <React.Fragment key={s.id}>
                    <button
                      type="button"
                      onClick={() => {
                        if (isCompleted || answers[s.id]) {
                          setShowResults(false);
                          setCurrentStep(idx);
                        }
                      }}
                      className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#00A8B5] text-white ring-4 ring-[#00A8B5]/20 shadow-sm'
                          : isCompleted
                          ? 'bg-[#0B1F41] text-white'
                          : 'bg-white text-[#64748B] border-2 border-[#CBD5E1]'
                      }`}
                      aria-label={`Adım ${s.stepNo}: ${s.title}`}
                    >
                      {isCompleted && !isActive ? <CheckCircle2 className="w-4 h-4" /> : s.stepNo}
                    </button>
                    {idx < STEPS.length - 1 && (
                      <div
                        className={`flex-1 h-1 mx-1.5 sm:mx-2.5 rounded-full transition-colors ${
                          showResults || idx < currentStep ? 'bg-[#00A8B5]' : 'bg-[#CBD5E1]'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
            <p className="text-center text-xs font-semibold text-[#475569] mt-2.5">
              {showResults
                ? 'Analiz Tamamlandı • Size Özel Öneriler'
                : `Adım ${currentStep + 1} / ${STEPS.length}: ${step.title}`}
            </p>
          </div>

          {/* Content Area */}
          <div className="p-4 sm:p-7 lg:p-8">
            {!showResults ? (
              <div className="space-y-6">
                <div className="space-y-1 text-center sm:text-left">
                  <h3 className="text-lg sm:text-2xl font-extrabold text-[#0B1F41]">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-[#475569]">{step.subtitle}</p>
                </div>

                {/* Options Grid: 1 col phone, 2 col tablet/desktop */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {step.options.map((opt) => {
                    const selected = currentValue === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => handleSelectOption(opt.value)}
                        className={`min-h-[56px] w-full text-left px-4 py-3.5 rounded-2xl border-2 transition-all flex items-center justify-between gap-3 cursor-pointer ${
                          selected
                            ? 'bg-[#E6F7F8] border-[#00A8B5] text-[#0B1F41] shadow-sm'
                            : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#0B1F41] hover:border-[#00A8B5]/60 hover:bg-white'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-bold leading-snug">{opt.label}</p>
                          <p className="text-xs text-[#64748B] mt-0.5">{opt.hint}</p>
                        </div>
                        <span
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                            selected
                              ? 'bg-[#00A8B5] border-[#00A8B5] text-white'
                              : 'border-[#CBD5E1] bg-white'
                          }`}
                        >
                          {selected && <CheckCircle2 className="w-4 h-4" />}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Navigation Controls - min 48px touch target */}
                <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-[#F1F5F9]">
                  <button
                    type="button"
                    onClick={handleBack}
                    disabled={currentStep === 0}
                    className={`min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-bold border transition-colors ${
                      currentStep === 0
                        ? 'opacity-40 cursor-not-allowed bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B]'
                        : 'bg-white border-[#CBD5E1] text-[#0B1F41] hover:border-[#0B1F41] cursor-pointer'
                    }`}
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Geri</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={!currentValue}
                    className={`min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl text-sm font-bold transition-all ${
                      currentValue
                        ? 'bg-[#FF5A36] hover:bg-[#E54826] text-white shadow-warm-md cursor-pointer'
                        : 'bg-[#CBD5E1] text-white cursor-not-allowed'
                    }`}
                  >
                    <span>
                      {currentStep === STEPS.length - 1 ? 'Önerilerimi Göster' : 'İleri'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Summary Chips */}
                <div className="flex flex-wrap items-center gap-2 p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                  <span className="text-xs font-bold text-[#0B1F41] mr-1">Seçimleriniz:</span>
                  {Object.values(answers).map((val, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-full bg-white border border-[#CBD5E1] text-[11px] font-semibold text-[#334155]"
                    >
                      {val}
                    </span>
                  ))}
                </div>

                {/* Recommended Products: 1 col phone, 2 cols tablet, 3 cols desktop */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {recommendations.map((rec) => {
                    const Icon = rec.icon;
                    return (
                      <div
                        key={rec.id}
                        className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#00A8B5] p-5 flex flex-col justify-between gap-4 transition-all shadow-warm-xs"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <div
                              className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${rec.accent}`}
                            >
                              <Icon className="w-5 h-5" />
                            </div>
                            <span className="px-2.5 py-1 rounded-full bg-[#0B1F41] text-white text-[10px] font-bold">
                              {rec.badge}
                            </span>
                          </div>
                          <h4 className="text-base font-extrabold text-[#0B1F41] leading-snug">
                            {rec.title}
                          </h4>
                          <p className="text-xs text-[#475569] leading-relaxed">{rec.desc}</p>
                          <ul className="space-y-1.5 pt-1">
                            {rec.highlights.map((h) => (
                              <li key={h} className="flex items-center gap-1.5 text-xs font-semibold text-[#0B1F41]">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#00A8B5] shrink-0" />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-2 pt-1">
                          <button
                            type="button"
                            onClick={() => handleTransferToQuote(rec)}
                            className="w-full min-h-[46px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#0B1F41] hover:bg-[#102A54] text-white text-xs font-bold transition-colors cursor-pointer"
                          >
                            <span>Teklif Formuna Aktar</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Primary CTA Bar */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-4 border-t border-[#E2E8F0]">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white border border-[#CBD5E1] text-sm font-bold text-[#0B1F41] hover:border-[#0B1F41] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Testi Yeniden Başlat</span>
                  </button>

                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleWhatsAppSend(recommendations[0])}
                      className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#00A8B5] hover:bg-[#008C97] text-white text-sm font-bold transition-colors cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp&apos;a Aktar</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleTransferToQuote(recommendations[0])}
                      className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#FF5A36] hover:bg-[#E54826] text-white text-sm font-bold shadow-warm-md transition-colors cursor-pointer"
                    >
                      <span>Bu Plan İçin Volkan Özkanlı&apos;dan Teklif Al</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
