import React, { useState, useEffect } from 'react';
import { Cookie, ShieldCheck, Settings2, Check, X } from 'lucide-react';
import Button from './ui/Button';
import { siteConfig } from '../config/site';

const STORAGE_KEY = 'utopya_cookie_preferences';
const POLICY_VERSION = siteConfig.legalMetadata?.cookiePolicyVersion || '1.0';
const TWELVE_MONTHS_MS = 365 * 24 * 60 * 60 * 1000;

export default function CookieConsentBanner({ onOpenPreferences, onVisibilityChange }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        setIsVisible(true);
        if (onVisibilityChange) onVisibilityChange(true);
        return;
      }

      const parsed = JSON.parse(stored);
      const isExpired = Date.now() - new Date(parsed.timestamp).getTime() > TWELVE_MONTHS_MS;
      const isVersionDiff = parsed.version !== POLICY_VERSION;

      if (isExpired || isVersionDiff) {
        setIsVisible(true);
        if (onVisibilityChange) onVisibilityChange(true);
      } else {
        setIsVisible(false);
        if (onVisibilityChange) onVisibilityChange(false);
      }
    } catch {
      setIsVisible(true);
      if (onVisibilityChange) onVisibilityChange(true);
    }
  }, [onVisibilityChange]);

  const savePreferences = (preferences) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
      window.dispatchEvent(new CustomEvent('cookie_consent_updated', { detail: preferences }));
    } catch {}
    setIsVisible(false);
    if (onVisibilityChange) onVisibilityChange(false);
  };

  const handleAcceptAll = () => {
    savePreferences({
      necessary: true,
      functional: true,
      analytics: true,
      marketing: true,
      timestamp: new Date().toISOString(),
      version: POLICY_VERSION,
    });
  };

  const handleRejectAll = () => {
    savePreferences({
      necessary: true,
      functional: false,
      analytics: false,
      marketing: false,
      timestamp: new Date().toISOString(),
      version: POLICY_VERSION,
    });
  };

  if (!isVisible) return null;

  return (
    <div
      role="region"
      aria-label="Çerez ve Gizlilik Bildirimi"
      className="fixed bottom-0 inset-x-0 z-50 p-3 sm:p-4 md:p-5 bg-surface-white/95 backdrop-blur-md border-t border-border-subtle shadow-warm-xl animate-in slide-in-from-bottom-5 duration-300"
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-4">
        {/* Information Text */}
        <div className="flex items-start gap-3.5 text-left w-full lg:w-auto">
          <div className="w-9 h-9 rounded-xl bg-brand-primary-light border border-brand-primary/20 flex items-center justify-center text-brand-primary shrink-0 mt-0.5">
            <Cookie className="w-5 h-5 stroke-[2]" />
          </div>
          <div className="space-y-1">
            <h4 className="font-serif font-bold text-dark text-sm leading-tight flex items-center gap-2">
              <span>Gizliliğinize ve Tercihlerinize Saygı Duyuyoruz</span>
            </h4>
            <p className="text-xs text-dark-muted leading-relaxed max-w-3xl">
              Sitemizin teknik olarak çalışması ve güvenliği için zorunlu çerezler kullanmaktayız. Sitemizde hiçbir üçüncü taraf reklam veya takip çerezi bulunmamaktadır. Ayrıntılı bilgi için{' '}
              <a
                href="#/cerez-politikasi"
                className="font-semibold text-brand-primary underline hover:text-brand-primary-hover"
              >
                Çerez Politikamızı
              </a>{' '}
              ve{' '}
              <a
                href="#/kvkk"
                className="font-semibold text-brand-primary underline hover:text-brand-primary-hover"
              >
                KVKK Aydınlatma Metnimizi
              </a>{' '}
              inceleyebilirsiniz.
            </p>
          </div>
        </div>

        {/* 3 Equal Buttons Action Bar */}
        <div className="flex flex-wrap sm:flex-nowrap items-center justify-end gap-2.5 w-full lg:w-auto shrink-0">
          {/* Tercihleri Yönet */}
          <button
            type="button"
            onClick={onOpenPreferences}
            className="flex-1 sm:flex-none px-3.5 py-2.5 rounded-xl border border-border-subtle bg-surface-soft hover:bg-surface-white hover:border-brand-primary/40 text-xs font-semibold text-dark transition-all duration-150 cursor-pointer text-center"
          >
            Tercihleri Yönet
          </button>

          {/* Tümünü Reddet (Kabul ile aynı boyut ve eşit görsel ağırlık) */}
          <button
            type="button"
            onClick={handleRejectAll}
            className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl border border-border-subtle bg-surface-white hover:bg-surface-soft hover:text-dark text-xs font-bold text-dark transition-all duration-150 cursor-pointer shadow-warm-xs text-center"
          >
            Tümünü Reddet
          </button>

          {/* Tümünü Kabul Et (Eşit buton boyutu) */}
          <button
            type="button"
            onClick={handleAcceptAll}
            className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl border border-brand-primary bg-brand-primary hover:bg-brand-primary-hover text-xs font-bold text-white transition-all duration-150 cursor-pointer shadow-warm-xs text-center"
          >
            Tümünü Kabul Et
          </button>
        </div>
      </div>
    </div>
  );
}
