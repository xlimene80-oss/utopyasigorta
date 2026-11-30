import React from 'react';
import { Award, Users, CalendarCheck, Zap } from 'lucide-react';

export default function TrustBanner() {
  const trustBadges = [
    {
      icon: Award,
      title: 'Yetkili Sigorta Acentesi',
      desc: 'SEDDK & TOBB Levha Kayıtlı Resmi Acente',
      badgeColor: 'text-brand-primary bg-brand-primary-light',
    },
    {
      icon: Users,
      title: '14.500+ Mutlu Müşteri',
      desc: 'Bireysel ve kurumsal güvenilir danışmanlık',
      badgeColor: 'text-brand-accent bg-brand-accent-light',
    },
    {
      icon: CalendarCheck,
      title: '16 Yıllık Tecrübe',
      desc: '2008 yılından bu yana kesintisiz hizmet',
      badgeColor: 'text-brand-primary bg-brand-primary-light',
    },
    {
      icon: Zap,
      title: '5 Dakikada Hızlı Dönüş',
      desc: 'Bekletmeden en avantajlı karşılaştırmalar',
      badgeColor: 'text-brand-accent bg-brand-accent-light',
    },
  ];

  return (
    <div className="w-full pb-12 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-surface-white rounded-2xl md:rounded-3xl border border-border-subtle p-4 sm:p-6 lg:p-8 shadow-warm-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 divide-y sm:divide-y-0 lg:divide-x divide-border-subtle/80">
            {trustBadges.map((badge, idx) => {
              const Icon = badge.icon;
              return (
                <div
                  key={idx}
                  className={`flex items-start gap-4 ${idx !== 0 ? 'pt-5 sm:pt-0 lg:pl-6' : ''}`}
                >
                  <div
                    className={`w-12 h-12 rounded-2xl ${badge.badgeColor} flex items-center justify-center shrink-0 border border-current/10`}
                  >
                    <Icon className="w-6 h-6 stroke-[2]" />
                  </div>
                  <div className="space-y-0.5 text-left">
                    <h3 className="font-serif font-bold text-dark text-base tracking-tight">
                      {badge.title}
                    </h3>
                    <p className="text-xs text-dark-muted font-normal leading-relaxed">
                      {badge.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
