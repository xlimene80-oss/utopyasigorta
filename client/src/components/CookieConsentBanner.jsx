import React, { useState, useEffect } from 'react';
import { Cookie } from 'lucide-react';
import { siteConfig } from '../config/site';

const STORAGE_KEY = 'vssigorta_cookie_preferences';
const POLICY_VERSION = siteConfig.legalMetadata?.cookiePolicyVersion || '2.0';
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
      className="fixed bottom-0 inset-x-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4 md:px-5 md:pt-5 safe-bottom bg-[#FFFFFF]/95 backdrop-blur-md border-t border-border-subtle shadow-warm-xl max-h-[70dvh] overflow-y-auto"
    >
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-4">
        <div className="flex items-start gap-3.5 text-left w-full lg:w-auto">
          <div className="w-9 h-9 rounded-xl bg-[#E6F7F8] border border-[#00A8B5]/25 flex items-center justify-center text-[#008C97] shrink-0 mt-0.5">
            <Cookie className="w-5 h-5 stroke-[2]" />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-[#0B1F41] text-sm leading-tight">
              Gizliliğinize ve Tercihlerinize Saygı Duyuyoruz
            </h4>
            <p className="text-xs text-[#475569] leading-relaxed max-w-3xl">
              Sitemizin teknik olarak çalışması ve güvenliği için zorunlu çerezler kullanmaktayız.
              Sitemizde hiçbir üçüncü taraf reklam veya takip çerezi bulunmamaktadır. Ayrıntılı
              bilgi için{' '}
              <a
                href="#/cerez-politikasi"
                className="font-semibold text-[#0B1F41] underline hover:text-[#008C97]"
              >
                Çerez Politikamızı
              </a>{' '}
              ve{' '}
              <a
                href="#/kvkk"
                className="font-semibold text-[#0B1F41] underline hover:text-[#008C97]"
              >
                KVKK Aydınlatma Metnimizi
              </a>{' '}
              inceleyebilirsiniz.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center justify-end gap-2.5 w-full lg:w-auto shrink-0">
          <button
            type="button"
            onClick={onOpenPreferences}
            className="flex-1 sm:flex-none px-3.5 py-2.5 min-h-[44px] rounded-xl border border-border-subtle bg-[#F8FAFC] hover:bg-white hover:border-[#0B1F41]/40 text-xs font-semibold text-[#0B1F41] transition-all duration-150 cursor-pointer text-center"
          >
            Tercihleri Yönet
          </button>

          <button
            type="button"
            onClick={handleRejectAll}
            className="flex-1 sm:flex-none px-4 py-2.5 min-h-[44px] rounded-xl border border-border-subtle bg-white hover:bg-[#F8FAFC] text-xs font-bold text-[#0B1F41] transition-all duration-150 cursor-pointer shadow-warm-xs text-center"
          >
            Tümünü Reddet
          </button>

          <button
            type="button"
            onClick={handleAcceptAll}
            className="flex-1 sm:flex-none px-4 py-2.5 min-h-[44px] rounded-xl border border-[#0B1F41] bg-[#0B1F41] hover:bg-[#102A54] text-xs font-bold text-white transition-all duration-150 cursor-pointer shadow-warm-xs text-center"
          >
            Tümünü Kabul Et
          </button>
        </div>
      </div>
    </div>
  );
}
