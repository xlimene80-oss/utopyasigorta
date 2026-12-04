import React, { useState, useEffect } from 'react';
import { Download, Smartphone } from 'lucide-react';
import IosInstallModal from './IosInstallModal';
import { subscribePwaState, promptPwaInstall, getPwaState } from '../utils/pwa';

/**
 * Her Zaman Görünür "Uygulamayı Yükle" PWA Bileşeni
 * - Yalnızca uygulama zaten yüklü (standalone modda) ise gizlenir.
 * - beforeinstallprompt henüz tetiklenmemiş olsa bile her zaman görünür kalır.
 * - Tıklandığında tarayıcı destekliyorsa yerel kurulum penceresini (deferredPrompt.prompt()) açar;
 *   iOS Safari veya otomatik prompt desteklemeyen tarayıcılarda görsel rehber modalını açar.
 */
export default function InstallAppButton({
  className = '',
  variant = 'desktop',
  onAfterClick,
}) {
  const [pwaState, setPwaState] = useState(() => getPwaState());
  const [showGuideModal, setShowGuideModal] = useState(false);

  useEffect(() => {
    return subscribePwaState(setPwaState);
  }, []);

  // Yalnızca uygulama zaten standalone PWA modunda çalışıyorsa gizle
  if (pwaState.isInstalled) {
    return null;
  }

  const handleInstallClick = async (e) => {
    e.preventDefault();
    if (onAfterClick) onAfterClick();

    // Chrome, Edge, Samsung Internet vb. tarayıcıda yerel kurulum penceresi yakalandıysa doğrudan tetikle
    if (pwaState.deferredPrompt && !pwaState.isIos) {
      const result = await promptPwaInstall();
      if (result.outcome === 'manual') {
        setShowGuideModal(true);
      }
      return;
    }

    // iOS Safari veya otomatik prompt desteklemeyen tarayıcılarda görsel kurulum rehberini aç
    setShowGuideModal(true);
  };

  return (
    <>
      {variant === 'header' ? (
        /* Masaüstü Üst Menü (Header) Şık Rozet/Buton */
        <button
          type="button"
          onClick={handleInstallClick}
          className={`
            inline-flex items-center gap-1.5 px-3 py-2 rounded-xl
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
      ) : variant === 'topbar' ? (
        /* Mobil Üst Bar Her Zaman Görünür Kompakt Kurulum Rozeti */
        <button
          type="button"
          onClick={handleInstallClick}
          className={`
            inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full
            bg-white/15 hover:bg-white/25 border border-white/30
            text-white text-[11px] font-bold transition-colors cursor-pointer shrink-0
            ${className}
          `}
          title="Ütopya Sigorta uygulamasını ana ekranınıza ekleyin"
        >
          <Smartphone className="w-3 h-3 text-[#9EDAF2] shrink-0" />
          <span>Uygulamayı Yükle</span>
        </button>
      ) : variant === 'mobile' ? (
        /* Mobil Açılır Menü Kurulum Kartı */
        <button
          type="button"
          onClick={handleInstallClick}
          className={`
            w-full flex items-center justify-between p-3 rounded-xl
            bg-[#F4F7FA] border border-[#003781]/25 text-[#414141]
            hover:bg-brand-primary-light hover:border-[#003781]/45
            transition-all duration-200 cursor-pointer shadow-warm-xs
            ${className}
          `}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] border border-[#003781]/20 p-1 flex items-center justify-center shrink-0">
              <img
                src="/icon-192.png"
                alt="Ütopya Sigorta Uygulama Simgesi"
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-[#003781]">Uygulamayı Yükle</p>
              <p className="text-[10px] text-[#5F6670]">
                Mağaza gerekmeden ana ekranınıza tek dokunuşla ekleyin
              </p>
            </div>
          </div>
          <span className="text-xs font-bold text-white px-3 py-1.5 rounded-lg bg-[#003781] shrink-0">
            Yükle
          </span>
        </button>
      ) : (
        /* Footer & Genel Masaüstü Kart Butonu */
        <button
          type="button"
          onClick={handleInstallClick}
          className={`
            inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl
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
