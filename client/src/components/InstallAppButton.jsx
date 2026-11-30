import React, { useState, useEffect } from 'react';
import { Download, Smartphone } from 'lucide-react';
import IosInstallModal from './IosInstallModal';

export default function InstallAppButton({ className = '', variant = 'desktop', onAfterClick }) {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showIosModal, setShowIosModal] = useState(false);

  useEffect(() => {
    // 1. Check if application is already running in standalone mode (installed)
    const checkInstalled = () => {
      const isStandalone =
        window.matchMedia('(display-mode: standalone)').matches ||
        window.navigator.standalone === true;
      setIsInstalled(isStandalone);
    };

    checkInstalled();

    const mediaQuery = window.matchMedia('(display-mode: standalone)');
    const handleDisplayModeChange = (e) => setIsInstalled(e.matches);
    mediaQuery.addEventListener('change', handleDisplayModeChange);

    // 2. Intercept Chrome/Edge/Android beforeinstallprompt
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // 3. Listen for successful install event
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      console.log('[PWA] Uygulama başarıyla kuruldu.');
    };

    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      mediaQuery.removeEventListener('change', handleDisplayModeChange);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  // If already installed, hide the install button
  if (isInstalled) {
    return null;
  }

  const handleInstallClick = async (e) => {
    e.preventDefault();
    if (onAfterClick) onAfterClick();

    // Check if device is iOS (iPhone/iPad)
    const isIos =
      typeof navigator !== 'undefined' &&
      /iPad|iPhone|iPod/.test(navigator.userAgent) &&
      !window.MSStream;

    if (deferredPrompt) {
      // Android / Chrome / Edge native prompt
      deferredPrompt.prompt();
      const choiceResult = await deferredPrompt.userChoice;
      if (choiceResult.outcome === 'accepted') {
        setIsInstalled(true);
      }
      setDeferredPrompt(null);
    } else if (isIos) {
      // iOS Safari guidance modal
      setShowIosModal(true);
    } else {
      // Fallback: If browser doesn't expose beforeinstallprompt yet or on desktop Safari/Firefox
      setShowIosModal(true);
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
            bg-surface-white border border-brand-primary/20 text-dark
            hover:bg-brand-primary-light/40 hover:border-brand-primary/40
            transition-all duration-200 cursor-pointer shadow-warm-sm
            ${className}
          `}
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-brand-primary-light flex items-center justify-center text-brand-primary shrink-0">
              <Smartphone className="w-4 h-4" />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-dark">Uygulamayı İndir</p>
              <p className="text-[10px] text-dark-muted">Ana ekrana ekle, anında ulaş</p>
            </div>
          </div>
          <span className="text-xs font-semibold text-brand-primary px-2.5 py-1 rounded-lg bg-brand-primary-light">
            Kur
          </span>
        </button>
      ) : (
        <button
          type="button"
          onClick={handleInstallClick}
          className={`
            inline-flex items-center gap-2 px-3 py-2 rounded-xl
            bg-surface-white border border-border-subtle hover:border-brand-primary/40
            text-dark hover:text-brand-primary hover:bg-surface-soft
            text-xs font-semibold shadow-warm-sm transition-all duration-200 cursor-pointer
            ${className}
          `}
          title="Ütopya Sigorta uygulamasını bilgisayarınıza veya telefonunuza kurun"
        >
          <div className="w-7 h-7 rounded-lg bg-brand-primary-light flex items-center justify-center text-brand-primary shrink-0">
            <Download className="w-3.5 h-3.5" />
          </div>
          <span className="hidden xl:inline">Uygulamayı İndir</span>
          <span className="xl:hidden">Uygulama</span>
        </button>
      )}

      {/* iOS Safari & Fallback Guidance Modal */}
      <IosInstallModal
        isOpen={showIosModal}
        onClose={() => setShowIosModal(false)}
      />
    </>
  );
}
