import React from 'react';
import {
  Sparkles,
  Calendar,
  ArrowRight,
  Gift,
  HeartPulse,
  TrendingUp,
  ExternalLink,
  MessageCircle,
} from 'lucide-react';
import Button from './ui/Button';
import { useSiteSettings } from '../context/SiteSettingsContext';

export default function CampaignShowcase({ onScrollToQuote }) {
  const { settings } = useSiteSettings();

  // Default campaigns if none are provided via settings
  const defaultCampaigns = [
    {
      id: 'campaign-1',
      tag: 'Özel Hediye',
      tagBg: 'bg-[#FF5A36]/10 text-[#FF5A36]',
      title: 'BES Açılışına Özel %20 Devlet Katkısı + FonPro Danışmanlığı',
      description: 'Hemen bugün Bireysel Emeklilik hesabınızı açın, hem %20 devlet katkısından yararlanın hem de ilk 1 yıl ücretsiz FonPro uzman danışmanlığı kazanın.',
      expiry: '31 Mart 2024',
      icon: TrendingUp,
      color: '#FF5A36',
    },
    {
      id: 'campaign-2',
      tag: 'Sağlık İndirimi',
      tagBg: 'bg-[#00A8B5]/10 text-[#00A8B5]',
      title: 'Tamamlayıcı Sağlık Sigortası’nda Aile İndirimi: %15',
      description: 'Kendiniz ve aileniz için Tamamlayıcı Sağlık Sigortası (TSS) yaptırın, poliçe tutarı üzerinden anında %15 aile indiriminden faydalanın.',
      expiry: 'Sürekli Kampanya',
      icon: HeartPulse,
      color: '#00A8B5',
    },
    {
      id: 'campaign-3',
      tag: 'Yeni Yıl Fırsatı',
      tagBg: 'bg-[#8B5CF6]/10 text-[#8B5CF6]',
      title: 'Çocuğum İçin BES: Geleceğe Yatırım Paketi',
      description: '18 yaş altı çocuklarınız için başlatacağınız BES birikimlerinde, ilk 3 ay boyunca yönetim gider kesintisi sıfırlanıyor.',
      expiry: '15 Şubat 2024',
      icon: Gift,
      color: '#8B5CF6',
    },
  ];

  // In a real app, these would come from settings.campaigns or similar
  const campaigns = settings.campaigns || defaultCampaigns;
  const instagramUrl = settings.instagramUrl || 'https://www.instagram.com/danismanimvolkanozkanli/';
  const instagramHandle = '@danismanimvolkanozkanli';

  const handleWhatsAppCampaign = (campaignTitle) => {
    const whatsappDigits = (settings.whatsapp || '905415078890').toString().replace(/\D/g, '');
    const text = encodeURIComponent(`Merhaba Volkan Bey, "${campaignTitle}" kampanyası hakkında bilgi almak istiyorum.`);
    window.open(`https://wa.me/${whatsappDigits}?text=${text}`, '_blank');
  };

  return (
    <section id="kampanyalar" className="py-16 lg:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">

          {/* LEFT: Campaigns List (8 Columns) */}
          <div className="lg:col-span-8 space-y-10">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FF5A36]/05 text-[#FF5A36] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Güncel Kampanyalar</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1F41] leading-tight">
                Geleceğinizi Korurken <span className="text-[#00A8B5]">Kazandıran</span> Fırsatlar
              </h2>
              <p className="text-[#475569] text-lg max-w-2xl">
                AgeSA'nın sunduğu dönemsel avantajlar ve acentemize özel kampanya fırsatlarını buradan takip edebilirsiniz.
              </p>
            </div>

            <div className="grid gap-6">
              {campaigns.map((camp) => (
                <div
                  key={camp.id}
                  className="group relative bg-[#F8FAFC] rounded-2xl p-6 sm:p-8 border border-gray-100 hover:border-[#00A8B5]/30 hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row gap-6 items-start"
                >
                  {/* Icon Box */}
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 shadow-sm transition-transform group-hover:scale-110"
                    style={{ backgroundColor: `${camp.color}15`, color: camp.color }}
                  >
                    <camp.icon className="w-8 h-8" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold uppercase ${camp.tagBg}`}>
                        {camp.tag}
                      </span>
                      <span className="flex items-center gap-1.5 text-xs text-gray-400 font-medium">
                        <Calendar className="w-3.5 h-3.5" />
                        Son Gün: {camp.expiry}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[#0B1F41] group-hover:text-[#00A8B5] transition-colors">
                      {camp.title}
                    </h3>

                    <p className="text-gray-600 text-sm leading-relaxed">
                      {camp.description}
                    </p>

                    <div className="flex flex-wrap gap-3 pt-2">
                      <Button
                        variant="primary"
                        size="sm"
                        icon={ArrowRight}
                        iconPosition="right"
                        onClick={onScrollToQuote}
                        className="rounded-lg px-5"
                      >
                        Hemen Başvur
                      </Button>
                      <button
                        onClick={() => handleWhatsAppCampaign(camp.title)}
                        className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-white border border-gray-200 text-xs font-bold text-[#0B1F41] hover:bg-[#E6F7F8] hover:border-[#00A8B5]/30 transition-all"
                      >
                        <MessageCircle className="w-4 h-4 text-[#00A8B5]" />
                        Detaylı Bilgi
                      </button>
                    </div>
                  </div>

                  {/* Decorator (hidden on phones to avoid horizontal overflow on narrow cards) */}
                  <div className="hidden sm:flex absolute top-4 right-4 w-24 h-24 text-gray-100 group-hover:text-[#00A8B5]/05 transition-colors">
                    <camp.icon className="w-24 h-24" />
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#0B1F41] rounded-2xl p-8 text-white relative overflow-hidden">
              <div className="relative z-10 sm:flex items-center justify-between gap-8">
                <div className="space-y-2 mb-6 sm:mb-0">
                  <h3 className="text-xl font-bold">Size Özel Bir Plan mı Arıyorsunuz?</h3>
                  <p className="text-white/70 text-sm">Finansal hedeflerinize ve bütçenize en uygun sigorta paketini beraber tasarlayalım.</p>
                </div>
                <Button
                  variant="accent"
                  size="md"
                  icon={MessageCircle}
                  className="shrink-0 shadow-warm-lg"
                  onClick={() => window.open(`https://wa.me/${(settings.whatsapp || '905415078890').toString().replace(/\D/g, '')}`, '_blank')}
                >
                  Danışmanıma Sor
                </Button>
              </div>
              {/* Background accent */}
              <div className="absolute -right-8 -bottom-8 w-48 h-48 bg-[#00A8B5]/20 rounded-full blur-3xl" />
            </div>
          </div>

          {/* RIGHT: Instagram Feed Placeholder (4 Columns) */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden flex flex-col h-full min-h-[600px]">
              {/* Instagram Header */}
              <div className="p-6 bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#FCB045] text-white">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white p-1 shadow-inner">
                    <div className="w-full h-full rounded-xl bg-gray-100 flex items-center justify-center text-[#FD1D1D]">
                      <span className="text-[20px]">📷</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-extrabold text-lg leading-tight">Instagram</h3>
                    <p className="text-sm font-medium opacity-90">{instagramHandle}</p>
                  </div>
                </div>
                <div className="mt-4 flex gap-4 text-[11px] font-bold">
                  <div className="text-center">
                    <p>1.2K</p>
                    <p className="opacity-70">Takipçi</p>
                  </div>
                  <div className="text-center">
                    <p>450</p>
                    <p className="opacity-70">Gönderi</p>
                  </div>
                  <div className="text-center">
                    <p>850</p>
                    <p className="opacity-70">Takip</p>
                  </div>
                </div>
              </div>

              {/* Instagram Grid Placeholder */}
              <div className="p-4 grid grid-cols-2 gap-2 flex-1">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="aspect-square rounded-lg bg-gray-50 flex items-center justify-center group relative overflow-hidden cursor-pointer border border-gray-100">
                    <span className="text-[20px]">📷</span>
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                       <ExternalLink className="w-6 h-6 text-white" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Instagram Footer */}
              <div className="p-6 border-t border-gray-50 bg-[#F8FAFC]">
                <p className="text-xs text-gray-500 mb-4 text-center">Güncel BES fon yorumları ve sigorta ipuçları için bizi takip edin.</p>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white border border-gray-200 text-sm font-bold text-[#0B1F41] hover:bg-[#FFF1EE] hover:border-[#FF5A36]/30 hover:text-[#FF5A36] transition-all"
                >
                  <span className="text-[20px]">📷</span>
                  Profilimize Göz Atın
                </a>
              </div>
            </div>

            {/* Sidebar Trust Card */}
            <div className="rounded-3xl p-8 bg-gradient-to-br from-[#0B1F41] to-[#004E5A] text-white space-y-6 relative overflow-hidden">
               <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6 border border-white/10">
                  <TrendingUp className="w-6 h-6 text-[#00A8B5]" />
                </div>
                <h4 className="text-xl font-bold">FonPro ile BES'te Fark Yaratın</h4>
                <p className="text-white/70 text-sm leading-relaxed mt-3">
                  AgeSA'nın "FonPro" uzman yönetimi sayesinde birikimleriniz piyasa dalgalanmalarına göre anlık optimize edilir. Uzman ellerde, %20 devlet katkısıyla güvenle büyür.
                </p>
                <div className="pt-6">
                   <button
                    onClick={onScrollToQuote}
                    className="flex items-center gap-2 text-[#00A8B5] font-bold text-sm hover:text-white transition-colors"
                   >
                     Detaylı Bilgi Al <ArrowRight className="w-4 h-4" />
                   </button>
                </div>
               </div>
               {/* Background elements */}
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/05 rounded-full -translate-y-1/2 translate-x-1/2" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}