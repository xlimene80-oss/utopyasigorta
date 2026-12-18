import React from 'react';
import { Star, CheckCircle, Heart } from 'lucide-react';
import Card from './ui/Card';
import { siteConfig } from '../config/site';

export default function TestimonialsSection() {
  const testimonials = siteConfig.testimonials || [];

  if (!Array.isArray(testimonials) || testimonials.length === 0) {
    return null;
  }

  return (
    <section className="py-16 md:py-24 bg-[#F8FAFC] border-t border-border-subtle relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-border-subtle text-xs font-bold text-[#0B1F41] shadow-warm-xs">
            <Heart className="w-3.5 h-3.5 text-[#FF5A36] fill-[#FF5A36]" />
            <span>Müşteri Deneyimleri</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1F41] tracking-tight">
            Danışanlarımızın Yorumları
          </h2>
        </div>

        <div className="grid grid-cols-1 min-[600px]:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((item) => (
            <Card
              key={item.id}
              variant="white"
              padding="lg"
              className="flex flex-col justify-between border border-border-subtle hover:border-[#00A8B5]/35 shadow-warm-sm transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(item.stars || 5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 stroke-amber-500" />
                    ))}
                  </div>
                  {item.product && (
                    <span className="text-[11px] font-semibold text-[#008C97] bg-[#E6F7F8] px-2.5 py-1 rounded-full">
                      {item.product}
                    </span>
                  )}
                </div>
                <p className="text-sm text-[#334155] leading-relaxed italic">
                  &quot;{item.comment}&quot;
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-border-subtle flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#F8FAFC] border border-border-subtle flex items-center justify-center font-bold text-[#0B1F41] text-sm">
                    {item.name ? item.name.substring(0, 2).toUpperCase() : 'VÖ'}
                  </div>
                  <div className="text-left">
                    <h4 className="font-bold text-[#0B1F41] text-sm leading-tight flex items-center gap-1.5">
                      <span>{item.name}</span>
                      <CheckCircle className="w-3.5 h-3.5 text-[#00A8B5] inline" />
                    </h4>
                    {item.role && <p className="text-xs text-[#64748B]">{item.role}</p>}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
