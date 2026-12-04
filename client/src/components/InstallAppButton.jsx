import React, { useState, useEffect } from 'react';
import { Download, X } from 'lucide-react';
import IosInstallModal from './IosInstallModal';
import { subscribePwaState, promptPwaInstall, getPwaState } from '../utils/pwa';

/**
 * Her Zaman Erişilebilir "Uygulamayı Yükle" PWA Bileşeni
 * - Yalnızca uygulama zaten yüklü (standalone modda) ise gizlenir.
 * - 10" Tablet (md+) & Masaüstünde: Header içinde kompakt buton (variant="header").
 * - 6" Telefon & 7" Tablette (< md): Header hemen altında ince, şık ve kapatılabilir şerit (variant="strip")
 *   + Hamburger menünün en üstünde her zaman görünür kurulum kartı (variant="mobile").
 */
export default function InstallAppButton({
  className = '',
  variant = 'desktop',
  onAfterClick,
}) {
  const [pwaState, setPwaState] = useState(() => getPwaState());
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [stripDismissed, setStripDismissed] = useState(() => {
    try {
      return sessionStorage.getItem('utopya_pwa_strip_dismissed') === '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    return subscribePwaState(setPwaState);
  }, []);

  if (pwaState.isInstalled) {
    return null;
  }

  if (variant === 'strip' && stripDismissed) {
    return null;
  }

  const handleInstallClick = async (e) => {
    e.preventDefault();
    if (onAfterClick) onAfterClick();

    if (pwaState.deferredPrompt && !pwaState.isIos) {
      const result = await promptPwaInstall();
      if (result.outcome === 'manual') {
        setShowGuideModal(true);
      }
      return;
    }

    setShowGuideModal(true);
  };

  const handleDismissStrip = () => {
    setStripDismissed(true);
    try {
      sessionStorage.setItem('utopya_pwa_strip_dismissed', '1');
    } catch {}
  };

  return (
    <>
      {variant === 'header' ? (
        /* 10" Tablet (md+) ve Masaüstü Üst Menü Kompakt Butonu */
        <button
          type="button"
          onClick={handleInstallClick}
          className={`
            inline-flex items-center gap-1.5 px-2.5 lg:px-3 py-2 rounded-xl
            bg-brand-primary-light hover:bg-[#003781]
            border border-[#003781]/25 hover:border-[#003781]
            text-[#003781] hover:text-white
            text-xs font-bold transition-all duration-200 cursor-pointer shrink-0 shadow-warm-xs
            ${className}
          `}
          title="Ütopya Sigorta uygulamasını telefonunuza veya bilgisayarınıza yükleyin"
        >
          <Download className="w-3.5 h-3.5 shrink-0" />
          <span className="whitespace-nowrap">Uygulamayı Yükle</span>
        </button>
      ) : variant === 'strip' ? (
        /* 6" Telefon & 7" Tablet (< md): Header Hemen Altında İnce, Şık, Kapatılabilir Şerit */
        <div
          className={`w-full bg-[#EDF5FA] border-b border-[#003781]/15 px-3 sm:px-6 py-2 ${className}`}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <img
                src="/icon-192.png"
                alt="Ütopya Sigorta"
                className="w-7 h-7 rounded-lg bg-[#FFFFFF] border border-[#003781]/20 p-0.5 object-contain shrink-0"
              />
              <div className="text-left min-w-0">
                <p className="text-xs font-bold text-[#003781] truncate leading-tight">
                  Ütopya Sigorta Uygulaması
                </p>
                <p className="text-[10px] text-[#5F6670] truncate leading-tight">
                  Ana ekranınıza ekleyip tek dokunuşla erişin
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleInstallClick}
                className="inline-flex items-center gap-1 px-3 py-1.5 min-h-[34px] rounded-lg bg-[#003781] hover:bg-[#002860] text-white text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3 h-3 shrink-0" />
                <span>Yükle</span>
              </button>
              <button
                type="button"
                onClick={handleDismissStrip}
                aria-label="Uygulama kurulum şeridini kapat"
                className="w-7 h-7 rounded-lg flex items-center justify-center text-[#5F6670] hover:text-[#003781] hover:bg-white/70 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : variant === 'mobile' ? (
        /* Hamburger Menü En Üstündeki Belirgin Kurulum Kartı */
        <button
          type="button"
          onClick={handleInstallClick}
          className={`
            w-full flex items-center justify-between p-3 min-h-[56px] rounded-xl
            bg-[#EDF5FA] border border-[#003781]/30 text-[#414141]
            hover:bg-brand-primary-light hover:border-[#003781]
            transition-all duration-200 cursor-pointer shadow-warm-xs
            ${className}
          `}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] border border-[#003781]/20 p-1 flex items-center justify-center shrink-0">
              <img
                src="/icon-192.png"
                alt="Ütopya Sigorta Uygulama Simgesi"
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
            <div className="text-left min-w-0">
              <p className="text-xs font-bold text-[#003781] truncate">Uygulamayı Yükle</p>
              <p className="text-[11px] text-[#5F6670] truncate">
                Ana ekrana ekle • Hızlı ve çevrimdışı erişim
              </p>
            </div>
          </div>
          <span className="text-xs font-bold text-white px-3 py-1.5 rounded-lg bg-[#003781] shrink-0 ml-2">
            Yükle
          </span>
        </button>
      ) : (
        /* Footer Masaüstü Kart Butonu */
        <button
          type="button"
          onClick={handleInstallClick}
          className={`
            inline-flex items-center gap-2.5 px-3.5 py-2 min-h-[44px] rounded-xl
            bg-[#FFFFFF] border border-[#003781]/25 hover:border-[#003781]
            text-[#003781] hover:bg-brand-primary-light
            text-xs font-semibold shadow-warm-xs transition-all duration-200 cursor-pointer
            ${className}
          `}
          title="Ütopya Sigorta uygulamasını telefonunuza veya bilgisayarınıza kurun"
        >
          <img
            src="/icon-192.png"
            alt="Ütopya Sigorta"
            className="w-7 h-7 rounded-lg object-contain border border-border-subtle bg-[#FFFFFF] p-0.5 shrink-0"
          />
          <span>Uygulamayı Yükle (PWA)</span>
          <Download className="w-3.5 h-3.5 text-[#007AB3] shrink-0" />
        </button>
      )}

      <IosInstallModal
        isOpen={showGuideModal}
        isIos={pwaState.isIos}
        isAndroid={pwaState.isAndroid}
        onClose={() => setShowGuideModal(false)}
      />
    </>
  );
}
