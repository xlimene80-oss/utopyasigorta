import React from 'react';
import { Award, Clock, BadgeCheck, Calculator, ArrowDown, ShieldCheck } from 'lucide-react';
import Button from './ui/Button';
import QuickQuoteForm from './QuickQuoteForm';
import { siteConfig } from '../config/site';
import { useSiteSettings } from '../context/SiteSettingsContext';
import { getCategoryByQuoteTab } from '../data/allianzProducts';

export default function Hero({
  onOpenKvkk,
  onOpenCalculator,
  selectedQuote,
  onQuoteTabChange,
}) {
  const { settings } = useSiteSettings();
  const activeTab = selectedQuote?.tab || 'kasko';
  const activeCategory = getCategoryByQuoteTab(activeTab);

  return (
    <section className="relative overflow-hidden bg-[#FFFFFF] pt-6 pb-12 md:pt-10 md:pb-16 border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/*
          TEKLİF AL SIRALAMASI:
          Hem masaüstünde hem mobilde ÖNCE Teklif Alma Formu en üstte/ilk sırada yer alır;
          sigorta özellikleri, güven rozetleri ve teminatlar formun altında konumlanır.
        */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start">
          {/* FIRST IN DOM & TOP ON BOTH MOBILE AND DESKTOP: Live Hızlı Teklif Al Form */}
          <div className="lg:col-span-7 w-full order-1">
            <QuickQuoteForm
              onOpenKvkk={onOpenKvkk}
              selectedQuote={selectedQuote}
              onTabChange={onQuoteTabChange}
            />
          </div>

          {/* RIGHT ON DESKTOP / BELOW FORM ON MOBILE: Allianz Framed Daylight Family Photo & Intro */}
          <div className="lg:col-span-5 space-y-5 text-left order-2">
            {/* Natural Daylight Hero Family Photo with Official Thin #003781 Allianz Blue Frame */}
            <div className="allianz-photo-frame rounded-2xl overflow-hidden">
              <img
                src={siteConfig.hero.image}
                alt={siteConfig.hero.imageAlt}
                className="w-full aspect-[16/10] object-cover rounded-xl"
              />
            </div>

            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary-light border border-[#003781]/20 text-xs font-semibold text-[#003781]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#003781]" />
                <span>{settings.agencyTitle || siteConfig.agency.title}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl xl:text-[2.15rem] font-extrabold tracking-tight text-[#003781] leading-tight">
                Hayatın her anında,{' '}
                <span className="text-[#007AB3]">Allianz güvencesiyle</span> yanınızdayız.
              </h1>

              <p className="text-sm sm:text-base text-[#414141] leading-relaxed">
                <strong>Allianz Sigorta A.Ş.</strong> ve{' '}
                <strong>Allianz Yaşam ve Emeklilik A.Ş.</strong> ürünlerinde ihtiyacınıza en uygun
                poliçeyi şeffaf teminatlarla hazırlıyor, hasar ve yenileme süreçlerinde birebir
                danışmanlık sunuyoruz.
              </p>

              {/* Quick Actions */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <Button
                  variant="outline"
                  size="sm"
                  icon={ArrowDown}
                  iconPosition="right"
                  onClick={() => {
                    const element = document.getElementById('urunler');
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Teminatları ve Ürünleri İncele
                </Button>
                <Button
                  variant="subtle"
                  size="sm"
                  icon={Calculator}
                  onClick={() => {
                    if (onOpenCalculator) onOpenCalculator();
                  }}
                >
                  Tahmini Prim Hesapla
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* BELOW THE QUOTE FORM: Active Branch Quick Summary + 3 Corporate Trust Highlights */}
        <div className="pt-2 space-y-4">
          {activeCategory && (
            <div className="rounded-2xl bg-[#F4F7FA] border border-border-subtle px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex items-start sm:items-center gap-3 text-left">
                <div className="w-10 h-10 rounded-xl bg-[#003781] text-white flex items-center justify-center shrink-0">
                  <activeCategory.icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-[#003781]">
                      Seçili Branş: {activeCategory.name}
                    </span>
                    <span className="text-[11px] font-semibold text-[#007AB3] bg-[#FFFFFF] px-2.5 py-0.5 rounded-full border border-border-subtle">
                      {activeCategory.company}
                    </span>
                  </div>
                  <p className="text-xs text-[#414141] mt-0.5">{activeCategory.tagline}</p>
                </div>
              </div>
              <a
                href="#urunler"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById('urunler');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-xs font-bold text-[#003781] hover:text-[#007AB3] inline-flex items-center gap-1 shrink-0"
              >
                <span>Detaylı Teminatlar Aşağıda</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="rounded-2xl bg-[#FFFFFF] p-4 border border-border-subtle shadow-warm-xs flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-brand-primary-light text-[#003781] flex items-center justify-center shrink-0">
                <Award className="w-4.5 h-4.5" />
              </div>
              <div className="text-left">
                <h4 className="font-bold text-[#003781] text-xs sm:text-sm leading-snug">
                  Allianz Yetkili Acentesi
                </h4>
                <p className="text-xs text-[#5F6670] mt-0.5 leading-snug">
                  Allianz Sigorta A.Ş. ve Allianz Yaşam ve Emeklilik A.Ş. güvencesi
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#FFFFFF] p-4 border border-border-subtle shadow-warm-xs flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-brand-primary-light text-[#003781] flex items-center justify-center shrink-0">
                <Clock className="w-4.5 h-4.5" />
              </div>
              <div className="text-left">
                <h4 className="font-bold text-[#003781] text-xs sm:text-sm leading-snug">
                  7/24 Hasar Desteği
                </h4>
                <p className="text-xs text-[#5F6670] mt-0.5 leading-snug">
                  Kaza, servis, eksper ve hasar dosyası sürecinde birebir takip
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#FFFFFF] p-4 border border-border-subtle shadow-warm-xs flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-brand-primary-light text-[#003781] flex items-center justify-center shrink-0">
                <BadgeCheck className="w-4.5 h-4.5" />
              </div>
              <div className="text-left">
                <h4 className="font-bold text-[#003781] text-xs sm:text-sm leading-snug">
                  Şeffaf ve Doğru Teminat
                </h4>
                <p className="text-xs text-[#5F6670] mt-0.5 leading-snug">
                  İhtiyacınıza özel hazırlanmış anlaşılır poliçe seçenekleri
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
