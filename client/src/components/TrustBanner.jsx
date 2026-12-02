import React from 'react';
import { Award, ShieldCheck, Zap, MapPin, Users, CalendarCheck } from 'lucide-react';
import { siteConfig } from '../config/site';

export default function TrustBanner() {
  const rawBadges = [];

  if (siteConfig.agency?.authorizedAgency || siteConfig.credentials?.seddkLevhaNo) {
    rawBadges.push({
      icon: Award,
      title: siteConfig.agency?.authorizedAgency || 'Yetkili Sigorta Acentesi',
      desc: siteConfig.credentials?.seddkLevhaNo
        ? `SEDDK Levha No: ${siteConfig.credentials.seddkLevhaNo}`
        : 'Allianz güvencesiyle uzman acentelik hizmeti',
    });
  }

  if (siteConfig.stats?.customerCount) {
    rawBadges.push({
      icon: Users,
      title: `${siteConfig.stats.customerCount} ${siteConfig.stats.customerLabel || 'Mutlu Müşteri'}`,
      desc: 'Bireysel ve kurumsal güvenilir danışmanlık',
    });
  }

  if (siteConfig.stats?.experienceYears) {
    rawBadges.push({
      icon: CalendarCheck,
      title: `${siteConfig.stats.experienceYears} ${siteConfig.stats.experienceDesc || 'Yıl Tecrübe'}`,
      desc: 'Kesintisiz profesyonel sigorta danışmanlığı',
    });
  }

  rawBadges.push({
    icon: ShieldCheck,
    title: 'Hasar Anında Birebir Destek',
    desc: 'Dosya takibi, eksper ve çekici sürecinde yanınızdayız',
  });

  if (siteConfig.stats?.quickResponseTime) {
    rawBadges.push({
      icon: Zap,
      title: siteConfig.stats.quickResponseTime,
      desc: 'İhtiyacınıza en uygun poliçe ve doğru teminatlar',
    });
  }

  if (siteConfig.contact?.city) {
    rawBadges.push({
      icon: MapPin,
      title: `${siteConfig.contact.city} / ${siteConfig.contact.district || 'Şehitkamil'}`,
      desc: 'Ofisimizde yüz yüze veya telefonla anında danışmanlık',
    });
  }

  if (rawBadges.length === 0) return null;

  return (
    <div className="w-full pb-12 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {rawBadges.map((badge, idx) => {
            const Icon = badge.icon;
            return (
              <div
                key={idx}
                className="bg-surface-white rounded-2xl border border-border-subtle p-4 sm:p-5 shadow-warm-sm flex items-start gap-4 hover:border-brand-primary/30 transition-colors"
              >
                <div className="w-11 h-11 rounded-2xl bg-brand-primary-light text-brand-primary flex items-center justify-center shrink-0 border border-brand-primary/15">
                  <Icon className="w-5 h-5 stroke-[2]" />
                </div>
                <div className="space-y-0.5 text-left">
                  <h3 className="font-serif font-bold text-dark text-sm sm:text-base tracking-tight">
                    {badge.title}
                  </h3>
                  <p className="text-xs text-dark-muted leading-relaxed">{badge.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
