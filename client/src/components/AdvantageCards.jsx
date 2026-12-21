import React from 'react';
import { Brain, Users, TrendingUp, Clock, CheckCircle2 } from 'lucide-react';

export default function AdvantageCards() {
  const advantages = [
    {
      icon: Brain,
      accent: 'bg-[#E6F7F8] text-[#008C97] border-[#00A8B5]/25',
      title: 'Aktif Fon Yönetimi',
      subtitle: 'FonPro Uzman Takibi',
      description:
        'Birikimleriniz piyasa koşullarına göre düzenli izlenir; risk profilinize uygun fon dağılımlarıyla büyütülür.',
      point: 'Şeffaf performans raporu',
    },
    {
      icon: Users,
      accent: 'bg-[#FFF1EE] text-[#E54826] border-[#FF5A36]/25',
      title: 'Birebir Danışmanlık',
      subtitle: 'Size Özel Planlama',
      description:
        'Volkan Özkanlı ile yüz yüze veya online görüşerek hedeflerinize ve bütçenize en uygun planı birlikte oluşturun.',
      point: 'Yıllık portföy gözden geçirme',
    },
    {
      icon: TrendingUp,
      accent: 'bg-[#E7EEF8] text-[#0B1F41] border-[#0B1F41]/20',
      title: '%20 Devlet Katkısı',
      subtitle: 'BES & Çocuk BES Avantajı',
      description:
        'Düzenli katkı paylarınıza %20 devlet katkısı eklenir; hayat sigortalarında gelir vergisi indirimi avantajı sağlanır.',
      point: 'Otomatik devlet katkısı',
    },
    {
      icon: Clock,
      accent: 'bg-[#E6F7F8] text-[#008C97] border-[#00A8B5]/25',
      title: 'Hızlı Destek Hattı',
      subtitle: 'Sürekli Yanınızdayız',
      description:
        'Poliçe tesliminden fon değişikliğine ve sağlık provizyon desteğine kadar WhatsApp ve telefonla hızlı iletişim.',
      point: 'Doğrudan danışman erişimi',
    },
  ];

  return (
    <section
      id="avantajlar"
      className="py-10 sm:py-12 bg-[#F8FAFC] border-b border-border-subtle"
      aria-labelledby="advantages-title"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-7 space-y-1.5">
          <h2
            id="advantages-title"
            className="text-xl sm:text-2xl font-extrabold text-[#0B1F41]"
          >
            Kompakt Acente <span className="text-[#00A8B5]">Avantajlarımız</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#475569]">
            AgeSA Yetkili Acentesi olarak şeffaf, ulaşılabilir ve sonuç odaklı danışmanlık.
          </p>
        </div>

        {/* Compact Light Cards: 1 col phone, 2 cols tablet, 4 cols desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {advantages.map((adv) => {
            const Icon = adv.icon;
            return (
              <article
                key={adv.title}
                className="bg-white rounded-2xl border border-[#E2E8F0] hover:border-[#00A8B5]/50 p-4 sm:p-5 flex flex-col gap-2.5 shadow-warm-xs hover:shadow-warm-sm transition-all text-left"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${adv.accent}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-extrabold text-[#0B1F41] leading-tight">
                      {adv.title}
                    </h3>
                    <p className="text-[11px] font-semibold text-[#008C97] truncate">
                      {adv.subtitle}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-[#475569] leading-relaxed flex-1">
                  {adv.description}
                </p>
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#0B1F41] pt-1 border-t border-[#F1F5F9]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#00A8B5] shrink-0" />
                  <span>{adv.point}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
