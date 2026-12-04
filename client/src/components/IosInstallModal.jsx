import React, { useEffect } from 'react';
import { X, Share, PlusSquare, ShieldCheck, MoreVertical, MonitorDown } from 'lucide-react';

export default function IosInstallModal({ isOpen, onClose, isIos = false }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#002252]/55 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-sm bg-[#FFFFFF] rounded-2xl border border-border-subtle p-6 shadow-warm-lg space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-border-subtle">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#FFFFFF] border border-[#003781]/25 p-1 flex items-center justify-center shrink-0">
              <img
                src="/icon-192.png"
                alt="Ütopya Sigorta"
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
            <div className="text-left">
              <h4 className="text-base font-bold text-[#003781]">
                Ütopya Sigorta Uygulamasını Yükleyin
              </h4>
              <p className="text-[11px] text-[#5F6670]">
                {isIos ? 'iPhone & iPad Safari Rehberi' : 'Android Chrome & Masaüstü Rehberi'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-[#F4F7FA] text-[#5F6670] hover:text-[#003781] transition-colors cursor-pointer"
            aria-label="Kapat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3.5 text-xs text-[#414141] text-left">
          <p className="leading-relaxed">
            Ütopya Sigorta uygulamasını mağaza gerekmeden ana ekranınıza ekleyip tek dokunuşla
            Allianz teklifi alabilir ve çevrimdışı erişebilirsiniz:
          </p>

          {isIos ? (
            <div className="space-y-2.5">
              <div className="flex items-center gap-3 p-2.5 rounded-xl bg-[#F4F7FA] border border-border-subtle">
                <div className="w-8 h-8 rounded-lg bg-[#FFFFFF] flex items-center justify-center text-[#003781] shrink-0 border border-border-subtle">
                  <Share className="w-4 h-4" />
                </div>
                <div className="leading-snug">
                  <span className="font-bold block text-[#003781]">1. Paylaş Simgesine Dokunun</span>
                  <span className="text-[11px] text-[#5F6670]">Safari alt menüsündeki kare/ok simgesi</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-2.5 rounded-xl bg-[#F4F7FA] border border-border-subtle">
                <div className="w-8 h-8 rounded-lg bg-[#FFFFFF] flex items-center justify-center text-[#003781] shrink-0 border border-border-subtle">
                  <PlusSquare className="w-4 h-4" />
                </div>
                <div className="leading-snug">
                  <span className="font-bold block text-[#003781]">2. &quot;Ana Ekrana Ekle&quot;yi Seçin</span>
                  <span className="text-[11px] text-[#5F6670]">Menüyü aşağı kaydırıp bu seçeneğe dokunun</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-2.5 rounded-xl bg-[#F4F7FA] border border-border-subtle">
                <div className="w-8 h-8 rounded-lg bg-[#FFFFFF] flex items-center justify-center text-[#003781] shrink-0 border border-border-subtle">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="leading-snug">
                  <span className="font-bold block text-[#003781]">3. &quot;Ekle&quot; Butonuna Basın</span>
                  <span className="text-[11px] text-[#5F6670]">Ütopya çınar yaprağı simgesi ana ekranınıza eklenir</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="flex items-center gap-3 p-2.5 rounded-xl bg-[#F4F7FA] border border-border-subtle">
                <div className="w-8 h-8 rounded-lg bg-[#FFFFFF] flex items-center justify-center text-[#003781] shrink-0 border border-border-subtle">
                  <MoreVertical className="w-4 h-4" />
                </div>
                <div className="leading-snug">
                  <span className="font-bold block text-[#003781]">1. Tarayıcı Menüsünü Açın</span>
                  <span className="text-[11px] text-[#5F6670]">Chrome/Edge sağ üstteki üç nokta veya adres çubuğu simgesi</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-2.5 rounded-xl bg-[#F4F7FA] border border-border-subtle">
                <div className="w-8 h-8 rounded-lg bg-[#FFFFFF] flex items-center justify-center text-[#003781] shrink-0 border border-border-subtle">
                  <MonitorDown className="w-4 h-4" />
                </div>
                <div className="leading-snug">
                  <span className="font-bold block text-[#003781]">2. &quot;Uygulamayı Yükle&quot; / &quot;Ana Ekrana Ekle&quot;</span>
                  <span className="text-[11px] text-[#5F6670]">Açılan menüden kurulum seçeneğine dokunun</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-2.5 rounded-xl bg-[#F4F7FA] border border-border-subtle">
                <div className="w-8 h-8 rounded-lg bg-[#FFFFFF] flex items-center justify-center text-[#003781] shrink-0 border border-border-subtle">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div className="leading-snug">
                  <span className="font-bold block text-[#003781]">3. Tek Tıkla Erişin</span>
                  <span className="text-[11px] text-[#5F6670]">Ütopya Sigorta uygulaması cihazınıza eklenir</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-2.5 rounded-xl bg-[#003781] text-white text-xs font-semibold hover:bg-[#002860] transition-all cursor-pointer"
        >
          Anladım
        </button>
      </div>
    </div>
  );
}
