import React from 'react';

/**
 * Volkan Özkanlı Sigorta Aracılık Hizmetleri Kurumsal Logo Bileşeni
 * - Kristal net, tam vektörel/tipografik imza logosu (hiçbir JPG/PNG img etiketi yok).
 * - theme="dark" (varsayılan): açık zemin üzerinde koyu lacivert (#0B1F41) imza +
 *   canlı turkuaz (#00A8B5) vurgu noktası + koyu lacivert alt yazı.
 * - theme="light": koyu zemin üzerinde saf beyaz (#FFFFFF) imza + turkuaz (#00A8B5)
 *   vurgu noktası + açık buz mavisi (#CBD5E1) alt yazı; arka plana beyaz kutu YOK.
 * - compact prop: daha küçük imza boyutu (drawer/mobile bar gibi dar alanlar için).
 */
export default function BrandLogo({
  theme = 'dark', // 'dark' (açık zemin) | 'light' (koyu zemin)
  customLogoUrl = '', // geri uyumluluk için korunur; vektörel imza her zaman kullanılır
  compact = false,
  className = '',
}) {
  const isLightOnDark = theme === 'light';
  const signatureColor = isLightOnDark ? 'text-[#FFFFFF]' : 'text-[#0B1F41]';
  const subTextColor = isLightOnDark ? 'text-[#CBD5E1]' : 'text-[#0B1F41]';
  const accentColor = '#00A8B5';

  const signatureSize = compact
    ? 'text-[1.35rem] sm:text-[1.6rem] lg:text-[1.8rem]'
    : 'text-[1.6rem] sm:text-[2rem] lg:text-[2.25rem]';
  const subSize = compact ? 'text-[8px] sm:text-[9px]' : 'text-[9px] sm:text-[10px] lg:text-[11px]';

  return (
    <div className={`relative inline-flex items-center select-none shrink-0 ${className}`}>
      {/* Kristal net vektörel/tipografik imza logosu */}
      <div className="flex flex-col items-start justify-center leading-none">
        <div className="relative flex items-end gap-1.5">
          <span
            className={`font-signature font-semibold tracking-tight italic ${signatureSize} ${signatureColor}`}
            style={{ lineHeight: 1.0 }}
          >
            Volkan Özkanlı
          </span>
          <span
            className="w-1.5 h-1.5 rounded-full shrink-0 mb-[2px]"
            style={{ backgroundColor: accentColor }}
          />
        </div>

        <span
          className={`font-sans font-medium uppercase tracking-[0.22em] ${subTextColor} ${subSize} mt-[2px] whitespace-nowrap`}
        >
          SİGORTA ARACILIK HİZMETLERİ
        </span>
      </div>
    </div>
  );
}
