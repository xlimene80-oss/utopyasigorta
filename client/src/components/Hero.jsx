import React, { useState, useEffect, useRef } from 'react';
import {
  ShieldCheck,
  Calculator,
  Phone,
  ArrowRight,
  Users,
  Award,
  TrendingUp,
  MapPin,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import Button from './ui/Button';
import { useSiteSettings, normalizeTelHref } from '../context/SiteSettingsContext';
import { siteConfig } from '../config/site';

export default function Hero({
  onOpenKvkk,
  onOpenCalculator,
  selectedQuote,
  onQuoteTabChange,
}) {
  const { settings } = useSiteSettings();
  const [showAssistant, setShowAssistant] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);

  const phone = (settings.phone || '0541 507 88 90').trim();
  const telHref = normalizeTelHref(phone);
  const whatsappDigits = (settings.whatsapp || '905415078890').toString().replace(/\D/g, '');
  const whatsappUrl = whatsappDigits
    ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
        'Merhaba Volkan Bey, web siteniz üzerinden ulaşıyorum. AgeSA BES, Hayat ve Sağlık ürünleri hakkında bilgi almak istiyorum.'
      )}`
    : '';
  const address = settings.address || siteConfig.contact.address || 'Mücahitler Mah. 52083 Nolu Sk. Yasem İş Merkezi No: 42/111 Şehitkamil / Gaziantep';
  const levhaNo = settings.seddkLevhaNo || 'G231116-BKID';
  const advisorName = settings.advisorName || 'Volkan Özkanlı';
  const advisorRole = settings.advisorRole || 'Finansal Danışman & Bireysel Emeklilik Uzman Fon Yöneticisi';

  // Auto-open welcome assistant after 1.5s
  useEffect(() => {
    const timer = setTimeout(() => setShowAssistant(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  // Animate stats on scroll into view
  const statsRef = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  const handleQuoteClick = () => {
    if (onOpenCalculator) onOpenCalculator();
  };

  const handleWhatsAppClick = (e) => {
    if (!whatsappUrl) return;
    e.preventDefault();
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCallClick = () => {
    if (telHref) window.location.href = `tel:${telHref}`;
  };

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] lg:min-h-[100vh] flex items-center overflow-hidden bg-gradient-to-br from-[#0B1F41] via-[#0F2A4A] to-[#004E5A] text-white"
      aria-labelledby="hero-title"
    >
      {/* Geometric Glow Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {/* Large radial glow - top right */}
        <div className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] rounded-full bg-[#00A8B5]/10 blur-[200px]" />
        {/* Medium glow - bottom left */}
        <div className="absolute -bottom-1/4 -left-1/4 w-[500px] h-[500px] rounded-full bg-[#FF5A36]/08 blur-[180px]" />
        {/* Central subtle glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#00A8B5]/05 blur-[250px]" />
        {/* Geometric accent lines */}
        <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 1440 900" preserveAspectRatio="none">
          <defs>
            <linearGradient id="gridGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00A8B5" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#00A8B5" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="1440" height="900" fill="url(#gridGradient)" />
          <g stroke="#00A8B5" strokeWidth="0.5" strokeOpacity="0.2">
            <line x1="0" y1="300" x2="1440" y2="300" />
            <line x1="0" y1="600" x2="1440" y2="600" />
            <line x1="400" y1="0" x2="400" y2="900" />
            <line x1="900" y1="0" x2="900" y2="900" />
          </g>
        </svg>
      </div>

      {/* Subtle noise texture overlay */}
      <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-[0.03] pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 lg:py-24 pb-24">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT COLUMN: Hero Copy & CTAs */}
          <div className="lg:col-span-7 space-y-8 relative z-10">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 text-sm font-semibold">
              <ShieldCheck className="w-5 h-5 text-[#00A8B5]" />
              <span>AgeSA Hayat ve Emeklilik Yetkili Acentesi</span>
            </div>

            {/* Main Headline - 2 lines on desktop to fit alongside the right card */}
            <h1
              id="hero-title"
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-[1.15] tracking-tight text-white max-w-full overflow-hidden"
            >
              <span className="block">
                Emekliliğiniz, Sağlığınız ve <span className="text-[#00A8B5]">Geleceğiniz</span> İçin
                Tek Adres:
              </span>
              <span className="block">
                <span className="text-[#FF5A36]">Volkan Özkanlı</span> Uzman Fon Yönetimiyle Büyüyor.
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="text-lg sm:text-xl text-white/85 leading-relaxed max-w-full overflow-hidden break-words">
              <strong className="text-white">%20 Devlet Katkısı</strong> ve
              <strong className="text-[#00A8B5]">FonPro Uzman Yönetimi</strong> avantajıyla
              Bireysel Emeklilik (BES) birikimlerinizi aktif büyütün. 18 yaş altı çocuklarınız için
              ayrı BES, vergi avantajlı hayat sigortası ve tamamlayıcı sağlık çözümlerinde
              <strong>birebir danışmanlık</strong> alın.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2">
              <Button
                variant="accent"
                size="lg"
                icon={ArrowRight}
                iconPosition="right"
                onClick={handleQuoteClick}
                className="min-w-[220px] justify-center shadow-warm-lg hover:shadow-[0_0_30px_rgba(255,90,54,0.4)] transition-all duration-300"
              >
                Hızlı Teklif &amp; Danışmanlık Al
              </Button>

              <Button
                variant="glass"
                size="lg"
                icon={Calculator}
                onClick={handleQuoteClick}
                className="min-w-[220px] justify-center border-white/20 hover:border-[#00A8B5]/50 transition-all duration-300"
              >
                BES Birikim Simülasyonu
              </Button>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleWhatsAppClick}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#00A8B5]/20 hover:bg-[#00A8B5]/30 backdrop-blur-sm border border-[#00A8B5]/30 text-white text-sm font-semibold transition-all duration-300 min-w-[200px]"
                >
                  <MessageCircle className="w-5 h-5 text-[#00A8B5]" />
                  <span>WhatsApp'tan Sor</span>
                </a>
              )}
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-white/15">
              <div className="flex items-center gap-2 text-white/70">
                <Award className="w-5 h-5 text-[#00A8B5]" />
                <span className="text-sm font-medium">TOBB Levha: <strong className="text-white font-mono">{levhaNo}</strong></span>
              </div>
              <div className="flex items-center gap-2 text-white/70">
                <Users className="w-5 h-5 text-[#00A8B5]" />
                <span className="text-sm font-medium">500+ <strong className="text-white">Mutlu Müşteri</strong></span>
              </div>
              <div className="flex items-center gap-2 text-white/70">
                <TrendingUp className="w-5 h-5 text-[#FF5A36]" />
                <span className="text-sm font-medium"><strong className="text-white">%20 Devlet Katkısı</strong> Garantili</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Glassmorphism Digital Business Card */}
          <div className="lg:col-span-5 relative z-10">
            <div
              ref={statsRef}
              className="relative rounded-3xl bg-white/5 backdrop-blur-xl border border-white/15 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] overflow-hidden min-h-[420px] lg:min-h-[500px]"
            >
              {/* Top accent bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#00A8B5] to-transparent" />

              {/* Card Content */}
              <div className="p-5 sm:p-7 space-y-5 relative">
                {/* Header: Advisor Identity */}
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl bg-gradient-to-br from-[#0B1F41] to-[#004E5A] flex items-center justify-center shrink-0 border border-white/10 shadow-lg">
                    <span className="text-2xl sm:text-3xl font-extrabold text-white">VÖ</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-[#00A8B5] uppercase tracking-wider">Yetkili Danışman</p>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">{advisorName}</h2>
                    <p className="text-sm text-white/70 mt-1 break-words whitespace-normal">{advisorRole}</p>
                    <div className="flex items-center gap-2 mt-2 text-xs text-white/60">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#00A8B5]" />
                      <span>AgeSA Hayat ve Emeklilik Yetkili Acentesi</span>
                    </div>
                  </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                {/* Stats Row */}
                <div className="grid grid-cols-3 gap-4 pt-2" role="list" aria-label="Danışmanlık istatistikleri">
                  <div className="text-center" role="listitem">
                    <div
                      className="text-3xl sm:text-4xl font-extrabold text-white transition-all duration-1000 ease-out"
                      style={{
                        opacity: statsVisible ? 1 : 0,
                        transform: statsVisible ? 'translateY(0)' : 'translateY(20px)',
                      }}
                    >
                      500+
                    </div>
                    <p className="text-xs text-white/60 mt-1">Müşteri</p>
                  </div>
                  <div className="text-center" role="listitem">
                    <div
                      className="text-3xl sm:text-4xl font-extrabold text-[#00A8B5] transition-all duration-1000 ease-out"
                      style={{
                        opacity: statsVisible ? 1 : 0,
                        transform: statsVisible ? 'translateY(0)' : 'translateY(20px)',
                        transitionDelay: '100ms',
                      }}
                    >
                      15+
                    </div>
                    <p className="text-xs text-white/60 mt-1">Yıl Deneyim</p>
                  </div>
                  <div className="text-center" role="listitem">
                    <div
                      className="text-3xl sm:text-4xl font-extrabold text-[#FF5A36] transition-all duration-1000 ease-out"
                      style={{
                        opacity: statsVisible ? 1 : 0,
                        transform: statsVisible ? 'translateY(0)' : 'translateY(20px)',
                        transitionDelay: '200ms',
                      }}
                    >
                      %20
                    </div>
                    <p className="text-xs text-white/60 mt-1">Devlet Katkısı</p>
                  </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                {/* Contact Info */}
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-[#00A8B5]/20 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-[#00A8B5]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-white/60 uppercase tracking-wider">Ofis Adresi</p>
                      <p className="text-sm text-white/90 break-words whitespace-normal">{address}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-[#FF5A36]/20 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-[#FF5A36]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-white/60 uppercase tracking-wider">Telefon</p>
                      <a href={`tel:${telHref}`} className="text-sm font-semibold text-white hover:text-[#00A8B5] transition-colors">
                        {phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-[#00A8B5]/20 flex items-center justify-center shrink-0">
                      <MessageCircle className="w-5 h-5 text-[#00A8B5]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-white/60 uppercase tracking-wider">WhatsApp</p>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={handleWhatsAppClick}
                        className="text-sm font-semibold text-white hover:text-[#00A8B5] transition-colors"
                      >
                        Hemen Yazışın
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-[#0B1F41]/50 flex items-center justify-center shrink-0 border border-white/10">
                      <Award className="w-5 h-5 text-[#FF5A36]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-white/60 uppercase tracking-wider">TOBB Levha</p>
                      <p className="text-sm font-mono font-semibold text-white">{levhaNo}</p>
                    </div>
                  </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                {/* Bottom Action Bar */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Button
                    variant="accent"
                    size="md"
                    icon={ArrowRight}
                    iconPosition="right"
                    onClick={handleQuoteClick}
                    className="flex-1 justify-center shadow-warm-md"
                  >
                    Teklif Talebi Oluştur
                  </Button>
                  <Button
                    variant="glass"
                    size="md"
                    icon={Phone}
                    onClick={handleCallClick}
                    className="flex-1 justify-center border-white/20"
                  >
                    Hemen Ara
                  </Button>
                </div>
              </div>

              {/* Corner decorative elements */}
              <div className="absolute top-4 right-4 w-24 h-24 border-t-2 border-r-2 border-white/10 rounded-tr-3xl" />
              <div className="absolute bottom-4 left-4 w-24 h-24 border-b-2 border-l-2 border-white/10 rounded-bl-3xl" />
            </div>

            {/* Floating Trust Badge */}
            <div className="absolute -bottom-6 -right-4 sm:-right-6 lg:-bottom-8 lg:-right-8 w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-gradient-to-br from-[#0B1F41] to-[#004E5A] flex items-center justify-center border-2 border-[#00A8B5]/30 shadow-[0_10px_40px_-10px_rgba(0,168,181,0.3)] animate-pulse-slow">
              <div className="text-center">
                <Sparkles className="w-7 h-7 sm:w-8 sm:h-8 text-[#00A8B5] mx-auto" />
                <p className="text-[9px] sm:text-[10px] font-bold text-white mt-1 leading-tight">AgeSA<br /><span className="text-[#00A8B5]">Yetkili</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-slow">
        <div className="w-10 h-16 rounded-full border-2 border-white/30 flex justify-center pt-3">
          <div className="w-1.5 h-1.5 rounded-full bg-white/60 animate-bounce" style={{ animationDuration: '1.5s' }} />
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