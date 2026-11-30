import React from 'react';
import { Award, ShieldCheck, Zap, MapPin, Users, CalendarCheck } from 'lucide-react';
import { siteConfig } from '../config/site';

export default function TrustBanner() {
  const rawBadges = [];

  // Badge 1: Allianz Sigorta Yetkili Acentesi
  if (siteConfig.agency?.authorizedAgency || siteConfig.credentials?.seddkLevhaNo) {
    rawBadges.push({
      icon: Award,
      title: siteConfig.agency?.authorizedAgency || 'Yetkili Sigorta Acentesi',
      desc: siteConfig.credentials?.seddkLevhaNo
        ? `SEDDK Levha No: ${siteConfig.credentials.seddkLevhaNo}`
        : 'Allianz güvencesiyle uzman acentelik hizmeti',
      badgeColor: 'text-brand-primary bg-brand-primary-light',
    });
  }

  // Badge 2: Müşteri Sayısı (Sadece doğrulanmış veri varsa gösterilir)
  if (siteConfig.stats?.customerCount) {
    rawBadges.push({
      icon: Users,
      title: `${siteConfig.stats.customerCount} ${siteConfig.stats.customerLabel || 'Mutlu Müşteri'}`,
      desc: 'Bireysel ve kurumsal güvenilir danışmanlık',
      badgeColor: 'text-brand-primary bg-brand-primary-light',
    });
  }

  // Badge 3: Tecrübe Yılı (Sadece doğrulanmış veri varsa gösterilir)
  if (siteConfig.stats?.experienceYears) {
    rawBadges.push({
      icon: CalendarCheck,
      title: siteConfig.stats.experienceYears,
      desc: siteConfig.stats.experienceDesc || 'Kesintisiz profesyonel hizmet',
      badgeColor: 'text-brand-primary bg-brand-primary-light',
    });
  }

  // Badge 4: Hasar Anında Birebir Destek
  rawBadges.push({
    icon: ShieldCheck,
    title: 'Hasar Anında Birebir Destek',
    desc: 'Dosya takibi, eksper ve çekici sürecinde yanınızdayız',
    badgeColor: 'text-brand-primary bg-brand-primary-light',
  });

  // Badge 5: Hızlı ve Güvenilir Danışmanlık
  if (siteConfig.stats?.quickResponseTime) {
    rawBadges.push({
      icon: Zap,
      title: siteConfig.stats.quickResponseTime,
      desc: 'İhtiyacınıza en uygun poliçe ve doğru teminatlar',
      badgeColor: 'text-brand-primary bg-brand-primary-light',
    });
  }

  // Badge 6: Yerel & Ulaşılabilir Ofis
  if (siteConfig.contact?.city) {
    rawBadges.push({
      icon: MapPin,
      title: `${siteConfig.contact.city} / ${siteConfig.contact.district || 'Şehitkamil'}`,
      desc: 'Ofisimizde yüz yüze veya telefonla anında danışmanlık',
      badgeColor: 'text-brand-primary bg-brand-primary-light',
    });
  }

  if (rawBadges.length === 0) {
    return null;
  }

  const gridColsClass =
    rawBadges.length === 1
      ? 'grid-cols-1'
      : rawBadges.length === 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : rawBadges.length === 3
      ? 'grid-cols-1 sm:grid-cols-3'
      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

  return (
    <div className="w-full pb-12 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-surface-white rounded-2xl md:rounded-3xl border border-border-subtle p-4 sm:p-6 lg:p-8 shadow-warm-sm">
          <div className={`grid ${gridColsClass} gap-6 lg:gap-8 divide-y sm:divide-y-0 lg:divide-x divide-border-subtle/80`}>
            {rawBadges.map((badge, idx) => {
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
