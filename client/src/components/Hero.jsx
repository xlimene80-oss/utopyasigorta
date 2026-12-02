import React from 'react';
import { ShieldCheck, HeartHandshake, PhoneCall, Check, Award, Clock, BadgeCheck } from 'lucide-react';
import Button from './ui/Button';
import { siteConfig } from '../config/site';

export default function Hero({ onOpenKvkk }) {
  const hasSubTagline = Boolean(siteConfig.agency?.subTagline);

  return (
    <section className="relative overflow-hidden pt-8 pb-14 md:pt-14 md:pb-20 lg:pt-18 lg:pb-24">
      {/* Hero Background: Video (autoplay, muted, loop) or Image fallback */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {siteConfig.hero?.video && (
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            poster={siteConfig.hero?.image || ''}
          >
            <source src={siteConfig.hero.video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        )}
        {!siteConfig.hero?.video && siteConfig.hero?.image && (
          <img
            src={siteConfig.hero.image}
            alt=""
            className="w-full h-full object-cover"
            aria-hidden="true"
          />
        )}
        {!siteConfig.hero?.video && !siteConfig.hero?.image && (
          <>
            {/* Fallback: Soft Abstract Background Elements */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <div
                className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-brand-primary-light/70 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="absolute top-1/3 -right-24 w-80 h-80 rounded-full bg-surface-soft/90 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-20 left-1/4 w-[32rem] h-[32rem] rounded-full bg-surface-soft/60 blur-2xl"
                aria-hidden="true"
              />
              <svg
                className="absolute top-0 right-0 w-full h-full opacity-[0.035] pointer-events-none"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 1000 1000"
                fill="none"
                stroke="currentColor"
              >
                <path d="M0,200 Q250,50 500,200 T1000,200" strokeWidth="2" />
                <path d="M0,450 Q250,300 500,450 T1000,450" strokeWidth="2" />
                <path d="M0,700 Q250,550 500,700 T1000,700" strokeWidth="2" />
                <circle cx="850" cy="220" r="140" strokeWidth="1.5" />
                <circle cx="150" cy="720" r="180" strokeWidth="1.5" />
              </svg>
            </div>
          </>
        )}
        {/* Warm overlay to keep text readable over image/video */}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-primary/10 via-transparent to-brand-primary/20" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Strong Typography Heading, Subtitle, Two Action Buttons */}
          <div className="lg:col-span-6 xl:col-span-7 space-y-6 text-left">
            {/* Soft badge */}
            {hasSubTagline && (
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-white border border-border-subtle shadow-warm-sm text-xs font-semibold text-brand-primary">
                <span className="w-2 h-2 rounded-full bg-brand-primary" />
                <span>{siteConfig.agency.subTagline}</span>
              </div>
            )}

            {/* Serif Heading */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-dark leading-[1.1]">
              Beklenmedik anlarda,{' '}
              <span className="text-brand-primary relative inline-block">
                daima yanınızda
                <svg
                  className="absolute left-0 -bottom-2 w-full h-2.5 text-brand-primary/30"
                  viewBox="0 0 200 8"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M1 5.5C40 2 160 2 199 5.5"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{' '}
              olan samimi sigortacınız.
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-dark-muted max-w-xl leading-relaxed font-normal">
              Küçük yazılar ve karmaşık şartlar yok. {siteConfig.agency?.name || 'Ütopya Sigorta'} ile ihtiyacınıza en uygun poliçeyi {siteConfig.agency?.authorizedAgency || 'Allianz Sigorta Yetkili Acentesi'} güvencesiyle hazırlıyor, bütçenizi koruyarak en doğru teminatları sunuyoruz.
            </p>

            {/* Two Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-md">
              <Button
                variant="primary"
                size="lg"
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.getElementById('urunler');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex items-center justify-center rounded-lg shadow-warm-sm px-6 py-3 text-white font-semibold text-lg transition-colors hover:shadow-warm-lg hover:opacity-95"
              >
                <span>Ürünleri İncele</span>
              </Button>
              <Button
                variant="accent"
                size="lg"
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.getElementById('teklif-al');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="flex items-center justify-center rounded-lg px-6 py-3 text-white font-semibold text-lg transition-colors hover:opacity-95"
              >
                Hızlı Teklif Al
              </Button>
            </div>
          </div>

          {/* Right Column: Visual/Graphic Composition + Trust Badges */}
          <div className="lg:col-span-6 xl:col-span-5 w-full lg:pt-6">
            {/* Visual composition: decorative cards/boxes */}
            <div className="grid grid-cols-2 gap-4 lg:gap-6">
              <div
                className="relative rounded-2xl bg-surface-soft p-4 lg:p-6 border border-border-subtle/50"
                style={{ background: 'var(--bg-secondary, #F1EBDF)' }}
              >
                <div className="absolute -top-2 -left-2 rounded-xl bg-brand-primary/5 border-brand-primary/20 w-14 h-14 flex items-center justify-center text-brand-primary text-xs font-bold">
                  <Award className="w-5 h-5" />
                </div>
                <h4 className="font-medium text-dark mb-2">Allianz Yetkili Acentesi</h4>
                <p className="text-xs text-dark-muted/70">
                  Şeffaflık ve kalite güvencesiyle hizmet veriyoruz
                </p>
              </div>
              <div
                className="relative rounded-2xl bg-surface-soft p-4 lg:p-6 border border-border-subtle/50"
                style={{ background: 'var(--bg-secondary, #F1EBDF)' }}
              >
                <div className="absolute -top-2 -left-2 rounded-xl bg-brand-primary/5 border-brand-primary/20 w-14 h-14 flex items-center justify-center text-brand-primary text-xs font-bold">
                  <Clock className="w-5 h-5" />
                </div>
                <h4 className="font-medium text-dark mb-2">7/24 Hasar Desteği</h4>
                <p className="text-xs text-dark-muted/70">
                  Her an, her yerde uzman destek
                </p>
              </div>
              <div
                className="relative rounded-2xl bg-surface-soft p-4 lg:p-6 border border-border-subtle/50"
                style={{ background: 'var(--bg-secondary, #F1EBDF)' }}
              >
                <div className="absolute -top-2 -left-2 rounded-xl bg-brand-primary/5 border-brand-primary/20 w-14 h-14 flex items-center justify-center text-brand-primary text-xs font-bold">
                  <BadgeCheck className="w-5 h-5" />
                </div>
                <h4 className="font-medium text-dark mb-2">En İyi Fiyat Garantisi</h4>
                <p className="text-xs text-dark-muted/70">
                  Bütçenize en uygun çözüm
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}