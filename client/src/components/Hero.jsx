import React from 'react';
import { Award, Clock, BadgeCheck, Calculator, ArrowDown } from 'lucide-react';
import Button from './ui/Button';
import QuickQuoteForm from './QuickQuoteForm';
import { siteConfig } from '../config/site';

export default function Hero({ onOpenKvkk, onOpenCalculator, selectedQuote }) {
  const hasSubTagline = Boolean(siteConfig.agency?.subTagline);

  return (
    <section className="relative overflow-hidden pt-8 pb-12 md:pt-12 md:pb-16 lg:pt-14 lg:pb-20">
      {/* Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-brand-primary-light/75 blur-3xl" />
        <div className="absolute top-1/3 -right-24 w-80 h-80 rounded-full bg-surface-soft/90 blur-3xl" />
        <div className="absolute -bottom-24 left-1/4 w-[28rem] h-[28rem] rounded-full bg-brand-accent-light/50 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Headline, Copy, Action Buttons & Trust Highlights */}
          <div className="lg:col-span-6 space-y-6 text-left lg:pt-4">
            {hasSubTagline && (
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-white border border-border-subtle shadow-warm-sm text-xs font-semibold text-brand-primary">
                <span className="w-2 h-2 rounded-full bg-brand-primary" />
                <span>{siteConfig.agency.subTagline}</span>
              </div>
            )}

            <h1 className="font-serif text-4xl sm:text-5xl xl:text-[3.5rem] font-bold tracking-tight text-dark leading-[1.12]">
              Beklenmedik anlarda,{' '}
              <span className="text-brand-primary relative inline-block">
                daima yanınızda
                <svg
                  className="absolute left-0 -bottom-1.5 w-full h-2.5 text-brand-primary/30"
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

            <p className="text-base sm:text-lg text-dark-muted max-w-xl leading-relaxed">
              Küçük yazılar ve karmaşık şartlar yok.{' '}
              <strong className="text-dark font-semibold">
                {siteConfig.agency?.name || 'Ütopya Sigorta'}
              </strong>{' '}
              ile ihtiyacınıza en uygun poliçeyi{' '}
              <strong className="text-brand-primary font-semibold">
                {siteConfig.agency?.authorizedAgency || 'Allianz Sigorta Yetkili Acentesi'}
              </strong>{' '}
              güvencesiyle hazırlıyor, bütçenizi koruyarak en doğru teminatları sunuyoruz.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <Button
                variant="primary"
                size="md"
                icon={ArrowDown}
                iconPosition="right"
                onClick={() => {
                  const element = document.getElementById('urunler');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Allianz Ürünlerini İncele
              </Button>
              <Button
                variant="subtle"
                size="md"
                icon={Calculator}
                onClick={() => {
                  if (onOpenCalculator) onOpenCalculator();
                }}
              >
                Tahmini Prim Hesapla
              </Button>
            </div>

            {/* 3 Compact Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="rounded-2xl bg-surface-white/90 p-3.5 border border-border-subtle shadow-warm-xs flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-brand-primary-light text-brand-primary flex items-center justify-center shrink-0">
                  <Award className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-dark text-xs leading-snug">
                    Allianz Yetkili Acentesi
                  </h4>
                  <p className="text-[11px] text-dark-muted mt-0.5 leading-snug">
                    Resmi yetkili acente güvencesi
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-surface-white/90 p-3.5 border border-border-subtle shadow-warm-xs flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-brand-primary-light text-brand-primary flex items-center justify-center shrink-0">
                  <Clock className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-dark text-xs leading-snug">
                    7/24 Hasar Desteği
                  </h4>
                  <p className="text-[11px] text-dark-muted mt-0.5 leading-snug">
                    Kaza ve hasarda birebir takip
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-surface-white/90 p-3.5 border border-border-subtle shadow-warm-xs flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-brand-primary-light text-brand-primary flex items-center justify-center shrink-0">
                  <BadgeCheck className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-dark text-xs leading-snug">
                    En Doğru Teminat
                  </h4>
                  <p className="text-[11px] text-dark-muted mt-0.5 leading-snug">
                    Bütçenize özel şeffaf poliçe
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Hızlı Teklif Al Form right on the main screen */}
          <div className="lg:col-span-6 w-full">
            <QuickQuoteForm onOpenKvkk={onOpenKvkk} selectedQuote={selectedQuote} />
          </div>
        </div>
      </div>
    </section>
  );
}
