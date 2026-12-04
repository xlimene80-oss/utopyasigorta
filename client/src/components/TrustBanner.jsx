import React from 'react';
import { Award, ShieldCheck, Zap, MapPin } from 'lucide-react';
import { useSiteSettings } from '../context/SiteSettingsContext';

export default function TrustBanner() {
  const { settings } = useSiteSettings();

  const levhaNo = (settings.seddkLevhaNo || '').trim();
  const agentCode = (settings.allianzAgentCode || '').trim();
  const city = (settings.city || '').trim();
  const district = (settings.district || '').trim();

  const badges = [
    {
      icon: Award,
      title: 'Allianz Sigorta A.Ş. & Allianz Yaşam ve Emeklilik A.Ş.',
      desc: levhaNo
        ? `SEDDK Levha No: ${levhaNo}${agentCode ? ` • Bayi Kodu: ${agentCode}` : ''}`
        : agentCode
        ? `Allianz Yetkili Acentesi • Bayi Kodu: ${agentCode}`
        : 'Allianz Yetkili Acentesi güvencesiyle profesyonel hizmet',
    },
    {
      icon: ShieldCheck,
      title: 'Hasar Anında Birebir Destek',
      desc: 'Dosya açılışı, eksper, yetkili servis ve çekici sürecinde yanınızdayız',
    },
    {
      icon: Zap,
      title: 'Hızlı ve Şeffaf Teklif Süreci',
      desc: 'İhtiyacınıza en uygun Allianz teminatlarını dakikalar içinde sunuyoruz',
    },
  ];

  if (city) {
    badges.push({
      icon: MapPin,
      title: district ? `${city} / ${district}` : city,
      desc: 'Yüz yüze ofis danışmanlığı ve Türkiye geneli online poliçe hizmeti',
    });
  }

  return (
    <div className="w-full py-10 bg-[#FFFFFF] border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            badges.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
          } gap-4 sm:gap-5`}
        >
          {badges.map((badge, idx) => {
            const Icon = badge.icon;
            return (
              <div
                key={idx}
                className="bg-[#F4F7FA] rounded-2xl border border-border-subtle p-4 sm:p-5 flex items-start gap-3.5 hover:border-[#003781]/35 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] text-[#003781] flex items-center justify-center shrink-0 border border-[#003781]/20">
                  <Icon className="w-5 h-5 stroke-[2]" />
                </div>
                <div className="space-y-0.5 text-left">
                  <h3 className="font-bold text-[#003781] text-sm tracking-tight leading-snug">
                    {badge.title}
                  </h3>
                  <p className="text-xs text-[#414141] leading-relaxed">{badge.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
