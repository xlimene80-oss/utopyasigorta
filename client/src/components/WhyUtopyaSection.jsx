import React from 'react';
import {
  UserCheck,
  Scale,
  HeartHandshake,
  FileCheck2,
  PhoneCall,
  Sparkles,
  ArrowRight,
  Award,
} from 'lucide-react';
import Card from './ui/Card';
import { useSiteSettings, normalizeTelHref } from '../context/SiteSettingsContext';

export default function WhyUtopyaSection({ onScrollToQuote }) {
  const { settings } = useSiteSettings();
  const phone = (settings.phone || '').trim();
  const telHref = normalizeTelHref(phone);
  const hasPhone = Boolean(phone && telHref);

  const levhaNo = (settings.seddkLevhaNo || '').trim();
  const agentCode = (settings.allianzAgentCode || '').trim();
  const segemStaff = Array.isArray(settings.segemStaff)
    ? settings.segemStaff.filter((s) => s.fullName || s.segemNo)
    : [];
  const hasCorporateBadges = Boolean(levhaNo || agentCode || segemStaff.length > 0);

  const pillars = [
    {
      icon: UserCheck,
      title: 'Karşınızda Daima Gerçek Bir Danışman',
      subtitle: 'Sesli yanıt labirenti yok',
      description:
        'Poliçenizi tanıyan, hasar veya yenileme ihtiyacınızda size birebir eşlik eden yetkili acente ekibine doğrudan ulaşırsınız.',
      tag: 'Kişisel İletişim',
    },
    {
      icon: Scale,
      title: 'İhtiyacınıza Özel Doğru Teminat',
      subtitle: 'Gereksiz prim ve eksik kloz yok',
      description:
        'Allianz Sigorta A.Ş. ve Allianz Yaşam ve Emeklilik A.Ş. ürün ailesi içinde sadece ihtiyacınız olan teminatları bütçenize uygun şekilde yapılandırırız.',
      tag: 'Uzman Danışmanlık',
    },
    {
      icon: HeartHandshake,
      title: 'Hasar Anında Birebir Yanınızdayız',
      subtitle: 'Evrak ve takip stresi yaşamazsınız',
      description:
        'Kaza tutanağından eksper raporuna, çekici ve servis koordinasyonundan tazminat ödemesine kadar tüm hasar sürecini sizinle birlikte takip ederiz.',
      tag: '7/24 Hasar Desteği',
    },
    {
      icon: FileCheck2,
      title: 'Sürprizsiz, Şeffaf ve Açık Poliçeler',
      subtitle: 'Küçük yazılar ve gizli klozlar yok',
      description:
        'Poliçenizin neleri kapsadığını ve muafiyet şartlarını yalın bir dille açıklarız; beklenmedik durumlarda sürpriz yaşamamanızı sağlarız.',
      tag: 'Şeffaf Rehberlik',
    },
  ];

  const handleActionClick = (e) => {
    if (hasPhone) return;
    e.preventDefault();
    if (onScrollToQuote) {
      onScrollToQuote();
    } else {
      const el = document.getElementById('teklif-al');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="neden-utopya"
      className="py-14 md:py-20 bg-[#FFFFFF] border-b border-border-subtle relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl space-y-3 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-primary-light border border-[#003781]/20 text-xs font-semibold text-[#003781]">
              <Sparkles className="w-3.5 h-3.5 text-[#007AB3]" />
              <span>Hakkımızda & Acente Farkımız</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#003781] tracking-tight leading-tight">
              Neden Ütopya Sigorta — Allianz Yetkili Acentesi?
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#414141] max-w-md leading-relaxed text-left">
            Sigortayı yalnızca bir poliçe belgesi olarak değil; ailenizin, sağlığınızın, evinizin
            ve birikimlerinizin uzun vadeli güvencesi olarak görüyoruz.
          </p>
        </div>

        {/* Conditional Corporate Credentials Summary (if filled in Admin Panel) */}
        {hasCorporateBadges && (
          <div className="mb-8 p-4 rounded-2xl bg-[#F4F7FA] border border-border-subtle flex flex-wrap items-center gap-4 text-xs text-[#414141]">
            <span className="inline-flex items-center gap-1.5 font-bold text-[#003781]">
              <Award className="w-4 h-4 text-[#007AB3]" />
              <span>Kurumsal Yetki Bilgileri:</span>
            </span>
            {levhaNo && (
              <span className="px-3 py-1 rounded-lg bg-[#FFFFFF] border border-border-subtle font-semibold">
                SEDDK Levha No: <strong className="text-[#003781]">{levhaNo}</strong>
              </span>
            )}
            {agentCode && (
              <span className="px-3 py-1 rounded-lg bg-[#FFFFFF] border border-border-subtle font-semibold">
                Allianz Bayi Kodu: <strong className="text-[#003781]">{agentCode}</strong>
              </span>
            )}
            {segemStaff.length > 0 && (
              <span className="px-3 py-1 rounded-lg bg-[#FFFFFF] border border-border-subtle font-semibold">
                SEGEM Lisanslı Personel:{' '}
                <strong className="text-[#003781]">{segemStaff.length} Uzman</strong>
              </span>
            )}
          </div>
        )}

        {/* 4 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Card
                key={idx}
                variant="white"
                padding="lg"
                className="group relative border border-border-subtle hover:border-[#003781]/35 transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-brand-primary-light border border-[#003781]/15 text-[#003781] flex items-center justify-center shrink-0 shadow-warm-xs group-hover:bg-[#003781] group-hover:text-white transition-colors duration-300">
                    <Icon className="w-7 h-7 stroke-[1.9]" />
                  </div>

                  <div className="space-y-2 text-left">
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#007AB3] bg-[#F4F7FA] px-2.5 py-0.5 rounded-md border border-border-subtle">
                      {pillar.tag}
                    </span>

                    <h3 className="text-lg sm:text-xl font-bold text-[#003781]">
                      {pillar.title}
                    </h3>

                    <p className="text-xs font-semibold text-[#007AB3]">{pillar.subtitle}</p>

                    <p className="text-sm text-[#414141] leading-relaxed font-normal pt-0.5">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Consultation Strip */}
        <div className="mt-10 bg-[#F4F7FA] rounded-2xl border border-border-subtle p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-xl bg-[#FFFFFF] border border-[#003781]/20 flex items-center justify-center text-[#003781] shrink-0 shadow-warm-xs">
              <PhoneCall className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-[#003781]">
                Poliçenizi Yenilemeden Önce Ücretsiz Ön Görüşme Yapın
              </h4>
              <p className="text-xs sm:text-sm text-[#414141]">
                Mevcut teminatlarınızı birlikte gözden geçirip Allianz güvencesiyle en doğru teklifi
                hazırlayalım.
              </p>
            </div>
          </div>

          <a
            href={hasPhone ? `tel:${telHref}` : '#teklif-al'}
            onClick={handleActionClick}
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#003781] text-white font-semibold text-sm hover:bg-[#002860] shadow-warm-sm transition-all duration-200 cursor-pointer"
          >
            <span>{hasPhone ? `Bizi Arayın: ${phone}` : 'Ücretsiz Teklif Alın'}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
