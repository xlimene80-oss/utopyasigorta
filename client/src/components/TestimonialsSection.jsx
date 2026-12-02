import React from 'react';
import { Star, CheckCircle, Heart } from 'lucide-react';
import Card from './ui/Card';
import { siteConfig } from '../config/site';

export default function TestimonialsSection() {
  const testimonials = siteConfig.testimonials || [];

  // If testimonials are empty or not defined, do NOT render the section
  if (!Array.isArray(testimonials) || testimonials.length === 0) {
    return null;
  }

  const hasRating = Boolean(siteConfig.stats?.rating);
  const hasLoyalty = Boolean(siteConfig.stats?.renewalLoyaltyRate);

  return (
    <section className="py-16 md:py-24 bg-surface-soft/60 border-t border-border-subtle/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-white border border-border-subtle text-xs font-semibold text-brand-primary shadow-warm-sm">
            <Heart className="w-3.5 h-3.5 text-brand-primary fill-brand-primary" />
            <span>Gerçek Müşteri Deneyimleri</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-dark tracking-tight">
            Komşularımızın ve Ailelerimizin Sözleri
          </h2>
          <p className="text-sm sm:text-base text-dark-muted leading-relaxed">
            Bizim en büyük referansımız, hasar anında yalnız bırakmadığımız ve yıllardır güvenle çalıştığımız poliçe sahiplerimizdir.
          </p>
        </div>

        {/* Testimonials Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((item) => (
            <Card
              key={item.id}
              variant="white"
              padding="lg"
              className="flex flex-col justify-between border border-border-subtle hover:border-brand-primary/20 shadow-warm-sm transition-all duration-300 relative"
            >
              <div className="space-y-4">
                {/* Stars and Product Tag */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(item.stars || 5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 stroke-amber-500" />
                    ))}
                  </div>
                  {item.product && (
                    <span className="text-[11px] font-semibold text-brand-primary bg-brand-primary-light px-2.5 py-1 rounded-full">
                      {item.product}
                    </span>
                  )}
                </div>

                {/* Comment */}
                <p className="text-sm text-dark/90 leading-relaxed italic">
                  "{item.comment}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-5 mt-5 border-t border-border-subtle flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {item.avatarImage ? (
                    <img
                      src={item.avatarImage}
                      alt={item.name}
                      className="w-10 h-10 rounded-full object-cover border border-brand-primary/20 bg-surface-soft shrink-0"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-surface-soft border border-border-subtle flex items-center justify-center font-serif font-bold text-dark text-sm">
                      {item.name ? item.name.substring(0, 2).toUpperCase() : 'ÜS'}
                    </div>
                  )}
                  <div className="text-left">
                    <h4 className="font-serif font-bold text-dark text-sm leading-tight flex items-center gap-1.5">
                      <span>{item.name}</span>
                      <CheckCircle className="w-3.5 h-3.5 text-brand-primary inline" />
                    </h4>
                    {item.role && <p className="text-xs text-dark-muted">{item.role}</p>}
                  </div>
                </div>

                {item.year && (
                  <span className="text-[11px] font-medium text-dark-muted bg-surface-soft px-2 py-0.5 rounded-md">
                    {item.year}
                  </span>
                )}
              </div>
            </Card>
          ))}
        </div>

        {/* Trust Stat Bar under reviews (Only shows items that exist) */}
        {(hasRating || hasLoyalty) && (
          <div className="mt-12 text-center">
            <div className="inline-flex flex-wrap items-center justify-center gap-4 sm:gap-8 py-3.5 px-6 rounded-2xl bg-surface-white border border-border-subtle text-xs sm:text-sm text-dark font-medium shadow-warm-sm">
              {hasRating && (
                <span className="flex items-center gap-2">
                  <span className="font-bold text-brand-primary text-base">
                    {siteConfig.stats.rating}
                  </span>
                  <span className="text-dark-muted">Müşteri Memnuniyeti</span>
                </span>
              )}

              {hasRating && hasLoyalty && (
                <span className="hidden sm:inline text-border-subtle">|</span>
              )}

              {hasLoyalty && (
                <span className="text-dark-muted">
                  {siteConfig.stats.renewalLoyaltyRate} Poliçe Yenileme Sadakati
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
