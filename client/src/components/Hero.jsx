import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Calculator,
  Stethoscope,
  ArrowRight,
  Users,
  Award,
  TrendingUp,
  MessageCircle,
} from 'lucide-react';
import Button from './ui/Button';
import { useSiteSettings } from '../context/SiteSettingsContext';
import HeroIllustration from './HeroIllustration';
import ServiceIllustrations from './ServiceIllustrations';

export default function Hero({ onOpenCalculator }) {
  const { settings } = useSiteSettings();
  const [showAssistant, setShowAssistant] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  const levhaNo = settings.seddkLevhaNo || 'G231116-BKID';

  // Auto-open welcome assistant after 1.5s
  useEffect(() => {
    const timer = setTimeout(() => setShowAssistant(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleQuoteClick = () => {
    if (onOpenCalculator) onOpenCalculator();
  };

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] lg:min-h-[100vh] flex items-center overflow-hidden bg-gradient-to-br from-[#F8FAFC] to-[#FFFFFF] text-black"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {/* Soft gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#F8FAFC] to-[#FFFFFF]" />
        {/* Subtle geometric accent */}
        <svg className="absolute inset-0 w-full h-full opacity-5" viewBox="0 0 1440 900" preserveAspectRatio="none">
          <defs>
            <linearGradient id="gridGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00A8B5" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#00A8B5" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="1440" height="900" fill="url(#gridGradient)" />
        </svg>
      </div>

      {/* Hero Illustration Component */}
      <HeroIllustration />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 lg:py-24 pb-24">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center justify-between">
          {/* LEFT COLUMN: Hero Copy & Branch Boxes */}
          <div className="lg:col-span-7 space-y-6 relative z-10">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0B1F41]/10 backdrop-blur-sm border border-[#0B1F41]/15 text-sm font-semibold text-[#0B1F41]">
              <ShieldCheck className="w-5 h-5 text-[#00A8B5]" />
              <span>AgeSA Hayat ve Emeklilik Yetkili Acentesi</span>
            </div>

            {/* Main Headline - 36-42px in #0B1F41, max 2 lines */}
            <h1
              id="hero-title"
              className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.2] tracking-tight text-[#0B1F41] max-w-full overflow-hidden break-words"
            >
              <span className="block">
                Emekliliğiniz, Sağlığınız ve <span className="text-[#00A8B5]">Geleceğiniz</span> İçin
                Tek Adres:
              </span>
              <span className="block text-sm text-[#475569] leading-relaxed">
                %20 Devlet Katkısı ve Uzman Fon Yönetimi ile Bireysel Emeklilik (BES) birikimlerinizi
                aktif büyütün. 18 yaş altı çocuklarınız için ayrı BES, vergi avantajlı hayat sigortası
                ve tamamlayıcı sağlık çözümlerinde birebir danışmanlık alın.
              </span>
            </h1>

            {/* Branch Boxes - 4 compact cards */}
            <div className="grid grid-cols-2 gap-4 pt-6 md:grid-cols-4">
              <div
                className="flex flex-col gap-2 rounded-xl bg-white backdrop-blur-sm border border-[#E5E7EB] py-3 px-4 hover:bg-[#F8FAFC] transition-colors cursor-pointer shadow-sm"
                style={{ minHeight: '120px' }}
              >
                <ShieldCheck className="w-5 h-5 text-[#00A8B5] shrink-0" />
                <p className="text-xs font-medium text-[#00A8B5] uppercase tracking-wider">Bireysel Emeklilik</p>
                <p className="text-xs text-[#475569]">Vergi avantajlı birikim</p>
              </div>
              <div
                className="flex flex-col gap-2 rounded-xl bg-white backdrop-blur-sm border border-[#E5E7EB] py-3 px-4 hover:bg-[#F8FAFC] transition-colors cursor-pointer shadow-sm"
                style={{ minHeight: '120px' }}
              >
                <Calculator className="w-5 h-5 text-[#00A8B5] shrink-0" />
                <p className="text-xs font-medium text-[#00A8B5] uppercase tracking-wider">Hayat Sigortası</p>
                <p className="text-xs text-[#475569]">Birebir koruma</p>
              </div>
              <div
                className="flex flex-col gap-2 rounded-xl bg-white backdrop-blur-sm border border-[#E5E7EB] py-3 px-4 hover:bg-[#F8FAFC] transition-colors cursor-pointer shadow-sm"
                style={{ minHeight: '120px' }}
              >
                <Stethoscope className="w-5 h-5 text-[#00A8B5] shrink-0" />
                <p className="text-xs font-medium text-[#00A8B5] uppercase tracking-wider">Sağlık</p>
                <p className="text-xs text-[#475569]">Tamamlayıcı sağlık</p>
              </div>
              <div
                className="flex flex-col gap-2 rounded-xl bg-white backdrop-blur-sm border border-[#E5E7EB] py-3 px-4 hover:bg-[#F8FAFC] transition-colors cursor-pointer shadow-sm"
                style={{ minHeight: '120px' }}
              >
                <ShieldCheck className="w-5 h-5 text-[#FF5A36] shrink-0" />
                <p className="text-xs font-medium text-[#FF5A36] uppercase tracking-wider">Kasko &amp; Trafik</p>
                <p className="text-xs text-[#475569]">Araç koruması</p>
              </div>
            </div>

            {/* Trust Bar */}
            <div className="flex items-center gap-3 pt-4 border-t border-[#E5E7EB] flex-wrap">
              <div className="flex items-center gap-2 text-[#475569] text-xs font-medium">
                <Award className="w-4 h-4 text-[#00A8B5]" />
                <span>TOBB Levha: <strong className="text-[#0B1F41] font-mono">{levhaNo}</strong></span>
              </div>
              <div className="flex items-center gap-2 text-[#475569] text-xs font-medium">
                <Users className="w-4 h-4 text-[#00A8B5]" />
                <span>15+ Yıl Deneyim</span>
              </div>
              <div className="flex items-center gap-2 text-[#475569] text-xs font-medium">
                <TrendingUp className="w-4 h-4 text-[#FF5A36]" />
                <span><strong className="text-[#0B1F41]">%20</strong> Devlet Katkısı Garantili</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Hızlı Teklif & Planlama Card */}
          <div className="lg:col-span-5 flex flex-col lg:flex-row gap-8 relative z-10">
            {/* Illustration */}
            <div className="lg:w-1/3 flex justify-center">
              <ServiceIllustrations />
            </div>

            {/* Planlama Card */}
            <div className="lg:w-2/5 flex flex-col gap-6">
              {/* Card Header */}
              <div
                className="relative rounded-2xl bg-white backdrop-blur-sm border border-[#E5E7EB] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.15)] overflow-hidden min-h-[360px] lg:min-h-[380px]"
              >
                {/* Top accent */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#00A8B5] to-transparent" />

                {/* Card Content */}
                <div className="p-6 sm:p-8 flex flex-col lg:flex-row gap-6 lg:gap-8 h-full">
                  {/* Left: Tab Navigation */}
                  <div className="flex flex-col lg:flex-row gap-2 lg:gap-1 overflow-x-auto pb-2 lg:p-0">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveTab(0)}
                      className={`flex-1 rounded-xl px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                        activeTab === 0
                          ? 'text-[#00A8B5] border-[#00A8B5]'
                          : 'text-[#0B1F41] border-transparent hover:text-[#00A8B5] hover:border-[#00A8B5]'
                      }`}
                    >
                      BES Planı
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveTab(1)}
                      className={`flex-1 rounded-xl px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                        activeTab === 1
                          ? 'text-[#00A8B5] border-[#00A8B5]'
                          : 'text-[#0B1F41] border-transparent hover:text-[#00A8B5] hover:border-[#00A8B5]'
                      }`}
                    >
                      Hayat Sigortası
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveTab(2)}
                      className={`flex-1 rounded-xl px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                        activeTab === 2
                          ? 'text-[#00A8B5] border-[#00A8B5]'
                          : 'text-[#0B1F41] border-transparent hover:text-[#00A8B5] hover:border-[#00A8B5]'
                      }`}
                    >
                      Sağlık
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveTab(3)}
                      className={`flex-1 rounded-xl px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                        activeTab === 3
                          ? 'text-[#00A8B5] border-[#00A8B5]'
                          : 'text-[#0B1F41] border-transparent hover:text-[#00A8B5] hover:border-[#00A8B5]'
                      }`}
                    >
                      Araç/Konut
                    </Button>
                  </div>

                  {/* Right: Tab Content */}
                  <div className="flex-1 pt-4">
                    {/* BES Planı Tab */}
                    <div data-tab-content-0 className={`space-y-4 ${activeTab !== 0 ? 'hidden' : ''}`}>
                      <h3 className="text-lg font-bold text-[#0B1F41]">BES Planı</h3>
                      <p className="text-sm text-[#475569]">
                        %20 Devlet katkısı ile BES açarak geleceğinizi planlayın. Vergi avantajlı
                        birikim seçenekleri ile esnek ödeme planları.
                      </p>
                      <Button
                        variant="accent"
                        size="sm"
                        onClick={handleQuoteClick}
                        className="w-auto px-4 py-2 rounded-xl text-sm font-bold text-white bg-[#FF5A36] hover:bg-[#E54826] transition-colors"
                      >
                        Ücretsiz Teklif Al
                      </Button>
                    </div>

                    {/* Hayat Sigortası Tab */}
                    <div data-tab-content-1 className={`space-y-4 ${activeTab !== 1 ? 'hidden' : ''}`}>
                      <h3 className="text-lg font-bold text-[#0B1F41]">Hayat Sigortası</h3>
                      <p className="text-sm text-[#475569]">
                        Birebir koruma ve %20 devlet destekli Hayat Sigortası seçenekleri. Yaşam
                        garantisi ve ekstra avantajlar.
                      </p>
                      <Button
                        variant="accent"
                        size="sm"
                        onClick={handleQuoteClick}
                        className="w-auto px-4 py-2 rounded-xl text-sm font-bold text-white bg-[#FF5A36] hover:bg-[#E54826] transition-colors"
                      >
                        Ücretsiz Teklif Al
                      </Button>
                    </div>

                    {/* Sağlık Tab */}
                    <div data-tab-content-2 className={`space-y-4 ${activeTab !== 2 ? 'hidden' : ''}`}>
                      <h3 className="text-lg font-bold text-[#0B1F41]">Sağlık</h3>
                      <p className="text-sm text-[#475569]">
                        Tamamlayıcı sağlık çözümleri ve hastane avantajları. Aile sağlığı ve kronik
                        hastalıklar için kapsamlı güvence.
                      </p>
                      <Button
                        variant="accent"
                        size="sm"
                        onClick={handleQuoteClick}
                        className="w-auto px-4 py-2 rounded-xl text-sm font-bold text-white bg-[#FF5A36] hover:bg-[#E54826] transition-colors"
                      >
                        Ücretsiz Teklif Al
                      </Button>
                    </div>

                    {/* Araç/Konut Tab */}
                    <div data-tab-content-3 className={`space-y-4 ${activeTab !== 3 ? 'hidden' : ''}`}>
                      <h3 className="text-lg font-bold text-[#0B1F41]">Araç/Konut</h3>
                      <p className="text-sm text-[#475569]">
                        Araç sigortası ve konut/kredi güvenliği. %20 devlet destekli ürünler ve
                        esnek ödeme planları.
                      </p>
                      <Button
                        variant="accent"
                        size="sm"
                        onClick={handleQuoteClick}
                        className="w-auto px-4 py-2 rounded-xl text-sm font-bold text-white bg-[#FF5A36] hover:bg-[#E54826] transition-colors"
                      >
                        Ücretsiz Teklif Al
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-slow">
          <div className="w-10 h-16 rounded-full border-2 border-[#0B1F41]/30 flex justify-center pt-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#0B1F41]/60 animate-bounce" style={{ animationDuration: '1.5s' }} />
          </div>
        </div>

        {/* Welcome Assistant Widget - Auto opens after 1.5s */}
        {showAssistant && (
          <WelcomeAssistant
            onClose={() => setShowAssistant(false)}
            onOpenCalculator={onOpenCalculator}
            onOpenQuote={handleQuoteClick}
            className="z-50"
          />
        )}
      </div>
    </section>
  );
}

/* Welcome Assistant Component */
function WelcomeAssistant({ onClose, onOpenCalculator, onOpenQuote, className = '' }) {
  const [step, setStep] = useState(0);
  const steps = [
    {
      title: 'Hoş Geldiniz!',
      message: 'Ben Volkan Özkanlı, AgeSA Yetkili Acentesi. Size en uygun BES, hayat ve sağlık çözümlerini bulmak için buradayım. Nasıl yardımcı olabilirim?',
      actions: [
        { label: 'BES Birikim Simülasyonu', icon: Calculator, action: onOpenCalculator, variant: 'primary' },
        { label: 'Çocuğuma BES Açmak İstiyorum', icon: Users, action: () => { onOpenQuote(); setStep(1); }, variant: 'secondary' },
        { label: 'WhatsApp\'tan Hızlı Sor', icon: MessageCircle, action: () => window.open(`https://wa.me/905415078890`, '_blank'), variant: 'glass' },
      ],
    },
    {
      title: 'Harika Bir Karar!',
      message: '18 yaş altı çocuklarınız için ayrı %20 devlet katkılı BES açmak, onların geleceği için yapabileceğiniz en değerli yatırımdır. Hemen başlayalım mı?',
      actions: [
        { label: 'Hızlı Teklif Formunu Aç', icon: ArrowRight, action: onOpenQuote, variant: 'primary' },
        { label: 'WhatsApp\'tan Detaylı Sor', icon: MessageCircle, action: () => window.open(`https://wa.me/905415078890?text=${encodeURIComponent('Merhaba Volkan Bey, çocuğum için 18 yaş altı BES açmak istiyorum, detaylı bilgi rica ediyorum.')}`, '_blank'), variant: 'glass' },
      ],
    },
  ];

  return (
    <div
      className={`fixed bottom-6 right-6 lg:bottom-8 lg:right-8 z-50 animate-slide-up ${className}`}
      role="dialog"
      aria-label="Hoş Geldiniz Asistanı"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-sm bg-white rounded-2xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-[#0B1F41] to-[#102A54] text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
              <span className="text-xl font-extrabold">VÖ</span>
            </div>
            <div>
              <p className="font-semibold text-sm">Volkan Özkanlı</p>
              <p className="text-[11px] text-white/70">Finansal Danışman & BES Uzmanı</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            aria-label="Kapat"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4">
          <div className="space-y-2">
            <p className="text-lg font-bold text-[#0B1F41]">{steps[step].title}</p>
            <p className="text-sm text-[#475569] leading-relaxed">{steps[step].message}</p>
          </div>

          <div className="space-y-2 pt-2">
            {steps[step].actions.map((action, idx) => (
              <button
                key={idx}
                onClick={() => { action.action(); if (action.variant !== 'glass') onClose(); }}
                className={`w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 min-h-[48px] ${
                  action.variant === 'primary'
                    ? 'bg-[#FF5A36] text-white hover:bg-[#E54826] shadow-warm-md'
                  : action.variant === 'secondary'
                    ? 'bg-[#0B1F41] text-white hover:bg-[#102A54] shadow-warm-md'
                    : 'bg-[#F8FAFC] text-[#0B1F41] border border-gray-200 hover:bg-[#E6F7F8] hover:border-[#00A8B5]/30'
                }`}
              >
                <action.icon className="w-5 h-5" />
                <span>{action.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}