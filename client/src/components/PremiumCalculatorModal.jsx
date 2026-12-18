import React, { useState, useEffect, useMemo } from 'react';
import {
  Calculator,
  TrendingUp,
  Baby,
  ShieldCheck,
  ArrowRight,
  X,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { useSiteSettings, normalizeWhatsAppDigits } from '../context/SiteSettingsContext';

export default function PremiumCalculatorModal({ isOpen, onClose, onRequestExactQuote }) {
  const { settings } = useSiteSettings();
  const [planTab, setPlanTab] = useState('bes'); // 'bes' | 'cocuk_bes' | 'hayat'
  const [monthlyAmount, setMonthlyAmount] = useState(3500);
  const [durationYears, setDurationYears] = useState(10);
  const [fundProfile, setFundProfile] = useState('dengeli'); // 'muhafazakar' | 'dengeli' | 'dinamik'
  const [taxBracket, setTaxBracket] = useState(27);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const simulation = useMemo(() => {
    const monthly = Math.max(500, Number(monthlyAmount) || 0);
    const years = Math.max(1, Number(durationYears) || 1);
    const months = years * 12;

    if (planTab === 'hayat') {
      const annualPremium = monthly * 12;
      const annualTaxRefund = Math.round(annualPremium * (Number(taxBracket) / 100));
      const netMonthlyCost = Math.max(0, Math.round(monthly - annualTaxRefund / 12));
      const totalPaid = annualPremium * years;
      const totalTaxAdvantage = annualTaxRefund * years;
      return {
        totalPaid,
        annualTaxRefund,
        netMonthlyCost,
        totalTaxAdvantage,
      };
    }

    // BES & Çocuk BES (%20 Devlet Katkısı + FonPro tahmini reel büyüme)
    const annualRealRate =
      fundProfile === 'dinamik' ? 0.095 : fundProfile === 'dengeli' ? 0.068 : 0.042;
    const monthlyRate = annualRealRate / 12;

    const totalPrincipal = monthly * months;
    const stateContributionPrincipal = Math.round(totalPrincipal * 0.2);

    let accumulatedUser = 0;
    let accumulatedState = 0;
    for (let m = 0; m < months; m += 1) {
      accumulatedUser = (accumulatedUser + monthly) * (1 + monthlyRate);
      accumulatedState = (accumulatedState + monthly * 0.2) * (1 + monthlyRate * 0.65);
    }

    const totalEstimated = Math.round(accumulatedUser + accumulatedState);
    const estimatedFundGain = Math.max(
      0,
      totalEstimated - totalPrincipal - stateContributionPrincipal
    );

    return {
      totalPrincipal,
      stateContributionPrincipal,
      estimatedFundGain,
      totalEstimated,
    };
  }, [planTab, monthlyAmount, durationYears, fundProfile, taxBracket]);

  if (!isOpen) return null;

  const whatsappDigits =
    normalizeWhatsAppDigits(settings.whatsapp || settings.phone || '') || '905415078890';

  const formatTL = (val) => `${Number(val || 0).toLocaleString('tr-TR')} TL`;

  const planLabels = {
    bes: 'AgeSA Bireysel Emeklilik (BES)',
    cocuk_bes: '18 Yaş Altı Çocuğuma BES',
    hayat: 'Vergi Avantajlı Hayat Sigortası',
  };

  const fundLabels = {
    muhafazakar: 'Temkinli / Kıymetli Maden & Sabit Getiri',
    dengeli: 'Dengeli / FonPro Aktif Dağılım',
    dinamik: 'Dinamik / Altın, Hisse & Büyüme Odaklı',
  };

  const buildWhatsAppUrl = () => {
    const summary =
      planTab === 'hayat'
        ? `Merhaba Volkan Bey, web sitenizdeki simülatörde aylık ${formatTL(
            monthlyAmount
          )} (%${taxBracket} vergi dilimi, net maliyet ~${formatTL(
            simulation.netMonthlyCost
          )}/ay) Vergi Avantajlı Hayat Sigortası hesaplaması yaptım. Detaylı teklif rica ediyorum.`
        : `Merhaba Volkan Bey, web sitenizdeki BES simülatöründe "${
            planLabels[planTab]
          }" için aylık ${formatTL(monthlyAmount)} (${durationYears} yıl, ${
            fundLabels[fundProfile]
          }) hesaplaması yaptım. %20 devlet katkısı ve FonPro fon dağılımı için görüşmek istiyorum.`;
    return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(summary)}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1F41]/65 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-[#FFFFFF] rounded-3xl shadow-warm-xl max-w-2xl w-full border border-border-subtle overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#0B1F41] text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-xl bg-[#00A8B5]/20 flex items-center justify-center text-[#7CE7EF] border border-[#00A8B5]/35">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight">
                AgeSA BES (%20 Devlet Katkısı) & Vergi Avantajı Simülatörü
              </h2>
              <p className="text-xs text-white/80">
                Aylık bütçenize göre devlet katkısı, fon büyümesi ve vergi iadesini inceleyin
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Plan Switcher */}
        <div className="bg-[#F8FAFC] p-3 border-b border-border-subtle grid grid-cols-3 gap-2">
          {[
            { id: 'bes', label: 'Bireysel BES', icon: TrendingUp },
            { id: 'cocuk_bes', label: 'Çocuğuma BES', icon: Baby },
            { id: 'hayat', label: 'Vergi Avantajlı Hayat', icon: ShieldCheck },
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = planTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPlanTab(tab.id)}
                className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#0B1F41] text-white shadow-warm-xs'
                    : 'bg-[#FFFFFF] text-[#334155] hover:text-[#0B1F41] border border-border-subtle'
                }`}
              >
                <Icon className={`w-4 h-4 ${isSelected ? 'text-[#00A8B5]' : ''}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Simulator Body */}
        <div className="p-6 sm:p-7 overflow-y-auto flex-1 text-left space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Monthly Contribution */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-[#0B1F41]">
                  {planTab === 'hayat' ? 'Aylık Hayat Sigortası Primi' : 'Aylık BES Katkı Payı'}
                </label>
                <span className="font-mono text-sm font-extrabold text-[#008C97]">
                  {formatTL(monthlyAmount)}
                </span>
              </div>
              <input
                type="range"
                min={1000}
                max={25000}
                step={500}
                value={monthlyAmount}
                onChange={(e) => setMonthlyAmount(Number(e.target.value))}
                className="w-full accent-[#00A8B5] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#64748B]">
                <span>1.000 TL</span>
                <span>10.000 TL</span>
                <span>25.000 TL</span>
              </div>
            </div>

            {/* Duration Years */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-[#0B1F41]">Planlanan Süre</label>
                <span className="font-mono text-sm font-extrabold text-[#0B1F41]">
                  {durationYears} Yıl
                </span>
              </div>
              <input
                type="range"
                min={3}
                max={20}
                step={1}
                value={durationYears}
                onChange={(e) => setDurationYears(Number(e.target.value))}
                className="w-full accent-[#0B1F41] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#64748B]">
                <span>3 Yıl</span>
                <span>10 Yıl</span>
                <span>20 Yıl</span>
              </div>
            </div>
          </div>

          {planTab !== 'hayat' ? (
            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#0B1F41]">
                Fon Yönetim Stratejisi (FonPro & Uzman Danışmanlık)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'muhafazakar', title: 'Temkinli', sub: 'Sabit & Altın Ağırlıklı' },
                  { id: 'dengeli', title: 'Dengeli (Önerilen)', sub: 'FonPro Aktif Sepet' },
                  { id: 'dinamik', title: 'Dinamik Büyüme', sub: 'Altın, Hisse & Döviz Fonları' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFundProfile(opt.id)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      fundProfile === opt.id
                        ? 'bg-[#E6F7F8] border-[#00A8B5] text-[#0B1F41]'
                        : 'bg-[#F8FAFC] border-border-subtle text-[#475569] hover:bg-white'
                    }`}
                  >
                    <p className="text-xs font-bold">{opt.title}</p>
                    <p className="text-[11px] opacity-80 mt-0.5">{opt.sub}</p>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#0B1F41]">
                Gelir Vergisi Diliminiz
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[15, 20, 27, 35].map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => setTaxBracket(rate)}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                      taxBracket === rate
                        ? 'bg-[#E6F7F8] border-[#00A8B5] text-[#0B1F41]'
                        : 'bg-[#F8FAFC] border-border-subtle text-[#475569]'
                    }`}
                  >
                    %{rate} Dilim
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Results Summary Card */}
          {planTab !== 'hayat' ? (
            <div className="rounded-2xl bg-gradient-to-br from-[#0B1F41] to-[#102A54] text-white p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7CE7EF]">
                  <Sparkles className="w-3.5 h-3.5 text-[#00A8B5]" />
                  <span>{durationYears} Yıl Sonu Tahmini Toplam Birikim (Bugünkü Değerle)</span>
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#00A8B5]/20 border border-[#00A8B5]/35 text-[11px] font-bold text-[#7CE7EF]">
                  +%20 Devlet Katkısı
                </span>
              </div>

              <div className="font-mono text-2xl sm:text-3xl font-extrabold text-white">
                {formatTL(simulation.totalEstimated)}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-white/15 text-xs">
                <div>
                  <span className="text-white/70 block">Sizin Ödediğiniz Ana Para</span>
                  <strong className="font-mono text-sm text-white">
                    {formatTL(simulation.totalPrincipal)}
                  </strong>
                </div>
                <div>
                  <span className="text-white/70 block">%20 Devlet Katkısı</span>
                  <strong className="font-mono text-sm text-[#7CE7EF]">
                    +{formatTL(simulation.stateContributionPrincipal)}
                  </strong>
                </div>
                <div>
                  <span className="text-white/70 block">Tahmini Reel Fon Getirisi</span>
                  <strong className="font-mono text-sm text-[#FF9B85]">
                    +{formatTL(simulation.estimatedFundGain)}
                  </strong>
                </div>
              </div>

              <p className="text-[11px] text-white/65 leading-snug">
                * Hesaplama bilgilendirme amaçlıdır; devlet katkısı yıllık brüt asgari ücret üst
                limitine ve hak ediş sürelerine tabidir.
              </p>
            </div>
          ) : (
            <div className="rounded-2xl bg-gradient-to-br from-[#0B1F41] to-[#102A54] text-white p-5 sm:p-6 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7CE7EF]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#00A8B5]" />
                <span>Vergi İndirimi Sonrası Net Aylık Maliyetiniz</span>
              </span>

              <div className="font-mono text-2xl sm:text-3xl font-extrabold text-white">
                {formatTL(simulation.netMonthlyCost)} / Ay
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-white/15 text-xs">
                <div>
                  <span className="text-white/70 block">Yıllık Vergi İadesi Avantajı</span>
                  <strong className="font-mono text-sm text-[#7CE7EF]">
                    {formatTL(simulation.annualTaxRefund)}
                  </strong>
                </div>
                <div>
                  <span className="text-white/70 block">{durationYears} Yıllık Toplam Vergi Avantajı</span>
                  <strong className="font-mono text-sm text-[#FF9B85]">
                    {formatTL(simulation.totalTaxAdvantage)}
                  </strong>
                </div>
                <div>
                  <span className="text-white/70 block">Toplam Ödenen Prim</span>
                  <strong className="font-mono text-sm text-white">
                    {formatTL(simulation.totalPaid)}
                  </strong>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#FF5A36] hover:bg-[#E54826] text-white text-xs sm:text-sm font-bold shadow-warm-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Bu Planı WhatsApp&apos;tan İste</span>
            </a>

            <button
              type="button"
              onClick={() => {
                if (onRequestExactQuote) {
                  onRequestExactQuote(
                    planTab,
                    `${planLabels[planTab]} (Aylık ${formatTL(monthlyAmount)})`,
                    { monthlyBudget: `${monthlyAmount} TL` }
                  );
                } else {
                  onClose();
                }
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#0B1F41] hover:bg-[#102A54] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              <span>Teklif Formuna Aktar</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="bg-[#F8FAFC] px-6 py-3.5 border-t border-border-subtle flex items-center justify-between text-xs text-[#64748B]">
          <span>Volkan Özkanlı Sigorta Aracılık Hizmetleri • AgeSA Yetkili Acentesi</span>
          <button
            type="button"
            onClick={onClose}
            className="font-bold text-[#0B1F41] hover:text-[#008C97] cursor-pointer"
          >
            Kapat
          </button>
        </div>
      </div>
    </div>
  );
}
