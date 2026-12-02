import React, { useState, useEffect } from 'react';
import { Download, Smartphone } from 'lucide-react';
import IosInstallModal from './IosInstallModal';
import { subscribePwaState, promptPwaInstall, getPwaState } from '../utils/pwa';

export default function InstallAppButton({ className = '', variant = 'desktop', onAfterClick }) {
  const [pwaState, setPwaState] = useState(() => getPwaState());
  const [showGuideModal, setShowGuideModal] = useState(false);

  useEffect(() => {
    return subscribePwaState(setPwaState);
  }, []);

  // If already installed in standalone PWA mode, hide the install button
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
            bg-brand-primary-light/60 border border-brand-primary/25 text-dark
            hover:bg-brand-primary-light hover:border-brand-primary/40
            transition-all duration-200 cursor-pointer shadow-warm-xs
            ${className}
          `}
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-brand-primary text-white flex items-center justify-center shrink-0">
              <Smartphone className="w-4 h-4" />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-dark">Uygulamayı Ana Ekrana Ekle</p>
              <p className="text-[10px] text-dark-muted">
                App Store gerekmeden hızlı uygulama olarak kurun
              </p>
            </div>
          </div>
          <span className="text-xs font-bold text-white px-3 py-1.5 rounded-lg bg-brand-primary shrink-0">
            Yükle
          </span>
        </button>
      ) : (
        <button
          type="button"
          onClick={handleInstallClick}
          className={`
            inline-flex items-center gap-2 px-3.5 py-2 rounded-xl
            bg-surface-white border border-brand-primary/25 hover:border-brand-primary/50
            text-dark hover:text-brand-primary hover:bg-brand-primary-light/40
            text-xs font-semibold shadow-warm-sm transition-all duration-200 cursor-pointer
            ${className}
          `}
          title="Ütopya Sigorta uygulamasını telefonunuza veya bilgisayarınıza kurun"
        >
          <div className="w-7 h-7 rounded-lg bg-brand-primary-light flex items-center justify-center text-brand-primary shrink-0">
            <Download className="w-3.5 h-3.5" />
          </div>
          <span>Uygulamayı Yükle (PWA)</span>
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
