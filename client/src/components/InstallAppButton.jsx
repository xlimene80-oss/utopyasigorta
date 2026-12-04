import React, { useState, useEffect } from 'react';
import { Download } from 'lucide-react';
import IosInstallModal from './IosInstallModal';
import { subscribePwaState, promptPwaInstall, getPwaState } from '../utils/pwa';

export default function InstallAppButton({ className = '', variant = 'desktop', onAfterClick }) {
  const [pwaState, setPwaState] = useState(() => getPwaState());
  const [showGuideModal, setShowGuideModal] = useState(false);

  useEffect(() => {
    return subscribePwaState(setPwaState);
  }, []);

  if (pwaState.isInstalled) {
    return null;
  }

  const handleInstallClick = async (e) => {
    e.preventDefault();
    if (onAfterClick) onAfterClick();

    if (pwaState.deferredPrompt) {
      const result = await promptPwaInstall();
      if (result.outcome === 'manual') {
        setShowGuideModal(true);
      }
    } else {
      setShowGuideModal(true);
    }
  };

  return (
    <>
      {variant === 'mobile' ? (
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
              <p className="text-xs font-bold text-[#003781]">Ütopya Sigorta Uygulamasını Yükle</p>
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
        onClose={() => setShowGuideModal(false)}
      />
    </>
  );
}
