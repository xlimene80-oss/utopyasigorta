import React, { useEffect, useState } from 'react';
import {
  X,
  Share,
  PlusSquare,
  ShieldCheck,
  MoreVertical,
  MonitorDown,
  Smartphone,
  Laptop,
  CheckCircle2,
} from 'lucide-react';

export default function IosInstallModal({
  isOpen,
  onClose,
  isIos = false,
  isAndroid = false,
}) {
  const [platformTab, setPlatformTab] = useState(
    isIos ? 'ios' : isAndroid ? 'android' : 'desktop'
  );

  useEffect(() => {
    if (isOpen) {
      setPlatformTab(isIos ? 'ios' : isAndroid ? 'android' : 'desktop');
    }
  }, [isOpen, isIos, isAndroid]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#002252]/60 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pwa-install-modal-title"
    >
      <div
        className="w-full max-w-md bg-[#FFFFFF] rounded-2xl border border-border-subtle shadow-warm-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Branded Header with Ütopya Çınar Leaf App Icon */}
        <div className="bg-[#003781] text-white p-5 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5 text-left">
            <div className="w-13 h-13 rounded-2xl bg-[#FFFFFF] p-1.5 shadow-warm-sm border border-white/30 flex items-center justify-center shrink-0">
              <img
                src="/icon-192.png"
                alt="Ütopya Sigorta Çınar Amblemi"
                className="w-full h-full object-contain rounded-xl"
              />
            </div>
            <div>
              <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#9EDAF2]">
                Ana Ekrana Ekle (PWA)
              </span>
              <h4
                id="pwa-install-modal-title"
                className="text-base sm:text-lg font-extrabold text-white leading-tight"
              >
                Ütopya Sigorta Uygulamasını Yükle
              </h4>
              <p className="text-[11px] text-white/80 mt-0.5">
                utopyasigorta.onrender.com
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer shrink-0"
            aria-label="Kapat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Platform Switcher */}
        <div className="bg-[#F4F7FA] px-5 pt-3.5 pb-3 border-b border-border-subtle">
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { id: 'ios', label: 'iPhone / iPad', icon: Smartphone },
              { id: 'android', label: 'Android', icon: Smartphone },
              { id: 'desktop', label: 'Bilgisayar', icon: Laptop },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = platformTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPlatformTab(tab.id)}
                  className={`inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#003781] text-white border-[#003781]'
                      : 'bg-[#FFFFFF] text-[#414141] border-border-subtle hover:text-[#003781]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Step-by-Step Guide */}
        <div className="p-5 space-y-4 text-xs text-[#414141] text-left">
          <p className="text-[#414141] leading-relaxed">
            Ütopya Sigorta&apos;yı uygulama mağazasına gerek kalmadan cihazınıza ekleyip tek
            dokunuşla Allianz tekliflerine ve hasar desteğine ulaşabilirsiniz:
          </p>

          {platformTab === 'ios' && (
            <div className="space-y-2.5">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#F4F7FA] border border-border-subtle">
                <div className="w-9 h-9 rounded-xl bg-[#FFFFFF] flex items-center justify-center text-[#003781] shrink-0 border border-[#003781]/20">
                  <Share className="w-4.5 h-4.5" />
                </div>
                <div className="leading-snug">
                  <span className="font-bold block text-[#003781]">
                    1. Safari&apos;de &quot;Paylaş&quot; Simgesine Dokunun
                  </span>
                  <span className="text-[11px] text-[#5F6670]">
                    Ekranın alt kısmındaki yukarı ok bulunan kare simgesi
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#F4F7FA] border border-border-subtle">
                <div className="w-9 h-9 rounded-xl bg-[#FFFFFF] flex items-center justify-center text-[#003781] shrink-0 border border-[#003781]/20">
                  <PlusSquare className="w-4.5 h-4.5" />
                </div>
                <div className="leading-snug">
                  <span className="font-bold block text-[#003781]">
                    2. &quot;Ana Ekrana Ekle&quot; Seçeneğine Dokunun
                  </span>
                  <span className="text-[11px] text-[#5F6670]">
                    Açılan menüyü hafifçe aşağı kaydırarak bu seçeneği seçin
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#F4F7FA] border border-border-subtle">
                <div className="w-9 h-9 rounded-xl bg-[#FFFFFF] flex items-center justify-center text-[#003781] shrink-0 border border-[#003781]/20">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#007AB3]" />
                </div>
                <div className="leading-snug">
                  <span className="font-bold block text-[#003781]">
                    3. Sağ Üstteki &quot;Ekle&quot; Butonuna Basın
                  </span>
                  <span className="text-[11px] text-[#5F6670]">
                    Çınar yapraklı Ütopya Sigorta uygulaması ana ekranınıza eklenir
                  </span>
                </div>
              </div>
            </div>
          )}

          {platformTab === 'android' && (
            <div className="space-y-2.5">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#F4F7FA] border border-border-subtle">
                <div className="w-9 h-9 rounded-xl bg-[#FFFFFF] flex items-center justify-center text-[#003781] shrink-0 border border-[#003781]/20">
                  <MoreVertical className="w-4.5 h-4.5" />
                </div>
                <div className="leading-snug">
                  <span className="font-bold block text-[#003781]">
                    1. Chrome Sağ Üst Menüsünü (⋮) Açın
                  </span>
                  <span className="text-[11px] text-[#5F6670]">
                    Adres çubuğunun sağındaki üç nokta simgesine dokunun
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#F4F7FA] border border-border-subtle">
                <div className="w-9 h-9 rounded-xl bg-[#FFFFFF] flex items-center justify-center text-[#003781] shrink-0 border border-[#003781]/20">
                  <MonitorDown className="w-4.5 h-4.5" />
                </div>
                <div className="leading-snug">
                  <span className="font-bold block text-[#003781]">
                    2. &quot;Uygulamayı Yükle&quot; / &quot;Ana Ekrana Ekle&quot; Seçin
                  </span>
                  <span className="text-[11px] text-[#5F6670]">
                    Açılan pencerede &quot;Yükle&quot; butonunu onaylayın
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#F4F7FA] border border-border-subtle">
                <div className="w-9 h-9 rounded-xl bg-[#FFFFFF] flex items-center justify-center text-[#003781] shrink-0 border border-[#003781]/20">
                  <ShieldCheck className="w-4.5 h-4.5 text-[#007AB3]" />
                </div>
                <div className="leading-snug">
                  <span className="font-bold block text-[#003781]">
                    3. Uygulama Olarak Kullanmaya Başlayın
                  </span>
                  <span className="text-[11px] text-[#5F6670]">
                    Ütopya Sigorta simgesi telefonunuzun ana ekranında yer alır
                  </span>
                </div>
              </div>
            </div>
          )}

          {platformTab === 'desktop' && (
            <div className="space-y-2.5">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#F4F7FA] border border-border-subtle">
                <div className="w-9 h-9 rounded-xl bg-[#FFFFFF] flex items-center justify-center text-[#003781] shrink-0 border border-[#003781]/20">
                  <MonitorDown className="w-4.5 h-4.5" />
                </div>
                <div className="leading-snug">
                  <span className="font-bold block text-[#003781]">
                    1. Adres Çubuğundaki Yükle Simgesine Tıklayın
                  </span>
                  <span className="text-[11px] text-[#5F6670]">
                    Chrome veya Edge adres çubuğunun sağındaki bilgisayar/indirme simgesi
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#F4F7FA] border border-border-subtle">
                <div className="w-9 h-9 rounded-xl bg-[#FFFFFF] flex items-center justify-center text-[#003781] shrink-0 border border-[#003781]/20">
                  <MoreVertical className="w-4.5 h-4.5" />
                </div>
                <div className="leading-snug">
                  <span className="font-bold block text-[#003781]">
                    2. Alternatif: Tarayıcı Menüsü &gt; Kaydet ve Paylaş &gt; Yükle
                  </span>
                  <span className="text-[11px] text-[#5F6670]">
                    &quot;Ütopya Sigorta&apos;yı uygulama olarak yükle&quot; seçeneğini onaylayın
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#F4F7FA] border border-border-subtle">
                <div className="w-9 h-9 rounded-xl bg-[#FFFFFF] flex items-center justify-center text-[#003781] shrink-0 border border-[#003781]/20">
                  <ShieldCheck className="w-4.5 h-4.5 text-[#007AB3]" />
                </div>
                <div className="leading-snug">
                  <span className="font-bold block text-[#003781]">
                    3. Masaüstünüzden Tek Tıkla Erişin
                  </span>
                  <span className="text-[11px] text-[#5F6670]">
                    Bağımsız uygulama penceresi olarak hızlı ve çevrimdışı uyumlu çalışır
                  </span>
                </div>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-[#003781] text-white text-xs font-bold hover:bg-[#002860] shadow-warm-xs transition-all cursor-pointer"
          >
            Anladım, Kapat
          </button>
        </div>
      </div>
    </div>
  );
}
