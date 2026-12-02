import React, { useEffect, useRef, useState } from 'react';
import { Award, Users, CalendarCheck, Zap } from 'lucide-react';
import { siteConfig } from '../config/site';

/**
 * Animated counter statistics section.
 * Only stats with non-empty values in siteConfig are rendered, following the
 * site rule: empty/null values render nothing.
 */
export default function CounterAnimation() {
  const containerRef = useRef(null);
  const [animated, setAnimated] = useState(false);
  const [currentValues, setCurrentValues] = useState({});

  const stats = [
    {
      key: 'customerCount',
      label: siteConfig.stats?.customerCount || '',
      labelText: siteConfig.stats?.customerLabel || 'Mutlu Müşteri',
      desc: 'Bireysel ve kurumsal güvenilir danışmanlık',
      icon: Users,
    },
    {
      key: 'experienceYears',
      label: siteConfig.stats?.experienceYears || '',
      labelText: siteConfig.stats?.experienceDesc || 'Yıl Tecrübe',
      desc: 'Kesintisiz profesyonel hizmet',
      icon: CalendarCheck,
    },
    {
      key: 'rating',
      label: siteConfig.stats?.rating || '',
      labelText: 'Müşteri Memnuniyeti',
      desc: 'Doğrulanmış ortalama puan',
      icon: Award,
    },
    {
      key: 'renewalLoyaltyRate',
      label: siteConfig.stats?.renewalLoyaltyRate || '',
      labelText: 'Poliçe Yenileme Sadakati',
      desc: 'Güven ve kaliteden kaynaklanan sadakat',
      icon: Zap,
    },
  ];

  const visibleStats = stats.filter((s) => s.label !== '');

  // Detect section coming into viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setAnimated(true);
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Animate numbers up to target when section becomes visible
  useEffect(() => {
    if (!animated) return;

    const targets = {};
    visibleStats.forEach((stat) => {
      const raw = String(stat.label).replace(/[^0-9.]/g, '');
      targets[stat.key] = parseFloat(raw) || 0;
    });

    let startValues = { ...currentValues };
    if (Object.keys(startValues).length === 0) {
      startValues = Object.fromEntries(visibleStats.map((s) => [s.key, 0]));
      setCurrentValues(startValues);
    }

    const durationMs = 1400;
    const startTime = performance.now();

    const frame = (now) => {
      const elapsed = Math.min(now - startTime, durationMs);
      const progress = elapsed / durationMs;
      // ease-out quartic
      const ease = 1 - Math.pow(1 - progress, 4);

      const next = {};
      visibleStats.forEach((stat) => {
        const start = startValues[stat.key] || 0;
        next[stat.key] = start + (targets[stat.key] - start) * ease;
      });
      setCurrentValues(next);

      if (elapsed < durationMs) {
        requestAnimationFrame(frame);
      }
    };

    const raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [animated, visibleStats]);

  const formatStat = (stat, value) => {
    if (stat.key === 'rating') return value.toFixed(1);
    if (stat.key === 'renewalLoyaltyRate') return `%${Math.round(value)}`;
    return `${Math.round(value)}${stat.key === 'customerCount' || stat.key === 'experienceYears' ? '+' : ''}`;
  };

  if (visibleStats.length === 0) return null;

  return (
    <section
      ref={containerRef}
      className="py-16 md:py-24 bg-surface-white border-t border-border-subtle/80 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-brand-primary-light border border-brand-primary/30 text-xs font-semibold text-brand-primary shadow-warm-sm">
              <Zap className="w-3.5 h-3.5 text-brand-primary" />
              <span>Güven ve İstatistikler</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-dark tracking-tight">
              Sayılarla Ütopya Sigorta
            </h2>
            <p className="text-sm sm:text-base text-dark-muted leading-relaxed">
              Doğrulanmış verilerle gösterdiğimiz güven ve tecrübe göstergeleri.
            </p>
          </div>

          {/* Counter Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 lg:gap-8">
            {visibleStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.key}
                  className="flex flex-col items-center gap-3 px-4 py-6 rounded-2xl bg-surface-soft/60 border border-border-subtle/60 hover:border-brand-primary/40 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-2xl bg-brand-primary-light flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div className="text-center mt-1">
                    <div className="font-serif font-bold text-dark tracking-tight text-3xl sm:text-4xl">
                      {animated && currentValues[stat.key] !== undefined
                        ? formatStat(stat, currentValues[stat.key])
                        : '0'}
                    </div>
                  </div>
                  <span className="font-bold text-brand-primary text-xs tracking-wide uppercase">
                    {stat.labelText}
                  </span>
                  <p className="text-[11px] text-dark-muted text-center leading-relaxed">
                    {stat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
