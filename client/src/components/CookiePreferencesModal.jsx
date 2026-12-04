import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, Check, Sliders, Cookie, Info } from 'lucide-react';
import Button from './ui/Button';
import { siteConfig } from '../config/site';

export default function CookiePreferencesModal({ isOpen, onClose, onSave, currentPreferences }) {
  const version = siteConfig.legalMetadata?.cookiePolicyVersion || '1.0';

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
    if (category === 'necessary') return; // Cannot be disabled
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
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-dark/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-preferences-title"
    >
      <div
        className="w-full max-w-2xl bg-surface-white rounded-3xl border border-border-subtle shadow-warm-xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-surface-soft border-b border-border-subtle p-5 sm:p-6 flex items-start justify-between gap-4 shrink-0">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-brand-primary-light border border-brand-primary/20 flex items-center justify-center text-brand-primary shrink-0 mt-0.5">
              <Sliders className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-brand-primary bg-brand-primary-light px-2.5 py-0.5 rounded-full inline-block mb-1">
                Gizlilik ve Güvenlik
              </span>
              <h3 id="cookie-preferences-title" className="font-serif text-lg sm:text-xl font-bold text-dark leading-tight">
                Çerez Tercihlerini Yönet
              </h3>
              <p className="text-xs text-dark-muted mt-0.5">
                Kişiselleştirilmiş çerez ve veri saklama tercihlerinizi özelleştirebilirsiniz.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-dark-muted hover:text-dark hover:bg-surface-white transition-colors cursor-pointer shrink-0"
            aria-label="Kapat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Categories */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4 text-xs sm:text-sm text-dark-muted leading-relaxed font-normal">
          {/* Note */}
          <div className="p-3.5 rounded-2xl bg-cream border border-border-subtle text-dark text-xs flex items-start gap-2.5">
            <Info className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
            <p>
              Sitemizde hiçbir üçüncü taraf reklam takipçisi veya harici analitik aracı <strong>kullanılmamaktadır</strong>. Tüm yazı tipleri yerel sunucumuzdan servis edilir. Aşağıdaki tercihler açık rızanızın yönetimi içindir.
            </p>
          </div>

          {/* 1. Zorunlu Çerezler */}
          <div className="p-4 rounded-2xl bg-surface-soft/60 border border-border-subtle/80 space-y-2">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="font-serif font-bold text-dark text-sm">Zorunlu Çerezler ve Depolama</span>
                <span className="text-[10px] font-bold text-[#003781] bg-brand-primary-light px-2 py-0.5 rounded-full">
                  Her Zaman Aktif
                </span>
              </div>
              <input
                type="checkbox"
                checked={true}
                disabled
                className="w-4 h-4 rounded text-[#003781] cursor-not-allowed accent-[#003781]"
                aria-label="Zorunlu çerezler her zaman aktiftir"
              />
            </div>
            <p className="text-xs text-dark-muted">
              Sitenin teknik olarak çalışması, yönetici oturumu güvenliği, PWA kurulumu ve verdiğiniz çerez tercihlerinin hatırlanması için kesinlikle gereklidir. Kapatılamaz.
            </p>
            <div className="pt-1 text-[11px] font-mono text-dark-muted/80 flex flex-wrap gap-x-4 gap-y-1">
              <span>• utopya_cookie_preferences (12 Ay)</span>
              <span>• utopya_admin_token (Yönetici)</span>
              <span>• utopya-cache (Statik PWA)</span>
            </div>
          </div>

          {/* 2. İşlevsel Çerezler */}
          <div className="p-4 rounded-2xl bg-surface-white border border-border-subtle space-y-2">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="font-serif font-bold text-dark text-sm">İşlevsel Çerezler</span>
                <span className="text-[10px] font-medium text-stone-600 bg-stone-100 px-2 py-0.5 rounded-full">
                  Sitede Bulunmuyor
                </span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={preferences.functional}
                  onChange={() => handleToggle('functional')}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-stone-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand-primary" />
              </label>
            </div>
            <p className="text-xs text-dark-muted">
              Gelişmiş kullanıcı deneyimi, dil veya bölgesel tercihlerin hatırlanması için kullanılır. Sitemizde şu an harici işlevsel çerez bulunmamaktadır.
            </p>
          </div>

          {/* 3. Analitik Çerezler */}
          <div className="p-4 rounded-2xl bg-surface-white border border-border-subtle space-y-2">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="font-serif font-bold text-dark text-sm">Performans ve Analitik Çerezleri</span>
                <span className="text-[10px] font-medium text-stone-600 bg-stone-100 px-2 py-0.5 rounded-full">
                  Sitede Bulunmuyor
                </span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={preferences.analytics}
                  onChange={() => handleToggle('analytics')}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-stone-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand-primary" />
              </label>
            </div>
            <p className="text-xs text-dark-muted">
              Ziyaretçi trafiğini, sayfaların performansını ve tıklanma oranlarını anonim olarak ölçer. Sitemizde Google Analytics veya benzeri harici takipçi çalıştırılmaz.
            </p>
          </div>

          {/* 4. Pazarlama Çerezleri */}
          <div className="p-4 rounded-2xl bg-surface-white border border-border-subtle space-y-2">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="font-serif font-bold text-dark text-sm">Pazarlama ve Hedefleme Çerezleri</span>
                <span className="text-[10px] font-medium text-stone-600 bg-stone-100 px-2 py-0.5 rounded-full">
                  Sitede Bulunmuyor
                </span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={preferences.marketing}
                  onChange={() => handleToggle('marketing')}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-stone-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand-primary" />
              </label>
            </div>
            <p className="text-xs text-dark-muted">
              İlgi alanlarınıza göre reklam profili oluşturulması ve üçüncü taraf reklam ağlarıyla veri paylaşımı için kullanılır. Sitemizde hiçbir reklam takipçisi bulunmaz.
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-5 bg-surface-soft border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <a
            href="#/cerez-politikasi"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-brand-primary underline hover:text-brand-primary-hover"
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
