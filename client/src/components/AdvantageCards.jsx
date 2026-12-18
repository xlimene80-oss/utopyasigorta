import React from 'react';
import {
  ShieldCheck,
  Users,
  TrendingUp,
  Clock,
  Sparkles,
  ArrowRight,
  Award,
  Brain,
  HeartPulse,
  Target,
} from 'lucide-react';
import { useSiteSettings } from '../context/SiteSettingsContext';

export default function AdvantageCards() {
  const { settings } = useSiteSettings();

  const advantages = [
    {
      icon: Brain,
      iconBg: 'from-[#00A8B5]/10 to-[#00A8B5]/5',
      iconColor: 'text-[#00A8B5]',
      title: 'Aktif Fon Yönetimi',
      subtitle: 'FonPro Uzman Yönetimi',
      description:
        'Birikimleriniz AgesA\'nın deneyimli fon yöneticileri tarafından piyasa koşullarına göre aktif yönetilir. Risk dengeli, getiri odaklı portföy stratejileriyle emekliliğiniz büyür.',
      highlights: ['Günlük piyasa takibi', 'Otomatik yeniden dengelenme', 'Şeffaf performans raporu'],
      ctaText: 'Fon Performanslarını İncele',
      gradient: 'from-[#0B1F41]/95 to-[#0F2A4A]/95',
      borderColor: 'border-[#00A8B5]/20',
      hoverBorderColor: 'hover:border-[#00A8B5]/40',
    },
    {
      icon: Users,
      iconBg: 'from-[#FF5A36]/10 to-[#FF5A36]/5',
      iconColor: 'text-[#FF5A36]',
      title: 'Birebir Danışmanlık',
      subtitle: 'Sadece Size Özel Plan',
      description:
        'Volkan Özkanlı ile face-to-face (yüz yüze) veya video call üzerinden yaşamanıza, hedeflerinize ve bütçenize özel emeklilik & sigorta yol haritası çizin. Komisyon odaklı değil, siz odaklı.',
      highlights: ['Yaşam döngüsü analizi', 'Yıllık portföy görüşmesi', '7/24 WhatsApp destek hattı'],
      ctaText: 'Randevu Talep Et',
      gradient: 'from-[#0B1F41]/95 to-[#1A2E52]/95',
      borderColor: 'border-[#FF5A36]/20',
      hoverBorderColor: 'hover:border-[#FF5A36]/40',
    },
    {
      icon: TrendingUp,
      iconBg: 'from-[#22C55E]/10 to-[#22C55E]/5',
      iconColor: 'text-[#22C55E]',
      title: '%20 Devlet Katkısı',
      subtitle: 'Yıllık 7.500 TL\'ye Kadar',
      description:
        'Bireysel Emeklilik Sistemi\'nde (BES) yaptığınız her birikime devlet %20 katkı sağlar. Yıllık brüt asgari ücretin %25\'i kadar (2024: ~7.500 TL) kazanç doğrudan birikiminize yatırılır.',
      highlights: ['Otomatik yatırım', 'Vergi tevkifatı avantajı', 'İşveren katkısı ayrı'],
      ctaText: 'Katkı Hesapla',
      gradient: 'from-[#0B1F41]/95 to-[#0F3D3A]/95',
      borderColor: 'border-[#22C55E]/20',
      hoverBorderColor: 'hover:border-[#22C55E]/40',
    },
    {
      icon: Clock,
      iconBg: 'from-[#8B5CF6]/10 to-[#8B5CF6]/5',
      iconColor: 'text-[#8B5CF6]',
      title: '7/24 Müşteri Desteği',
      subtitle: 'Sürekli Yanınızdayız',
      description:
        'Soru, değişiklik, hasar bildirimi veya acil destek ihtiyacında WhatsApp, telefon veya e-posta ile ulaşın. Poliçe tesliminden fon değişikliklerine kadar her süreçte profesyonel destek.',
      highlights: ['WhatsApp anlık yanıt', 'Hasar/şikayet yönetimi', 'Yıllık poliçe gözden geçirme'],
      ctaText: 'WhatsApp\'tan Başlat',
      gradient: 'from-[#0B1F41]/95 to-[#1E1B3A]/95',
      borderColor: 'border-[#8B5CF6]/20',
      hoverBorderColor: 'hover:border-[#8B5CF6]/40',
    },
  ];

  return (
    <section
      id="avantajlar"
      className="relative w-full py-16 lg:py-24 bg-[#F8FAFC]"
      aria-labelledby="advantages-title"
    >
      {/* Background glow accents */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-1/4 w-[400px] h-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00A8B5]/5 blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] -translate-x-1/2 translate-y-1/2 rounded-full bg-[#FF5A36]/5 blur-[150px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00A8B5]/10 text-[#00A8B5] text-sm font-semibold mb-5">
            <Sparkles className="w-4 h-4" />
            <span>Volkan Özkanlı Farkı</span>
          </div>
          <h2
            id="advantages-title"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B1F41] leading-tight mb-5"
          >
            Neden <span className="text-[#00A8B5]">500+ Müşteri</span> Bize Güveniyor?
          </h2>
          <p className="text-lg text-[#475569] leading-relaxed">
            AgeSA Yetkili Acentesi olarak sunduğumuz 4 temel avantajla emekliliğinizi, sağlığınızı ve
            geleceğinizi koruyun. Her müşterimiz için özel çözüm, şeffaf süreç ve sürekli destek.
          </p>
        </div>

        {/* Advantage Cards Grid: 1 col phone → 2 cols 7" tablet → 3 cols 10" tablet & desktop */}
        <div className="grid grid-cols-1 min-[600px]:grid-cols-2 lg:grid-cols-3 gap-6">
          {advantages.map((adv, index) => (
            <article
              key={adv.title}
              className={`
                relative group rounded-3xl p-6 sm:p-8
                bg-gradient-to-br ${adv.gradient}
                backdrop-blur-xl border ${adv.borderColor} ${adv.hoverBorderColor}
                shadow-[0_4px_20px_-4px_rgba(0,0,0,0.08)]
                hover:shadow-[0_20px_40px_-12px_rgba(0,0,0,0.12)]
                transition-all duration-500 ease-out
                flex flex-col h-full
              `}
              style={{
                transitionDelay: `${index * 100}ms`,
              }}
            >
              {/* Icon Badge */}
              <div
                className={`
                  w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mb-6
                  bg-gradient-to-br ${adv.iconBg}
                  border border-current/10
                  transition-all duration-300
                  group-hover:scale-110 group-hover:shadow-lg
                `}
              >
                <adv.icon className={`w-7 h-7 sm:w-8 sm:h-8 ${adv.iconColor}`} aria-hidden="true" />
              </div>

              {/* Content */}
              <div className="flex-1 flex flex-col">
                <div className="mb-4">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
                    {adv.title}
                  </h3>
                  <p className="text-sm font-semibold text-white/70">{adv.subtitle}</p>
                </div>

                <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-5 flex-1">
                  {adv.description}
                </p>

                {/* Highlights */}
                <ul className="space-y-2.5 mb-6" role="list">
                  {adv.highlights.map((highlight, hi) => (
                    <li key={hi} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 mt-2 rounded-full bg-white/30 flex-shrink-0" />
                      <span className="text-white/90 text-sm leading-relaxed">{highlight}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  className={`
                    w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl
                    bg-white/10 hover:bg-white/20 backdrop-blur-sm
                    border border-white/15 hover:border-white/30
                    text-white font-semibold text-sm
                    transition-all duration-300
                    group-hover:shadow-[0_8px_24px_-8px_rgba(255,255,255,0.15)]
                  `}
                >
                  <span>{adv.ctaText}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>

              {/* Corner accents */}
              <div className="absolute top-4 right-4 w-12 h-12 border-t border-r border-white/10 rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-4 left-4 w-12 h-12 border-b border-l border-white/10 rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Subtle shine sweep */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-700 pointer-events-none" />
            </article>
          ))}
        </div>

        {/* Bottom CTA Bar */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 px-8 py-5 rounded-2xl bg-gradient-to-r from-[#0B1F41] to-[#102A54] border border-[#00A8B5]/30 shadow-[0_10px_40px_-10px_rgba(11,31,65,0.4)]">
            <ShieldCheck className="w-6 h-6 text-[#00A8B5] flex-shrink-0" />
            <div className="text-left">
              <p className="text-white font-bold text-base">AgeSA Yetkili Acentesi Güvencesi</p>
              <p className="text-white/70 text-sm mt-0.5">TOBB Levha: {(settings.seddkLevhaNo || 'G231116-BKID').trim()} • 15+ Yıl Deneyim • 500+ Mutlu Müşteri</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}