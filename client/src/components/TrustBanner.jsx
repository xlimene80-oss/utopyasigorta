import React from 'react';
import { Award, TrendingUp, ShieldCheck, MapPin } from 'lucide-react';
import { useSiteSettings } from '../context/SiteSettingsContext';

export default function TrustBanner() {
  const { settings } = useSiteSettings();

  const levhaNo = (settings.seddkLevhaNo || 'G231116-BKID').trim();
  const city = (settings.city || 'Gaziantep').trim();
  const district = (settings.district || 'Şehitkamil').trim();

  const badges = [
    {
      icon: Award,
      title: 'AgeSA Hayat ve Emeklilik Yetkili Acentesi',
      desc: levhaNo
        ? `TOBB Levha Kayıt No: ${levhaNo} • Resmi yetkili acente güvencesi`
        : 'AgeSA Hayat ve Emeklilik A.Ş. yetkili acente güvencesi',
      iconStyle: 'bg-[#E7EEF8] text-[#0B1F41] border-[#0B1F41]/15',
    },
    {
      icon: TrendingUp,
      title: '%20 Devlet Katkısı & FonPro Uzmanlığı',
      desc: 'BES ve Çocuk BES birikimlerinizde uzman fon yönetimi ile aktif performans takibi',
      iconStyle: 'bg-[#E6F7F8] text-[#008C97] border-[#00A8B5]/25',
    },
    {
      icon: ShieldCheck,
      title: 'Vergi Avantajlı Hayat & Sağlık Planları',
      desc: 'Gelir vergisi matrah indirimi sağlayan hayat sigortaları ve geniş anlaşmalı TSS ağı',
      iconStyle: 'bg-[#FFF1EE] text-[#E54826] border-[#FF5A36]/25',
    },
    {
      icon: MapPin,
      title: district && city ? `${district} / ${city}` : city || 'Gaziantep',
      desc: 'Yasem İş Merkezi ofisimizde yüz yüze ve Türkiye geneli hızlı online danışmanlık',
      iconStyle: 'bg-[#E6F7F8] text-[#008C97] border-[#00A8B5]/25',
    },
  ];

  return (
    <div className="w-full py-8 sm:py-10 bg-[#FFFFFF] border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {badges.map((badge, idx) => {
            const Icon = badge.icon;
            return (
              <div
                key={idx}
                className="bg-[#F8FAFC] rounded-2xl border border-border-subtle p-4 sm:p-5 flex items-start gap-3.5 hover:border-[#00A8B5]/45 hover:bg-white transition-all shadow-warm-xs"
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${badge.iconStyle}`}
                >
                  <Icon className="w-5 h-5 stroke-[2]" />
                </div>
                <div className="space-y-0.5 text-left">
                  <h3 className="font-bold text-[#0B1F41] text-sm tracking-tight leading-snug">
                    {badge.title}
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">{badge.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
