import React, { useState, useEffect } from 'react';
import { X, Check, Sliders, Info } from 'lucide-react';
import Button from './ui/Button';
import { siteConfig } from '../config/site';

export default function CookiePreferencesModal({ isOpen, onClose, onSave, currentPreferences }) {
  const version = siteConfig.legalMetadata?.cookiePolicyVersion || '2.0';

  const [preferences, setPreferences] = useState({
    necessary: true,
    functional: false,
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    if (currentPreferences) {
      setPreferences({
        necessary: true,
        functional: Boolean(currentPreferences.functional),
        analytics: Boolean(currentPreferences.analytics),
        marketing: Boolean(currentPreferences.marketing),
      });
    }
  }, [currentPreferences, isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleToggle = (category) => {
    if (category === 'necessary') return;
    setPreferences((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  const handleSavePreferences = () => {
    onSave({
      ...preferences,
      version,
      timestamp: new Date().toISOString(),
    });
    onClose();
  };

  const handleAcceptAll = () => {
    const allAccepted = {
      necessary: true,
      functional: true,
      analytics: true,
      marketing: true,
      version,
      timestamp: new Date().toISOString(),
    };
    onSave(allAccepted);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-[#0B1F41]/65 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-preferences-title"
    >
      <div
        className="w-full max-w-2xl bg-[#FFFFFF] rounded-3xl border border-border-subtle shadow-warm-xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#F8FAFC] border-b border-border-subtle p-5 sm:p-6 flex items-start justify-between gap-4 shrink-0">
          <div className="flex items-start gap-3.5 text-left">
            <div className="w-10 h-10 rounded-2xl bg-[#E6F7F8] border border-[#00A8B5]/25 flex items-center justify-center text-[#008C97] shrink-0 mt-0.5">
              <Sliders className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#008C97] bg-[#E6F7F8] px-2.5 py-0.5 rounded-full inline-block mb-1">
                Gizlilik ve Güvenlik
              </span>
              <h3
                id="cookie-preferences-title"
                className="text-lg sm:text-xl font-bold text-[#0B1F41] leading-tight"
              >
                Çerez Tercihlerini Yönet
              </h3>
              <p className="text-xs text-[#64748B] mt-0.5">
                Kişiselleştirilmiş çerez ve veri saklama tercihlerinizi özelleştirebilirsiniz.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-[#64748B] hover:text-[#0B1F41] hover:bg-white transition-colors cursor-pointer shrink-0"
            aria-label="Kapat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Categories */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-[#475569] leading-relaxed text-left">
          <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-border-subtle text-[#334155] text-xs flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[#00A8B5] shrink-0 mt-0.5" />
            <p>
              Sitemizde hiçbir üçüncü taraf reklam takipçisi veya harici analitik aracı{' '}
              <strong>kullanılmamaktadır</strong>. Aşağıdaki tercihler açık rızanızın yönetimi
              içindir.
            </p>
          </div>

          {/* 1. Zorunlu Çerezler */}
          <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-border-subtle space-y-2">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="font-bold text-[#0B1F41] text-sm">
                  Zorunlu Çerezler ve Depolama
                </span>
                <span className="text-[10px] font-bold text-[#008C97] bg-[#E6F7F8] px-2 py-0.5 rounded-full">
                  Her Zaman Aktif
                </span>
              </div>
              <input
                type="checkbox"
                checked={true}
                disabled
                className="w-4 h-4 rounded text-[#0B1F41] cursor-not-allowed accent-[#0B1F41]"
                aria-label="Zorunlu çerezler her zaman aktiftir"
              />
            </div>
            <p className="text-xs text-[#475569]">
              Sitenin teknik olarak çalışması, yönetici oturumu güvenliği, PWA kurulumu ve
              verdiğiniz çerez tercihlerinin hatırlanması için gereklidir.
            </p>
            <div className="pt-1 text-[11px] font-mono text-[#64748B] flex flex-wrap gap-x-4 gap-y-1">
              <span>• vssigorta_cookie_preferences (12 Ay)</span>
              <span>• vssigorta_admin_token (Yönetici)</span>
              <span>• vssigorta-pwa-v5 (Statik PWA)</span>
            </div>
          </div>

          {[
            {
              key: 'functional',
              title: 'İşlevsel Çerezler',
              desc: 'Gelişmiş kullanıcı deneyimi veya bölgesel tercihlerin hatırlanması için kullanılır. Sitemizde şu an harici işlevsel çerez bulunmamaktadır.',
            },
            {
              key: 'analytics',
              title: 'Performans ve Analitik Çerezleri',
              desc: 'Ziyaretçi trafiğini anonim olarak ölçer. Sitemizde harici analitik takipçi çalıştırılmaz.',
            },
            {
              key: 'marketing',
              title: 'Pazarlama ve Hedefleme Çerezleri',
              desc: 'Üçüncü taraf reklam ağlarıyla veri paylaşımı için kullanılır. Sitemizde hiçbir reklam takipçisi bulunmaz.',
            },
          ].map((cat) => (
            <div
              key={cat.key}
              className="p-4 rounded-2xl bg-[#FFFFFF] border border-border-subtle space-y-2"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#0B1F41] text-sm">{cat.title}</span>
                  <span className="text-[10px] font-medium text-[#64748B] bg-[#F8FAFC] border border-border-subtle px-2 py-0.5 rounded-full">
                    Sitede Bulunmuyor
                  </span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences[cat.key]}
                    onChange={() => handleToggle(cat.key)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#0B1F41]" />
                </label>
              </div>
              <p className="text-xs text-[#475569]">{cat.desc}</p>
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 bg-[#F8FAFC] border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <a
            href="#/cerez-politikasi"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-[#0B1F41] underline hover:text-[#008C97]"
          >
            Çerez Politikası Detayları →
          </a>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <Button
              variant="subtle"
              size="sm"
              onClick={handleAcceptAll}
              className="flex-1 sm:flex-none text-xs font-semibold"
            >
              Tümünü Aç
            </Button>
            <Button
              variant="primary"
              size="sm"
              icon={Check}
              onClick={handleSavePreferences}
              className="flex-1 sm:flex-none text-xs font-bold px-5"
            >
              Tercihleri Kaydet
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
