import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Award, Users, CalendarCheck, Zap } from 'lucide-react';
import { siteConfig } from '../config/site';

export default function CounterAnimation() {
  const containerRef = useRef(null);
  const hasAnimatedRef = useRef(false);
  const [animated, setAnimated] = useState(false);
  const [currentValues, setCurrentValues] = useState({});

  const visibleStats = useMemo(() => {
    const stats = [
      {
        key: 'customerCount',
        label: siteConfig.stats?.customerCount || '',
        labelText: siteConfig.stats?.customerLabel || 'Mutlu Katılımcı',
        desc: 'Bireysel ve kurumsal emeklilik danışmanlığı',
        icon: Users,
      },
      {
        key: 'experienceYears',
        label: siteConfig.stats?.experienceYears || '',
        labelText: siteConfig.stats?.experienceDesc || 'Yıl Tecrübe',
        desc: 'Kesintisiz profesyonel finansal rehberlik',
        icon: CalendarCheck,
      },
      {
        key: 'rating',
        label: siteConfig.stats?.rating || '',
        labelText: 'Müşteri Memnuniyeti',
        desc: 'Doğrulanmış ortalama memnuniyet',
        icon: Award,
      },
      {
        key: 'renewalLoyaltyRate',
        label: siteConfig.stats?.renewalLoyaltyRate || '',
        labelText: 'Sözleşme Devamlılığı',
        desc: 'Uzun vadeli fon takibi ve güven',
        icon: Zap,
      },
    ];
    return stats.filter((s) => s.label !== '');
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setAnimated(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!animated || hasAnimatedRef.current || visibleStats.length === 0) return;
    hasAnimatedRef.current = true;

    const targets = {};
    visibleStats.forEach((stat) => {
      const raw = String(stat.label).replace(/[^0-9.]/g, '');
      targets[stat.key] = parseFloat(raw) || 0;
    });

    const durationMs = 1200;
    const startTime = performance.now();
    let rafId = null;

    const frame = (now) => {
      const elapsed = Math.min(now - startTime, durationMs);
      const progress = elapsed / durationMs;
      const ease = 1 - Math.pow(1 - progress, 4);

      const next = {};
      visibleStats.forEach((stat) => {
        next[stat.key] = targets[stat.key] * ease;
      });
      setCurrentValues(next);

      if (elapsed < durationMs) {
        rafId = requestAnimationFrame(frame);
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [animated, visibleStats]);

  const formatStat = (stat, value) => {
    if (stat.key === 'rating') return value.toFixed(1);
    if (stat.key === 'renewalLoyaltyRate') return `%${Math.round(value)}`;
    return `${Math.round(value)}${
      stat.key === 'customerCount' || stat.key === 'experienceYears' ? '+' : ''
    }`;
  };

  if (visibleStats.length === 0) return null;

  return (
    <section
      ref={containerRef}
      className="py-16 md:py-20 bg-[#FFFFFF] border-t border-border-subtle relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E6F7F8] border border-[#00A8B5]/25 text-xs font-bold text-[#008C97]">
            <Zap className="w-3.5 h-3.5 text-[#00A8B5]" />
            <span>Güven ve İstatistikler</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1F41] tracking-tight">
            Sayılarla Volkan Özkanlı Sigorta
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            Müşteri memnuniyeti, aktif BES fon takibi ve uzun vadeli güvene dayalı danışmanlık.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {visibleStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.key}
                className="flex flex-col items-center gap-2.5 px-4 py-6 rounded-2xl bg-[#F8FAFC] border border-border-subtle hover:border-[#00A8B5]/40 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-2xl bg-[#E6F7F8] flex items-center justify-center text-[#008C97]">
                  <Icon className="w-5 h-5 stroke-[2]" />
                </div>
                <div className="text-center mt-1 font-extrabold text-[#0B1F41] tracking-tight text-3xl sm:text-4xl">
                  {animated && currentValues[stat.key] !== undefined
                    ? formatStat(stat, currentValues[stat.key])
                    : stat.label}
                </div>
                <span className="font-bold text-[#0B1F41] text-xs tracking-wide uppercase text-center">
                  {stat.labelText}
                </span>
                <p className="text-[11px] text-[#64748B] text-center leading-relaxed">
                  {stat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
