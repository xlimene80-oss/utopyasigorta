import React, { useEffect, useState } from 'react';
import { WifiOff, RefreshCw, Phone, X } from 'lucide-react';
import { subscribePwaState, applyPwaUpdate } from '../utils/pwa';
import { siteConfig } from '../config/site';

export default function PwaStatusBanner() {
  const [pwa, setPwa] = useState({ isOffline: false, updateAvailable: false });
  const [dismissedUpdate, setDismissedUpdate] = useState(false);

  useEffect(() => {
    return subscribePwaState((next) => {
      setPwa({
        isOffline: next.isOffline,
        updateAvailable: next.updateAvailable,
      });
    });
  }, []);

  const phone = siteConfig.contact?.phone || '0532 681 37 41';
  const phoneRaw = siteConfig.contact?.phoneRaw || '+905326813741';

  return (
    <>
      {/* Offline Connectivity Bar */}
      {pwa.isOffline && (
        <div
          role="status"
          aria-live="polite"
          className="bg-amber-600 text-white px-4 py-2 text-xs font-medium text-center flex flex-wrap items-center justify-center gap-2 z-50"
        >
          <WifiOff className="w-3.5 h-3.5 shrink-0" />
          <span>
            Çevrimdışı moddasınız. Ürünleri incelemeye devam edebilir veya acil destek için arayabilirsiniz:
          </span>
          <a
            href={`tel:${phoneRaw}`}
            className="inline-flex items-center gap-1 bg-white/15 hover:bg-white/25 px-2.5 py-0.5 rounded-full font-bold text-white"
          >
            <Phone className="w-3 h-3" />
            <span>{phone}</span>
          </a>
        </div>
      )}

      {/* New Version Update Toast */}
      {pwa.updateAvailable && !dismissedUpdate && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 right-4 sm:right-6 z-50 max-w-sm bg-dark text-white rounded-2xl shadow-warm-xl border border-white/15 p-3.5 flex items-center gap-3"
        >
          <div className="w-9 h-9 rounded-xl bg-brand-primary flex items-center justify-center shrink-0">
            <RefreshCw className="w-4 h-4 text-white" />
          </div>
          <div className="text-left flex-1 min-w-0">
            <p className="text-xs font-bold leading-snug">Yeni uygulama sürümü hazır</p>
            <p className="text-[11px] text-white/75 leading-snug">
              Güncel içerikler için tek tıkla yenileyin.
            </p>
          </div>
          <button
            type="button"
            onClick={applyPwaUpdate}
            className="px-3 py-1.5 rounded-xl bg-brand-accent hover:bg-brand-accent-hover text-white text-xs font-bold cursor-pointer shrink-0"
          >
            Güncelle
          </button>
          <button
            type="button"
            onClick={() => setDismissedUpdate(true)}
            aria-label="Kapat"
            className="p-1 text-white/60 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </>
  );
}
