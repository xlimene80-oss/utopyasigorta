import React, { useState, useEffect } from 'react';

/**
 * Volkan Özkanlı Sigorta Aracılık Hizmetleri Kurumsal Logo Bileşeni
 * - client/public/volkanlogo.jpg dosyası varsayılan olarak kullanılır (açık zeminde çerçevesiz yatay, koyu zeminde beyaz dikdörtgen rozet içinde).
 * - Yönetim panelinden özel logo yüklenmişse (customLogoUrl) öncelikli olarak o gösterilir.
 * - Dosya henüz eklenmemişse el yazısı imzalı "Volkan Özkanlı" ve altında
 *   "SİGORTA ARACILIK HİZMETLERİ" yazan siyah/lacivert (Header) ve beyaz (Footer) uyumlu
 *   şık vektörel/tipografik imza logosu sorunsuz şekilde görüntülenir.
 */
export default function BrandLogo({
  theme = 'dark', // 'dark' (açık zemin üzerinde koyu/lacivert) | 'light' (koyu zemin üzerinde beyaz)
  customLogoUrl = '',
  compact = false,
  className = '',
}) {
  const candidateSrc = (customLogoUrl || '').trim() || '/volkanlogo.jpg';
  const [imgStatus, setImgStatus] = useState('loading'); // 'loading' | 'loaded' | 'error'

  useEffect(() => {
    setImgStatus('loading');
  }, [candidateSrc]);

  const isLightOnDark = theme === 'light';
  const primaryStroke = isLightOnDark ? '#FFFFFF' : '#0B1F41';
  const subTextColor = isLightOnDark ? 'text-white/85' : 'text-[#0B1F41]';
  const accentColor = '#00A8B5';

  return (
    <div className={`relative inline-flex items-center select-none shrink-0 ${className}`}>
      {/* Automatic /volkanlogo.jpg image loader (hidden until onLoad succeeds so broken icon never flashes) */}
      {/* Light backgrounds: plain horizontal logo (no circular frame). Dark backgrounds: white rounded-lg rectangular badge. */}
      {imgStatus !== 'error' && (
        <div
          className={`${imgStatus === 'loaded' ? 'inline-flex' : 'hidden'} items-center justify-center ${
            isLightOnDark ? 'rounded-lg px-3 py-1.5 bg-white shadow-sm' : ''
          }`}
        >
          <img
            src={candidateSrc}
            alt="Volkan Özkanlı Sigorta Aracılık Hizmetleri"
            onLoad={() => setImgStatus('loaded')}
            onError={() => setImgStatus('error')}
            className={`${
              compact ? 'h-11 lg:h-12' : 'h-12 lg:h-14'
            } w-auto max-w-[180px] sm:max-w-[220px] object-contain contrast-125 [image-rendering:-webkit-optimize-contrast]`}
          />
        </div>
      )}

      {/* Elegant Handwritten Signature + "SİGORTA ARACILIK HİZMETLERİ" Fallback */}
      {imgStatus !== 'loaded' && (
        <div className="flex flex-col items-start justify-center leading-none">
          <div className="relative flex items-end gap-1">
            <span
              className={`font-signature font-semibold tracking-tight ${
                isLightOnDark ? 'text-white' : 'text-[#0B1F41]'
              } ${compact ? 'text-[1.35rem] sm:text-2xl' : 'text-[1.45rem] sm:text-[1.75rem] lg:text-[1.9rem]'}`}
              style={{ lineHeight: 1.05 }}
            >
              Volkan Özkanlı
            </span>
            <span
              className="w-1.5 h-1.5 rounded-full mb-1 shrink-0"
              style={{ backgroundColor: accentColor }}
            />
          </div>

          {/* Subtle signature flourish underline */}
          <svg
            viewBox="0 0 210 10"
            className={`${compact ? 'w-36 sm:w-40' : 'w-40 sm:w-48'} h-2 -mt-0.5`}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M2 7.5C52 2.2 132 1.8 196 5.8"
              stroke={primaryStroke}
              strokeOpacity={isLightOnDark ? '0.65' : '0.45'}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M148 7.8C170 6.5 190 6.2 208 4.2"
              stroke={accentColor}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>

          <span
            className={`font-sans font-bold uppercase tracking-[0.18em] ${subTextColor} ${
              compact ? 'text-[8.5px] sm:text-[9px]' : 'text-[9px] sm:text-[10px]'
            } mt-0.5 whitespace-nowrap`}
          >
            SİGORTA ARACILIK HİZMETLERİ
          </span>
        </div>
      )}
    </div>
  );
}
