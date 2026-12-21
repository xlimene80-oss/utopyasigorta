import React, { useState, useMemo } from 'react';
import { Calculator, TrendingUp, ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import { useSiteSettings, normalizeWhatsAppDigits } from '../context/SiteSettingsContext';

export default function BesSimulationSection({ onOpenCalculator, onRequestQuote }) {
  const { settings } = useSiteSettings();
  const [monthlyAmount, setMonthlyAmount] = useState(3500);
  const [durationYears, setDurationYears] = useState(10);
  const [fundProfile, setFundProfile] = useState('dengeli');

  const simulation = useMemo(() => {
    const monthly = Math.max(500, Number(monthlyAmount) || 0);
    const years = Math.max(1, Number(durationYears) || 1);
    const months = years * 12;
    const annualRealRate =
      fundProfile === 'dinamik' ? 0.095 : fundProfile === 'dengeli' ? 0.068 : 0.042;
    const monthlyRate = annualRealRate / 12;

    const totalPrincipal = monthly * months;
    const stateContribution = Math.round(totalPrincipal * 0.2);

    let accUser = 0;
    let accState = 0;
    for (let m = 0; m < months; m += 1) {
      accUser = (accUser + monthly) * (1 + monthlyRate);
      accState = (accState + monthly * 0.2) * (1 + monthlyRate * 0.65);
    }

    const totalEstimated = Math.round(accUser + accState);
    const fundGain = Math.max(0, totalEstimated - totalPrincipal - stateContribution);

    return { totalPrincipal, stateContribution, fundGain, totalEstimated };
  }, [monthlyAmount, durationYears, fundProfile]);

  const formatTL = (v) => `${Number(v || 0).toLocaleString('tr-TR')} TL`;
  const whatsappDigits =
    normalizeWhatsAppDigits(settings.whatsapp || settings.phone || '') || '905415078890';

  const handleWhatsApp = () => {
    const msg = encodeURIComponent(
      `Merhaba Volkan Bey, BES simülasyonunda aylık ${formatTL(monthlyAmount)} (${durationYears} yıl, ${fundProfile} fon profili) ile tahmini ${formatTL(simulation.totalEstimated)} birikim hesapladım. Detaylı bilgi alabilir miyim?`
    );
    window.open(`https://wa.me/${whatsappDigits}?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="bes-simulasyonu"
      className="scroll-mt-24 py-12 sm:py-16 bg-white border-b border-border-subtle"
      aria-labelledby="bes-sim-title"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#0B1F41] via-[#102A54] to-[#005866] text-white p-5 sm:p-8 lg:p-10 shadow-warm-xl overflow-hidden relative">
          <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#00A8B5]/20 blur-3xl pointer-events-none" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
            {/* Left Controls */}
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#7CE7EF] text-xs font-bold">
                <Calculator className="w-3.5 h-3.5" />
                <span>BES Simülasyonu • %20 Devlet Katkılı</span>
              </div>

              <div className="space-y-2">
                <h2
                  id="bes-sim-title"
                  className="text-2xl sm:text-3xl font-extrabold leading-tight text-white"
                >
                  Aylık Katkınız Gelecekte Ne Kadara Ulaşır?
                </h2>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  Tahmini katkı payı, süre ve FonPro risk profilinizi seçerek devlet katkılı
                  birikim projeksiyonunuzu anında görün.
                </p>
              </div>

              {/* Monthly Slider */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-white/80 font-medium">Aylık Katkı Payı</span>
                  <span className="font-extrabold text-[#7CE7EF]">{formatTL(monthlyAmount)}</span>
                </div>
                <input
                  type="range"
                  min={1500}
                  max={25000}
                  step={500}
                  value={monthlyAmount}
                  onChange={(e) => setMonthlyAmount(Number(e.target.value))}
                  className="w-full accent-[#00A8B5] h-2 bg-white/20 rounded-lg cursor-pointer"
                  aria-label="Aylık katkı payı"
                />
              </div>

              {/* Duration Slider */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-white/80 font-medium">Birikim Süresi</span>
                  <span className="font-extrabold text-[#7CE7EF]">{durationYears} Yıl</span>
                </div>
                <input
                  type="range"
                  min={3}
                  max={30}
                  step={1}
                  value={durationYears}
                  onChange={(e) => setDurationYears(Number(e.target.value))}
                  className="w-full accent-[#FF5A36] h-2 bg-white/20 rounded-lg cursor-pointer"
                  aria-label="Birikim süresi"
                />
              </div>

              {/* Risk Profile Buttons */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'muhafazakar', label: 'Temkinli' },
                  { id: 'dengeli', label: 'Dengeli' },
                  { id: 'dinamik', label: 'Dinamik' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFundProfile(item.id)}
                    className={`min-h-[44px] rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      fundProfile === item.id
                        ? 'bg-[#00A8B5] border-[#00A8B5] text-white'
                        : 'bg-white/10 border-white/20 text-white/85 hover:bg-white/20'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Results Card */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-white text-[#0B1F41] p-5 sm:p-6 shadow-xl space-y-5">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                    Tahmini Toplam Birikim
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E6F7F8] text-[#008C97] text-[11px] font-bold">
                    <TrendingUp className="w-3.5 h-3.5" />
                    FonPro Reel Projeksiyon
                  </span>
                </div>

                <p className="text-3xl sm:text-4xl font-extrabold text-[#0B1F41] tracking-tight">
                  {formatTL(simulation.totalEstimated)}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3">
                    <p className="text-[11px] text-[#64748B] font-medium">Kendi Katkınız</p>
                    <p className="text-sm font-extrabold text-[#0B1F41] mt-0.5">
                      {formatTL(simulation.totalPrincipal)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#E6F7F8] border border-[#00A8B5]/25 p-3">
                    <p className="text-[11px] text-[#008C97] font-semibold">%20 Devlet Katkısı</p>
                    <p className="text-sm font-extrabold text-[#008C97] mt-0.5">
                      {formatTL(simulation.stateContribution)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#FFF1EE] border border-[#FF5A36]/25 p-3">
                    <p className="text-[11px] text-[#E54826] font-semibold">Tahmini Fon Getirisi</p>
                    <p className="text-sm font-extrabold text-[#E54826] mt-0.5">
                      {formatTL(simulation.fundGain)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      onRequestQuote &&
                      onRequestQuote('bes', 'BES Birikim Planı', {
                        monthlyContribution: `${monthlyAmount} TL`,
                        extraNote: `BES Simülasyonu: ${durationYears} yıl, ${fundProfile} fon profili, tahmini birikim ${formatTL(simulation.totalEstimated)}`,
                      })
                    }
                    className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#FF5A36] hover:bg-[#E54826] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    <span>Teklif Formuna Aktar</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleWhatsApp}
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#00A8B5] hover:bg-[#008C97] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </button>
                  {onOpenCalculator && (
                    <button
                      type="button"
                      onClick={onOpenCalculator}
                      className="min-h-[48px] inline-flex items-center justify-center gap-1.5 px-3.5 py-3 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-bold text-[#0B1F41] hover:border-[#00A8B5] transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#00A8B5]" />
                      <span>Detaylı</span>
                    </button>
                  )}
                </div>
                <p className="text-[11px] text-[#64748B] leading-snug">
                  * Gösterilen rakamlar bilgilendirme amaçlı tahmini reel projeksiyon değerleridir;
                  kesin getiri taahhüdü içermez.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
