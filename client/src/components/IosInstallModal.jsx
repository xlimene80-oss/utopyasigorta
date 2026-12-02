import React, { useEffect } from 'react';
import { X, Share, PlusSquare, Smartphone, ShieldCheck, MoreVertical, MonitorDown } from 'lucide-react';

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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/50 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-sm bg-surface-white rounded-3xl border border-border-subtle p-6 shadow-warm-lg space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-border-subtle">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-brand-primary-light flex items-center justify-center text-brand-primary border border-brand-primary/20 shrink-0">
              <Smartphone className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h4 className="font-serif text-base font-bold text-dark">
                Ütopya Sigorta Uygulamasını Yükleyin
              </h4>
              <p className="text-[11px] text-dark-muted">
                {isIos ? 'iPhone & iPad Safari Rehberi' : 'Android Chrome & Masaüstü Rehberi'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-surface-soft text-dark-muted hover:text-dark transition-colors cursor-pointer"
            aria-label="Kapat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Steps */}
        <div className="space-y-3.5 text-xs text-dark text-left">
          <p className="text-dark-muted leading-relaxed">
            Ütopya Sigorta uygulamasını mağaza gerekmeden ana ekranınıza ekleyip tek dokunuşla teklif alabilir ve çevrimdışı erişebilirsiniz:
          </p>

          {isIos ? (
            <div className="space-y-2.5">
              <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-surface-soft border border-border-subtle">
                <div className="w-8 h-8 rounded-xl bg-surface-white flex items-center justify-center text-brand-primary shrink-0 border border-border-subtle shadow-warm-xs">
                  <Share className="w-4 h-4 text-brand-primary" />
                </div>
                <div className="leading-snug">
                  <span className="font-bold block text-dark">1. Paylaş Simgesine Dokunun</span>
                  <span className="text-[11px] text-dark-muted">
                    Safari alt menüsündeki kare/ok simgesi
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-surface-soft border border-border-subtle">
                <div className="w-8 h-8 rounded-xl bg-surface-white flex items-center justify-center text-brand-primary shrink-0 border border-border-subtle shadow-warm-xs">
                  <PlusSquare className="w-4 h-4 text-brand-primary" />
                </div>
                <div className="leading-snug">
                  <span className="font-bold block text-dark">2. &quot;Ana Ekrana Ekle&quot;yi Seçin</span>
                  <span className="text-[11px] text-dark-muted">
                    Menüyü aşağı kaydırıp bu seçeneğe dokunun
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-surface-soft border border-border-subtle">
                <div className="w-8 h-8 rounded-xl bg-surface-white flex items-center justify-center text-brand-primary shrink-0 border border-border-subtle shadow-warm-xs">
                  <ShieldCheck className="w-4 h-4 text-brand-primary" />
                </div>
                <div className="leading-snug">
                  <span className="font-bold block text-dark">3. &quot;Ekle&quot; Butonuna Basın</span>
                  <span className="text-[11px] text-dark-muted">
                    Sağ üst köşedeki Ekle ile kurulum tamamlanır
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-surface-soft border border-border-subtle">
                <div className="w-8 h-8 rounded-xl bg-surface-white flex items-center justify-center text-brand-primary shrink-0 border border-border-subtle shadow-warm-xs">
                  <MoreVertical className="w-4 h-4 text-brand-primary" />
                </div>
                <div className="leading-snug">
                  <span className="font-bold block text-dark">1. Tarayıcı Menüsünü Açın</span>
                  <span className="text-[11px] text-dark-muted">
                    Chrome/Edge sağ üstteki üç nokta veya adres çubuğundaki yükle simgesi
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-surface-soft border border-border-subtle">
                <div className="w-8 h-8 rounded-xl bg-surface-white flex items-center justify-center text-brand-primary shrink-0 border border-border-subtle shadow-warm-xs">
                  <MonitorDown className="w-4 h-4 text-brand-primary" />
                </div>
                <div className="leading-snug">
                  <span className="font-bold block text-dark">
                    2. &quot;Uygulamayı Yükle&quot; / &quot;Ana Ekrana Ekle&quot;
                  </span>
                  <span className="text-[11px] text-dark-muted">
                    Açılan menüden kurulum seçeneğine dokunun
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-2.5 rounded-2xl bg-surface-soft border border-border-subtle">
                <div className="w-8 h-8 rounded-xl bg-surface-white flex items-center justify-center text-brand-primary shrink-0 border border-border-subtle shadow-warm-xs">
                  <ShieldCheck className="w-4 h-4 text-brand-primary" />
                </div>
                <div className="leading-snug">
                  <span className="font-bold block text-dark">3. Tek Tıkla Erişin</span>
                  <span className="text-[11px] text-dark-muted">
                    Ütopya Sigorta simgesi ana ekranınıza ve uygulama listenize eklenecektir
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Button */}
        <div className="pt-1">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-brand-primary text-white text-xs font-semibold hover:bg-brand-primary-hover shadow-warm-sm transition-all cursor-pointer"
          >
            Anladım
          </button>
        </div>
      </div>
    </div>
  );
}
