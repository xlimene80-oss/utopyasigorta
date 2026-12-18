import React, { useState, useEffect } from 'react';
import { Download, X } from 'lucide-react';
import IosInstallModal from './IosInstallModal';
import { subscribePwaState, promptPwaInstall, getPwaState } from '../utils/pwa';

export default function InstallAppButton({
  className = '',
  variant = 'desktop',
  onAfterClick,
}) {
  const [pwaState, setPwaState] = useState(() => getPwaState());
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [stripDismissed, setStripDismissed] = useState(() => {
    try {
      return sessionStorage.getItem('vssigorta_pwa_strip_dismissed') === '1';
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
      sessionStorage.setItem('vssigorta_pwa_strip_dismissed', '1');
    } catch {}
  };

  return (
    <>
      {variant === 'header' ? (
        <button
          type="button"
          onClick={handleInstallClick}
          className={`inline-flex items-center gap-1.5 px-2.5 lg:px-3 py-2 rounded-xl bg-[#F8FAFC] hover:bg-[#0B1F41] border border-[#0B1F41]/20 hover:border-[#0B1F41] text-[#0B1F41] hover:text-white text-xs font-bold transition-all duration-200 cursor-pointer shrink-0 shadow-warm-xs ${className}`}
          title="Volkan Özkanlı Sigorta uygulamasını cihazınıza yükleyin"
        >
          <Download className="w-3.5 h-3.5 shrink-0 text-[#00A8B5]" />
          <span className="whitespace-nowrap">Uygulamayı Yükle</span>
        </button>
      ) : variant === 'strip' ? (
        <div
          className={`w-full bg-[#E6F7F8] border-b border-[#00A8B5]/25 px-3 sm:px-6 py-2 ${className}`}
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <img
                src="/icon-192.png"
                alt="Volkan Özkanlı Sigorta"
                className="w-7 h-7 rounded-lg bg-[#FFFFFF] border border-[#0B1F41]/15 p-0.5 object-contain shrink-0"
              />
              <div className="text-left min-w-0">
                <p className="text-xs font-bold text-[#0B1F41] truncate leading-tight">
                  Volkan Özkanlı Sigorta Uygulaması
                </p>
                <p className="text-[10px] text-[#475569] truncate leading-tight">
                  Ana ekranınıza ekleyip BES & teklif araçlarına hızlı erişin
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleInstallClick}
                className="inline-flex items-center gap-1 px-3 py-1.5 min-h-[34px] rounded-lg bg-[#0B1F41] hover:bg-[#102A54] text-white text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3 h-3 shrink-0 text-[#00A8B5]" />
                <span>Yükle</span>
              </button>
              <button
                type="button"
                onClick={handleDismissStrip}
                aria-label="Uygulama kurulum şeridini kapat"
                className="w-7 h-7 rounded-lg flex items-center justify-center text-[#475569] hover:text-[#0B1F41] hover:bg-white/70 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : variant === 'mobile' ? (
        <button
          type="button"
          onClick={handleInstallClick}
          className={`w-full flex items-center justify-between p-3 min-h-[56px] rounded-xl bg-[#E6F7F8] border border-[#00A8B5]/35 text-[#334155] hover:border-[#0B1F41] transition-all duration-200 cursor-pointer shadow-warm-xs ${className}`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] border border-[#0B1F41]/15 p-1 flex items-center justify-center shrink-0">
              <img
                src="/icon-192.png"
                alt="Volkan Özkanlı Sigorta Simgesi"
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
            <div className="text-left min-w-0">
              <p className="text-xs font-bold text-[#0B1F41] truncate">Uygulamayı Yükle</p>
              <p className="text-[11px] text-[#475569] truncate">
                Ana ekrana ekle • Hızlı erişim
              </p>
            </div>
          </div>
          <span className="text-xs font-bold text-white px-3 py-1.5 rounded-lg bg-[#0B1F41] shrink-0 ml-2">
            Yükle
          </span>
        </button>
      ) : variant === 'footer' ? (
        <button
          type="button"
          onClick={handleInstallClick}
          className={`inline-flex items-center gap-2.5 px-3.5 py-2 min-h-[42px] rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold transition-all duration-200 cursor-pointer ${className}`}
          title="Volkan Özkanlı Sigorta uygulamasını cihazınıza kurun"
        >
          <img
            src="/icon-192.png"
            alt="Volkan Özkanlı Sigorta"
            className="w-6 h-6 rounded-md object-contain bg-white p-0.5 shrink-0"
          />
          <span>Uygulamayı Yükle (PWA)</span>
          <Download className="w-3.5 h-3.5 text-[#00A8B5] shrink-0" />
        </button>
      ) : (
        <button
          type="button"
          onClick={handleInstallClick}
          className={`inline-flex items-center gap-2.5 px-3.5 py-2 min-h-[44px] rounded-xl bg-[#FFFFFF] border border-[#0B1F41]/20 hover:border-[#0B1F41] text-[#0B1F41] hover:bg-[#F8FAFC] text-xs font-semibold shadow-warm-xs transition-all duration-200 cursor-pointer ${className}`}
          title="Volkan Özkanlı Sigorta uygulamasını cihazınıza kurun"
        >
          <img
            src="/icon-192.png"
            alt="Volkan Özkanlı Sigorta"
            className="w-7 h-7 rounded-lg object-contain border border-border-subtle bg-[#FFFFFF] p-0.5 shrink-0"
          />
          <span>Uygulamayı Yükle (PWA)</span>
          <Download className="w-3.5 h-3.5 text-[#00A8B5] shrink-0" />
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
